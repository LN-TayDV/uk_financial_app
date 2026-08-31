# Preview SSOT SPA — always from fn-screen/spa (not fn-spa twin / wrong paths)
$ErrorActionPreference = 'Stop'
$spa = Split-Path $PSScriptRoot -Parent
$port = if ($args[0]) { $args[0] } else { 8765 }
Write-Host "Serving SSOT: $spa"
Write-Host "URL: http://127.0.0.1:$port/spa.html"
Set-Location $spa
node (Join-Path $PSScriptRoot 'serve-spa.js') $port
