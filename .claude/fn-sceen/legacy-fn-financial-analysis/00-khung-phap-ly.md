# PHẦN 1 — KHUNG LOGIC PHÁP LÝ TOÀN HỆ THỐNG

> **Bắt buộc đọc trước mọi thiết kế màn** (theo skill Pháp lý → Màn hình). Mỗi văn bản gán mã **VB-xx** để PHẦN 2 (các file thiết kế màn) tham chiếu ngược, không lặp lại chi tiết.
> Nguyên tắc giám sát: **cấp văn bản càng thấp càng đổi nhanh** (Thông tư > Nghị định > Luật) → tham số của các văn bản cấp thấp phải để ở màn Setting có ngày hiệu lực.

---

## Bảng tra nhanh mã văn bản

| Mã | Văn bản | Cấp | Màn chịu chi phối |
|---|---|---|---|
| VB-01 | TT 200/2014/TT-BTC | Thông tư | frp001, fse001 |
| VB-02 | TT 133/2016/TT-BTC | Thông tư | frp001, fse001 |
| VB-03 | Luật Kế toán 2015 (88/2015/QH13) | Luật | fse001, fse002 |
| VB-04 | Luật Kiểm toán độc lập 2011 (67/2011/QH12) | Luật | fse002 (hồ sơ kiểm toán) |
| VB-05 | Luật Thuế TNDN (hiện hành) | Luật | fst002/003, frs001 |
| VB-06 | NĐ 132/2020/NĐ-CP (sửa NĐ 20/2025) | Nghị định | frs001, fst002/003 |
| VB-07 | Luật Thuế GTGT (hiện hành) | Luật | frp002 (dòng tiền) |
| VB-08 | Luật Thuế TNCN (109/2025/QH15) | Luật | (gián tiếp – gross-up lương) |
| VB-09 | Luật Quản lý thuế 2019 (38/2019/QH14) | Luật | fov001 (lịch tuân thủ) |
| VB-10 | QĐ 13/2018/QĐ-TTg | Quyết định | frs001 (D/E≤3) |
| VB-11 | Luật Các TCTD 2024 (32/2024/QH15) Đ.136 | Luật | frs002 |
| VB-12 | NĐ 65/2022/NĐ-CP (sửa NĐ 153/2020) | Nghị định | frs002 (trái phiếu) |
| VB-13 | Luật Chứng khoán 2019 (54/2019/QH14) | Luật | frs002 (phát hành CK) |
| VB-14 | Luật Phá sản 2014 (51/2014/QH13) | Luật | frs004 |
| VB-15 | Luật Cạnh tranh 2018 (23/2018/QH14) | Luật | fst004 (M&A) |
| VB-16 | Luật Doanh nghiệp 2020 (59/2020/QH14) | Luật | frs002 (mua CP quỹ) |
| VB-17 | TT NHNN về phái sinh ngoại hối | Thông tư | frs003 |
| VB-18 | Chuẩn mực kế toán VN về thuê tài sản (VAS) | Chuẩn mực | frs003 (Thuê vs Mua) |

---

## NHÓM 1 — Kế toán & Báo cáo tài chính

### VB-01 · Thông tư 200/2014/TT-BTC
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Thông tư — Bộ Tài chính |
| Ngày ban hành / hiệu lực | 22/12/2014 / **01/01/2015** |
| Nội dung cốt lõi | Chế độ kế toán DN quy mô lớn — biểu mẫu B01-DN (CĐKT), B02-DN (KQKD), B03-DN (LCTT), B09-DN (Thuyết minh) |
| Quan hệ văn bản | **Song song** với VB-02 (không phải sửa đổi) — DN chọn 1 trong 2 |
| Lịch sử áp dụng | 01/01/2015 – nay, chưa thay thế toàn bộ |
| Ảnh hưởng công thức | Quyết định **cấu trúc mã số dòng** của 4 báo cáo → mọi công thức tỷ số (thanh khoản, DuPont, đòn bẩy…) tham chiếu đúng mã số dòng mẫu này |

