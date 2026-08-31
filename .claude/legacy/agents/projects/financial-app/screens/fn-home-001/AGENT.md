# Screen: fn-home-001 — Trung tâm điều hành & Radar rủi ro (HOME-00)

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
| Screen ID | `fn-home-001` |
| Mock SPA nguồn | [`fn-screen/spa/HOME-00/SPEC.md`](../../../../../skills/fn-screen/spa/HOME-00/SPEC.md) |
| Screen name | Trung tâm điều hành & Radar rủi ro |
| Module HOME | 1/1 — chỉ 1 màn (Hub Pulse & Radar, Wave A), không có HOME-01/02 |
| Folder | `fn-home-001/` |
| Status | **fe-built** (Phase 0 + BA + Coder xong — mock data tổng hợp từ 5 màn đã bootstrap; Phase 4 Test chưa chạy) |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/home/001/a/` |
| VM chính | `home001.a.vm.ts`, `index.vue` |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Business analysis | [business-analysis.md](./business-analysis.md) |
| Barem | [bareme.md](../../../framework/process/bareme.md) |

**Đặc thù màn này — HUB tổng hợp, không phải nguồn dữ liệu gốc:** toàn bộ số liệu/badge hiển thị
được **tái tạo lại đúng công thức/giá trị** từ 5 màn đã bootstrap thật: `fn-cf-002` (dự báo 13 tuần
+ cơ chế E2), `fn-data-001` (ma trận sẵn sàng), `fn-cfo-001` (ROE/Dupont), `fn-cfo-002` (Z-Score +
Covenant), `fn-gov-001` (trạng thái chốt số kỳ). **Không bịa số độc lập** — mọi hằng số trong
`home001.a.vm.ts` có comment trỏ đúng file `.vm.ts` nguồn. Riêng nhóm R4 (công nợ AR/AP — module
APAR) và G0 (chính sách vĩ mô — module SIIF) **chưa có màn bootstrap** → giữ số minh hoạ tĩnh,
không có `navigateToScreenId` thật (nút disabled, `TODO BE`).

---

## ⚠️ Giới hạn cứng (đã chốt với user — KHÔNG được vi phạm)

- **KHÔNG viết code Java/BE mới.** Domain logic HOME (tổng hợp/radar rủi ro) là `new-logic` theo
  CLAUDE.md — không tạo ctx module `uk.fn/fn.ctx/home` hay tương đương.
- Coder Phase 2 **CHỈ** viết `index.vue` + `home001.a.vm.ts` (+ `.style.css`) với mock data tái tạo
  từ 5 màn nguồn đã bootstrap — KHÔNG gọi API thật, KHÔNG đăng ký `ProgramsManager` (bước đó xử lý
  riêng theo yêu cầu user).
- Không tự thêm 3 section "ma trận/so sánh đa kỳ" từng được nhắc trong `fn-sceen/MASTER.md` (di
  sản kế hoạch giải thể TS-01/02/03 cũ) — phạm vi màn này chốt theo `HOME-00/SPEC.md` (Wave A: Hero
  3 việc ưu tiên, Operating Pulse, Risk Radar R1–R4, G0 teaser, Plan vs Actual mỏng + Input Hub).
  Nếu user muốn bổ sung phạm vi đó → task riêng, ngoài phạm vi lần này.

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
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/home/001/a/index.vue`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/home/001/a/home001.a.vm.ts` — pattern tham chiếu:
  `view/fov/001/a/fov001.a.vm.ts` (dashboard signal/notification pattern) + đọc lại số liệu từ
  `cf002.a.vm.ts`/`data001.a.vm.ts`/`cfo001.a.vm.ts`/`cfo002.a.vm.ts`/`gov001.a.vm.ts`
- `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/home/001/a/home001.a.style.css`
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
8. SPEC nguồn: [`fn-screen/spa/HOME-00/SPEC.md`](../../../../../skills/fn-screen/spa/HOME-00/SPEC.md)

---

## Liên kết chéo màn đã xác nhận (domino — đọc trước khi sửa VM nguồn)

- `home001.a.vm.ts` đọc lại (không sửa) hằng số trong: `cf/002/a/cf002.a.vm.ts` (BASE_THU/BASE_CHI/
  ngưỡng an toàn), `data/001/a/data001.a.vm.ts` (buildMatrix), `cfo/001/a/cfo001.a.vm.ts`
  (DUPONT_DRIVERS canonical), `cfo/002/a/cfo002.a.vm.ts` (Z_CANONICAL + covenant), `gov/001/a/gov001.a.vm.ts`
  (buildCertifications mặc định 'Nháp').
- Sửa số liệu ở bất kỳ 5 file nguồn trên → **phải** đối chiếu lại và cập nhật đồng bộ hằng số tương
  ứng trong `home001.a.vm.ts` (ghi rõ ở comment nguồn từng hằng số).
- Các nút "Xem …" trong Hero/Pulse/Radar dùng `navigateToScreenId` thật tới `CFO001_A`/`CFO002_A`/
  `CF002_A`/`DATA001_A`/`GOV001_A` (đã bootstrap) — R4 (APAR) và G0 (macro) giữ `undefined` (no-op)
  vì 2 module đó chưa có màn thật.

## Đối chiếu SPA gốc (2026-07-30)

**Thiếu:** 3 section "ma trận/so sánh đa kỳ" từng dự kiến gộp vào HOME-00 theo `MASTER.md` (di sản
kế hoạch giải thể TS-01/02/03) — **không** thuộc phạm vi `SPEC.md` Wave A hiện hành, cố ý bỏ qua,
không phải thiếu sót.

**Thừa:** Không phát hiện.
**Sai lệch:** Số liệu minh hoạ SPA gốc (VD "đáy 144,9 tỷ", "watch 15%") là placeholder cũ, không
khớp số liệu thật hiện có ở CF-02/CFO-02 sau khi các màn đó bootstrap — Coder đã **thay bằng số
liệu thật tái tạo lại từ VM nguồn** thay vì copy nguyên số minh hoạ SPA (xem business-analysis.md §1.2).

## Đối chiếu SPA gốc (2026-07-30)

**Thiếu:** Không phát hiện. Đủ 5 mục nội dung SPEC.md yêu cầu: (1) Hero 3 việc ưu tiên, (2) G0 teaser
chính sách chỉ huy, (3) Operating Pulse (thẻ KPI), (4) Risk Radar R1–R4 + deep-link Explain, (5) Plan vs
Actual mỏng + Input Hub readiness (theo DATA-01). Số liệu đều lấy thật từ `.vm.ts` các module đã bootstrap
(CF-002, CFO-01/02, DATA-01, GOV-001), không tự bịa.

**Thừa:** Không phát hiện.
**Sai lệch:** Không phát hiện. R4 (APAR) và G0 nguồn thật (SIIF) vẫn để text minh hoạ tĩnh + nút disabled
vì 2 module đó chưa bootstrap — đúng như kỳ vọng, không phải lỗi.
