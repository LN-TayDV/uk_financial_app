# T05: APPLY LAYOUT CHUẨN — 80 VIEWS (RỦI RO TRUNG BÌNH-THẤP)

**Độ khó:** ⭐⭐⭐ Trung bình
**Thời gian:** 90-120 phút
**Mục tiêu:** Tất cả 80 views có layout: Action Toolbar → Filter Toolbar → Data Table.

---

## PHẠM VI: 80 views

Tất cả views có table/list data. Views dạng detail/form (không table) bỏ qua.

## LAYOUT CHUẨN (Master §18-19)

```
┌─────────────────────────────────────────┐
│ Action Toolbar                          │  ← New, Export, Bulk
├─────────────────────────────────────────┤
│ Filter Toolbar                          │  ← Search, Dropdowns
├─────────────────────────────────────────┤
│ Data Table                              │  ← Sticky header, click row
│   - Click row → detail panel            │
│   - KHÔNG button Xem/Sửa/Xóa per row    │
└─────────────────────────────────────────┘
```

## BƯỚC 1: Tìm reference template

Đã có sẵn pattern chuẩn ở:
- `src/views/dat/200/a/index.vue` + `dat200.style.css` (43 metrics)
- `src/views/dat/201/a/index.vue` + `dat201.style.css` (250 obs)
- `src/views/dat/202/a/index.vue` + `dat202.style.css` (25 formulas)

## BƯỚC 2: Phân loại 80 views

| Loại | Count | Hành động |
|------|-------|-----------|
| **List/Table view** (có table) | ~50 | Apply layout đầy đủ |
| **Detail view** (1 record) | ~15 | Giữ nguyên, chỉnh CSS |
| **Form view** (input) | ~10 | Giữ nguyên |
| **Dashboard** (KPI cards) | ~5 | Cấu trúc lại grid |

## BƯỚC 3: Với mỗi List/Table view

1. **Tạo/sửa CSS file**:
   - `.screen__toolbar` (action)
   - `.screen__filters` (filter)
   - `.screen__table` (table)
   - `.screen__detail` (detail panel)
   - Badge classes (verified/pending/failed)

2. **Sửa `index.vue`**:
   - Thêm Action Toolbar với buttons (New, Export, Bulk)
   - Thêm Filter Toolbar với search + dropdowns
   - Bỏ button Xem/Sửa/Xóa trên row
   - Thêm click handler → open detail
   - Thêm detail panel bên cạnh

3. **KHÔNG sửa VM logic**, chỉ thêm binding

## BƯỚC 4: Pattern cho 16 folders

Mỗi folder 3-5 views. Thứ tự ưu tiên (dựa trên độ quan trọng):

1. **PFL** (portfolio) — user-facing đầu tiên
2. **ORD** (orders) — workflow quan trọng
3. **SEC** (securities) — investment core
4. **APA** (approval) — workflow
5. **ACC** (accounts) — cash flow
6. **CAS** (cash) — management
7. **CFN** (corp fin) — analysis
8. **TSX** (transactions) — analysis
9. **TAX** (tax) — compliance
10. **ANL** (analytics) — charts
11. **DAT** (data) — data mgmt
12. **FRM** (forms) — formula library
13. **GOV** (governance) — workflow
14. **SET** (settings) — config
15. **SYS** (system) — admin
16. **HOM** (home) — dashboard
17. **UID** (ui dev) — tools

## BƯỚC 5: Verify mỗi 10 file

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
```

## BƯỚC 6: Final

```bash
npx vitest run  # ≥ 46 passed
npx vite build  # PASS
```

## GIỚI HẠN

- Apply cho **50 list/table views** (ưu tiên trước)
- 30 views còn lại (detail/form) → giữ nguyên, chỉnh CSS nhẹ
- Mỗi view: tối đa 100 dòng sửa

## GHI KẾT QUẢ

`logs\T05.txt`:
```
List views scanned: 50
List views modified: <N>
Detail/Form views: 30 (skipped, CSS only)
CSS files created: <N>
vue-tsc: 0 errors
vitest: ≥ 46 passed
vite build: PASS
```

**Nếu quá 120 phút → DỪNG, ghi "partial: X/50 done", tiếp T06 sau.**
