# TSX Screen System Design — Nhóm "Phân tích đa kỳ"

> **Scope:** 8 màn `TSX-001a` · `TSX-001b` · `TSX-001c` · `TSX-002a` · `TSX-002b` · `TSX-003a` · `TSX-101a` · `TSX-102a`
> **Vai trò:** SoT **cấp nhóm** cho *screen system* — IA, layout, pattern, interaction, state machine, i18n key namespace.
> **SoT domain:** `TSX_DOMAIN_RESET.md` (cùng thư mục).
> **Ngày:** 2026-10-20.

---

## §1. Screen inventory

| Mã | Tên | Route | Pattern | Parent | Chế độ | Loại |
|-----|-----|-------|---------|--------|--------|------|
| **TSX-001a** | Workspace đa kỳ | `/view/tsx/001/a` | R-fin-L-12 (dashboard + chart + table) | — | SHARED | Entry |
| **TSX-001b** | Quy đổi đa tiền tệ | `/view/tsx/001/b` | R-fin-L-12 (form + result) | TSX-001a | SHARED | Child |
| **TSX-001c** | Xuất dữ liệu | `/view/tsx/001/c` | R-fin-L-12 (form → job → status) | TSX-001a | SHARED | Child |
| **TSX-002a** | Ma trận chỉ tiêu × kỳ | `/view/tsx/002/a` | R-fin-L-12 (matrix) | TSX-001a | SHARED | Child |
| **TSX-002b** | Biến động theo kỳ | `/view/tsx/002/b` | R-fin-L-12 (variance matrix) | TSX-002a | SHARED | Child |
| **TSX-003a** | So sánh kỳ (YoY · TTM · CAGR) | `/view/tsx/003/a` | R-fin-L-12 (comparison table) | TSX-001a | SHARED | Child |
| **TSX-101a** | Metric yêu thích & dải kỳ mặc định | `/view/tsx/101/a` | R-fin-L-10 (settings) | — | SHARED | Root |
| **TSX-102a** | Period spine & horizon | `/view/tsx/102/a` | R-fin-L-10 (settings) | — | SHARED | Root |

> **Không có tab.** 3 màn `001b · 001c · 002b` là **màn con có route riêng** (giữ nguyên như thiết kế hiện hữu),
> điều hướng bằng link/nút quay lại, không phải tab trong 1 view.

---

## §2. IA — cây nhóm

```
Sidebar ▸ Phân tích đa kỳ (feature: analysis)
│
├─ TSX-001a  Workspace đa kỳ          ← entry point của nhóm
│   ├─ TSX-001b  Quy đổi đa tiền tệ
│   ├─ TSX-001c  Xuất dữ liệu
│   ├─ TSX-002a  Ma trận chỉ tiêu × kỳ
│   │   └─ TSX-002b  Biến động theo kỳ
│   └─ TSX-003a  So sánh kỳ (YoY · TTM · CAGR)
│
├─ TSX-101a  Metric yêu thích & dải kỳ mặc định
└─ TSX-102a  Period spine & horizon
```

### 2.1 Điều hướng giữa các màn

| Từ | Đến | Cơ chế |
|----|-----|--------|
| TSX-001a | 001b / 001c / 002a / 003a | Nút Z-CMD (mỗi màn 1 nút rõ nhãn) |
| TSX-002a | 002b | Nút Z-CMD |
| Mọi màn con | Màn cha | Nút "← Quay lại" trong Z-CMD |
| TSX-001a | 101a / 102a | Không điều hướng trực tiếp — 2 màn settings nằm ở sidebar (tránh lẫn 2 nhóm "cài đặt") |

### 2.2 Chia sẻ bộ lọc giữa màn

