# Sync .idea Sources Root from pathsetup.py (Wave 3 layout).
# Usage (repo root or uk.core):
#   powershell -ExecutionPolicy Bypass -File uk.core/scripts/sync-pycharm-idea.ps1
#
# Does NOT create the venv — only rewrites .idea/modules/financial-app.iml + misc.xml SDK name.
# After run: PyCharm → File → Invalidate Caches → Restart; Add Interpreter if still empty.

$ErrorActionPreference = "Stop"
$UkCore = Split-Path $PSScriptRoot -Parent
$RepoRoot = Split-Path $UkCore -Parent
$Python = Join-Path $UkCore ".venv\Scripts\python.exe"
$Idea = Join-Path $RepoRoot ".idea"
$Iml = Join-Path $Idea "modules\financial-app.iml"
$Misc = Join-Path $Idea "misc.xml"

if (-not (Test-Path $Python)) {
    Write-Host "FAIL: missing $Python — create venv first (see docs/IDE/PYCHARM_SETUP.md)" -ForegroundColor Red
    exit 1
}

$ver = & $Python -c "import sys; print(f'{sys.version_info.major}.{sys.version_info.minor}')"
$sdkName = "Python $ver (uk.core/.venv)"

# pathsetup package roots + Django host (setup inserts host but return list omits it)
$hostRoot = $UkCore
$pkgRoots = & $Python -c "import pathsetup; print('\n'.join(str(p) for p in pathsetup.list_python_package_roots()))"
$roots = @($hostRoot) + @($pkgRoots -split "`n" | Where-Object { $_ })
$testRoot = Join-Path $UkCore "tests"

Write-Host "SDK: $sdkName"
Write-Host "Sources roots:"
$relRoots = @()
foreach ($r in $roots) {
    $rel = $r.Substring($RepoRoot.Length + 1).Replace('\', '/')
    $relRoots += $rel
    Write-Host "  $rel"
}
if (Test-Path $testRoot) {
    $relRoots += "uk.core/tests"
    Write-Host "  uk.core/tests (test)"
}

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine('<?xml version="1.0" encoding="UTF-8"?>')
[void]$sb.AppendLine('<module type="PYTHON_MODULE" version="4">')
[void]$sb.AppendLine('  <component name="NewModuleRootManager">')
[void]$sb.AppendLine('    <content url="file://$MODULE_DIR$/../..">')
foreach ($rel in ($relRoots | Select-Object -Unique)) {
    $isTest = if ($rel -eq 'uk.core/tests') { 'true' } else { 'false' }
    [void]$sb.AppendLine("      <sourceFolder url=`"file://`$MODULE_DIR`$/../../$rel`" isTestSource=`"$isTest`" />")
}
[void]$sb.AppendLine('      <excludeFolder url="file://$MODULE_DIR$/../../uk.vue/src/main/webapp/node_modules" />')
[void]$sb.AppendLine('      <excludeFolder url="file://$MODULE_DIR$/../../uk.vue/src/main/webapp/.tools" />')
[void]$sb.AppendLine('      <excludeFolder url="file://$MODULE_DIR$/../../uk.core/.venv" />')
[void]$sb.AppendLine('      <excludeFolder url="file://$MODULE_DIR$/../../.venv" />')
[void]$sb.AppendLine('    </content>')
[void]$sb.AppendLine("    <orderEntry type=`"jdk`" jdkName=`"$sdkName`" jdkType=`"Python SDK`" />")
[void]$sb.AppendLine('    <orderEntry type="sourceFolder" forTests="false" />')
[void]$sb.AppendLine('  </component>')
[void]$sb.AppendLine('</module>')

New-Item -ItemType Directory -Force -Path (Split-Path $Iml) | Out-Null
$utf8 = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText($Iml, $sb.ToString(), $utf8)

# Patch misc.xml ProjectRootManager → Python SDK (preserve other components if present)
if (Test-Path $Misc) {
    $miscText = [System.IO.File]::ReadAllText($Misc)
    if ($miscText -match 'name="ProjectRootManager"') {
        $miscText = [regex]::Replace(
            $miscText,
            '<component name="ProjectRootManager"[^/]*/>',
            "<component name=`"ProjectRootManager`" version=`"2`" project-jdk-name=`"$sdkName`" project-jdk-type=`"Python SDK`" />"
        )
    } else {
        $miscText = $miscText -replace '</project>', "  <component name=`"ProjectRootManager`" version=`"2`" project-jdk-name=`"$sdkName`" project-jdk-type=`"Python SDK`" />`n</project>"
    }
    [System.IO.File]::WriteAllText($Misc, $miscText, $utf8)
}

Write-Host "OK wrote $Iml" -ForegroundColor Green
Write-Host "Next: PyCharm → Add Interpreter → Existing → uk.core\.venv\Scripts\python.exe" -ForegroundColor Cyan
Write-Host "      then File → Invalidate Caches → Restart"
