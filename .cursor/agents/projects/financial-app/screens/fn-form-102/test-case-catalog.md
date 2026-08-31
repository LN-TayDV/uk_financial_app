# fn-form-102 — Test case catalog (agent)

> FE-only. Matrix: [test-matrix.md](./test-matrix.md)

---

## TM-05-01 — Chặn Chạy thử khi thiếu biến đầu vào

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang chọn `#4` OCF, xoá trống ô biến `OCF` | FE |
| D2 | When — bấm "Chạy thử" | FE |
| D3 | Then — lỗi "Nhập đủ biến đầu vào.", `daChayThu` vẫn `false`, không set `ketQuaThucTe` | FE |
| D4 | Bug nếu sửa sai: chạy với giá trị `undefined`, kết quả `NaN` | Risk: R-FN-FORM-102-02 |

**Loại:** manual

---

## TM-05-02 — Chạy thử `#4` OCF ra đúng kết quả + log

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Chọn `#4` OCF, biến mặc định `OCF = 35.300.000.000` (khớp `data002.a.vm.ts PERIOD_VALUES['2026-Q2']`) | FE |
| D2 | When — bấm "Chạy thử" lần đầu (chưa từng chạy trước đó) | FE |
| D3 | Then — `ketQuaThucTe = 35.300.000.000`; `ketQuaKyVong` tự set bằng thực tế (vì đang `null`); `passFail = PASS`; log có dòng "OCF lấy trực tiếp từ B03 (DATA-02) = 35.300.000.000" | FE |
| D4 | Bug nếu sửa sai: compute lệch công thức Ross, hoặc log rỗng | Risk: R-FN-FORM-102-02, R-FN-FORM-102-03 |

**Loại:** manual

---

## TM-05-03 — FAIL khi kỳ vọng lệch > epsilon

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đã chạy thử `#4` OCF ra `35.300.000.000`, sửa ô "Kết quả kỳ vọng" thành `40.000.000.000` | FE |
| D2 | When — bấm "Chạy thử" lại (giữ nguyên giá trị biến) | FE |
| D3 | Then — `passFail = FAIL` (lệch ~13,3% > 0,5%) | FE |
| D4 | Bug nếu sửa sai: vẫn báo PASS, hoặc lỗi chia cho 0 khi kỳ vọng = 0 | Risk: R-FN-FORM-102-04 |

**Loại:** manual

---

## TM-06-01 — Chặn Lưu test case khi chưa chạy thử

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mở màn, chưa bấm "Chạy thử" (`daChayThu = false`) | FE |
| D2 | When — bấm nút "Lưu test case" | FE |
| D3 | Then — nút ở trạng thái `disabled`, không có dòng nào thêm vào bảng lịch sử | FE |
| D4 | Bug nếu sửa sai: lưu được test case rỗng/không có kết quả | Risk: R-FN-FORM-102-01 (scope), logic guard `luuTestCase()` |

**Loại:** manual

---

## UAT tối thiểu tham chiếu SPEC §11

UAT IDs: UAT-SETFORM02-01, UAT-SETFORM02-02 — xem [business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4)

**N/A** — không có Java code cho màn này.

---

Mẫu: [screens/fn-form-102/test-case-catalog.md](./test-case-catalog.md)
