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
| VB-19 | Điều 107 Luật Các TCTD 2024 + TT 21/2024/TT-NHNN | Luật + Thông tư | TBD — Phần 2 chưa thiết kế (Tài trợ thương mại XNK) |
| VB-20 | TT 61/2024/TT-NHNN | Thông tư | TBD — Phần 2 chưa thiết kế (Tài trợ thương mại XNK) |
| VB-21 | TT 20/2024/TT-NHNN | Thông tư | TBD — Phần 2 chưa thiết kế (Tài trợ thương mại XNK) |
| VB-22 | TT 99/2025/TT-BTC (thay thế TT 200/2014) | Thông tư | SET-SYS-01, SET-DATA-02 (47-màn mới) — **thay thế VB-01 cho DN lớn từ FY2026** |
| VB-23 | TT 11/2021/TT-NHNN (phân loại nợ, trích lập dự phòng) | Thông tư | CREDIT_RISK #260–263 (nếu dùng để tự ước tính xếp hạng nợ nội bộ NH) — chưa gắn màn nào |
| VB-24 | NĐ 06/2022/NĐ-CP (sửa NĐ 119/2025) + Luật BVMT 2020 Đ.139 | Nghị định + Luật | ESG_CARBON #296–305 — chưa gắn màn nào, hiện Out of scope |

---

## NHÓM 1 — Kế toán & Báo cáo tài chính

### VB-01 · Thông tư 200/2014/TT-BTC
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Thông tư — Bộ Tài chính |
| Ngày ban hành / hiệu lực | 22/12/2014 / **01/01/2015** |
| Nội dung cốt lõi | Chế độ kế toán DN quy mô lớn — biểu mẫu B01-DN (CĐKT), B02-DN (KQKD), B03-DN (LCTT), B09-DN (Thuyết minh) |
| Quan hệ văn bản | **Song song** với VB-02 (không phải sửa đổi) — DN chọn 1 trong 2. **⚠ Bị thay thế bởi VB-22 (TT 99/2025/TT-BTC) cho DN lớn từ năm tài chính 2026** |
| Lịch sử áp dụng | 01/01/2015 – **31/12/2025** cho DN lớn (từ 01/01/2026 dùng VB-22); DN không thuộc diện áp dụng VB-22 vẫn dùng VB-01 |
| Ảnh hưởng công thức | Quyết định **cấu trúc mã số dòng** của 4 báo cáo → mọi công thức tỷ số (thanh khoản, DuPont, đòn bẩy…) tham chiếu đúng mã số dòng mẫu này. **Mock `SET-SYS-01` đã có sẵn lựa chọn TT200/133/99 — trước bản cập nhật này khung pháp lý chưa ghi nhận TT99, xem VB-22** |

### VB-02 · Thông tư 133/2016/TT-BTC
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Thông tư — Bộ Tài chính |
| Ngày ban hành / hiệu lực | 26/08/2016 / **01/01/2017** |
| Nội dung cốt lõi | Chế độ kế toán rút gọn cho DN nhỏ & vừa — biểu mẫu B01a/B01b-DNN |
| Quan hệ văn bản | **Song song** với VB-01 |
| Lịch sử áp dụng | 01/01/2017 – nay |
| Ảnh hưởng công thức | Nếu DN chọn chế độ này, **mã số dòng khác VB-01** → hệ thống phải map lại biểu mẫu tại Setting (fse001/b) trước khi tính tỷ số |

