# MAIN-CFO-05 — Huy động vốn & Hạn mức tín dụng Ngân hàng

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Huy động vốn |
| **Persona chính** | CFO |
| **Priority MVP** | P1 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Theo dõi dư nợ và hạn mức cấp tín dụng cho 1 khách hàng (DN) tại từng TCTD theo Luật Các TCTD 2024 Điều 136, cảnh báo khi gần chạm trần — trả lời câu hỏi "còn vay thêm được ngân hàng nào, bao nhiêu".

## 2. User story

> Là **CFO**, tôi muốn **xem dư nợ và hạn mức còn lại tại từng ngân hàng**, để **quyết định huy động vốn thêm từ NH nào mà không vi phạm trần tín dụng 1 khách hàng**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| MAIN-CFO-01 | RevGrowth (YoY) > SGR (#146) | MAIN-CFO-05 |
| HOME | Cảnh báo hạn mức gần chạm | MAIN-CFO-05 |
| SET-CFO-03 | Đổi tham số % hạn mức | MAIN-CFO-05 tính lại |

## 4. Bố cục (wire)

```
┌─ KPI: Tổng dư nợ | Tổng hạn mức khả dụng | % sử dụng BQ | NH gần chạm nhất ────┐
│ ⚠ Banner NH gần chạm hạn mức (nếu có)                                          │
├─ Bảng: NH | Dư nợ | Vốn tự có NH | % hạn mức | Hạn mức tối đa | Dư địa | TT ───┤
└─ [Đề xuất phương án huy động thêm] [Xuất Excel] [→ SET-CFO-03] [→ CFO-04] ────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TongDuNo` | Tổng dư nợ hiện tại | Tiền | | Σ dư nợ mọi TCTD — Nguồn: BCTC/NH |
| `TongHanMucKhaDung` | Tổng hạn mức khả dụng | Tiền | | Auto — Phân tích |
| `TyLeSuDungBQ` | % sử dụng bình quân | % | | Auto |
| `TenNganHang` | Ngân hàng | Text | ✓ | Danh mục từ SET-CFO-03 |
| `DuNoHienTai` | Dư nợ hiện tại | Tiền | ✓ | Nguồn: BCTC/NH |
| `VonTuCoNH` | Vốn tự có của TCTD | Tiền | | Nguồn: Tham chiếu (công bố NHNN/BCTC NH) |
| `TyLeHanMucApDung` | % hạn mức áp dụng | % | | Từ SET-CFO-03 — lộ trình VB-11 |
| `HanMucToiDa` | Hạn mức tối đa | Tiền | | Auto = VonTuCoNH × TyLeHanMucApDung — Phân tích |
| `DuDiaConLai` | Dư địa còn lại | Tiền | | Auto = HanMucToiDa − DuNoHienTai |
| `SGR` | Tăng trưởng bền vững (deep-link) | % | | `#146` từ MAIN-CFO-01 |
| `LoaiKhoanVay` | Loại khoản vay | Enum | ✓ | Song phương / Hợp vốn (Syndicated) |
| `TyLeThamGiaTCTD[]` | Tỷ lệ tham gia từng TCTD (hợp vốn) | %[] | ✓* | *khi `LoaiKhoanVay=Hợp vốn`; Σ = 100% |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | SINGLE (kỳ hiện tại) |
| Bảng | 1 dòng / TCTD, không theo kỳ |
| Chart | N/A — P2 (line dư nợ theo kỳ nếu cần) |
| TC-01…05 | N/A |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Đề xuất phương án huy động thêm** | Gợi ý NH còn dư địa nhiều nhất | CFO |
| **Xuất Excel** | Bảng dư nợ/hạn mức | CFO |
| **→ SET-CFO-03** | Sửa tham số % hạn mức | CFO, QTV |
| **→ MAIN-CFO-04** | Xem cơ cấu vốn/APV | CFO |

## 8. Quy tắc & validation

1. `HanMucToiDa` = `VonTuCoNH` × `TyLeHanMucApDung` — đây là trần lý thuyết của NH đó cho 1 khách hàng, **không phải** hạn mức DN chắc chắn được cấp (còn phụ thuộc thẩm định tín dụng riêng của từng NH).
2. `TyLeHanMucApDung` mặc định 12% (giữa lộ trình 14%→10% theo VB-11 Điều 136) — QTV xác nhận mốc trung gian đúng năm hiện tại trước khi khoá CERT.
3. `DuDiaConLai` < 10% `HanMucToiDa` → badge cảnh báo NH đó "gần hạn mức".
4. Deep-link 2 chiều với MAIN-CFO-01: khi `RevGrowth YoY > SGR` (#146), MAIN-CFO-01 hiện banner trỏ sang đây (qua MAIN-CFO-08).
5. **Vay hợp vốn (`LoaiKhoanVay=Hợp vốn`):** hạn mức VB-11 Điều 136 áp dụng theo **từng TCTD tham gia riêng lẻ**, không tính gộp cả khoản vay hợp vốn vào 1 TCTD. Dư nợ hợp vốn phải phân bổ theo `TyLeThamGiaTCTD[]` vào đúng dòng `DuNoHienTai` của từng TCTD tham gia trước khi tính `HanMucToiDa`/`DuDiaConLai` — không cộng dồn 2 lần (1 lần ở dòng hợp vốn, 1 lần ở dòng TCTD riêng).

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/cfo/credit-limits?periodId=` |
| GET | `/settings/cfo/credit-limit-params` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa cấu hình TCTD | *"Chưa có danh sách TCTD. [Cấu hình SET-CFO-03]"* |
| Vượt hạn mức | *"Dư nợ vượt hạn mức tính toán — rà soát với NH trước khi vay thêm."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CFO05-01 | 4 TCTD, 1 NH ≥ 90% hạn mức | Mở màn | Banner cảnh báo NH đó |
| UAT-CFO05-02 | Đổi % hạn mức ở SET-CFO-03 | Reload | HanMucToiDa mọi NH tính lại |
| UAT-CFO05-03 | RevGrowth > SGR ở CFO-01 | Click banner | Điều hướng đúng MAIN-CFO-05 |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Chart dư nợ theo kỳ (line) | P2 | UX |
| 2 | **Import hạn mức thực tế NH cấp (khác trần lý thuyết)** | **P0 — nâng mức** | Phát hiện Enterprise UI Refactor 19/07/2026 (xem dưới) — đây không còn là "nice-to-have" mà là khoảng trống làm mất giá trị chính của màn |
| 3 | ~~Vay hợp vốn (Syndicated Loan)~~ | ✅ Done | Thêm 2026-07-18 (Screen Ecosystem Design) — cột `LoaiKhoanVay` + dòng hợp vốn phân bổ theo `TyLeThamGiaTCTD[]`, đóng gap `legacy frs002` (huy động vốn hợp vốn) mà MASTER.md §5.3 từng ghi "chưa cover" |

**Đã đóng:** Backport từ artifact thiết kế trước (nội dung đã qua rà soát định tính — VB-11 Điều 136, lộ trình 14%→10%/2029).

**Sửa 19/07/2026 (Enterprise UI Refactor) — phát hiện lệch số liệu nghiêm trọng, đã sửa số nhưng
để lộ vấn đề thiết kế lớn hơn cần BA quyết định:**

`VonTuCoNH` (Vốn tự có NH, nguồn tham chiếu công bố NHNN/BCTC ngân hàng) trong `index.html` trước
đó không khớp công thức `HanMucToiDa = VonTuCoNH × TyLeHanMucApDung` — số hiển thị `HanMucToiDa`
(80,4 tỷ cho VCB) chỉ đúng nếu `VonTuCoNH` ≈ 670 tỷ, trong khi số hiển thị thật là 142.000 tỷ. Đối
chiếu `SET-CFO-03` (nguồn cấu hình chính thức, ghi rõ "feed MAIN-CFO-05") xác nhận **142.000 tỷ mới
là số đúng** — SET-CFO-03 tự tính `HanMucToiDa` = 17.040 tỷ hoàn toàn khớp công thức. Đã sửa lại
`index.html` theo đúng SET-CFO-03 (17.040 tỷ, không phải 80,4 tỷ).

**Hệ quả lộ ra:** với dư nợ thật của DN (Tổng dư nợ 186,5 tỷ, Tổng tài sản 420 tỷ theo
`MAIN-DATA-02`), tỷ lệ dùng trần VB-11 Điều 136 thực tế chỉ **~0,4%** ở mọi NH — không có NH nào
"gần chạm hạn mức" như banner gốc mô tả (từng ghi "Vietcombank 88%"). Về bản chất tài chính, trần
Điều 136 (giới hạn rủi ro tập trung 1 khách hàng của NGÂN HÀNG, tính theo vốn tự có NH ở quy mô
hàng chục nghìn tỷ) **không phải ràng buộc thực tế** đối với DN quy mô vừa/nhỏ như DN demo này —
NH sẽ giới hạn cấp tín dụng bởi thẩm định tín dụng riêng (dòng tiền, tài sản đảm bảo, xếp hạng nội
bộ), không phải bởi trần pháp lý này. Đã sửa banner/KPI cho khớp số liệu đúng (không còn "gần chạm
hạn mức"), nhưng **giá trị quyết định gốc của màn** ("nên vay thêm ở NH nào") gắn với threshold sai
loại — cần BA xác nhận hướng: (a) giữ màn theo dõi trần VB-11 đúng bản chất (cảnh báo tuân thủ pháp
lý, ít khi kích hoạt với DN quy mô này — vẫn có giá trị nếu DN tăng trưởng lớn/vay hợp vốn nhiều
NH), hoặc (b) bổ sung field mới "Hạn mức tín dụng NH thực tế đã cấp/thoả thuận" (khác trần lý
thuyết VB-11) làm chỉ số chính cho quyết định "còn vay thêm được bao nhiêu" — đây là field mới,
không tự thêm nếu chưa xác nhận.

**Sửa 19/07/2026 (Prototype Refactor — CFO first):** `index.html` không có bất kỳ `<script>` nào —
CTA chính "Đề xuất phương án huy động thêm" (đúng luồng demo chính của màn theo user story) bấm
không phản hồi gì. Đã thêm panel đề xuất toggle được (xếp hạng 4 NH theo Dư địa còn lại, kèm cảnh
báo rõ đây là trần lý thuyết không phải khả năng duyệt thực tế — nhất quán với hệ quả (a)/(b) ở trên,
không tự chọn hướng nào) và "Xuất Excel" phản hồi bằng thông báo minh hoạ. Không đụng tới quyết định
BA (a)/(b) còn mở.

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- SET-CFO-03: [SET-CFO-03.md](../SET-CFO-03/)
- MAIN-CFO-08 (EFN, nguồn banner huy động vốn): [MAIN-CFO-08.md](../MAIN-CFO-08/)
- MAIN-CFO-01 (SGR nguồn deep-link): [MAIN-CFO-01.md](../MAIN-CFO-01/)
