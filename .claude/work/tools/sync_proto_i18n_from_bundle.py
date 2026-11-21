"""Đồng bộ i18n prototype cho một màn: gộp vi/en bundle rồi ghi lại block i18n.

Dùng cho các màn đã port sang uk.vue (bundle là SoT, prototype chỉ giữ key + nhãn).
"""
import io
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
SCREEN = sys.argv[1]          # ví dụ ACC/002/b
PROTO = sys.argv[2]           # ví dụ acc/002/b/acc002b.vm.ts

base = os.path.join(REPO, '.claude', 'screens', SCREEN, 'i18n')
vi = json.load(io.open(os.path.join(base, 'vi.json'), encoding='utf-8'))
en = json.load(io.open(os.path.join(base, 'en.json'), encoding='utf-8'))
for d in (vi, en):
    for meta in ('screenId', 'screenName', '$schema'):
        d.pop(meta, None)

dicts = os.path.join(REPO, '.claude', 'work', 'tools', '_tmp_dicts.json')
json.dump({'vi': vi, 'en': en}, io.open(dicts, 'w', encoding='utf-8'), ensure_ascii=False)

proto = os.path.join(REPO, '.claude', 'screens', 'prototype', 'src', 'views', *PROTO.split('/'))
os.system('python -X utf8 "%s" "%s" "%s"' % (
    os.path.join(REPO, '.claude', 'work', 'tools', 'patch_proto_i18n.py'), proto, dicts))
os.remove(dicts)