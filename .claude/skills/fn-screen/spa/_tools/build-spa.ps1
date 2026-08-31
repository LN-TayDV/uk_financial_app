<#
.SYNOPSIS
  Build spa/spa.html from FIN Screen Detail packs + shared chrome.
  SSOT: fn-screen/src/{FIN}/ — section.html · screen.js · screen.css · *-doc · *-content
  Shared chrome: spa/_shared · spa/_src/{css,chrome,js,rest}
  Do not edit spa.html by hand.
#>
$ErrorActionPreference = 'Stop'
$screens = Split-Path $PSScriptRoot -Parent
$src = Join-Path $screens '_src'
$out = Join-Path $screens 'spa.html'
$utf8 = [System.Text.UTF8Encoding]::new($false)

$skillsRoot = (Resolve-Path (Join-Path $screens '..\..')).Path
$fnSrc = Join-Path $skillsRoot 'fn-screen\src'
$regPath = Join-Path $skillsRoot 'fn-screen\registry\FN-SCREEN-REGISTRY.md'

function ReadUtf8([string]$path) {
  if (-not (Test-Path -LiteralPath $path)) { throw "Missing: $path" }
  $raw = [System.IO.File]::ReadAllBytes($path)
  $o = 0
  if ($raw.Length -ge 3 -and $raw[0] -eq 0xEF -and $raw[1] -eq 0xBB -and $raw[2] -eq 0xBF) { $o = 3 }
  return $utf8.GetString($raw, $o, $raw.Length - $o)
}

function LoadRegistry([string]$registryPath) {
  $spaToFin = @{}
  $allFins = New-Object System.Collections.Generic.List[object]
  if (-not (Test-Path -LiteralPath $registryPath)) { return @{ SpaToFin = $spaToFin; All = $allFins } }
  foreach ($line in (ReadUtf8 $registryPath) -split "`r?`n") {
    if ($line -match '^\|\s*(FIN\d+[A-Z]?)\s*\|\s*[^|]+\|\s*([^|]+)\|') {
      $fin = $Matches[1]
      if ($fin -eq 'FIN') { continue }
      $spaRaw = $Matches[2].Trim()
      $spa = $null
      if ($spaRaw -match '^[A-Z][A-Z0-9-]*$') { $spa = $spaRaw }
      $isModal = $fin -match 'FIN\d{3}[A-Z]$'
      if ($spa) { $spaToFin[$spa] = $fin }
      $allFins.Add([pscustomobject]@{ Fin = $fin; Spa = $spa; IsModal = [bool]$isModal }) | Out-Null
    }
  }
  return @{ SpaToFin = $spaToFin; All = $allFins }
}

function AssertScreenDetail([string]$finDir, [string]$fin) {
  foreach ($n in @("$fin-doc.md", "$fin-content.md", 'section.html', 'screen.js', 'screen.css')) {
    if (-not (Test-Path -LiteralPath (Join-Path $finDir $n))) {
      throw "Screen Detail incomplete: $fin missing $n under fn-screen/src/$fin/"
    }
  }
}

$reg = LoadRegistry $regPath
$spaToFin = $reg.SpaToFin
$allFins = $reg.All

# Preflight: every registry FIN has full Screen Detail pack
foreach ($row in $allFins) {
  AssertScreenDetail (Join-Path $fnSrc $row.Fin) $row.Fin
}

$sidebar = ReadUtf8 (Join-Path $src 'chrome\sidebar.html')
$appOpen = ReadUtf8 (Join-Path $src 'chrome\app-main-open.html')
$sections = ReadUtf8 (Join-Path $src 'rest\sections.html')
$ext = ReadUtf8 (Join-Path $src 'rest\external-scripts.html')
$title = 'Ho tro quyet dinh DN Viet Nam'
$titleFile = Join-Path $src 'chrome\title.txt'
if (Test-Path -LiteralPath $titleFile) { $title = (ReadUtf8 $titleFile).Trim() }

