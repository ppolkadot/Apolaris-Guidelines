import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("design direction preserves an existing brand and works in the portable prompt",()=>{
  const core=read("skills/apolaris-guidelines/SKILL.md");
  const portable=read("PORTABLE-PROMPT.md");
  for(const md of [core,portable]){
    assert.match(md,/Direction note/);
    assert.match(md,/localized content before visual polish/);
    assert.match(md,/preserve.*(?:brand|identity)/i);
  }
  assert.match(core,/references\/design-direction\.md/);
  assert.match(read("skills/apolaris-guidelines/references/design-direction.md"), /Direction and script come first/);
});
test("new fixture tests additive product character and mixed direction without auto-grading design",()=>{
  const cases=JSON.parse(read("evals/evals.json"));
  const c=cases.find(x=>x.id==="mixed-script-wayfinding");
  assert.equal(c?.mode,"audit");
  const html=read(c.fixtures[0]);
  assert.match(html,/lang="ar" dir="rtl"/);
  assert.match(html,/Gate B-12/);
  assert.ok(c.criteria.some(s=>/brand|identity/i.test(s)));
  assert.ok(c.criteria.some(s=>/mixed|direction/i.test(s)));
});