### VB-02 · Thông tư 133/2016/TT-BTC
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Thông tư — Bộ Tài chính |
| Ngày ban hành / hiệu lực | 26/08/2016 / **01/01/2017** |
| Nội dung cốt lõi | Chế độ kế toán rút gọn cho DN nhỏ & vừa — biểu mẫu B01a/B01b-DNN |
| Quan hệ văn bản | **Song song** với VB-01 |
| Lịch sử áp dụng | 01/01/2017 – nay |
| Ảnh hưởng công thức | Nếu DN chọn chế độ này, **mã số dòng khác VB-01** → hệ thống phải map lại biểu mẫu tại Setting (fse001/b) trước khi tính tỷ số |

### VB-03 · Luật Kế toán 2015 (88/2015/QH13)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Ngày ban hành / hiệu lực | 20/11/2015 / **01/01/2017** |
| Nội dung cốt lõi | Nguyên tắc ghi sổ, chứng từ, lưu trữ, trách nhiệm người làm kế toán, kiểm soát nội bộ |
| Quan hệ văn bản | Văn bản **nền**, được VB-01/VB-02 hướng dẫn thi hành |
| Lịch sử áp dụng | 2017 – nay |
| Ảnh hưởng công thức | Không vào công thức trực tiếp — quy định **tính hợp lệ dữ liệu đầu vào** (nhật ký phê duyệt, audit trail → fse002/b) |

### VB-04 · Luật Kiểm toán độc lập 2011 (67/2011/QH12)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Ngày ban hành / hiệu lực | 29/03/2011 / **01/01/2012** |
| Nội dung cốt lõi | Điều kiện, đối tượng **bắt buộc kiểm toán độc lập**, trách nhiệm cung cấp hồ sơ |
| Quan hệ văn bản | Văn bản nền cho hoạt động kiểm toán |
| Lịch sử áp dụng | Chưa thay thế toàn bộ |
| Ảnh hưởng công thức | Không vào công thức — yêu cầu **chuẩn bị hồ sơ** (audit trail) |

---

## NHÓM 2 — Thuế

### VB-05 · Luật Thuế Thu nhập doanh nghiệp (hiện hành)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Ngày hiệu lực | Thuế suất phổ thông **20% từ 2016** |
| Nội dung cốt lõi | Thuế suất TNDN phổ thông 20%; **ưu đãi theo ngành/địa bàn** (có thể 10–17%) |
| Quan hệ văn bản | Được hướng dẫn bởi các NĐ/TT về ưu đãi đầu tư |
| Lịch sử áp dụng | 25% (trước 2014) → 22% (2014–2015) → **20% (từ 2016)** |
| Ảnh hưởng công thức | Biến **`Tc`** trong: WACC = (E/V)Re + (D/V)Rd(1−Tc); Hamada (lever/unlever Beta); dòng tiền sau thuế NPV. **Không mặc định 20%** nếu DN có ưu đãi (chọn tại fst002/b) |

### VB-06 · Nghị định 132/2020/NĐ-CP (sửa bởi NĐ 20/2025/NĐ-CP)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Nghị định — Chính phủ (hướng dẫn Luật Thuế TNDN & Luật QLT) |
| Ngày ban hành / hiệu lực | 05/11/2020 / **20/12/2020** (bản gốc) |
| Nội dung cốt lõi | **Trần chi phí lãi vay được trừ = 30% EBITDA** (DN có giao dịch liên kết); phần vượt **chuyển tối đa 5 kỳ** tính thuế tiếp theo |
| Quan hệ văn bản | **Sửa đổi một phần** bởi NĐ 20/2025 (điều chỉnh phạm vi & cách xác định EBITDA tính thuế) — không thay thế toàn bộ |
| Lịch sử áp dụng | Trước 20/12/2020: không có trần → 20/12/2020 – nay: trần 30% (bản NĐ20/2025 áp dụng từ hiệu lực của nó) |
| Ảnh hưởng công thức | Số hạng **chi phí nợ sau thuế** trong WACC: chỉ phần lãi vay ≤ 30% EBITDA được nhân (1−Tc), phần vượt tính nguyên Rd (không lá chắn thuế). Trực tiếp đổi **PV(lá chắn thuế) trong APV** và điều kiện dòng tiền trong **Monte Carlo** (tính lại trần mỗi vòng lặp) |

### VB-07 · Luật Thuế Giá trị gia tăng (hiện hành)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Nội dung cốt lõi | Thuế suất GTGT (0%/5%/10%), nguyên tắc khấu trừ đầu vào–đầu ra |
| Quan hệ văn bản | Hướng dẫn bởi các TT Bộ Tài chính |
| Ảnh hưởng công thức | Không vào công thức phân tích — ảnh hưởng **dòng tiền thực thu/chi (CFO)** ở frp002 |

