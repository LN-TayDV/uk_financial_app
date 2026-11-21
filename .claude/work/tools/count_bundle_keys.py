import glob
import io
import json
import os

META = {'screenId', 'screenName', '$schema'}

rows = []
for p in sorted(glob.glob('.claude/screens/*/*/*/i18n/vi.json')):
    d = json.load(io.open(p, encoding='utf-8'))
    rel = p.replace(os.sep, '/').split('/i18n/')[0].replace('.claude/screens/', '')
    rows.append((len([k for k in d if k not in META]), rel))

rows.sort()
print('total', sum(r[0] for r in rows), 'screens', len(rows))
print('smallest:')
for r in rows[:6]:
    print(' ', r)
print('ACC/001:', [r for r in rows if 'ACC/001' in r[1]])
print('DAT/200-202:', [r for r in rows if 'DAT/20' in r[1]])