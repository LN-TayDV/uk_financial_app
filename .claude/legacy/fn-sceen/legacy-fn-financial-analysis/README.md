# Module `fn` — Hệ thống Phân tích Tài chính Doanh nghiệp (chuẩn VN)

> **Vai trò hiện tại (từ 15/07/2026):** bộ **thiết kế** 32 màn `fov/frp/frs/fst/fse` dưới đây đã
> bị [`fn-sceen/MASTER.md`](../MASTER.md) (Decision Analytics v3.2, ~40 màn) thay thế làm SSOT
> thiết kế chính. Nhưng **code FE scaffold thật của 32 màn này vẫn tồn tại** tại
> `uk.fn/fn.web/.../view/{fov,frp,frs,fst,fse}/` (đã đăng ký menu, chờ nối API BE) — nên bộ tài
> liệu này vẫn là **domain reference sống**: 18 văn bản pháp luật đầy đủ + đối chiếu 510 công
> thức mà Coder cần khi nối API thật cho các màn đó. Xem `Skill(fn-financial-screens)`.

> **Chỉ mở được 1 file?** → [`MASTER.md`](./MASTER.md) — gộp toàn bộ nội dung README + 00–06 +
> catalog component dùng chung (`vue-ui-components/`) vào một tài liệu duy nhất, đủ ngữ cảnh để
> phát triển màn `fn` mà không cần đọc lại các file bên dưới. Các file 00–06 vẫn là SSOT chi tiết
> — sửa ở đây thì đồng bộ lại `MASTER.md`.

> Bộ tài liệu thiết kế màn hình (KHÔNG code — bản thân bộ tài liệu này) dựng ban đầu từ bản
> "BẢN FINAL" 71 màn (nay không còn giữ). Nguồn: Corporate Finance (RWJ) 31 chương + 18 văn bản
> pháp luật tài chính–kế toán VN. Trình bày theo skill **Pháp lý → Màn hình**:
> [00-khung-phap-ly.md](./00-khung-phap-ly.md) (PHẦN 1) luôn đọc trước thiết kế màn (PHẦN 2).

---

## 1. Quy ước đặt tên màn (đã triển khai code)

**Mã module 3 ký tự** = chữ đầu webapp (`f` = fn) + 2 chữ đầu tên nhóm — khớp quy ước UK thật (`ffr`, `func`, `qmd`...):

| Nhóm | Mã module | Ví dụ screen key |
|---|---|---|
| Tổng quan (ovw) | **fov** | `FOV001_A` |
| Báo cáo & Dòng tiền (rpt) | **frp** | `FRP001_A` |
| Rủi ro & Đòn bẩy (rsk) | **frs** | `FRS001_A` |
| Chiến lược (str) | **fst** | `FST001_A` |
| Cài đặt hệ thống (set) | **fse** | `FSE001_A` |
| Xác thực (auth) | **fau** | `FAU001_A` (chưa triển khai — xem §5) |

**Screen key** (Bean id) = `{MOD}{NNN}_{LETTER}` viết hoa, không gạch nối — vd. `frp001/a` (thiết kế) → `FRP001_A` (code thật).
**View path:** `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/{mod}/{nnn}/{letter}/` — `{mod}` chính là mã 3 ký tự trên (không dùng lại tên chữ đầy đủ `ovw`/`rpt`/...).

| Biến thể | Vai trò |
|---|---|
| **`a`** | **Màn chính (Main)** — nơi hiển thị/tính toán, nhiều tab nghiệp vụ (`nts-tab-panel`) |
| **`b` / `c`** | **Màn Setting liên quan** — nhập/chọn tham số làm input cho công thức ở màn `a` (`app-form-layout`) |

