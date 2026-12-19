import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const sonarDirectory = dirname(require.resolve("eslint-plugin-sonarjs"));

// Load the configured rules directly. The full plugin eagerly imports rules
// that require the removed TypeScript compiler API.
function loadRule(ruleId) {
	return require(join(sonarDirectory, ruleId, "index.js")).rule;
}

export default {
	rules: {
		"code-eval": loadRule("S1523"),
		"cognitive-complexity": loadRule("S3776"),
		"max-switch-cases": loadRule("S1479"),
		"no-all-duplicated-branches": loadRule("S3923"),
		"no-case-label-in-switch": loadRule("S1219"),
		"no-collapsible-if": loadRule("S1066"),
		"no-dead-store": loadRule("S1854"),
		"no-duplicate-string": loadRule("S1192"),
		"no-element-overwrite": loadRule("S4143"),
		"no-empty-collection": loadRule("S4158"),
		"no-extra-arguments": loadRule("S930"),
		"no-gratuitous-expressions": loadRule("S2589"),
		"no-hardcoded-passwords": loadRule("S2068"),
		"no-hardcoded-secrets": loadRule("S6418"),
		"no-identical-conditions": loadRule("S1862"),
		"no-identical-expressions": loadRule("S1764"),
		"no-identical-functions": loadRule("S4144"),
		"no-ignored-exceptions": loadRule("S2486"),
		"no-invariant-returns": loadRule("S3516"),
		"no-inverted-boolean-check": loadRule("S1940"),
		"no-literal-call": loadRule("S6958"),
		"no-nested-assignment": loadRule("S1121"),
		"no-nested-conditional": loadRule("S3358"),
		"no-os-command-from-path": loadRule("S4036"),
		"no-redundant-boolean": loadRule("S1125"),
		"no-redundant-jump": loadRule("S3626"),
		"no-same-argument-assert": loadRule("S5863"),
		"no-same-line-conditional": loadRule("S3972"),
		"no-small-switch": loadRule("S1301"),
		"no-unthrown-error": loadRule("S3984"),
		"no-unused-collection": loadRule("S4030"),
		"no-use-of-empty-return-value": loadRule("S3699"),
		"non-existent-operator": loadRule("S2757"),
		"prefer-object-literal": loadRule("S2428"),
		"prefer-single-boolean-return": loadRule("S1126"),
		"prefer-while": loadRule("S1264"),
		"updated-loop-counter": loadRule("S2310"),
	},
};
