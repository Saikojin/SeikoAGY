param(
    [string[]]$Packs = @("core")
)

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$TargetRoot = Join-Path $env:USERPROFILE ".gemini\config\plugins"

if ($Packs.Count -eq 1 -and $Packs[0] -eq "all") {
    $Packs = @("core", "gamedev", "blender")
}

New-Item -ItemType Directory -Force -Path $TargetRoot | Out-Null

foreach ($pack in $Packs) {
    $dirName = switch -Regex ($pack) {
        "^(core|gamedev|blender)$" { "seikoagy-$pack" }
        "^seikoagy-" { $pack }
        default { throw "Unknown pack: $pack (expected core, gamedev, blender, or all)" }
    }

    $src = Join-Path $ScriptDir $dirName
    if (-not (Test-Path $src)) {
        throw "Pack directory not found: $src"
    }

    $agyCmd = Get-Command agy -ErrorAction SilentlyContinue
    if ($agyCmd) {
        Write-Host "[INSTALL] agy plugin install $src"
        & agy plugin install $src
    } else {
        $dest = Join-Path $TargetRoot $dirName
        if (Test-Path $dest) {
            Remove-Item -Recurse -Force $dest
        }
        Copy-Item -Recurse -Force $src $dest
        Write-Host "[INSTALL] Installed $dirName -> $dest"
    }
}
