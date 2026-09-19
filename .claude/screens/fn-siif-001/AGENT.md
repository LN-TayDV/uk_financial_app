# Screen: fn-siif-001 — Hub Rủi ro Đầu tư Quốc gia (MAIN-SIIF-00)

> Entry point màn hình. **Giao task vào đây → agent chạy [standard-fix-process.md](../../../framework/process/standard-fix-process.md) theo [bareme.md](../../../framework/process/bareme.md).**

---

## Nhận task

```
1. standard-fix-process.md + bareme.md
2. workflow.md Phần 1 + API scope (CHƯA có backend thật — xem §1.6)
3. BA → summary → ⛔ user OK
4. Coder → workflow-coder-map.md § API (chỉ Vue hoá UI + mock data — KHÔNG code BE)
5. Review → Test (FE-only, xem test-matrix.md)
```

---

## Registry

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-siif-001` |
| Mock SPA nguồn | [`fn-screen/spa/MAIN-SIIF-00/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-SIIF-00/SPEC.md) + [`index.html`](../../../../../skills/fn-screen/spa/MAIN-SIIF-00/index.html) |
| Screen name | Hub Rủi ro Đầu tư Quốc gia |
| Module SIIF | 1/7 — chỉ có `MAIN-SIIF-00` (Hub). `MAIN-SIIF-01…05`, `SET-SIIF-01` **chưa có SPEC/mock**, không tạo |
| Folder | `fn-siif-001/` |
| Status | **planned-fe-only** (Phase 0 + BA xong — mock data port nguyên từ `index.html`; chưa Coder) |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/siif/001/a/` |
| VM chính (dự kiến) | `siif001.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../framework/process/bareme.md) |

**Đặc thù màn này — module P-Explore, KHÔNG thuộc CFO Decision Analytics MVP:** SIIF là nền tảng
hoạch định chiến lược outbound FDI theo 5 lớp rủi ro không cộng dồn đều nhau (thể chế/chính trị/
macro-EWS/địa kinh tế/khí hậu). Đây là màn Hub đầu tiên trong module, **không có màn nào khác đã
bootstrap để đọc lại số liệu** (khác HOME-00/GOV-01 vốn tổng hợp từ màn khác) — toàn bộ dữ liệu
**port nguyên văn** từ mock HTML (`COUNTRIES`/`PROJECT_EMPHASIS`/`HORIZON_EMPHASIS`/`CHAIN_META`
trong `index.html`), không tự bịa hay suy diễn taxonomy khác. Badge **"Prototype thăm dò — chưa
MVP"** bắt buộc hiển thị (SPEC §4).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic SIIF (rủi ro đầu tư quốc gia) là `new-logic` theo
  CLAUDE.md — không tạo ctx module `uk.fn/fn.ctx/siif` hay tương đương.
- Coder Phase 2 **CHỈ** viết `index.vue` + `siif001.a.vm.ts` (+ `.style.css`) với mock data port từ
  `index.html` — KHÔNG gọi API thật, KHÔNG đăng ký `ProgramsManager` (bước đó xử lý riêng theo yêu
  cầu user).
- **KHÔNG** tạo `MAIN-SIIF-01…05`/`SET-SIIF-01` — 6 màn này chưa có SPEC.md/mock, chỉ mock
  `navigateToScreenId` no-op dẫn tới chúng.
- **5 quy tắc SPEC §8 là luật cứng của màn này** (không phải gợi ý): (1) không cộng dồn 5 layer
  thành 1 điểm tổng, (2) không hiện `%` ở Layer 4, (3) mọi chain phải kèm nhãn 🔶/🔷, (4) Layer 2 ghi
  rõ "ước lượng chuyên gia" nếu nguồn Delphi/khảo sát, (5) đổi hồ sơ phải đổi số liệu thật (không
  trang trí).
- SPEC §12 "Taxonomy Loại hình dự án chưa chốt BA" là ghi chú cho **thiết kế mới sau này** — Coder
  port đúng 5 giá trị (MFG/EXT/RE/SVC/FIN) đang có trong `index.html`, không tự đề xuất taxonomy khác.

---

## 4 phase + GATE

