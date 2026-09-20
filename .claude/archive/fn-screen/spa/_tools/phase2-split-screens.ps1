<#
.SYNOPSIS
  Phase 2: peel rest/sections.html → _src/screens/{ID}/section.html
  and peel rest/inline.js screen chunks → screen.js where marked.
  UTF-8 only. Does not overwrite existing pilot section.html / screen.js
  unless -ForcePilots.
#>
param([switch]$ForcePilots)
$ErrorActionPreference = 'Stop'
$screensRoot = Split-Path $PSScriptRoot -Parent
$src = Join-Path $screensRoot '_src'
$rest = Join-Path $src 'rest'
$screensDir = Join-Path $src 'screens'
$utf8 = [System.Text.UTF8Encoding]::new($false)

function ReadUtf8([string]$path) {
  $raw = [System.IO.File]::ReadAllBytes($path)
  $o = 0
  if ($raw.Length -ge 3 -and $raw[0] -eq 0xEF -and $raw[1] -eq 0xBB -and $raw[2] -eq 0xBF) { $o = 3 }
  return $utf8.GetString($raw, $o, $raw.Length - $o)
}
function WriteUtf8([string]$path, [string]$content) {
  $dir = Split-Path $path -Parent
  if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  [System.IO.File]::WriteAllText($path, $content, $utf8)
}

$secPath = Join-Path $rest 'sections.html'
$jsPath = Join-Path $rest 'inline.js'
if (-not (Test-Path $secPath)) { throw "Missing $secPath" }

# Backup once
$bakSec = Join-Path $rest 'sections.html.phase1.bak'
$bakJs = Join-Path $rest 'inline.js.phase1.bak'
if (-not (Test-Path $bakSec)) { Copy-Item -LiteralPath $secPath -Destination $bakSec }
if ((Test-Path $jsPath) -and -not (Test-Path $bakJs)) { Copy-Item -LiteralPath $jsPath -Destination $bakJs }

$sections = ReadUtf8 $secPath

# Collect ordered anchors: BUILD:PILOT or top-level screen-section openings
$anchors = New-Object System.Collections.Generic.List[object]
$rxPilot = [regex]'<!--\s*BUILD:PILOT:([A-Z0-9-]+)\s*-->'
foreach ($m in $rxPilot.Matches($sections)) {
  $anchors.Add([pscustomobject]@{ Index = $m.Index; Length = $m.Length; Id = $m.Groups[1].Value; Kind = 'pilot' })
}
$rxSec = [regex]'<section\b(?=[^>]*\bclass="screen-section)(?=[^>]*\bid="(?<id>[A-Z0-9-]+)")[^>]*>'
foreach ($m in $rxSec.Matches($sections)) {
  $anchors.Add([pscustomobject]@{ Index = $m.Index; Length = $m.Length; Id = $m.Groups['id'].Value; Kind = 'section' })
}
$ordered = $anchors | Sort-Object Index
if ($ordered.Count -lt 40) { throw "Expected ~45+ screen anchors, got $($ordered.Count)" }

# Trailer starts after last screen-section closes — find last anchor's content end
$last = $ordered[-1]
# Find matching end: from last open, scan for </section> at screen level by counting depth of <section and </section>
function FindSectionEnd([string]$text, [int]$openIndex) {
  $i = $openIndex
  $depth = 0
  $rxTag = [regex]'</?section\b[^>]*>'
  foreach ($tm in $rxTag.Matches($text, $openIndex)) {
    if ($tm.Value.StartsWith('</')) {
      $depth--
      if ($depth -eq 0) { return $tm.Index + $tm.Length }
    } else {
      $depth++
    }
  }
  throw "Unclosed screen-section at $openIndex"
}

$extracted = New-Object System.Collections.Generic.List[string]
$phLines = New-Object System.Collections.Generic.List[string]
$trailerStart = $null