### VB-08 · Luật Thuế Thu nhập cá nhân (109/2025/QH15)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Ngày hiệu lực | **Từ kỳ tính thuế 2026** (thay thế luật TNCN cũ) |
| Nội dung cốt lõi | Giảm trừ gia cảnh: bản thân 15,5 tr/tháng, phụ thuộc 6,2 tr/tháng; biểu lũy tiến **7 → 5 bậc** (5%–35%); cá nhân không cư trú 20% cố định |
| Quan hệ văn bản | **Thay thế toàn bộ** luật TNCN cũ |
| Lịch sử áp dụng | Biểu 7 bậc (trước 2026) → **biểu 5 bậc (từ 2026)** |
| Ảnh hưởng công thức | Không vào công thức tài chính cấp cao (WACC/NPV); ảnh hưởng **dòng tiền chi lương thực trả** nếu công ty gross-up thuế (ngoài phạm vi lõi, ghi chú) |

### VB-09 · Luật Quản lý thuế 2019 (38/2019/QH14)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Ngày ban hành / hiệu lực | 13/06/2019 / **01/07/2020** |
| Nội dung cốt lõi | Nguyên tắc kê khai, nộp thuế, xử lý vi phạm, **thời hạn nộp báo cáo** |
| Ảnh hưởng công thức | Không vào công thức — quy định **lịch tuân thủ** (nhắc hạn nộp ở Trung tâm thông báo fov001) |

---

## NHÓM 3 — Cấu trúc vốn, Tín dụng & Ngân hàng

### VB-10 · Quyết định 13/2018/QĐ-TTg
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Quyết định — Thủ tướng Chính phủ |
| Ngày hiệu lực | 2018 |
| Nội dung cốt lõi | Điều kiện TCTD xét **cấp tín dụng vượt giới hạn** — một điều kiện: hệ số nợ phải trả **không quá 3 lần VCSH** |
| Quan hệ văn bản | Văn bản hướng dẫn riêng, không sửa đổi văn bản khác |
| Lịch sử áp dụng | 2018 – nay, chưa ghi nhận sửa đổi |
| Ảnh hưởng công thức | Ngưỡng tham chiếu **D/E = 3** ở frs001 (tab Cơ cấu Nợ/VCSH) — là **điều kiện xét vượt hạn mức**, không bắt buộc mọi DN |

### VB-11 · Luật Các tổ chức tín dụng 2024 (32/2024/QH15), Điều 136
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Ngày hiệu lực | **01/07/2024** |
| Nội dung cốt lõi | Giới hạn cấp tín dụng 1 TCTD cho 1 khách hàng: **giảm dần 14% → 10% vốn tự có (đến 2029)**; nhóm khách hàng liên quan: 23% → 15% |
| Quan hệ văn bản | **Thay thế** Luật Các TCTD 2010 |
| Lịch sử áp dụng | **Lộ trình nhiều mốc** 2024 → 2029 — không phải 1 con số cố định |
| Ảnh hưởng công thức | Ràng buộc cứng: vay tối đa từ 1 NH = %(theo mốc thời gian) × vốn tự có NH đó → kiểm tra khả thi giả định tài trợ trong NPV/IRR. Setting frs002/b phải cho **chọn % theo mốc** |

### VB-12 · Nghị định 65/2022/NĐ-CP (sửa NĐ 153/2020/NĐ-CP)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Nghị định — Chính phủ |
| Ngày ban hành / hiệu lực | 16/09/2022 |
| Nội dung cốt lõi | Điều kiện **phát hành trái phiếu DN riêng lẻ** — tình hình tài chính lành mạnh, xếp hạng tín nhiệm (một số trường hợp) |
| Quan hệ văn bản | **Sửa đổi** NĐ 153/2020/NĐ-CP |
| Ảnh hưởng công thức | **Điều kiện tiên quyết** trước khi frs002 (tab KH huy động vốn) đề xuất phương án trái phiếu |

---

## NHÓM 4 — Chứng khoán, Phá sản, Cạnh tranh, Doanh nghiệp