| Phase | Skill |
|-------|-------|
| BA | [skills/ba-requirements/SKILL.md](./skills/ba-requirements/SKILL.md) |
| Coder | [skills/coder/SKILL.md](./skills/coder/SKILL.md) + **workflow-coder-map.md** |
| Review | [skills/code-review/SKILL.md](./skills/code-review/SKILL.md) |
| Test | [skills/unit-test/SKILL.md](./skills/unit-test/SKILL.md) |

---

## Phạm vi file

### Frontend
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/siif/001/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/siif/001/a/siif001.a.vm.ts` — pattern tham chiếu:
  `view/gov/001/a/gov001.a.vm.ts` / `view/home/001/a/home001.a.vm.ts` (dashboard hub pattern) + port
  nguyên dữ liệu từ `fn-screen/spa/MAIN-SIIF-00/index.html`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/siif/001/a/siif001.a.style.css`
- `uk.vue/src/main/webapp/vue-ui/src/` (component dùng chung — chỉ nếu catalog thiếu, phải hỏi user trước)

### Backend
- **N/A — chưa có, không được tạo trong Phase 2** (xem workflow.md §1.6)

---

## Tài liệu

1. [workflow.md](./workflow.md)
2. [workflow-coder-map.md](./workflow-coder-map.md)
3. [workflow-fe-map.md](./workflow-fe-map.md)
4. [risk-matrix.md](./risk-matrix.md)
5. [test-matrix.md](./test-matrix.md)
6. [test-case-catalog.md](./test-case-catalog.md)
7. [business-analysis.md](./business-analysis.md)
8. SPEC nguồn: [`fn-screen/spa/MAIN-SIIF-00/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-SIIF-00/SPEC.md) +
   [`index.html`](../../../../../skills/fn-screen/spa/MAIN-SIIF-00/index.html)
9. Domain reference: [`fn-sceen/siif-country-risk/README.md`](../../../fn-sceen/siif-country-risk/README.md)

---

## Liên kết chéo màn (module chưa bootstrap — chỉ mock router)

- `siif001.a.vm.ts` gọi `goTo(screenId)` cho 5 card quyết định (`SIIF001_A`…`SIIF005_A`) + 1 nút cấu
  hình (`SIIFSET001_A`) — **tất cả no-op** (toast/disabled), vì `MAIN-SIIF-01…05`/`SET-SIIF-01` chưa
  có SPEC/mock, không tồn tại screenId thật trong hệ thống.
- Không có màn nào khác trong hệ thống đọc lại dữ liệu của `fn-siif-001` (chưa module nào tham chiếu
  SIIF — khác HOME-00 vốn từng chừa chỗ "G0 · chính sách vĩ mô (SIIF, chưa bootstrap)" dạng minh hoạ
  tĩnh, không nối thật).

## Đối chiếu SPA gốc

**Thiếu:** 6 màn `MAIN-SIIF-01…05`/`SET-SIIF-01` — cố ý, chưa có SPEC/mock (theo registry.md, đây là
module `planned`, 1/7 màn).
**Thừa:** Không phát hiện.
**Sai lệch:** Không phát hiện — mock HTML là nguồn duy nhất, port nguyên văn.

## Đối chiếu SPA gốc (2026-07-31)

**Thiếu:** Không phát hiện. Đủ 3 dropdown hồ sơ (Quốc gia/Loại hình dự án/Khung thời gian), biến bottleneck
8 quý, 5 card layer rủi ro, chuỗi nhân quả 🔶/🔷, 5 card quyết định + 1 nút cấu hình danh mục nước — tất
cả port đúng từ `index.html` (3 nước Indonesia/Serbia/Mexico), không tự bịa thêm dữ liệu.

**Thừa:** Không phát hiện.
**Sai lệch:** Không phát hiện. Đã xác nhận cả 5 quy tắc SPEC §8 (không cộng điểm tổng, Layer 4 không %,
mọi chain có nhãn 🔶/🔷, Layer 2 ghi "ước lượng chuyên gia", đổi hồ sơ cập nhật số liệu thật) đúng như
Coder đã báo cáo và Test đã xác minh (UAT-SIIF00-01..04 pass).

**Ghi chú phạm vi:** Đây là module P-Explore ngoài CFO Decision Analytics MVP — chỉ 1/7 màn (Hub) có
mock/SPEC.md để migrate. 6 màn còn lại (MAIN-SIIF-01..05, SET-SIIF-01) chưa tồn tại trong SPA gốc, không
có gì để đối chiếu — không phải gap của lần migrate này.
