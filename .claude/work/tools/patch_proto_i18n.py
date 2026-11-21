"""Ghi lại block `export const i18n` của một prototype .vm.ts từ dict vi/en."""
import io
import json
import sys

path = sys.argv[1]
dicts_path = sys.argv[2]
with io.open(dicts_path, encoding='utf-8') as fh:
    dicts = json.load(fh)

MARK = 'export const i18n = {'


def block(lang, data):
    lines = [f"    {lang}: {{"]
    for k in sorted(data):
        lines.append(f"        '{k}': '{data[k]}',")
    lines.append('    }')
    return '\n'.join(lines)


src = io.open(path, encoding='utf-8').read()
start = src.index(MARK)
end = src.index('\n}\n', start) + len('\n}\n')

new_block = 'export const i18n = {\n' + block('vi', dicts['vi']) + ',\n' + block('en', dicts['en']) + '\n}\n'
io.open(path, 'w', encoding='utf-8', newline='\n').write(src[:start] + new_block + src[end:])
print('written', path, len(dicts['vi']))