import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync,
  rmSync, symlinkSync, writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import test from "node:test";

const repo = fileURLToPath(new URL("../", import.meta.url));
const slug = "apolaris-guidelines";
const source = join(repo, "skills", slug);
const windows = process.platform === "win32";
const bash = windows
  ? resolve(execFileSync("git", ["--exec-path"], { encoding: "utf8" }).trim(), "../../../bin/bash.exe")
  : "bash";

const installers = [{
  name: "Bash",
  run: bash,
  script: "install.sh",
  options: (script, args) => [script, ...args.map(arg => /^(agent|global|version|update|uninstall)$/.test(arg) ? "--" + arg : arg)],
}];
if (windows) {
  installers.push({
    name: "PowerShell",
    run: "powershell.exe",
    script: "install.ps1",
    options: (script, args) => [
      "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", script,
      ...args.map(arg => /^(agent|global|version|update|uninstall)$/.test(arg) ? "-" + arg : arg),
    ],
  });
}

function sandbox(t) {
  const root = mkdtempSync(join(tmpdir(), "apolaris test "));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const project = join(root, "sample project");
  const home = join(root, "sample home");
  mkdirSync(project);
  mkdirSync(home);
  return { root, project, home };
}

function invoke(installer, box, args = [], overrides = {}) {
  const result = spawnSync(installer.run, installer.options(overrides.script ?? join(repo, installer.script), args), {
    cwd: box.project,
    encoding: "utf8",
    env: { ...process.env, HOME: box.home, USERPROFILE: box.home, GIT_ALLOW_PROTOCOL: "file", ...overrides.env },
    timeout: 20000,
  });
  if (result.error) throw result.error;
  return result;
}

function success(result) {
  assert.equal(result.status, 0, result.stderr);
}

function backups(host) {
  return readdirSync(host)
    .filter(name => name.startsWith("." + slug + ".backup."))
    .map(name => join(host, name, slug));
}

function contents(directory) {
  return readdirSync(directory, { withFileTypes: true }).map(entry => [
    entry.name,
    entry.isDirectory() ? contents(join(directory, entry.name)) : readFileSync(join(directory, entry.name)),
  ]);
}

