# SET-CFO-01 — Tham số WACC & CAPM

| | |
|--|--|
| **Loại** | Setting |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Menu** | Phân tích CFO → Cài đặt → WACC |
| **Persona chính** | CFO, QTV |
| **Priority MVP** | P1 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Cấu hình Rf, β, cơ cấu vốn và chi phí vay để tính WACC — feed CFO-03, CFO-04 và GOV paramHash.

## 2. User story

> Là **CFO**, tôi muốn **nhập tham số CAPM và cơ cấu nợ/vốn**, để **NPV và mô phỏng chiến lược dùng cùng một WACC**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| CFO-03 thiếu WACC | Banner | SET-CFO-01 |
| GOV checklist | WACC params | SET-CFO-01 |

## 4. Bố cục (wire)

```
┌─ Tham số WACC & CAPM ────────────────────────────────────────────────────────────┐
│ Card «CAPM»                                                                      │
│   Rf * (%) | Rm−Rf * (%) | Beta *                                                │
│   [Lấy Rf từ thị trường — P1 SET-MKT]                                            │
│ Card «Cơ cấu & nợ»                                                               │
│   Nợ/(nợ+VCSH) * | Chi phí vay TT * | Thuế TNDN (SYS readonly)                   │
│ Card «Kết quả»                                                                   │
│   Re (auto) | Rd sau thuế (auto) | WACC (auto, lớn)                              │
│   Tooltip: Re = Rf + β×(Rm−Rf); WACC = E/V×Re + D/V×Rd×(1−T)                     │
│ Sticky: [Lưu] [Hủy]                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `LaiSuatPhiiRuiRo` | Rf | % | ✓ | Trái CP VN 10Y |
| `PhanBuRuiRoTM` | Rm−Rf | % | ✓ | VN-Index equity premium |
| `Beta` | Beta | Số | ✓ | ≥ 0 |
| `TyLeNoVCSH` | Nợ/(nợ+VCSH) | % | ✓ | D/V; E/V = 1 − D/V |
| `ChiPhiVayTruocThue` | Chi phí vay TT | % | ✓ | Rd trước thuế |
| `ThueSuatTNDN` | Thuế TNDN | % | | SET-SYS-02 readonly |
| `ChiPhiVonCoPhan` | Re | % | | Auto: Rf + β×(Rm−Rf) |
| `EBITDA` | EBITDA kỳ | Tiền | | BCTC — feed trần lãi vay #189 |
| `LaiVayThucTe` | Chi phí lãi vay thực tế | Tiền | | BCTC |
| `TranLaiVay30` | Trần khấu trừ 30% EBITDA | Tiền | | Auto: 30% × EBITDA — NĐ 132/2020 |
| `PhanLaiVayVuotTran` | Phần vượt trần | Tiền | | Auto: max(0, LaiVayThucTe − Tran) — không có lá chắn thuế |
| `ChiPhiVaySauThue` | Rd sau thuế — điều chỉnh trần lãi vay | % | | Auto: Rd×(1−T) trên phần ≤ trần + Rd gộp trên phần vượt (không còn Rd×(1−T) đơn thuần nếu có phần vượt) |
| `WACC` | WACC | % | | Auto readonly |
| `BetaNganh` | Beta ngành (peer, chưa unlever) | Số | ✓ | GD/Tham chiếu ngành |
| `DENganh` | D/E bình quân ngành (peer) | Số | ✓ | GD/Tham chiếu ngành |
| `BetaUnleveredNganh` | Beta unlevered ngành | Số | | Auto = `#89`: BetaNganh/(1+(1−T)×DENganh) |
| `DEDoanhNghiep` | D/E của chính DN | Số | | Auto từ `TyLeNoVCSH` (D/V) |
| `BetaRelever` | Beta relever theo D/E DN | Số | | Auto = `#90`/`#232`: BetaUnleveredNganh×(1+(1−T)×DEDoanhNghiep) — **tham khảo**, không tự ghi đè `Beta` |

