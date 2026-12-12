import { readFileSync, writeFileSync } from "node:fs";
const root = new URL("../", import.meta.url);
const src = readFileSync(new URL("skills/apolaris-guidelines/SKILL.md", root), "utf8").replace(/\r\n/g, "\n");
const end = src.indexOf("\n---\n", 4);
if (!src.startsWith("---\n") || end === -1) throw new Error("Missing skill frontmatter");
const body = src.slice(end + 5)
  .replace(/^<!-- native-only:start -->\n[\s\S]*?^<!-- native-only:end -->\n?/gm,"")
  .replace(/\n{3,}/g,"\n\n").trim();
if (/^ {0,3}\[[^\]\n]+\]:/m.test(body)) throw new Error("Use inline Markdown links only");
if (/<!-- native-only:|\]\((?!https?:\/\/|#)/i.test(body)) throw new Error("Prompt depends on an unavailable reference");
const prompt = body.replace("# Apolaris Guidelines", "# Apolaris Guidelines: portable prompt") +
  "\n\nUse these instructions in a chat without a skill loader. Analyze only the material the user provides. If you cannot edit, do not claim to have changed anything; offer a proposal when asked. If you cannot verify the interface live, mark the limits of your static evidence.\n";
const out = new URL("PORTABLE-PROMPT.md", root);
if (process.argv.includes("--check")) {
  if (readFileSync(out, "utf8").replace(/\r\n/g, "\n") !== prompt) throw new Error("Run node scripts/build-portable.mjs to regenerate PORTABLE-PROMPT.md");
} else {
  writeFileSync(out, prompt);
}