for ($i = 0; $i -lt $ordered.Count; $i++) {
  $a = $ordered[$i]
  $extracted.Add($a.Id) | Out-Null
  $phLines.Add("<!-- BUILD:SCREEN:$($a.Id) -->") | Out-Null

  if ($a.Kind -eq 'pilot') {
    $dir = Join-Path $screensDir $a.Id
    $secFile = Join-Path $dir 'section.html'
    if (-not (Test-Path $secFile)) { throw "Pilot $($a.Id) missing section.html" }
    continue
  }

  $contentEnd = FindSectionEnd $sections $a.Index
  if ($i -lt $ordered.Count - 1) {
    $nextStart = $ordered[$i + 1].Index
    # include whitespace between section end and next anchor
    $chunkEnd = $contentEnd
    # Prefer end at next anchor for trailing newlines belonging to this chunk
    $between = $sections.Substring($contentEnd, $nextStart - $contentEnd)
    # keep only whitespace in between attached to this file as trailing newline
    $html = $sections.Substring($a.Index, $contentEnd - $a.Index).TrimEnd() + "`n"
  } else {
    $html = $sections.Substring($a.Index, $contentEnd - $a.Index).TrimEnd() + "`n"
    $trailerStart = $contentEnd
  }

  $dir = Join-Path $screensDir $a.Id
  $secFile = Join-Path $dir 'section.html'
  $skipWrite = ((Test-Path $secFile) -and -not $ForcePilots -and (@('MAIN-CF-01','MAIN-CF-02','MAIN-APAR-01') -contains $a.Id))
  if (-not $skipWrite) {
    WriteUtf8 $secFile $html
  }
}

if ($null -eq $trailerStart) { throw 'trailerStart unset' }
$trailer = $sections.Substring($trailerStart).TrimStart()
# Ensure trailer has closing app-main div
$newSections = (($phLines -join "`n") + "`n" + $trailer)
if (-not $newSections.EndsWith("`n")) { $newSections += "`n" }
WriteUtf8 $secPath $newSections

# screen-order.txt
$orderPath = Join-Path $rest 'screen-order.txt'
WriteUtf8 $orderPath (($extracted -join "`n") + "`n")

Write-Host ("HTML: wrote {0} screens; placeholders → rest/sections.html" -f $extracted.Count)

# ===== JS peel =====
if (-not (Test-Path $jsPath)) {
  Write-Host 'No inline.js — skip JS peel'
  return
}
$js = ReadUtf8 $jsPath
# Markers: // --- ID  or // ---- ID
$rxJs = [regex]'(?m)^[ \t]*// -{3,4}[ \t]+(?<id>[A-Z][A-Z0-9-]*)\b[^\n]*\n'
$jsMarks = @($rxJs.Matches($js))
$siifMark = [regex]::Match($js, '(?m)^/\* --- legacy inline script block 2 --- \*/\s*\n')
$echMark = [regex]::Match($js, '(?m)^/\* --- legacy inline script block 3 --- \*/\s*\n')

$chunks = New-Object System.Collections.Generic.List[object]
for ($i = 0; $i -lt $jsMarks.Count; $i++) {
  $m = $jsMarks[$i]
  $start = $m.Index
  $end = if ($i -lt $jsMarks.Count - 1) { $jsMarks[$i + 1].Index } else {
    if ($siifMark.Success -and $siifMark.Index -gt $start) { $siifMark.Index }
    elseif ($echMark.Success -and $echMark.Index -gt $start) { $echMark.Index }
    else { $js.Length }
  }
  # If next logical is siif before next mark — handled by end calc when last mark
  if ($i -eq $jsMarks.Count - 1) {
    $candidates = @()
    if ($siifMark.Success) { $candidates += $siifMark.Index }
    if ($echMark.Success) { $candidates += $echMark.Index }
    if ($candidates.Count -gt 0) {
      $minC = ($candidates | Measure-Object -Minimum).Minimum
      if ($minC -gt $start) { $end = $minC }
    }
  }
  $chunks.Add([pscustomobject]@{ Id = $m.Groups['id'].Value; Start = $start; End = $end })
}

