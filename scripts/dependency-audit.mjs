import { spawnSync } from "node:child_process";
import { appendFileSync, writeFileSync } from "node:fs";

const [trivy, reportFile] = process.argv.slice(2);

function scan(command, args, validExitCodes, parse) {
	const {
		status,
		stdout,
		stderr,
		error: spawnError,
	} = spawnSync(command, args, {
		encoding: "utf8",
		maxBuffer: 64 * 1024 * 1024,
	});
	if (stderr) process.stderr.write(stderr);
	try {
		if (spawnError) throw spawnError;
		if (!validExitCodes.includes(status))
			throw new Error(`Unexpected exit status ${status}`);
		return { findings: parse(JSON.parse(stdout), status) };
	} catch (error) {
		console.error(`${command} ${args.join(" ")}: ${error.message}`);
		return { error: true };
	}
}

function pnpmAudit(check) {
	return scan("pnpm", ["audit", check, "--json"], [0, 1], (result, status) => {
		if (!Array.isArray(result) || (status === 1) !== result.length > 0)
			throw new Error("Expected a list of pnpm audit findings");
		return result;
	});
}

function trivyAudit(target) {
	const args = [
		"fs",
		"--scanners",
		"vuln",
		"--include-dev-deps",
		"--list-all-pkgs",
		"--no-progress",
		"--ignorefile",
		"/dev/null",
		"--config",
		"/dev/null",
		"--format",
		"json",
		"--exit-code",
		"0",
		target,
	];
	return scan(trivy, args, [0], (report) => {
		if (!report.Results?.some((result) => result.Packages?.length > 0)) {
			throw new Error(`No packages were found in ${target}`);
		}
		return report.Results.flatMap((result) => result.Vulnerabilities ?? []);
	});
}

function isBlocking({ Severity }) {
	return Severity === "HIGH" || Severity === "CRITICAL";
}

function reportSection(title, result, describe, blocking) {
	if (result.error)
		return `### ${title}\n\nAudit could not complete. See the workflow log.`;

	const { findings } = result;
	if (findings.length === 0) return `### ${title}\n\nNo findings.`;

	const descriptions = findings.map((finding) =>
		describe(finding).replaceAll(/\s+/gu, " "),
	);
	for (const description of descriptions) {
		console.log(`${title} | ${description}`);
	}
	const details = descriptions.slice(0, 15).map((description) => {
		return description
			.slice(0, 350)
			.replaceAll("&", "&amp;")
			.replaceAll("<", "&lt;")
			.replaceAll(">", "&gt;")
			.replaceAll("@", "&#64;");
	});
	return [
		`### ${title}`,
		"",
		`${findings.length} ${findings.length === 1 ? "finding" : "findings"}${blocking === undefined ? "" : `, ${blocking} blocking`}.`,
		"",
		"<details>",
		"<summary>Findings</summary>",
		"<pre>",
		...details,
		...(findings.length > details.length
			? ["Further findings are in the workflow log."]
			: []),
		"</pre>",
		"</details>",
	].join("\n");
}

const deprecations = pnpmAudit("deprecations");
const engines = pnpmAudit("engines");
const sections = [
	"## Dependency audit",
	`Node.js ${process.version} · ${process.platform}/${process.arch}`,
	reportSection("Deprecated packages", deprecations, (finding) => {
		const { name, version, deprecated, nonDeprecatedVersion, via } = finding;
		return [
			`${name}@${version}`,
			deprecated,
			nonDeprecatedVersion && `Non-deprecated version: ${nonDeprecatedVersion}`,
			via?.length && `Via: ${via.join(" → ")}`,
		]
			.filter(Boolean)
			.join(" | ");
	}),
	reportSection(
		"Runtime compatibility",
		engines,
		({ name, version, wanted, current, projects, via }) =>
			[
				`${name}@${version}`,
				`Requires: ${JSON.stringify(wanted)}`,
				`Current: ${JSON.stringify(current)}`,
				projects?.length && `Projects: ${projects.join(", ")}`,
				via?.length && `Via: ${via.join(" → ")}`,
			]
				.filter(Boolean)
				.join(" | "),
	),
];

let failed = Boolean(
	deprecations.error || engines.error || engines.findings?.length,
);
for (const target of [
	"pnpm-lock.yaml",
	"apps/ios/Package.resolved",
	"apps/ios/Packages/SPrivateAPI/Package.resolved",
]) {
	const result = trivyAudit(target);
	const blocking = result.findings?.filter((finding) =>
		isBlocking(finding),
	).length;
	result.findings?.sort(
		(a, b) => Number(isBlocking(b)) - Number(isBlocking(a)),
	);
	sections.push(
		reportSection(
			`Trivy · \`${target}\``,
			result,
			({
				Severity,
				VulnerabilityID,
				PkgName,
				InstalledVersion,
				FixedVersion,
			}) =>
				`${Severity} ${VulnerabilityID} · ${PkgName}@${InstalledVersion}${FixedVersion ? ` → ${FixedVersion}` : ""}`,
			blocking,
		),
	);
	failed ||= Boolean(result.error || blocking);
}

const report = `${sections.join("\n\n")}\n`;
writeFileSync(reportFile, report);
if (process.env.GITHUB_STEP_SUMMARY)
	appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
process.exitCode = failed ? 1 : 0;
