# Framework Rủi ro Đầu tư Quốc gia (SIIF) — cho DN Việt Nam đầu tư ra nước ngoài (Outbound FDI)

> **Vai trò:** Nền tri thức domain cho module tương lai **SIIF** (phân hệ địa chính trị/vĩ mô) —
> **chưa vào `registry.md` với screen key thật qua Discovery/Phase 0** (vẫn `planned`), nhưng đã có
> 1 màn mock UI thăm dò: [`financial-screens/screens/MAIN-SIIF-00/`](../financial-screens/screens/MAIN-SIIF-00/index.html)
> (Hub, 1/7 màn quy hoạch — xem [`financial-screens/screens/README.md`](../financial-screens/screens/README.md)
> mục SIIF). Đây là tài liệu tham chiếu sống phải đọc **trước khi thiết kế thêm bất kỳ màn SIIF
> nào**, tương tự cách `legacy-fn-financial-analysis/00-khung-phap-ly.md` phải đọc trước khi thiết
> kế màn `fn`.
>
> **Persona:** DN Việt Nam cân nhắc đầu tư ra nước ngoài (outbound FDI) — CFO/HĐQT ra quyết định.
> **Cập nhật:** 20/07/2026 · **Trạng thái:** Giai đoạn 1–8 đã chạy 1 vòng đầy đủ + 1 vòng lặp sâu
> cho phân hệ yếu nhất + 1 vòng tự phản biện trước khi đưa vào quy trình dự án (3 lỗ hổng đã vá,
> xem cuối file) + 1 màn mock Hub đã dựng, hợp nhất vào bundle chính `decision-analytics-bundle.html`.

---

## Cách đọc tài liệu này

Tài liệu đi theo 10 giai đoạn nghiên cứu (không phải 10 chương độc lập — mỗi giai đoạn xây trên
giai đoạn trước, và Giai đoạn 9 "Tự phản biện" chạy xuyên suốt, không phải 1 mục riêng ở cuối).
Mọi quyết định thiết kế đều kèm lý do — không có mục nào chỉ liệt kê không giải thích.

**⚠️ Đọc mục "Vá lỗi trước khi dùng cho BA" ở cuối trước khi dùng tài liệu này để thiết kế UI** —
3 chỗ đã sửa so với bản nghiên cứu gốc, ảnh hưởng trực tiếp đến cách vẽ màn hình.

---

## Giai đoạn 1 — Bản chất: Rủi ro đầu tư quốc gia là gì?

### Câu hỏi triết học nền tảng

**Risk (đo được) vs Uncertainty (không đo được) — Frank Knight, 1921.** Trước khi định nghĩa,
phải trả lời: các sự kiện ta đang cố dự báo (đảo chính, cấm vận, khủng hoảng tiền tệ) có phân
phối xác suất đáng tin cậy hay không? Câu trả lời khác nhau theo từng lớp rủi ro (xem Giai đoạn
8) — quyết định này chi phối toàn bộ cách trình bày kết quả sau này: **không được gán con số %
giả-chính-xác cho cái về bản chất không đo được.**

### 6 trường phái học thuật

| # | Trường phái | Đơn vị phân tích | Câu hỏi cốt lõi | Đại diện |
|---|---|---|---|---|
| 1 | Sovereign/Credit Risk | Chính phủ như con nợ | Chính phủ có khả năng + thiện chí trả nợ? | Moody's/S&P/Fitch, IMF Art. IV |
| 2 | Political Risk | Tài sản/dự án cụ thể | Nhà nước có hành động gây tổn thất tài sản NĐT? | MIGA, OPIC/DFC, Lloyd's |
| 3 | Institutional Quality | Cấu trúc quốc gia dài hạn | Thể chế có bảo vệ quyền tài sản, pháp quyền? | World Bank WGI |
| 4 | Macro Stability/EWS | Nền kinh tế tổng thể | Xác suất khủng hoảng vĩ mô? | Kaminsky-Reinhart-Végh, IMF DSA |
| 5 | Geoeconomics | Quan hệ giữa cường quốc | Quốc gia có bị cuốn vào cạnh tranh/trừng phạt? | Farrell & Newman |
| 6 | Chỉ số tổng hợp thương mại | Điểm số lai | Điểm rủi ro tổng hợp để so sánh nhanh | BERI, EIU, Coface, Euromoney |

**Hạn chế cốt lõi theo persona (outbound FDI):**

- (1) Sovereign rating tốt ≠ an toàn cho tài sản FDI — Nga vẫn trả nợ đều trước khi đóng băng tài sản phương Tây 2022. Đây là 2 rủi ro khác nhau, dễ bị nhầm lẫn.
- (3) WGI đúng nhưng chậm — không cảnh báo biến động 6-12 tháng tới.
- (5) Đặc biệt quan trọng với VN (giữa dòng "Trung Quốc+1") nhưng còn non về phương pháp định lượng (field <15 năm tuổi).
- (6) Hộp đen — không công bố đầy đủ trọng số, có động cơ thương mại. Dùng tham chiếu chéo, không làm trụ cột.

### Định nghĩa làm việc — 5 lớp rủi ro, **kết hợp không đồng nhất**

