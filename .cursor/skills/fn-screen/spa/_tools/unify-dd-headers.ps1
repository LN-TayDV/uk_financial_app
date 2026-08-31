# unify-dd-headers.ps1
$ErrorActionPreference = "Stop"
$utf8 = New-Object System.Text.UTF8Encoding $false
$tools = $PSScriptRoot
$srcRoot = Join-Path (Split-Path $tools -Parent) "_src\screens"
$cfg = (Get-Content -LiteralPath (Join-Path $tools "screen-questions.json") -Encoding UTF8 -Raw | ConvertFrom-Json)

function Remove-BalancedDiv([string]$html, [string]$openTag) {
  $pt = $html.IndexOf($openTag)
  if ($pt -lt 0) { return $html }
  $i = $pt + $openTag.Length
  $depth = 1
  while ($i -lt $html.Length -and $depth -gt 0) {
    $nextOpen = $html.IndexOf("<div", $i)
    $nextClose = $html.IndexOf("</div>", $i)
    if ($nextClose -lt 0) { break }
    if ($nextOpen -ge 0 -and $nextOpen -lt $nextClose) { $depth++; $i = $nextOpen + 4 }
    else { $depth--; $i = $nextClose + 6 }
  }
  if ($depth -ne 0) { return $html }
  return $html.Substring(0, $pt) + "`n" + $html.Substring($i)
}

function Get-Meta([string]$id) {
  $period = [string]$cfg.defaults.period
  $scope = [string]$cfg.defaults.scope
  $srcLabel = [string]$cfg.defaults.src
  $bestLen = -1
  foreach ($p in $cfg.metaByPrefix.PSObject.Properties) {
    if ($id.StartsWith($p.Name) -and $p.Name.Length -gt $bestLen) {
      $bestLen = $p.Name.Length
      $scope = [string]$p.Value.scope
      $srcLabel = [string]$p.Value.src
    }
  }
  @{ period = $period; scope = $scope; src = $srcLabel }
}

$L = $cfg.labels
$n = 0; $skip = 0
Get-ChildItem -LiteralPath $srcRoot -Directory | ForEach-Object {
  $id = $_.Name
  $path = Join-Path $_.FullName "section.html"
  if (-not (Test-Path -LiteralPath $path)) { return }
  $html = $utf8.GetString([IO.File]::ReadAllBytes($path))
  if ($html -match "dd-header") { $skip++; return }
  $qp = $cfg.questions.PSObject.Properties[$id]
  if (-not $qp) { Write-Warning "No question for $id"; return }
  $q = [string]$qp.Value
  $meta = Get-Meta $id
  $nl = [char]10
  $header = "      <header class=`"dd-header`">$nl"
  $header += "        <p class=`"dd-header__kicker`">$($L.kicker)</p>$nl"
  $header += "        <h1>$q</h1>$nl"
  $header += "        <div class=`"dd-header__meta`">$nl"
  $header += "          <span>$($L.period): <strong>$($meta.period)</strong></span>$nl"
  $header += "          <span>$($L.scope): <strong>$($meta.scope)</strong></span>$nl"
  $header += "          <span>$($L.src): <strong>$($meta.src)</strong></span>$nl"
  $header += "        </div>$nl"
  $header += "      </header>$nl"
  if ($html -notmatch "badge-cert") {
    $badge = [string]$L.badge
    if (-not $badge) { $badge = "Minh hoa" }
    $html = $html.Replace('<div class="right">', ("<div class=`"right`">$nl        <span class=`"badge badge-cert`">$badge</span>"))
  }
  $marker = '<main class="content">'
  $mi = $html.IndexOf($marker)
  if ($mi -lt 0) { Write-Warning "No main.content in $id"; return }
  $insertAt = $mi + $marker.Length
  $html2 = $html.Substring(0, $insertAt) + $nl + $header + $html.Substring($insertAt)
  $html2 = Remove-BalancedDiv $html2 '<div class="page-title">'
  if ($html2.Contains('<section class="screen-section"')) { $html2 = $html2.Replace('<section class="screen-section"', '<section class="screen-section dd-unified"') }
  [IO.File]::WriteAllBytes($path, $utf8.GetBytes($html2))
  $n++; Write-Host "unified $id"
}
Write-Host "Done. unified=$n skipped_has_dd=$skip"
