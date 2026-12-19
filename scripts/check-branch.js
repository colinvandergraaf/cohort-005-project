// Runs the commit hook's file checks over everything this branch changes, so
// `npm run check` passing means the commit will pass too. Covers committed,
// staged, unstaged and untracked files since the merge base with main.
// Usage: node scripts/check-branch.js

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8" }).trim().split("\n");

const mainRef = ["origin/main", "main"].find((ref) => {
  try {
    git("rev-parse", "--verify", "--quiet", ref);
    return true;
  } catch {
    return false;
  }
});
const base = git("merge-base", "HEAD", mainRef)[0];

const changed = [
  ...new Set([
    ...git("diff", "--name-only", base),
    ...git("ls-files", "--others", "--exclude-standard"),
  ]),
].filter((file) => file && existsSync(file));

const checks = [
  ["scripts/check-file-tokens.js", ...changed],
  ["scripts/check-lint-debt.js", "--base", base],
];
if (changed.some((file) => file.startsWith("app/modules/"))) {
  checks.push(["scripts/check-module-tests.js"]);
}

let failed = false;
for (const [script, ...args] of checks) {
  if (script === "scripts/check-file-tokens.js" && args.length === 0) continue;
  try {
    execFileSync("node", [script, ...args], { stdio: "inherit" });
  } catch {
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