# Also capture SET-CF / APAR style if somehow missed — already in regex with ---- 

# Between last form chunk and siif there may be SET-CF markers with // ---- already in list

# Write screen.js (skip pilots that already have dedicated JS)
$pilotJs = @('MAIN-CF-01','MAIN-CF-02','MAIN-APAR-01')
$writtenJs = New-Object System.Collections.Generic.List[string]
foreach ($c in $chunks) {
  $body = $js.Substring($c.Start, $c.End - $c.Start).TrimEnd() + "`n"
  if ($pilotJs -contains $c.Id -and -not $ForcePilots) {
    $outPilot = Join-Path (Join-Path $screensDir $c.Id) 'screen.js'
    $existing = if (Test-Path $outPilot) { ReadUtf8 $outPilot } else { '' }
    # Only skip when existing file already contains real code (not a Phase-1 stub comment)
    $looksStub = ($existing.Trim().Length -lt 200) -or ($existing -match 'no local IIFE')
    if (-not $looksStub) {
      Write-Host "JS skip pilot $($c.Id) (keep existing screen.js)"
      continue
    }
    Write-Host "JS replace stub pilot $($c.Id)"
  }
  $out = Join-Path (Join-Path $screensDir $c.Id) 'screen.js'
  # Append if multiple chunks same id
  if ((Test-Path $out) -and ($writtenJs -contains $c.Id)) {
    $prev = ReadUtf8 $out
    WriteUtf8 $out ($prev.TrimEnd() + "`n`n" + $body)
  } else {
    WriteUtf8 $out $body
    $writtenJs.Add($c.Id) | Out-Null
  }
}

# SIIF → MAIN-SIIF-00/screen.js
$restParts = New-Object System.Collections.Generic.List[string]
$restParts.Add('/* Phase 2: shared leftovers (echarts mount + stubs). Per-screen JS → _src/screens/{ID}/screen.js */')
$restParts.Add('')

if ($siifMark.Success) {
  $siifEnd = if ($echMark.Success) { $echMark.Index } else { $js.Length }
  $siifBody = $js.Substring($siifMark.Index, $siifEnd - $siifMark.Index).TrimEnd() + "`n"
  # Retitle comment
  $siifBody = $siifBody -replace '/\* --- legacy inline script block 2 --- \*/', '// --- MAIN-SIIF-00 ---'
  WriteUtf8 (Join-Path (Join-Path $screensDir 'MAIN-SIIF-00') 'screen.js') $siifBody
  $writtenJs.Add('MAIN-SIIF-00') | Out-Null
}

if ($echMark.Success) {
  $echBody = $js.Substring($echMark.Index).TrimEnd() + "`n"
  $restParts.Add($echBody.TrimEnd())
} else {
  # Anything after last chunk not claimed?
  $lastEnd = 0
  if ($chunks.Count -gt 0) { $lastEnd = ($chunks | Sort-Object End | Select-Object -Last 1).End }
  if ($lastEnd -lt $js.Length) {
    $tail = $js.Substring($lastEnd).Trim()
    if ($tail) { $restParts.Add($tail) }
  }
}

# Orphan prefix before first mark
if ($jsMarks.Count -gt 0 -and $jsMarks[0].Index -gt 0) {
  $prefix = $js.Substring(0, $jsMarks[0].Index).Trim()
  if ($prefix) {
    $restParts.Insert(2, "/* orphan prefix */`n$prefix`n")
  }
}

WriteUtf8 $jsPath (($restParts -join "`n") + "`n")
Write-Host ("JS: wrote {0} screen.js files; rest/inline.js = shared leftovers" -f $writtenJs.Count)
Write-Host 'Phase 2 split done. Run build-spa.ps1 next.'
