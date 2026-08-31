# TÀI LIỆU TỔNG HỢP DUY NHẤT — Module `fn` (Phân tích Tài chính DN, chuẩn VN)

> **Mục đích:** đây là **một file duy nhất** gộp toàn bộ nội dung của thư mục này
> (00–06 + README) **và** catalog component dùng chung
> [`../vue-ui-components/`](../vue-ui-components/README.md) — để agent/session nào cũng chỉ cần
> mở file này là đủ ngữ cảnh khi phát triển màn `fn` (logic nghiệp vụ → màn hình Main/Setting →
> luật VN → công thức → component tái dùng), **không cần mở lại 13 file gốc**.
>
> **Nguồn thật (SSOT) vẫn là các file gốc** — nếu nội dung ở đây lệch với code/`registry.ts`,
> tin code trước. File này chỉ tổng hợp, không thay thế vai trò SSOT chi tiết của từng file
> 00–06 trong thư mục này và `../vue-ui-components/01–06` — sửa nội dung
> gốc thì phải đồng bộ lại phần tương ứng ở đây (không bắt buộc tự động, nhưng nên làm để file
> này không lỗi thời).
>
> Cập nhật lần cuối theo trạng thái triển khai: **2026-07-13** — 32 màn FE scaffold đã code
> dưới `uk.fn/fn.web/nts.uk.fn.web/.../view/{fov,frp,frs,fst,fse}/`, **chưa nối API** (BE
> pending), đã đăng ký ProgramsManager (hiện trên menu). `fau` (Xác thực) chưa triển khai.

---

## MỤC LỤC

- **A.** Quy ước & kiến trúc màn hình (module code, screen key, biến thể a/b/c)
- **B.** Khung pháp lý toàn hệ thống (18 văn bản, mã VB-01…VB-18)
- **C.** Thiết kế từng nhóm màn — Main (`a`) trước, Setting (`b/c/d/e`) sau
  - C1. `fov` — Tổng quan · C2. `frp` — Báo cáo & Dòng tiền · C3. `frs` — Rủi ro & Đòn bẩy
  - C4. `fst` — Chiến lược · C5. `fse`/`fau` — Cài đặt hệ thống & Xác thực
- **D.** Đối chiếu 510 công thức catalog `demo/001` ↔ 32 màn (nguồn dữ liệu, khoảng trống luật VN)
- **E.** Hệ thống component dùng chung (layout + control + grid + dialog + composable)
- **F.** Nguyên tắc kỹ thuật & quy trình phát triển (BA→Coder→Review→Test, luật cứng, sync)
- **G.** Bảng tra cứu nhanh tổng hợp (screen key ↔ luật ↔ công thức ↔ layout ↔ trạng thái)

---

# A. Quy ước & kiến trúc màn hình

## A.1 Mã module & screen key

**Mã module 3 ký tự** = chữ đầu webapp (`f` = fn) + 2 chữ đầu tên nhóm — khớp quy ước UK thật:

| Nhóm | Mã module | Ví dụ screen key |
|---|---|---|
| Tổng quan (ovw) | **fov** | `FOV001_A` |
| Báo cáo & Dòng tiền (rpt) | **frp** | `FRP001_A` |
| Rủi ro & Đòn bẩy (rsk) | **frs** | `FRS001_A` |
| Chiến lược (str) | **fst** | `FST001_A` |
| Cài đặt hệ thống (set) | **fse** | `FSE001_A` |
| Xác thực (auth) | **fau** | `FAU001_A` (chưa triển khai) |

**Screen key** (Bean id) = `{MOD}{NNN}_{LETTER}` viết hoa, không gạch nối — vd. `frp001/a` (thiết
kế) → `FRP001_A` (code thật). **View path:** `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/{mod}/{nnn}/{letter}/`.

| Biến thể | Vai trò |
|---|---|
| **`a`** | **Màn chính (Main)** — hiển thị/tính toán, nhiều tab nghiệp vụ (`nts-tab-panel`) |
| **`b`/`c`(`/d/e`)** | **Màn Setting liên quan** — nhập/chọn tham số làm input cho công thức ở màn `a` (`app-form-layout`) |

## A.2 Nguyên tắc thiết kế gốc (bắt buộc giữ khi sửa/mở rộng)

1. Dữ liệu chảy một chiều: **BCTC gốc → chẩn đoán rủi ro → quyết định chiến lược**.
2. Ngưỡng cảnh báo & giả định là **dữ liệu cấu hình** (màn Setting `b/c`), không hard-code trong công thức.
3. Tham số pháp lý (thuế suất, trần lãi vay, hạn mức) tách khỏi công thức, **có ngày hiệu lực** — Setting cho chọn theo lịch sử áp dụng (xem Phần B).
4. Dashboard (`fov001/a`) **chỉ đọc & so ngưỡng** — không phải nơi đặt ngưỡng gốc (tránh 2 nguồn sự thật).
5. Cảnh báo phá sản có **2 lớp độc lập**: Altman Z' (định lượng) + nợ quá hạn >3 tháng (pháp lý cứng, VB-14).
6. **Không mặc định thuế suất 20%** trong bất kỳ công thức nào — luôn lấy Tc theo ưu đãi ngành/địa bàn thực tế (VB-05), chọn tại Setting.

## A.3 Sơ đồ module

```
fov   Tổng quan          → dashboard, thông báo, chọn DN/kỳ
   ▼
frp   Báo cáo & Dòng tiền → B01/B02/B03/B09-DN, dòng tiền, vốn lưu động
   ▼
frs   Rủi ro & Đòn bẩy    → cấu trúc vốn, huy động vốn, tỷ giá, cảnh báo phá sản
   ▼
fst   Chiến lược          → thẩm định đầu tư, chi phí vốn, M&A
   ─
fse   Cài đặt hệ thống    → hồ sơ DN, phân quyền, bảo mật
fau   Xác thực            → đăng nhập, đăng ký, quên MK, 2FA, onboarding (chưa triển khai)
```

## A.4 Registry đầy đủ (15 màn `a` + 16 biến thể Setting)

| Screen key | Biến thể | Tên màn | Nội dung chính | VB |
|---|---|---|---|---|
| fov001 | **a** | Dashboard tổng quan | 5 đèn: Thanh khoản·Hiệu quả·Đòn bẩy·Sinh lời·Tuân thủ pháp lý; Trung tâm thông báo; Chọn DN/kỳ | — |
| fov001 | b | Setting: dashboard & thông báo | Bật/tắt đèn, kênh cảnh báo, kỳ so sánh mặc định | — |
| frp001 | **a** | Báo cáo tài chính | CĐKT(B01)/KQKD(B02)/LCTT(B03)/Thuyết minh(B09), Chỉ số cơ bản, DuPont mở rộng, Báo cáo quy mô chung | VB-01/02 |
| frp001 | b | Setting: Chế độ kế toán | TT200/TT133 → map mã số dòng | VB-01/02 |
| frp001 | c | Setting: Kết nối dữ liệu | Import Excel / API kế toán–ngân hàng | VB-03 |
| frp002 | **a** | Dòng tiền | CFO/CFI/CFF, Dự báo 13 tuần/tháng, FCF, Miller-Orr | VB-07 |
| frp002 | b | Setting: Tham số tiền mặt | Chi phí giao dịch, phương sai, giới hạn dưới | — |
| frp003 | **a** | Vốn lưu động | CCC, DSO/DPO, Tồn kho, Hạn mức tín dụng NH, EOQ, Tồn kho an toàn & ROP | — |
| frp003 | b | Setting: Tham số VLĐ | Chi phí đặt hàng/lưu kho, lead time, mức phục vụ | — |
| frs001 | **a** | Đòn bẩy & Cấu trúc vốn | DFL/DCL, Hòa vốn EBIT-EPS, Nợ/VCSH+WACC sơ bộ, Trần lãi vay, APV | VB-05/06/10 |
| frs001 | b | Setting: Ngưỡng D/E·TIE·DOL/DFL | Ngưỡng cảnh báo; D/E≤3 (QĐ13) | VB-10 |
| frs001 | c | Setting: Trần lãi vay NĐ132 | Bật/tắt, giao dịch liên kết, chọn phiên bản NĐ132/NĐ20-2025 | VB-06 |
| frs002 | **a** | Huy động vốn & Cổ tức | Cổ tức phần dư, Mua lại CP vs Cổ tức, KH huy động vốn, Vay hợp vốn, Lịch trả nợ, Hạn mức theo NH, Phát hành CK | VB-11/12/13/16 |
| frs002 | b | Setting: Hạn mức tín dụng theo NH | Vốn tự có từng NH, %lộ trình Đ.136 (14%→10% đến 2029) | VB-11 |
| frs002 | c | Setting: Điều kiện phát hành vốn | TP (NĐ65), IPO (Luật CK), mua CP quỹ (LDN) | VB-12/13/16 |
| frs003 | **a** | Phòng ngừa rủi ro tỷ giá | HĐ kỳ hạn ngoại hối, FX gap XNK, Thuê vs Mua, Danh mục phái sinh | VB-17/18 |
| frs003 | b | Setting: Tỷ giá & đối tác phái sinh | Nguồn tỷ giá, TCTD được cấp phép, phân loại thuê TC/HĐ | VB-17/18 |
| frs004 | **a** | Cảnh báo tài chính | Altman Z', Workout, Thủ tục phục hồi KD | VB-14 |
| frs004 | b | Setting: Ngưỡng cảnh báo phá sản | Ngưỡng vùng Z'; quá hạn >3 tháng (Lớp 2) | VB-14 |
| fst001 | **a** | Hoạch định tăng trưởng | Pro forma %DT (The Plug), EFN, Tăng trưởng bền vững, Tài chính quốc tế | — |
| fst001 | b | Setting: Giả định tăng trưởng | Plug, tỷ lệ chi trả cổ tức d, tỷ trọng VCSH mục tiêu | — |
| fst002 | **a** | Thẩm định đầu tư | DOL, NPV/IRR/Payback/PI, So sánh phương án, Kịch bản, Monte Carlo, Cây quyết định | VB-05/06 |
| fst002 | b | Setting: Giả định tài chính | Thuế theo ưu đãi ngành, lãi suất chiết khấu, tăng trưởng kỳ vọng | VB-05 |
| fst002 | c | Setting: Cấu hình Monte Carlo | Phân phối biến, số vòng lặp, seed; tính lại trần lãi vay mỗi vòng | VB-06 |
| fst003 | **a** | Chi phí vốn & Định giá | Chi phí vốn riêng lẻ, WACC đầy đủ, Beta&CAPM (Hamada/APT), Định giá TP&CP | VB-05/06 |
| fst003 | b | Setting: Tham số thị trường vốn | Rf, ERP, beta ngành, Tc (Hamada) | VB-05 |
| fst004 | **a** | M&A | Định giá DCF, Synergy 4 nhóm, Cảnh báo đồng bảo hiểm, Theo dõi thương vụ | VB-15 |
| fst004 | b | Setting: Ngưỡng tập trung kinh tế | Ngưỡng thị phần/tài sản/DT, chi phí & độ trễ | VB-15 |
| fse001 | **a** | Hồ sơ doanh nghiệp | Thông tin DN, ngành/địa bàn (→ ưu đãi thuế), kỳ kế toán | VB-03/05 |
| fse001 | b | Chế độ kế toán (SSOT) | TT200/TT133 toàn hệ thống — nguồn cho `frp001/b` | VB-01/02 |
| fse002 | **a** | Người dùng & Phân quyền | Admin/Kế toán/CFO/Chỉ xem | VB-03 |
| fse002 | b | Bảo mật tài khoản | 2FA, phiên đăng nhập, audit trail | VB-03 |
| fau001 | a–e | Đăng nhập/Đăng ký/Quên MK/2FA/Onboarding | — | — (Onboarding: VB-01/02) |

