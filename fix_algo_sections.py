"""Batch-fix: extract ALGO Mapping from inside §4.6 and create separate §4.7 section.

Line-by-line state machine approach:
  State 0: scanning
  State 1: in_exceptions_table
  State 2: in_algo_block
  State 3: done

"""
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

    # States
    STATE_SCAN = 0
    STATE_EXCEPTIONS = 1
    STATE_ALGO_BLOCK = 2

    state = STATE_SCAN
    exceptions_start = -1
    algo_block_start = -1
    algo_table_start = -1
    algo_table_end = -1
    algo_heading_start = -1  # the bold text or separate heading line
    section_47_start = -1
    section_47_end = -1

    for i in range(n):
        line = lines[i]
        stripped = line.strip()

        if state == STATE_SCAN:
            if stripped.startswith('### 4.6 Exceptions'):
                state = STATE_EXCEPTIONS
                exceptions_start = i
                continue

        elif state == STATE_EXCEPTIONS:
            # Look for end of exceptions table or start of ALGO block
            if stripped.startswith('**ALGO Mapping'):
                # Bold text heading
                state = STATE_ALGO_BLOCK
                algo_heading_start = i
                algo_block_start = i
                # Look for table start in next few lines
                for j in range(i + 1, min(i + 8, n)):
                    s2 = lines[j].strip()
                    if s2.startswith('|') and ('Element' in s2 or 'Source' in s2):
                        algo_table_start = j
                        break
                continue

            if stripped.startswith('### ALGO Mapping') and '### 4.7' not in stripped:
                # Separate heading
                state = STATE_ALGO_BLOCK
                algo_heading_start = i
                algo_block_start = i
                for j in range(i + 1, min(i + 8, n)):
                    s2 = lines[j].strip()
                    if s2.startswith('|') and ('Element' in s2 or 'Source' in s2):
                        algo_table_start = j
                        break
                continue

            if '### 4.7 ALGO Mapping' in stripped:
                # Already has 4.7 section
                section_47_start = i
                continue

            # Check for next section (end of exceptions table)
            if stripped.startswith('## ') and '## §4' not in stripped:
                # Exiting §4 - done
                state = STATE_SCAN
                continue

        elif state == STATE_ALGO_BLOCK:
            if stripped.startswith('### 4.7 ALGO Mapping'):
                section_47_start = i
                continue

            if stripped.startswith('## ') and '## §4' not in stripped:
                # End of §4 section
                state = STATE_SCAN
                continue

    # If no 4.7 section found, we need to add one
    if section_47_start >= 0:
        # Verify the 4.7 section exists and is properly placed
        # Find end of existing 4.7 section
        for i in range(section_47_start + 1, n):
            s = lines[i].strip()
            if s.startswith('## ') and '## §4' not in s:
                section_47_end = i
                break
        if section_47_end < 0:
            section_47_end = n

        # Check if old content still exists between exceptions and 4.7
        if algo_block_start >= 0 and algo_block_start < section_47_start:
            # Old content needs to be removed
            # Extract algo table first
            if algo_table_start >= 0:
                algo_table_end = algo_table_start + 1
                while algo_table_end < n:
                    s = lines[algo_table_end].strip()
                    if s == '' or s.startswith('|'):
                        algo_table_end += 1
                        if s == '':
                            break
                    else:
                        break
                # Remove old content (from algo_block_start to algo_table_end)
                # But keep the exceptions table
                # Also remove the 4.7 section and re-add it cleanly
                pass

    # Now the clean fix: if no 4.7, extract and create
    if section_47_start < 0:
        if algo_table_start < 0:
            return False, "no ALGO table found"

        # Extract algo table
        algo_end = algo_table_start + 1
        while algo_end < n:
            s = lines[algo_end].strip()
            if s.startswith('|'):
                algo_end += 1
            elif s == '':
                algo_end += 1
                break
            else:
                break

        # Normalize the table
        algo_rows = []
        for j in range(algo_table_start, algo_end):
            row = lines[j]
            if '| Wireframe Element |' in row or '| Screen Element |' in row:
                algo_rows.append('| Wireframe Element | ALGO Source | DTO Output Field |')
            else:
                algo_rows.append(row)
        algo_table_text = '\n'.join(algo_rows)

        # Find where to insert (after exceptions table end)
        # exceptions_start points to ### 4.6 Exceptions heading
        # Find the last row of the exceptions table
        exceptions_end = algo_block_start - 1
        while exceptions_end >= 0 and lines[exceptions_end].strip() == '':
            exceptions_end -= 1

        # Build new 4.7 section
        new_section = '\n### 4.7 ALGO Mapping\n\n' + algo_table_text.strip() + '\n'

        # Determine what to remove:
        # - algo_block_start to algo_end (the old embedded ALGO block)
        # But first find if there's a combined heading like "### 4.6 Exceptions + ALGO Mapping"
        # In that case, the heading line should be split

        heading_line = lines[exceptions_start].strip() if exceptions_start >= 0 else ''
        is_combined = ('+ ALGO Mapping' in heading_line) or ('& ALGO Mapping' in heading_line)

        if is_combined:
            # The combined heading itself should be changed to just "### 4.6 Exceptions"
            lines[exceptions_start] = '### 4.6 Exceptions'
            remove_start = exceptions_start + 1
        else:
            # Remove from algo_block_start to algo_end
            remove_start = algo_block_start

        # Insert point: after exceptions_end
        insert_idx = exceptions_end + 1

        # Build new lines
        before = lines[:remove_start]
        after = lines[algo_end:]

        # Insert the new section after exceptions_end (relative to "before" array)
        insert_in_before = (exceptions_end + 1) - remove_start
        if insert_in_before < 0:
            insert_in_before = 0
        if insert_in_before > len(before):
            insert_in_before = len(before)

        new_lines = before[:insert_in_before] + [new_section] + before[insert_in_before:] + after
        new_content = '\n'.join(new_lines)

        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)

        return True, "ok"

    # Already has 4.7 - check if old content remains
    if algo_block_start >= 0 and algo_block_start < section_47_start:
        # Old content between exceptions and 4.7 needs removal
        # Also fix combined heading
        heading_line = lines[exceptions_start].strip() if exceptions_start >= 0 else ''
        is_combined = ('+ ALGO Mapping' in heading_line) or ('& ALGO Mapping' in heading_line)

        # Extract algo table from old block
        if algo_table_start >= 0:
            algo_end = algo_table_start + 1
            while algo_end < n:
                s = lines[algo_end].strip()
                if s.startswith('|'):
                    algo_end += 1
                elif s == '':
                    algo_end += 1
                    break
                else:
                    break

            algo_rows = []
            for j in range(algo_table_start, algo_end):
                row = lines[j]
                if '| Wireframe Element |' in row or '| Screen Element |' in row:
                    algo_rows.append('| Wireframe Element | ALGO Source | DTO Output Field |')
                else:
                    algo_rows.append(row)
            algo_table_text = '\n'.join(algo_rows)
        else:
            algo_table_text = None

        # Find what to remove:
        # - If combined heading: exceptions_start itself (change to plain), remove algo_block_start to section_47_start
        # - Else: remove algo_block_start to section_47_start

        if is_combined:
            lines[exceptions_start] = '### 4.6 Exceptions'
            remove_from = algo_block_start
        else:
            remove_from = algo_block_start

        remove_to = section_47_start

        # Rebuild
        if algo_table_text:
            new_section = '\n### 4.7 ALGO Mapping\n\n' + algo_table_text.strip() + '\n'
            new_lines = lines[:remove_from] + [new_section] + lines[remove_to:]
        else:
            new_lines = lines[:remove_from] + lines[remove_to:]
        new_content = '\n'.join(new_lines)

        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)

        return True, "ok (cleaned old content)"

    return True, "already clean"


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
