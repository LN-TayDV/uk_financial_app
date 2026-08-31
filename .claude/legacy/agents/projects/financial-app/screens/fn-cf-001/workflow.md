# fn-cf-001 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-CF-01/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-01/SPEC.md)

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
| Screen ID | `fn-cf-001` |
| Tên | Bảng điều khiển Dòng tiền |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/001/a/` |
| ScreenModel (VM, dự kiến) | `cf001.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Xem số dư thực tế từng tài khoản ngân hàng/quỹ tiền mặt và biến động thu/chi 30 ngày gần nhất, phục vụ CFO/KTT/GĐ nắm vị thế tiền mặt hôm nay. Mỗi tài khoản là 1 tab độc lập (KPI riêng, xu hướng số dư riêng, bảng giao dịch gần nhất riêng) + 1 tab "Tổng quan danh mục" (donut phân bổ + KPI portfolio) + 1 tab "+ Thêm tài khoản" (form liên kết mới, deep-link sang SET-CF-01).

## 1.3 Bố cục UI

```
┌─ Tab tài khoản: [VCB] [TCB] [Quỹ tiền mặt] [Tổng quan danh mục] [+Thêm] ──┐
│ Tổng số dư khả dụng | Hệ số thanh toán nhanh (#12)                        │
├────────────────────────────┬───────────────────────────────────────────────┤
│ Donut: Phân bổ theo NH     │ Cột: Thu / Chi theo tuần (4 tuần gần nhất)   │
├────────────────────────────┴───────────────────────────────────────────────┤
│ Bộ lọc: Loại tiền / Từ ngày / Đến ngày / Làm mới / Xuất Excel              │
├──────────────────────────────────────────────────────────────────────────────┤
│ Bảng giao dịch (20 dòng/trang): Ngày | Nội dung | Thu | Chi | Số dư | ...   │
└──────────────────────────────────────────────────────────────────────────────┘
```

→ ScreenModel state (`cf001.a.vm.ts`, Phase 2): `accounts[]`, `activeTab`, `summary{tongSoDuKhaDung, heSoThanhToanNhanh, heSoTienMat}`, `transactions[]`, `filters{currency, fromDate, toDate}`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock data hard-code trong cf001.a.vm.ts (giống fov001.a.vm.ts)
[Chọn tab tài khoản] → filter mock data theo accountId, không gọi API
[Bấm Làm mới số dư] → (Phase 2 tương lai) POST /cf/position/refresh — HIỆN TẠI: no-op/mock toast
[Bấm Xuất Excel] → (Phase 2 tương lai) sinh file từ dữ liệu mock hiện có trên client
[Bấm Xem dự báo] → router.push sang fn-cf-002
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET | `/cf/position?accountId=&from=&to=` | Số dư + giao dịch theo TK | Chưa tồn tại — new-logic |
| 02 | GET | `/cf/position/summary` | Tổng số dư khả dụng, hệ số thanh toán nhanh/tiền mặt | Chưa tồn tại — new-logic |
| 03 | POST | `/cf/position/refresh` | Đồng bộ lại từ feed/import | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (giống pattern `fov001.a.vm.ts`
hiện có tại `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/fov/001/a/`), API thật sẽ nối sau khi
user duyệt thiết kế BE riêng (new-logic, ngoài phạm vi Phase 0 này).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Load màn | `mount()` | Mock data trong VM, không gọi API |
| Đổi tab tài khoản | `selectAccount(id)` | Filter mock client-side |
| Làm mới số dư | `refreshPosition()` | Mock toast "đã làm mới" — không gọi API thật |
| Xuất Excel | `exportExcel()` | Sinh file client-side từ mock data hiện tại |
| Xem dự báo | `goToForecast()` | `router.push('/cf/002/a')` |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/cf/001/a/index.vue`, `view/cf/001/a/cf001.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng cho fn-cf-001 (chưa tồn tại view thật)
# Phase 4 (sau khi Coder xong): npm test / kiểm tra render component theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- Tái dùng component `nts-*`/layout `app-*` theo catalog vue-ui-components — không tạo component mới.
- Không đăng ký `ProgramsManager` (ngoài phạm vi Phase 0/BA hiện tại — chờ user xác nhận riêng ở Phase 2).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: GET /cf/position

### 1.1 Tổng quan API

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Trả danh sách giao dịch + số dư theo tài khoản, khoảng ngày |
| Khi nào gọi | Load màn / đổi bộ lọc (khi có BE thật) |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock |

*(API-02, API-03 tương tự — xem §1.5. Chi tiết đầy đủ sẽ điền khi có thiết kế BE thật, ngoài phạm vi Phase 0.)*

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.1 Chạy regression

```bash
# Chưa có task Gradle riêng — Phase 4 test render/mock theo test-matrix.md
```

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `cf001.a.vm.ts` (mock data) | TM-01-* (test-matrix.md) — render đúng field theo SPEC |
| `index.vue` (layout) | TM-01-*, kiểm tra layout khớp SPEC §4 |

## 3.3 Checklist E2E

- [ ] Load màn — hiển thị đúng tab tài khoản + KPI
- [ ] Đổi tab — filter đúng theo mock data
- [ ] Test PASS (FE-only, không phải test nghiệp vụ thật)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```

## 4.1 Tra cứu theo phase

| Phase | Đọc |
|-------|-----|
| BA | workflow Phần 1, business-analysis.md, SPEC.md nguồn |
| Coder | **workflow-coder-map.md** § API (Phase 2, chưa tới) |
| Review | BA scope, risk-matrix.md |
| Test | Phần 3, test-matrix.md |
