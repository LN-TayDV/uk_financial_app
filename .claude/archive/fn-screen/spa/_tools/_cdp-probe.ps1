$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Net.Http
$probe = Get-Content -Raw 'c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-screen\spa\_probe_inline.js'
$list = Invoke-RestMethod 'http://127.0.0.1:9222/json'
$tab = $list | Where-Object { $_.url -match 'spa\.html' } | Select-Object -First 1
if (-not $tab) { $tab = $list[0] }
if (-not $tab) { throw 'no chrome tab' }
$wsUrl = $tab.webSocketDebuggerUrl -replace '^ws://','http://' # for display
Write-Host "tab=$($tab.url)"

$ws = New-Object System.Net.WebSockets.ClientWebSocket
$cts = New-Object System.Threading.CancellationTokenSource
$uri = [Uri]$tab.webSocketDebuggerUrl
$ws.ConnectAsync($uri, $cts.Token).Wait()

function Send-Cdp($method, $params) {
  $script:msgId++
  $id = $script:msgId
  $obj = @{ id = $id; method = $method }
  if ($params) { $obj.params = $params }
  $json = ($obj | ConvertTo-Json -Compress -Depth 20)
  $bytes = [Text.Encoding]::UTF8.GetBytes($json)
  $seg = New-Object ArraySegment[byte] -ArgumentList @(,$bytes)
  $ws.SendAsync($seg, [System.Net.WebSockets.WebSocketMessageType]::Text, $true, $cts.Token).Wait()
  return $id
}

function Recv-Cdp($expectId, $timeoutSec = 60) {
  $buf = New-Object byte[] 1024kb
  $sw = [Diagnostics.Stopwatch]::StartNew()
  while ($sw.Elapsed.TotalSeconds -lt $timeoutSec) {
    $seg = New-Object ArraySegment[byte] -ArgumentList @(,$buf)
    $result = $ws.ReceiveAsync($seg, $cts.Token).Result
    $text = [Text.Encoding]::UTF8.GetString($buf, 0, $result.Count)
    # may be fragmented
    while (-not $result.EndOfMessage) {
      $result = $ws.ReceiveAsync($seg, $cts.Token).Result
      $text += [Text.Encoding]::UTF8.GetString($buf, 0, $result.Count)
    }
    $msg = $text | ConvertFrom-Json
    if ($msg.id -eq $expectId) { return $msg }
  }
  throw "timeout waiting $expectId"
}

$script:msgId = 0
$id = Send-Cdp 'Runtime.enable' @{}
[void](Recv-Cdp $id 10)
$id = Send-Cdp 'Runtime.evaluate' @{ expression = $probe; awaitPromise = $false }
[void](Recv-Cdp $id 10)

$text = $null
for ($i = 0; $i -lt 50; $i++) {
  Start-Sleep -Seconds 1
  $id = Send-Cdp 'Runtime.evaluate' @{
    expression = 'document.getElementById("probe-out") && document.getElementById("probe-out").textContent'
    returnByValue = $true
  }
  $msg = Recv-Cdp $id 15
  $val = $msg.result.result.value
  if ($val) { $text = $val; break }
}
if (-not $text) { throw 'probe timeout' }
$outPath = 'c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-screen\spa\_probe_result.json'
Set-Content -Path $outPath -Value $text -Encoding UTF8
Write-Host $text
$ws.Dispose()
