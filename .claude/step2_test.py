"""Test regex on real data."""
import re, sys
sys.stdout.reconfigure(encoding='utf-8')

line = '| `asOf`           | Ngày snapshot   | Date   | ✓  |                                                     |'

# The backtick is a literal backtick character
# Use raw bytes to avoid escaping issues
test_line = line.encode('utf-8').decode('utf-8')
print(f"Line: {test_line!r}")

# Pattern: | `code` | label | type | BB | notes |
# Backtick is literal: `
match = re.match(r'\|\s*\x60([^\x60]+)\x60\s+\|\s+([^\|]+?)\s+\|\s+([^\|]+?)\s+\|', test_line)
if match:
    print(f"Match: code={match.group(1)!r}, label={match.group(2)!r}, type={match.group(3)!r}")
else:
    print("NO MATCH")
    # Try just finding all backtick pairs
    codes = re.findall(r'\x60([^\x60]+)\x60', test_line)
    print(f"Codes found: {codes}")
