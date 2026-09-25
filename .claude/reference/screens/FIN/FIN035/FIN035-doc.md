# FIN035 — UX/UI Spec (Screen)

> SPA hash: `SET-DATA-01` · Role: `setting` · Spec pack độc lập (R26)  
> Depth-5 notes: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN035 · W5:baseline-consistent

# Screen Overview

- **Mục tiêu màn hình:** Kết nối nguồn / lịch nộp nào đang nuôi lớp dữ liệu? — surface UX để đọc / thao tác theo role `setting`.
- **Người dùng sử dụng khi nào:** Khi điều hướng menu trái tới `SET-DATA-01` hoặc deep-link `#SET-DATA-01`.
- **Vai trò trong hệ thống:** setting surface trong taxonomy SPA (Role Map). Không thay modal; modal là surface riêng.

---

# Layout

## Shell (app)

- Left Sidebar navigation (spa chrome)
- Top demo banner (illustration warning)
- Main content panel (white board)

## Screen regions

1. **Header (dd-header)** — câu hỏi / kicker / meta kỳ·phạm vi·nguồn
2. **Toolbar / Top actions** — Kết quả · Sim · Số kiểm chứng · Hướng dẫn (runtime)
3. **Timebar (nếu có)** — hàng 2 dưới flow (R18)
4. **Content Area** — Position / Focus / trend keep / forms theo role
5. **Parked evidence** — ẩn L1; chỉ vào modal Số kiểm chứng (không nằm trong layout L1 active)
6. **Footer** — không footer screen riêng; modal có foot riêng

---

# UI Components

### Tab (top actions)
- Vị trí: dưới header / thanh top-actions runtime
- Kích thước: hàng ngang full width content
- Chức năng: mở Kết quả / Sim / Số kiểm chứng / Hướng dẫn
- States: Normal · Selected (active tab) · Disabled (không có pack)

### Grid / Table #1 (data)
- Vị trí: Content Area / Position hoặc evidence
- Kích thước: 100% cột content; rows theo R23
- Columns: Nguồn · Kênh · Trạng thái · Đồng bộ gần nhất · Lịch tiếp theo · 
- States: Normal · Empty · Loading · Focus-row · Readonly

### Button
- Vị trí: top-actions · focus · timebar · modal foot
- Kích thước: theo design token btn
- States: Normal · Hover · Primary · Disabled · Loading
- Inventory: ← Tình hình DN · Input Hub · Đồng bộ ngay · Đồng bộ ngay · Gia hạn token · Thêm nguồn · Kiểm tra kết nối API · Lưu · Hủy

### Dialog / Modal host
- Vị trí: overlay SPA (không phải document này — xem MxxA–D)
- States: Closed · Open · Size-locked (R19) · Nested


### Text / Note blocks

- Vị trí: dưới Position / Focus
- States: Visible · Hidden (park) · Readonly
- Labels sample: Kênh nạp · Lịch nhắc nạp · Người nhận cảnh báo · Hệ thống nguồn

### Inputs (4)

- `select` — select/select · default `—` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error
- `select` — select/select · default `—` · states Normal/Disabled/Error

---

# UX Rules

| Rule | Behavior |
|------|----------|
| Tab Switching | Top action / modal tabs đổi pack; L1 không reload hash |
| Loading | Áp dụng timebar → status live; bảng/chart refresh |
| Empty State | Bảng không dòng → toolbar-note; chart empty host |
| Scroll | L1 main scroll; modal scroll trong `.fd-mflow__live` |
| Responsive | table‖chart 50/50 ≥640px; stack khi hẹp (R4) |
| Focus | Focus row Position (`dd-row--focus`) |
| Keyboard | Tab order header→actions→timebar→table; Esc đóng modal |
| Accessibility | aria-label tables/timebar; status `aria-live` |
| Animation | Tab active underline/background; modal open lock size |
| Confirmation | Không confirm đóng L1; modal Đóng = discard sim draft (modal state) |
| Error Display | Time range invalid → status error text |
| Permission | Demo: all visible; production: role gate trên action |
| R20 Panel | Border chỉ khi chia nhiều vùng dữ liệu |
| R21 Vtable | ≥2 khối số → nav‖content |
| R25 Tab flush | Nav sát panel border trong modal vtable |

---

# Navigation

| From | To | How |
|------|----|-----|
| Sidebar | This screen | Click nav item → `#SET-DATA-01` |
| This screen | Other MAIN/SET | Sidebar only (R5 — không hash-jump L1 btn) |
| This screen | Modal FIN035A | Action Kết quả |
| This screen | Modal FIN035B | Action Thử giả định (nếu có) |
| This screen | Modal FIN035C | Action Số kiểm chứng |
| This screen | Modal FIN035D | Action Hướng dẫn |
| Modal | This screen | Đóng — quay L1; **không** kế thừa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vào `SET-DATA-01` từ sidebar  
2. Đọc Header (câu hỏi)  
3. (Nếu có) chỉnh Timebar → Áp dụng  
4. Đọc Position / primary content  
5. Chọn action top: Kết quả / Sim / Số kiểm chứng / Hướng dẫn  
6. Làm việc trong **modal độc lập** → Đóng về L1  
7. (Optional) đổi màn bằng sidebar  