### VB-22 · Thông tư 99/2025/TT-BTC (thay thế Thông tư 200/2014/TT-BTC)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Thông tư — Bộ Tài chính |
| Ngày ban hành / hiệu lực | 27/10/2025 / **01/01/2026** (áp dụng năm tài chính bắt đầu từ hoặc sau 01/01/2026) |
| Nội dung cốt lõi | Chế độ kế toán DN mới thay thế TT200/2014, TT75/2015 (sửa Đ.128 TT200), TT53/2016 (sửa TT200) và TT195/2012 (kế toán chủ đầu tư). Đổi phụ lục: chứng từ, hệ thống tài khoản, **42 mẫu sổ kế toán** (giảm từ 45 mẫu theo TT200), mẫu BCTC |
| Quan hệ văn bản | **Thay thế VB-01 (TT200/2014)** cho DN lớn từ FY2026 — VB-02 (TT133, DN nhỏ&vừa) **không đổi**, vẫn song song |
| Lịch sử áp dụng | Trước 01/01/2026: VB-01 (TT200) → **từ 01/01/2026: VB-22 (TT99)** cho DN thuộc diện lớn |
| Ảnh hưởng công thức | Cùng vai trò VB-01 — quyết định cấu trúc mã số dòng 4 báo cáo, nhưng biểu mẫu/mã dòng đổi theo phụ lục mới. Mock `SET-SYS-01`/`SET-DATA-02` đã cho chọn TT200/133/99 — **đúng hướng, cần đảm bảo mapping mã dòng TT99 được cập nhật riêng (khác TT200), không dùng chung 1 bảng map** |
| Nguồn tra cứu | Xác nhận qua tra cứu 16/07/2026 — amis.misa.vn, stc.bacninh.gov.vn (Sở Tài chính), dhtaxlaw.com.vn |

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
| Ảnh hưởng công thức | Biến **`Tc`** trong: WACC = (E/V)Re + (D/V)Rd(1−Tc); Hamada (lever/unlever Beta); dòng tiền sau thuế NPV. **Không mặc định 20%** nếu DN có ưu đãi (chọn tại fst002/b). **Cũng là căn cứ cho thuế TNDN từ chuyển nhượng vốn/cổ phần khi bên chuyển nhượng là tổ chức** (catalog `#201` Capital gains tax on sale — thu nhập tính thuế = giá chuyển nhượng − giá vốn − chi phí hợp lý, thuế suất 20% trừ khi có ưu đãi) — không cần văn bản riêng, cùng VB-05 |

### VB-06 · Nghị định 132/2020/NĐ-CP (sửa bởi NĐ 20/2025/NĐ-CP)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Nghị định — Chính phủ (hướng dẫn Luật Thuế TNDN & Luật QLT) |
| Ngày ban hành / hiệu lực | 05/11/2020 / **20/12/2020** (bản gốc) |
| Nội dung cốt lõi | **Trần chi phí lãi vay được trừ = 30% EBITDA** (DN có giao dịch liên kết, Điều 16); phần vượt **chuyển tối đa 5 kỳ** tính thuế tiếp theo. **Điều 13** cùng nghị định quy định 5 phương pháp xác định giá giao dịch liên kết, ưu tiên **PP1 — so sánh giá giao dịch liên kết với giá giao dịch độc lập tương đồng** (đặc tính sản phẩm, điều kiện hợp đồng, điều kiện kinh tế) |
| Quan hệ văn bản | **Sửa đổi một phần** bởi NĐ 20/2025 (điều chỉnh phạm vi & cách xác định EBITDA tính thuế) — không thay thế toàn bộ |
| Lịch sử áp dụng | Trước 20/12/2020: không có trần → 20/12/2020 – nay: trần 30% (bản NĐ20/2025 áp dụng từ hiệu lực của nó) |
| Ảnh hưởng công thức | Số hạng **chi phí nợ sau thuế** trong WACC: chỉ phần lãi vay ≤ 30% EBITDA được nhân (1−Tc), phần vượt tính nguyên Rd (không lá chắn thuế). Trực tiếp đổi **PV(lá chắn thuế) trong APV** và điều kiện dòng tiền trong **Monte Carlo** (tính lại trần mỗi vòng lặp). **Điều 13 (transfer pricing benchmark, catalog `#205` markup)** — riêng, không liên quan trần lãi vay Điều 16, dùng khi định giá giao dịch liên kết ngoài lãi vay (mua bán hàng hóa/dịch vụ nội bộ tập đoàn) — cùng VB-06, khác điều, không cần văn bản riêng |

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
| Ảnh hưởng công thức | Không vào công thức tài chính cấp cao (WACC/NPV); ảnh hưởng **dòng tiền chi lương thực trả** nếu công ty gross-up thuế (ngoài phạm vi lõi, ghi chú). **Cũng là căn cứ thuế TNCN chuyển nhượng vốn/cổ phần khi bên chuyển nhượng là cá nhân** (catalog `#201`) — cá nhân cư trú 20% trên thu nhập tính thuế (giá bán − giá vốn − chi phí hợp lý), cá nhân không cư trú 0,1% trên giá bán (không trừ giá vốn); miễn thuế nếu chuyển nhượng giữa các thành viên gia đình trực hệ — không cần văn bản riêng, cùng VB-08 |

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

