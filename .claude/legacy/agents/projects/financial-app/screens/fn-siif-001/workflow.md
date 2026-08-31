# fn-siif-001 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-SIIF-00/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-SIIF-00/SPEC.md) +
> [`index.html`](../../../../../skills/fn-screen/spa/MAIN-SIIF-00/index.html)

| Tài liệu | Vai trò |
|----------|---------|
| **File này** | Tổng quan, API (dự kiến — chưa tồn tại), Domain↔Entity |
| **workflow-coder-map.md** | Coder: lưu đồ, I/O, ý nghĩa code |
| **business-analysis.md** | Rủi ro, case tiềm ẩn |

---

# Phần 1 — Tổng quan màn hình

## 1.1 Bối cảnh module SIIF (khác các module trước)

SIIF là module **P-Explore** (thăm dò), tách biệt hoàn toàn khỏi CFO Decision Analytics MVP. Chỉ
**1/7 màn** có mock (`MAIN-SIIF-00`); 6 màn còn lại chưa có SPEC.md. Registry.md xếp SIIF vào mục
"Nền tri thức module tương lai" (`planned`, chưa qua Discovery/Phase 0 riêng theo nghĩa module) —
task này bootstrap riêng 1 màn Hub vào registry với screen key `fn-siif-001`.

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-siif-001` |
| Tên | Hub Rủi ro Đầu tư Quốc gia |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/siif/001/a/` |
| ScreenModel (VM) | `siif001.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Điểm vào sau khi chọn 1 hồ sơ phân tích (Quốc gia × Loại hình dự án × Khung
thời gian đầu tư) — hiển thị biến nút cổ chai (8 quý), 5 lớp rủi ro không cộng dồn đều nhau, chuỗi
nhân quả đang active (nhãn giả thuyết bắt buộc), và 5 lối vào quyết định + 1 nút cấu hình danh mục
nước (SPEC.md, tất cả 6 đích đều `no-op` vì chưa bootstrap).

## 1.3 Bố cục UI

```
┌─ Header: Logo + Tên DN + badge "Prototype thăm dò — chưa MVP" ────────────────────────────────────┐
├─ Chọn hồ sơ: [Quốc gia ▾] × [Loại hình dự án ▾] × [Khung thời gian ▾] ─────────────────────────────┤
├─ Biến nút cổ chai — Dự trữ NH/tháng NK, chart 8 quý ───────────────────────────────────────────────┤
├─ 5 lớp rủi ro (card riêng, ghi combineType, không cộng tổng) ──────────────────────────────────────┤
│  [1 Thể chế·nhân] [2 Chính trị·cộng] [3 Macro-EWS·cộng] [4 Địa kinh tế·nhân, KHÔNG %] [5 Khí hậu·cộng]│
├─ Chuỗi nhân quả đang active (nhãn 🔶/🔷 bắt buộc) ──────────────────────────────────────────────────┤
├─ 5 lối vào quyết định (card, no-op) + nút cấu hình danh mục nước (no-op) ──────────────────────────┘
```

→ ScreenModel state (`siif001.a.vm.ts`, chưa tạo — task này bootstrap Phase 0+BA): `hoSoQuocGia`,
`hoSoLoaiDuAn`, `hoSoKhungThoiGian`, `bottleneckSeries` (computed), `layers[1..5]` (computed),
`activeChains` (computed), `bitNote` (computed), `decisionCards[]`, `goTo(screenId)`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0/1 — chưa Coder)

```
[Load màn] → mock hard-code trong siif001.a.vm.ts, port nguyên văn từ index.html (KHÔNG gọi API)
[Đổi 1/3 dropdown hồ sơ] → computed re-derive toàn bộ card/chart/chain tại chỗ (rule 5 — bắt buộc)
[Bấm 5 card quyết định / nút cấu hình] → goTo(screenId) → no-op (6 màn đích chưa bootstrap)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2)

