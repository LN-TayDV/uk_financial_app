"""Cập nhật PORT_PLAN.md: thêm block cho màn vừa xong + sửa số liệu phase S3.

Usage: python update_plan_add.py <block.md> <anchor-heading-after-which-to-append> <heading-marker>
"""
import io
import sys

PLAN = r'.claude/screens/SCREEN_MASTER/PORT_PLAN.md'
block_path, marker = sys.argv[1], sys.argv[2]

s = io.open(PLAN, encoding='utf-8').read()
if marker in s:
    print('already present:', marker)
    sys.exit(0)

block = io.open(block_path, encoding='utf-8').read()
s = s.rstrip('\n') + '\n' + block
io.open(PLAN, 'w', encoding='utf-8', newline='\n').write(s)
print('appended', marker)