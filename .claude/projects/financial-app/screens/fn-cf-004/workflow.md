# fn-cf-004 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-CF-04/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-04/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cf-004` |
| Tên | Phòng ngừa Rủi ro Tỷ giá |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/004/a/` |
| ScreenModel (VM, dự kiến) | `cf004.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Theo dõi exposure ngoại tệ ròng, hedge ratio và danh mục hợp đồng phái sinh
(Forward/Swap/Option) đang mở. Mọi hợp đồng phải có TCTD đối tác nằm trong danh sách được NHNN cấp
phép (VB-17, cấu hình ở `fn-cf-103`) — hợp đồng với TCTD chưa xác minh phải cảnh báo rõ (badge đỏ +
banner toàn màn).

## 1.3 Bố cục UI

```
┌─ KPI: Exposure ròng | Hedge ratio | Chi phí hedge kỳ | Tỷ giá tham chiếu ──────┐
├─ Bảng hợp đồng phái sinh: Loại | TCTD | Ngoại tệ | Số tiền | Tỷ giá | Đáo hạn |TT┤
│ ⚠ Banner nếu có hợp đồng với TCTD chưa xác minh (không nằm trong SET-CF-03/fn-cf-103) │
├─ Chart: Exposure ròng theo kỳ (line: ròng vs đã hedge) ────────────────────────┤
└─ [Xuất Excel] [→ fn-cf-103] [→ fn-cf-001] ─────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `kpi{exposureRong, hedgeRatio, chiPhiHedgeKy, tyGiaThamChieu}`, `contracts[]` (mỗi item có `trangThaiTCTD` tính từ đối chiếu mock danh sách TCTD), `exposureSeries[]`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock data hard-code trong cf004.a.vm.ts (KPI + danh mục hợp đồng + danh sách TCTD mock cục bộ)
[Đối chiếu TCTD] → filter/mark contract.trangThaiTCTD dựa trên mock danh sách "TCTD được phép" (dữ liệu tĩnh trong VM, KHÔNG gọi API SET-CF-03/fn-cf-103 thật)
[Xuất Excel] → sinh file client-side từ mock hiện tại
[→ fn-cf-103] → router.push (deep-link tới màn Setting, KHÔNG đồng bộ dữ liệu 2 chiều thật)
[→ fn-cf-001] → router.push
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | GET | `/cf/fx/exposure?periodId=` | Exposure ròng ngoại tệ theo kỳ | Chưa tồn tại — new-logic |
| 02 | GET | `/cf/fx/derivative-contracts` | Danh mục hợp đồng phái sinh mở | Chưa tồn tại — new-logic |
| 03 | GET | `/settings/cf/authorized-fx-counterparties` | Danh sách TCTD cấp phép (từ fn-cf-103) | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (giống pattern `fov001.a.vm.ts`
hiện có tại `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/fov/001/a/`), API thật sẽ nối sau khi
user duyệt thiết kế BE riêng (new-logic, ngoài phạm vi Phase 0 này). Đối chiếu VB-17 giữa
`fn-cf-004` và `fn-cf-103` **cũng chỉ mock cục bộ** — mỗi màn giữ 1 bản danh sách TCTD tĩnh riêng
trong Phase 2, KHÔNG chia sẻ store thật giữa 2 màn (tránh ảo giác đã có luồng dữ liệu real-time).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Load màn | `mount()` | Mock data trong VM |
| Xuất Excel | `exportExcel()` | Sinh file client-side |
| Xem SET-CF-03 | `goToSetCf03()` | `router.push('/cf/103/a')` |
| Xem CF-01 | `goToCf01()` | `router.push('/cf/001/a')` |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/cf/004/a/index.vue`, `view/cf/004/a/cf004.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- Badge "Trạng thái hợp lệ TCTD" phải đối chiếu đúng mock danh sách TCTD (dù chỉ là mock cục bộ) —
  không được để tất cả badge mặc định "Hợp lệ" (làm mất ý nghĩa cảnh báo VB-17).
- Không đăng ký `ProgramsManager` (Phase 2 riêng).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-02: GET /cf/fx/derivative-contracts

### 1.1 Tổng quan API

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Danh mục hợp đồng phái sinh đang mở, kèm trạng thái hợp lệ TCTD |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock, ít nhất 1 hợp đồng có TCTD chưa xác minh để test badge |

*(API-01, 03 tương tự — xem §1.5.)*

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `cf004.a.vm.ts` (mock hợp đồng + TCTD) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — KPI + bảng hợp đồng hiển thị đúng
- [ ] Hợp đồng với TCTD chưa xác minh → badge đỏ + banner toàn màn
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