56 tab MAIN của bản Final gom vào 15 màn `a`; 10 tab SETTING + nhóm liên kết → biến thể `b/c/d`.
Lớp **Vận hành ERP** (hóa đơn/thuế, lương, TSCĐ, mua–bán hàng, 26 màn) **ngoài phạm vi**. Nguồn
BCTC gốc lấy qua **nhập tay/import Excel/kết nối phần mềm kế toán** (`frp001/c`). Ch.22 (quyền
chọn), Ch.24 (chứng quyền/TP chuyển đổi) loại trừ có chủ đích — ngoài phạm vi SME/TNHH VN.

---

# B. Khung pháp lý toàn hệ thống (PHẦN 1 — SSOT)

> Nguyên tắc giám sát: **cấp văn bản càng thấp càng đổi nhanh** (Thông tư > Nghị định > Luật) →
> tham số của văn bản cấp thấp phải để ở màn Setting **có ngày hiệu lực**, không hard-code.

## B.1 Bảng tra nhanh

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

## B.2 Chi tiết từng văn bản

### NHÓM 1 — Kế toán & Báo cáo tài chính

**VB-01 · TT 200/2014/TT-BTC** — Thông tư, BTC · ban hành 22/12/2014, hiệu lực **01/01/2015**.
Chế độ kế toán DN quy mô lớn — biểu mẫu B01-DN, B02-DN, B03-DN, B09-DN. Quan hệ: **song song**
với VB-02 (DN chọn 1 trong 2, không phải sửa đổi). Ảnh hưởng công thức: quyết định **cấu trúc
mã số dòng** của 4 báo cáo → mọi công thức tỷ số tham chiếu đúng mẫu này.

**VB-02 · TT 133/2016/TT-BTC** — Thông tư, BTC · 26/08/2016, hiệu lực **01/01/2017**. Chế độ kế
toán rút gọn SME — B01a/B01b-DNN. Song song VB-01. Nếu DN chọn chế độ này, mã số dòng **khác
VB-01** → phải map lại tại `fse001/b`/`frp001/b` trước khi tính tỷ số.

**VB-03 · Luật Kế toán 2015 (88/2015/QH13)** — Luật · 20/11/2015, hiệu lực **01/01/2017**. Nguyên
tắc ghi sổ, chứng từ, lưu trữ, trách nhiệm kế toán, kiểm soát nội bộ. Văn bản **nền**, được VB-01/02
hướng dẫn. Không vào công thức trực tiếp — quy định **tính hợp lệ dữ liệu đầu vào** (audit trail
→ `fse002/b`).

**VB-04 · Luật Kiểm toán độc lập 2011 (67/2011/QH12)** — Luật · 29/03/2011, hiệu lực 01/01/2012.
Điều kiện/đối tượng bắt buộc kiểm toán độc lập, trách nhiệm cung cấp hồ sơ. Không vào công thức
— yêu cầu chuẩn bị hồ sơ (audit trail).

### NHÓM 2 — Thuế

**VB-05 · Luật Thuế TNDN (hiện hành)** — Thuế suất phổ thông **20% từ 2016** (25%→22%→20%);
ưu đãi theo ngành/địa bàn có thể 10–17%. Ảnh hưởng công thức: biến **`Tc`** trong WACC =
(E/V)Re+(D/V)Rd(1−Tc); Hamada lever/unlever Beta; dòng tiền sau thuế NPV. **Không mặc định 20%**
nếu DN có ưu đãi — chọn tại `fst002/b`.

**VB-06 · NĐ 132/2020/NĐ-CP (sửa bởi NĐ 20/2025/NĐ-CP)** — Nghị định, Chính phủ · 05/11/2020,
hiệu lực **20/12/2020** (bản gốc). **Trần chi phí lãi vay được trừ = 30% EBITDA** (DN có giao dịch
liên kết); phần vượt chuyển tối đa **5 kỳ**. Quan hệ: **sửa đổi một phần** bởi NĐ 20/2025 (không
thay thế toàn bộ). Lịch sử: trước 20/12/2020 không có trần → từ đó có trần 30%. Ảnh hưởng: số
hạng chi phí nợ sau thuế trong WACC — chỉ phần lãi vay ≤30% EBITDA được nhân (1−Tc), phần vượt
tính nguyên Rd. Đổi trực tiếp PV(lá chắn thuế) trong APV và điều kiện dòng tiền Monte Carlo (tính
lại trần mỗi vòng lặp).

**VB-07 · Luật Thuế GTGT (hiện hành)** — Thuế suất 0%/5%/10%, khấu trừ đầu vào–đầu ra. Không vào
công thức phân tích — ảnh hưởng **dòng tiền thực thu/chi (CFO)** ở `frp002`.

**VB-08 · Luật Thuế TNCN (109/2025/QH15)** — Hiệu lực **từ kỳ tính thuế 2026**, thay thế luật cũ.
Giảm trừ gia cảnh 15,5tr/6,2tr; biểu lũy tiến **7→5 bậc** (5–35%); không cư trú 20% cố định. Không
vào công thức tài chính cấp cao — ảnh hưởng dòng tiền chi lương nếu gross-up (ngoài phạm vi lõi).

**VB-09 · Luật Quản lý thuế 2019 (38/2019/QH14)** — 13/06/2019, hiệu lực 01/07/2020. Nguyên tắc kê
khai/nộp thuế, xử lý vi phạm, **thời hạn nộp báo cáo**. Không vào công thức — quy định lịch tuân
thủ (nhắc hạn nộp ở `fov001` Trung tâm thông báo).

### NHÓM 3 — Cấu trúc vốn, Tín dụng & Ngân hàng

**VB-10 · QĐ 13/2018/QĐ-TTg** — 2018. Điều kiện TCTD xét cấp tín dụng vượt giới hạn — hệ số nợ
phải trả **không quá 3 lần VCSH**. Hướng dẫn riêng, chưa sửa đổi. Ảnh hưởng: ngưỡng D/E=3 ở
`frs001` (tab Cơ cấu Nợ/VCSH) — là **điều kiện xét vượt hạn mức**, không bắt buộc mọi DN.

**VB-11 · Luật Các TCTD 2024 (32/2024/QH15), Điều 136** — Hiệu lực **01/07/2024**, thay thế Luật
Các TCTD 2010. Giới hạn cấp tín dụng 1 TCTD/1 khách hàng: **giảm dần 14%→10% vốn tự có (đến
2029)**; nhóm liên quan 23%→15%. **Lộ trình nhiều mốc**, không phải 1 số cố định. Ràng buộc cứng:
vay tối đa 1 NH = %(theo mốc)×vốn tự có NH đó → kiểm tra khả thi giả định tài trợ trong NPV/IRR.
Setting `frs002/b` phải cho chọn % theo mốc.

**VB-12 · NĐ 65/2022/NĐ-CP (sửa NĐ 153/2020/NĐ-CP)** — 16/09/2022. Điều kiện phát hành trái phiếu
DN riêng lẻ — tài chính lành mạnh, xếp hạng tín nhiệm (một số trường hợp). Sửa đổi NĐ 153/2020.
Là **điều kiện tiên quyết** trước khi `frs002` đề xuất phương án trái phiếu.

### NHÓM 4 — Chứng khoán, Phá sản, Cạnh tranh, Doanh nghiệp

**VB-13 · Luật Chứng khoán 2019 (54/2019/QH14)** — 26/11/2019, hiệu lực 01/01/2021. Điều kiện
IPO, chào bán riêng lẻ, nghĩa vụ công bố thông tin. **Điều kiện tiên quyết** màn Phát hành CK
(`frs002`) — không vào công thức định giá.