> **Rủi ro đầu tư quốc gia (outbound FDI, DN Việt Nam) = xác suất/biên độ tổn thất với một dự
> án/tài sản cụ thể, phát sinh từ hành động/bất động của nhà nước sở tại hoặc môi trường vĩ
> mô/địa chính trị bao quanh nó.**

> **🔧 Sửa so với bản nghiên cứu gốc (vá lỗi #1 — xem cuối file):** bản gốc gọi đây là "5 lớp lồng
> nhau", ngụ ý cộng dồn/xếp chồng đều nhau. Giai đoạn 6 xác nhận điều đó sai: Thể chế là **bộ điều
> tiết nhân với** các lớp khác (không cộng), Địa kinh tế là **bộ khuếch đại**, Pháp lý là **bộ
> ngắt mạch hậu-sự-kiện** nhân vào tổn thất. Chỉ có Chính trị/Macro-EWS/Khí hậu mới thực sự cộng
> dồn dạng lớp độc lập. Gọi đúng là **"5 lớp rủi ro, quan hệ kết hợp khác nhau theo từng cặp"** —
> chi tiết ở Giai đoạn 6. **Hệ quả cho thiết kế màn hình: không vẽ 5 KPI-tile cộng điểm thành 1
> điểm tổng — sai với mô hình.**

| Lớp | Bản chất | Nhịp biến động | Kiểu kết hợp với lớp khác |
|---|---|---|---|
| 1. Thể chế | Nền cấu trúc, chậm đổi | Năm | **Nhân (moderator)** — xem Chain 2 |
| 2. Chính trị (MIGA) | Lõi — trực tiếp nhất với tài sản cụ thể | Quý | Cộng dồn độc lập (lớp lõi) |
| 3. Macro-EWS | Cảnh báo sớm | Quý | Cộng dồn độc lập (root cause chính) |
| 4. Địa kinh tế | Bối cảnh ngoại sinh, biến động nhanh | Tháng-Quý | **Nhân (amplifier)** — xem Chain 3 |
| 5. Khí hậu & Chuyển đổi | Cấu trúc mới nổi, 2 đường dẫn (chậm + cấp tính) | Năm (chậm) / Sự kiện (cấp tính) | Cộng dồn độc lập, 2 nhánh tách biệt |

*(Điều chỉnh so với bản đầu: thêm Lớp 5 — Khí hậu/Chuyển đổi, vì đầu tư tài sản cố định có vòng đời 10-30 năm, nhịp/nguồn dữ liệu khác hẳn Lớp 3.)*

---

## Giai đoạn 2 — Mục tiêu: hệ thống trả lời câu hỏi nào?

**Phát hiện cốt lõi: không phải 1 câu hỏi — 5 loại quyết định khác nhau, mỗi loại cần tổ hợp lớp
khác nhau. Hệ thống không thể chỉ xuất 1 điểm số duy nhất** (đây là lý do kỹ thuật, không chỉ lý
thuyết, để loại trường phái #6 khỏi vai trò trụ cột).

| # | Quyết định | Câu hỏi | Lớp chính | Nhịp |
|---|---|---|---|---|
| 1 | Sàng lọc thị trường | Loại ngay nước nào trong danh sách N nước? | Thể chế + xu hướng Macro | Năm |
| 2 | Go/no-go dự án cụ thể | Đầu tư vào nước X, dự án Y không? | Chính trị (MIGA) — trung tâm | Quý |
| 3 | Cấu trúc giảm thiểu | Nên cấu trúc thế nào để giảm rủi ro? | Cần biết đúng driver cao nhất → Tài chính + Pháp lý | Tại thời điểm quyết định |
| 4 | Thời điểm | Bây giờ có phải lúc tốt? | Macro-EWS + Địa kinh tế | Quý |
| 5 | Giám sát/thoái vốn | Có tín hiệu nên rút/mua thêm bảo hiểm? | Cả 5 lớp, dạng ngưỡng cảnh báo | Liên tục |

> **Lưu ý ranh giới QĐ2 vs QĐ3 (BA phải xác nhận trước khi tách màn):** cả hai đều dùng output
> Layer Chính trị làm nền; QĐ3 chỉ khác ở chỗ thêm Tài chính (phí bảo hiểm, cấu trúc vốn) + Pháp
> lý (BIT/ISDS routing) làm lớp quyết định cuối. Nếu thiết kế 2 màn riêng, phải tách rõ: QĐ2 =
> "có đầu tư không", QĐ3 = "đầu tư rồi thì cấu trúc thế nào" — tránh trùng lặp nội dung hiển thị.

---

## Giai đoạn 3 — Phân rã bài toán

**Sửa so với chuỗi tuyến tính đơn giản:** đơn vị phân tích ở đỉnh không phải "Quốc gia" mà là
**(Quốc gia × Loại hình dự án × Khung thời gian đầu tư)** — vì rủi ro trưng thu của 1 nhà máy
khác hẳn 1 văn phòng phần mềm cùng nước. Đáy không phải 1 "Kết luận" mà 5 nhánh song song (khớp
5 quyết định ở Giai đoạn 2).

```
(Quốc gia × Loại hình dự án × Khung thời gian đầu tư)
        ↓
5 Lớp rủi ro (Thể chế · Chính trị · Macro-EWS · Địa kinh tế · Khí hậu-Chuyển đổi)
        ↓
Nhóm rủi ro trong mỗi lớp
        ↓
Biến số → Chỉ số (nguồn, tần suất, độ trễ) → [thuộc tính đo-lường-được]
        ↓
Quan hệ (nhân quả/trung gian/đòn bẩy — trong lớp VÀ giữa các lớp)
        ↓
5 Mô hình song song (1/quyết định)
        ↓
5 dạng Kết luận
```

### Taxonomy "Loại hình dự án" — đề xuất ban đầu (vá lỗi #2)

> **🔧 Bản gốc dùng "Loại hình dự án" làm 1/3 trục của đơn vị phân tích nhưng không định nghĩa
> giá trị cụ thể** — không thể vẽ dropdown, không thể thiết kế data model nếu thiếu controlled
> vocabulary. Danh sách dưới đây là **đề xuất khởi điểm để BA xác nhận lại với danh mục ngành
> thực tế của DN** khi task SIIF đầu tiên xuất hiện — không phải giá trị đã chốt.

| Loại hình dự án | Đặc điểm rủi ro chi phối | Lớp nhạy nhất |
|---|---|---|
| Sản xuất / Nhà máy (Greenfield manufacturing) | Tài sản cố định vật lý cao, khó di dời | Trưng thu (Taxonomy A) |
| Khai khoáng / Tài nguyên (Extractive) | Lịch sử trưng thu cao nhất theo ngành (thực nghiệm) | Trưng thu + hồi tố thuế/giấy phép |
| Bất động sản / Hạ tầng | Gắn đất đai, vòng đời dài (10-30 năm) | Trưng thu + Khí hậu (đường chậm) |
| Dịch vụ / Văn phòng / Công nghệ | Tài sản vô hình cao, ít rủi ro trưng thu vật lý | Hạn chế chuyển tiền, tranh chấp hợp đồng |
| Góp vốn tài chính / M&A thiểu số | Không kiểm soát vận hành trực tiếp | Hạn chế chuyển tiền + kiểm soát vốn |

**Khung thời gian đầu tư** — đề xuất khởi điểm: Ngắn hạn (<3 năm) · Trung hạn (3-7 năm) · Dài hạn
(>7 năm — thường áp dụng cho hạ tầng/khai khoáng/BĐS).

---

## Giai đoạn 4 — Taxonomy (7 nhóm, ánh xạ đầy đủ về 5 lớp)

| Lớp (GĐ1) | Taxonomy tương ứng |
|---|---|
| 1. Thể chế | Taxonomy C — Thể chế |
| 2. Chính trị (MIGA) | Taxonomy A — Chính trị *(4 nhóm con = 4 trụ cột MIGA, tổ chức theo cơ chế tổn thất)* |
| 3. Macro-EWS | Taxonomy B — Kinh tế |
| 4. Địa kinh tế | Taxonomy D — Địa chính trị |
| 5. Khí hậu-Chuyển đổi | Taxonomy F — Khí hậu & Chuyển đổi |
| *(hạ tầng giảm thiểu, cắt ngang 5 lớp)* | Taxonomy E — Tài chính · Taxonomy G — Pháp lý & Bảo hộ |

**Vì sao Taxonomy G tách khỏi A/E:** A mô tả *sự kiện rủi ro có thể xảy ra*; G mô tả *có đường
thoát pháp lý nào không nếu nó xảy ra* — 2 câu hỏi độc lập. 2 nước cùng xác suất trưng thu nhưng
khác nhau về BIT/ISDS thì tổn thất kỳ vọng sau khắc phục khác xa nhau.

---

## Giai đoạn 5 — Variable Discovery (29 + 1 biến, giới hạn 2-3/nhóm con)

> **Lưu ý khả thi dữ liệu (bổ sung ở vòng tự phản biện):** một số nguồn dưới đây là **trả
> phí/độc quyền** (PRS, EIU, Coface, S&P/Moody's/Fitch) — trước khi thiết kế màn hình quanh 1
> biến, BA phải xác nhận DN đã/sẽ mua được nguồn đó, hoặc chọn nguồn mở thay thế (WGI, ACLED,
> ICSID/UNCTAD, IMF AREAER, NGFS, World Bank CCKP đều mở, không cần phí).

### Taxonomy A — Chính trị (MIGA)

| Nhóm | Biến số | Vì sao / phản ánh gì | Chịu ảnh hưởng bởi | Ảnh hưởng tới |
|---|---|---|---|---|
| Trưng thu tài sản | Tần suất trưng thu lịch sử theo ngành, 10 năm | Trưng thu có tính làn sóng theo ngành | Giá hàng hoá thế giới, đổi đảng cầm quyền | Định giá trực tiếp QĐ2 |
| | Property Rights Index | Luật *trên giấy*, cặp với biến trên (*hành vi thực tế*) | Chất lượng lập pháp, độc lập tư pháp | Khoảng cách 2 biến = tín hiệu tham nhũng |
| Hạn chế chuyển tiền | Lịch sử kiểm soát vốn (IMF AREAER) | Biến hành vi trực tiếp | Dự trữ NH, áp lực tỷ giá | QĐ5 — xuất hiện đột ngột |
| | *(dùng chung: Dự trữ NH/tháng NK — xem Taxonomy B)* | | | |
| Vi phạm hợp đồng | Số vụ ISDS là bị đơn, theo ngành (ICSID/UNCTAD) | Bằng chứng đã qua trọng tài quốc tế | Đổi chính sách ngành, đổi chính phủ | Input mạnh cho Taxonomy G |
| | Tần suất hồi tố luật thuế/giấy phép ngành | Bắt "trưng thu chậm" | Chu kỳ bầu cử, áp lực ngân sách | Chi phí tuân thủ dài hạn → QĐ3 |
| Bạo lực chính trị/vận hành | Chỉ số bạo lực chính trị theo địa lý cụ thể (ACLED) | Đo tới cấp vùng/tỉnh | Bất bình đẳng vùng, xung đột sắc tộc | An toàn nhân sự, phí bảo hiểm |
| | Tần suất tranh chấp lao động trong ngành | Rủi ro vận hành thực tế thường từ lao động | Lương tối thiểu, luật lao động | Chi phí vận hành, tiến độ |

### Taxonomy B — Kinh tế (Macro-EWS)

| Nhóm | Biến số | Lý do / quan hệ |
|---|---|---|
| Đối ngoại | Dự trữ NH/tháng nhập khẩu | Đệm chống sốc dòng vốn ra — input trực tiếp cho "kiểm soát vốn" |
| | Cán cân vãng lai/GDP | Thâm hụt kéo dài = tiền đề khủng hoảng tiền tệ (Kaminsky-Reinhart-Végh) |
| | **Độ biến động tỷ giá thực (bổ sung ở vòng tự phản biện)** | Mediator trực tiếp giữa dự trữ/CA và kiểm soát vốn — biến bị thiếu ở vòng đầu |
| Tài khoá | Nợ công/GDP, tách theo đồng tiền | *Currency mismatch* — bài học Châu Á 1997/Argentina 2001 |
| | Nghĩa vụ tiềm tàng (DNNN, bảo lãnh CP) | Nợ công chính thức đánh giá thấp rủi ro thực |
| Tiền tệ | Lạm phát lõi + kỳ vọng | Chuẩn |
| | Tỷ lệ nợ xấu NH (NPL) | Ngòi nổ trực tiếp, nhanh hơn khủng hoảng tài khoá |
| Thực | Mức tập trung xuất khẩu (HHI ngành/đối tác) | Link trực tiếp Taxonomy D |

### Taxonomy C — Thể chế (3/6 chỉ số WGI, loại 3 vì trùng lặp)

- **Pháp quyền** — nền tảng để Taxonomy G hoạt động được.
- **Kiểm soát tham nhũng** — đo khoảng cách de jure/de facto với Property Rights Index.
- **Hiệu lực chính phủ** — chi phí vận hành thực tế (cấp phép/hải quan).
- *Loại:* Ổn định chính trị (trùng ACLED), Chất lượng quản lý (trùng tần suất hồi tố luật), Tiếng nói-trách nhiệm giải trình (tương quan thấp nhất với FDI risk theo thực nghiệm).

### Taxonomy D — Địa chính trị

- Chỉ số liên kết/đối đầu cường quốc (UN voting alignment).
- Phơi nhiễm trừng phạt (OFAC/EU list — quốc gia hoặc đối tác thương mại chính).
- Vị thế dịch chuyển chuỗi cung ứng ("Trung Quốc+1" — đặc biệt quan trọng cho VN).

### Taxonomy E — Tài chính (hạ tầng giảm thiểu)

- Phí bảo hiểm rủi ro chính trị khả dụng (MIGA/OPIC/thị trường tư nhân) — giá thị trường phản ánh nhanh hơn chỉ số học thuật.
- Độ sâu thị trường tài chính nội địa (vay/hedge nội tệ).

### Taxonomy F — Khí hậu & Chuyển đổi

- Phơi nhiễm rủi ro vật lý theo toạ độ dự án (NGFS/World Bank CCKP).
- Lộ trình Net-Zero/định giá carbon nước sở tại.

### Taxonomy G — Pháp lý & Bảo hộ đầu tư

- Có BIT Việt Nam–nước sở tại, có ISDS không.
- Nước sở tại có là thành viên ICSID/New York Convention không.

---

## Giai đoạn 6 — Relationship Discovery

> **🔧 Vá lỗi #3:** cả 5 chuỗi dưới đây là **giả thuyết có case study minh hoạ, chưa kiểm định
> qua panel data rộng** (xem "Việc còn mở" #1 cuối file). Mọi chuỗi đều gắn nhãn trạng thái —
> **UI bắt buộc hiển thị nhãn này** khi trình bày quan hệ nhân-quả, không vẽ mũi tên "A → B" như
> sự thật đã chứng minh.

### 5 chuỗi nhân quả chính

**Chain 1 — Bất ổn vĩ mô → tầng chính trị (chuỗi trung tâm)** · 🔶 *Giả thuyết, dựa trên literature 25+ năm (Kaminsky-Reinhart-Végh) nhưng chưa fit trực tiếp cho tập biến của framework này*
`Cán cân vãng lai âm kéo dài → Dự trữ NH giảm → Áp lực phá giá (độ biến động tỷ giá thực tăng) → [nếu bảo vệ tỷ giá] → Kiểm soát vốn kích hoạt → Hạn chế chuyển tiền thực tế cho NĐT`

**Chain 2 — Thể chế là bộ điều tiết (moderator), không phải lớp song song cộng thêm** · 🔶 *Giả thuyết, 2 case study minh hoạ (Malaysia 1998, Argentina/Venezuela), chưa kiểm định thống kê*
Cùng 1 mức sốc vĩ mô (Chain 1), quốc gia thể chế mạnh (Pháp quyền + Kiểm soát tham nhũng cao) có
xu hướng phản ứng bằng kiểm soát vốn có trật tự, có luật, tạm thời (vd Malaysia 1998); quốc gia
thể chế yếu phản ứng bằng biện pháp tuỳ tiện/phân biệt đối xử hoặc trưng thu (vd các đợt khủng
hoảng lặp lại ở Argentina/Venezuela). → Đây là **quan hệ điều tiết (nhân với, không cộng với)**,
xác nhận lo ngại tự phản biện ở Giai đoạn 1.

**Chain 3 — Địa chính trị là bộ khuếch đại (amplifier)** · 🔶 *Giả thuyết, lý luận cơ chế hợp lý nhưng chưa đo lường*
1 quốc gia đã căng thẳng vĩ mô (Chain 1) mà đồng thời bị cuốn vào cạnh tranh cường quốc/trừng
phạt sẽ leo thang kiểm soát vốn nhanh và nặng hơn nhiều so với 1 quốc gia căng thẳng vĩ mô đơn
thuần — vì kênh tài trợ bên ngoài (vốn dùng để "câu giờ") bị cắt đồng thời.

**Chain 4 — Khí hậu có 2 đường dẫn tách biệt** · 🔶 *Đường chậm: giả thuyết cơ chế; Đường cấp tính: quan sát trực tiếp (không cần kiểm định — tổn thất vật lý là sự kiện, không phải suy luận)*

- Đường chậm (structural): phơi nhiễm vật lý mãn tính → xói mòn cán cân vãng lai (gián đoạn xuất khẩu nông nghiệp, chi phí tái thiết hạ tầng) → nhập vào Chain 1.
- Đường cấp tính (acute): 1 sự kiện thiên tai cụ thể → tổn thất vật lý trực tiếp (Taxonomy A) ngay lập tức, không qua Chain 1.

**Chain 5 — Pháp lý là bộ ngắt mạch hậu-sự-kiện (circuit breaker), không phải nguyên nhân** · 🔷 *Định nghĩa kế toán tổn thất, không phải quan hệ nhân quả cần kiểm định*
Taxonomy G không gây ra hay ngăn rủi ro — nó quyết định bao nhiêu % tổn thất từ Chain 1-4 thực sự
trở thành tổn thất vĩnh viễn.
`Tổn thất kỳ vọng = Xác suất sự kiện × Mức độ tổn thất × (1 − Hệ số bảo hộ pháp lý)`

### Đòn bẩy (leverage points)

- **Kiểm soát tham nhũng/Pháp quyền** — 1 biến điều tiết nhiều chuỗi cùng lúc → đòn bẩy cao nhất về mặt phân tích.
- **BIT + ISDS** — nhị phân nhưng DN *có thể chủ động chọn* (routing đầu tư qua nước thứ 3 có BIT — "treaty shopping", thực hành có thật) → đòn bẩy hành động được, trực tiếp phục vụ Quyết định 3.

### Nút cổ chai (bottlenecks)

- **Dự trữ NH/cán cân vãng lai** — gần như mọi chuỗi (1, 3, 4) đều đi qua biến này trước khi biểu hiện thành rủi ro chính trị → nếu chỉ giám sát được 1 biến cho Quyết định 5, đây là biến đó.
- **Độ chi tiết dữ liệu ACLED cấp vùng/tỉnh** — bottleneck về khả dụng dữ liệu (không phải khái niệm) — độ tin cậy Layer 2 phụ thuộc trực tiếp vào việc có dữ liệu đủ chi tiết cho đúng địa điểm dự án hay không.

### Trung gian (mediator) quan trọng nhất

**Độ biến động tỷ giá thực** — không phải "thêm 1 biến", mà là mediator trực tiếp giữa nguyên
nhân gốc (dự trữ/cán cân) và điểm kích hoạt chính trị (kiểm soát vốn). Đây là lý do biến này được
bổ sung ở Giai đoạn 5 sau vòng tự phản biện.

### Đánh giá theo Evidence & Validation Framework (retrofit 21/07/2026)

> **Lớp chú thích bổ sung, không thay thế nhãn 🔶/🔷 gốc ở trên.** Áp dụng
> [`system-relationship-intelligence/evidence-and-validation-framework.md`](../system-relationship-intelligence/evidence-and-validation-framework.md)
> làm ví dụ mẫu cụ thể (phạm vi: chỉ 5 chuỗi của module này, không retrofit các module khác). Nhãn
> 🔶/🔷 gốc ở trên là đánh giá tự thân của tài liệu SIIF, giữ nguyên; bảng dưới đây là một lớp đánh
> giá độc lập theo thang 5 bậc chính thức (Speculative → Hypothesis → Weak → Moderate → Strong →
> Well Established) và 5 chiều Confidence Scoring, để đối chiếu.

| Chuỗi | Causal Validation tier | Lý thuyết nền (theory-library.md) | Data Conf. | Theory Conf. | Evidence Conf. | Model Conf. | Conclusion Conf. |
|---|---|---|---|---|---|---|---|
| Chain 1 — Bất ổn vĩ mô → chính trị | **Hypothesis** | Development Economics, Monetarism (BOP-crisis literature, Kaminsky-Reinhart-Végh) | Thấp — chưa có panel data riêng của dự án | Cao — literature 25+ năm | Trung bình — literature-based, chưa test trên bộ biến của framework này | N/A — chưa có mô hình định lượng | Hypothesis, đúng như nhãn 🔶 gốc |
| Chain 2 — Thể chế là bộ điều tiết | **Weak Evidence** (ứng viên nâng bậc) | Institutional Economics, New Institutional Economics | Thấp — 2 case, chưa phải mẫu đại diện | Cao | Trung bình — 2 case *nhất quán*, không case nào mâu thuẫn | N/A | Theo tiêu chí chuyển bậc ở §3 evidence-and-validation-framework.md (≥1 case tài liệu hoá → Weak Evidence), chuỗi này đã đủ điều kiện nâng từ Hypothesis lên Weak Evidence — **đây là khuyến nghị đối chiếu, không tự động sửa nhãn 🔶 gốc**; người duy trì tài liệu SIIF quyết định có cập nhật nhãn hay không |
| Chain 3 — Địa chính trị là bộ khuếch đại | **Hypothesis** | Game Theory, Political Economy | Thấp | Trung bình — lý luận cơ chế hợp lý, chưa phải literature review sâu như Chain 1 | Thấp — chưa có case cụ thể minh hoạ (khác Chain 1, 2) | N/A | Hypothesis, đúng như nhãn 🔶 gốc |
| Chain 4 — Khí hậu (đường chậm) | **Hypothesis** | Development Economics (phơi nhiễm khí hậu → cán cân vãng lai) | Thấp | Trung bình | Thấp — chưa case cụ thể | N/A | Hypothesis |
| Chain 4 — Khí hậu (đường cấp tính) | **Definitional/Observed** (không nằm trong thang 5 bậc) | — | Cao — tổn thất vật lý là sự kiện quan sát trực tiếp | — | — | — | Đúng như nhãn gốc "quan sát trực tiếp — không cần kiểm định" |
| Chain 5 — Pháp lý là circuit breaker | **Definitional/Observed** (không nằm trong thang 5 bậc) | — | Cao — đẳng thức kế toán, không phải quan hệ nhân quả cần test | — | — | — | Đúng như nhãn gốc 🔷 "định nghĩa kế toán, không phải quan hệ nhân quả" |

**Selection Bias (Evidence Quality Framework §7):** cả 5 chuỗi hiện dựa trên 1-2 case minh hoạ được
chọn vì tính tiêu biểu, chưa phải mẫu ngẫu nhiên/đại diện — đúng như "Việc còn mở" #1 đã tự nhận.
Đây là giới hạn về Evidence Confidence, không phải lỗi lý luận.

**Điểm rút ra cho framework chung:** ví dụ này cho thấy thang tier mới (evidence-and-validation-framework.md
§3) đủ chi tiết để phân biệt Chain 2 (đã có 2 case nhất quán) với Chain 3/4-slow (mới dừng ở lý luận
cơ chế) — điều mà nhãn 🔶 đơn giản của SIIF gốc không phân biệt được. Đây chính là giá trị cụ thể của
lớp Validation, minh hoạ bằng dữ liệu thật thay vì để trừu tượng.

---

## Giai đoạn 7 — Phương pháp luận theo từng lớp

| Lớp | Cách tiếp cận | Điều kiện áp dụng | Điểm mạnh | Điểm yếu / tranh luận còn tồn tại |
|---|---|---|---|---|
| Macro-EWS | (a) Signals approach (Kaminsky-Reinhart-Végh) (b) Probit/Logit (Frankel-Rose, Berg-Pattillo) (c) Chỉ báo thị trường (CDS spread) | Cần panel data nhiều đợt khủng hoảng | 25+ năm literature, mạnh nhất trong 5 lớp | Track record dự báo *thời điểm* kém (nhiều báo động giả, bỏ lỡ 2008) — giỏi báo *trạng thái dễ tổn thương* hơn *dự báo sự kiện* |
| Chính trị (MIGA) | (a) Khảo sát chuyên gia/Delphi (PRS/EIU) (b) Tần suất sự kiện lịch sử (ACLED/ICSID) (c) Kịch bản có cấu trúc (Eurasia Group) | (a) cần hội đồng chuyên gia; (b) cần đủ mẫu sự kiện | (b) khách quan, tái lập được | Phê phán học thuật (Robert Bates): chấm điểm định lượng áp đặt độ chính xác giả lên phán đoán vốn định tính/theo bối cảnh |
| Thể chế | (a) WGI (Kaufmann-Kraay-Mastruzzi) (b) So sánh de jure/de facto (c) Cách tiếp cận "deep roots" (Acemoglu-Johnson-Robinson) | | (c) giải thích *vì sao* khác nhau, tốt cho dự báo dài hạn | **Bài học Doing Business:** WB dừng hẳn index này năm 2021 sau bê bối thao túng dữ liệu (ưu ái 1 số nước) — cảnh báo thật về rủi ro tin tưởng mù quáng 1 nguồn "chính thống" duy nhất |
| Địa kinh tế | (a) Phân tích mạng lưới phụ thuộc (Farrell-Newman) (b) UN voting affinity (c) Theo dõi sự kiện trừng phạt | | | **Field <15 năm tuổi — chưa có khung định lượng đồng thuận**, non nhất trong 5 lớp, cần theo dõi literature liên tục |
| Khí hậu-Chuyển đổi | (a) Mô hình hazard vật lý (World Bank CCKP) (b) Kịch bản NGFS | | (a) độ chính xác địa lý cao, khoa học cứng | Thành phần vật lý trưởng thành; thành phần chính sách/chuyển đổi phụ thuộc lựa chọn chính trị → thừa hưởng luôn điểm yếu của lớp Chính trị/Thể chế |

---

## Giai đoạn 8 — Định lượng: đâu đo được, đâu chỉ định tính

| Loại | Taxonomy | Cách trình bày kết quả |
|---|---|---|
| **Định lượng (tần suất, có phân phối)** | B (Kinh tế), F-vật lý (Khí hậu) | Số/dải số + khoảng tin cậy |
| **Định lượng qua ước lượng chuyên gia (xác suất chủ quan)** | A (Chính trị) phần lớn | Số nhưng ghi rõ "ước lượng chuyên gia", không trộn với tần suất khách quan |
| **Chỉ định tính/kịch bản (Knightian — không gán %)** | D (Địa chính trị) | Kịch bản có tên + nhãn khả năng định tính (cao/trung bình/thấp) |
| **Hybrid** | C (Thể chế, dải tin cậy rộng), F-chính sách | Dải số + kịch bản kèm nhau |

**Nguyên tắc trình bày bắt buộc (áp dụng trực tiếp khi thiết kế UI màn SIIF sau này):**
- Không bao giờ hiện 1 con số % cho Taxonomy D — vi phạm chính nguyên tắc Knightian đã đặt ra ở Giai đoạn 1.
- Không bao giờ vẽ 5 lớp thành 5 KPI-tile cộng điểm ra 1 số tổng — vi phạm quan hệ moderator/amplifier đã xác lập ở Giai đoạn 6 (xem vá lỗi #1).
- Mọi chuỗi nhân quả hiển thị trên màn hình phải kèm nhãn trạng thái (🔶 giả thuyết / đã kiểm định) — xem vá lỗi #3.

### Vòng lặp sâu cho phân hệ yếu nhất: Taxonomy D — Địa chính trị

Vì Giai đoạn 7 xác nhận đây là phương pháp luận non nhất, thay vì cố ép ra mô hình định lượng
chưa chín, tôi xây **thư viện kịch bản có cấu trúc** làm sản phẩm hoàn thiện phù hợp bản chất
Knightian của lớp này (không phải né tránh — đây chính là *phương pháp đúng* theo phê phán ở
Giai đoạn 7):

| Kịch bản | Khả năng (định tính) | Điều kiện kích hoạt | Tác động tới DN VN outbound FDI |
|---|---|---|---|
| **Phân mảnh tăng tốc** | Đang tăng | Cạnh tranh Mỹ-Trung leo thang, khối kinh tế tách rõ | Nếu nước sở tại nghiêng khối đối lập với chuỗi cung ứng của DN → rủi ro thuế quan/hạn chế công nghệ tăng mạnh |
| **Trung lập hoá chiến lược** | Trung bình (đặc biệt hợp nhiều nước ASEAN) | Nước sở tại chủ động cân bằng, hưởng lợi vốn từ cả 2 khối | Rủi ro thấp hơn kịch bản 1, nhưng dễ tổn thương nếu bị ép chọn phe |
| **Hội nhập khu vực sâu hơn** | Trung bình-thấp | Phụ thuộc tiến độ RCEP/CPTPP | Giảm rủi ro phụ thuộc đơn phương, nhưng hiện thực hoá chậm |

---

## Đánh giá độ trưởng thành từng phân hệ (sau vòng lặp)

| Phân hệ | Taxonomy | Variable | Relationship | Methodology | Quantification | Kết luận |
|---|---|---|---|---|---|---|
| Chính trị (Lớp 2) | ✓ | ✓ 7 biến | ✓ trung tâm 3/5 chuỗi | Có, phương pháp còn tranh luận | Hybrid | **Trưởng thành trung bình** |
| Thể chế (Lớp 1) | ✓ | ✓ 3 biến | ✓ vai trò moderator | Có, cảnh báo Doing Business | Hybrid, dải rộng | **Trưởng thành trung bình** |
| Macro-EWS (Lớp 3) | ✓ | ✓ 8 biến | ✓ root cause chính | Mạnh nhất, 25+ năm | Tốt nhất | **Trưởng thành cao** |
| Địa kinh tế (Lớp 4) | ✓ | ✓ 3 biến | ✓ amplifier | Non nhất | Kịch bản có cấu trúc (đã bổ sung) | **Hoàn thiện đúng bản chất Knightian — không "định lượng" nhưng đủ chặt chẽ** |
| Khí hậu (Lớp 5) | ✓ | ✓ 2 biến | ✓ 2 đường dẫn | Vật lý mạnh, chính sách yếu | Hybrid | **Trưởng thành trung bình, đang lên** |
| Tài chính (hạ tầng) | ✓ | ✓ 2 biến | ✓ multiplier ở Chain 5 | Không cần riêng | Định lượng được (giá thị trường) | **Đủ dùng, phạm vi hẹp có chủ đích** |
| Pháp lý (hạ tầng) | ✓ | ✓ 2 biến | ✓ circuit breaker | Không cần riêng (quan hệ pháp lý) | Định tính có cấu trúc | **Đủ dùng, phạm vi hẹp có chủ đích** |

**Không có phân hệ nào "0% hoàn thành".** Phân hệ yếu nhất (Địa kinh tế) không được coi là thiếu
sót cần "sửa cho bằng" các phân hệ khác — sự khác biệt về độ trưởng thành phản ánh đúng thực
trạng học thuật của từng lĩnh vực, ép nó định lượng hoá sớm sẽ tạo ra "false precision" đúng loại
lỗi đã cảnh báo từ Giai đoạn 1.

---

## Việc còn mở (living document — không giả vờ đã xong)

1. Chain 2 (thể chế là moderator) mới dừng ở giả thuyết định tính có 2 case study minh hoạ (Malaysia 1998, Argentina/Venezuela) — chưa kiểm định qua panel data rộng hơn.
2. Dữ liệu ACLED/ICSID cần tổng hợp thật theo đúng lát cắt (nước × ngành) cho danh sách quốc gia DN VN quan tâm — hiện chỉ xác nhận nguồn tồn tại, chưa tổng hợp.
3. Taxonomy D cần cập nhật thư viện kịch bản định kỳ (ít nhất mỗi 6-12 tháng) — đây là lớp biến động nhanh nhất trong 5 lớp. **Gợi ý:** tái dùng cơ chế chốt số/versioning đã có ở module GOV (`financial-screens/GOV/README.md`) thay vì tự tạo cơ chế mới, khi màn SIIF thật được thiết kế.
4. Giai đoạn 9 (Tự phản biện) đã chạy xuyên suốt từng giai đoạn — nhưng chưa có 1 vòng phản biện *chéo* giữa các phân hệ với nhau (vd: Chain 2 có mâu thuẫn gì với Chain 3 không khi cả hai cùng active).
5. Taxonomy "Loại hình dự án" (Giai đoạn 3) là đề xuất khởi điểm của agent, **chưa xác nhận với BA/CFO thật** — phải chốt lại danh mục trước khi dùng làm giá trị dropdown chính thức.

---

## Vá lỗi trước khi dùng cho BA (vòng tự phản biện khi đưa vào quy trình dự án, 20/07/2026)

So với bản nghiên cứu gốc, 3 chỗ đã sửa/bổ sung vì có thể dẫn sai hướng thiết kế UI/data model
nếu dùng nguyên trạng:

| # | Vấn đề trong bản gốc | Rủi ro nếu không sửa | Đã sửa ở đâu trong file này |
|---|---|---|---|
| 1 | Gọi 5 lớp rủi ro là "lồng nhau" (ngụ ý cộng dồn đều), trong khi GĐ6 xác nhận Thể chế/Địa kinh tế/Pháp lý là quan hệ **nhân (moderator/amplifier/circuit-breaker)** | UI vẽ 5 KPI-tile cộng thành 1 điểm tổng — sai với chính mô hình | Giai đoạn 1 (bảng "Kiểu kết hợp"), nhắc lại ở Giai đoạn 8 |
| 2 | Đơn vị phân tích dùng "Loại hình dự án" làm 1/3 trục nhưng không định nghĩa giá trị | Không thể vẽ dropdown/thiết kế data model 3 chiều | Giai đoạn 3 (bảng taxonomy đề xuất, đánh dấu cần BA xác nhận) |
| 3 | 5 chuỗi nhân quả trình bày như quan hệ đã xác lập, trong khi tự tài liệu thừa nhận (Việc còn mở #1) là chưa kiểm định | UI vẽ mũi tên nhân-quả như sự thật đã chứng minh → overclaim với CFO, vi phạm chính nguyên tắc Knightian ở GĐ1 | Giai đoạn 6 (nhãn 🔶/🔷 trạng thái từng chain) |

Ngoài ra ghi nhận thêm (chưa sửa, chỉ cảnh báo): một số nguồn dữ liệu ở Giai đoạn 5 là trả
phí/độc quyền — BA phải xác nhận khả năng mua trước khi thiết kế màn phụ thuộc biến đó (xem đầu
Giai đoạn 5); ranh giới QĐ2/QĐ3 ở Giai đoạn 2 cần BA tách rõ trước khi vẽ 2 màn riêng.
