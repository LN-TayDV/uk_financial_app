<#
.SYNOPSIS
  Strip href="#MAIN-…" / "#HOME-…" from fd-primary-focus__actions and data-fd-sim-actions.
  Replace with dd-note pointing to menu (Focus Pattern / Reference UX).
#>
$ErrorActionPreference = 'Stop'
$utf8 = [System.Text.UTF8Encoding]::new($false)
$screens = Split-Path $PSScriptRoot -Parent
$srcRoot = Join-Path $screens '_src\screens'

function S([int[]]$cps) {
  -join ($cps | ForEach-Object { [char]::ConvertFromUtf32($_) })
}
# Sau khi thử — chọn màn liên quan trên menu trái.
$noteText = (S @(0x53,0x61,0x75,0x20,0x6B,0x68,0x69,0x20,0x74,0x68,0x1EED,0x20,0x2014,0x20,0x63,0x68,0x1ECD,0x6E,0x20,0x6D,0xE0,0x6E,0x20,0x6C,0x69,0xEA,0x6E,0x20,0x71,0x75,0x61,0x6E,0x20,0x74,0x72,0xEA,0x6E,0x20,0x6D,0x65,0x6E,0x75,0x20,0x74,0x72,0xE1,0x69,0x2E))
$noteHtml = '<p class="dd-note">' + $noteText + '</p>'

function CleanBlock([string]$inner, [bool]$preferNote) {
  if ($inner -notmatch 'href="#(MAIN-|HOME-)') { return $null }
  $clean = [regex]::Replace($inner, '(?s)<a\s[^>]*href="#(?:MAIN-|HOME-)[^"]*"[^>]*>.*?</a>\s*', '')
  $clean = $clean.Trim()
  if ($preferNote -and ($clean -notmatch 'dd-note') -and ($inner -match 'href="#')) {
    if (-not $clean) { $clean = $noteHtml }
    elseif ($clean -notmatch 'dd-note') { $clean = $noteHtml + "`n            " + $clean }
  }
  return $clean
}

function ReplaceFirstBlock([string]$html, [string]$openTag, [string]$innerNew) {
  $i = $html.IndexOf($openTag)
  if ($i -lt 0) { return $html }
  $startInner = $i + $openTag.Length
  $j = $html.IndexOf('</div>', $startInner)
  if ($j -lt 0) { return $html }
  return $html.Substring(0, $startInner) + "`n            " + $innerNew + "`n          " + $html.Substring($j)
}

$n = 0
Get-ChildItem -LiteralPath $srcRoot -Directory | ForEach-Object {
  $frag = Join-Path $_.FullName 'section.html'
  if (-not (Test-Path $frag)) { return }
  $html = $utf8.GetString([IO.File]::ReadAllBytes($frag))
  $orig = $html

  $openFocus = '<div class="fd-primary-focus__actions">'
  if ($html.Contains($openFocus)) {
    $i = $html.IndexOf($openFocus)
    $j = $html.IndexOf('</div>', $i + $openFocus.Length)
    if ($j -gt 0) {
      $inner = $html.Substring($i + $openFocus.Length, $j - $i - $openFocus.Length)
      $clean = CleanBlock $inner $false
      if ($null -ne $clean) {
        # If we removed all buttons and have sim panel, keep open-sim if present in clean or re-add
        if (($clean -notmatch 'button|data-fd-') -and ($html -match 'data-fd-sim-panel')) {
          $clean = '<button type="button" class="btn btn-primary" data-fd-open-sim>Thử giả định</button>' + "`n            " +
            '<button type="button" class="btn" data-fd-result>Kết quả</button>' + "`n            " +
            '<button type="button" class="btn" data-fd-guide>Hướng dẫn</button>'
        }
        $html = ReplaceFirstBlock $html $openFocus $clean
      }
    }
  }

  $openSim = '<div data-fd-sim-actions class="fd-sim-actions">'
  if (-not $html.Contains($openSim)) { $openSim = '<div class="fd-sim-actions" data-fd-sim-actions>' }
  if ($html.Contains($openSim)) {
    $i = $html.IndexOf($openSim)
    $j = $html.IndexOf('</div>', $i + $openSim.Length)
    if ($j -gt 0) {
      $inner = $html.Substring($i + $openSim.Length, $j - $i - $openSim.Length)
      $clean = CleanBlock $inner $true
      if ($null -ne $clean) {
        $html = $html.Substring(0, $i + $openSim.Length) + "`n            " + $clean + "`n          " + $html.Substring($j)
      }
    }
  }

  if ($html -eq $orig) { return }
  [IO.File]::WriteAllText($frag, $html, $utf8)
  $n++
  Write-Host ("OK strip hash: " + $_.Name)
}
Write-Host ("Updated: $n")
