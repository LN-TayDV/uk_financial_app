# Prune empty __init__.py under uk.fn + uk.core (keep non-empty).
# Usage (from repo root):
#   powershell -ExecutionPolicy Bypass -File _tools/prune-empty-init.ps1
#   powershell -ExecutionPolicy Bypass -File _tools/prune-empty-init.ps1 -WhatIf

param(
    [switch]$WhatIf
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path $PSScriptRoot -Parent
$scopes = @(
    (Join-Path $RepoRoot "uk.fn"),
    (Join-Path $RepoRoot "uk.core")
)

$empty = @()
$nonEmpty = 0
foreach ($root in $scopes) {
    if (-not (Test-Path $root)) { continue }
    Get-ChildItem $root -Recurse -Filter "__init__.py" -File -ErrorAction SilentlyContinue |
        Where-Object { $_.FullName -notmatch '\\\.venv\\|\\__pycache__\\|\\node_modules\\' } |
        ForEach-Object {
            if ($_.Length -eq 0) { $empty += $_.FullName }
            else { $nonEmpty++ }
        }
}

Write-Host "empty=$($empty.Count) nonEmpty=$nonEmpty"
if ($WhatIf) {
    $empty | ForEach-Object { Write-Host "WHATIF $_" }
    exit 0
}

foreach ($f in $empty) {
    Remove-Item -LiteralPath $f -Force
    Write-Host "DELETED $f"
}
Write-Host "deleted=$($empty.Count)"
