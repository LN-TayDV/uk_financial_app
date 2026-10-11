"""Batch-fix: extract ALGO Mapping from inside §4.6 and create separate §4.7 section."""
from pathlib import Path

BASE = Path(r"C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens")

FILES = [
    "ACC/001/a/SPEC.md",
    "ACC/002/a/SPEC.md",
    "ACC/002/b/SPEC.md",
    "ACC/002/c/SPEC.md",
    "ACC/003/a/SPEC.md",
    "ACC/005/a/SPEC.md",
    "ACC/101/a/SPEC.md",
    "ACC/102/a/SPEC.md",
    "ANL/001/a/SPEC.md",
    "ORD/002/b/SPEC.md",
    "PFL/002/a/SPEC.md",
    "PFL/002/b/SPEC.md",
    "PFL/002/c/SPEC.md",
    "PFL/002/d/SPEC.md",
    "SEC/001/a/SPEC.md",
    "SEC/002/a/SPEC.md",
    "SEC/002/b/SPEC.md",
    "SEC/003/a/SPEC.md",
    "SET/001/b/SPEC.md",
    "SET/001/c/SPEC.md",
    "SET/001/d/SPEC.md",
    "SYS/101/a/SPEC.md",
    "SYS/102/a/SPEC.md",
    "SYS/103/a/SPEC.md",
    "SYS/104/a/SPEC.md",
    "SYS/105/a/SPEC.md",
    "SYS/106/a/SPEC.md",
    "SYS/107/a/SPEC.md",
    "TAX/001/a/SPEC.md",
    "TAX/002/a/SPEC.md",
    "TSX/001/a/SPEC.md",
    "TSX/001/b/SPEC.md",
    "TSX/001/c/SPEC.md",
    "TSX/002/a/SPEC.md",
    "TSX/002/b/SPEC.md",
    "TSX/003/a/SPEC.md",
    "TSX/101/a/SPEC.md",
    "TSX/102/a/SPEC.md",
    "UID/001/a/SPEC.md",
]


def fix_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.read().split('\n')

    n = len(lines)

    # Find ### 4.6 Exceptions heading
    exc_idx = -1
    for i in range(n):
        if lines[i].strip().startswith('### 4.6 Exceptions'):
            exc_idx = i
            break

    if exc_idx < 0:
        return False, "no ### 4.6 Exceptions"

    exc_line = lines[exc_idx].strip()
    is_combined = ('+ ALGO Mapping' in exc_line) or ('& ALGO Mapping' in exc_line)

    # Find the ALGO table header
    table_header_idx = -1
    for i in range(exc_idx + 1, n):
        s = lines[i].strip()
        if s.startswith('|') and ('Element' in s or 'Source' in s):
            table_header_idx = i
            break
        # Stop if we hit a new section (not inside 4.6)
        if s.startswith('## §') or (s.startswith('### §') and '### 4.6' not in s and '### 4.7' not in s):
            break

    if table_header_idx < 0:
        return False, "no ALGO table header"

    # Extract table rows
    table_end = table_header_idx + 1
    while table_end < n:
        s = lines[table_end].strip()
        if s.startswith('|'):
            table_end += 1
        else:
            break

    # Normalize the table header
    algo_rows = []
    for j in range(table_header_idx, table_end):
        row = lines[j]
        if '| Wireframe Element |' in row or '| Screen Element |' in row:
            algo_rows.append('| Wireframe Element | ALGO Source | DTO Output Field |')
        else:
            algo_rows.append(row)
    algo_table_text = '\n'.join(algo_rows)

    # For non-combined: find the bold/heading line before the table
    old_heading_idx = -1
    if not is_combined:
        for i in range(exc_idx + 1, table_header_idx):
            s = lines[i].strip()
            if s.startswith('**ALGO Mapping'):
                old_heading_idx = i
                break
            if s.startswith('### ALGO Mapping') and '### 4.7' not in s:
                old_heading_idx = i
                break

    # Build the new section
    new_section = '\n### 4.7 ALGO Mapping\n\n' + algo_table_text.strip() + '\n'

    # ---- Build output by working with the full text ----
    # Strategy: build output by joining sections explicitly
    #
    # For combined:   "### 4.6 Exceptions\n" + "\n" + new_section + rest_after_old_table
    # For non-combined: "### 4.6 Exceptions\n" + blank_lines + new_section + rest_after_old_table

    if is_combined:
        # Keep everything up to (and including) the ### 4.6 Exceptions line
        prefix_end = exc_idx + 1  # lines[0..exc_idx] are the prefix (inclusive)
        # Remove: lines[exc_idx+1 .. table_end-1] (the combined heading + blank lines + table)
        suffix_start = table_end
    else:
        # Keep everything up to exc_idx (the exceptions heading)
        prefix_end = exc_idx + 1
        if old_heading_idx >= 0:
            # Keep lines between exceptions and old heading (blank lines)
            # Remove from old_heading_idx to table_end-1
            suffix_start = table_end
        else:
            # No old heading found, just blank lines - keep them, remove table
            suffix_start = table_end

    # Build new text
    prefix = '\n'.join(lines[:prefix_end])
    suffix = '\n'.join(lines[suffix_start:])

    # Add blank line after exceptions heading if not combined
    if is_combined:
        new_text = prefix + new_section + suffix
    else:
        new_text = prefix + '\n' + new_section + suffix

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_text)

    return True, "ok"


# Run
fixed = 0
skipped = 0
errors = []
for rel_path in FILES:
    filepath = BASE / rel_path
    print(f"Processing: {rel_path}")
    try:
        ok, msg = fix_file(filepath)
        if ok:
            print(f"  OK: {msg}")
            fixed += 1
        else:
            print(f"  SKIP: {msg}")
            skipped += 1
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"  ERROR: {e}")
        errors.append((rel_path, str(e)))
        skipped += 1

print(f"\nDone: {fixed} fixed, {skipped} skipped")
if errors:
    print(f"Errors: {errors}")
