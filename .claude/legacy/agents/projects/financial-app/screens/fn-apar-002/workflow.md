# fn-apar-002 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-APAR-02/SPEC.md`](../../../../../../skills/fn-screen/spa/MAIN-APAR-02/SPEC.md)

| Tài liệu | Vai trò |
|----------|---------|
| **File này** | Tổng quan, API (dự kiến — chưa tồn tại), Domain↔Entity |
| **workflow-coder-map.md** | Coder: lưu đồ, I/O, ý nghĩa code |
| **business-analysis.md** | Rủi ro, case tiềm ẩn |

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-apar-002` |
| Tên | Phân tích Phải trả & Lịch đến hạn |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/002/a/` |
| ScreenModel (VM) | `apar002.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Lịch đến hạn 7 ngày + DPO 24 tháng + AP aging 5 bucket + tiết kiệm CK sớm mô
phỏng — feed CF-02 chi, không tạo lệnh chi.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock AP hard-code trong apar002.a.vm.ts, khớp AP_INVOICES của data004.a.vm.ts
[Thao tác chính] → chip bucket/xuất lịch/đưa vào CF-02 theo §2.4-2.5 business-analysis.md
[Điều hướng liên màn] → router.push sang DATA-04 (thật)/CF-02 (thật) — đã bootstrap
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| Method | Resource | Nghiệp vụ | Trạng thái |
|--------|----------|-----------|------------|
| GET | /apar/ap/schedule?asOf=&week= | (xem SPEC §9) | Chưa tồn tại — new-logic |
| GET | /apar/ap/aging?asOf=&bucket= | (xem SPEC §9) | Chưa tồn tại — new-logic |
| GET | /analytics/series?series_id=apar.dpo&... | (xem SPEC §9) | Chưa tồn tại — new-logic |
| POST | /apar/ap/feed-cf-forecast | (xem SPEC §9) | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (tái dùng số liệu thật của
`fn-data-004`), API thật sẽ nối sau khi user duyệt thiết kế BE riêng (new-logic).

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/apar/002/a/index.vue`, `view/apar/002/a/apar002.a.vm.ts`, `view/apar/002/a/apar002.a.style.css` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Chỉ tạo `index.vue` + `*.vm.ts` + `*.style.css` với mock data — không tạo API/entity mới.
- Số liệu AP khớp `data004.a.vm.ts`; %CK sớm khớp `fn-apar-101`.
- Tái dùng component `nts-*`/layout `app-*` theo catalog vue-ui-components — không tạo component mới.
- Không đăng ký `ProgramsManager`.
- Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`; theo golden pattern `view/data/004/a/` hoặc `view/cfo/001/a/`.

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.3 Checklist E2E

- [ ] Load màn — hiển thị đủ field/tab theo SPEC §4/§5
- [ ] Thao tác chính — xử lý đúng theo mock data
- [ ] Test PASS (FE-only, không phải test nghiệp vụ thật)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA (done) → user OK (auto — user đã cho phép tự động FE) → Coder (coder-map) → Review → Test PASS (FE-only)
```