**VB-14 · Luật Phá sản 2014 (51/2014/QH13)** — 19/06/2014, hiệu lực 01/01/2015. Định nghĩa **mất
khả năng thanh toán** (không trả nợ trong **3 tháng** từ ngày đến hạn); thủ tục phá sản; **Điều
87** — thủ tục phục hồi hoạt động KD (thay thanh lý). Là định nghĩa pháp lý cứng làm **Lớp cảnh
báo 2** (độc lập với Altman Z') ở `frs004` — kích hoạt khi có khoản nợ (từ `frs002`) **quá hạn
>3 tháng**.

**VB-15 · Luật Cạnh tranh 2018 (23/2018/QH14)** — 12/06/2018, hiệu lực 01/07/2019. **Ngưỡng thông
báo tập trung kinh tế** bắt buộc (thị phần kết hợp, tổng tài sản, tổng doanh thu) khi M&A. Nếu
vượt ngưỡng → **cộng chi phí/độ trễ xin phép vào dòng tiền ra** ở `fst004`, không chỉ ghi chú
định tính.

**VB-16 · Luật Doanh nghiệp 2020 (59/2020/QH14)** — 17/06/2020, hiệu lực 01/01/2021. Điều kiện
mua lại cổ phần (cổ phiếu quỹ), nghĩa vụ báo cáo định kỳ. Điều kiện tiên quyết màn Mua lại CP vs
Cổ tức tiền mặt (`frs002`).

### NHÓM 5 — Ngoại hối & Kế toán chuyên biệt

**VB-17 · TT NHNN về giao dịch phái sinh ngoại hối** — DN chỉ được giao dịch **kỳ hạn/hoán đổi
ngoại tệ qua TCTD được NHNN cấp phép**. Không vào công thức định giá phái sinh — giới hạn đối
tác giao dịch hợp lệ ở `frs003` (Setting `/b` liệt kê TCTD cấp phép).

**VB-18 · Chuẩn mực kế toán VN về thuê tài sản (VAS)** — Phân loại **thuê tài chính** (vốn hóa
thành tài sản+nợ) vs **thuê hoạt động** (hạch toán thẳng chi phí). Quyết định công thức nào áp
dụng ở màn Thuê vs Mua (`frs003`) — **rẽ nhánh hoàn toàn khác** về dòng tiền sau thuế.

## B.3 Bảng ổn định theo cấp văn bản

| Cấp | Số VB | Tần suất đổi | Hệ quả thiết kế |
|---|---|---|---|
| Luật | 10 (VB-03,04,05,07,08,09,11,13,14,15,16) | Thấp — trừ Luật TNCN đổi toàn bộ 2025→2026 | Tham số ít đổi, vẫn để field có ngày hiệu lực |
| Nghị định | 2 (VB-06, VB-12) | Trung bình–Cao — NĐ132 đã sửa 1 lần/5 năm | **Bắt buộc** Setting chọn phiên bản NĐ theo ngày hiệu lực |
| Quyết định/Thông tư/Chuẩn mực | 6 (VB-01,02,10,17,18…) | Thấp–Trung bình; Thông tư đổi nhanh nhất | Map biểu mẫu + tham số ở Setting, không hard-code |

---

# C. Thiết kế từng nhóm màn (PHẦN 2 — Main trước, Setting sau)

## C1. `fov` — Tổng quan

**Văn bản liên quan:** VB-09 (lịch tuân thủ thuế); đèn "Tuân thủ pháp lý" tổng hợp trạng thái từ
VB-06, VB-10, VB-11, VB-14 do các nhóm khác quản lý.

### `fov001/a` — Dashboard tổng quan (MAIN)

| Tab | Nội dung hiển thị | Công thức/nguồn | Tham chiếu |
|---|---|---|---|
| Dashboard 5 đèn | 5 đèn tín hiệu: **Thanh khoản·Hiệu quả·Đòn bẩy·Sinh lời·Tuân thủ pháp lý** | So sánh chỉ số thực tế vs ngưỡng cấu hình | Ngưỡng: `frs001/b`, `fst002/b` |
| Trung tâm thông báo | Cảnh báo tự động khi vượt ngưỡng: D/E vượt trần, lãi vay vượt 30%EBITDA, nợ quá hạn>3 tháng, đến hạn nộp thuế | Kéo trạng thái từ nhóm Rủi ro + lịch VB-09 | VB-09, VB-06, VB-14 |
| Chọn DN/kỳ | Chuyển workspace đa DN, chọn kỳ báo cáo & kỳ so sánh | — | — |

**Nguyên tắc:** Dashboard **chỉ đọc** — không tính lại công thức, chỉ tổng hợp & so ngưỡng. Đèn
"Tuân thủ pháp lý" đỏ khi bất kỳ ràng buộc cứng nào bị vi phạm.

### `fov001/b` — Setting: Cấu hình dashboard & thông báo

| Tham số | Dùng cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Bật/tắt từng đèn (5 đèn) | Hiển thị Dashboard | `nts-checkbox` × 5 — mặc định tất cả **bật** | — |
| Kênh nhận cảnh báo | Trung tâm thông báo (in-app/email) | `nts-multi-checkbox` — mặc định **In-app bật**, Email tắt | ≥1 kênh bật |
| Kỳ so sánh mặc định | Tab Chọn DN/kỳ | `nts-combo-box` (Kỳ liền trước \| Cùng kỳ năm trước) — mặc định **Kỳ liền trước** | required |
| Mức độ đèn (ngưỡng xanh–vàng–đỏ) | Tổng hợp | *(không field số)* — bảng ánh xạ tĩnh tone→màu | **Không đặt ngưỡng nghiệp vụ ở đây** — ngưỡng gốc ở Setting từng nhóm, màn này chỉ ánh xạ ngưỡng→màu |

---

## C2. `frp` — Báo cáo & Dòng tiền

**Văn bản liên quan:** VB-01/02 (mã số dòng B01/B02/B03/B09), VB-03 (audit trail), VB-07 (GTGT ảnh hưởng CFO).

### `frp001/a` — Báo cáo tài chính (MAIN)

| Tab | Nội dung/Công thức | Chương RWJ | Tham chiếu |
|---|---|---|---|
| Bảng CĐKT | Mẫu B01-DN (hoặc B01a/b-DNN) | Ch.2 | VB-01/02 |
| Báo cáo KQKD | Mẫu B02-DN | Ch.2 | VB-01 |
| Báo cáo LCTT | Mẫu B03-DN | Ch.2 | VB-01 |
| Thuyết minh BCTC | Mẫu B09-DN | Ch.2 | VB-01 |
| Chỉ số cơ bản | 5 nhóm: thanh khoản, hiệu quả, đòn bẩy, sinh lời, giá trị thị trường | Ch.3 | — |
| DuPont mở rộng | ROE = Biên LN×Vòng quay TS×Đòn bẩy; bản 5 nhân tố = Gánh nặng thuế×Gánh nặng lãi vay×Biên LN HĐ×Vòng quay TS×Đòn bẩy | Ch.3 | — |
| Báo cáo quy mô chung | % trên Tổng tài sản / % trên Doanh thu | Ch.3 | — |

**Ràng buộc:** mã số dòng phụ thuộc chế độ kế toán đang chọn (`fse001/b` · `frp001/b`). Đổi
TT200↔TT133 → map lại mã số trước khi tính tỷ số.

**`frp001/b` — Setting: Chế độ kế toán** — `nts-combo-box` chọn TT200/TT133 (TT200 từ 01/01/2015,
TT133 từ 01/01/2017) → input cho toàn bộ mã số dòng của tab `a`, mặc định đọc/khóa theo
`fse001/b`. Bảng map mã số dòng: `nts-grid` read-only. Bản sao thao tác nhanh của SSOT
`fse001/b`.

**`frp001/c` — Setting: Kết nối dữ liệu** — `nts-file-upload` import Excel B01/B02/B03 (đúng
template); `nts-combo-box` chọn provider + `nts-text-editor` API key kết nối kế toán/ngân hàng
(VB-03: giữ audit trail); `nts-combo-box` lịch đồng bộ (Thủ công mặc định \| Hàng ngày \| Hàng
tuần).

### `frp002/a` — Dòng tiền (MAIN)

| Tab | Nội dung/Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Dòng tiền thực tế | CFO/CFI/CFF (từ B03) | Ch.2 | VB-07 (GTGT tác động CFO) |
| Dự báo dòng tiền | 13 tuần / theo tháng | Ch.26-27 | — |
| FCF | FCF = CFO − CapEx | Ch.2 | — |
| Số dư tiền mặt tối ưu | Mô hình **Miller-Orr**: giới hạn trên/dưới, điểm quay về | Ch.27 | — |

**`frp002/b` — Setting: Tham số tiền mặt** — `nts-number-editor`: chi phí giao dịch (>0), phương
sai dòng tiền ngày (>0), giới hạn dưới tiền mặt (≥0, chính sách DN); kết nối dữ liệu dùng chung
`frp001/c`.

### `frp003/a` — Vốn lưu động (MAIN)

| Tab | Nội dung/Công thức | Chương |
|---|---|---|
| CCC | CCC = Kỳ tồn kho + Kỳ thu tiền − Kỳ trả tiền | Ch.28 |
| Công nợ tổng hợp | DSO, DPO | Ch.28 |
| Tồn kho | Vòng quay tồn kho | Ch.28 |
| Hạn mức tín dụng ngắn hạn | Theo tồn kho/công nợ | Ch.26 |
| EOQ | EOQ = √(2×Nhu cầu×Chi phí đặt hàng/Chi phí lưu kho) | Ch.28 |
| Tồn kho an toàn & ROP | ROP = Nhu cầu bình quân×Thời gian giao hàng + Tồn kho an toàn | Ch.28 |

**`frp003/b` — Setting: Tham số VLĐ** — `nts-number-editor`: chi phí đặt hàng/lần (>0), chi phí
lưu kho/đơn vị/kỳ (>0), thời gian giao hàng (≥0, số nguyên ngày); `nts-combo-box` mức phục vụ
(90%/95%/**mặc định 95%**/99% → tồn kho an toàn). Nhóm này **không ràng buộc pháp lý cứng**.

---

## C3. `frs` — Rủi ro & Đòn bẩy (nhóm nhiều ràng buộc pháp lý nhất)

**Văn bản liên quan:** VB-05 (Tc), VB-06 (trần 30% EBITDA), VB-10 (D/E=3), VB-11 (hạn mức NH),
VB-12/13 (điều kiện phát hành), VB-14 (mất khả năng thanh toán), VB-16 (mua CP quỹ), VB-17 (đối
tác phái sinh), VB-18 (thuê TC/HĐ).

### `frs001/a` — Đòn bẩy & Cấu trúc vốn (MAIN)

| Tab | Nội dung/Công thức | Chương | Tham chiếu |
|---|---|---|---|
| DFL/DCL | DFL = EBIT/(EBIT−Lãi vay); DCL = DOL×DFL | Ch.15-16 | — |
| Hòa vốn EBIT-EPS | So sánh tăng vốn CP vs vay nợ | Ch.15 | — |
| Cơ cấu Nợ/VCSH + WACC sơ bộ | D/E; WACC≈(E/V)·ROE mục tiêu+(D/V)·Rd·(1−20%); tham chiếu D/E ngành; cảnh báo tín hiệu thị trường khi đòn bẩy đổi đột ngột | Ch.14-16 | **VB-10** (D/E≤3) |
| Trần lãi vay | Lãi vay được trừ = min(thực tế, **30%×EBITDA**); vượt chuyển tối đa 5 kỳ; thanh đo mức sử dụng | Ch.16 | **VB-06** |
| Định giá DN có đòn bẩy (APV) | APV = NPV(không đòn bẩy) + PV(lá chắn thuế, giới hạn theo trần & độ trễ chuyển kỳ) | Ch.17 | **VB-06** |

**Ràng buộc cứng:** lá chắn thuế trong APV chỉ tính trên lãi vay ≤30% EBITDA (VB-06); phần vượt
không có lá chắn kỳ hiện tại, chuyển tối đa 5 kỳ. WACC sơ bộ dùng (1−20%) là **gợi ý mặc định** —
nếu có ưu đãi thuế, lấy Tc thực từ `fst002/b`.

**`frs001/b` — Setting: Ngưỡng D/E·TIE·DOL/DFL** — `nts-number-editor`: ngưỡng D/E cảnh báo
(mặc định **2,0**), TIE tối thiểu (mặc định **2,5**), DOL/DFL cảnh báo (mặc định **1,5** mỗi
chỉ số), D/E tham chiếu ngành (mặc định **1,2**), mốc **D/E=3** (VB-10, từ 2018, chỉ đổi khi có
văn bản thay thế).

**`frs001/c` — Setting: Trần lãi vay NĐ132** — `nts-checkbox` bật/tắt (mặc định **bật**); khai
báo có giao dịch liên kết hay không (mặc định **tắt**, chỉ DN có GDLK mới áp trần);
`nts-combo-box` chọn phiên bản NĐ132/2020 hay NĐ20/2025; `nts-number-editor` số kỳ chuyển phần
vượt (mặc định **5**, validate 1–5).

### `frs002/a` — Huy động vốn & Cổ tức (MAIN)

| Tab | Nội dung/Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Cổ tức phần dư | Cổ tức = LN − (Vốn CSH cần cho dự án NPV+ × tỷ trọng VCSH mục tiêu) | Ch.18 | — |
| Mua lại CP vs Cổ tức tiền mặt | So sánh tác động giá CP, EPS sau mua lại | Ch.18 | **VB-16** |
| KH huy động vốn dài hạn | Vay/phát hành CP/trái phiếu | Ch.14,19-20 | **VB-12** |
| Vay hợp vốn | Nhiều NH cùng tài trợ 1 khoản vay lớn | Ch.20 | **VB-11** |
| Khoản vay & lịch trả nợ | Toàn bộ khoản vay hiện có (nguồn cảnh báo nợ quá hạn) | Ch.20 | VB-14 (feed) |
| Hạn mức tín dụng theo NH | Vay tối đa 1 NH = %(mốc)×vốn tự có NH — ràng buộc cứng | — | **VB-11** |
| Phát hành chứng khoán | IPO, chào bán quyền mua | Ch.19 | **VB-13** |

**Ràng buộc cứng:** trước khi đề xuất phương án tài trợ, kiểm tra tổng vay mỗi NH **không vượt**
%(theo mốc Đ.136)×vốn tự có NH đó (VB-11). Phát hành TP/IPO/mua CP quỹ chỉ mở khi thỏa điều kiện
tiên quyết VB-12/13/16.

**`frs002/b` — Setting: Hạn mức tín dụng theo NH** — `nts-grid` editable danh sách NH+vốn tự có;
**% giới hạn theo mốc lộ trình** (14%…10%) — **time-series**, `nts-grid` read-only (cột Năm
2024–2029, %, VB-11); % nhóm khách hàng liên quan (23%…15%) cùng dạng time-series.

**`frs002/c` — Setting: Điều kiện phát hành vốn** — `nts-checkbox` nhóm điều kiện (mặc định tắt,
chỉ mở tab khi tick đủ): TP riêng lẻ (VB-12), IPO/chào bán (VB-13), mua CP quỹ (VB-16).

### `frs003/a` — Phòng ngừa rủi ro tỷ giá (MAIN)

| Tab | Nội dung/Công thức | Chương | Tham chiếu |
|---|---|---|---|
| HĐ kỳ hạn ngoại hối | Đặt lệnh phòng ngừa tỷ giá | Ch.25 | **VB-17** |
| Rủi ro tỷ giá dòng tiền XNK | Khe hở ngoại tệ (FX gap) | Ch.31 | — |
| Thuê vs Mua tài sản | So sánh dòng tiền sau thuế; rẽ nhánh thuê TC/HĐ | Ch.21 | **VB-18** |
| Danh mục hợp đồng phái sinh | Ghi nhận kỳ hạn/hoán đổi đã ký | Ch.25 | **VB-17** |

**Ràng buộc:** chỉ chọn đối tác là **TCTD được NHNN cấp phép** (VB-17). Màn Thuê vs Mua rẽ nhánh
công thức hoàn toàn theo phân loại VAS (VB-18) — chọn sai loại → dòng tiền sau thuế sai.

**`frs003/b` — Setting: Tỷ giá & đối tác phái sinh** — `nts-combo-box` nguồn tỷ giá (NHNN/NH
giao dịch); `nts-grid-list` danh sách TCTD cấp phép (VB-17, tối thiểu 1); `nts-radio-box-group`
phân loại hợp đồng thuê TC/HĐ (VB-18).

### `frs004/a` — Cảnh báo tài chính (MAIN)

| Tab | Nội dung/Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Cảnh báo kiệt quệ tài chính | **Altman Z'** = 0,717X1+0,847X2+3,107X3+0,420X4+0,998X5 (bản sổ sách, DN chưa niêm yết) | Ch.16,30 | VB-14 |
| Thỏa thuận với chủ nợ (Workout) | Ngoài tòa, nhanh, ít tốn kém | Ch.17 | — |
| Thủ tục phục hồi hoạt động KD | Qua tòa án | Ch.17,30 | **VB-14 Điều 87** |

**Hai lớp cảnh báo độc lập:** Lớp 1 (định lượng) = Altman Z' vs vùng an toàn/xám/nguy hiểm; Lớp 2
(pháp lý cứng) = nợ (từ `frs002`) quá hạn **>3 tháng** (VB-14) — bật độc lập với Z'.

**`frs004/b` — Setting: Ngưỡng cảnh báo phá sản** — `nts-number-editor` × 2: ngưỡng vùng Z' an
toàn (mặc định **2,6**) / nguy hiểm (mặc định **1,1**, chuẩn Altman); **số ngày quá hạn kích
hoạt Lớp 2** (mặc định **90**≈3 tháng, VB-14, cảnh báo xác nhận nếu sửa khác 90); nguồn dữ liệu
nợ đến hạn từ `frs002` (không có field riêng).

---

## C4. `fst` — Chiến lược

**Văn bản liên quan:** VB-05 (Tc trong WACC/CAPM/NPV), VB-06 (trần lãi vay — Monte Carlo, WACC),
VB-15 (ngưỡng M&A).

### `fst001/a` — Hoạch định tăng trưởng (MAIN)

| Tab | Nội dung/Công thức | Chương |
|---|---|---|
| Pro forma theo % doanh thu | Lựa chọn **biến cân bằng (The Plug)** — vay ngắn hạn hoặc giảm tiền mặt | Ch.4 |
| Nhu cầu vốn bổ sung (EFN) | EFN = (A/S)ΔS − (L/S)ΔS − PM·S1·(1−d) | Ch.4 |
| Tăng trưởng bền vững | g\* = ROE·b/(1−ROE·b) | Ch.4 |
| Mô hình tài chính quốc tế | Rủi ro tỷ giá dài hạn, đầu tư ra nước ngoài | Ch.31 |

**`fst001/b` — Setting: Giả định tăng trưởng** — `nts-radio-box-group` biến cân bằng (plug): vay
ngắn hạn/giảm tiền mặt (mặc định **vay ngắn hạn**); `nts-number-editor` tỷ lệ chi trả cổ tức d
(%, mặc định **0%** → giữ lại toàn bộ); `nts-number-editor` tỷ trọng VCSH mục tiêu (%, mặc định
**60%**, liên kết `frs002`). Nhóm này **không ràng buộc pháp lý cứng**.

### `fst002/a` — Thẩm định đầu tư (MAIN)

| Tab | Nội dung/Công thức | Chương | Tham chiếu |
|---|---|---|---|
| DOL | %ΔEBIT/%ΔDoanh thu | Ch.8 | — |
| NPV/IRR/Payback/PI | NPV = ΣCFt/(1+r)^t − Đầu tư. **Dòng tiền dự án KHÔNG trừ lãi vay** (đã nằm trong WACC) | Ch.4-7 | VB-05 |
| So sánh phương án | Xếp hạng nhiều dự án | Ch.6-7 | — |
| Phân tích kịch bản | Best/base/worst + hòa vốn kế toán/tiền mặt/tài chính | Ch.8 | — |
| Monte Carlo | Phân phối xác suất NPV; **tính lại trần khấu trừ lãi vay mỗi vòng lặp** | Ch.8 | **VB-06** |
| Cây quyết định | Backward induction; tùy chọn quyền chọn từ bỏ/mở rộng (Real Options) | Ch.8,23 | — |

**Ràng buộc:** dòng tiền sau thuế dùng **Tc thực tế** (VB-05), không mặc định 20%. Monte Carlo
phải tính lại trần lãi vay 30% EBITDA từng vòng (VB-06) vì EBITDA biến thiên theo kịch bản.

**`fst002/b` — Setting: Giả định tài chính** — `nts-combo-box` **thuế suất theo ưu đãi ngành**
(10%\|17%\|20%, VB-05 — mặc định đọc từ `fse001/a`, không tự set 20%); `nts-number-editor` lãi
suất chiết khấu (%, mặc định = WACC từ frs001/fst003); `nts-number-editor` tăng trưởng kỳ vọng
(%, mặc định theo g* của `fst001`).

**`fst002/c` — Setting: Cấu hình Monte Carlo** — `nts-grid` phân phối từng biến (Chuẩn/Đều/Tam
giác); `nts-number-editor` số vòng lặp (mặc định **10.000**, 1.000–100.000) + seed tùy chọn;
`nts-checkbox` bật tính lại trần lãi vay mỗi vòng — **mặc định bật, khóa không cho tắt** (VB-06).

### `fst003/a` — Chi phí vốn & Định giá (MAIN)

| Tab | Nội dung/Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Chi phí vốn riêng lẻ | Chi phí nợ (Rd), chi phí vốn CP (Re) | Ch.12,14 | — |
| WACC đầy đủ | (E/V)·Re+(D/V)·Rd·(1−Tc); Tc điều chỉnh nếu lãi vay vượt trần | Ch.12 | **VB-05, VB-06** |
| Beta & CAPM | Re=Rf+β(Rm−Rf); **Hamada** lever/unlever theo D/E; đọc chéo DOL/DFL DN thay vì beta ngành thô; tùy chọn APT | Ch.9-12 | VB-05 |
| Định giá TP & CP phát hành | Chiết khấu dòng tiền cố định (TP) / cổ tức kỳ vọng (CP) | Ch.5 | — |

**Ràng buộc:** trong WACC, phần lãi vay **vượt trần 30% EBITDA không được nhân (1−Tc)** — tính
nguyên Rd (VB-06). Hamada dùng đúng Tc ưu đãi (VB-05).

**`fst003/b` — Setting: Tham số thị trường vốn** — `nts-number-editor` Rf (%), phần bù rủi ro
thị trường Rm−Rf (%), beta ngành tham chiếu — cả 3 **lưu theo time-series** (lịch sử theo ngày,
phục vụ biểu đồ xu hướng WACC/Re); Tc đọc từ `fst002/b` (không field riêng).

### `fst004/a` — M&A (MAIN)

| Tab | Nội dung/Công thức | Chương | Tham chiếu |
|---|---|---|---|
| Định giá M&A (DCF) | Chiết khấu dòng tiền hợp nhất | Ch.29 | — |
| Phân tích cộng hưởng (Synergy) | **4 nhóm**: Tăng DT/Giảm CP/Lợi ích thuế/Giảm chi phí vốn — tránh trùng lặp | Ch.29(29.4-29.5) | — |
| Cảnh báo hiệu ứng đồng bảo hiểm | Sáp nhập giảm rủi ro phá sản tổng thể — lợi trái chủ, có thể bất lợi cổ đông | Ch.29(29.7) | — |
| Theo dõi thương vụ M&A | Ngưỡng thông báo tập trung kinh tế | — | **VB-15** |

**Ràng buộc:** nếu vượt ngưỡng tập trung kinh tế (VB-15) → cộng chi phí + độ trễ xin phép vào
dòng tiền ra DCF, không chỉ ghi chú định tính.

**`fst004/b` — Setting: Ngưỡng tập trung kinh tế** — `nts-number-editor` ngưỡng thị phần kết hợp
(%) + tổng tài sản/tổng doanh thu (tỷ VNĐ) — VB-15; `nts-number-editor` chi phí ước tính (VNĐ) +
độ trễ xin phép (tháng).

---

## C5. `fse`/`fau` — Cài đặt hệ thống & Xác thực

### `fse001/a` — Hồ sơ doanh nghiệp (MAIN)
`nts-text-editor` tên DN/mã số thuế; `nts-combo-box` loại hình DN (→ mở/khóa mua CP quỹ VB-16,
IPO VB-13); `nts-combo-box` ngành (VSIC)/địa bàn (→ ưu đãi thuế VB-05, feed `fst002/b`);
`nts-combo-box` kỳ kế toán + đơn vị tiền tệ.

### `fse001/b` — Chế độ kế toán (SSOT)
`nts-combo-box` chọn TT200/TT133 **toàn hệ thống** — **lưu theo time-series** (lịch sử đổi chế
độ kế toán theo ngày hiệu lực, không ghi đè); nguồn cho `frp001/b`. VB-01/02. Cảnh báo xác nhận
trước khi đổi (ảnh hưởng toàn bộ tỷ số).

### `fse002/a` — Người dùng & Phân quyền (MAIN)
Vai trò Admin/Kế toán/CFO/Chỉ xem (VB-03). Thêm người dùng: `nts-text-editor` (họ tên, email) +
`nts-combo-box` (vai trò) + `nts-button` mời; danh sách hiển thị `nts-grid`.

### `fse002/b` — Bảo mật tài khoản
`nts-multi-checkbox` bật 2FA theo vai trò (mặc định bắt buộc Admin/CFO); `nts-number-editor`
thời gian hết hạn phiên (phút) + `nts-button` thu hồi phiên; nhật ký audit = `nts-grid`
read-only — **vốn dĩ là time-series** (mỗi dòng = 1 sự kiện theo thời gian). VB-03.

### `fau001` a–e (chưa triển khai)
| Biến thể | Màn | Field chính |
|---|---|---|
| a | Đăng nhập | `nts-text-editor` email/mật khẩu + `nts-button` |
| b | Đăng ký | `nts-text-editor` email/tên DN/mã số thuế + `nts-checkbox` điều khoản |
| c | Quên mật khẩu | `nts-text-editor` email → `nts-button` gửi OTP |
| d | Xác thực 2 lớp (2FA) | `nts-text-editor` mã OTP 6 số |
| e | Onboarding | `nts-wizard`: B1 chế độ kế toán, B2 ngành/địa bàn, B3 `nts-file-upload` BCTC gốc — VB-01/02, VB-05 |

---

# D. Đối chiếu 510 công thức catalog `demo/001` ↔ 32 màn

## D.0 Nguồn & phạm vi

Catalog gốc: `uk.com/com.web/nts.uk.com.web/.../view/demo/001/a/pages/finance-formulas/` — trang
demo/tra cứu công thức tài chính học thuật (Ross/RWJ + mở rộng định lượng), **độc lập với module
`fn`**. Danh mục thật có **510 công thức** (`FORMULA_CATALOG_MAX=510`,
`data/finance-formula-catalog-data.ts:12`) — không phải 520. Định danh = **`num` (1–510)** trong
`data/finance-formula-full-catalog.ts` (auto-generated từ Java DOM, script
`generate-formula-catalog.mjs`). Nguồn dữ liệu mỗi tham số taxonomy hoá tại
`data/formula-data-source-taxonomy.ts`.

**Quan hệ với `fn`:** catalog demo là thư viện công thức dùng chung (BE `ctx/func/formula/evaluate`).
Màn `fn` **gọi lại** qua `formulaNumber`, không viết lại công thức Java. Việc còn lại: chỉ đúng
`formulaNumber` nào cho tab nào, và cảnh báo chỗ nào catalog (trung lập luật) **cần bọc thêm lớp
tham số VN** trước khi gọi.

## D.1 Chú giải nguồn dữ liệu

| Badge | Ý nghĩa | Ví dụ |
|---|---|---|
| **BCTC** | Từ báo cáo tài chính đã nhập/import | EBIT, Khấu hao, CA, CL, Lãi vay |
| **TT** | Dữ liệu thị trường | Rf, Rm, giá TP/CP, tỷ giá, beta hồi quy |
| **TK** | Thống kê/xác suất | σ, Cov, phân phối kịch bản |
| **GD** | Giả định/dự báo (user/model nhập) | FCFF dự báo, g dài hạn |
| **TC** | Tham chiếu ngoài (benchmark, Damodaran…) | Beta ngành, ERP Damodaran |
| **DÒNG** | Mảng dòng tiền/trọng số theo kỳ | FCFF[], Wi[], debtLevels[] |
| **TÍNH** | Evaluate công thức #N khác trước, copy kết quả | Ke ← #87, β ← #89 |
| **CHUỖI** | Output bước trước trong cùng lộ trình | OCF → FCF cùng path |
| **OUT** | Kết quả cuối của công thức đang xét | — |

## D.2 `frp` — Báo cáo & Dòng tiền

| Công thức | Catalog # | Nguồn | Dùng khi nào | VN law/ghi chú |
|---|---|---|---|---|
| DuPont 3 nhân tố | **#30** | BCTC | Tab DuPont mở rộng | — |
| DuPont mở rộng 5 nhân tố | **#358** | BCTC | Cùng tab | — |
| Chỉ số thanh khoản/hiệu quả/sinh lời (Current, Quick, Cash, ITO, DSO #17, DPO #19...) | **#11–#30** | BCTC | Tab Chỉ số cơ bản | Mã số dòng phụ thuộc TT200/TT133 |
| OCF (Ross ưu tiên) | **#4** | BCTC | Tab Dòng tiền thực tế | #3 (OCF cũ) `@deprecated` — không dùng |
| CFFA | **#5** | BCTC+TÍNH(#4) | Đối chiếu CFO/CFI/CFF | — |
| FCF | **#10** | BCTC+TÍNH(#4) | Tab FCF | VB-07 ảnh hưởng dòng tiền vào, không vào công thức |
| Miller-Orr (spread #180, điểm quay về #181, giới hạn trên #182) | **#180–#182** | GD | Tab Số dư tiền mặt tối ưu | Tham số ở `frp002/b` |
| (dự phòng) Baumol C\* | **#105** | GD | Phương án thay thế Miller-Orr — chưa gán tab | — |
| CCC | **#97** | BCTC | Tab CCC | — |
| Kỳ tồn kho/thu tiền/trả tiền | **#98/#99/#100** | BCTC | Thành phần CCC | — |
| NWC, Vòng quay VLĐ | **#101/#102** | BCTC | Tab Công nợ | — |
| EOQ | **#103** | GD | Tab EOQ | — |
| Điểm đặt hàng lại (ROP) | **#104** | GD+BCTC | Tab Tồn kho an toàn & ROP | **Thiếu số hạng an toàn** — cần bổ sung ở tầng `fn` (xem D.5) |

## D.3 `frs` — Rủi ro & Đòn bẩy (⚠ nhóm cần điều chỉnh luật VN nhiều nhất)

| Công thức | Catalog # | Nguồn | Dùng khi nào | VN law |
|---|---|---|---|---|
| DOL (%ΔEBIT/%ΔSales) / tại điểm | **#91** / **#394,#485** | BCTC | Dùng bản "tại điểm" (#394) nếu chỉ 1 kỳ | — |
| DFL (%ΔEPS/%ΔEBIT) / tại điểm EBIT/(EBIT−Lãi vay) | **#92** / **#395,#475** | BCTC | #395 khớp đúng công thức đã ghi ở C3 | Lãi vay ở đây là **kế toán thực tế**, khác #189 (dùng cho lá chắn thuế) |
| DTL/DCL | **#93/#403** | TÍNH(#91,#92) | — | — |
| D/E, Wd, We | **#456,#458,#459** | BCTC | Tab Cơ cấu Nợ/VCSH | Ngưỡng D/E=3 (VB-10) so ở Setting, không sửa công thức |
| EBIT-EPS indifference | **#404,#465** | BCTC+GD | Tab Hòa vốn EBIT-EPS | — |
| WACC sơ bộ | **#461** | BCTC+TÍNH | Mục WACC sơ bộ | Tc mặc định 20% chỉ là gợi ý (VB-05) |
| Debt/EBITDA, DSCR, Fixed charge coverage, TIE | **#397,#399,#400,#402/#128** | BCTC | Thanh đo mức sử dụng trần | — |
| Lá chắn thuế lãi vay (đơn giản #95/#96; đầy đủ #189–#192,#200) | **#95,#96,#189–#192,#200** | BCTC+TÍNH(Tc) | Nền cho APV | **⚠ VB-06 — phải cap Interest input trước khi gọi (xem D.4)** |
| APV (rút gọn #226; đầy đủ+sweep #439–#441,#491–#495) | **#226 / #439–#441,#491–#495** | GD+TÍNH | Tab Định giá DN có đòn bẩy | **⚠ VB-06** |
| Mua lại CP: số CP, EPS sau mua lại, %accretion/dilution | **#467,#468,#469** | BCTC+GD | Tab Mua lại CP vs Cổ tức | VB-16 điều kiện tiên quyết |
| Lãi vay=Kd×Debt, NI sau lãi vay & cổ tức ưu đãi | **#463,#466** | BCTC+GD | Tab Khoản vay & lịch trả nợ | Nguồn cho Lớp cảnh báo 2 (VB-14) |
| Niên kim vay (PV/FV Annuity) | **#35–#38** | GD | Tab Vay hợp vốn/Khoản vay | — |
| Cổ tức phần dư | *(không có trong catalog)* | — | Tab Chính sách cổ tức phần dư | Xem D.5 |
| Định giá phát hành CP (Gordon P0=D1/(k−g)) | **#53–#58** | GD+BCTC | Tab Phát hành chứng khoán | VB-13 điều kiện tiên quyết |
| Thuê tài chính IFRS16: nợ thuê=PV(thanh toán), ROU asset | **#246,#247,#248** | GD+TT | Nhánh thuê tài chính | **VB-18** |
| Thuê hoạt động | *(không gọi công thức IFRS16 — hạch toán thẳng chi phí)* | — | Nhánh thuê hoạt động | **VB-18** — rẽ nhánh hoàn toàn, không dùng chung hàm |
| Altman Z' | **#256** (Z″ private/non-manufacturing) | BCTC | Tab Cảnh báo kiệt quệ — **dùng #256, KHÔNG dùng #236** (bản niêm yết, cần giá thị trường CP) vì SME/TNHH đa số chưa niêm yết | VB-14 |
| Vùng cảnh báo Z<1.81 | **#259** | TÍNH(#256) | Cờ cảnh báo tự động | — |
| Lớp cảnh báo 2 (nợ quá hạn>3 tháng) | *(không có — logic ngày tháng thuần)* | BCTC (lịch trả nợ) | Kích hoạt độc lập với Z' | **VB-14** |
| Hạn mức tín dụng theo NH (%lộ trình Đ.136) | *(không có trong catalog — đặc thù VN)* | — | Ràng buộc cứng khi lập KH tài trợ | **VB-11** |

**⚠ Cảnh báo Altman quan trọng:** đừng dùng **#236** (yêu cầu giá thị trường vốn CP — X4 =
MV Equity/BV Liabilities) cho DN TNHH/chưa niêm yết. Bản **#256/#257** (book-value based) mới
đúng đối tượng SME Việt Nam.

## D.4 `fst` — Chiến lược

| Công thức | Catalog # | Nguồn | Dùng khi nào | VN law |
|---|---|---|---|---|
| Tăng trưởng bền vững g\* | **#146** (Additional Core, Ross — D/E cố định, không phát hành CP mới) — dùng thay **#59** (giả định khác) | BCTC+GD | Tab Tăng trưởng bền vững | — |
| Pro forma %DT (the Plug), EFN | *(không có trong catalog — xem D.5)* | — | — | — |
| NPV | **#62** | GD+TÍNH(r từ WACC) | Tab NPV/IRR chính | Dòng tiền dự án không trừ lãi vay (VB-05) |
| IRR/MIRR | **#63/#64** | GD+TÍNH | Cùng tab | — |
| PI, Payback, Discounted Payback | **#65,#66,#67** | GD | Cùng tab | — |
| So sánh phương án (Incremental CF) | **#68** | GD | Tab So sánh phương án | — |
| Breakeven doanh thu | **#396** | BCTC | Tab Phân tích kịch bản | — |
| Monte Carlo: GBM, VaR, CVaR, stress | **#266–#271** | TK+GD | Tab Mô phỏng Monte Carlo | **⚠ VB-06** — mỗi vòng lặp tính lại EBITDA ngẫu nhiên → tính lại trần 30% trước khi cap Interest |
| Cây quyết định/Real Option | **#240** (proxy đơn giản, KHÔNG phải binomial đầy đủ) | GD | Tab Cây quyết định | Backward induction thật phải viết riêng — catalog không có |
| Chi phí nợ sau thuế, Chi phí VCSH (CAPM) | **#81/#87 + #193** (after-tax Kd) | TT+BCTC | Tab Chi phí vốn riêng lẻ | Tc theo VB-05 |
| WACC đầy đủ | **#88 / #414 / #462** (kèm Hamada relever) | BCTC+TÍNH | Tab WACC đầy đủ | **VB-06**: Kd(1−Tc) chỉ áp phần ≤30% EBITDA — catalog không tự tách, phải truyền Kd hỗn hợp đã tính tay |
| Beta có/không đòn bẩy (Hamada) | **#89(unlever),#90(relever),#232(Hamada eq.)** | TC+BCTC | Tab Beta & CAPM | Tc theo VB-05 |
| Định giá TP phát hành (giá, YTM) | **#48, khu vực Bond Valuation** | TT | Tab Định giá TP & CP | — |
| Định giá CP phát hành (Gordon, P/E, P/B hợp lý) | **#53–#58,#345–#347** | GD+TT | Cùng tab | — |
| Định giá M&A DCF (2 giai đoạn) | **#230** | GD+TÍNH(WACC) | Tab Định giá M&A | — |
| Merger accretion/dilution | **#237** | BCTC+GD | Bổ sung tab Định giá M&A | — |
| Synergy NPV = PV(synergies)−Premium | **#238** | GD | Tab Phân tích cộng hưởng — **catalog gộp 1 công thức tổng**, 4 nhóm synergy phải tính riêng từng PV rồi cộng vào tham số `synergies` trước khi gọi #238 | — |
| Cảnh báo đồng bảo hiểm (co-insurance) | *(không có — dùng chênh lệch #256/#259 trước/sau sáp nhập làm proxy)* | TÍNH | Tab Cảnh báo | — |
| Theo dõi ngưỡng tập trung kinh tế | *(không có — thuần pháp lý)* | GD | Kích hoạt cảnh báo | **VB-15** |

## D.5 Công thức KHÔNG có trong catalog 510 — phải viết riêng cho `fn`

Không phải thiếu sót — catalog là thư viện học thuật trung lập quốc gia; các mục dưới **đặc thù
luật/thực tiễn VN**, đúng nguyên tắc "tham số pháp lý tách khỏi công thức":

| Cần cho màn | Nội dung | Vì sao không có sẵn |
|---|---|---|
| fst001/a | Pro forma %DT + Plug, EFN=(A/S)ΔS−(L/S)ΔS−PM·S1(1−d) | Ch.4 Ross — không có Java class tương ứng |
| frs001 | **Trần lãi vay = min(thực tế, 30%×EBITDA)**, chuyển vượt tối đa 5 kỳ | Đặc thù NĐ132/2020 (VB-06) — catalog chỉ có Interest tax shield trung lập |
| frs002 | Hạn mức tín dụng 1 NH = %(mốc 2024→2029)×vốn tự có NH | Đặc thù Điều 136 Luật TCTD 2024 (VB-11) |
| frs003 | Rẽ nhánh thuê TC/HĐ theo VAS (đã có #246-248 cho thuê TC — logic rẽ nhánh tự viết) | VAS (VB-18) là chuẩn VN, không phải IFRS16 gốc |
| frs004 | Lớp cảnh báo 2: nợ quá hạn>3 tháng | Định nghĩa Luật Phá sản 2014 (VB-14), không phải công thức tài chính |
| frp003 | Tồn kho an toàn (z×σ(nhu cầu)×√lead time) cộng vào ROP | Catalog #104 chỉ có ROP trần, thiếu số hạng an toàn |
| fst004 | Ngưỡng thông báo tập trung kinh tế | Luật Cạnh tranh 2018 (VB-15), thuần ngưỡng pháp lý |

## D.6 Module catalog KHÔNG dùng trong phạm vi 32 màn

| Module | Range | Vì sao ngoài phạm vi |
|---|---|---|
| `OPTIONS` | BSM, Greeks, binomial CRR đầy đủ | Quyền chọn/chứng quyền — loại trừ tường minh |
| `BANKING_METRICS` | #276–285 | Chỉ số cho **chính ngân hàng** (NIM, LCR, NSFR, Tier1) |
| `STRUCTURED_PRODUCTS` | #286–295 | Chứng khoán hoá (ABS/MBS) — ngoài đối tượng SME |
| `ESG_CARBON` | #296–305 | Chưa có màn ESG trong 71-màn bản Final |
| `ACADEMIC_FINANCE` (phần MM/Fisher/Fama-French thuần lý thuyết) | #406–430 | Chỉ dùng gián tiếp qua Hamada (#232); phần còn lại là tham khảo học thuật |

---

# E. Hệ thống component dùng chung (vue-ui + screen-runtime)

> Nguồn: `uk.vue/src/main/webapp/vue-ui/src/` (SSOT `vue/components/registry.ts`) và
> `screen-runtime/src/layout/` (SSOT `register-screen-layouts.ts`, `financial-layout-guide.ts`).
> **Code luôn đúng hơn tài liệu** nếu lệch.

## E.0 Luật bắt buộc khi code màn

1. **Trước khi viết bất kỳ `.vue`/`.vm.ts`** — quét mục này tìm component có sẵn khớp nhu cầu.
2. **Không tạo component mới** nếu 1 component/layout dưới đây đáp ứng được (kể cả cần chỉnh nhỏ qua props/slot).
3. **Không import trực tiếp** đường dẫn `.vue` của component `vue-ui` — mọi component đã **đăng ký toàn cục**, dùng thẳng bằng kebab-case tag, không cần `import`.
4. Thấy nhu cầu thật sự chưa có component đáp ứng → **dừng, báo user** (luật "logic/pattern mới") — không tự viết component mới trong `view/{module}/{screen}/` mà không hỏi.
5. Sửa/thêm component dùng chung → vào đúng `vue-ui/src/vue/**`, đăng ký lại ở `registry.ts` — không tạo bản sao trong `view/`.

**Cấu trúc 2 tầng:** Tầng 1 — Screen layout (screen-runtime) = khung màn (shell+content). Tầng 2
— UI component (vue-ui) = control/grid/dialog/... bên trong content layout.

## E.1 Screen layout (khung màn)

`ScreenLayout` bọc **mọi** màn nghiệp vụ (header+function bar+vùng cuộn). Bên trong, chọn **đúng
1** content layout:

| Tag | Tier | Dùng khi | Ví dụ |
|---|---|---|---|
| `screen-layout` | shell | Mọi màn — luôn dùng | `@Bean({path,title}) + mountBean(Class, Index)` |
| `app-page-layout` | content | **Mặc định** — title+1 form hoặc 1 grid | Tra số dư, bảo trì tham số |
| `app-workspace-layout` | shell | Menu trái + vùng làm việc chính | Catalog component, hub cài đặt |
| `app-master-detail-layout` | content | Chọn 1 dòng trái, chi tiết phải | Danh sách KH → chi tiết TK |
| `app-form-layout` | content | Form đăng ký/sửa + trợ giúp + thanh Lưu | Đăng ký TK GL, master chi nhánh |
| `app-toolbar-layout` | content | Breadcrumb+action bar+grid/panel dưới | Duyệt thanh toán, review chứng từ |
| `app-inquiry-layout` | content | Điều kiện tìm kiếm (thu gọn)+grid kết quả | Lịch sử giao dịch, audit log |
| `app-tabbed-detail-layout` | content | 1 bản ghi, nhiều phần chuyển tab | TK→tổng quan/giao dịch/hạn mức |
| `app-dashboard-layout` | content | Trang chủ/tổng quan — lưới KPI | Dashboard treasury |
| `app-report-layout` | content | Toolbar in/export gọn+preview full-width | Sao kê NH, bảng cân đối thử |
| `app-approval-layout` | content | Badge trạng thái+meta+actions+tài liệu | Duyệt thanh toán, ký chứng từ |
| `app-compare-layout` | content | 2 pane song song | Đối chiếu NH, GL vs sổ chi tiết |
| `app-metric-strip-layout` | content | Dải KPI trên grid/panel | Vị thế treasury trên hàng đợi TT |

Component phụ trợ: `app-metric-card` (1 ô KPI, dùng trong dashboard/metric-strip),
`app-dashboard-tile` (1 ô lưới dashboard), `header-navigation-menu` (menu điều hướng trong
workspace layout).

**Áp dụng cho 32 màn `fn` (đã triển khai):** pattern đơn giản hoá, nhất quán:

| Loại màn | Layout thật đã dùng |
|---|---|
| `fov001/a` Dashboard | `app-dashboard-layout` + `app-metric-strip-layout`/`app-metric-card` (5 đèn) + `app-dashboard-tile` |
| Mọi màn `a` nhiều tab (frp/frs/fst 001-004) | `app-page-layout` (`:max-width="1080"`) bọc `nts-tab-panel` — mỗi tab 1 `<div v-if="vm.activeTab === '...'">` |
| Mọi màn Setting (`b`/`c`) | `app-page-layout` (`:max-width="720"`) bọc `app-form-layout` — `<section>` nhóm tham số + slot `#actions` |
| Tab dạng danh sách/bảng | `nts-grid-list` **bên trong** tab của `nts-tab-panel` — không tách layout riêng |

`app-tabbed-detail-layout`/`app-master-detail-layout`/`app-inquiry-layout`/`app-compare-layout`/
`app-report-layout` vẫn hợp lệ, có thể nâng cấp khi làm sâu 1 màn cụ thể (Phase 1-2 BA/Coder
thật). Scaffold hiện ưu tiên tốc độ + nhất quán.

Ví dụ dựng khung:
```vue
<screen-layout>
  <app-page-layout title="Tra cứu số dư tài khoản" :max-width="960">
    <nts-text-editor v-model="accountNo" />
  </app-page-layout>
</screen-layout>
```

**Cấm:** không viết `<div class="flex...">` tay thay layout có sẵn; không tạo layout mới trong
`view/{module}/{screen}/` nếu 1 trong 16 layout đáp ứng được (case thiếu thật → hỏi user trước).
`ui-master-layout`/`ui-header`/`ui-kiban-layout` là **app shell cấp toàn ứng dụng**, khác
`screen-layout` cấp màn — không nhầm 2 lớp.

## E.2 Form controls & Buttons

| Nhu cầu | Tag | Ghi chú |
|---|---|---|
| Ngày/tháng/năm | `nts-date-picker` | `type: dateWeek/yearmonth/year/fiscalYear...` |
| Khoảng ngày | `nts-date-range-picker` | `modelValue: DateRangeModel, maxRange` |
| Số/tiền tệ/% | `nts-number-editor` | **dùng cho mọi field tiền/%/số trong màn `fn-*`** — có `decimallength, symbolChar, currencyformat` |
| Text 1 dòng/nhiều dòng | `nts-text-editor` / `nts-multiline-editor` | Validate qua `constraint` |
| Dropdown chọn | `nts-combo-box` | **dùng cho mọi dropdown** (chọn TT200/TT133, ngành...) — `columns, selectFirstIfNull` |
| Checkbox/radio | `nts-checkbox`, `nts-radio-box(-group)`, `nts-multi-checkbox` | — |
| Label field | `nts-form-label` | luôn dùng thay `<label>` tay — có `required` marker + tooltip `constraint` |
| Nút hành động/link | `nts-button-link`, `nts-link-button`, `nts-button-functional` | — |
| Ngày+giờ / khoảng ngày-giờ | `nts-datetime-pair-editor` / `nts-datetime-pair-range-editor` | — |
| Giờ / ngày trong tháng | `nts-time-editor` / `nts-month-days` | — |
| Color picker | `nts-color-picker` | Spectrum |

**Quy tắc bắt buộc:** field ngày → luôn `nts-date-picker` (không parse tay); field số/tiền →
luôn `nts-number-editor` (không format JS tay); label → luôn `nts-form-label`; dropdown → luôn
`nts-combo-box` (không `<select>` HTML); validate → dùng `constraint`/`required`/`error` có sẵn
(không viết regex riêng); chữ hiển thị → qua `viLocale`/i18n, không hard-code.

## E.3 Grid, Tree, List

| Tag | Khi dùng |
|---|---|
| `nts-grid` | **Mặc định cho mọi bảng dữ liệu** — tự chọn GridList (nhẹ) hay TGrid (đầy đủ) theo `options.ntsControls` |
| `nts-grid-list` | Danh sách/bảng nhẹ, không cần filter/sort/summary nâng cao |
| `nts-t-grid`/`nts-tgrid` | Grid đầy đủ: paging, edit inline, filter, sort, summary, merge cell, virtual scroll |
| `nts-fixed-table` | Bảng header dính (sticky), không cần tính năng nâng cao |
| `nts-tree-view` | Cây chọn/hiển thị đơn giản |
| `nts-tree-drag-drop` | Cây kéo-thả sắp xếp |
| `nts-tree-grid-view` | Cây dạng bảng nhiều cột |
| `nts-list-box` | Danh sách chọn có cột (dựa trên grid) |
| `nts-swap-list` | 2 listbox trái/phải hoán đổi |

Cell renderer TGrid (qua `options.columns[].cellType`): `TGridCell` (mặc định), `TGridImageCell`,
`TGridLinkLabel`, `TGridMButton`, `TGridMCombo`, `TGridRamassEditor`, `TGridReferCell`,
`TGridSwitchButtons`, `TGridSummaryPane` (dòng tổng), `TGridFilterPopup`/`TGridFilterDetailDialog`/
`TGridDateFilterTree` (popup lọc).

Engine `useTGrid(optionsRef, hostRef)` + 30+ composable con (`useTGridColumns`, `useTGridPaging`,
`useTGridSelection`...) — hiếm khi cần import trực tiếp, `options` prop đã đủ khai báo hành vi.

**Quy tắc bắt buộc:** không tự viết `<table>`+`v-for` cho bảng nghiệp vụ; không tự viết cây đệ
quy bằng `v-for`; cell ảnh/link/button/combo trong grid → dùng đúng `TGrid*Cell` qua
`options.columns`; `OverflowTooltipHost`/`useOverflowTooltip` đã tích hợp sẵn qua `enableTooltip`.

## E.4 Dialog, Feedback, Layout phụ trợ, Misc

| Nhu cầu | Tag/API |
|---|---|
| Dialog chung | `nts-dialog` (Teleport+overlay) |
| Modal lớn | `nts-modal` |
| Bảng lỗi validate | `nts-error-dialog` |
| Mở dialog/xác nhận | `dialog-service.ts`, `popup-service.ts` — **không tự viết `confirm()`/`alert()`** |
| Icon legacy / SVG | `nts-icon` / `svg-icon` (tra `SVG_ICONS` trước khi thêm mới) |
| Toast/banner | `ui-notification` |
| Accordion | `nts-accordion` + `nts-accordion-item` |
| Tab nội khối | `nts-tab-panel` (khác `app-tabbed-detail-layout` cấp màn) |
| Panel thu gọn | `nts-panel` (`direction: top/bottom/left/right`) |
| Wizard nhiều bước | `nts-wizard` |
| Widget dashboard cũ | `NtsWidget*` — **ưu tiên `app-dashboard-tile`/`app-metric-card` cho màn mới**, chỉ dùng khi port màn cũ |
| Upload file/ảnh/PDF | `nts-file-upload`, `nts-multi-file-upload`, `nts-image-editor` (Cropper.js), `nts-pdf-preview` |
| Ô tìm kiếm | `nts-search-box` |
| Trợ giúp | `nts-help-button`, `nts-user-guide` |

App shell (khác `screen-layout` cấp màn — hạ tầng, màn nghiệp vụ thường không đụng tới):
`ui-master-layout`, `ui-header`, `ui-header-mega-menu`, `ui-function-bar`, `ui-contents`,
`pg-name`, `ui-floating`, `ui-kiban-layout`, `ui-screen-error-popup`.

## E.5 Composables & Services (import trực tiếp, không phải tag)

| Hàm | Dùng khi |
|---|---|
| `useAjax<T>()` | **SSOT gọi API** — luôn dùng thay `fetch`/`axios` trực tiếp trong `.vm.ts` |
| `ajaxPost<T>()`, `ajaxRequest<T>()` | Gọi 1 lần ngoài composable context / request tùy chỉnh |
| `useNavigate<TTransfer>()`, `useLocation()` | Điều hướng giữa màn / đọc param URL |
| `useI18nText(text)` | **Mọi chữ hiển thị cho user** — thay vì nối chuỗi tay |
| `useClickOutside()` | Đóng dropdown/menu khi click ngoài — thay `addEventListener` tay |
| `useErrors(dialogOptions?)` | Composable chính quản lý lỗi màn/dialog — dùng trong mọi VM có validate |
| `createEditorValidator`/`createNumberEditorValidator` | Validator theo `constraint` |
| `getConstraint`, `writeConstraint(s)` | Đọc/ghi constraint theo context màn |

Directive toàn cục: `v-i18n`, `v-draggable`, `v-uk-click` (debounce 500ms chống double-click),
`v-sortable`, `v-floating`, `v-date`/`v-time` (ưu tiên component trước), `v-mutable`,
`v-label-constraint`.

**Quy tắc bắt buộc:** gọi API → luôn `useAjax`; chữ hiển thị → luôn `useI18nText`/`viLocale`;
lỗi validate → `useErrors`+`constraint`, không tự quản mảng lỗi riêng từng màn.

## E.6 Đăng ký ProgramsManager (bắt buộc để màn hiện trên menu)

`@Bean`+`index.vue`/`*.vm.ts` chỉ đủ để màn **route được**. Để hiện trên **header mega menu**,
phải đăng ký thêm ở Java `ProgramsManager` — 4 file, **tất cả nằm ở `uk.com.web`** (SSOT chung fn/
com/at), dù màn thuộc `uk.fn`:

```
ProgramIdConsts.java  → hằng số String programId (vd. "FRP001A")
      ↓
ProgramsManager.java  → Program(webAppId, programId, tên hiển thị, path) — 1 dòng/màn
      ↓
ProgramSubGroup.java  → gom biến thể cùng "num" thành 1 mục menu con
      ↓
ProgramGroup.java     → gom subgroup thành 1 nhóm menu (vd. GROUP_FRP)
      ↓
ProgramMaster.java    → gắn Group vào webapp master (FN/COM/AT) — chỉ sửa nếu Group MỚI
```
Path: `uk.com/com.web/nts.uk.com.web/src/main/java/application/web/navigation/` (2 file đầu ở
subfolder `programs/`).

Verify: `./gradlew :nts.uk.com.web:compileJava` — lỗi thường gặp: quên thêm Group mới vào
`ProgramMaster.FN.groups` (Group "mồ côi" — compile pass nhưng **không hiện trên menu**, phải
kiểm tra bằng mắt).

**Trạng thái hiện tại:** `fov`(1)+`frp`(3)+`frs`(4)+`fst`(4)+`fse`(2) = 14 `ProgramSubGroup` → 5
`ProgramGroup` (`GROUP_FOV/FRP/FRS/FST/FSE`) → `ProgramMaster.FN`. Cả 32 biến thể a/b/c đều có
mục menu riêng (kể cả Setting, vì scaffold chưa nối nút "Cài đặt" từ màn `a`). Khi làm sâu 1 màn
(Coder thật), có thể đổi Setting sang `registerOnly: true`+`ntsModal` (mẫu `ffr001/b`).

## E.7 Danh sách đầy đủ export component (grep nhanh, từ `registry.ts`)

```
NtsAccordion, NtsAccordionItem, NtsButtonFunctional, NtsButtonLink, NtsButtonSchedule,
NtsCharsetSetting, NtsCheckbox, NtsColorPicker, NtsComboBox, NtsDatePicker,
NtsDateRangePicker, NtsDateTimePairEditor, NtsDateTimePairRangeEditor, NtsDialog, NtsModal,
NtsErrorButton, NtsErrorDialog, NtsFileUpload, NtsFixedTable, NtsFormLabel,
NtsFunctionPanel, NtsGrid, NtsGridList, NtsHelpButton, NtsIcon, NtsImageEditor,
NtsLegendButton, NtsLet, NtsLinkButton, NtsListBox, NtsListboxHiring, NtsMonthDays,
NtsMultiCheckbox, NtsMultilineEditor, NtsMultiFileUpload, NtsNotification, NtsNumberEditor,
NtsPanel, NtsPdfPreview, NtsPrettify, NtsRadioBox, NtsRadioBoxGroup, NtsSearchBox,
NtsSidebar, NtsSortable, NtsSvgIcon, NtsSwapList, NtsSwitchButton, NtsTGrid, NtsTabPanel,
NtsTabRounded, NtsTableButton, NtsTextEditor, NtsTimeEditor, NtsTimeWithDayEditor,
NtsTreeDragDrop, NtsTreeGridView, NtsTreeView, NtsUpDown, NtsUserGuide, NtsWidget,
NtsWidgetContent, NtsWidgetTitle, NtsWizard, UiContents, UiFloating, UiFunctionBar,
UiHeader, UiHeaderMegaMenu, UiKibanLayout, UiMasterLayout, UiMasterNotification, UiPgName,
UiScreenErrorPopup
```
Layout cấp màn (screen-runtime, không nằm trong `registry.ts` trên):
```
ScreenLayout, AppPageLayout, AppWorkspaceLayout, AppMasterDetailLayout, AppInquiryLayout,
AppTabbedDetailLayout, AppReportLayout, AppApprovalLayout, AppCompareLayout,
AppMetricStripLayout, AppMetricCard, AppSplitLayout, AppDashboardLayout, AppDashboardTile,
AppFormLayout, AppToolbarLayout, HeaderNavigationMenu
```

**Khi tài liệu này lỗi thời** — kiểm tra trực tiếp:
```bash
cat uk.vue/src/main/webapp/vue-ui/src/vue/components/registry.ts
cat uk.vue/src/main/webapp/screen-runtime/src/layout/register-screen-layouts.ts
cat uk.vue/src/main/webapp/screen-runtime/src/layout/financial-layout-guide.ts
```

---

# F. Nguyên tắc kỹ thuật & quy trình phát triển

## F.1 Quy trình bắt buộc (mọi task gắn màn hình)

**Discovery (nếu màn chưa `ready`) → BA → ⛔ GATE (user OK) → Coder → Review → Test** — không
nhảy bước kể cả bug nhỏ.

| Phase | Skill (SSOT) |
|---|---|
| 0. Discovery/Bootstrap (chỉ khi registry ≠ `ready`) | `Skill(screen-discovery)` |
| 1. BA — ra doc, **dừng lại hỏi user**, không tự coi là OK | `Skill(screen-ba)` |
| 2. Coder — sửa surgical, chỉ file trong BA §5 | `Skill(screen-coder)` |
| 3. Review — tự review theo checklist | `Skill(screen-review)` |
| 4. Test — `./gradlew test{ScreenId}`, phải PASS | `Skill(screen-unit-test)` |

Khi làm logic thật cho 1 màn cụ thể (BE hết pending): `Skill(screen-ba)` (xác nhận scope API/
field thật) → GATE user OK → `Skill(screen-coder)` (sửa `mount()`/thay `ref` tĩnh bằng `useAjax`,
xoá comment `TODO BE`) → Review → Test. Screen key = `{MOD}{NNN}_{LETTER}` (vd. `FRS001_A`).

## F.2 Luật cứng (không được phá)

- **Cấm code trước khi user xác nhận BA OK.**
- **Chỉ sửa surgical** — hỏng ở đâu sửa ở đó. Không rewrite method/class, không refactor màn
  chưa có bug, không "dọn tiện tay".
- Không đụng khối đánh dấu 🔒 trong `risk-matrix.md`/`workflow-coder-map.md`.
- Không đổi I/O contract (JSON/Blob) của API nếu BA không ghi rõ.
- **Chỉ user được kết luận "giao hàng"/"xong".** Sau Phase 4 PASS: báo "Phase 4 PASS — chờ user
  xác nhận giao hàng", **không** báo "task xong".
- Task phân loại `new-logic` (BA §8) → không tự code; dừng, chờ user.
- Không tạo script `.py`/`.cjs`/`.mjs` rải ngoài `uk.vue/.../build/**` (trừ SSOT
  `finance-formulas/scripts/`).
- Không tạo `.md` one-off mới trong source product — kiến thức agent ghi vào
  `.claude/skills/*/SKILL.md` hoặc `.claude/skills/agents/framework/`.
- Sửa rule/process ở CLAUDE.md hoặc `.claude/skills/agents/framework/` → đồng bộ đủ S1–S13 ở
  `agent-sync-and-delivery.md` — không sửa 1 file rồi báo xong.

## F.3 Nguyên tắc kỹ thuật riêng module `fn` (đúc kết từ Phần B/C/D)

- Tham số pháp lý (thuế suất, trần lãi vay, hạn mức) **tách khỏi công thức**, để ở Setting, có
  ngày hiệu lực.
- **Không mặc định thuế suất 20%** — dùng Tc theo ưu đãi ngành (VB-05).
- Phần lãi vay **vượt trần 30% EBITDA** không có lá chắn thuế (VB-06) — áp vào APV, WACC, Monte
  Carlo (tính lại mỗi vòng lặp).
- Cảnh báo phá sản có **2 lớp độc lập**: Altman Z' (định lượng, dùng #256 không dùng #236) + nợ
  quá hạn >3 tháng (pháp lý, VB-14).
- Dashboard (`fov001/a`) chỉ đọc & so ngưỡng — không phải nơi đặt ngưỡng gốc.

## F.4 Code style

- Match style file đang sửa — indent, brace, import order. Không reformat dòng không liên quan.
- Comment nghiệp vụ: theo ngôn ngữ file xung quanh (VN/JA/EN).
- Java: layer `nts.uk.ctx.{name}.{dom,app,infra,ws}` — WS thin, không business logic trong infra.
- Vue/TS: `view/{module}/{screen}/a/` = riêng màn; `vue-ui/` = shared, diff tối thiểu, ghi rủi ro
  regression vào `risk-matrix.md`.
- **Component & layout FE: luôn dùng lại** — tra Phần E trước khi viết `.vue`/`.vm.ts`.
- **Người Việt trước tiên** — mọi chữ user thấy qua `vue-ui/src/locale/vi.ts` hoặc i18n BE, không
  hardcode EN/JA trong template.

## F.5 Lệnh dev thường dùng

| Khi nào | Lệnh |
|---|---|
| Dev hàng ngày (FE+BE) | T1 `./gradlew runBe -PukSpringModules=all` · T2 `./gradlew runFe` |
| Chỉ FE (BE đã chạy) | `./gradlew runFe -PukSkipBuild=true` |
| Chỉ BE, một webapp | `./gradlew runBe -PukSpringModules=fn` (hoặc `com`/`at`) |
| Kill BE/FE/full | `./gradlew killBePorts`/`killFePorts`/`killDevPorts` |
| Compile Java | `./gradlew compileJava` |
| Test theo màn | `./gradlew test{ScreenId}` |
| Sync screen/routing | `cd uk.vue/src/main/webapp && npm run uk -- sync` |
| Verify ProgramsManager | `./gradlew :nts.uk.com.web:compileJava` |

---

# G. Bảng tra cứu nhanh tổng hợp (index cuối file)

| Screen key | Tên | Công thức chính (catalog #) | Luật VN | Layout FE | Trạng thái |
|---|---|---|---|---|---|
| fov001/a | Dashboard tổng quan | — (CHUỖI từ nhóm khác) | VB-09,06,10,11,14 (tổng hợp) | `app-dashboard-layout` | Scaffold, chưa nối API |
| frp001/a | Báo cáo tài chính | DuPont #30/#358, tỷ số #11-30 | VB-01/02/03 | `app-page-layout`+`nts-tab-panel` | nt |
| frp002/a | Dòng tiền | OCF #4, FCF #10, Miller-Orr #180-182 | VB-07 | nt | nt |
| frp003/a | Vốn lưu động | CCC #97, EOQ #103, ROP #104 | — | nt | nt |
| frs001/a | Đòn bẩy & Cấu trúc vốn | DFL #395, WACC #461, APV #226/#439-441 | VB-05,06,10 | nt | nt |
| frs002/a | Huy động vốn & Cổ tức | Annuity #35-38, Gordon #53-58 | VB-11,12,13,16 | nt | nt |
| frs003/a | Rủi ro tỷ giá | IFRS16 lease #246-248 | VB-17,18 | nt | nt |
| frs004/a | Cảnh báo tài chính | Altman Z' #256, #259 | VB-14 | nt | nt |
| fst001/a | Hoạch định tăng trưởng | g\* #146, EFN (viết riêng) | — | nt | nt |
| fst002/a | Thẩm định đầu tư | NPV #62, IRR #63, Monte Carlo #266-271 | VB-05,06 | nt | nt |
| fst003/a | Chi phí vốn & Định giá | WACC #88/#414/#462, Hamada #89/90/232 | VB-05,06 | nt | nt |
| fst004/a | M&A | DCF #230, Synergy #238 | VB-15 | nt | nt |
| fse001/a-b | Hồ sơ DN / Chế độ kế toán | — | VB-01/02/03/05 | `app-page-layout`+`app-form-layout` | nt |
| fse002/a-b | Người dùng & Bảo mật | — | VB-03 | nt | nt |
| fau001/a-e | Xác thực | — | VB-01/02 (onboarding) | — | **Chưa triển khai** |

---

*Hết tài liệu tổng hợp. Nguồn chi tiết từng phần: [README.md](./README.md),
[00-khung-phap-ly.md](./00-khung-phap-ly.md), [01](./01-nhom-tong-quan.md)–
[05](./05-cai-dat-xac-thuc.md), [06-doi-chieu-cong-thuc-catalog.md](./06-doi-chieu-cong-thuc-catalog.md),
[`../vue-ui-components/README.md`](../vue-ui-components/README.md) (+01–06). Sửa nội dung ở các
file gốc này thì nên đồng bộ lại phần tương ứng ở đây.*