### VB-23 · Thông tư 11/2021/TT-NHNN — Phân loại tài sản có, trích lập dự phòng rủi ro tại TCTD
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Thông tư — Ngân hàng Nhà nước |
| Ngày ban hành / hiệu lực | 30/07/2021 / **01/10/2021** |
| Nội dung cốt lõi | Nguyên tắc **phân loại nợ** (nhóm 1–5) và mức trích lập dự phòng rủi ro tín dụng của TCTD đối với khách hàng vay |
| Quan hệ văn bản | Vẫn là văn bản hiện hành tại thời điểm tra cứu (16/07/2026) — chưa tìm thấy văn bản thay thế toàn diện; **TT 24/2026/TT-NHNN chỉ sửa phạm vi cho quỹ tín dụng nhân dân/tổ chức tài chính vi mô**, không thay thế TT11/2021 cho TCTD nói chung — cần tra lại định kỳ vì nhóm Thông tư NHNN đổi nhanh |
| Ảnh hưởng công thức | Chỉ cần nếu dùng Merton/KMV PD-LGD-EAD (catalog `#260–263`) cho use-case **DN tự ước tính khả năng bị NH xếp nhóm nợ xấu** trước khi vay — hiện **chưa có màn nào trong 47-màn mock dùng use-case này**, giữ tham khảo |
| Nguồn tra cứu | Xác nhận qua tra cứu 16/07/2026 — div.gov.vn, thitruongtaichinhtiente.vn (chưa tìm được văn bản thay thế toàn diện, cần tra lại nếu triển khai thật) |

### VB-19 · Điều 107 Luật Các TCTD 2024 (32/2024/QH15) + Thông tư 21/2024/TT-NHNN — Thư tín dụng (L/C) là hình thức cấp tín dụng
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Luật (Quốc hội) + Thông tư hướng dẫn (Ngân hàng Nhà nước) |
| Ngày ban hành / hiệu lực | Luật: 01/07/2024. TT21/2024/TT-NHNN: ban hành 28/06/2024 — **chưa xác nhận được ngày hiệu lực riêng của TT21, cần tra cứu bổ sung trước khi đưa vào màn Setting** |
| Nội dung cốt lõi | Lần đầu tiên luật VN chính thức đưa **L/C (thư tín dụng) vào nhóm hình thức cấp tín dụng** (trước đó không có văn bản định nghĩa). TT21/2024 cụ thể hoá điều kiện cấp tín dụng, nội dung thỏa thuận cấp tín dụng, nguồn tiền thanh toán, biện pháp bảo đảm, cơ chế nhận nợ bắt buộc trong nghiệp vụ L/C |
| Quan hệ văn bản | Điều 107 **thay thế** Luật Các TCTD 2010 (không có quy định về L/C); TT21/2024/TT-NHNN là văn bản **hướng dẫn thi hành trực tiếp** |
| Lịch sử áp dụng | Trước 01/07/2024: chỉ dựa vào UCP 600 (tập quán thương mại quốc tế, không phải luật nội địa VN) → từ 01/07/2024: luật hoá chính thức |
| Ảnh hưởng công thức | L/C phải cộng vào **tổng dư nợ tín dụng** của DN khi tính hạn mức 1 khách hàng (liên hệ trực tiếp **VB-11 Điều 136**) — là cam kết ngoại bảng (off-balance-sheet), cần thể hiện trong màn thẩm định huy động vốn |

