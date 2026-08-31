# business-analysis — fn-gov-001 (MAIN-GOV-01 — Chốt số kỳ phân tích)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-GOV-01/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-GOV-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Chứng nhận (certify) bộ số liệu **một kỳ** hoặc **dải nhiều kỳ** — đóng băng KPI snapshot và gắn mã
CERT để CFO/GĐ tin số trên HOME/board. 2 tab độc lập: "Chốt một kỳ" (mặc định) và "Wizard chốt dải kỳ ·
G5" (3 bước: chọn dải → ma trận sẵn sàng → xác nhận & chạy). Không có màn `MAIN-GOV-02` riêng — wizard
dải kỳ là tab trên chính GOV-01 (SPEC §8 rule 8, đã chốt).

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn (mặc định từ DATA-01 "Chốt số kỳ" hoặc HOME-00) → gov001.a.vm.ts nạp mock ma trận 10 kỳ
  (dùng lại đúng spine fn-data-001, 2024-Q3 "Trống")
Tab "Chốt một kỳ":
  → user chọn kỳ → checklist bắt buộc (BCTC/AR-AP/NH/WACC) tính từ ma trận kỳ đó
  → nếu thiếu → nút "Chốt số kỳ" disable; nếu Stale → confirm dialog trước khi chốt
  → bấm "Chốt số kỳ" → mock tạo CERT-{kỳ}-{n}, badge "Đã chốt", ghi audit log
  → "Mở lại" yêu cầu lý do bắt buộc → badge "Mở lại", ghi audit log
Tab "Wizard chốt dải kỳ · G5":
  → Bước 1: chọn Grain (Q mặc định) + dải kỳ (preset 8Q/12Q/4Q gần nhất/theo DATA-06 spine)
  → Bước 2: ma trận kỳ × readiness (BCTC/AR-AP/NH/WACC) → packStatus Đủ/Warn/Thiếu; Thiếu luôn bị
    bỏ qua; Warn chỉ vào job nếu tick "Chấp nhận stale"
  → Bước 3: preview KPI đóng băng + "Chốt hàng loạt" → mock job, 1 kỳ lỗi cố định để demo partial
    success (không rollback kỳ đã OK)
(Chưa có bước gọi API thật — toàn bộ certify/reopen là FE-only cho tới khi user duyệt thiết kế BE riêng)
```

---

## 2. Phân tích theo Field/Control

*(Chưa có API thật — phân tích theo field/control trong SPEC §5.)*

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `KyChot` | Kỳ chốt | Dropdown | 10 kỳ spine, mặc định `2026-Q2` | Đổi kỳ không cập nhật checklist/badge theo kỳ mới |
| `BulkFrom`/`BulkTo` | Dải kỳ | Period | Mặc định preset 8Q (`2024-Q3`→`2026-Q2`) | Preset áp sai dải (lệch 1 kỳ) |
| `Grain` | Grain wizard | Q/M | Mặc định `Q` (chỉ Q có dữ liệu spine) | — |
| `TrangThaiChot` | Trạng thái | Badge | `Nháp`/`Đã chốt`/`Mở lại` theo `certifications[periodId]` | Badge không đổi màu đúng tone (pending/approved/info) |
| `CertificationId` | Mã CERT | Text | Sinh mock `CERT-{kỳ}-{n}` lúc chốt | Hiện mã cũ sau khi Mở lại (phải hiện `—` hoặc mã mới) |
| `BulkJobId` | Mã job dải | Text | Sinh mock `CERT-BULK-{n}` lúc chạy | — |
| `PeriodMatrix[]` | Hàng kỳ | Grid | Derive từ `periodMatrix` (bctc/arAp/nh/wacc) → `packStatus` | Sai suy luận Đủ/Warn/Thiếu (vd Stale bị tính là Thiếu) |
| `SkipPeriodIds` | Kỳ bỏ qua | Multi (checkbox/row) | User toggle trên kỳ Đủ/Warn | Cho phép bỏ chọn cả kỳ Thiếu (phải luôn disabled) |
| `AcceptStale` | Chấp nhận stale | Bool | Bước 3, ảnh hưởng `included` của kỳ Warn | Không re-tính lại `wizardMatrix` khi toggle |
| `NguoiChot`/`ThoiDiemChot` | Audit | Label | `certifications[periodId]` | Sai định dạng ngày giờ VN |
| `DanhSachNguonVersion` | Version nguồn | List | Mock `BCTC vN · AR vN · AP vN · NH vN` theo kỳ | Version không đổi giữa các kỳ (trông như hard-code 1 giá trị) |
| `LyDoMoLai` | Lý do mở lại | Textarea (`nts-multiline-editor`) | Bắt buộc nhập trước khi xác nhận | Cho phép xác nhận khi rỗng/chỉ khoảng trắng |
| `KpiFreezeList` | KPI đóng băng | Multi | Constant 7 KPI (ROE/Z/DSO/DPO/Current/WACC/CCC) — **không hiện mã công thức `#NN` trần trụi** (theo án lệ đã fix ở `fn-cf-001`) | Vô tình hiện lại `#30`/`#256`… cạnh tên KPI |
| `ChecklistPack` | Checklist | Checkbox (readonly) | 4 mục derive theo cột `bctc`/`arAp`/`nh`/`wacc` của kỳ đang chọn | Checkbox editable được (phải readonly — chỉ derive, không phải input) |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation hiện chỉ ở FE theo SPEC §8 (block khi Thiếu/Lỗi; Warn cần xác
nhận; partial success không rollback).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5/§8 trước khi đặt tên field trong VM
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Tái dùng component `nts-*`/layout `app-*` theo catalog (`app-approval-layout` cho tab đơn,
  `nts-wizard` cho tab dải kỳ), không tạo mới
