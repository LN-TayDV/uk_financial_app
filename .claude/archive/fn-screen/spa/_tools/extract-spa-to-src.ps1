<#
.SYNOPSIS
  Extract spa.html → screens/_src/ (Phase 1)
#>
$ErrorActionPreference = 'Stop'
$screens = Split-Path $PSScriptRoot -Parent
$spa = Join-Path $screens 'spa.html'
$src = Join-Path $screens '_src'
$raw = [System.IO.File]::ReadAllBytes($spa)
# strip UTF-8 BOM if present
$offset = 0
if ($raw.Length -ge 3 -and $raw[0] -eq 0xEF -and $raw[1] -eq 0xBB -and $raw[2] -eq 0xBF) { $offset = 3 }
$text = [System.Text.UTF8Encoding]::new($false).GetString($raw, $offset, $raw.Length - $offset)
$lines = $text -split "`r?`n", -1
if ($lines.Count -gt 0 -and $lines[-1] -eq '') {
  # keep trailing empty as Get-Content would
}

function WriteUtf8([string]$path, [string]$content) {
  $dir = Split-Path $path -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  [System.IO.File]::WriteAllText($path, $content, [System.Text.UTF8Encoding]::new($false))
}
function JoinLines([string[]]$arr) { if (-not $arr -or $arr.Count -eq 0) { return '' }; return (($arr -join "`n") + "`n") }

@(
  'chrome', 'css', 'js', 'rest',
  'screens\MAIN-CF-01', 'screens\MAIN-CF-02', 'screens\MAIN-APAR-01'
) | ForEach-Object { New-Item -ItemType Directory -Path (Join-Path $src $_) -Force | Out-Null }

# ===== CSS =====
$styleStart = -1; $styleEnd = -1
for ($i = 0; $i -lt $lines.Count; $i++) {
  if ($styleStart -lt 0 -and $lines[$i] -match '^\s*<style>\s*$') { $styleStart = $i + 1; continue }
  if ($styleStart -ge 0 -and $lines[$i] -match '^\s*</style>\s*$') { $styleEnd = $i; break }
}
$cssBody = JoinLines $lines[$styleStart..($styleEnd - 1)]
WriteUtf8 (Join-Path $src 'css\spa-product.css') $cssBody

# Modal subset (best-effort)
$modalOut = New-Object System.Collections.Generic.List[string]
$modalOut.Add('/* Phase 1: modal/pair/board rules mirrored from spa-product.css for ownership. */')
$modalOut.Add('/* spa-product.css remains the full visual SSOT until Phase 2 dedupe. */')
$modalOut.Add('')
$buf = New-Object System.Collections.Generic.List[string]
$capturing = $false
$hit = $false
foreach ($line in $lines[$styleStart..($styleEnd - 1)]) {
  if (-not $capturing) {
    if ($line -match '\{') {
      $capturing = $true
      $buf.Clear()
      $buf.Add($line)
      $hit = ($line -match 'fd-dialog|fd-modal|modalMask|fd-mflow|fd-support-stack|fd-sim-board|fd-board-stack|fd-viz-pair|fd-pair--|fd-live--bare|--fd-modal')
      if ($line -match '\}') {
        if ($hit) { $buf | ForEach-Object { $modalOut.Add($_) }; $modalOut.Add('') }
        $capturing = $false
      }
    }
  } else {
    $buf.Add($line)
    if ($line -match 'fd-dialog|fd-modal|modalMask|fd-mflow|fd-support|fd-sim-board|fd-board-stack|fd-viz-pair|fd-pair--|fd-live--bare') { $hit = $true }
    if ($line -match '\}') {
      if ($hit) { $buf | ForEach-Object { $modalOut.Add($_) }; $modalOut.Add('') }
      $capturing = $false
    }
  }
}
WriteUtf8 (Join-Path $src 'css\modals.css') (( $modalOut -join "`n") + "`n")

# ===== Sidebar =====
$sideStart = -1; $sideEnd = -1
for ($i = 0; $i -lt $lines.Count; $i++) {
  if ($sideStart -lt 0 -and $lines[$i] -match '<aside class="sidebar">') { $sideStart = $i }
  elseif ($sideStart -ge 0 -and $lines[$i] -match '^\s*</aside>\s*$') { $sideEnd = $i; break }
}
WriteUtf8 (Join-Path $src 'chrome\sidebar.html') (JoinLines $lines[$sideStart..$sideEnd])

# ===== app-main open (banner/topbar before first section) =====
$firstSec = -1
for ($i = $sideEnd + 1; $i -lt $lines.Count; $i++) {
  if ($lines[$i] -match '<section class="screen-section') { $firstSec = $i; break }
}
WriteUtf8 (Join-Path $src 'chrome\app-main-open.html') (JoinLines $lines[($sideEnd + 1)..($firstSec - 1)])

# ===== Sections with pilot placeholders =====
$sectionStarts = @()
for ($i = 0; $i -lt $lines.Count; $i++) {
  if ($lines[$i] -match '<section class="screen-section[^"]*"\s+id="([^"]+)"') {
    $sectionStarts += @{ Id = $Matches[1]; Line = $i }
  }
}
$script1Open = -1
for ($i = 0; $i -lt $lines.Count; $i++) {
  if ($lines[$i] -match '^\s*<script>\s*$' -and $i -gt 14000) { $script1Open = $i; break }
}
$contentEnd = $script1Open - 1
# Trim trailing blank / closing app-main div handling:
# contentEnd should be the line before <script>; include app-main close </div>
$pilotIds = @('MAIN-CF-01', 'MAIN-CF-02', 'MAIN-APAR-01')
$restParts = New-Object System.Collections.Generic.List[string]
$manifest = New-Object System.Collections.Generic.List[string]