| Bộ lọc | Chủ sở hữu | Truyền qua | Ghi chú |
|---------|------------|-----------|---------|
| `tsxRange` (from · to) | TSX-001a | `?from=&to=` + `restoreOnBack` | Màn con đọc query param, không tự lưu |
| `tsxMetrics` (danh sách mã chỉ tiêu) | TSX-001a | `?metrics=` | Màn con đọc query param |
| `grain` · `compareSpan` | TSX-102a | `GET /api/v1/sys/period` | Nguồn chuẩn duy nhất — mọi màn đọc từ đây |

> Không dùng store toàn cục cho 2 bộ lọc đầu: deep-link phải tự đủ, và 3 màn con có thể mở độc lập.

---

## §3. Layout chuẩn theo pattern

### 3.1 R-fin-L-12 — Dashboard / Matrix (001a · 002a · 002b · 003a)

```
┌─ Z-CMD ────────────────────────────────────────────────────────────┐
│ H1 + subtitle              [Dải kỳ: Từ ▾ → Đến ▾]  [Hành động chính] │
├─ Z-WORK ───────────────────────────────────────────────────────────┤
│  ┌────────── KPI row (4 tile) ─────────────────────────────────┐  │
│  │  ROE     ROIC     Spread     Z-score                        │  │
│  └──────────────────────────────────────────────────────────────┘  │
│  ┌────────── Chart / Matrix ──────────┐ ┌── Bảng / Giải thích ──┐ │
│  │  (line series hoặc heatmap)        │ │ (bảng dữ liệu gốc)     │ │
│  └────────────────────────────────────┘ └───────────────────────┘ │
├─ Z-ACTION ────────────────────────────────────────────────────────┤
│ Hint + [link màn con]                                             │
└───────────────────────────────────────────────────────────────────┘
```

- 4 KPI tile: giá trị kỳ hiện tại + Δ% kỳ trước + badge `certStatus`.
- Chart: SVG polyline thuần (không dùng thư viện) — điểm `null` **vẽ gãy**, không nội suy.
- Bảng: dòng = chỉ tiêu, cột = kỳ; ô `null` hiện `—` (BR-TSX-004).

### 3.2 R-fin-L-12 (biến thể form + kết quả) — 001b · 001c

> ⚠ 001b · 001c dùng **biến thể form + kết quả** của pattern R-fin-L-12 (đã đối chiếu lại với
> SPEC đã rebuild 2026-10-20): 2 đối tượng song song trong Z-WORK, bảng tra cứu đặt dưới.

```
┌─ Z-CMD ────────────────────────────────────────────────────────────┐
│ H1 + subtitle                       [← Quay lại]                   │
├─ Z-WORK ───────────────────────────────────────────────────────────┤
│  ┌── Form ──────────────┐  ┌── Kết quả / Trạng thái job ────────┐ │
│  │ field + validation   │  │ kết quả quy đổi | job id | progress │ │
│  │ nút hành động         │  │ bảng trạng thái                    │ │
│  └───────────────────────┘  └────────────────────────────────────┘ │
├─ Z-ACTION ────────────────────────────────────────────────────────┤
│ Hint + [hành động chính]                                          │
└───────────────────────────────────────────────────────────────────┘
```

### 3.3 R-fin-L-10 — Settings (101a · 102a)

```
┌─ Z-CMD ────────────────────────────────────────────────────────────┐
│ H1 + subtitle                                                      │
├─ Z-WORK ───────────────────────────────────────────────────────────┤
│  Section 1 — chọn (checkbox / select)                              │
│  Section 2 — hiển thị read-only kèm nguồn                         │
│  Section 3 — cảnh báo gap / ownership                              │
├─ Z-ACTION ────────────────────────────────────────────────────────┤
│ [Hủy] [Lưu]                                                       │
└───────────────────────────────────────────────────────────────────┘
```

---

## §4. State machine

Chuẩn chung cho cả 8 màn:

```
INITIAL → LOADING → LOADED ⇄ DIRTY → SAVING → SAVED → LOADED
                    ↘ ERROR ←──────────────┘ (RETRY → LOADING)
```

