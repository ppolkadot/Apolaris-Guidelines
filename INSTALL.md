# Install Apolaris Guidelines

Apolaris is a folder of instructions and references, not a plugin executable. Copy the whole folder into a skill directory your agent recognizes. You do not need Node.js, npm, an API key, or an installer to use it.

## 1. Choose the right folder

Download the [v0.7.0 source ZIP](https://github.com/ppolkadot/Apolaris-Guidelines/archive/refs/tags/v0.7.0.zip) or clone the repository. Inside it, find `skills/apolaris-guidelines`. Copy that folder, not the outer repository and not just the Markdown file.

| Where you're using it | Put the folder here | Open it with |
| --- | --- | --- |
| Claude Code | `.claude/skills/apolaris-guidelines/` in the project | `/apolaris-guidelines` |
| Codex | `.agents/skills/apolaris-guidelines/` in the project | `$apolaris-guidelines` or the skill picker |
| GitHub Copilot in VS Code | `.github/skills/apolaris-guidelines/` in the project | Select or request the skill in Copilot Chat |
| Gemini CLI | `.gemini/skills/apolaris-guidelines/` in the project | Check `/skills list` and ask to use Apolaris |
| Other clients | See [the compatibility guide](COMPATIBILITY.md) | Use the app's picker or the portable prompt below |

For example, in Claude Code the installed entry point is `.claude/skills/apolaris-guidelines/SKILL.md`, with `references/` and `LICENSE` next to it. Start project-local so the skill doesn't affect unrelated projects.

## 2. Copy it

**File Explorer or Finder:** Open your project, turn on hidden files if necessary, create the client folder from the table, and drop the complete `apolaris-guidelines` folder inside it.

**PowerShell:** Run this from the project that should get the skill. Set `$parent` to the client path from the table if you aren't using Codex.

~~~powershell
$parent = '.agents/skills'
$target = Join-Path $parent 'apolaris-guidelines'
if (Test-Path -LiteralPath $target) { throw 'Apolaris is already here; see Updating below.' }
$tempRoot = (Resolve-Path -LiteralPath ([IO.Path]::GetTempPath())).Path
$src = (New-Item -ItemType Directory -Path (Join-Path $tempRoot ([IO.Path]::GetRandomFileName())) -ErrorAction Stop).FullName
try {
  git clone --depth 1 --branch v0.7.0 https://github.com/ppolkadot/Apolaris-Guidelines.git (Join-Path $src 'source')
  if ($LASTEXITCODE -ne 0) { throw 'Clone failed.' }
  New-Item -ItemType Directory -Force -Path $parent | Out-Null
  Copy-Item -LiteralPath (Join-Path $src 'source/skills/apolaris-guidelines') -Destination $target -Recurse -ErrorAction Stop
} finally {
  $resolved = Resolve-Path -LiteralPath $src -ErrorAction SilentlyContinue
  if ($resolved -and $resolved.Path -eq $src -and (Split-Path -Parent $resolved.Path).TrimEnd([char]92,[char]47) -eq $tempRoot.TrimEnd([char]92,[char]47)) {
    Remove-Item -LiteralPath $resolved.Path -Recurse -Force
  }
}
~~~

**macOS/Linux:** Run this from the project root. Set `parent` to the client path if needed.

~~~sh
(
  set -eu
  parent=.agents/skills
  target="$parent/apolaris-guidelines"
  if [ -e "$target" ] || [ -L "$target" ]; then
    printf '%s\n' 'Apolaris is already here; see Updating below.' >&2
    exit 1
  fi
  src=$(mktemp -d)
  trap 'rm -rf -- "$src"' EXIT
  git clone --depth 1 --branch v0.7.0 https://github.com/ppolkadot/Apolaris-Guidelines.git "$src/source"
  mkdir -p "$parent"
  cp -R "$src/source/skills/apolaris-guidelines" "$target"
)
~~~

## 3. Check it loaded

Open a fresh agent session from the project root. Select Apolaris explicitly, then ask it to review one screen. For a quick read-only check, try:

> Audit this checkout for clutter and unclear labels. Preserve the prices, error recovery, and keyboard access. Do not edit files.

If the skill doesn't show up, check that `SKILL.md` is one level below the client skill directory, the workspace is trusted, and you're editing files on the machine or container that actually runs the agent. Some clients don't discover nested folders or require a restart. Keep one copy per workspace to avoid duplicate choices.

## No native skill loader?

Paste the [portable prompt](PORTABLE-PROMPT.md) in chat, then provide the screen, code, or existing design. Paste only material you're allowed to share with that service. The prompt doesn't grant editing or browser access.

## Updating and removing

If you have local changes, back up the installed folder first. Replace the whole folder with the chosen release, rather than overwriting only `SKILL.md`. Keep the package version pinned if you need repeatable reviews. To uninstall, remove only that installed `apolaris-guidelines` folder and reopen the agent session.
