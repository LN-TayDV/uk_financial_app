#!/usr/bin/env python3
"""Generate entity/domain/i18n/html for all 42 screens."""
import json, re, os

SCREENS = [
    "HOME-00","MAIN-APAR-01","MAIN-APAR-02","MAIN-CF-01","MAIN-CF-02","MAIN-CF-03",
    "MAIN-CFO-01","MAIN-CFO-02","MAIN-CFO-03","MAIN-CFO-04",
    "MAIN-DATA-01","MAIN-DATA-02","MAIN-DATA-03","MAIN-DATA-04","MAIN-DATA-05","MAIN-DATA-06",
    "MAIN-FORM-01","MAIN-FORM-02","MAIN-GOV-01","MAIN-TS-01","MAIN-TS-02","MAIN-TS-03",
    "SET-APAR-01","SET-CF-01","SET-CF-02","SET-CFO-01","SET-CFO-02",
    "SET-DATA-01","SET-DATA-02","SET-DATA-03","SET-FORM-01","SET-FORM-02",
    "SET-SYS-01","SET-SYS-02","SET-SYS-03","SET-SYS-04","SET-SYS-05","SET-SYS-07",
    "SET-TS-01","SET-TS-02","UI-EXPLAIN","UI-PERIOD-BAR"
]

def extract_fields(spec_path):
    fields = []
    if os.path.exists(spec_path):
        with open(spec_path, encoding='utf-8') as f:
            content = f.read()
        # Table format: | `code` | label | type | BB | source
        # Rows have backtick-wrapped code and checkmark in BB column
        rows = re.findall(r'\| `([\w/]+)` \| ([^\|]+?) \| (\w+) \|', content)
        for code, label, ftype in rows:
            code = code.strip()
            label = label.strip()
            ftype = ftype.strip()
            if code and label and len(code) < 50:
                fields.append((code, label, ftype))
    return fields

def get_screen_title(spec_path):
    if os.path.exists(spec_path):
        with open(spec_path, encoding='utf-8') as f:
            for line in f:
                m = re.match(r'^# (.+)', line)
                if m:
                    return m.group(1).strip()
    return ""

def get_wire(spec_path):
    if os.path.exists(spec_path):
        with open(spec_path, encoding='utf-8') as f:
            content = f.read()
        m = re.search(r'## 4\. .*?\n(```\n.*?```)', content, re.DOTALL)
        if m:
            return m.group(1).replace('```','').strip()
    return ""

def gen_i18n(screen_id, fields):
    vi_labels = {}
    en_labels = {}
    for code, label, ftype in fields:
        vi_labels[code] = label
        en_labels[code] = label

    vi = {
        "screenId": screen_id,
        "screenName": get_screen_title(f".claude/screens/{screen_id}/SPEC.md"),
        "fields": vi_labels,
        "messages": {
            "loading": "Đang tải...",
            "error": "Đã xảy ra lỗi",
            "noData": "Không có dữ liệu",
            "save": "Lưu",
            "cancel": "Hủy",
            "delete": "Xóa",
            "edit": "Sửa",
            "add": "Thêm",
            "export": "Xuất Excel",
            "refresh": "Làm mới",
            "search": "Tìm kiếm",
            "filter": "Lọc",
            "confirm": "Xác nhận",
            "success": "Thành công",
            "required": "Bắt buộc",
            "invalid": "Không hợp lệ",
        }
    }
    en = {
        "screenId": screen_id,
        "screenName": en_labels.get("screenId", screen_id),
        "fields": en_labels,
        "messages": {
            "loading": "Loading...",
            "error": "An error occurred",
            "noData": "No data",
            "save": "Save",
            "cancel": "Cancel",
            "delete": "Delete",
            "edit": "Edit",
            "add": "Add",
            "export": "Export Excel",
            "refresh": "Refresh",
            "search": "Search",
            "filter": "Filter",
            "confirm": "Confirm",
            "success": "Success",
            "required": "Required",
            "invalid": "Invalid",
        }
    }
    return vi, en

