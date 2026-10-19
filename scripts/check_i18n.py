import json, re
with open('.claude/screens/ORD/002/b/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()
match = re.search(r'## §13 I18N keys.*?```json(.*?)```', content, re.DOTALL)
if match:
    json_str = match.group(1)
    keys = re.findall(r'"([A-Z0-9_]+)"', json_str)
    for k in keys:
        print(k)