for ($s = 0; $s -lt $sectionStarts.Count; $s++) {
  $id = $sectionStarts[$s].Id
  $start = $sectionStarts[$s].Line
  $end = if ($s -lt $sectionStarts.Count - 1) { $sectionStarts[$s + 1].Line - 1 } else {
    # last section may be followed by toast + </div>
    $contentEnd
  }
  # For last section MAIN-SIIF-00, include through contentEnd (toast + app-main close)
  if ($s -eq $sectionStarts.Count - 1) { $end = $contentEnd }

  if ($pilotIds -contains $id) {
    $html = JoinLines $lines[$start..$end]
    # If last non-pilot chunk accidentally includes app-main close inside pilot — pilots aren't last
    WriteUtf8 (Join-Path $src "screens\$id\section.html") $html
    $restParts.Add("<!-- BUILD:PILOT:$id -->")
    $manifest.Add("PILOT $id lines $($start+1)-$($end+1)")
  } else {
    $restParts.AddRange([string[]]$lines[$start..$end])
    $manifest.Add("REST $id lines $($start+1)-$($end+1)")
  }
}
WriteUtf8 (Join-Path $src 'rest\sections.html') (($restParts -join "`n") + "`n")
WriteUtf8 (Join-Path $src 'rest\section-manifest.txt') (($manifest -join "`n") + "`n")

# ===== External scripts =====
$ext = @()
foreach ($l in $lines) { if ($l -match '<script src="_shared/') { $ext += $l.Trim() } }
WriteUtf8 (Join-Path $src 'rest\external-scripts.html') (($ext -join "`n") + "`n")

# ===== JS blocks =====
$blocks = @()
for ($i = 0; $i -lt $lines.Count; $i++) {
  if ($lines[$i] -match '^\s*<script>\s*$') {
    for ($j = $i + 1; $j -lt $lines.Count; $j++) {
      if ($lines[$j] -match '^\s*</script>\s*$') {
        $blocks += @{ Open = $i; Close = $j }
        $i = $j
        break
      }
    }
  }
}
$main = $lines[($blocks[0].Open + 1)..($blocks[0].Close - 1)]

# Find markers in main
$cf01 = -1; $cf02 = -1; $cfo01 = -1; $domClose = -1
for ($i = 0; $i -lt $main.Count; $i++) {
  if ($main[$i] -match '^\s*\}\);\s*$' -and $domClose -lt 0 -and $i -gt 50) {
    # first }); after nav — closes DOMContentLoaded (line ~14291)
    # verify previous non-empty looks like end of gov
    $domClose = $i
  }
  if ($main[$i] -match '// --- MAIN-CF-01 tabs ---') { $cf01 = $i }
  if ($main[$i] -match '// --- MAIN-CF-02 tabs ---') { $cf02 = $i }
  if ($main[$i] -match '// --- MAIN-CFO-01 tabs ---') { $cfo01 = $i }
}
# Prefer explicit: DOMContentLoaded close is the }); immediately before CF-01 marker
if ($cf01 -gt 0) {
  for ($i = $cf01 - 1; $i -ge 0; $i--) {
    if ($main[$i] -match '^\s*\}\);\s*$') { $domClose = $i; break }
    if ($main[$i].Trim() -ne '') { continue }
  }
}

Write-Host "domClose=$domClose cf01=$cf01 cf02=$cf02 cfo01=$cfo01"

# Router: showScreen through DOMContentLoaded close (includes GOV — kept together for safety)
$router = JoinLines $main[0..$domClose]
WriteUtf8 (Join-Path $src 'js\spa-router.js') $router

# CF-01: cf01 .. cf02-1
$cf01js = JoinLines $main[$cf01..($cf02 - 1)]
WriteUtf8 (Join-Path $src 'screens\MAIN-CF-01\screen.js') $cf01js

# CF-02: cf02 .. cfo01-1
$cf02js = JoinLines $main[$cf02..($cfo01 - 1)]
WriteUtf8 (Join-Path $src 'screens\MAIN-CF-02\screen.js') $cf02js

# APAR-01: interactions live in shared simulation — stub
WriteUtf8 (Join-Path $src 'screens\MAIN-APAR-01\screen.js') @"
/* MAIN-APAR-01: slider/sim wired by _shared/simulation/* (no local IIFE in legacy spa). */
"@

# Rest inline: from cfo01 to end of script1 + script2 + script3
$restJs = New-Object System.Collections.Generic.List[string]
$restJs.AddRange([string[]]$main[$cfo01..($main.Count - 1)])
for ($b = 1; $b -lt $blocks.Count; $b++) {
  $restJs.Add('')
  $restJs.Add("/* --- legacy inline script block $($b+1) --- */")
  $o = $blocks[$b].Open + 1
  $c = $blocks[$b].Close - 1
  if ($c -ge $o) { $restJs.AddRange([string[]]$lines[$o..$c]) }
}
WriteUtf8 (Join-Path $src 'rest\inline.js') (($restJs -join "`n") + "`n")

# Shell is not used directly — build-spa writes spa.html from parts
WriteUtf8 (Join-Path $src 'spa.shell.html') @"
<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Hỗ trợ quyết định DN Việt Nam</title>
<!-- filled by build-spa.ps1 -->
</head>
<body></body>
</html>
"@

Write-Host "OK extract → $src"
