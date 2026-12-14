# Install Apolaris Guidelines

## Install from GitHub with `npx`

Run this in the project that should get the skill. It requires Node.js with npm, Git, and network access.

~~~sh
npx --yes skills add ppolkadot/Apolaris-Guidelines --skill apolaris-guidelines --agent codex --copy --yes
~~~

This copies the skill from the repository's default branch into `.agents/skills/apolaris-guidelines/` and writes `skills-lock.json` in the project. Reopen Codex and use `$apolaris-guidelines`.

## Run the installer

Clone or download the repository's current branch. Open a terminal in the project that should get the skill. Run the script from the downloaded copy using its full path. The installer copies the bundled skill and works offline.

**Windows PowerShell 5.1 or later**

~~~powershell
& 'C:\path\to\Apolaris-Guidelines\install.ps1' -Agent codex
~~~

**macOS or Linux**

~~~sh
bash /path/to/Apolaris-Guidelines/install.sh --agent codex
~~~

| Agent | Project folder | Open it with |
| --- | --- | --- |
| `codex`, `devin`, `zed` | `.agents/skills/apolaris-guidelines/` | `$apolaris-guidelines` in Codex or the agent's skill picker |
| `claude-code` | `.claude/skills/apolaris-guidelines/` | `/apolaris-guidelines` |
| `gemini-cli` | `.gemini/skills/apolaris-guidelines/` | Check `/skills list` and ask to use Apolaris |
| `copilot` | `.github/skills/apolaris-guidelines/` | Select or request the skill in Copilot Chat |
| `cursor` | `.cursor/skills/apolaris-guidelines/` | Select the skill in Cursor |
| `windsurf` | `.windsurf/skills/apolaris-guidelines/` | Select the skill in a client using the legacy path |
| [`junie`](https://junie.jetbrains.com/docs/agent-skills.html) | `.junie/skills/apolaris-guidelines/` | Check `/skills` |
| [`opencode`](https://opencode.ai/docs/skills/) | `.opencode/skills/apolaris-guidelines/` | Ask the agent to load Apolaris |
| [`cline`](https://docs.cline.bot/customization/skills) | `.cline/skills/apolaris-guidelines/` | Select the skill in the Skills panel |

Codex is the default. For a personal install, add `-Global` or `--global` with `codex`, `claude-code`, `gemini-cli`, or `zed`. The installer uses the same folder path under your home directory. Hosts that share a path use the same installed copy.

Add `-Version 0.7.0` or `--version 0.7.0` to install the tagged release. This requires Git and network access. Use the installer from the current branch even when installing v0.7.0.

## Copy it manually

Download the [v0.7.0 source ZIP](https://github.com/ppolkadot/Apolaris-Guidelines/archive/refs/tags/v0.7.0.zip) or use a local checkout. Copy the whole `skills/apolaris-guidelines` folder to the matching project path above. Keep `SKILL.md`, `references/`, and `LICENSE` together. See the [compatibility guide](COMPATIBILITY.md) for other clients.

## Check it loaded

Open a fresh agent session from the project root and select Apolaris. Try this read-only check.

> Audit this checkout for clutter and unclear labels. Preserve the prices, error recovery, and keyboard access. Do not edit files.

If the skill doesn't show up, check that `SKILL.md` is one level below the client's skill directory, the workspace is trusted, and the files are on the machine or container running the agent. Keep one copy per workspace to avoid duplicate choices.

## Updating and removing

For an `npx` install, use the [Skills CLI commands](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) to update or remove the skill.

For a script install, run the installer with the same agent and scope. Add `-Update` or `--update` to replace the whole folder. Add `-Uninstall` or `--uninstall` to remove it from the host's skill directory.

Both actions move the previous folder to a backup outside the skill directory and print its path. To restore it, uninstall any replacement and move the backup folder back to the original path. For manual updates, back up the old copy and replace the whole folder. For manual uninstall, move the installed folder out of the skill directory. Reopen the agent session after the change.

## No native skill loader?

Paste the [portable prompt](PORTABLE-PROMPT.md) in chat, then provide the screen, code, or existing design. Paste only material you're allowed to share with that service. The prompt doesn't grant editing or browser access.
