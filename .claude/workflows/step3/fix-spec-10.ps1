# Fix SPEC.md §10 to reference domain/design.md §6.1 instead of self-creating traceability table
# STEP-3 §21: STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY

param(
    [string]$SpecPath
)

if (-not (Test-Path $SpecPath)) {
    Write-Error "SPEC.md not found: $SpecPath"
    exit 1
}

$content = Get-Content $SpecPath -Raw

# Extract screen ID from path
$screenId = ($SpecPath -replace '.*\\screens\\([^\\]+)\\(\d+)\\[^\\]+\\SPEC\.md', '$1-$2')

# Find §10 section start
$sec10Pattern = '(?m)^##\s*10\.\s*§?36A\s*Domain Traceability\s*$'
$sec10Match = [regex]::Match($content, $sec10Pattern)

if (-not $sec10Match.Success) {
    $sec10Pattern2 = '(?m)^##\s*§?10\.\s*§?36A.*$'
    $sec10Match = [regex]::Match($content, $sec10Pattern2)
}

if (-not $sec10Match.Success) {
    $sec10Pattern3 = '(?m)^##\s*10\.\s*Domain Traceability.*$'
    $sec10Match = [regex]::Match($content, $sec10Pattern3)
}

if (-not $sec10Match.Success) {
    Write-Host "SKIP: No §10 section found in $SpecPath"
    exit 0
}

$sec10Start = $sec10Match.Index
$sec10End = $sec10Match.Index + $sec10Match.Length

# Find next section after §10
$remaining = $content.Substring($sec10End)
$nextSecPattern = '(?m)^##\s*11\.'
$nextSecMatch = [regex]::Match($remaining, $nextSecPattern)

if ($nextSecMatch.Success) {
    $sec10End = $sec10End + $nextSecMatch.Index
} else {
    $sec10End = $content.Length
}

# Build replacement - use regular string concatenation to avoid heredoc issues
$replacement = "## 10. §36A — Domain Traceability" + [Environment]::NewLine + [Environment]::NewLine
$replacement += "> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**" + [Environment]::NewLine
$replacement += ">" + [Environment]::NewLine
$replacement += "> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability." + [Environment]::NewLine
$replacement += "> §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item." + [Environment]::NewLine + [Environment]::NewLine
$replacement += "Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical)." + [Environment]::NewLine + [Environment]::NewLine
$replacement += "**STEP-3 KHÔNG được:**" + [Environment]::NewLine
$replacement += "- ❌ tạo lại bảng traceability với row mới" + [Environment]::NewLine
$replacement += "- ❌ thêm column không có trong step-2 §6.1" + [Environment]::NewLine
$replacement += "- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định" + [Environment]::NewLine
$replacement += "- ❌ invent screen item chưa có trong step-2 Screen Item Traceability" + [Environment]::NewLine + [Environment]::NewLine
$replacement += "Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`." + [Environment]::NewLine + [Environment]::NewLine
$replacement += "---" + [Environment]::NewLine + [Environment]::NewLine

$newContent = $content.Substring(0, $sec10Start) + $replacement + $content.Substring($sec10End)

Set-Content -Path $SpecPath -Value $newContent -NoNewline
Write-Host "FIXED: $SpecPath (screen $screenId) - §10 now references domain/design.md §6.1"