### VB-20 · Thông tư 61/2024/TT-NHNN — Bảo lãnh ngân hàng
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Thông tư — Ngân hàng Nhà nước |
| Ngày ban hành / hiệu lực | 31/12/2024 / **01/04/2025** |
| Nội dung cốt lõi | TCTD (bên bảo lãnh) cam kết thực hiện nghĩa vụ tài chính thay bên được bảo lãnh khi bên được bảo lãnh vi phạm cam kết đã thỏa thuận |
| Quan hệ văn bản | **Thay thế** TT 11/2022/TT-NHNN (đã bị **sửa đổi một phần** bởi TT 49/2024/TT-NHNN, hiệu lực 10/12/2024) — TT11/2022 trước đó thay thế TT 07/2015/TT-NHNN và TT 13/2017/TT-NHNN |
| Lịch sử áp dụng | TT07/2015 & TT13/2017 (trước 01/04/2023) → TT11/2022 (01/04/2023, sửa bởi TT49/2024 từ 10/12/2024) → **TT61/2024 (từ 01/04/2025 — hiện hành)** |
| Ảnh hưởng công thức | Bảo lãnh ngân hàng là cấp tín dụng ngoại bảng — cũng tính vào giới hạn **VB-11 Điều 136**; phí bảo lãnh là chi phí tài chính cần đưa vào dòng tiền ra khi so sánh vay trực tiếp vs dùng bảo lãnh |

### VB-21 · Thông tư 20/2024/TT-NHNN — Bao thanh toán (Factoring)
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Thông tư — Ngân hàng Nhà nước |
| Ngày ban hành / hiệu lực | 28/06/2024 / **01/07/2024** |
| Nội dung cốt lõi | Quy định nghiệp vụ bao thanh toán trong nước & quốc tế của TCTD/chi nhánh NH nước ngoài; bao thanh toán quốc tế phải tuân thủ quy định quản lý ngoại hối khi có cho vay/thu nợ nước ngoài |
| Quan hệ văn bản | **Thay thế toàn bộ** TT 02/2017/TT-NHNN |
| Lịch sử áp dụng | TT02/2017 (17/05/2017–30/06/2024) → **TT20/2024 (từ 01/07/2024 — hiện hành)** |
| Ảnh hưởng công thức | Chuyển khoản Phải thu (AR) thành tiền mặt sớm hơn — ảnh hưởng trực tiếp **DSO thực tế** (module APAR); chi phí chiết khấu cần đưa vào so sánh chi phí vốn lưu động ở màn Chiến lược tài trợ vốn lưu động |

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

## NHÓM 6 — Môi trường / ESG (dự phòng, chưa gắn màn nào)

