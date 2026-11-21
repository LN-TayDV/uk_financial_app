# §4.3 Wireframe — Template chuẩn

## Cấu trúc template

```
### 4.3 Wireframe

```
┌─ Z-CMD ───────────────────────────────────────────────────────┐
│ [NAV] [Btn] [Btn] ...                                         │
│ Period: [date ▼]  [mode ▼]  [Stale ▲]                        │
├────────────────────────────────────────────────────────────────┤
│ KPI: [Label: val] [Label: val] [Label: val] [Label: val]     │
│ Chips: [All] [A] [B] [C] ...                                 │
├────────────────────────────────────────────────────────────────┤
│ Tab: [A] [B] [C] [D]                                          │
│ ┌─ Zone / Section ───────────────────────────────────────────┐  │
│ │ ┌─ TABLE ─────────────────────────────────────────────┐  │  │
│ │ │ Col1    │ Col2    │ Col3    │ Col4    │ Col5    │  │  │
│ │ │─────────┼─────────┼─────────┼─────────┼─────────│  │  │
│ │ │ val     │ val     │ val     │ val     │ val     │  │  │
│ │ │ val 🔴  │ val     │ val     │ val     │ ✅/⏳   │  │  │
│ │ │ val     │ val     │ val     │ val     │ val     │  │  │
│ │ └──────────────────────────────────────────────────────┘  │  │
│ │                                                               │  │
│ │ ┌─ CHART ─────────────────────────────────────────────┐  │  │
│ │ │ ████████████████  (bar/line/area)                    │  │  │
│ │ │            ██████████                                  │  │  │
│ │ └──────────────────────────────────────────────────────┘  │  │
│ └────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 = over-limit / breach / negative delta / error
- ✅ = CERT OK / positive / success
- ⏳ = pending / in-progress / draft
- 🟡/⚠ = warning / stale / approaching threshold
- *italic/gray* = disabled / readonly / N/A
```

## Checklist cho §4.3 đạt chuẩn

1. **Box-drawing ASCII** (┌─┬─┐│└┘├┤) cho tất cả zones
2. **Sample rows** — ≥2 dòng data mẫu cho mỗi table
3. **Column headers** — đầy đủ tên cột
4. **Annotation emoji** — 🔴 ✅ ⏳ 🟡 ⚠ cho trạng thái/rendering
5. **KPI values** — giá trị mẫu (không phải "X", "Y", "100")
6. **Chip/tab labels** — tên thực
7. **Period/date inputs** — ngày thực (30/06/2026)
8. **Button labels** — tên nút thực (Xuất Excel, Lọc, Tạo)

## Screens cần rework (44 screens)

### Tier A — Rewire hoàn toàn (không có ASCII, chỉ text)
- CAS-002: prose → ASCII

### Tier B — Thêm sample rows + annotations
- CFN-001, CFN-003, CFN-004, CFN-102
- TSX-002, TSX-003, TSX-101, TSX-102
- DAT-002, DAT-004, DAT-005, DAT-006, DAT-101, DAT-102, DAT-103
- FRM-001, FRM-002, FRM-101, FRM-102
- SYS-102
- UID-001, UID-002
- TAX-001, TAX-002
- ORD-001, ORD-002
- SEC-001, SEC-002, SEC-003
- PFL-001, PFL-002
- APA-101
- CAS-003, CAS-101, CAS-102
- ACC-001, ACC-002, ACC-003, ACC-005, ACC-102
- ANL-001
- GOV-001

### Tier C — Thêm annotations (đã có rows đủ)
- (none — tất cả 44 cần tier B hoặc A)
```