def gen_entity(screen_id, fields, screen_title):
    lines = [f"# Entity — {screen_id}", "", f"**Screen:** {screen_title}", "", "## Entity List", ""]
    if fields:
        lines.append("| Entity | Type | Fields |")
        lines.append("|--------|------|--------|")
        for code, label, ftype in fields[:10]:
            lines.append(f"| `{code}` | ValueObject | {label} |")
    else:
        lines.append("_Chưa có định nghĩa entity — cần BA bổ sung._")
    lines += [
        "", "## Relationships", "",
        "_Khai báo sau khi hoàn thiện SPEC §1._", "",
        "## Validation", "", "_Khai báo sau._", ""
    ]
    return "\n".join(lines)

def gen_domain(screen_id, fields, screen_title):
    lines = [
        f"# Domain — {screen_id}",
        "",
        f"**Screen:** {screen_title}",
        "",
        "## Ubiquitous Language",
        "",
        "| Term | Definition |",
        "|-----|------------|",
    ]
    for code, label, ftype in fields[:8]:
        lines.append(f"| `{code}` | {label} |")
    if not fields:
        lines.append("| _(chưa định nghĩa)_ | _chờ BA_ |")
    lines += [
        "",
        "## Business Rules",
        "",
        "- _(Khai báo sau)_",
        "",
        "## Domain Events",
        "",
        "- _(Khai báo sau)_",
        "",
        "## Value Objects",
        "",
        "- _(Khai báo sau)_",
        "",
        "## API Contract",
        "",
        "- _(Khai báo sau)_",
        "",
    ]
    return "\n".join(lines)

def gen_html(screen_id, wire, screen_title):
    title = screen_title
    wire_safe = re.sub(r'[─│├┬┼└┘┌┐+]', '-', wire)
    wire_safe = re.sub(r'\[([^\]]+)\]', r'<mark>\1</mark>', wire_safe)

    return f"""<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{screen_id} — {title}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {{
      --primary: #2563eb;
      --success: #16a34a;
      --danger: #dc2626;
      --warning: #d97706;
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --border: #e2e8f0;
      --text: #1e293b;
      --text-light: #64748b;
    }}
    * {{ margin: 0; padding: 0; box-sizing: border-box; }}
    body {{ font-family: 'Inter', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; }}
    .container {{ max-width: 1400px; margin: 0 auto; padding: 24px; }}
    .header {{ display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid var(--border); }}
    .header__title {{ font-size: 22px; font-weight: 700; }}
    .header__meta {{ font-size: 13px; color: var(--text-light); margin-top: 4px; }}
    .btn {{ padding: 10px 20px; border-radius: 8px; font-weight: 500; cursor: pointer; border: none; font-size: 14px; transition: all 0.2s; }}
    .btn--primary {{ background: var(--primary); color: white; }}
    .btn--primary:hover {{ opacity: 0.9; }}
    .btn--outline {{ background: transparent; border: 1px solid var(--border); color: var(--text); }}
    .kpi-strip {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px; }}
    .kpi-card {{ background: var(--card-bg); border-radius: 10px; padding: 16px; box-shadow: 0 1px 3px rgba(0,0,0,0.08); }}
    .kpi-card__label {{ font-size: 13px; color: var(--text-light); margin-bottom: 4px; }}
    .kpi-card__value {{ font-size: 22px; font-weight: 700; }}
    .kpi-card__change {{ font-size: 12px; margin-top: 4px; }}
    .kpi-card__change--up {{ color: var(--success); }}
    .kpi-card__change--down {{ color: var(--danger); }}
    .filters {{ display: flex; gap: 12px; margin-bottom: 16px; flex-wrap: wrap; }}
    .filter-control {{ display: flex; flex-direction: column; gap: 4px; }}
    .filter-control label {{ font-size: 12px; color: var(--text-light); font-weight: 500; }}
    .filter-control input, .filter-control select {{ padding: 8px 12px; border: 1px solid var(--border); border-radius: 6px; font-size: 13px; min-width: 140px; }}
    .wire-block {{ background: var(--card-bg); border-radius: 10px; padding: 20px; margin-bottom: 24px; border: 1px solid var(--border); }}
    .wire-block__label {{ font-size: 11px; color: var(--text-light); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 12px; }}
    .wire-block__content {{ font-family: 'Courier New', monospace; font-size: 13px; line-height: 1.6; white-space: pre-wrap; color: var(--text); background: #f8fafc; padding: 16px; border-radius: 6px; border: 1px dashed var(--border); overflow-x: auto; }}
    .wire-block__content mark {{ background: #fef9c3; padding: 0 4px; border-radius: 3px; }}
    .placeholder {{ background: var(--card-bg); border-radius: 10px; padding: 48px; text-align: center; color: var(--text-light); border: 2px dashed var(--border); margin-bottom: 24px; }}
    .placeholder__icon {{ font-size: 32px; margin-bottom: 8px; }}
    .placeholder__title {{ font-size: 16px; font-weight: 600; margin-bottom: 4px; color: var(--text); }}
    .placeholder__desc {{ font-size: 13px; }}
    .status {{ display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; padding: 4px 12px; border-radius: 20px; }}
    .status--draft {{ background: #fef3c7; color: #92400e; }}
    .status--ready {{ background: #dcfce7; color: #166534; }}
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div>
        <div class="header__title">{screen_id}</div>
        <div class="header__meta">{title}</div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span class="status status--draft">Draft</span>
        <button class="btn btn--outline">Xuất Excel</button>
        <button class="btn btn--primary">Làm mới</button>
      </div>
    </div>

    <div class="wire-block">
      <div class="wire-block__label">Wire — SPEC §4</div>
      <div class="wire-block__content">{wire_safe}</div>
    </div>

    <div class="placeholder">
      <div class="placeholder__icon">🎨</div>
      <div class="placeholder__title">HTML mẫu — thiết kế chi tiết</div>
      <div class="placeholder__desc">Cần triển khai đầy đủ theo wire + entity/domain/i18n định nghĩa trong thư mục này</div>
    </div>

    <div class="kpi-strip">
      <div class="kpi-card">
        <div class="kpi-card__label">KPI 1</div>
        <div class="kpi-card__value">—</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card__label">KPI 2</div>
        <div class="kpi-card__value">—</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card__label">KPI 3</div>
        <div class="kpi-card__value">—</div>
      </div>
    </div>

    <div class="filters">
      <div class="filter-control">
        <label>Từ ngày</label>
        <input type="date" />
      </div>
      <div class="filter-control">
        <label>Đến ngày</label>
        <input type="date" />
      </div>
    </div>
  </div>
</body>
</html>
"""

