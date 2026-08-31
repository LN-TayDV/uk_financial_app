<#
.SYNOPSIS
  Ensure decision* / defer / rehearsal with fd-primary-focus have Result + Guide.
#>
$ErrorActionPreference = 'Stop'
$utf8 = [System.Text.UTF8Encoding]::new($false)
$screens = Split-Path $PSScriptRoot -Parent
$srcRoot = Join-Path $screens '_src\screens'

function S([int[]]$cps) {
  -join ($cps | ForEach-Object { [char]::ConvertFromUtf32($_) })
}
$lblResult = S @(0x4B,0x1EBF,0x74,0x20,0x71,0x75,0x1EA3)
$lblGuide = S @(0x48,0x1B0,0x1EDB,0x6E,0x67,0x20,0x64,0x1EAB,0x6E)
$btnResult = '<button type="button" class="btn" data-fd-result>' + $lblResult + '</button>'
$btnGuide = '<button type="button" class="btn" data-fd-guide>' + $lblGuide + '</button>'

$open = '<div class="fd-primary-focus__actions">'
$n = 0
Get-ChildItem -LiteralPath $srcRoot -Directory | ForEach-Object {
  $frag = Join-Path $_.FullName 'section.html'
  if (-not (Test-Path -LiteralPath $frag)) { return }
  $bytes = [IO.File]::ReadAllBytes($frag)
  $o = 0
  if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) { $o = 3 }
  $html = $utf8.GetString($bytes, $o, $bytes.Length - $o)
  if ($html -notmatch 'data-dd-role="(decision|decision-drill|rehearsal|defer)"') { return }
  $i = $html.IndexOf($open)
  if ($i -lt 0) { return }
  $j = $html.IndexOf('</div>', $i)
  if ($j -lt 0) { return }
  $block = $html.Substring($i, $j - $i)
  $add = ''
  if ($block -notmatch 'data-fd-result') { $add += "`n            " + $btnResult }
  if ($block -notmatch 'data-fd-guide') { $add += "`n            " + $btnGuide }
  if (-not $add) { return }
  $html2 = $html.Substring(0, $j) + $add + "`n          " + $html.Substring($j)
  [IO.File]::WriteAllText($frag, $html2, $utf8)
  $n++
  Write-Host ("OK focus actions: {0}" -f $_.Name)
}
Write-Host ("Updated focus actions: $n")