**N/A — SIIF không có API riêng ở Phase 0/2.** Toàn bộ số liệu là port tĩnh từ mock HTML. Khi SIIF
có BE thật (5 lớp rủi ro nối nguồn dữ liệu thật — WGI/MIGA/ACLED/ICSID/EWS…), thiết kế đó ngoài phạm
vi Phase 0/2 này, chờ user duyệt riêng — domain reference `siif-country-risk/README.md` ghi "Việc còn
mở #5" là điểm bắt đầu cho thiết kế BE tương lai.

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/port dữ liệu phía FE nguyên văn từ `index.html` (pattern
`gov001.a.vm.ts`/`home001.a.vm.ts` cho hub dashboard). API thật sẽ nối sau khi user duyệt thiết kế BE
riêng cho SIIF (`new-logic`, ngoài phạm vi Phase 0/2 này).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method | API |
|----------|---------------------|-----|
| Load màn | field init (constructor) | Mock data port trong VM, không gọi API |
| Đổi dropdown hồ sơ | computed re-derive | Không gọi API — client-side thuần |
| Bấm card quyết định / nút cấu hình | `goTo(screenId)` | No-op — 6 màn đích chưa bootstrap |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/siif/001/a/index.vue`, `view/siif/001/a/siif001.a.vm.ts`, `view/siif/001/a/siif001.a.style.css` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
cd uk.vue/src/main/webapp
npx vue-tsc --noEmit -p build/typescript/ts-config-modules/fn.json
UK_SCREEN_MODULES="siif/001" FORCE_SCREEN_BUILD=1 node build/cli/build-layers.cjs
```

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` với mock data port nguyên văn từ `index.html` —
  không tạo API/entity mới.
- Tái dùng component `app-dashboard-layout`/`nts-combo-box`/`nts-chart`/`app-metric-strip-layout`
  theo catalog vue-ui-components — không tạo component mới.
- Không đăng ký `ProgramsManager` (bước tiếp theo xử lý riêng theo yêu cầu user).
- Implement đủ 5 quy tắc SPEC §8 — đây là tiêu chí PASS quan trọng nhất, không phải chi tiết phụ.
- Không tạo `MAIN-SIIF-01…05`/`SET-SIIF-01` — chỉ mock router no-op.

---

# Phần 2 — Chi tiết từng API (dự kiến)

**N/A** — không có API cho SIIF ở Phase 0/2 (xem §1.5).

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0/2)

## 3.1 Chạy regression

```bash
# Chưa có task Gradle riêng — Phase 4 test render/mock theo test-matrix.md
```

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `siif001.a.vm.ts` (dữ liệu port từ index.html) | TM-01-* … TM-05-01 (test-matrix.md) |
| `index.vue` (layout) | TM-01-*, TM-03-* — kiểm tra layout khớp SPEC MAIN-SIIF-00, đặc biệt rule 1/2 |

## 3.3 Checklist E2E

- [ ] Load màn — hồ sơ mặc định Indonesia × MFG × Dài hạn, badge Prototype hiển thị
- [ ] Đổi dropdown — số liệu đổi thật (rule 5)
- [ ] 5 card layer — không tổng cộng dồn (rule 1), không `%` ở Layer 4 (rule 2)
- [ ] Chain — đủ nhãn 🔶/🔷 (rule 3)
- [ ] 5 card quyết định + nút cấu hình — no-op, không lỗi runtime
- [ ] Test PASS (FE-only, không phải test nghiệp vụ thật)

---

# Phần 4 — Quy trình skill

```
Discovery (N/A — dùng SPEC.md + index.html làm input) → BA → ⛔ user OK
  → Coder (coder-map) → Review → Test PASS (FE-only)
```

## 4.1 Tra cứu theo phase

| Phase | Đọc |
|-------|-----|
| BA | workflow Phần 1, business-analysis.md, SPEC.md + index.html nguồn |
| Coder | **workflow-coder-map.md** § API |
| Review | BA scope, risk-matrix.md |
| Test | Phần 3, test-matrix.md |
