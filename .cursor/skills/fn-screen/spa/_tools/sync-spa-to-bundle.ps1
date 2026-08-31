# Sync: build spa.html from _src, then copy → _bundle Artifact mirror
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$build = Join-Path $PSScriptRoot 'build-spa.ps1'
& $build
$spa = Join-Path $root 'spa.html'
$bundle = Join-Path $root '_bundle\decision-analytics-bundle.html'
if (-not (Test-Path $spa)) { throw "Missing spa.html after build" }
$bundleDir = Split-Path $bundle -Parent
if (-not (Test-Path $bundleDir)) { New-Item -ItemType Directory -Path $bundleDir -Force | Out-Null }
Copy-Item -Force $spa $bundle
Write-Host "Synced: spa.html → _bundle/decision-analytics-bundle.html ($([math]::Round((Get-Item $bundle).Length/1KB,1)) KB)"
