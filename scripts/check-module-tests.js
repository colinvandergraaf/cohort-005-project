// Fails when a module in app/modules/ has no test file in its tests/ folder.
// A module's behaviour is what the rest of the app relies on, and mutation
// testing can only guard behaviour a test exercises.
// Usage: node scripts/check-module-tests.js (it checks every module; any
// arguments lint-staged passes are ignored)

import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const MODULES = "app/modules";
const TEST_FILE = /\.test\.tsx?$/;

const untested = readdirSync(MODULES, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => join(MODULES, entry.name))
  .filter((dir) => {
    const tests = join(dir, "tests");
    if (!existsSync(tests)) return true;
    return !readdirSync(tests, { recursive: true }).some((file) =>
      TEST_FILE.test(String(file))
    );
  });

if (untested.length > 0) {
  console.error("These modules have no tests:\n");
  for (const dir of untested) console.error(`  ${dir}`);
  console.error(`
Add <module>/tests/<name>.test.ts that exercises the module through its entry
points. Build its data with createTestDb() and pass that db in; a module that
imports the app's db directly needs a \`db\` parameter first. See
app/modules/README.md and app/modules/example/.`);
  process.exit(1);
}