---

# Design Principles

- R3 Composition: Main · Tab · Modal · Table · Chart · Button  
- R5 Không hash-jump L1  
- R16 L1 tiếng người dùng  
- R17 Main xương · dư → modal  
- R18–R25 layout/control/gap/vtable  
- R26 Spec pack độc lập (file này)

## Global pattern · Local VN

- **Global pattern:** MDM source registry + Great Expectations ingest schedule — ERP/API/file feeds with GE checkpoint before hub readiness.
- **Local VN:** N1–N6 strip · class B ERP/API · GE schedule · Override E lịch/QTV · N6 nuôi Hub tín hiệu · Lưu nháp ≠ CERT.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| sourceId | B | MDM registry | register/sync | feed key |
| channel | B | ERP/API/upload | baseline connection | upload/api/email |
| geSchedule | B | GE ingest suite | cron checkpoint | schedule |
| lastSync / nextSchedule | B | feed telemetry | asOf sync | datetime |
| alertRecipient | E | QTV override | Δ vs baseline | email |
| geCheckpoint | B | GE validation | pre-ingest | passed/watch |

**API:** `GET /api/v1/data/sources` · fixture `mock/api/data-sources-connections.json` · registry `mock/api/API_REGISTRY.md`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision (`links.feedsDecision`).

## DATA_FLOW

MDM registry (class B) → GE ingest schedule + feed telemetry (`lastSync`, `nextSchedule`) → aggregate bảng nguồn N1 → QTV override lịch/người nhận (class E, Δ only) → PublishedDraft → nuôi **Hub tín hiệu** (MAIN-DATA-01). Baseline schedule readonly; override không thay sourceId/channel B.

## FEATURE_DETAIL

- source_fixture: mock/api/data-sources-connections.json

### F1 — Bảng nguồn → form override
- **representation:** aggregate table `#setdata01-rows` (N1 trước form)
- **live_effect:** `row→form` — click dòng nạp kênh/lịch/recipient; `dd-row--focus` trên dòng chọn
- **interaction_loop:**
  1. User mở SET-DATA-01
  2. Click dòng MISA / Excel / Fast → form điền từ `data-*`
  3. Sửa lịch hiệu lực (E) — baseline GE vẫn readonly
  4. Lưu nháp hoặc Hủy

### F2 — Đồng bộ ngay / Gia hạn token
- **representation:** cột lastSync + N1 asOf `#setdata01-asof`
- **live_effect:** `sync→asOf` — «Đồng bộ ngay» cập nhật cell sync + bump asOf pipeline; Fast row giữ warn đến «Gia hạn»
- **interaction_loop:**
  1. Chọn dòng nguồn
  2. Click «Đồng bộ ngay» → lastSync = now + toast
  3. N1 asOf text đổi theo ngày sync
  4. Fast: «Gia hạn token» → chuyển sang sync OK (mock)

### F3 — Lưu nháp lịch override
- **representation:** cột Override + badge `E · Δ` trên dòng
- **live_effect:** `save→Δ` — nếu lịch E ≠ baseline → badge trên row; flash PublishedDraft ≠ CERT
- **interaction_loop:**
  1. Chọn dòng · đổi lịch override
  2. Preview Δ trên cột Override (live on change)
  3. Lưu nháp → PublishedDraft mock PUT
  4. Hub tín hiệu đọc draft — không TruthStore CERT

### F-feed — Decision feed preview + Pack readiness
- **representation:** card `#setdata01-feed-preview` + aggregate table `#setdata01-pack-readiness` (Dupont/Z/CF/APAR × ok/stale)
- **interaction_loop:** (1) chọn nguồn → (2) Đồng bộ ngay / Gia hạn → (3) pack cell flip ok · feed đếm OK/warn + lastSync → (4) Lưu nháp
- **live_effect:** `#setdata01-feed-preview` — Hub tín hiệu N OK · M warn · lastSync · GE checkpoint · pack rows stale→ok on sync

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: NURTURE-LIVE — F-feed + Pack readiness · sync→pack ok · #setdata01-feed-preview
- 2026-07-26: NURTURE-LIVE — row→form · sync→asOf · save→Δ · ids setdata01-*
- 2026-07-26: NUÔI N1–N6 — MDM B · GE ingest · mock API · Lưu nháp ≠ CERT
- 2026-07-26: SECONDARY LAYOUT — Setting H1→ctx→form Cell→CTA Lưu/Áp dụng; densify token.
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