| State | Ý nghĩa | UI |
|-------|----------|-----|
| `INITIAL` | Chưa tải | skeleton |
| `LOADING` | Đang gọi API | skeleton + `aria-busy` |
| `LOADED` | Có dữ liệu, chưa sửa | nội dung |
| `DIRTY` | Có thay đổi chưa lưu | nút [Hủy] [Lưu] bật |
| `SAVING` | Đang ghi | spinner + disable form |
| `SAVED` | Ghi xong | toast 3s → `LOADED` |
| `ERROR` | Lỗi tải hoặc lỗi ghi | alert + [Thử lại] |

**Màn read-only** (`001a` `002a` `002b` `003a`) dùng `INITIAL → LOADING → LOADED` và nhánh `ERROR`;
không có `DIRTY/SAVING/SAVED`.

**Màn có ghi** (`001c` `101a` `102a`) dùng đủ state machine.

---

## §5. Loading / Empty / Error / Disabled

| Tình huống | Điều kiện | Hiển thị |
|------------|-----------|----------|
| Loading | `state === 'LOADING'` | skeleton theo shape màn |
| Error tải | `state === 'ERROR'` + chưa có dữ liệu | panel lỗi + [Thử lại] |
| Error tải nhưng có dữ liệu cũ | `state === 'ERROR'` + đã có dữ liệu | banner lỗi nhỏ, giữ dữ liệu |
| Empty — không có kỳ | `periods.length === 0` | empty state "Chưa có kỳ dữ liệu" |
| Empty — kỳ thiếu pack | `point.missing === true` | ô `—` + tooltip "Kỳ thiếu pack DuPont" |
| Disabled metric | `metric.status !== 'active'` | không tick được + lý do hiện cạnh |
| Disabled nút Lưu | `!canSave` | nút mờ + giải thích trong hint |
| Không đổi gì | `!hasChanges` | nút Lưu mờ |

---

## §6. Bảng i18n — namespace & quy tắc đặt key

| Màn | Namespace | Ví dụ key |
|-----|-----------|-----------|
| TSX-001a | `TSX001A_*` | `TSX001A_SECTION_KPI` |
| TSX-001b | `TSX001B_*` | `TSX001B_FIELD_AMOUNT_VND` |
| TSX-001c | `TSX001C_*` | `TSX001C_JOB_STATUS` |
| TSX-002a | `TSX002A_*` | `TSX002A_LEGEND_HIGH` |
| TSX-002b | `TSX002B_*` | `TSX002B_TITLE` |
| TSX-003a | `TSX003_*` | `TSX003_COL_CAGR` |
| TSX-101a | `TSX101_*` | `TSX101_COL_STATUS` |
| TSX-102a | `TSX102_*` | `TSX102_FIELD_GRAIN` |

> 3 màn singleton (`003a` · `101a` · `102a`) **không** kèm hậu tố variant — vì không có biến thể
> cùng nhóm. 5 màn còn lại giữ hậu tố `A`/`B`/`C` theo biến thể.

### 6.1 Quy tắc bắt buộc

1. Key **phải mô tả nghĩa**, không đánh số: `TSX001A_TITLE` ✅ · `TSX001A_1` ❌
2. Key **không chứa mã màn trong nội dung hiển thị**: `TSX003_TITLE` = "So sánh kỳ (YoY · TTM · CAGR)" ✅
3. `vi` và `en` **parity 1–1** — cùng key, cùng số lượng, cùng vị trí.
4. Giá trị là **chuỗi hiển thị cho người dùng** — không dùng shorthand (`Workspace`, `Chart`, `Data`).
5. Key dùng chung giữa màn → đặt ở màn cha, màn con import (vd `TSX001A_COMMON_BACK`).
6. JSON i18n **sinh từ `export const i18n`** trong VM — không viết tay lệch với VM.

---

## §7. Pattern chi tiết từng màn

### 7.1 TSX-001a — Workspace đa kỳ

