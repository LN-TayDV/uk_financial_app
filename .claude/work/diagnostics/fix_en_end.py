"""Re-process 8 failed VMs with flexible brace matching."""
import os, re, sys
VIEWS = r'C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\prototype\src\views'

FAILED = {'apa001a', 'apa002a', 'cas001a', 'sys102a', 'sys103a', 'sys105a', 'sys106a', 'sys107a'}

def extract_template_strings(tpl):
    tpl = re.sub(r'<script[^>]*>.*?</script>', '', tpl, flags=re.DOTALL)
    tpl = re.sub(r'<!--.*?-->', '', tpl, flags=re.DOTALL)
    tpl = re.sub(r'\{\{[^}]+\}\}', '', tpl)
    tpl = re.sub(r'(?::|v-bind:)[a-zA-Z0-9-]+="[^"]*"', '', tpl)
    tpl = re.sub(r'@[\w.-]+="[^"]*"', '', tpl)
    tpl = re.sub(r'\s(?:class|style|id|aria-[\w-]+|for|type|name|key|role|tabindex|src|alt|href|title|placeholder|value|rel|target|slot|is|tag)="[^"]*"', '', tpl)
    texts = re.findall(r'>([^<>]+)<', tpl)
    return [t.strip() for t in texts if t.strip()]

SKIP_TOKENS = {'&times;', '&nbsp;', '—', '...', '|', '◀', '▶', '▼', '▲', '✓', '✗', '⚠'}

COMMON_TRANSLATIONS = {
    'Hành động': 'Action',
    'bản ghi': 'records',
    'Tháng': 'Month',
    'Kênh Thông báo': 'Notification Channel',
    'Loại Thông báo': 'Notification Type',
    'Tỷ lệ quá hạn': 'Overdue Ratio',
    'Danh sách nguồn tiền': 'Cash Source List',
    'Danh sách Chỉ tiêu KPI': 'KPI List',
    '+ Watch': '+ Watch',
    '+ đ': '+ add',
    'Cấu hình Period Spine': 'Period Spine Config',
    'Thông tin cơ bản': 'Basic Information',
    'Chạy': 'Run',
    ': Tất cả': ': All',
    '-- Chọn nhóm --': '-- Select group --',
}

BACKSLASH = chr(92)

for ctx in sorted(os.listdir(VIEWS)):
    ctx_path = os.path.join(VIEWS, ctx)
    if not os.path.isdir(ctx_path):
        continue
    for num in sorted(os.listdir(ctx_path)):
        num_path = os.path.join(VIEWS, ctx, num)
        if not os.path.isdir(num_path):
            continue
        for var in sorted(os.listdir(num_path)):
            var_path = os.path.join(VIEWS, ctx, num, var)
            if not os.path.isdir(var_path):
                continue
            sid = f"{ctx.upper()}{num}{var.upper()}"
            if sid.lower() not in FAILED:
                continue
            vue = os.path.join(var_path, 'index.vue')
            if not os.path.exists(vue):
                continue
            expected_full = f'{ctx}{num}{var}.vm.ts'
            expected_short = f'{ctx}{num}.vm.ts'
            vm_path = None
            for fname in os.listdir(var_path):
                if fname.endswith('.vm.ts') and fname in (expected_full, expected_short):
                    vm_path = os.path.join(var_path, fname)
                    break

            with open(vm_path, encoding='utf-8') as f:
                vm_content = f.read()

            # Find i18n object's exact bounds
            i18n_start = vm_content.find('export const i18n = {')
            if i18n_start == -1:
                print(f"FAIL {sid}: no i18n const")
                continue
            depth = 0
            i = i18n_start
            in_string = False
            string_char = None
            i18n_end = -1
            while i < len(vm_content):
                c = vm_content[i]
                if in_string:
                    if c == BACKSLASH:
                        i += 2
                        continue
                    if c == string_char:
                        in_string = False
                    i += 1
                    continue
                if c in ("'", '"', '`'):
                    in_string = True
                    string_char = c
                    i += 1
                    continue
                if c == '{':
                    depth += 1
                elif c == '}':
                    depth -= 1
                    if depth == 0:
                        i18n_end = i
                        break
                i += 1
            if i18n_end == -1:
                print(f"FAIL {sid}: no i18n close")
                continue

            # Find vi block end (where 'en: {' starts)
            en_block_start = re.search(r"\ben:\s*\{", vm_content)
            if not en_block_start:
                print(f"FAIL {sid}: no en marker")
                continue
            vi_end = en_block_start.start()

            # Get strings from template
            with open(vue, encoding='utf-8') as f:
                tpl = f.read()
            strings = extract_template_strings(tpl)
            seen = set()
            for s in strings:
                if s in SKIP_TOKENS or s in seen:
                    continue
                if not (2 <= len(s) <= 80):
                    continue
                if not re.search(r'[a-zA-ZăâđêôơưĂÂĐÊÔƠƯàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]', s):
                    continue
                if s.startswith('{') or s.startswith('(') or s.startswith('"') or s.startswith('—'):
                    continue
                if re.fullmatch(r'[\s:;,.\-=()/]+', s):
                    continue
                seen.add(s)
            if not seen:
                continue

            key_prefix = sid
            new_keys = []
            for i, text in enumerate(sorted(seen), start=100):
                safe = re.sub(r'[^A-Za-z0-9]+', '_', text).upper().strip('_')[:20]
                if not safe:
                    safe = f'TXT{i}'
                key = f"{key_prefix}_{safe}"
                en = COMMON_TRANSLATIONS.get(text, text)
                new_keys.append((key, text, en))

            # Check trailing comma in vi section
            vi_section = vm_content[i18n_start:vi_end]
            last_vi_key = re.search(r"(['\"]\s*[^'\"]+['\"]:\s*['\"][^'\"]*['\"])\s*$", vi_section, re.DOTALL)
            if last_vi_key and not last_vi_key.group(1).rstrip().endswith(','):
                comma_pos = i18n_start + last_vi_key.start(1) + len(last_vi_key.group(1))
                vm_content = vm_content[:comma_pos] + ',' + vm_content[comma_pos:]
                vi_end += 1

            vi_keys_str = ''.join(f"        '{k}': {repr(v)},\n" for k, v, _ in new_keys)
            new_vm = vm_content[:vi_end] + vi_keys_str + vm_content[vi_end:]

            # Check trailing comma in en section
            en_section = new_vm[vi_end:i18n_end]
            last_en_key = re.search(r"(['\"]\s*[^'\"]+['\"]:\s*['\"][^'\"]*['\"])\s*$", en_section, re.DOTALL)
            if last_en_key and not last_en_key.group(1).rstrip().endswith(','):
                comma_pos = vi_end + last_en_key.start(1) + len(last_en_key.group(1))
                new_vm = new_vm[:comma_pos] + ',' + new_vm[comma_pos:]
                i18n_end += 1

            en_keys_str = ''.join(f"        '{k}': {repr(v)},\n" for k, _, v in new_keys)
            new_vm = new_vm[:i18n_end] + en_keys_str + new_vm[i18n_end:]

            with open(vm_path, 'w', encoding='utf-8') as f:
                f.write(new_vm)

            # Update template
            new_vue = tpl
            for key, vi_text, en_text in new_keys:
                old_pattern = f">{vi_text}<"
                if old_pattern in new_vue:
                    new_vue = new_vue.replace(old_pattern, ">{{ t('" + key + "') }}<")
            with open(vue, 'w', encoding='utf-8') as f:
                f.write(new_vue)

            print(f"OK {sid}: {len(new_keys)} keys")

print("Done")