- [ ] Ma trận kỳ trong wizard dùng đúng 10-quý spine `fn-data-001` — không bịa dải số riêng
- [ ] Không hiện mã công thức `#NN` cạnh tên KPI trong danh sách đóng băng (án lệ `fn-cf-001`)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi logic checklist/packStatus | TM-01-*, TM-02-01 | render + derive đúng |
| Đổi rule Chốt/Mở lại (single) | TM-03-01, TM-04-01 | disable/confirm/audit |
| Đổi rule wizard (preset/skip/AcceptStale/bulk certify) | TM-05-*, TM-06-01 | ma trận + partial success |
| Đổi copy empty/error state | TM-07-01 | copy đúng SPEC §10 |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn (tab Chốt một kỳ) | Checklist/badge sai theo kỳ mặc định | TM-01-01 |
| OP-02 | Đổi kỳ chốt | Không re-tính checklist/badge | TM-02-01 |
| OP-03 | Chốt số kỳ | Không block khi thiếu, hoặc thiếu confirm khi Stale | TM-03-01 |
| OP-04 | Mở lại kỳ | Cho xác nhận khi lý do rỗng | TM-04-01 |
| OP-05 | Wizard bước 1→2 (preset/dải) | Preset sai dải, ma trận không re-tính | TM-05-01 |
| OP-06 | Wizard bước 3 (Chốt hàng loạt) | Không partial success, hoặc rollback nhầm kỳ OK | TM-06-01 |
| OP-07 | Empty/Error state | Copy/link sai SPEC §10 | TM-07-01 |

**BA §9:** repro → OP → TM regression từ test-matrix §3.

---

## 8. Lỗi tiềm ẩn — ưu tiên (dựa theo SPEC §10 Empty/Error/Stale)

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🔴 | E-GOV001-01 | Chốt kỳ Thiếu/Lỗi vẫn cho qua (phải block cứng, không chỉ cảnh báo) |
| 🟠 | E-GOV001-02 | Bulk job không hiện đúng "{n} kỳ đã chốt · {m} lỗi" khi partial success |
| 🟠 | E-GOV001-03 | Mở lại (single/dải) không bắt buộc lý do — cho xác nhận khi textarea rỗng |
| 🟡 | E-GOV001-04 | Dải không có kỳ Đủ nào vẫn cho bấm "Chốt hàng loạt" thay vì disable + copy hướng dẫn DATA-06 |

---

## 9. Không thuộc phạm vi Phase 2 (ghi rõ để tránh scope creep)

- Deep-link `?periodId=`/`?bulkFrom=&bulkTo=` (SPEC §3, UAT-GOV-07): chưa có hạ tầng đọc query-param
  cho screen-runtime hiện tại ở các màn đã bootstrap trước đó — **không** tự thêm router parsing mới
  trong Phase 2 này; ghi nhận là gap, chờ user xác nhận riêng nếu cần.
- PDF biên bản theo template thật (SPEC §12 mục 1): Phase 2 chỉ xuất file `.txt` mock tóm tắt (cùng
  pattern `downloadSamples()` ở `data001.a.vm.ts`), không dựng template PDF thật.
- Async job polling cho job >50 kỳ (SPEC §12 mục 2): ngoài phạm vi — mock job chạy đồng bộ tức thời.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- **API contract:** `GET /data/readiness/pack-checklist?periodId=`, `POST /governance/certification/{periodId}/certify`, `.../reopen`, `.../bulk/certify`, `.../bulk/reopen` — chưa có schema request/response thật, cần thiết kế cùng module DATA (BCTC/AR-AP/NH/WACC readiness).
- **Quy tắc nghiệp vụ:** rule "Thiếu/Lỗi phải block cứng khi Chốt" và "Warn cần xác nhận stale" hiện chỉ mock ở FE — cần xác nhận lại điều kiện tính packStatus (Đủ/Warn/Thiếu) dựa trên dữ liệu BE thật; rule partial success của bulk job (không rollback kỳ đã OK) cần thiết kế job/queue thật.
- **Nguồn dữ liệu thật:** version nguồn (`BCTC vN · AR vN · AP vN · NH vN`) hiện là chuỗi mock cố định — cần nguồn versioning thật (ai/khi nào cập nhật từng nguồn theo từng kỳ); audit log (người chốt/thời điểm/lý do mở lại) cần lưu trữ và truy vấn thật.
- **Cấu hình/pháp lý:** không có ngưỡng pháp lý riêng cho màn này; cần chốt: template PDF biên bản thật (SPEC §12 mục 1), cơ chế async job polling cho job >50 kỳ (SPEC §12 mục 2), và cơ chế đọc query-param (`?periodId=`, `?bulkFrom=&bulkTo=`) cho deep-link khi router hỗ trợ.
