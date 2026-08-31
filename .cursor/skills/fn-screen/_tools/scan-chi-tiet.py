import re, html
from pathlib import Path

base = Path(r'c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-screen\src')
fins = [f'FIN{i:03d}' for i in range(27, 46)]

def strip_html(s):
    s = re.sub(r'<[^>]+>', ' ', s)
    s = html.unescape(s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s

def count_ideas(s):
    parts = re.split(r'[·→,;|]|(?:\s+—\s+)|(?:\s+\+\s+)', s)
    return len([p.strip() for p in parts if p.strip()])

def should_flag(plain):
    return len(plain) > 60 or count_ideas(plain) >= 3

results = []

for fin in fins:
    path = base / fin / 'section.html'
    if not path.exists():
        continue
    text = path.read_text(encoding='utf-8')
    m = re.search(r'id="([^"]+)"[^>]*data-fin="' + fin + r'"', text)
    if not m:
        m = re.search(r'data-fin="' + fin + r'"[^>]*id="([^"]+)"', text)
    spa_id = m.group(1) if m else '?'

    for m in re.finditer(r'<p class="fd-sec-ctx">(.*?)</p>', text, re.S):
        plain = strip_html(m.group(1))
        if should_flag(plain):
            results.append((fin, spa_id, 'fd-sec-ctx', len(plain), count_ideas(plain), plain))

    for m in re.finditer(r'<p([^>]*)class="[^"]*toolbar-note[^"]*"([^>]*)>(.*?)</p>', text, re.S):
        attrs = m.group(1) + m.group(2)
        if 'display:none' in attrs:
            continue
        plain = strip_html(m.group(3))
        if len(plain) < 5 or not should_flag(plain):
            continue
        loc = 'toolbar-note'
        if 'data-fd-feed' in attrs:
            loc += ' (N6 feed)'
        elif 'feed-preview' in m.group(0):
            idm = re.search(r'id="([^"]+)"', attrs)
            loc = f'toolbar-note ({idm.group(1) if idm else "feed-preview"})'
        elif 'data-fd-fixture' in attrs or 'fd-fixture-snap' in attrs:
            loc = 'toolbar-note (fixture-snap)'
        elif 'data-fd-preview' in attrs:
            loc = 'toolbar-note (preview)'
        results.append((fin, spa_id, loc, len(plain), count_ideas(plain), plain))

    for m in re.finditer(r'<div class="toolbar-note">(.*?)</div>', text, re.S):
        plain = strip_html(m.group(1))
        if should_flag(plain):
            results.append((fin, spa_id, 'div.toolbar-note', len(plain), count_ideas(plain), plain))

    for table_m in re.finditer(r'<table[^>]*>(.*?)</table>', text, re.S):
        table = table_m.group(0)
        header_m = re.search(r'<thead>(.*?)</thead>', table, re.S)
        if not header_m:
            continue
        headers = [strip_html(h) for h in re.findall(r'<th[^>]*>(.*?)</th>', header_m.group(1), re.S)]
        if 'Chi tiết' not in headers:
            continue
        chi_idx = headers.index('Chi tiết')
        if headers[:3] == ['Bước', 'Trạng thái', 'Chi tiết']:
            ctx = 'queue N1-N6 Chi tiết'
        elif headers == ['NH', 'Chỉ số', 'Chi tiết', '']:
            ctx = 'queue covenant Chi tiết'
        elif 'Đối tác' in headers and 'Tỷ lệ sử dụng hạn mức' in headers:
            ctx = 'queue hạn mức Chi tiết'
        elif headers[:3] == ['Loại', 'TK', 'Chi tiết']:
            ctx = 'history sync Chi tiết'
        elif headers[:3] == ['Loại', 'HĐ', 'Chi tiết']:
            ctx = 'FX queue Chi tiết'
        else:
            ctx = f'table Chi tiết ({headers[chi_idx-1] if chi_idx else "?"})'
        tbody_m = re.search(r'<tbody[^>]*>(.*?)</tbody>', table, re.S)
        if not tbody_m:
            continue
        rows = re.findall(r'<tr[^>]*>(.*?)</tr>', tbody_m.group(1), re.S)
        for row in rows:
            cells = re.findall(r'<td[^>]*>(.*?)</td>', row, re.S)
            if chi_idx >= len(cells):
                continue
            plain = strip_html(cells[chi_idx])
            if not plain or not should_flag(plain):
                continue
            row_label = strip_html(cells[0])[:35]
            loc = f'{ctx} · {row_label}'
            results.append((fin, spa_id, loc, len(plain), count_ideas(plain), plain))

    js_path = base / fin / 'screen.js'
    if js_path.exists():
        js = js_path.read_text(encoding='utf-8')
        for pat in [
            r'chiTiet\s*[:=]\s*["\']([^"\']+)["\']',
            r'chi_tiet\s*[:=]\s*["\']([^"\']+)["\']',
            r'detail\s*[:=]\s*["\']([^"\']{40,})["\']',
            r'Chi tiết["\']?\s*[,+]?\s*["\']([^"\']+)["\']',
        ]:
            for m in re.finditer(pat, js, re.I):
                plain = m.group(1)
                if should_flag(plain):
                    results.append((fin, spa_id, 'screen.js queue Chi tiết', len(plain), count_ideas(plain), plain))
        for m in re.finditer(r'<td[^>]*>\$\{[^}]+\}[^<]*</td>', js):
            pass
        for m in re.finditer(r'(?:innerHTML|html)\s*[+=]+\s*[`"]([^`"]{50,})[`"]', js):
            chunk = m.group(1)
            if 'Chi tiết' in chunk or 'chi tiết' in chunk.lower():
                for sm in re.finditer(r'<td[^>]*>([^<]{40,})</td>', chunk):
                    plain = strip_html(sm.group(1))
                    if should_flag(plain):
                        results.append((fin, spa_id, 'screen.js queue Chi tiết', len(plain), count_ideas(plain), plain))

results.sort(key=lambda x: (x[0], -x[3]))
out = Path(r'c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-screen\_tools\scan-chi-tiet-out.txt')
with out.open('w', encoding='utf-8') as f:
    for r in results:
        f.write('\t'.join([r[0], r[1], r[2], str(r[3]), str(r[4]), r[5][:200]]) + '\n')
    f.write(f'---TOTAL---\t{len(results)}\n')
print('WROTE', len(results), 'rows to', out)
