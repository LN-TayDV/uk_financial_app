$prefix = '.claude\screens'
$subsystemToSystem = @{
    "ACC" = "Corporate Financial Management"
    "ANL" = "Investment Portfolio Management"
    "APA" = "Corporate Financial Management"
    "CAS" = "Corporate Financial Management"
    "CFN" = "Corporate Financial Management"
    "DAT" = "Shared Platform"
    "FRM" = "Shared Platform"
    "GOV" = "Shared Platform"
    "HOM" = "Shared Platform"
    "ORD" = "Investment Portfolio Management"
    "PFL" = "Investment Portfolio Management"
    "SEC" = "Investment Portfolio Management"
    "SET" = "Shared Platform"
    "SYS" = "Shared Platform"
    "TAX" = "Corporate Financial Management"
    "TSX" = "Shared Platform"
    "UID" = "Shared Platform"
}

$results = Get-ChildItem -Path .claude/screens -Recurse -Filter SPEC.md | Where-Object { $_.FullName -notmatch "uk-html|prototype" } | ForEach-Object {
    $specPath = $_.FullName
    # Get the relative path from the repository root
    $relativePath = $specPath.Substring($specPath.IndexOf($prefix) + $prefix.Length + 1)
    # Get the subsystem from the path: first part of relative path
    $subsystem = $relativePath.Split('/')[0]
    
    # Try to get Bounded Context from SPEC.md
    $boundedContext = Select-String -Path $specPath -Pattern "Bounded Context" -CaseSensitive | Select-Object -First 1
    if ($boundedContext) {
        $bcLine = $boundedContext.Line.Trim()
        # Extract the part after the colon if exists
        if ($bcLine -match ':') {
            $bcLine = $bcLine -split ':', 2 | Select-Object -Last 1
        }
        $bcLine = $bcLine.Trim()
    } else {
        # If not found in SPEC.md, try to get from entity design.md in the same directory
        $entityDesignPath = Join-Path -Path (Split-Path -Parent $specPath) -ChildPath 'entity/design.md'
        if (Test-Path $entityDesignPath) {
            $boundedContextEntity = Select-String -Path $entityDesignPath -Pattern "Bounded Context" -CaseSensitive | Select-Object -First 1
            if ($boundedContextEntity) {
                $bcLine = $boundedContextEntity.Line.Trim()
                if ($bcLine -match ':') {
                    $bcLine = $bcLine -split ':', 2 | Select-Object -Last 1
                }
                $bcLine = $bcLine.Trim()
            } else {
                $bcLine = "UNKNOWN"
            }
        } else {
            $bcLine = "UNKNOWN"
        }
    }
    
    # Get system assignment from hashtable
    $system = $subsystemToSystem[$subsystem]
    
    # Create screen ID from relative path: e.g., ACC/001/a/SPEC.md -> ACC-001-a
    $screenIdParts = $relativePath -replace '/SPEC.md', '' -split '/'
    $screenId = ($screenIdParts[0] + "-" + $screenIdParts[1] + "-" + $screenIdParts[2]) -replace '/', '-'
    
    [PSCustomObject]@{
        ScreenId = $screenId
        BoundedContext = $bcLine
        System = $system
        Subsystem = $subsystem
    }
}

$results | Sort-Object ScreenId | Format-Table -AutoSize