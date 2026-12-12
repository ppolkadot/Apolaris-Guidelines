import { execFileSync } from "node:child_process";
function git(args) { return execFileSync("git", args, { encoding:"utf8" }).trim(); }
const [mode, baseline, extra] = process.argv.slice(2);
if (extra || !(mode === "--baseline" && !baseline || mode === "--check" && /^[a-f0-9]{40}(?:[a-f0-9]{24})?$/.test(baseline ?? ""))) {
  console.error("Usage: node scripts/check-audit.mjs --baseline | --check <baseline-commit>");
  process.exit(2);
}
try {
  const commit = git(["rev-parse","HEAD"]);
  const changes = git(["status","--porcelain=v1","--untracked-files=all","--ignore-submodules=none"]);
  if (changes || (mode === "--check" && commit !== baseline)) {
    console.error("Audit gate failed: HEAD or tracked/non-ignored worktree state changed.");
    process.exit(1);
  }
  console.log(mode === "--baseline" ? commit : "Audit gate passed: same HEAD, clean worktree and index.");
} catch (err) {
  console.error("Could not verify this checkout: " + err.message);
  process.exitCode = 2;
}
