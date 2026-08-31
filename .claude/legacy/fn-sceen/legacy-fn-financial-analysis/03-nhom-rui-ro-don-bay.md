# fn-rsk — Nhóm Rủi ro & Đòn bẩy

> Đọc [00-khung-phap-ly.md](./00-khung-phap-ly.md) trước. File này là PHẦN 2.
> **Nhóm nhiều ràng buộc pháp lý nhất** — mọi công thức phải phản ánh đúng luật VN, không áp máy móc công thức RWJ.

## PHẦN 1 — Văn bản liên quan (tham chiếu)

| Mã | Số hạng/ngưỡng bị chi phối |
|---|---|
| VB-05 | `Tc` trong WACC sơ bộ & lá chắn thuế APV |
| VB-06 | Trần lãi vay 30% EBITDA → APV, WACC; phần vượt chuyển tối đa 5 kỳ |
| VB-10 | Ngưỡng tham chiếu D/E = 3 (điều kiện xét vượt hạn mức) |
| VB-11 | Hạn mức tín dụng theo NH (14%→10% vốn tự có, lộ trình đến 2029) |
| VB-12 | Điều kiện phát hành trái phiếu riêng lẻ |
| VB-13 | Điều kiện IPO / chào bán CK |
| VB-14 | Định nghĩa mất khả năng thanh toán (nợ quá hạn >3 tháng); Điều 87 phục hồi KD |
| VB-16 | Điều kiện mua cổ phiếu quỹ |
| VB-17 | Đối tác phái sinh ngoại hối phải là TCTD được cấp phép |
| VB-18 | Rẽ nhánh thuê tài chính vs thuê hoạt động |

---

## PHẦN 2 — Thiết kế màn

## frs001 — Đòn bẩy & Cấu trúc vốn

### `frs001/a` (MAIN)

| Tab | Nội dung / Công thức | Chương | Tham chiếu |
|---|---|---|---|
| DFL / DCL | DFL = EBIT/(EBIT − Lãi vay); DCL = DOL × DFL | Ch.15-16 | — |
| Hòa vốn EBIT-EPS | So sánh tăng vốn cổ phần vs vay nợ | Ch.15 | — |
| Cơ cấu Nợ/VCSH + WACC sơ bộ | D/E; WACC ≈ (E/V)·ROE mục tiêu + (D/V)·Rd·(1−20%); tham chiếu D/E ngành; ghi chú **tín hiệu thị trường (Signaling)** khi đòn bẩy đổi đột ngột | Ch.14-16 | **VB-10** (D/E≤3) |
| Trần lãi vay | Lãi vay được trừ = min(Lãi vay thực tế, **30% × EBITDA**); phần vượt chuyển tối đa 5 kỳ; thanh đo mức sử dụng trần | Ch.16 | **VB-06** |
| Định giá DN có đòn bẩy (APV) | APV = NPV(không đòn bẩy) + PV(lá chắn thuế, **giới hạn theo trần & độ trễ chuyển kỳ**) | Ch.17 | **VB-06** |

**Ràng buộc pháp lý cứng:** lá chắn thuế trong APV **chỉ tính trên phần lãi vay ≤ 30% EBITDA** (VB-06). Phần vượt không có lá chắn ở kỳ hiện tại, chuyển tối đa 5 kỳ. WACC sơ bộ dùng (1−20%) là **giá trị mặc định gợi ý** — nếu DN có ưu đãi thuế, lấy Tc thực từ fst002/b.

### `frs001/b` — Setting: Ngưỡng D/E · TIE · DOL/DFL
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Ngưỡng cảnh báo D/E | Đèn Đòn bẩy (Dashboard), tab Cơ cấu vốn | `nts-number-editor` — mặc định **2,0** (mức cảnh báo), dưới mốc pháp lý VB-10 | > 0 |
| Ngưỡng cảnh báo TIE tối thiểu | Tab DFL/DCL | `nts-number-editor` (×) — mặc định **2,5** | > 0 |
| Ngưỡng cảnh báo DOL, DFL | Tab DFL/DCL | 2× `nts-number-editor` — mặc định **1,5** mỗi chỉ số | > 0 |
| D/E tham chiếu ngành | Tab Cơ cấu Nợ/VCSH | `nts-number-editor` — mặc định **1,2** (dữ liệu ngành, cập nhật định kỳ) | > 0 |
| Mốc **D/E = 3** | Cảnh báo điều kiện vượt hạn mức tín dụng | `nts-number-editor` — mặc định **3,0**, **VB-10** (từ 2018) | chỉ đổi khi có văn bản thay thế QĐ13, ghi log audit |

