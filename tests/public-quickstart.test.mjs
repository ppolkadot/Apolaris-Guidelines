import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("public quick start names the copyable package and concrete host entry points",()=>{
  const start=read("INSTALL.md");
  for(const host of [".agents",".claude",".gemini",".github"])assert.ok(start.includes(host+"/skills/apolaris-guidelines/"),host);
  assert.match(start,/references\//);
  assert.match(start,/PORTABLE-PROMPT\.md/);
  assert.match(read("README.md"),/\]\(INSTALL\.md\)/);
});
