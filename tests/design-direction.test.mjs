import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("new fixture tests additive product character and mixed direction without auto-grading design",()=>{
  const cases=JSON.parse(read("evals/evals.json"));
  const c=cases.find(x=>x.id==="mixed-script-wayfinding");
  assert.equal(c?.mode,"audit");
  const html=read(c.fixtures[0]);
  assert.match(html,/lang="ar" dir="rtl"/);
  assert.match(html,/Gate B-12/);
  assert.equal(/class="tags">([^\n]+)/.exec(html)?.[1].match(/<span>/g)?.length, 3);
  assert.ok(c.criteria.some(s=>/mixed|direction/i.test(s)));
});
