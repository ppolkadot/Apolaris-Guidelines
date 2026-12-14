[CmdletBinding(PositionalBinding = $false)]
param(
    [ValidateSet('codex', 'claude-code', 'gemini-cli', 'copilot', 'cursor', 'devin',
        'windsurf', 'junie', 'zed', 'opencode', 'cline')]
    [string]$Agent = 'codex',
    [ValidatePattern('^[0-9]+\.[0-9]+\.[0-9]+$')]
    [string]$Version,
    [switch]$Global,
    [switch]$Update,
    [switch]$Uninstall,
    [switch]$Help
)

$ErrorActionPreference = 'Stop'
if ($Help) {
    @'
Usage: .\install.ps1 [-Agent NAME] [-Global] [-Version X.Y.Z] [-Update | -Uninstall]
Agents: codex (default), claude-code, gemini-cli, copilot, cursor, devin,
        windsurf, junie, zed, opencode, cline
Global: codex, claude-code, gemini-cli, zed
Run from the project root. -Version fetches a release tag with Git.
'@
    return
}
if ($Uninstall -and ($Update -or $Version)) {
    throw 'Use -Uninstall without -Update or -Version.'
}

$profiles = @{
    codex = '.agents'
    devin = '.agents'
    zed = '.agents'
    'claude-code' = '.claude'
    'gemini-cli' = '.gemini'
    copilot = '.github'
    cursor = '.cursor'
    windsurf = '.windsurf'
    junie = '.junie'
    opencode = '.opencode'
    cline = '.cline'
}
$location = Get-Location
if ($location.Provider.Name -ne 'FileSystem' -and -not $Global) {
    throw 'Run from a filesystem directory.'
}
$root = $location.ProviderPath
if ($Global) {
    if ($Agent -notin 'codex', 'claude-code', 'gemini-cli', 'zed') {
        throw "Global install is unavailable for $Agent. Run with -Help."
    }
    $root = $HOME
}

function Get-RegularDirectory($Path) {
    try {
        $item = Get-Item -LiteralPath $Path -Force
    } catch [System.Management.Automation.ItemNotFoundException] {
        return
    }
    if (-not $item.PSIsContainer -or ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
        throw "Expected a regular directory: $Path"
    }
    $item
}

function Invoke-Git {
    & git @args
    if ($LASTEXITCODE -ne 0) { throw "Git failed with exit code $LASTEXITCODE." }
}

$slug = 'apolaris-guidelines'
$hostDir = Join-Path $root $profiles[$Agent]
$skills = Join-Path $hostDir 'skills'
$target = Join-Path $skills $slug
$lock = Join-Path $hostDir ".$slug.lock"
$backupDir = $null
$backup = $null

$null = Get-RegularDirectory $hostDir
$null = Get-RegularDirectory $skills
if ($Uninstall -and -not (Get-RegularDirectory $target)) {
    "Already absent: $target"
    return
}
$null = [IO.Directory]::CreateDirectory($hostDir)
try {
    $null = New-Item -Path $lock -ItemType Directory
} catch {
    throw "Could not acquire installer lock: $lock. $($_.Exception.Message)"
}

try {
    $installed = Get-RegularDirectory $target
    if ($installed -and -not ($Update -or $Uninstall)) {
        throw "Already installed at $target. Run with -Update to replace it."
    }

    if (-not $Uninstall) {
        $sourceRoot = $PSScriptRoot
        if ($Version) {
            $sourceRoot = Join-Path $lock 'source'
            Invoke-Git init --quiet $sourceRoot
            Invoke-Git -C $sourceRoot fetch --quiet --depth 1 --no-tags `
                https://github.com/ppolkadot/Apolaris-Guidelines.git "refs/tags/v$Version"
            Invoke-Git -C $sourceRoot checkout --quiet --detach FETCH_HEAD
        }

        $source = Join-Path $sourceRoot "skills/$slug"
        if (-not (Get-RegularDirectory $source) -or
            -not (Test-Path -LiteralPath (Join-Path $source 'SKILL.md') -PathType Leaf) -or
            -not (Test-Path -LiteralPath (Join-Path $source 'LICENSE') -PathType Leaf) -or
            -not (Get-RegularDirectory (Join-Path $source 'references'))) {
            throw "Incomplete skill folder: $source"
        }
        $link = Get-ChildItem -LiteralPath $source -Force -Recurse |
            Where-Object { $_.Attributes -band [IO.FileAttributes]::ReparsePoint } |
            Select-Object -First 1
        if ($link) { throw "Skill folder contains a link: $($link.FullName)" }
        $staged = Join-Path $lock 'staged'
        Copy-Item -LiteralPath $source -Destination $staged -Recurse -Force
        $null = [IO.Directory]::CreateDirectory($skills)
    }

    if ($installed) {
        $backupDir = Join-Path $hostDir ".$slug.backup.$([guid]::NewGuid().ToString('N'))"
        $null = [IO.Directory]::CreateDirectory($backupDir)
        $backup = Join-Path $backupDir $slug
        [IO.Directory]::Move($target, $backup)
        "Backup: $backup"
    }

    if ($Uninstall) {
        "Uninstalled: $target"
    } else {
        [IO.Directory]::Move($staged, $target)
        "Installed: $target"
    }
} finally {
    if (-not $Uninstall -and $backup -and [IO.Directory]::Exists($backup) -and
        -not (Test-Path -LiteralPath $target)) {
        try {
            [IO.Directory]::Move($backup, $target)
        } catch {
            Write-Warning "Restore the previous install from $backup"
        }
    }
    $lockItem = Get-RegularDirectory $lock
    if ($lockItem -and $lockItem.FullName -eq $lock -and $lockItem.Parent.FullName -eq $hostDir) {
        Remove-Item -LiteralPath $lockItem.FullName -Recurse -Force
    }
    if ($backupDir -and -not [IO.Directory]::Exists($backup)) {
        [IO.Directory]::Delete($backupDir)
    }
}
