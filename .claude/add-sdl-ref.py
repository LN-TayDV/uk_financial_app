#!/usr/bin/env python3
"""Add SDL (SCREEN_DESIGN_LANGUAGE.md) references to SPEC.md §4 sections.
STEP-3 §9: SPEC §4 must identify SDL Pattern, Z-CMD, Z-SUB, Z-WORK, Z-AUX.
Only adds references — does not invent SDL patterns not supported by existing content."""

import re
import os
import sys
import io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

SCREENS_DIR = r'C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens'

def find_section_range(content, section_num):
    """Find start and end of a numbered section (## N. or ## §N.)."""
    pattern = r'(?m)^##\s*§?\s*{}\.\s'.format(section_num)
    match = re.search(pattern, content)
    if not match:
        return None, None
    start = match.start()
    end = match.end()
    remaining = content[end:]
    next_match = re.search(r'(?m)^##\s*§?\s*\d+\.', remaining)
    if next_match:
        end = end + next_match.start()
    else:
        end = len(content)
    return start, end


def has_sdl_reference(sec4_content):
    """Check if §4 already references SDL."""
    return bool(re.search(r'SDL[–\-\s]|SCREEN_DESIGN_LANGUAGE|Z-CMD|Z-SUB|Z-WORK|Z-AUX', sec4_content))


def extract_pattern_from_header(content):
    """Extract existing pattern info from SPEC header."""
    header = content.split('\n## ')[0] if '\n## ' in content else content
    pattern_match = re.search(r'\*\*Pattern\*\*[:\s]*(.*?)(?:\n|$)', header)
    screen_type = re.search(r'\*\*Screen type\*\*[:\s]*(.*?)(?:\n|$)', header)
    pattern = pattern_match.group(1).strip() if pattern_match else ''
    stype = screen_type.group(1).strip() if screen_type else ''
    return pattern, stype


def add_sdl_reference(spec_path):
    if not os.path.exists(spec_path):
        return False

    with open(spec_path, 'r', encoding='utf-8') as f:
        content = f.read()

    original = content

    # Extract screen ID
    m = re.search(r'screens\\([^\\]+)\\(\d+)\\[^\\]+\\SPEC\.md', spec_path.replace('/', '\\'))
    screen_id = "{}-{}".format(m.group(1), m.group(2)) if m else "UNKNOWN"

    # Find §4 section
    sec4_start, sec4_end = find_section_range(content, 4)
    if sec4_start is None:
        print("NO §4: {} (screen {})".format(spec_path, screen_id))
        return False

    sec4_content = content[sec4_start:sec4_end]

    # Skip if already has SDL reference
    if has_sdl_reference(sec4_content):
        return False

    # Extract existing pattern info
    pattern, stype = extract_pattern_from_header(content)

    # Build SDL reference block
    sdl_block = "\n> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). "

    if pattern and pattern != 'NONE':
        # Pattern already exists, just add SDL reference
        sdl_block += "Pattern hiện có: `{}`.".format(pattern[:80])
    else:
        sdl_block += "Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task."

    # Add zone info based on screen type
    if stype and 'S1' in stype:
        sdl_block += " Zones: Z-CMD (TOP) + Z-WORK (center)."
    elif stype and 'S2' in stype:
        sdl_block += " Zones: Z-CMD (TOP) + Z-WORK (center) + Z-AUX (filter)."
    elif stype and 'S3' in stype:
        sdl_block += " Zones: Z-CMD (TOP) + Z-SUB (left) + Z-WORK (center)."

    sdl_block += "\n"

    # Insert SDL reference after the section header line
    header_end = sec4_start + len(content[sec4_start:sec4_end].split('\n')[0]) + 1
    content = content[:header_end] + sdl_block + content[header_end:]

    if content != original:
        with open(spec_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print("ADDED SDL: {} (screen {})".format(spec_path, screen_id))
        return True

    return False


def main():
    if len(sys.argv) > 1:
        add_sdl_reference(sys.argv[1])
        return

    added = 0
    skipped = 0
    no_sec4 = 0
    for root, dirs, files in os.walk(SCREENS_DIR):
        for f in files:
            if f == 'SPEC.md':
                path = os.path.join(root, f)
                if add_sdl_reference(path):
                    added += 1
                else:
                    # Check if it was skipped (has SDL) or no §4
                    with open(path, 'r', encoding='utf-8') as fh:
                        content = fh.read()
                    sec4_start, _ = find_section_range(content, 4)
                    if sec4_start is None:
                        no_sec4 += 1
                    else:
                        skipped += 1

    print(u"\nDone: {} added SDL, {} already had SDL, {} no §4".format(added, skipped, no_sec4))


if __name__ == '__main__':
    main()