**Công thức:** Re = Rf + β×(Rm−Rf); WACC = E/V×Re + D/V×Rd sau thuế điều chỉnh.
**Hamada relever (`#89/90/232`):** đọc chéo Beta từ DOL/DFL của chính DN thay vì dùng Beta ngành thô — unlever Beta ngành theo đòn bẩy ngành, rồi relever theo đòn bẩy thật của DN, trước khi đưa vào CAPM.
**Trần lãi vay (#189, #191–192, #196):** Căn cứ Nghị định 132/2020/NĐ-CP — DN có giao dịch liên kết chỉ khấu trừ thuế tối đa 30% EBITDA cho chi phí lãi vay; phần vượt không có lá chắn thuế, được chuyển tiếp tối đa 5 năm nếu phát sinh NOL.

## 6. Table · Chart · Đa kỳ

N/A — tham số scalar; lịch sử đổi param → audit GOV (paramHash).

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Lưu** | Persist + cập nhật paramHash draft | CFO, QTV |
| **Hủy** | Discard về giá trị đã lưu | CFO |
| **Lấy Rf từ thị trường** | Prefill Rf (P1 SET-MKT) | CFO |

## 8. Quy tắc & validation

1. % nhập: Rf, Rm−Rf, Rd, D/V ∈ [0, 100]; Beta ∈ [0, 5] (warn nếu > 3).
2. WACC / Re / Rd sau thuế **tính auto** — không sửa tay.
3. Thay đổi sau CERT → banner: cần reopen GOV để chốt lại paramHash.
4. Dirty form: Hủy hỏi confirm nếu đã sửa.
5. `BetaRelever` chỉ là **giá trị tham khảo** hiển thị cạnh `Beta` đang cấu hình — nút "Áp dụng vào Beta ở bảng trên" phải copy giá trị sang `Beta` tường minh qua thao tác người dùng, không tự động ghi đè khi 2 giá trị lệch nhau.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cfo/wacc` |
| GET | `/settings/cfo/wacc/preview` — body field → computed Re, Rd*, WACC |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa cấu hình | *"Chưa có WACC — bắt buộc cho NPV."* |
| Sau CERT | *"Đã CERT — đổi WACC sẽ mở lại kiểm soát tham số trên GOV."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCFO01-01 | Nhập đủ field | Lưu | WACC = công thức đúng (±0,01%) |
| UAT-SETCFO01-02 | Đổi beta | Preview | WACC đổi realtime trước Lưu |
| UAT-SETCFO01-03 | Beta = −1 | Lưu | Lỗi validation |
| UAT-SETCFO01-04 | Sau CERT đổi Rf | Lưu | Banner GOV paramHash |
| UAT-SETCFO01-05 | Lãi vay thực tế > 30% EBITDA | Xem Kết quả | Rd sau thuế tính tách phần vượt (không lá chắn thuế) — WACC tăng so với công thức đơn thuần Rd×(1−T) |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | SET-MKT feed Rf live | P1 | G6 gap |
| 4 | ~~Lệch số học WACC~~ | ✅ Done | **Sửa 19/07/2026 (Prototype Refactor — CFO first, user xác nhận hướng "tính lại đúng theo input hiển có, sửa đồng bộ mọi nơi").** Tính lại đúng chuỗi Re→Rd sau thuế→WACC từ **chính input đang hiển thị** trên màn này, không đổi bất kỳ input nào: hệ số hiệu dụng Rd-sau-thuế = (Trần/LãiVayThựcTế)×(1−T) + (1−Trần/LãiVayThựcTế)×1 = (13,5/15)×0,8 + (1,5/15)×1 = **0,82** — áp dụng thống nhất cho cả 4 kỳ vì EBITDA/Lãi vay thực tế lịch sử theo quý không có trên màn này (chỉ có số kỳ hiện tại từ BCTC); không bịa thêm số liệu lịch sử. Kết quả kỳ hiện tại (2026-Q2): Re=12,825% (đúng CAPM, không đổi) → Rd sau thuế=9,8%×0,82=**8,04%** (trước: 8,21%, sai) → WACC=0,65×12,825+0,35×8,04=**11,15%** (trước: 12,6%, sai). 3 kỳ lịch sử cũng tính lại cùng công thức: Rd sau thuế 7,71/7,87/7,95%, WACC 10,41/10,66/10,88%. **Canonical WACC dùng để trích dẫn ở mọi màn khác: 11,15% (làm tròn hiển thị "11,1–11,2%" tuỳ chỗ)** — đã đồng bộ CFO-01/03/04/06 cùng đợt (xem Nhật ký các màn đó); CFO-05/09 dùng theo hạn mức TCTD/VB-11 riêng, không trích dẫn trực tiếp WACC nên không cần sửa. Card "Kết quả" giờ **tính live qua JS** khi đổi Rf/Rm-Rf/Beta/D-V/Rd (badge "Xem trước — chưa Lưu" hiện khi preview, đúng UAT-SETCFO01-02) — trước đó 3 card đều static, không có `<script>` nào, tự động fail UAT của chính SPEC này. |
| 2 | ~~Hamada relever Beta~~ | ✅ Done | Panel "Ước tính Beta (Hamada)" thêm 2026-07-18 (Screen Ecosystem Design) — đóng gap `legacy fst003/a` |
| 3 | Time-series lưu Rf/ERP/Beta theo ngày | P2 | Hiện đã có cột đa kỳ (3 kỳ trước + hiện tại) trong bảng CAPM — đủ cho xu hướng ngắn; chưa phải kho lưu trữ dài hạn truy vấn được như legacy `fst003/b` mô tả |

**Đã đóng:** Form layout 3 card + Lưu/Hủy + validation + preview API. **Trần lãi vay NĐ 132/2020** (#189/191–192/196) đã lên mock — thẻ riêng trước Thẻ Kết quả, Rd sau thuế tính tách phần lãi vay vượt trần. Đây là gap pháp lý quan trọng nhất trong kế hoạch 510 công thức (APV/WACC trước đây tính lá chắn thuế không giới hạn, sai nếu DN có giao dịch liên kết). **2026-07-18:** thêm panel Hamada relever Beta + deep-link "Xem xu hướng WACC" sang MAIN-TS-01 (thay vì tự vẽ chart trend riêng ở đây — dùng chung TS Hub).

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- SYS-02: [SET-SYS-02](../SET-SYS-02/)
- MAIN-TS-01 (xu hướng WACC): [MAIN-TS-01.md](../HOME-00/index.html#home00-multiseries)