Nguyên tắc thiết kế gốc (giữ nguyên từ tài liệu):
1. Dữ liệu chảy một chiều: BCTC gốc → chẩn đoán rủi ro → quyết định chiến lược.
2. Ngưỡng cảnh báo & giả định là **dữ liệu cấu hình** (màn Setting `b/c`), không hard-code.
3. Tham số pháp lý (thuế suất, trần lãi vay, hạn mức) tách khỏi công thức, **có ngày hiệu lực** — Setting cho chọn theo lịch sử áp dụng, xem PHẦN 1.
4. **Ưu tiên mô hình chuỗi thời gian (time-series), không chỉ giá trị đơn lẻ.** Tham số có ngày hiệu lực (nguyên tắc 3) và chỉ số tài chính đều nên lưu **nhiều điểm dữ liệu theo kỳ**, không chỉ 1 giá trị hiện tại — vừa phục vụ tra cứu lịch sử đúng kỳ BCTC, vừa là nguồn cho biểu đồ xu hướng/thống kê (trend chart, sparkline) thay vì chỉ so sánh 2 điểm "kỳ này/kỳ trước". Áp dụng khi thiết kế field Setting (lưu lịch sử theo ngày hiệu lực) lẫn khi chọn cách hiển thị chỉ số ở màn Main.

**Trạng thái code (2026-07-13):** FE scaffold — khung màn + layout + field mẫu theo `Skill(vue-ui-components)`, **chưa nối API** (BE pending theo yêu cầu). Layout thật dùng: `app-page-layout` + `nts-tab-panel` cho màn `a` nhiều tab, `app-dashboard-layout` cho `fov001/a`, `app-form-layout` cho mọi màn Setting.

---

## 2. Sơ đồ module trong `fn`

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

---

## 3. DANH SÁCH MÀN HÌNH CHI TIẾT (registry)

Cột **VB** = mã văn bản pháp lý ([00-khung-phap-ly.md](./00-khung-phap-ly.md)). Cột **Tài liệu** = file thiết kế chi tiết PHẦN 2.

### 3.1 `fov` — Nhóm Tổng quan · [01-nhom-tong-quan.md](./01-nhom-tong-quan.md)

| Screen key | Biến thể | Tên màn | Nội dung chính | VB |
|---|---|---|---|---|
| fov001 | **a** | Dashboard tổng quan | 5 đèn tín hiệu: Thanh khoản · Hiệu quả · Đòn bẩy · Sinh lời · Tuân thủ pháp lý; Trung tâm thông báo; Chọn DN/kỳ | — |
| fov001 | b | Setting: Cấu hình dashboard & thông báo | Bật/tắt từng đèn, kênh nhận cảnh báo, kỳ so sánh mặc định | — |

### 3.2 `frp` — Nhóm Báo cáo & Dòng tiền · [02-nhom-bao-cao-dong-tien.md](./02-nhom-bao-cao-dong-tien.md)

| Screen key | Biến thể | Tên màn | Nội dung chính | VB |
|---|---|---|---|---|
| frp001 | **a** | Báo cáo tài chính | 7 tab: CĐKT (B01), KQKD (B02), LCTT (B03), Thuyết minh (B09), Chỉ số cơ bản, DuPont mở rộng, Báo cáo quy mô chung | VB-01/02 |
| frp001 | b | Setting: Chế độ kế toán | Chọn TT200 / TT133 → map mã số dòng báo cáo | VB-01/02 |
| frp001 | c | Setting: Kết nối dữ liệu | Import Excel / API phần mềm kế toán–ngân hàng | VB-03 |
| frp002 | **a** | Dòng tiền | 4 tab: Dòng tiền thực tế (CFO/CFI/CFF), Dự báo 13 tuần/tháng, FCF, Số dư tiền mặt tối ưu (Miller-Orr) | VB-07 |
| frp002 | b | Setting: Tham số tiền mặt | Chi phí giao dịch, phương sai dòng tiền, giới hạn dưới Miller-Orr | — |
| frp003 | **a** | Vốn lưu động | 6 tab: CCC, Công nợ (DSO/DPO), Tồn kho, Hạn mức tín dụng ngắn hạn, EOQ, Tồn kho an toàn & ROP | — |
| frp003 | b | Setting: Tham số vốn lưu động | Chi phí đặt hàng, chi phí lưu kho, thời gian giao hàng, mức phục vụ | — |

### 3.3 `frs` — Nhóm Rủi ro & Đòn bẩy · [03-nhom-rui-ro-don-bay.md](./03-nhom-rui-ro-don-bay.md)

