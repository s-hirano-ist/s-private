import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
	chmodSync,
	copyFileSync,
	mkdirSync,
	mkdtempSync,
	readdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
// oxlint-disable-next-line vitest/no-import-node-test -- CI validates test selection before any pnpm dependencies are installed.
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
function selection(group) {
	const result = spawnSync(
		"/bin/bash",
		["apps/ios/scripts/test-without-building.sh", "--print-selection", group],
		{ cwd: root, encoding: "utf8" },
	);
	assert.equal(result.status, 0, result.stderr);
	return result.stdout.trim().split("\n").filter(Boolean);
}
const selects = (identifier, prefix) =>
	identifier === prefix || identifier.startsWith(`${prefix}/`);
function includes(identifier, arguments_) {
	const only = arguments_
		.filter((value) => value.startsWith("-only-testing:"))
		.map((value) => value.slice("-only-testing:".length));
	const skip = arguments_
		.filter((value) => value.startsWith("-skip-testing:"))
		.map((value) => value.slice("-skip-testing:".length));
	return (
		(only.length === 0 || only.some((prefix) => selects(identifier, prefix))) &&
		!skip.some((prefix) => selects(identifier, prefix))
	);
}

test("every UI test runs in exactly one CI group, including future tests", () => {
	const groups = new Map(
		["unit", "rss", "navigation", "ui", "layout"].map((group) => [
			group,
			selection(group),
		]),
	);
	const assignments = new Map();
	for (const file of readdirSync(
		new URL("../apps/ios/SPrivateUITests/", import.meta.url),
	).filter((candidate) => candidate.endsWith(".swift"))) {
		const source = readFileSync(
			new URL(`../apps/ios/SPrivateUITests/${file}`, import.meta.url),
			"utf8",
		);
		const className = source.match(/final class (\w+): XCTestCase/u)?.[1];
		assert.ok(className, file);
		for (const [, method] of source.matchAll(/func (test\w+)\(/gu)) {
			const identifier = `SPrivateUITests/${className}/${method}`;
			const matchingGroups = [...groups].filter(([, arguments_]) =>
				includes(identifier, arguments_),
			);
			assert.equal(matchingGroups.length, 1, identifier);
			assignments.set(identifier, matchingGroups[0][0]);
		}
	}
	assert.ok(assignments.size > 0);
	for (const [group, arguments_] of groups) {
		if (group === "unit") continue;
		for (const argument of arguments_.filter((value) =>
			value.startsWith("-only-testing:"),
		)) {
			const prefix = argument.slice("-only-testing:".length);
			assert.ok(
				[...assignments].some(
					([identifier, assignedGroup]) =>
						assignedGroup === group && selects(identifier, prefix),
				),
				`${group}: ${prefix} selects no assigned tests`,
			);
		}
	}
	const futureTests = {
		unit: "SPrivateTests/FutureTests/testFutureCase",
		rss: "SPrivateUITests/RssUITests/testFutureCase",
		layout: "SPrivateUITests/ImageGalleryUITests/testFutureCase",
		ui: "SPrivateUITests/FutureUITests/testFutureCase",
	};
	for (const [expectedGroup, identifier] of Object.entries(futureTests)) {
		assert.deepEqual(
			[...groups]
				.filter(([, arguments_]) => includes(identifier, arguments_))
				.map(([group]) => group),
			[expectedGroup],
		);
	}
});

test("local execution defaults to all tests and rejects unknown groups", () => {
	assert.deepEqual(selection("all"), []);
	const result = spawnSync(
		"/bin/bash",
		["apps/ios/scripts/test-without-building.sh", "--print-selection", "typo"],
		{ cwd: root },
	);
	assert.equal(result.status, 2);
});

function runtime(version, device, { suffix = "", isAvailable = true } = {}) {
	return {
		identifier: `com.apple.CoreSimulator.SimRuntime.iOS-${version.replaceAll(".", "-")}${suffix}`,
		version,
		isAvailable,
		supportedDeviceTypes: [
			{ identifier: `com.apple.CoreSimulator.SimDeviceType.${device}` },
		],
	};
}

function simulatorStartup(environment = {}) {
	const directory = mkdtempSync(join(tmpdir(), "ios-startup-"));
	try {
		const bin = join(directory, "bin");
		const scripts = join(directory, "apps/ios/scripts");
		const products = join(directory, "apps/ios/.derivedData/Build/Products");
		mkdirSync(bin, { recursive: true });
		mkdirSync(scripts, { recursive: true });
		mkdirSync(join(products, "Debug-iphonesimulator/SPrivate.app"), {
			recursive: true,
		});
		writeFileSync(join(products, "Fixture.xctestrun"), "");
		const script = join(scripts, "test-without-building.sh");
		copyFileSync(
			join(root, "apps/ios/scripts/test-without-building.sh"),
			script,
		);
		const log = join(directory, "calls.jsonl");
		const devices = join(directory, "devices.txt");
		writeFileSync(
			devices,
			`== Devices ==
-- iOS 26.5 --
    iPhone 17 (older-device) (Shutdown)
-- iOS 27.0 --
    iPhone 17 (test-device) (Shutdown)
    CI Audit iPhone 17 (custom-device) (Booted)
`,
		);
		const runtimes = join(directory, "runtimes.json");
		writeFileSync(
			runtimes,
			JSON.stringify({
				runtimes: [
					runtime("27.1", "iPhone-17"),
					runtime("27.0", "iPhone-17"),
					runtime("27.2", "iPhone-18-Pro", { suffix: "-iPhone19-4" }),
					runtime("27.3", "iPhone-17", { isAvailable: false }),
					runtime("28.0", "iPhone-17"),
				],
			}),
		);
		const command = `#!/usr/bin/env node
const fs = require("node:fs");
const name = require("node:path").basename(process.argv[1]);
const args = process.argv.slice(2);
fs.appendFileSync(process.env.IOS_STARTUP_LOG, JSON.stringify({ name, args }) + "\\n");
if (name === "xcrun") {
  const [command, kind] = args.slice(args[1] === "--set" ? 3 : 1);
  if (command === "list" && kind === "devices") {
    process.stdout.write(fs.readFileSync(process.env.IOS_DEVICE_LIST));
  }
  if (command === "list" && kind === "--json") {
    process.stdout.write(fs.readFileSync(process.env.IOS_RUNTIME_LIST));
  }
  if (command === "create") console.log("isolated-device");
  if (command === "bootstatus" && process.env.IOS_BOOT_FAILURE === "1") process.exit(1);
}
if (name === "xcodebuild" && process.env.IOS_TEST_FAILURE === "1") process.exit(65);
`;
		for (const name of ["xcrun", "xcodebuild"]) {
			writeFileSync(join(bin, name), command);
			chmodSync(join(bin, name), 0o755);
		}
		const result = spawnSync("/bin/bash", [script], {
			cwd: directory,
			encoding: "utf8",
			env: {
				...process.env,
				GITHUB_ACTIONS: "false",
				PATH: `${bin}:${process.env.PATH}`,
				IOS_STARTUP_LOG: log,
				IOS_DEVICE_LIST: devices,
				IOS_RUNTIME_LIST: runtimes,
				IOS_SIMULATOR_UDID: "",
				IOS_TEST_GROUP: "all",
				IOS_TEST_ISOLATED_SIMULATOR: "",
				RUNNER_TEMP: directory,
				...environment,
			},
		});
		return {
			result,
			calls: readFileSync(log, "utf8")
				.trim()
				.split("\n")
				.map((line) => JSON.parse(line)),
		};
	} finally {
		rmSync(directory, { recursive: true, force: true });
	}
}

test("Simulator boot and fixture startup precede XCTest on the same iOS 27 device", () => {
	const { result, calls } = simulatorStartup();
	assert.equal(result.status, 0, result.stderr);
	assert.match(result.stdout, /^\[all\] Simulator preparation: \d+s$/mu);
	assert.match(result.stdout, /^\[all\] Fixture app preparation: \d+s$/mu);
	assert.match(result.stdout, /^\[all\] XCTest command: \d+s \(exit 0\)$/mu);
	assert.deepEqual(
		calls.map(({ name, args }) => (name === "xcrun" ? args[1] : name)),
		["list", "boot", "bootstatus", "install", "launch", "xcodebuild"],
	);
	for (const call of calls.slice(1, -1))
		assert.equal(call.args[2], "test-device");
	assert.deepEqual(calls[2].args, [
		"simctl",
		"bootstatus",
		"test-device",
		"-b",
	]);
	assert.deepEqual(calls[4].args.slice(-2), [
		"-ui-testing-authenticated",
		"-ui-testing-list-fixtures",
	]);
	const testArguments = calls.at(-1).args;
	assert.ok(!testArguments.includes("-retry-tests-on-failure"));
	assert.equal(
		testArguments[testArguments.indexOf("-destination") + 1],
		"platform=iOS Simulator,id=test-device",
	);
});

test("an explicitly selected booted Simulator is reused without rebooting it", () => {
	const { result, calls } = simulatorStartup({
		IOS_SIMULATOR_UDID: "custom-device",
	});
	assert.equal(result.status, 0, result.stderr);
	assert.equal(
		calls.some(({ args }) => args[1] === "boot"),
		false,
	);
	assert.deepEqual(calls[1].args, [
		"simctl",
		"bootstatus",
		"custom-device",
		"-b",
	]);
	assert.ok(
		calls.at(-1).args.includes("platform=iOS Simulator,id=custom-device"),
	);
});

test("a failed Simulator boot stops before app installation and XCTest", () => {
	const { result, calls } = simulatorStartup({ IOS_BOOT_FAILURE: "1" });
	assert.equal(result.status, 1);
	assert.deepEqual(
		calls.map(({ args }) => args[1]),
		["list", "boot", "bootstatus"],
	);
});

test("CI isolates the device set throughout Simulator preparation and XCTest", () => {
	const { result, calls } = simulatorStartup({
		IOS_TEST_ISOLATED_SIMULATOR: "1",
	});
	assert.equal(result.status, 0, result.stderr);
	const deviceSet = calls[0].args[2];
	assert.match(deviceSet, /ios-test-devices\./u);
	const simulatorCalls = calls.filter(({ name }) => name === "xcrun");
	for (const { args } of simulatorCalls) {
		assert.deepEqual(args.slice(0, 3), ["simctl", "--set", deviceSet]);
	}
	assert.deepEqual(
		simulatorCalls.map(({ args }) => args[3]),
		[
			"list",
			"create",
			"boot",
			"bootstatus",
			"install",
			"launch",
			"shutdown",
			"delete",
		],
	);
	assert.equal(
		simulatorCalls[1].args.at(-1),
		"com.apple.CoreSimulator.SimRuntime.iOS-27-1",
	);
	for (const { args } of simulatorCalls.slice(2)) {
		assert.equal(args[4], "isolated-device");
	}
	const testCall = calls[6];
	assert.equal(testCall.name, "xcodebuild");
	assert.ok(testCall.args.includes(`-DVTSimulatorSetLocation=${deviceSet}`));
	assert.ok(
		testCall.args.includes("platform=iOS Simulator,id=isolated-device"),
	);
});

test("an isolated boot failure cleans up without starting the app or tests", () => {
	const { result, calls } = simulatorStartup({
		IOS_BOOT_FAILURE: "1",
		IOS_TEST_ISOLATED_SIMULATOR: "1",
	});
	assert.equal(result.status, 1);
	assert.deepEqual(
		calls.map(({ args }) => args[3]),
		["list", "create", "boot", "bootstatus", "shutdown", "delete"],
	);
});

test("XCTest preserves its failure status and reports elapsed time", () => {
	const { result } = simulatorStartup({
		IOS_TEST_FAILURE: "1",
		IOS_TEST_ISOLATED_SIMULATOR: "1",
	});
	assert.equal(result.status, 65);
	assert.match(result.stdout, /^\[all\] XCTest command: \d+s \(exit 65\)$/mu);
});

for (const group of ["navigation", "rss", "ui", "layout"]) {
	test(`GitHub Actions bounds and retries ${group} UI tests`, () => {
		const { result, calls } = simulatorStartup({
			GITHUB_ACTIONS: "true",
			IOS_TEST_GROUP: group,
		});
		assert.equal(result.status, 0, result.stderr);
		const { args } = calls.at(-1);
		const timeoutStart = args.indexOf("-test-timeouts-enabled");
		assert.ok(timeoutStart >= 0);
		assert.deepEqual(args.slice(timeoutStart, timeoutStart + 11), [
			"-test-timeouts-enabled",
			"YES",
			"-default-test-execution-time-allowance",
			"240",
			"-maximum-test-execution-time-allowance",
			"240",
			"-retry-tests-on-failure",
			"-test-iterations",
			"2",
			"-test-repetition-relaunch-enabled",
			"YES",
		]);
	});
}

test("GitHub Actions runs the unit group once", () => {
	const { result, calls } = simulatorStartup({
		GITHUB_ACTIONS: "true",
		IOS_TEST_GROUP: "unit",
	});
	assert.equal(result.status, 0, result.stderr);
	const { args } = calls.at(-1);
	assert.ok(!args.includes("-test-timeouts-enabled"));
	assert.ok(!args.includes("-retry-tests-on-failure"));
});