### VB-24 · Nghị định 06/2022/NĐ-CP (sửa bởi NĐ 119/2025/NĐ-CP) + Luật Bảo vệ môi trường 2020, Điều 139
| Trường | Nội dung |
|---|---|
| Cấp — Cơ quan | Nghị định — Chính phủ, hướng dẫn Luật Bảo vệ môi trường 2020 |
| Nội dung cốt lõi | Giảm nhẹ phát thải khí nhà kính, bảo vệ tầng ô-dôn; Luật BVMT 2020 Điều 139 lần đầu quy định "Tổ chức và phát triển thị trường carbon". Lộ trình: đến hết 2027 xây dựng quy định/thí điểm → **từ 2028 vận hành sàn giao dịch tín chỉ carbon chính thức** |
| Quan hệ văn bản | NĐ06/2022 **được sửa đổi, bổ sung** bởi NĐ119/2025/NĐ-CP |
| Ảnh hưởng công thức | Module `ESG_CARBON` (catalog `#296–305`) — hiện **Out of scope** trong 47 màn mock (không có DN mục tiêu xuất khẩu EU/CBAM nào được xác nhận). Nếu mở: carbon cost/intensity/shadow price (#296–299) cần Tc và giá carbon nội bộ theo lộ trình sàn 2028, chưa có sẵn ở VN trước 2028 nên mọi giá carbon dùng hiện tại đều là **giả định nội bộ DN**, không phải giá thị trường chính thức |
| Nguồn tra cứu | Xác nhận qua tra cứu 16/07/2026 — thuvienphapluat.vn, dcc.mae.gov.vn (Cục Biến đổi khí hậu, Bộ NN&MT) |

---

## Bảng ổn định theo cấp văn bản (nguyên tắc giám sát)

| Cấp | Số VB | Tần suất đổi | Hệ quả thiết kế |
|---|---|---|---|
| Luật | 11 (VB-03,04,05,07,08,09,11,13,14,15,16 — VB-19 dùng chung mốc Luật Các TCTD 2024 với VB-11) | Thấp — trừ **Luật TNCN đổi toàn bộ 2025→2026** | Tham số ít đổi, vẫn để field có ngày hiệu lực |
| Nghị định | 3 (VB-06, VB-12, VB-24) | Trung bình–Cao — NĐ132 đã sửa 1 lần/5 năm, NĐ06/2022 đã sửa bởi NĐ119/2025 | **Bắt buộc** Setting chọn phiên bản NĐ theo ngày hiệu lực |
| Quyết định/Thông tư/Chuẩn mực | 11 (VB-01,02,10,17,18,19,20,21,22,23…) | Thấp–Trung bình; nhóm Thông tư nói chung đổi nhanh nhất — **TT bảo lãnh NH đã đổi 3 lần trong 2022–2025, TT99/2025 vừa thay TT200 sau 11 năm** | Map biểu mẫu + tham số ở Setting, không hard-code |

---

*Hết PHẦN 1. Các file thiết kế màn (PHẦN 2) chỉ tham chiếu mã VB-xx, không lặp lại chi tiết ở đây.*

*Cập nhật 2026-07-15: bổ sung VB-19/20/21 (tài trợ thương mại XNK — L/C, bảo lãnh NH, bao thanh toán), nghiên cứu theo yêu cầu mở rộng dự án đối chiếu hệ thống tài chính quốc tế. TT21/2024/TT-NHNN (VB-19) còn thiếu ngày hiệu lực chính xác — xác nhận trước khi thiết kế Setting.*

*Cập nhật 2026-07-16: bổ sung VB-22 (TT99/2025/TT-BTC — thay TT200 từ FY2026, **đã xác nhận qua tra
cứu web thật**, urgent vì mock `SET-SYS-01` đã dùng TT99 nhưng khung pháp lý chưa ghi nhận trước bản
này), VB-23 (TT11/2021/TT-NHNN phân loại nợ — cho use-case Merton PD/LGD nếu mở), VB-24 (NĐ06/2022+
Luật BVMT Đ.139 — cho ESG_CARBON nếu mở); đồng thời sửa 2 đề xuất VB sai ở phiên rà trước
(`ba-prototype/catalog/formulas-map.md` §9.3): thuế chuyển nhượng vốn (catalog `#201`) và transfer
pricing benchmark (catalog `#205`) **không cần VB riêng** — đã có sẵn trong VB-05/VB-08 (chuyển
nhượng vốn) và VB-06 Điều 13 (transfer pricing, cùng nghị định với trần lãi vay Điều 16) — chỉ thiếu
ghi chú, nay đã bổ sung vào đúng entry.*