| Zone | Nội dung | Nguồn |
|------|----------|-------|
| Z-CMD | H1 "Workspace đa kỳ" · subtitle · chọn `from`/`to` (từ `availablePeriods`) · nút [Ma trận chỉ tiêu] · nút [So sánh kỳ] · nút [Xuất dữ liệu] | T3 |
| Z-WORK | 4 KPI tile: ROE · ROIC · Spread · Z-score (kỳ cuối trong dải) + chart 3 series (ROE, ROIC, WACC) + bảng "kỳ × chỉ tiêu" (DuPont 3 yếu tố, ROE, ROIC, Spread, EVA, Z) | T2 · T1 |
| Z-ACTION | Hint nguồn dữ liệu + link [Quy đổi đa tiền tệ] | T6 |

- `certStatus` "Nháp" → badge cảnh báo cạnh KPI; kỳ "Trống" bị loại khỏi chart (đường đứt).
- Thẻ Explain: click vào 1 KPI tile → mở panel thẻ Explain (T4), có badge "số liệu mô phỏng" khi `stubApp`.

### 7.2 TSX-001b — Quy đổi đa tiền tệ

| Zone | Nội dung |
|------|----------|
| Z-CMD | H1 "Quy đổi đa tiền tệ" · [← Quay lại TSX-001a] |
| Z-WORK | Form: số tiền VND (bắt buộc, > 0) · cặp tiền tệ (chỉ `VND/USD` khả dụng) · ngày áp dụng (mặc định `fxMidRate.asOf`) → Kết quả: số USD quy đổi + tỷ giá dùng + bảng "Tỷ giá tham chiếu" **1 dòng** (`USD/VND`, mid, asOf, quality) + cảnh báo gap |
| Z-ACTION | Nút [Đặt tỷ giá vào workspace] — **disabled**, kèm lý do DOMAIN_GAP-TSX-03 |

> ⚠ Không có bảng bid/ask/spread, không có nhiều cặp, không có `Math.random()`.

### 7.3 TSX-001c — Xuất dữ liệu

| Zone | Nội dung |
|------|----------|
| Z-CMD | H1 "Xuất dữ liệu" · [← Quay lại TSX-001a] |
| Z-WORK | Form: định dạng (`csv` \| `xlsx`) · chọn cột (checkbox, mặc định 3 chỉ tiêu) · dải kỳ (từ `availablePeriods`) → Job panel: `jobId` · `status` · `progress` · `createdAt` → Bảng lịch sử job (client-side, từ `localStorage`) |
| Z-ACTION | [Tạo job xuất] → poll `GET /jobs/{id}` mỗi 1.5s tới khi `DONE`/`FAILED` → [Tải xuống] (client-side, từ dữ liệu trong bộ nhớ) |

> ⚠ `downloadUrl` **không có** trong contract → DOMAIN_GAP-TSX-04; nhãn nút là "Tải xuống (bản cục bộ)".

### 7.4 TSX-002a — Ma trận chỉ tiêu × kỳ

| Zone | Nội dung |
|------|----------|
| Z-CMD | H1 "Ma trận chỉ tiêu × kỳ" · chọn dải kỳ · [← Quay lại TSX-001a] |
| Z-WORK | Heatmap: dòng = chỉ tiêu (từ T1, chỉ `active`), cột = kỳ (từ T2) · ô = giá trị, tô đậm theo ngưỡng tương đối trong cột · bảng chú giải (thang màu) · chú thích kỳ thiếu dữ liệu |
| Z-ACTION | [Xem biến động theo kỳ → TSX-002b] |

### 7.5 TSX-002b — Biến động theo kỳ

| Zone | Nội dung |
|------|----------|
| Z-CMD | H1 "Biến động theo kỳ" · [← Quay lại TSX-002a] |
| Z-WORK | Bảng Δ% (dòng = chỉ tiêu, cột = kỳ) theo BR-TSX-006 · thẻ "Biến động nổi bật" (3 cặp lớn nhất, chỉ tính khi mẫu số ≠ 0) |
| Z-ACTION | Ghi chú phương pháp |

