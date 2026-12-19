// Lints files with the debt exemption lists in .oxlintrc.json switched off, so
// a reviewer sees every violation in a legacy file the diff touches without
// editing the config. The same rules as scripts/check-lint-debt.js count as
// debt.
// Usage: npm run lint:strict -- <file>...

import { execFileSync } from "node:child_process";
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const DEBT_RULES = new Set([
  "max-lines",
  "max-lines-per-function",
  "max-params",
  "max-depth",
  "input/no-number-coercion",
]);

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("Usage: npm run lint:strict -- <file>...");
  process.exit(2);
}

// .oxlintrc.json allows whole-line // comments; JSON.parse does not.
const config = JSON.parse(
  readFileSync(".oxlintrc.json", "utf8").replace(/^\s*\/\/.*$/gm, "")
);

const isDebt = ({ rules }) =>
  Object.keys(rules ?? {}).every((rule) => DEBT_RULES.has(rule));

const strict = {
  ...config,
  overrides: (config.overrides ?? []).filter((override) => !isDebt(override)),
};
delete strict.$schema;

// oxlint resolves override globs and plugin paths from the config's folder,
// so the strict config sits beside .oxlintrc.json (and in .gitignore).
const path = ".oxlintrc.strict.json";
writeFileSync(path, JSON.stringify(strict));

let status = 0;
try {
  execFileSync("npx", ["oxlint", "-c", path, ...files], { stdio: "inherit" });
} catch (error) {
  status = error.status ?? 1;
} finally {
  rmSync(path, { force: true });
}
process.exit(status);
