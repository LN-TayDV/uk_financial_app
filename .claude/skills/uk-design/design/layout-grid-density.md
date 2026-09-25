# Layout · grid · density · width

> Canonical rule: [`../RULES.md`](../RULES.md) §2 (GRID / DENS / FIN) + `LAW.md` MUST.

---

## 1. Layout decision (trước cả grid)

### PURPOSE-001 (P0)
**MUST** nêu mục đích bằng 1 câu ("Để …") **trước khi** layout.
Mục đích = đúng một việc chính (`SIMP-001`).
**MUST NOT** bắt đầu từ template card / dashboard / cột.

### LAYOUT-DECISION-003 (P0)
Vùng thị giác chính **phải khớp** quyết định / task chính:

| Việc chính | Vùng chính |
|------------|-----------|
| Tìm / kiểm chứng / so sánh dòng | **Table-first** |
| Quyết định vị thế | KPI + trend + drill |
| Thao tác vận hành | Criteria + table + `#actions` |

**MUST NOT** mặc định KPI strip là L1. **MUST NOT** thêm KPI/chart "vì có dữ liệu".

> Lý do: ép dashboard-first đã phá màn vận hành. UK = task-first.

### LAYOUT-DECISION-TREE (P1)

```text
Decision?   → S1
Explore?    → S2 / S4
Operate?    → S3 / S9
Enter?      → S5
Compare?    → S7
Simulate?   → S8
else        → investigate
```

Sau đó mới áp `SIMP-002` (smallest viable set) **rồi** mới chọn pattern.

### LAYOUT-SPLIT-001 (P0)
Khi `SIMP-008` kích hoạt → **ưu tiên** split / drill / workflow hơn nén vào mega-màn.
Mặc định: vài màn đơn giản > một màn quá tải, trừ khi có bằng chứng cần truy cập đồng thời.

### LAYOUT-DISCLOSE-001 (P1)
Giữ task + context + action ở trong scan được.
**MAY** đưa L4–L5 xuống dưới fold / tab / drill.
**MUST NOT** ép mọi thứ lên fold. **MUST NOT** hiểu "đơn giản" = "mọi thứ trên fold".

---

## 2. Grid

| ID | Rule | Cấp |
|----|------|-----|
| GRID-001 | Grid theo hierarchy → grouping → relationship. **KHÔNG** "12 cột rồi điền" | M |
| GRID-002 | `12` · `8/4` · `7/5` · `6/6` · `4/4/4` chỉ khi mã hoá quan hệ thông tin | R |
| GRID-003 | **Cấm** cột bằng rộng cho nội dung khác mức quan trọng | M |
| GRID-004 | Ưu tiên `app-*-layout` / layout đã đăng ký hơn tự dựng grid trong `view/` | R |
| GRID-005 | **Cấm** kéo giãn khối chỉ để ăn hết flex/grid còn lại | M |
| GRID-006 | mép chung cho title · filter · primary · secondary | R |

**Nguồn bị loại (không dùng làm luật):** tỉ lệ phần trăm tuỳ ý `20/80`, `30/70` không giải thích quan hệ · `1fr 1fr 1fr` "cho cân" · dashboard template mặc định cho mọi Main.

---

## 3. Density

| Code | Dùng cho | Cảm giác |
|------|----------|----------|
| **D1** Executive | ít metric, viz lớn | thoáng |
| **D2** Analytical | trend, driver, filter | vừa |
| **D3** Operational | trạng thái, hành động, workflow | control gọn |
| **D4** Data-intensive | bảng, filter, bulk | hàng gọn |

- **DENS-001 (M):** mỗi màn đúng **một** density class. Thiếu phân loại trong design note → `LINT-D1`.
- **DENS-002 (M):** **Cấm** spacing D1 lên blotter D4, hoặc D4 lên Pulse.
- **DENS-003 (R):** D3/D4 → chrome budget `14` + token `11` · Pulse HOME → default density (ADR-FE-06).
- **DENS-004 (R):** nhiều metric ≠ tốt hơn — cân giá trị thông tin / chi phí nhận thức.
- **DENS-005 (M):** **Cấm** "D2 Analytical" làm giấy phép KPI×6 + chart×5. Mọi khối vẫn qua `SIMP-003`.

Chrome budget (`R-chrome-*`):
- ≤3 KPI pack trên một fold
- **Cấm** 2 metric strip
- Pulse dùng default density
- Grid không tràn khung cha

---

## 4. Width — luật duy nhất

> **Nguồn: `LAW.md`.** Chi tiết conflict tại [`../RULES.md`](../RULES.md) §7 **C-01**.

| Loại màn | Page max-width |
|----------|----------------|
| Analysis desk (`apar/*`, `cfo` Main, `cf/001–003`) | **`1400`** |
| SET master-detail form | **`1400`** |
| Grid-list rộng / fleet blotter | `2400` — **chỉ loại này** |
| Form-only SYS | theo `R-fill-01` (560–960) |

**Cấm:** `max-width < 1800` trên màn grid rộng; `max-width: 2400` áp lên analysis desk; `width: 100%` không lý do; form `width: max-content` gây overflow.

**Bên trong page** (kể cả màn 2400): mọi width cột / form / bảng vẫn phải **có chủ đích** (`SPACE-008`).

---

## 5. Dữ liệu tài chính trong layout

| ID | Rule |
|----|------|
| FIN-001 (M) | Số / % / lãi suất dùng `fmt*` + grid formatter. **Cấm** `toFixed` thô trong template |
| FIN-002 (M) | Kỳ + tiền tệ/đơn vị hiển thị ở L0 khi có số |
| FIN-003 (M) | Biến động phải có thực tế · tham chiếu · chênh lệch · hướng · kỳ — không để `+10M` trần trụi |
| FIN-004 (R) | Số tối ưu cho scan dọc — căn thẳng theo nhóm ngữ nghĩa |
| FIN-005 (R) | Màu chỉ mang nghĩa (pos/neg/warn/critical/selected), không 12 màu trang trí |

Căn chỉnh: **text trái · số/phải**. Số cùng nhóm phải thẳng hàng để so sánh theo cột.

---

## 6. Checklist trước khi PASS layout

- [ ] Có 1 câu mục đích
- [ ] Primary region khớp task
- [ ] Grid ratio có giải thích quan hệ (không "cho cân")
- [ ] Không còn leftover stretch
- [ ] Không còn panel/bảng rỗng khổng lồ
- [ ] Không KPI wall / chart-to-fill
- [ ] Page width đúng loại màn
- [ ] Context zone gom
- [ ] Filter trước result
- [ ] Số: format + kỳ + đơn vị + căn phải
