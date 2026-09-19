# fn-cfo-011 — Test case catalog (agent)

> **Toàn bộ test case nằm ở đây** — FE-only vì chưa có backend. Matrix: [test-matrix.md](./test-matrix.md)

**Phase 0:** điền catalog — **cấm** tạo `*Test.java` trong codebase.

---

## TM-02-01 — Bảng lịch sử gọi vốn khớp CHÍNH XÁC Excel

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock 4 dòng copy nguyên business-analysis.md §2.2 | FE |
| D2 | When — mở màn, xem bảng lịch sử gọi vốn | FE |
| D3 | Then — Founder1/2: $435.453/50%/$8,71/50.000cp; Investor1: $1.096.803/41,05%/$15,75/69.621cp; Investor2: $612.970/5,93%/$57,31/10.696cp — khớp ±$0 | FE |
| D4 | Bug nếu sửa sai: số liệu lệch Excel gốc | Risk: R-FN-CFO-011-02, -06 |

**Loại:** manual

---

## TM-02-02 — Bảng Exit scenario khớp CHÍNH XÁC Excel

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mock 5 dòng copy nguyên business-analysis.md §2.3 | FE |
| D2 | When — xem bảng Exit scenario | FE |
| D3 | Then — dòng Tổng: $2.580.679 vốn góp / 100% sở hữu / $25.025.373 giá trị Exit / 9,70x ROI | FE |
| D4 | Bug nếu sửa sai: số liệu lệch, đặc biệt dòng Tổng | Risk: R-FN-CFO-011-02, -06 |

**Loại:** manual

---

## TM-03-01 — Banner ngữ cảnh USD/lịch sử (⚠️ quan trọng nhất màn này)

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Toàn bộ số liệu $ trên màn | FE |
| D2 | When — mở màn, nhìn đầu trang | FE |
| D3 | Then — banner cố định ghi rõ số liệu là USD thời sáng lập, KHÔNG phải định giá công ty hiện tại | FE |
| D4 | Bug nếu sửa sai: thiếu banner → CFO đọc màn có thể hiểu nhầm $10M là định giá hôm nay | Risk: R-FN-CFO-011-02 (nghiêm trọng nhất) |

**Loại:** manual

---

## TM-03-02 — Nhãn "(giả định)" ở Exit

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Mục Exit trong bảng + KPI | FE |
| D2 | When — xem mọi chỗ nhắc "Exit" | FE |
| D3 | Then — luôn có "(giả định)"/"(kịch bản)" đi kèm | FE |
| D4 | Bug nếu sửa sai: trình bày như sự kiện đã xảy ra | Risk: R-FN-CFO-011-03 |

**Loại:** manual

---

## TM-05-01 — Điều hướng CFO-09 thật

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Đang mở màn | FE |
| D2 | When — bấm "→ Xem Cổ tức/Phát hành" | FE |
| D3 | Then — `navigateToScreenId('CFO009_A')` gọi đúng | FE |
| D4 | Bug nếu sửa sai: điều hướng sai/no-op | Risk: R-FN-CFO-011-01 |

**Loại:** manual

---

## TM-05-02 — Không sửa file ngoài phạm vi (⚠️ bắt buộc)

**Loại TM:** `baseline`

| Đoạn | Cảnh giác | Layer |
|------|-----------|-------|
| D1 | Task hoàn tất | FE |
| D2 | When — chạy `git diff --stat` | FE |
| D3 | Then — chỉ 3 file mới dưới `view/cfo/011/a/`, không file nào khác | FE |
| D4 | Bug nếu sửa sai: file bị sửa ngoài phạm vi đã duyệt | Risk: R-FN-CFO-011-05 |

**Loại:** manual (git check)

---

## UAT tối thiểu tham chiếu business-analysis.md §8

UAT IDs: UAT-CFO11-01…06 — xem đầy đủ Given/When/Then tại [business-analysis.md §8](./business-analysis.md).

---

## Java impl (Phase 4 — chỉ khi có task)

**N/A** — không có `*Test.java` cho màn này ở Phase 0/2 vì không có Java code (chỉ Vue/TS mock).
