# Verify uk.core venv + Django — chạy trước khi cấu hình PyCharm interpreter.
# Usage: .\scripts\verify-pycharm-env.ps1

$ErrorActionPreference = "Stop"
$UkCore = Split-Path $PSScriptRoot -Parent
$Python = Join-Path $UkCore ".venv\Scripts\python.exe"
$RepoRoot = Split-Path $UkCore -Parent

Write-Host "=== PyCharm env verify ===" -ForegroundColor Cyan
Write-Host "uk.core: $UkCore"
Write-Host "repo:    $RepoRoot"

if (-not (Test-Path $Python)) {
    Write-Host "FAIL: Missing $Python" -ForegroundColor Red
    Write-Host "Run: python -m venv .venv && pip install -r requirements.txt"
    exit 1
}

Write-Host "OK: interpreter $Python" -ForegroundColor Green

Push-Location $UkCore
try {
    & $Python -c "import django; print('django', django.get_version())"
    if ($LASTEXITCODE -ne 0) { throw "django import failed" }

    & $Python manage.py check
    if ($LASTEXITCODE -ne 0) { throw "manage.py check failed" }

    Write-Host "`n--- Python package roots (mark as Sources Root in PyCharm) ---" -ForegroundColor Cyan
    Write-Host "  (uk.core host) $UkCore"
    $corePy = Join-Path $UkCore "src\main\python"
    if (Test-Path $corePy) { Write-Host "  $corePy" }

    # Wave 3: one FN root → ffr.* / func.*
    $fnCtx = Join-Path $RepoRoot "uk.fn\fn.ctx"
    if (Test-Path $fnCtx) { Write-Host "  $fnCtx" }

    $shr = Join-Path $RepoRoot "uk.fn\shr"
    if (Test-Path (Join-Path $shr "nts")) {
        Write-Host "  $shr"
    }

    Write-Host "`nPASS — set PyCharm interpreter to:" -ForegroundColor Green
    Write-Host "  $Python"
}
finally {
    Pop-Location
}