for screen_id in SCREENS:
    base = f".claude/screens/{screen_id}"
    spec_path = f"{base}/SPEC.md"

    fields = extract_fields(spec_path)
    title = get_screen_title(spec_path)
    wire = get_wire(spec_path)

    # i18n
    vi, en = gen_i18n(screen_id, fields)
    with open(f"{base}/i18n/vi.json", "w", encoding="utf-8") as f:
        json.dump(vi, f, ensure_ascii=False, indent=2)
    with open(f"{base}/i18n/en.json", "w", encoding="utf-8") as f:
        json.dump(en, f, ensure_ascii=False, indent=2)

    # entity
    with open(f"{base}/entity/design.md", "w", encoding="utf-8") as f:
        f.write(gen_entity(screen_id, fields, title))

    # domain
    with open(f"{base}/domain/design.md", "w", encoding="utf-8") as f:
        f.write(gen_domain(screen_id, fields, title))

    # html
    html_name = screen_id.lower().replace('-','_') + ".html"
    with open(f"{base}/{html_name}", "w", encoding="utf-8") as f:
        f.write(gen_html(screen_id, wire, title))

# Verify
missing = []
for screen_id in SCREENS:
    base = f".claude/screens/{screen_id}"
    for sub in ["SPEC.md", "entity/design.md", "domain/design.md", "i18n/vi.json", "i18n/en.json"]:
        path = f"{base}/{sub}"
        if not os.path.exists(path):
            missing.append(path)
    html_name = screen_id.lower().replace('-','_') + ".html"
    if not os.path.exists(f"{base}/{html_name}"):
        missing.append(f"{base}/{html_name}")

if missing:
    print("MISSING FILES:")
    for m in missing:
        print(f"  {m}")
else:
    print("ALL FILES PRESENT")

html_count = sum(
    1 for s in SCREENS
    for f in os.listdir(f".claude/screens/{s}")
    if f.endswith('.html')
)
print(f"Screens: {len(SCREENS)}, HTML files: {html_count}")

total_files = sum(
    1 for s in SCREENS
    for root, dirs, files in os.walk(f".claude/screens/{s}")
    for _ in files
)
print(f"Total files: {total_files}")