$orderPath = Join-Path $src 'rest\screen-order.txt'
$order = @()
if (Test-Path -LiteralPath $orderPath) {
  $order = @(
    (ReadUtf8 $orderPath) -split "`r?`n" |
      ForEach-Object { $_.Trim() } |
      Where-Object { $_ -ne '' -and $_ -notmatch '^\s*#' }
  )
} else {
  $order = [regex]::Matches($sections, '<!--\s*BUILD:SCREEN:([A-Z0-9-]+)\s*-->') |
    ForEach-Object { $_.Groups[1].Value }
}

if ($order.Count -lt 40) { throw "screen-order too short: $($order.Count)" }

$scriptTags = New-Object System.Collections.Generic.List[string]
$cssTags = New-Object System.Collections.Generic.List[string]
$fromFin = 0
$fromLegacy = 0

foreach ($id in $order) {
  $fin = $spaToFin[$id]
  $fragPath = $null
  $jsHref = $null
  $cssHref = $null
  $legacyDir = Join-Path $src "screens\$id"
  $legacySec = Join-Path $legacyDir 'section.html'
  $legacyJs = Join-Path $legacyDir 'screen.js'
  $legacyCss = Join-Path $legacyDir 'screen.css'

  if ($fin) {
    $finDir = Join-Path $fnSrc $fin
    $finSec = Join-Path $finDir 'section.html'
    $finJs = Join-Path $finDir 'screen.js'
    $finCss = Join-Path $finDir 'screen.css'
    if (Test-Path -LiteralPath $finSec) {
      $fragPath = $finSec
      $fromFin++
      if (-not (Test-Path -LiteralPath $legacyDir)) {
        New-Item -ItemType Directory -Path $legacyDir -Force | Out-Null
      }
      Copy-Item -LiteralPath $finSec -Destination $legacySec -Force
      if (Test-Path -LiteralPath $finJs) {
        Copy-Item -LiteralPath $finJs -Destination $legacyJs -Force
        $jsHref = "_src/screens/$id/screen.js"
      } elseif (Test-Path -LiteralPath $legacyJs) {
        Remove-Item -LiteralPath $legacyJs -Force
      }
      if (Test-Path -LiteralPath $finCss) {
        Copy-Item -LiteralPath $finCss -Destination $legacyCss -Force
        $cssHref = "_src/screens/$id/screen.css"
      } elseif (Test-Path -LiteralPath $legacyCss) {
        Remove-Item -LiteralPath $legacyCss -Force
      }
    }
  }

  if (-not $fragPath) {
    if (-not (Test-Path -LiteralPath $legacySec)) {
      throw "Missing section for $id (FIN=$fin) — tried fn-screen/src and _src/screens"
    }
    $fragPath = $legacySec
    $fromLegacy++
    if (Test-Path -LiteralPath $legacyJs) { $jsHref = "_src/screens/$id/screen.js" }
    if (Test-Path -LiteralPath $legacyCss) { $cssHref = "_src/screens/$id/screen.css" }
  }

  $frag = ReadUtf8 $fragPath
  # Ensure data-fin on L1 root for CSS scoping
  if ($fin -and $frag -notmatch 'data-fin=') {
    if ($frag -match ('id="' + [regex]::Escape($id) + '"')) {
      $frag = $frag -replace ('id="' + [regex]::Escape($id) + '"'), ('id="' + $id + '" data-fin="' + $fin + '"')
    }
  }
  $token = "<!-- BUILD:SCREEN:$id -->"
  $tokenPilot = "<!-- BUILD:PILOT:$id -->"
  if ($sections.Contains($token)) {
    $sections = $sections.Replace($token, $frag.TrimEnd() + "`n")
  } elseif ($sections.Contains($tokenPilot)) {
    $sections = $sections.Replace($tokenPilot, $frag.TrimEnd() + "`n")
  } else {
    throw "Placeholder missing for $id (expected BUILD:SCREEN or BUILD:PILOT)"
  }

  if ($cssHref) { $cssTags.Add("<link rel=`"stylesheet`" href=`"$cssHref`" />") | Out-Null }
  if ($jsHref) { $scriptTags.Add("<script src=`"$jsHref`"></script>") | Out-Null }
}

$leftover = [regex]::Matches($sections, '<!--\s*BUILD:(?:SCREEN|PILOT):([A-Z0-9-]+)\s*-->')
if ($leftover.Count -gt 0) {
  $ids = ($leftover | ForEach-Object { $_.Groups[1].Value }) -join ', '
  throw "Unreplaced placeholders: $ids"
}

# Modal Screen Detail packs → templates + per-FIN css/js (not L1 inject)
$modalsRoot = Join-Path $src 'modals'
if (-not (Test-Path -LiteralPath $modalsRoot)) {
  New-Item -ItemType Directory -Path $modalsRoot -Force | Out-Null
}
$modalTpl = New-Object System.Text.StringBuilder
[void]$modalTpl.AppendLine('<div id="fd-modal-templates" hidden aria-hidden="true">')
$modalCount = 0
foreach ($row in $allFins) {
  if (-not $row.IsModal) { continue }
  $fin = $row.Fin
  $finDir = Join-Path $fnSrc $fin
  $destDir = Join-Path $modalsRoot $fin
  if (-not (Test-Path -LiteralPath $destDir)) {
    New-Item -ItemType Directory -Path $destDir -Force | Out-Null
  }
  Copy-Item -LiteralPath (Join-Path $finDir 'section.html') -Destination (Join-Path $destDir 'section.html') -Force
  Copy-Item -LiteralPath (Join-Path $finDir 'screen.js') -Destination (Join-Path $destDir 'screen.js') -Force
  Copy-Item -LiteralPath (Join-Path $finDir 'screen.css') -Destination (Join-Path $destDir 'screen.css') -Force
  $cssTags.Add("<link rel=`"stylesheet`" href=`"_src/modals/$fin/screen.css`" />") | Out-Null
  $scriptTags.Add("<script src=`"_src/modals/$fin/screen.js`"></script>") | Out-Null
  $body = (ReadUtf8 (Join-Path $finDir 'section.html')).Trim()
  [void]$modalTpl.AppendLine("<template id=`"fd-tpl-$fin`" data-fin=`"$fin`">")
  [void]$modalTpl.AppendLine($body)
  [void]$modalTpl.AppendLine('</template>')
  $modalCount++
}
[void]$modalTpl.AppendLine('</div>')

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine('<!doctype html>')
[void]$sb.AppendLine('<html lang="vi">')
[void]$sb.AppendLine('<head>')
[void]$sb.AppendLine('<meta charset="utf-8" />')
[void]$sb.AppendLine('<meta name="viewport" content="width=device-width, initial-scale=1" />')
[void]$sb.AppendLine("<title>$title</title>")
[void]$sb.AppendLine('<link rel="stylesheet" href="_shared/visual-system/patterns.css" />')
[void]$sb.AppendLine('<link rel="stylesheet" href="_shared/app-ui.css" />')
[void]$sb.AppendLine('<link rel="stylesheet" href="_shared/ri-ui.css" />')
[void]$sb.AppendLine('<link rel="stylesheet" href="_src/css/modals.css" />')
[void]$sb.AppendLine('<link rel="stylesheet" href="_src/css/spa-product.css" />')
foreach ($tag in $cssTags) { [void]$sb.AppendLine($tag) }
[void]$sb.AppendLine('<script src="https://cdn.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js"></script>')
[void]$sb.AppendLine('<script>')
[void]$sb.AppendLine('(function(){function fdBootHash(){var id=(location.hash||"#HOME-00").slice(1).split("?")[0];var el=document.getElementById(id);if(!el||!el.classList||!el.classList.contains("screen-section"))id="HOME-00";document.querySelectorAll(".screen-section").forEach(function(s){s.classList.toggle("active",s.id===id);});}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fdBootHash);else fdBootHash();window.addEventListener("hashchange",fdBootHash);})();')
[void]$sb.AppendLine('</script>')
[void]$sb.AppendLine('</head>')
[void]$sb.AppendLine('<body>')
[void]$sb.Append($sidebar.TrimEnd())
[void]$sb.AppendLine('')
[void]$sb.Append($appOpen.TrimEnd())
[void]$sb.AppendLine('')
[void]$sb.Append($sections.TrimEnd())
[void]$sb.AppendLine('')
[void]$sb.Append($modalTpl.ToString().TrimEnd())
[void]$sb.AppendLine('')
[void]$sb.AppendLine('<script src="_src/js/spa-router.js"></script>')
[void]$sb.AppendLine('<script src="_src/js/fd-chi-tiet.js"></script>')
[void]$sb.AppendLine('<script src="_src/js/fd-crud.js"></script>')
foreach ($tag in $scriptTags) { [void]$sb.AppendLine($tag) }
[void]$sb.AppendLine('<script src="_src/rest/inline.js"></script>')
[void]$sb.Append($ext.TrimEnd())
[void]$sb.AppendLine('')
[void]$sb.AppendLine('</body>')
[void]$sb.AppendLine('</html>')

[System.IO.File]::WriteAllText($out, $sb.ToString(), $utf8)
$len = (Get-Item -LiteralPath $out).Length
Write-Host ("Built spa.html ({0:N1} KB) · {1} L1 · js={2} css={3} modals={4} · FIN={5} legacy={6}" -f ($len / 1KB), $order.Count, $scriptTags.Count, $cssTags.Count, $modalCount, $fromFin, $fromLegacy)
if ($fromLegacy -gt 0) {
  Write-Warning "Build used legacy _src/screens for $fromLegacy screen(s) — cutover incomplete (Phase C/D)."
}
if ($fromFin -lt $order.Count) {
  throw "Phase D guard: expected all $($order.Count) screens from fn-screen/src; got FIN=$fromFin legacy=$fromLegacy"
}
if ($cssTags.Count -lt $order.Count) {
  throw "Screen Detail guard: expected >= $($order.Count) screen.css links; got $($cssTags.Count)"
}

# Gate #27 — Ngôn ngữ nghiệp vụ Việt (SSOT: skills/rules/05-experience/thuat-ngu/)
$gateVn = Join-Path $skillsRoot 'fn-screen\_tools\gate-vn-terms.py'
if (-not (Test-Path -LiteralPath $gateVn)) {
  throw "Gate #27 missing: $gateVn"
}
Write-Host 'Gate #27 VN-TERMS…'
& python $gateVn
if ($LASTEXITCODE -ne 0) {
  throw "Gate #27 FAIL — còn vi phạm ngôn ngữ nghiệp vụ (xem fn-screen/_tools/vn-term-gate-report.json)."
}
Write-Host 'Gate #27 PASS'

# Gate #28 — Nội dung dài → nút Chi tiết → modal gạch đầu dòng
$gateChi = Join-Path $skillsRoot 'fn-screen\_tools\gate-chi-tiet.py'
if (-not (Test-Path -LiteralPath $gateChi)) {
  throw "Gate #28 missing: $gateChi"
}
Write-Host 'Gate #28 CHI-TIET…'
& python $gateChi
if ($LASTEXITCODE -ne 0) {
  throw "Gate #28 FAIL — còn ô/chú thích dài chưa có nút Chi tiết (xem fn-screen/_tools/chi-tiet-gate-report.json)."
}
Write-Host 'Gate #28 PASS'

# Gate #29 — Thêm/Sửa/Xóa → modal form (FdCrud)
$gateCrud = Join-Path $skillsRoot 'fn-screen\_tools\gate-crud.py'
if (-not (Test-Path -LiteralPath $gateCrud)) {
  throw "Gate #29 missing: $gateCrud"
}
Write-Host 'Gate #29 CRUD-MODAL…'
& python $gateCrud
if ($LASTEXITCODE -ne 0) {
  throw "Gate #29 FAIL — còn Thêm/Sửa/Xóa không mở modal form (xem fn-screen/_tools/crud-gate-report.json)."
}
Write-Host 'Gate #29 PASS'