### VB-13 · Luật Chứng khoán 2019 (54/2019/QH14)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Ngày ban hành / hiệu lực | 26/11/2019 / **01/01/2021** |
| Nội dung cốt lõi | Điều kiện **chào bán ra công chúng (IPO)**, chào bán riêng lẻ, nghĩa vụ công bố thông tin |
| Ảnh hưởng công thức | **Điều kiện tiên quyết** màn Phát hành chứng khoán (frs002) — không vào công thức định giá |

### VB-14 · Luật Phá sản 2014 (51/2014/QH13)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Ngày ban hành / hiệu lực | 19/06/2014 / **01/01/2015** |
| Nội dung cốt lõi | Định nghĩa **mất khả năng thanh toán** (không trả nợ trong **3 tháng** kể từ ngày đến hạn); thủ tục phá sản; **Điều 87** — thủ tục phục hồi hoạt động KD (thay thanh lý) |
| Ảnh hưởng công thức | Định nghĩa pháp lý cứng làm **Lớp cảnh báo 2** (độc lập điểm Altman Z') ở frs004 — kích hoạt khi có khoản nợ (từ frs002) **quá hạn > 3 tháng** |

### VB-15 · Luật Cạnh tranh 2018 (23/2018/QH14)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Ngày ban hành / hiệu lực | 12/06/2018 / **01/07/2019** |
| Nội dung cốt lõi | **Ngưỡng thông báo tập trung kinh tế** bắt buộc (thị phần kết hợp, tổng tài sản, tổng doanh thu) khi M&A |
| Ảnh hưởng công thức | Nếu thương vụ vượt ngưỡng → **cộng chi phí/độ trễ xin phép vào dòng tiền ra** màn Định giá M&A (fst004), không chỉ ghi chú định tính |

### VB-16 · Luật Doanh nghiệp 2020 (59/2020/QH14)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật — Quốc hội |
| Ngày ban hành / hiệu lực | 17/06/2020 / **01/01/2021** |
| Nội dung cốt lõi | Điều kiện **mua lại cổ phần (cổ phiếu quỹ)**, nghĩa vụ báo cáo định kỳ, quản lý con dấu/giấy phép |
| Ảnh hưởng công thức | **Điều kiện tiên quyết** màn Mua lại cổ phần vs Cổ tức tiền mặt (frs002) |

---

## NHÓM 5 — Ngoại hối & Kế toán chuyên biệt

### VB-17 · Thông tư NHNN về giao dịch phái sinh ngoại hối
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Thông tư — Ngân hàng Nhà nước |
| Nội dung cốt lõi | DN chỉ được giao dịch **kỳ hạn/hoán đổi ngoại tệ qua TCTD được NHNN cấp phép** |
| Ảnh hưởng công thức | Không vào công thức định giá phái sinh — **giới hạn đối tác giao dịch hợp lệ** ở frs003 (Setting /b liệt kê TCTD cấp phép) |

### VB-18 · Chuẩn mực kế toán VN về thuê tài sản (VAS)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Chuẩn mực kế toán (VAS) — Bộ Tài chính |
| Nội dung cốt lõi | Phân loại **thuê tài chính** (vốn hóa thành tài sản + nợ) vs **thuê hoạt động** (hạch toán thẳng chi phí) |
| Ảnh hưởng công thức | Quyết định **công thức nào áp dụng** ở màn Thuê vs Mua (frs003) — **rẽ nhánh hoàn toàn khác** về dòng tiền sau thuế |

---

## Bảng ổn định theo cấp văn bản (nguyên tắc giám sát)

| Cấp | Số VB | Tần suất đổi | Hệ quả thiết kế |
|---|---|---|---|
| Luật | 10 (VB-03,04,05,07,08,09,11,13,14,15,16) | Thấp — trừ **Luật TNCN đổi toàn bộ 2025→2026** | Tham số ít đổi, vẫn để field có ngày hiệu lực |
| Nghị định | 2 (VB-06, VB-12) | Trung bình–Cao — NĐ132 đã sửa 1 lần/5 năm | **Bắt buộc** Setting chọn phiên bản NĐ theo ngày hiệu lực |
| Quyết định/Thông tư/Chuẩn mực | 6 (VB-01,02,10,17,18…) | Thấp–Trung bình; nhóm Thông tư nói chung đổi nhanh nhất | Map biểu mẫu + tham số ở Setting, không hard-code |

---

*Hết PHẦN 1. Các file thiết kế màn (PHẦN 2) chỉ tham chiếu mã VB-xx, không lặp lại chi tiết ở đây.*