| Screen key | Biến thể | Tên màn | Nội dung chính | VB |
|---|---|---|---|---|
| frs001 | **a** | Đòn bẩy & Cấu trúc vốn | 5 tab: DFL/DCL, Hòa vốn EBIT-EPS, Cơ cấu Nợ/VCSH + WACC sơ bộ, Trần lãi vay, Định giá DN có đòn bẩy (APV) | VB-05/06/10 |
| frs001 | b | Setting: Ngưỡng D/E · TIE · DOL/DFL | Ngưỡng cảnh báo đòn bẩy; D/E tham chiếu ngành; D/E≤3 (QĐ13) | VB-10 |
| frs001 | c | Setting: Trần lãi vay NĐ132 | Bật/tắt, khai báo giao dịch liên kết, chọn phiên bản NĐ132/NĐ20-2025 | VB-06 |
| frs002 | **a** | Huy động vốn & Cổ tức | 7 tab: Cổ tức phần dư, Mua lại CP vs Cổ tức tiền mặt, KH huy động vốn dài hạn, Vay hợp vốn, Khoản vay & lịch trả nợ, Hạn mức tín dụng theo NH, Phát hành chứng khoán | VB-11/12/13/16 |
| frs002 | b | Setting: Hạn mức tín dụng theo ngân hàng | Vốn tự có từng NH, % theo lộ trình Đ.136 (14%→10% đến 2029) | VB-11 |
| frs002 | c | Setting: Điều kiện phát hành vốn | Điều kiện trái phiếu (NĐ65), IPO (Luật CK), mua CP quỹ (LDN) | VB-12/13/16 |
| frs003 | **a** | Phòng ngừa rủi ro tỷ giá | 4 tab: HĐ kỳ hạn ngoại hối, Rủi ro tỷ giá dòng tiền XNK (FX gap), Thuê vs Mua tài sản, Danh mục phái sinh | VB-17/18 |
| frs003 | b | Setting: Tỷ giá & đối tác phái sinh | Nguồn tỷ giá, danh sách TCTD được NHNN cấp phép, phân loại thuê TC/HĐ | VB-17/18 |
| frs004 | **a** | Cảnh báo tài chính | 3 tab: Cảnh báo kiệt quệ (Altman Z'), Thỏa thuận chủ nợ (Workout), Thủ tục phục hồi KD | VB-14 |
| frs004 | b | Setting: Ngưỡng cảnh báo phá sản | Ngưỡng vùng Z'; định nghĩa quá hạn >3 tháng (Lớp cảnh báo 2) | VB-14 |

### 3.4 `fst` — Nhóm Chiến lược · [04-nhom-chien-luoc.md](./04-nhom-chien-luoc.md)

| Screen key | Biến thể | Tên màn | Nội dung chính | VB |
|---|---|---|---|---|
| fst001 | **a** | Hoạch định tăng trưởng | 4 tab: Pro forma theo % doanh thu (The Plug), Nhu cầu vốn bổ sung (EFN), Tăng trưởng bền vững, Mô hình tài chính quốc tế | — |
| fst001 | b | Setting: Giả định tăng trưởng | Biến cân bằng (plug), tỷ lệ chi trả cổ tức d, tỷ trọng VCSH mục tiêu | — |
| fst002 | **a** | Thẩm định đầu tư | 6 tab: DOL, NPV/IRR/Payback/PI, So sánh phương án, Phân tích kịch bản, Mô phỏng Monte Carlo, Cây quyết định | VB-05/06 |
| fst002 | b | Setting: Giả định tài chính | Thuế suất theo ưu đãi ngành (không mặc định 20%), lãi suất chiết khấu, tăng trưởng kỳ vọng | VB-05 |
| fst002 | c | Setting: Cấu hình Monte Carlo | Phân phối biến, số vòng lặp, seed; tính lại trần lãi vay mỗi vòng | VB-06 |
| fst003 | **a** | Chi phí vốn & Định giá | 4 tab: Chi phí vốn riêng lẻ, WACC đầy đủ, Beta & CAPM (Hamada/APT), Định giá TP & CP phát hành | VB-05/06 |
| fst003 | b | Setting: Tham số thị trường vốn | Rf, phần bù rủi ro (Rm−Rf), beta ngành tham chiếu, Tc (Hamada) | VB-05 |
| fst004 | **a** | M&A | 4 tab: Định giá M&A (DCF), Phân tích cộng hưởng (Synergy 4 nhóm), Cảnh báo hiệu ứng đồng bảo hiểm, Theo dõi thương vụ | VB-15 |
| fst004 | b | Setting: Ngưỡng tập trung kinh tế | Ngưỡng thông báo M&A (thị phần/tài sản/doanh thu), chi phí & độ trễ xin phép | VB-15 |

### 3.5 `fse` / `fau` — Cài đặt hệ thống & Xác thực · [05-cai-dat-xac-thuc.md](./05-cai-dat-xac-thuc.md)

| Screen key | Biến thể | Tên màn | Nội dung chính | VB |
|---|---|---|---|---|
| fse001 | **a** | Hồ sơ doanh nghiệp | Thông tin DN, loại hình, ngành/địa bàn (→ ưu đãi thuế), kỳ kế toán | VB-03/05 |
| fse001 | b | Chế độ kế toán (SSOT) | Chọn TT200/TT133 toàn hệ thống — nguồn cho frp001/b | VB-01/02 |
| fse002 | **a** | Người dùng & Phân quyền | Vai trò Admin / Kế toán / CFO / Chỉ xem | VB-03 |
| fse002 | b | Bảo mật tài khoản | 2FA, phiên đăng nhập, nhật ký audit (audit trail) | VB-03 |
| fau001 | **a** | Đăng nhập | Đăng nhập tài khoản | — |
| fau001 | b | Đăng ký | Tạo tài khoản/DN mới | — |
| fau001 | c | Quên mật khẩu | Khôi phục mật khẩu | — |
| fau001 | d | Xác thực 2 lớp (2FA) | OTP/authenticator | — |
| fau001 | e | Onboarding | Thiết lập DN lần đầu (chế độ kế toán, kỳ, import BCTC) | VB-01/02 |

---

## 4. Đối chiếu số lượng với bản Final

| Nhóm | Menu (bản Final) | Màn `a` (Main) | Màn Setting `b/c/d` |
|---|---|---|---|
| Tổng quan | 1 | 1 | 1 |
| Báo cáo & Dòng tiền | 3 | 3 | 4 |
| Rủi ro & Đòn bẩy | 4 | 4 | 5 |
| Chiến lược | 4 | 4 | 4 |
| Cài đặt hệ thống | (5 menu setting) | 2 | 2 |
| Xác thực | — | 1 (5 route a–e) | — |
| **Tổng** | | **15 screen key** | **16 biến thể setting** |

> 56 tab MAIN của bản Final được gom vào 15 màn `a` (mỗi màn nhiều tab). 10 tab SETTING + nhóm liên kết được phân bổ thành các biến thể `b/c/d` gắn đúng màn `a` mà chúng cấp tham số. 5 màn xác thực = `fau001` a–e.

---

## 4bis. Đối chiếu với catalog 510 công thức (`demo/001`)

Xem [06-doi-chieu-cong-thuc-catalog.md](./06-doi-chieu-cong-thuc-catalog.md) — bảng tra cứu
`formulaNumber` (1–510) cho từng tab ở trên, nguồn dữ liệu mỗi công thức, và danh sách công
thức đặc thù luật VN **không có sẵn** trong catalog demo (phải viết riêng).

## 5. Ghi chú phạm vi (giữ từ bản Final)

- Lớp **Vận hành ERP** (hóa đơn/thuế, lương, tài sản cố định, mua–bán hàng, 26 màn) **ngoài phạm vi** bộ tài liệu này.
- Nguồn BCTC gốc (B01/B02/B03-DN) lấy qua **nhập tay / import Excel / kết nối phần mềm kế toán** — màn `frp001/c`.
- Chương sách loại có chủ đích: Ch.22 (quyền chọn), Ch.24 (chứng quyền/TP chuyển đổi) — ngoài phạm vi SME/TNHH VN.

---

*Bộ tài liệu này được đóng gói thành skill `fn-financial-screens` — xem `.claude/skills/fn-financial-screens/SKILL.md`.*