### `frs001/c` — Setting: Trần lãi vay NĐ132
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Bật/tắt áp dụng trần | Tab Trần lãi vay, APV, WACC | `nts-checkbox` — mặc định **bật** | — |
| Khai báo **có giao dịch liên kết** hay không | Điều kiện áp trần (chỉ DN có GDLK) | `nts-checkbox` — mặc định **tắt** (chưa khai báo GDLK) | — |
| Chọn phiên bản: **NĐ132/2020** hay **NĐ20/2025** | Cách xác định EBITDA tính thuế | `nts-combo-box` — mặc định tự chọn theo ngày hiệu lực hiện hành | required |
| Số kỳ chuyển phần lãi vượt | APV, chuyển kỳ | `nts-number-editor` (số nguyên) — mặc định **5** | 1–5 (trần pháp lý VB-06) |

---

## frs002 — Huy động vốn & Cổ tức

### `frs002/a` (MAIN)

| Tab | Nội dung / Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Chính sách cổ tức phần dư | Cổ tức = LN − (Vốn CSH cần cho dự án NPV+ × tỷ trọng VCSH mục tiêu) | Ch.18 | — |
| Mua lại cổ phần vs Cổ tức tiền mặt | So sánh tác động giá CP, EPS sau mua lại | Ch.18 | **VB-16** |
| Kế hoạch huy động vốn dài hạn | Vay / phát hành CP / trái phiếu | Ch.14,19-20 | **VB-12** |
| Vay hợp vốn (Syndicated Loan) | Nhiều NH cùng tài trợ 1 khoản vay lớn | Ch.20 | **VB-11** |
| Khoản vay & lịch trả nợ | Toàn bộ khoản vay hiện có (nguồn cho cảnh báo nợ quá hạn) | Ch.20 | VB-14 (feed) |
| Hạn mức tín dụng theo ngân hàng | Vay tối đa 1 NH = %(mốc) × vốn tự có NH — **ràng buộc cứng** khi lập kế hoạch tài trợ | — | **VB-11** |
| Phát hành chứng khoán | IPO, chào bán quyền mua | Ch.19 | **VB-13** |

**Ràng buộc pháp lý cứng:** trước khi màn đề xuất phương án tài trợ dự án, kiểm tra tổng vay từ mỗi NH **không vượt** %(theo mốc Đ.136) × vốn tự có NH đó (VB-11). Phát hành trái phiếu/IPO/mua CP quỹ chỉ mở khi thỏa **điều kiện tiên quyết** VB-12/13/16.

### `frs002/b` — Setting: Hạn mức tín dụng theo ngân hàng
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Danh sách NH + vốn tự có từng NH | Trần vay mỗi NH | `nts-grid` editable (cột: Tên NH, Vốn tự có) — cập nhật định kỳ | vốn tự có > 0 |
| **% giới hạn theo mốc lộ trình** (14%…10%) | Ràng buộc tài trợ | **Time-series** — `nts-grid` read-only (cột: Năm 2024–2029, %) + tự chọn dòng theo năm hiện tại; đủ dữ liệu để vẽ đường lộ trình giảm dần — **VB-11** | required |
| % nhóm khách hàng liên quan (23%…15%) | Ràng buộc nhóm | **Time-series** — `nts-grid` read-only (cột: Năm 2024–2029, %) — VB-11 | required |

