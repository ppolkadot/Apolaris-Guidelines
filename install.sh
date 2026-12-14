#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'EOF'
Usage: bash install.sh [--agent NAME] [--global] [--version X.Y.Z] [--update | --uninstall]
Agents: codex (default), claude-code, gemini-cli, copilot, cursor, devin,
        windsurf, junie, zed, opencode, cline
Global: codex, claude-code, gemini-cli, zed
Run from the project root. --version fetches a release tag with Git.
EOF
}

fail() {
  printf '%s\n' "$*" >&2
  exit 1
}

agent=codex
version=
global=false
update=false
uninstall=false
while [ "$#" -gt 0 ]; do
  case "$1" in
    --agent) [ "$#" -ge 2 ] || fail "Missing agent."; agent=$2; shift ;;
    --version)
      [ "$#" -ge 2 ] && [[ "$2" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] ||
        fail "Use --version X.Y.Z."
      version=$2
      shift
      ;;
    --global) global=true ;;
    --update) update=true ;;
    --uninstall) uninstall=true ;;
    -h|--help) usage; exit 0 ;;
    *) fail "Unknown option: $1. Run with --help." ;;
  esac
  shift
done
if $uninstall && { $update || [ -n "$version" ]; }; then
  fail "Use --uninstall without --update or --version."
fi

case "$agent" in
  codex|devin|zed) profile=.agents ;;
  claude-code) profile=.claude ;;
  gemini-cli) profile=.gemini ;;
  copilot) profile=.github ;;
  cursor) profile=.cursor ;;
  windsurf) profile=.windsurf ;;
  junie) profile=.junie ;;
  opencode) profile=.opencode ;;
  cline) profile=.cline ;;
  *) fail "Unknown agent: $agent. Run with --help." ;;
esac
root=$(pwd -P)
if $global; then
  case "$agent" in
    codex|claude-code|gemini-cli|zed) root=$(cd -- "${HOME:?Home directory is unset.}" && pwd -P) ;;
    *) fail "Global install is unavailable for $agent. Run with --help." ;;
  esac
fi

exists() {
  [ -e "$1" ] || [ -L "$1" ]
}

check_directory() {
  if exists "$1" && { [ -L "$1" ] || [ ! -d "$1" ]; }; then
    fail "Expected a regular directory: $1"
  fi
}

slug=apolaris-guidelines
host_dir="$root/$profile"
skills="$host_dir/skills"
target="$skills/$slug"
lock="$host_dir/.$slug.lock"
backup_dir=
backup=

check_directory "$host_dir"
check_directory "$skills"
if $uninstall && ! exists "$target"; then
  printf 'Already absent: %s\n' "$target"
  exit 0
fi
mkdir -p -- "$host_dir"
mkdir -- "$lock" || fail "Could not acquire installer lock: $lock"

cleanup() {
  if ! $uninstall && [ -n "$backup" ] && exists "$backup" && ! exists "$target"; then
    if ! mv -- "$backup" "$target"; then
      printf 'Restore the previous install from %s\n' "$backup" >&2
    fi
  fi
  rm -rf -- "$lock"
  if [ -n "$backup_dir" ] && ! exists "$backup"; then
    rmdir -- "$backup_dir"
  fi
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

check_directory "$target"
if exists "$target" && ! $update && ! $uninstall; then
  fail "Already installed at $target. Run with --update to replace it."
fi

if ! $uninstall; then
  source_root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)
  if [ -n "$version" ]; then
    source_root="$lock/source"
    git init --quiet "$source_root"
    git -C "$source_root" fetch --quiet --depth 1 --no-tags \
      https://github.com/ppolkadot/Apolaris-Guidelines.git "refs/tags/v$version"
    git -C "$source_root" checkout --quiet --detach FETCH_HEAD
  fi

  source="$source_root/skills/$slug"
  if [ ! -f "$source/SKILL.md" ] || [ ! -f "$source/LICENSE" ] || [ ! -d "$source/references" ]; then
    fail "Incomplete skill folder: $source"
  fi
  unusual_entries=$(find "$source" ! -type d ! -type f -print)
  [ -z "$unusual_entries" ] || fail "Skill folder contains links or special files: $source"
  cp -RP -- "$source" "$lock/staged"
  mkdir -p -- "$skills"
fi

if exists "$target"; then
  backup_dir=$(mktemp -d "$host_dir/.$slug.backup.XXXXXXXX")
  backup="$backup_dir/$slug"
  mv -- "$target" "$backup"
  printf 'Backup: %s\n' "$backup"
fi

if $uninstall; then
  printf 'Uninstalled: %s\n' "$target"
else
  mv -- "$lock/staged" "$target"
  printf 'Installed: %s\n' "$target"
fi
