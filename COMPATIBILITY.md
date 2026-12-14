# Compatibility

Apolaris uses the [Agent Skills standard](https://agentskills.io/specification). Support depends on the app that hosts the model, not the model family. Use one copy of the **whole** `apolaris-guidelines` folder, including `references/`. The destinations below are documented; they have not all been tested live with this package. Links and install guidance were reviewed on 2026-12-12. Offline tests guard this table against accidental edits, not future vendor changes or runtime differences.

| Host | Project setup and invocation |
| --- | --- |
| [OpenAI Codex](https://learn.chatgpt.com/docs/build-skills), including ChatGPT desktop, CLI and Codex IDE extension | Copy into `.agents/skills/`; use `$apolaris-guidelines` in Codex CLI or the IDE extension. In ChatGPT where the skill is installed and available, use the `@` picker. |
| [Claude Code](https://code.claude.com/docs/en/skills), including supported editor integrations | Copy into `.claude/skills/`; use `/apolaris-guidelines`. For personal use, put it under `~/.claude/skills/`. |
| [GitHub Copilot in VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills) and [Copilot CLI](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) | Copy into `.github/skills/`; check the client’s skill list, then choose the skill or ask Copilot to use it. |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | Copy into `.gemini/skills/`; check `/skills list` after opening the workspace. Gemini Code Assist versions without skill loading can use the portable prompt. |
| [Cursor / Grok Agents Window](https://docs.grok.com/build/agents-window/skills) | Copy into `.agents/skills/` or `.cursor/skills/` (one copy); select the skill in the agent UI. Remote runtimes may use a different filesystem. |
| [Devin Local / Windsurf](https://docs.devin.ai/desktop/devin-local/customizations) | Use `.agents/skills/` with current Devin Local; `.windsurf/skills/` is the legacy Cascade location. Check the skill list for your installed client. |
| [JetBrains AI Assistant](https://www.jetbrains.com/help/ai-assistant/agent-skills.html) | Add the repository’s `skills/` directory as a local source in Skills; install for Claude Agent or Codex, then use **Try in chat**. |
| [JetBrains Junie CLI](https://junie.jetbrains.com/docs/agent-skills.html) | In a trusted project, copy into `.junie/skills/`; check the skill catalog. Do not assume the same loader in other JetBrains agents. |
| [Zed Agent](https://zed.dev/docs/ai/skills) | Copy into `.agents/skills/`; use the slash picker. External agents in Zed follow their own conventions. |
| [OpenCode](https://opencode.ai/docs/skills/) | Copy into `.opencode/skills/`; ask the agent to load `apolaris-guidelines`. |
| [Cline](https://docs.cline.bot/customization/skills) | Copy into `.cline/skills/`; use `/apolaris-guidelines` or select it in the Skills panel. |

See the [installation guide](INSTALL.md) for installer commands, manual copy, verification, and updates.

## When the client has no loader

Paste [PORTABLE-PROMPT.md](PORTABLE-PROMPT.md) as instructions, then attach only the screenshots, code, or requirements the model needs. This is the manual route for standard chat clients (ChatGPT, Claude, Gemini, Copilot, Grok, DeepSeek, Qwen and local model frontends), IDE assistants without skills, and API calls. Availability of attachments and editing varies. If the assistant has only screenshots, ask for an audit. Never assume it can execute changes or verify the UI.

## Migrate from Polaris Guidelines 0.2

Uninstall the old skill in the tool that loaded it, then copy the new folder into that tool’s project location and reopen the session. Replace old commands such as `$polaris-guidelines` with the new name. Do not leave both installed in the same project. No installer changes global settings.
