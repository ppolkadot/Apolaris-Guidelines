import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

test("documented host rows keep a known official reference and the expected install path",()=>{
  const md=readFileSync(new URL("../COMPATIBILITY.md",import.meta.url),"utf8");
  const expected=[
    ["learn.chatgpt.com/docs/build-skills",".agents/skills/"],
    ["code.claude.com/docs/en/skills",".claude/skills/"],
    ["code.visualstudio.com/docs/agent-customization/agent-skills",".github/skills/"],
    ["docs.github.com/en/copilot/concepts/customizations/agent-skills",".github/skills/"],
    ["geminicli.com/docs/cli/skills/",".gemini/skills/"],
    ["docs.grok.com/build/agents-window/skills",".cursor/skills/"],
    ["docs.devin.ai/desktop/devin-local/customizations",".windsurf/skills/"],
    ["www.jetbrains.com/help/ai-assistant/agent-skills.html","skills/"],
    ["junie.jetbrains.com/docs/agent-skills.html",".junie/skills/"],
    ["zed.dev/docs/ai/skills",".agents/skills/"],
    ["opencode.ai/docs/skills/",".opencode/skills/"],
    ["docs.cline.bot/customization/skills",".cline/skills/"],
  ];
  const rows=md.split(/\r?\n/).filter(l=>l.startsWith("| ["));
  const actual=rows.flatMap(l=>[...l.matchAll(/\[[^\]]+\]\(https:\/\/([^\s)]+)\)/g)].map(m=>[m[1],l]));
  assert.deepEqual(actual.map(([url])=>url).sort(),expected.map(([url])=>url).sort());
  for(const [url,path] of expected) assert.ok(actual.some(([link,row])=>link===url&&row.includes(path)),url);
});
