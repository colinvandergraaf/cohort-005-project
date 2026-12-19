// Fails when a commit adds a file to one of the debt exemption lists in
// .oxlintrc.json (the size limits, and Number() on request input). Those lists are debt to pay down: a file leaves when it is
// split, and nothing new joins. A new file passes the size rules on its own.
// Usage: node scripts/check-lint-debt.js [--base <ref>] [path/to/.oxlintrc.json]
// The base defaults to HEAD (the commit hook); scripts/check-branch.js passes
// the merge base with main.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const DEBT_RULES = new Set([
  "max-lines",
  "max-lines-per-function",
  "max-params",
  "max-depth",
  "input/no-number-coercion",
]);

// .oxlintrc.json allows whole-line // comments; JSON.parse does not.
const parse = (text) => JSON.parse(text.replace(/^\s*\/\/.*$/gm, ""));

// Each debt list, keyed by the rules it turns off.
function debtLists(config) {
  const lists = new Map();
  for (const { files, rules } of config.overrides ?? []) {
    const ruleNames = Object.keys(rules ?? {});
    if (ruleNames.length === 0) continue;
    if (!ruleNames.every((rule) => DEBT_RULES.has(rule))) continue;
    const key = ruleNames.sort().join(", ");
    lists.set(key, new Set([...(lists.get(key) ?? []), ...files]));
  }
  return lists;
}

function baseConfig(ref, file) {
  try {
    return execFileSync("git", ["show", `${ref}:${file}`], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return null; // first commit of the file: nothing to compare against
  }
}

const args = process.argv.slice(2);
const baseFlag = args.indexOf("--base");
const ref = baseFlag === -1 ? "HEAD" : args.splice(baseFlag, 2)[1];
const file = (args[0] ?? ".oxlintrc.json")
  .replaceAll("\\", "/")
  .replace(`${process.cwd()}/`, "");
const base = baseConfig(ref, file);
if (base === null) process.exit(0);

const before = debtLists(parse(base));
const after = debtLists(parse(readFileSync(file, "utf8")));

const added = [];
for (const [rules, files] of after) {
  // A list with no counterpart at the base is a new rule's starting debt.
  if (!before.has(rules)) continue;
  for (const path of files) {
    if (!before.get(rules).has(path)) added.push({ rules, path });
  }
}

if (added.length > 0) {
  console.error(
    `These files were added to a lint exemption list in ${file}:\n`
  );
  for (const { rules, path } of added) {
    console.error(`  ${path}  (${rules} off)`);
  }
  console.error(`
The exemption lists only shrink. Take the entry out and make the file pass:
extract functions until each is under the limit, group parameters into an
options object, and parse request input with a zod schema. A file you split
out of a legacy file is new code, and meets the rules in full.`);
  process.exit(1);
}