for (const installer of installers) {
  test(installer.name + " installs the whole skill, backs up updates and uninstalls one copy", t => {
    const box = sandbox(t);
    const host = join(box.project, ".agents");
    const target = join(host, "skills", slug);
    const neighbor = join(host, "skills", "another-skill");
    mkdirSync(neighbor, { recursive: true });
    writeFileSync(join(neighbor, "SKILL.md"), "other skill");
    success(invoke(installer, box));
    assert.deepEqual(contents(target), contents(source));

    writeFileSync(join(target, "local-notes.md"), "keep these");
    const repeat = invoke(installer, box);
    assert.notEqual(repeat.status, 0);
    assert.match(repeat.stderr, /Already installed/);
    assert.deepEqual(backups(host), []);
    assert.equal(readFileSync(join(target, "local-notes.md"), "utf8"), "keep these");

    success(invoke(installer, box, ["update"]));
    assert.deepEqual(contents(target), contents(source));
    const [previous] = backups(host);
    assert.equal(readFileSync(join(previous, "local-notes.md"), "utf8"), "keep these");
    assert.deepEqual(readdirSync(host).filter(name => name.endsWith(".lock")), []);

    success(invoke(installer, box, ["uninstall"]));
    assert.equal(existsSync(target), false);
    assert.equal(readFileSync(join(neighbor, "SKILL.md"), "utf8"), "other skill");
    const removed = backups(host).filter(path => path !== previous);
    assert.equal(removed.length, 1);
    assert.deepEqual(contents(removed[0]), contents(source));
    success(invoke(installer, box, ["uninstall"]));
    assert.equal(backups(host).length, 2);
  });

  test(installer.name + " keeps host and global scope separate", t => {
    const box = sandbox(t);
    success(invoke(installer, box, ["agent", "claude-code"]));
    success(invoke(installer, box, ["agent", "gemini-cli", "global"]));
    assert.ok(existsSync(join(box.project, ".claude", "skills", slug, "SKILL.md")));
    assert.ok(existsSync(join(box.home, ".gemini", "skills", slug, "SKILL.md")));
    assert.equal(existsSync(join(box.project, ".gemini")), false);
    assert.equal(existsSync(join(box.home, ".claude")), false);
    assert.notEqual(invoke(installer, box, ["agent", "cursor", "global"]).status, 0);
    assert.equal(existsSync(join(box.home, ".cursor")), false);
  });

  test(installer.name + " keeps the installed copy after source and lock failures", t => {
    const box = sandbox(t);
    const host = join(box.project, ".agents");
    const target = join(host, "skills", slug);
    const lock = join(host, "." + slug + ".lock");
    success(invoke(installer, box));
    writeFileSync(join(target, "local.txt"), "previous install");

    const script = join(box.root, installer.script);
    copyFileSync(join(repo, installer.script), script);
    const invalidSource = invoke(installer, box, ["update"], { script });
    assert.notEqual(invalidSource.status, 0);
    assert.match(invalidSource.stderr, /Incomplete skill folder/);
    assert.equal(existsSync(lock), false);
    assert.deepEqual(backups(host), []);

    mkdirSync(lock);
    const concurrent = invoke(installer, box, ["update"]);
    assert.notEqual(concurrent.status, 0);
    assert.match(concurrent.stderr, /installer lock/);
    assert.ok(existsSync(lock));
    assert.equal(readFileSync(join(target, "local.txt"), "utf8"), "previous install");
  });

  test(installer.name + " fetches the requested tag and preserves the install if it is missing", t => {
    const box = sandbox(t);
    const remote = join(box.root, "empty remote");
    execFileSync("git", ["init", "--bare", "--quiet", remote]);
    success(invoke(installer, box));

    const missing = invoke(installer, box, ["update", "version", "99.99.99"], {
      env: {
        GIT_CONFIG_COUNT: "1",
        GIT_CONFIG_KEY_0: "url." + pathToFileURL(remote).href + ".insteadOf",
        GIT_CONFIG_VALUE_0: "https://github.com/ppolkadot/Apolaris-Guidelines.git",
      },
    });
    assert.notEqual(missing.status, 0);
    assert.match(missing.stderr, /couldn't find remote ref refs\/tags\/v99\.99\.99/);
    assert.deepEqual(contents(join(box.project, ".agents", "skills", slug)), contents(source));
    assert.deepEqual(readdirSync(join(box.project, ".agents")), ["skills"]);
  });

  test(installer.name + " refuses a linked skills directory", t => {
    const box = sandbox(t);
    const host = join(box.project, ".agents");
    const other = join(box.root, "linked directory");
    mkdirSync(host);
    mkdirSync(other);
    symlinkSync(other, join(host, "skills"), windows ? "junction" : "dir");
    const result = invoke(installer, box);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Expected a regular directory/);
    assert.deepEqual(readdirSync(other), []);
  });
}

test("Bash restores the previous install if the final move fails", t => {
  const box = sandbox(t);
  success(invoke(installers[0], box));
  const host = join(box.project, ".agents");
  const target = join(host, "skills", slug);
  const hook = join(box.root, "fail-move.sh").replaceAll("\\", "/");
  writeFileSync(join(target, "local.txt"), "previous install");
  writeFileSync(hook, 'mv() {\n  case "$2" in */.apolaris-guidelines.lock/staged) return 1 ;; esac\n  command mv "$@"\n}\n');

  const result = invoke(installers[0], box, ["update"], { env: { BASH_ENV: hook } });
  assert.notEqual(result.status, 0);
  assert.equal(readFileSync(join(target, "local.txt"), "utf8"), "previous install");
  assert.deepEqual(readdirSync(host), ["skills"]);
});
