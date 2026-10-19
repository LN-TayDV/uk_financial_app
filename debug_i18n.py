import re
path = r'C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\PFL\002\e\SPEC.md'
content = open(path, 'r', encoding='utf-8').read()
start = content.find('## §13 I18N keys')
end = content.find('## §14')
section = content[start:end]
json_start = section.find('{')
json_end = section.rfind('}')
if json_start >= 0 and json_end >= 0:
    json_block = section[json_start:json_end+1]
    # Check if keys use PFL002E_ prefix
    matches = re.findall(r'PFL002E_\d+', json_block)
    print('PFL002E_ matches:', matches)
    # Check all key-like patterns
    all_keys = re.findall(r'"([A-Z0-9_]+)"\s*:', json_block)
    print('All keys:', all_keys)