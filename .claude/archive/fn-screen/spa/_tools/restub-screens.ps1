# Re-write redirect stubs for all catalog screens → spa.html#ID
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$ids = Get-ChildItem -Directory $root | Where-Object {
  $_.Name -match '^(HOME|MAIN|SET|UI)-' -and $_.Name -ne 'MAIN-SIIF-00'
} | ForEach-Object { $_.Name }

$stubTemplate = @'
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{ID} → SPA</title>
  <meta http-equiv="refresh" content="0;url=../spa.html#{ID}" />
  <link rel="stylesheet" href="../_shared/app-ui.css" />
  <script>
    (function () {
      var target = "../spa.html#{ID}";
      try { location.replace(target); } catch (e) { location.href = target; }
    })();
  </script>
</head>
<body style="display:block;padding:2rem;font-family:system-ui,sans-serif">
  <p style="color:#0f1216;font-weight:600">Đang mở <strong>{ID}</strong> trong SPA nguồn chính…</p>
  <p><a href="../spa.html#{ID}">Mở spa.html#{ID}</a> · Bản HTML cũ: <a href="../_legacy/{ID}.html">_legacy/{ID}.html</a></p>
</body>
</html>
'@

$n = 0
foreach ($id in $ids) {
  $path = Join-Path $root "$id\index.html"
  if (-not (Test-Path (Join-Path $root $id))) { continue }
  Set-Content -Path $path -Value ($stubTemplate.Replace('{ID}', $id)) -Encoding UTF8
  $n++
}
Write-Host "Restubbed $n screens → spa.html#…"