### 7.6 TSX-003a — So sánh kỳ (YoY · TTM · CAGR)

| Zone | Nội dung |
|------|----------|
| Z-CMD | H1 "So sánh kỳ (YoY · TTM · CAGR)" · chọn kỳ cơ sở + kỳ so sánh · [← Quay lại TSX-001a] |
| Z-WORK | Bảng: dòng = chỉ tiêu; cột = kỳ cơ sở · kỳ so sánh · Δ% YoY · TTM · CAGR (3 năm) · trạng thái tính được/không ("—" + lý do) |
| Z-ACTION | Chú thích điều kiện tính TTM (BR-TSX-009) và CAGR (BR-TSX-008) |

### 7.7 TSX-101a — Metric yêu thích & dải kỳ mặc định

| Zone | Nội dung |
|------|----------|
| Z-CMD | H1 "Metric yêu thích & dải kỳ mặc định" |
| Z-WORK | Section 1: bảng catalog chỉ tiêu (mã `#n` · tên · nhóm · phase · trạng thái badge; chỉ `active` mới tick được, **tối đa 8** — BR-TSX-012/032) + đếm `{count}/{max}` · Section 2: dải kỳ mặc định (`from`/`to` từ `availablePeriods`) · Section 3: "Nơi lưu" — nhãn "Lưu trên máy này (không có máy chủ lưu view)" + khoá `finora.tsx.views` (BR-TSX-033) |
| Z-ACTION | [Đặt lại] [Hủy] [Lưu] + toast 3s |

> Metric không `active` hiện ở Section 1 nhưng **không tick được**, kèm lý do (BR-TSX-001/002).
> ⚠ Không có endpoint saved view (GAP-01) → lưu client-side, UI **phải** nói rõ (BR-TSX-033).

### 7.8 TSX-102a — Period spine & horizon

| Zone | Nội dung |
|------|----------|
| Z-CMD | H1 "Period spine & horizon" |
| Z-WORK | Section 1: `grain` (select M/Q/Y) + `compareSpan` (select qoq/yoy/none) — **2 trường được ghi** · Section 2: read-only `periodId`/`periodLabel` **của SYS-105** (không sửa được) + note "chỉ ghi 2 trường" · Section 3: bảng "Các kỳ hiện có" từ `insight/periods` (kỳ · readiness · certStatus — BR-TSX-037) + cảnh báo sai lệch 2 danh sách kỳ (GAP-09) · Section 4: cảnh báo DOMAIN_GAP-TSX-02 (resource dùng chung) |
| Z-ACTION | [Hủy] [Lưu] |

> ⚠ Nút **Lưu** chỉ ghi `grain` + `compareSpan` (BR-TSX-010) — không ghi `periodId`/`periodLabel`.
> ⚠ `availablePeriods` của spine (4 kỳ) ≠ `insight/periods` (8 kỳ) → màn **phải** hiện cảnh báo (BR-TSX-038).

---

## §8. Accessibility

| Hạng mục | Yêu cầu |
|----------|----------|
| Tiêu đề | `<h1>` duy nhất mỗi màn; section dùng `<h2>` + `aria-labelledby` |
| Bảng | `<th scope="col">` / `<th scope="row">`; `<caption class="sr-only">` |
| Trạng thái | `role="status"` cho loading/saved · `role="alert"` cho error · `aria-live="polite"` cho giá trị đổi |
| Chart SVG | `role="img"` + `<title>` mô tả + bảng dữ liệu thay thế (bảng luôn hiện) |
| Form | `<label for>` gắp đúng id; lỗi gắn `aria-describedby` + `aria-invalid` |
| Nút icon | luôn có text hoặc `aria-label`; nút chỉ có icon → `aria-label` bắt buộc |
| Focus | `:focus-visible` có outline rõ; skeleton không bắt focus |
| Màu | không chỉ dựa vào màu — badge luôn có chữ |

