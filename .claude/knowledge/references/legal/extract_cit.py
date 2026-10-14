# -*- coding: utf-8 -*-
import re, os

with open('.claude/legal_docs/parsed_VBHN_2015.txt', encoding='utf-8', errors='replace') as f:
    tndn = f.read()

os.makedirs('.claude/legal_docs/extracted', exist_ok=True)
lines = tndn.split('\n')

for art_num in [10, 11, 13]:
    result = []
    in_art = False
    for line in lines:
        sl = line.strip()
        # Match "Điều N." with period followed by anything (no space before period)
        if re.match(r'Diều\s+' + str(art_num) + r'\.\s*\S', sl):
            in_art = True
        elif in_art and re.match(r'Diều\s+\d+\.\s*\S', sl):
            break
        if in_art:
            result.append(sl)
    content = '\n'.join(result)
    out_path = '.claude/legal_docs/extracted/TNDN_Dieu' + str(art_num) + '.txt'
    with open(out_path, 'w', encoding='utf-8', errors='replace') as f:
        f.write(content)
    with open('.claude/legal_docs/extracted/status.txt', 'a', encoding='utf-8') as f:
        f.write(f'Điều {art_num}: {len(content)} chars\n')
        f.write(content[:800] + '\n\n')
