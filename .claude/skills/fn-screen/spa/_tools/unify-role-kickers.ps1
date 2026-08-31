<#
.SYNOPSIS
  Unify dd-header__kicker by data-dd-role (Reference UX + IA).
  UTF-8 via codepoints — no console VN literals.
#>
$ErrorActionPreference = 'Stop'
$utf8 = [System.Text.UTF8Encoding]::new($false)
$screens = Split-Path $PSScriptRoot -Parent
$srcRoot = Join-Path $screens '_src\screens'

function S([int[]]$cps) {
  -join ($cps | ForEach-Object { [char]::ConvertFromUtf32($_) })
}

# Kickers (codepoints)
$K = @{
  # Câu hỏi đang xem
  decision = (S @(0x43,0xE2,0x75,0x20,0x68,0x1ECF,0x69,0x20,0x111,0x61,0x6E,0x67,0x20,0x78,0x65,0x6D))
  # Đào sâu
  'decision-drill' = (S @(0x110,0xE0,0x6F,0x20,0x73,0xE2,0x75))
  # Thử giả định
  rehearsal = (S @(0x54,0x68,0x1EED,0x20,0x67,0x1EA3,0x20,0x111,0x1ECB,0x6E,0x68))
  # Nạp tín hiệu
  intake = (S @(0x4E,0x1EA1,0x70,0x20,0x74,0xED,0x6E,0x20,0x68,0x69,0x1EC7,0x75))
  # Tham số nuôi quyết định
  setting = (S @(0x54,0x68,0x61,0x6D,0x20,0x73,0x1ED1,0x20,0x6E,0x75,0xF4,0x69,0x20,0x71,0x75,0x79,0x1EBF,0x74,0x20,0x111,0x1ECB,0x6E,0x68))
  # Tham chiếu
  defer = (S @(0x54,0x68,0x61,0x6D,0x20,0x63,0x68,0x69,0x1EBF,0x75))
  # Explore · ngoài MVP
  explore = ('Explore ' + [char]0x00B7 + ' ' + (S @(0x6E,0x67,0x6F,0xE0,0x69,0x20,0x4D,0x56,0x50)))
  # Thành phần shell
  chrome = (S @(0x54,0x68,0xE0,0x6E,0x68,0x20,0x70,0x68,0x1EA7,0x6E,0x20,0x73,0x68,0x65,0x6C,0x6C))
  # Modal · giải thích
  modal = ('Modal ' + [char]0x00B7 + ' ' + (S @(0x67,0x69,0x1EA3,0x69,0x20,0x74,0x68,0xED,0x63,0x68)))
}

$rxKicker = [regex]'<p class="dd-header__kicker">[^<]*</p>'
$rxRole = [regex]'data-dd-role="([^"]+)"'

$n = 0
Get-ChildItem -LiteralPath $srcRoot -Directory | ForEach-Object {
  $frag = Join-Path $_.FullName 'section.html'
  if (-not (Test-Path -LiteralPath $frag)) { return }
  $bytes = [IO.File]::ReadAllBytes($frag)
  $o = 0
  if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) { $o = 3 }
  $html = $utf8.GetString($bytes, $o, $bytes.Length - $o)
  $rm = $rxRole.Match($html)
  if (-not $rm.Success) { return }
  $role = $rm.Groups[1].Value
  if (-not $K.ContainsKey($role)) { Write-Warning "No kicker for role=$role id=$($_.Name)"; return }
  $newK = '<p class="dd-header__kicker">' + $K[$role] + '</p>'
  if (-not $rxKicker.IsMatch($html)) { Write-Warning "No kicker el: $($_.Name)"; return }
  $next = $rxKicker.Replace($html, $newK, 1)
  if ($next -eq $html) { return }
  [IO.File]::WriteAllText($frag, $next, $utf8)
  $n++
  Write-Host ("OK {0} → {1}" -f $_.Name, $role)
}
Write-Host ("Updated kickers: $n")