---

## §9. Responsive

| Breakpoint | Hành vi |
|------------|---------|
| ≥ 1200px | 2 cột Z-WORK (chart/table cạnh nhau) |
| 768–1199px | 1 cột, KPI 2×2 |
| < 768px | 1 cột, KPI 1 cột, bảng cuộn ngang trong `.table-scroll` |

---

## §10. Kiểm thử bắt buộc (mỗi màn ≥ 1 file test)

| Màn | Nhóm test tối thiểu |
|-----|--------------------|
| 001a | load thành công · lọc dải kỳ · KPI null → "—" · chart vẽ đúng số điểm · card Explain mở/đóng |
| 001b | validate số tiền · quy đổi đúng công thức · cặp không hỗ trợ bị chặn · bảng chỉ 1 dòng |
| 001c | validate form · enqueue đúng payload · polling dừng khi DONE · FAILED hiện lỗi |
| 002a | ma trận đúng số dòng/cột · ô null hiện "—" · chỉ metric active |
| 002b | Δ% đúng · mẫu số 0 → "—" · top-3 biến động |
| 003a | YoY đúng · TTM cần 4 quý · CAGR đúng |
| 101a | giới hạn 8 metric · lưu/đọc localStorage · reset |
| 102a | validate grain/compareSpan · PUT chỉ ghi 2 field · cảnh báo ownership |

---

## §11. Đăng ký route & navigation

| Hạng mục | Giá trị |
|----------|---------|
| Feature id | `analysis` (đổi từ `transactions` — xem `TSX_DOMAIN_RESET.md` §7) |
| Route map | `TSX001A` → `/view/tsx/001/a` · `TSX001B` → `/view/tsx/001/b` · `TSX001C` → `/view/tsx/001/c` · `TSX002A` → `/view/tsx/002/a` · `TSX002B` → `/view/tsx/002/b` · `TSX003A` → `/view/tsx/003/a` · `TSX101A` → `/view/tsx/101/a` · `TSX102A` → `/view/tsx/102/a` |
| Main entry | `TSX001A` · `TSX101A` · `TSX102A` (`isMainEntry: true` — mở trực tiếp từ sidebar, không có `parentScreen`) |
| Nav key (entry) | `NAV_TSX_WORKSPACE` → "Workspace đa kỳ" |
| Nav key | `NAV_TSX_FAVORITES` → "Metric yêu thích" |
| Nav key | `NAV_TSX_PERIODS` → "Period spine" |
| Nav key bị xoá | `NAV_TSX_FX` · `NAV_TSX_MATCH` · `NAV_TSX_RECON` · `NAV_TSX_RULES` · `NAV_TSX_AUDIT` (không màn nào dùng) |
| Page title map | `TSX001A` → "Workspace đa kỳ" · `TSX001B` → "Quy đổi đa tiền tệ" · `TSX001C` → "Xuất dữ liệu" · `TSX002A` → "Ma trận chỉ tiêu × kỳ" · `TSX002B` → "Biến động theo kỳ" · `TSX003A` → "So sánh kỳ" · `TSX101A` → "Metric yêu thích" · `TSX102A` → "Period spine" |

---

## §12. Invariant của screen system

1. Mỗi màn có **đúng 1** `<h1>` và **1** state machine.
2. Không có nút chỉ đổi trạng thái UI — mọi nút gắn 1 hành động thật.
3. Mọi số liệu đều từ `tsxApi`; không có hằng số nghiệp vụ hardcode trong view/VM.
4. Ô dữ liệu thiếu → `—` + tooltip; **không** phải `0`.
5. i18n `vi`/`en` parity 1–1, sinh từ VM.
6. Mọi màn đều có đường quay lại màn cha (trừ màn root).