### `frs002/c` — Setting: Điều kiện phát hành vốn
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Điều kiện phát hành trái phiếu riêng lẻ (tài chính lành mạnh, xếp hạng tín nhiệm) | Mở/khóa phương án trái phiếu | `nts-checkbox` nhóm điều kiện — mặc định tắt (chưa xác nhận đạt) — **VB-12** | tất cả điều kiện phải tick mới mở tab |
| Điều kiện IPO / chào bán ra công chúng | Mở/khóa phát hành CK | `nts-checkbox` nhóm điều kiện — **VB-13** | nt |
| Điều kiện mua cổ phiếu quỹ | Mở/khóa tab Mua lại CP | `nts-checkbox` nhóm điều kiện — **VB-16** | nt |

---

## frs003 — Phòng ngừa rủi ro tỷ giá

### `frs003/a` (MAIN)

| Tab | Nội dung / Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Hợp đồng kỳ hạn ngoại hối | Đặt lệnh phòng ngừa tỷ giá | Ch.25 | **VB-17** |
| Rủi ro tỷ giá theo dòng tiền XNK | Khe hở ngoại tệ (FX gap) | Ch.31 | — |
| Thuê vs Mua tài sản | So sánh dòng tiền sau thuế; **rẽ nhánh theo thuê tài chính / thuê hoạt động** | Ch.21 | **VB-18** |
| Danh mục hợp đồng phái sinh | Ghi nhận kỳ hạn/hoán đổi đã ký | Ch.25 | **VB-17** |

**Ràng buộc pháp lý:** chỉ cho chọn **đối tác là TCTD được NHNN cấp phép** (VB-17). Màn Thuê vs Mua **rẽ nhánh công thức** hoàn toàn theo phân loại VAS (VB-18) — chọn sai loại → dòng tiền sau thuế sai.

### `frs003/b` — Setting: Tỷ giá & đối tác phái sinh
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Nguồn tỷ giá (NHNN / NH giao dịch) | FX gap, định giá kỳ hạn | `nts-combo-box` (NHNN \| NH cụ thể) | required |
| **Danh sách TCTD được cấp phép** phái sinh | Giới hạn đối tác hợp lệ | `nts-grid-list` chọn từ danh mục NHNN công bố — **VB-17** | tối thiểu 1 TCTD |
| Phân loại hợp đồng thuê: **tài chính / hoạt động** | Rẽ nhánh công thức Thuê vs Mua | `nts-radio-box-group` (Thuê TC \| Thuê HĐ) — **VB-18** | required, theo từng hợp đồng |

---

## frs004 — Cảnh báo tài chính

### `frs004/a` (MAIN)

| Tab | Nội dung / Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Cảnh báo kiệt quệ tài chính | **Altman Z'** = 0,717·X1 + 0,847·X2 + 3,107·X3 + 0,420·X4 + 0,998·X5 (bản sổ sách, DN chưa niêm yết) | Ch.16,30 | VB-14 |
| Phương án thỏa thuận với chủ nợ | Workout — ngoài tòa, nhanh, ít tốn kém | Ch.17 | — |
| Thủ tục phục hồi hoạt động KD | Thủ tục chính thức qua tòa án | Ch.17,30 | **VB-14 Điều 87** |

**Hai lớp cảnh báo độc lập:**
- **Lớp 1 (định lượng):** điểm Altman Z' vs vùng an toàn/xám/nguy hiểm.
- **Lớp 2 (pháp lý cứng):** kích hoạt khi có khoản nợ (từ frs002 tab Khoản vay) **quá hạn > 3 tháng** — định nghĩa mất khả năng thanh toán theo VB-14. Lớp 2 bật **độc lập** với Z'.

### `frs004/b` — Setting: Ngưỡng cảnh báo phá sản
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Ngưỡng vùng Z' (an toàn ≥ / nguy hiểm <) | Lớp 1 | 2× `nts-number-editor` — mặc định **2,6** (an toàn) / **1,1** (nguy hiểm), chuẩn Altman Z'' | an toàn > nguy hiểm |
| **Số ngày quá hạn kích hoạt Lớp 2** | Lớp 2 | `nts-number-editor` (ngày, số nguyên) — mặc định **90** (≈3 tháng) — **VB-14** | không đổi tùy tiện — cảnh báo xác nhận nếu sửa khác 90 |
| Nguồn dữ liệu nợ đến hạn | Lớp 2 | *(không field riêng)* — đọc từ `frs002` tab Khoản vay & lịch trả nợ | — |
