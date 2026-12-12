import assert from "node:assert/strict";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, extname, isAbsolute, join, relative, resolve, sep } from "node:path";

const text = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const noFence = (md) => md.replace(/^(?: {0,3})(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[ \t]*$/gm, "");
const links = (md) => [...noFence(md).matchAll(/\[[^\]\n]+\]\(<?([^>\s)]+)>?(?:\s+"[^"]*")?\)/g)].map(m => m[1]);

// Supports the project's simple scalar fields, without requiring an install.
function scalar(header, key) {
  const line = new RegExp("^" + key + ":[ \\t]*(.*)$", "m").exec(header);
  assert.ok(line, "missing frontmatter " + key);
  const value = line[1].trim();
  if (/^[>|][-+]?$/u.test(value)) {
    const rest = header.slice(line.index + line[0].length + 1);
    return rest.split("\n").filter((_, i, a) => a.slice(0,i+1).every(x => /^\s/.test(x))).join(" ").trim();
  }
  return /^(["']).*\1$/u.test(value) ? value.slice(1,-1) : value;
}

function headings(md) {
  const ids = new Set();
  for (const [, heading] of noFence(md).matchAll(/^ {0,3}#{1,6}\s+(.+?)[ \t]*#*[ \t]*$/gm)) {
    const slug = heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, "").replace(/\s/g, "-");
    let id = slug;
    for (let i=1; ids.has(id); i++) id=slug+"-"+i;
    ids.add(id);
  }
  return ids;
}

export function verifySkill(directory) {
  const root = resolve(directory);
  const entry = join(root, "SKILL.md");
  const md = text(entry);
  const front = /^---\n([\s\S]*?)\n---\n/.exec(md);
  assert.ok(front, "missing YAML frontmatter");
  const name = scalar(front[1], "name");
  assert.match(name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(name.length <= 64 && name === basename(root), "name must match skill directory");
  const description = scalar(front[1], "description");
  assert.ok(description.length > 0 && description.length <= 1024, "description length out of bounds");

  const markdown = new Set();
  function walk(folder) {
    for (const file of readdirSync(folder, {withFileTypes: true})) {
      const path = join(folder, file.name);
      assert.ok(!file.isSymbolicLink(), "symlink in skill: " + relative(root,path));
      if (file.isDirectory()) walk(path);
      else if (file.isFile() && extname(path).toLowerCase() === ".md") markdown.add(path);
    }
  }
  walk(root);

  const seen = new Set();
  function visit(path) {
    if (seen.has(path)) return;
    seen.add(path);
    const source = text(path);
    assert.doesNotMatch(noFence(source), /^ {0,3}\[[^\]\n]+\]:/m, "Use inline Markdown links only");
    const words = source.trim().split(/\s+/u).length;
    assert.ok(words <= (path === entry ? 1000 : 900), "word budget exceeded: " + relative(root,path));
    assert.doesNotMatch(source, /[?&](?:utm_[a-z_]+|bqrl|avpt)=/i, "tracking parameters");
    for (const link of links(source)) {
      if (/^https?:\/\//i.test(link)) continue;
      const [target, fragment] = link.split("#", 2).map(decodeURIComponent);
      const dest = target ? resolve(dirname(path),target) : path;
      const rel = relative(root,dest);
      assert.ok(!isAbsolute(rel) && rel !== ".." && !rel.startsWith(".."+sep), "link points outside skill: " + link);
      let file;
      try { file = lstatSync(dest); } catch { assert.fail("missing file: " + link); }
      assert.ok(file.isFile(), "target is not a file: " + link);
      if (extname(dest).toLowerCase() === ".md") {
        if (fragment) assert.ok(headings(text(dest)).has(fragment), "missing heading: " + link);
        visit(dest);
      }
    }
  }
  visit(entry);
  for (const path of markdown) assert.ok(seen.has(path), "unreachable Markdown: " + relative(root,path));
}
