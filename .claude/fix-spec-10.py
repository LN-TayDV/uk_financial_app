#!/usr/bin/env python3
"""Comprehensive fix: replace self-created traceability tables in SPEC.md with references to domain/design.md §6.1.
Handles various section numbering patterns."""

import re
import os
import sys
import io

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')

SCREENS_DIR = r'C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens'

# Patterns for traceability section headers (self-created tables to replace)
# Match: ## N. §36A ... or ## §36A ... or ### N.1 ... (with or without section number)
TRACEABILITY_PATTERNS = [
    r'(?m)^##\s*§?\s*\d+\.\s*§?36A\s+Domain\s+Traceability.*$',
    r'(?m)^##\s*§?\s*\d+\.\s*§?36A\s+Traceability.*$',
    r'(?m)^##\s*§?\s*\d+\.\s*§?36A\s*[—–-]\s*Domain\s+Traceability.*$',
    r'(?m)^##\s*§?\s*\d+\.\s*§?36A\s*[—–-]\s*Traceability.*$',
    r'(?m)^##\s*§?36A\s+Domain\s+Traceability.*$',
    r'(?m)^##\s*§?36A\s+Domain\s+Traceability\s+Table.*$',
    r'(?m)^##\s*§?36A\s+Traceability.*$',
    r'(?m)^##\s*§?36A\s*[—–-]\s*Domain\s+Traceability.*$',
    r'(?m)^##\s*§?36A\s*[—–-]\s*Traceability.*$',
    r'(?m)^##\s*§?36A\s*[—–-]\s*Domain\s+Traceability\s+Table.*$',
    r'(?m)^##\s*§?36A\s*[—–-]\s*Traceability\s+Table.*$',
    r'(?m)^##\s*§?36A\s*[—–-]\s*.*Traceability.*$',
    # Sub-section level: ### 10.1 Screen Item Traceability, ### §15.1 — Domain Traceability
    r'(?m)^###\s*§?\s*\d+\.\d+\s*Screen\s+Item\s+Traceability.*$',
    r'(?m)^###\s*§?\s*\d+\.\d+\s*[—–-]\s*Domain\s+Traceability.*$',
    r'(?m)^###\s*§?\s*\d+\.\d+\s*[—–-]\s*Traceability.*$',
    r'(?m)^###\s*§?\s*\d+\.\d+\s*§?36A.*$',
    # Also match ## §15.1 — Domain Traceability (non-standard numbering)
    r'(?m)^##\s*§?\s*\d+\.\d+\s*[—–-]\s*(?:Domain\s+)?Traceability.*$',
    r'(?m)^##\s*§?\s*\d+\.\d+\s*Screen\s+Item\s+Traceability.*$',
]

REPLACEMENT = (
    "## §36A — Domain Traceability\n\n"
    "> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**\n>\n"
    "> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.\n"
    "> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.\n\n"
    "Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).\n\n"
    "**STEP-3 KHÔNG được:**\n"
    "- ❌ tạo lại bảng traceability với row mới\n"
    "- ❌ thêm column không có trong step-2 §6.1\n"
    "- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định\n"
    "- ❌ invent screen item chưa có trong step-2 Screen Item Traceability\n\n"
    "Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.\n\n"
    "---\n\n"
)


def find_next_section(content, start):
    """Find the next ## or ### section after position start."""
    remaining = content[start:]
    # Match ## or ### followed by optional § and digits
    next_match = re.search(r'(?m)^#{2,4}\s*§?\s*\d+', remaining)
    if next_match:
        return start + next_match.start()
    return len(content)


def fix_spec(spec_path):
    if not os.path.exists(spec_path):
        return False

    with open(spec_path, 'r', encoding='utf-8') as f:
        content = f.read()

    original = content

    # Extract screen ID
    m = re.search(r'screens\\([^\\]+)\\(\d+)\\[^\\]+\\SPEC\.md', spec_path.replace('/', '\\'))
    screen_id = "{}-{}".format(m.group(1), m.group(2)) if m else "UNKNOWN"

    changes = []

    # Find ALL traceability section headers (not just first)
    all_matches = []
    for pat in TRACEABILITY_PATTERNS:
        for match in re.finditer(pat, content):
            all_matches.append((match.start(), match.end()))

    if not all_matches:
        return False

    # Sort by position, remove overlaps (keep first)
    all_matches.sort()
    unique_matches = []
    last_end = 0
    for start, end in all_matches:
        if start >= last_end:
            unique_matches.append((start, end))
            last_end = end

    # Process from end to start to preserve positions
    for start, end in reversed(unique_matches):
        section_end = find_next_section(content, end)
        content = content[:start] + REPLACEMENT + content[section_end:]
        changes.append("Replaced self-created traceability table at position {}".format(start))

    if content != original:
        with open(spec_path, 'w', encoding='utf-8') as f:
            f.write(content)
        print("FIXED: {} (screen {})".format(spec_path, screen_id))
        for c in changes:
            print("  - {}".format(c))
        return True

    return False


def main():
    if len(sys.argv) > 1:
        fix_spec(sys.argv[1])
        return

    fixed = 0
    no_change = 0
    for root, dirs, files in os.walk(SCREENS_DIR):
        for f in files:
            if f == 'SPEC.md':
                path = os.path.join(root, f)
                if fix_spec(path):
                    fixed += 1
                else:
                    no_change += 1

    print(u"\nDone: {} fixed, {} unchanged".format(fixed, no_change))


if __name__ == '__main__':
    main()