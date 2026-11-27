# BR-02 — Chapter Evidence: Financial Modeling Ch21 Immunization (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 21 — Immunization Strategies (dùng duration để phòng vệ danh mục trái phiếu)
**Mục:** 21.1 Overview → 21.5 Building a Better Mousetrap (match second derivatives)
**Số trang gốc (in sách):** 539–547 (đã xác minh trực tiếp từ nội dung trang in 540–547 trong extract PDF 548–585; offset ~+31 so với trang PDF vật lý, chỉ dùng để mở file)
**Trạng thái artifact:** COMPLETE — §21.1–21.5 DIRECTLY_VERIFIED (định nghĩa immunization, mô hình cơ bản, ví dụ số 3 trái phiếu, convexity, second-derivative matching).

---

## 1. Khái niệm và định nghĩa

- **Immunization (phòng vệ):** danh mục trái phiếu được "immunized" nếu có cùng payoff tại một thời điểm tương lai xác định, bất kể cấu trúc lãi suất (term structure) diễn biến ra sao.
- **Nghĩa vụ tương lai (obligation) Q:** ví dụ công ty bảo hiểm biết chắc phải chi trả Q ở tương lai; giá trị chiết khấu hiện tại `V0 = Q/(1+r)^N`.
- **Hedging bằng trái phiếu:** firm nắm trái phiếu có giá trị `VB = V0` (bằng giá trị chiết khấu của nghĩa vụ); stream payment P1..PM.
- **Điều kiện immunization (first-order):** duration của tài sản = duration của nghĩa vụ. Tương đương first-order, không phải "true equality".
- **Giả định nền:** term structure phẳng HOẶC dịch chuyển song song (parallel up/down).
- **Convexity:** độ cong của terminal value theo YTM; danh mục convexity cao hơn → overfund nhiều hơn khi lãi suất đổi → ưa thích (Redington 1952).
- Chỉ dùng **Macaulay duration** (định nghĩa Ch20); các định nghĩa duration/immunization khác (Bierwag, Cox-Ingersoll-Ross, Vasicek) không dùng ở đây.

---

## 2. Công thức và ý nghĩa từng biến

**Giá trị hiện tại nghĩa vụ (trang 539):**
```
V0 = Q / (1 + r)^N
```
- `Q`: obligation tương lai; `r`: discount rate; `N`: số năm đến hạn.

**Giá trị trái phiếu (trang 539):**
```
VB = Σ_{t=1..M} Pt/(1+r)^t
```

**Khai triển first-order của nghĩa vụ (trang 539–540):**
```
ΔV0 ≈ (dV0/dr)·Δr = [−N·Q/(1+r)^{N+1}]·Δr
```

**Khai triển first-order của trái phiếu (trang 540):**
```
ΔVB ≈ (dVB/dr)·Δr = [−Σ_{t=1..M} t·Pt/(1+r)^{t+1}]·Δr
```

**Điều kiện immunization (trang 540) — sau khi rút gọn với VB=V0=Q/(1+r)^N:**
```
N = (1/VB)·Σ_{t=1..M} t·Pt/(1+r)^t   ⇔   Duration(asset) = Duration(obligation) = N
```

**Convexity / match second derivative (trang 546):**
```
N(N+1) = (1/VB)·Σ_{t=1..M} t(t+1)·Pt/(1+r)^t
```
- Match cả first-order (duration) và second-order (convexity) để terminal value ít nhạy với Δyield nhất.

**Trọng số danh mục để đạt duration mục tiêu (trang 545):**
```
λ·Duration_Bond1 + (1−λ)·Duration_Bond3 = 10
λ = (10 − D3)/(D1 − D3) = (10 − 14.6361)/(7.6655 − 14.6361) = 0.6651
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: D, N theo năm; Q, Pt, VB, V0 theo USD; r, YTM theo %.
- **Hai giới hạn then chốt (trang 540–541):**
  1. Immunization chỉ đúng cho **first-order approximation** — first-order equality ≠ "true" equality (ví dụ số cho thấy chênh lệch lớn). Trích Animal Farm (Orwell): "All animals are equal, but some animals are more equal than others."
  2. Giả định term structure **phẳng hoặc dịch chuyển song song** — "poor approximation of reality"; các lý thuyết term structure khác cho định nghĩa duration/immunization khác (Bierwag 1981/1983; Cox-Ingersoll-Ross 1985; Vasicek 1977). Gultekin-Rogalski (1984) thực nghiệm: Macaulay duration works at least as well as alternatives.
- Duration danh mục = trung bình có trọng số duration tài sản.
- Convexity cao hơn luôn preferable khi so sánh hai danh mục cùng immunized cho một nghĩa vụ.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Bài toán immunization (trang 541):** nghĩa vụ year-10, PV = $1,000 → FV tại 6% = $1,000·(1.06)^10 = **$1,790.85**. Mua $1,000 market value trái phiếu để immunize.
- **Ba trái phiếu (YTM hiện hành 6%):**
  - Bond 1: 10y, coupon 6.7%, face $1,000 → price **$1,051.52**, duration **7.6655**.
  - Bond 2: 15y, coupon 6.988%, face $1,000 → price **$1,095.96**, duration **10.0000**.
  - Bond 3: 30y, coupon 5.9%, face $1,000 → price **$986.24**, duration **14.6361**.
  - Face value mua để có $1,000 market value: Bond1 $951.00, Bond2 $912.44, Bond3 $1,013.96.
  - Duration tính bằng VBA home-made `dduration(maturity, coupon, YTM, 1)`.
- **Cơ chế (trang 542, bond 30y):** khi rate tăng → reinvested coupons tăng nhưng bond value giảm; khi rate giảm → ngược lại; chỉ tại 6% không đổi mới khớp chính xác $1,790.85.
- **Kết quả khi YTM không đổi 6% (trang 543):** cả 3 bond đều cho terminal wealth $1,790.85 (Bond2: reinvested coupons $921.07 + bond value $1,041.62 = $1,962.69 × 0.91244 = $1,790.85).
- **Khi YTM rơi xuống 5% (trang 544):** Bond1 → $1,752.43 (thiếu), Bond3 → $1,880.14 (thừa), Bond2 → $1,792.97 (≈ không đổi vì duration = 10). Kết luận: **mua Bond 2** để immunize.
- **Convexity (trang 545–546):** danh mục $665.09 Bond1 + $344.91 Bond3 (λ=0.6651) cũng có duration 10 nhưng terminal value **không đổi** khi YTM biến động và **more convex** hơn Bond2 đơn lẻ → overfund nhiều hơn → preferable (Redington 1952 rule).
- **Footnote arbitrage (trang 546):** convexity cao hơn cho thấy **không thể có parallel shift** — nếu parallel shift mô tả bất định term structure thì chọn được vị thế luôn hưởng lợi = arbitrage → impossible (Zvi Wiener).
- **§21.5 Building a Better Mousetrap (trang 546–547):** ngoài match first derivative (duration), match thêm second derivative (convexity) bằng `N(N+1)=(1/VB)Σ t(t+1)Pt/(1+r)^t`; ví dụ 4 trái phiếu (Bond2 duration=10 là bạn cũ).

---

## 5. Bảng / dataset / kết quả số then chốt

**Bảng giá & duration 3 trái phiếu (trang 542):**
| | Bond 1 | Bond 2 | Bond 3 |
|---|---|---|---|
| Coupon | 6.70% | 6.988% | 5.90% |
| Maturity | 10 | 15 | 30 |
| Price | $1,051.52 | $1,095.96 | $986.24 |
| Face per $1,000 MV | $951.00 | $912.44 | $1,013.96 |
| Duration | 7.6655 | 10.0000 | 14.6361 |

**Terminal wealth @ 6% (trang 543):** Bond1 $1,883.11×0.9510=$1,790.85; Bond2 $1,962.69×0.91244=$1,790.85; Bond3 $1,766.20×1.0140=$1,790.85.
**Terminal wealth @ 5% (trang 544):** Bond1 $1,752.43; Bond2 $1,792.97; Bond3 $1,880.14.
**Danh mục Bond1&3 @ 7% (trang 545):** product $1,794.84 (more stable). λ Bond1=0.6651, Bond3=0.3349.

---

## 6. Giới hạn / tranh luận / điểm chưa chắc chắn

- Immunization first-order chỉ đúng xấp xỉ; "true equality" sai khác (chính Benninga nhấn mạnh).
- Giả định parallel shift term structure là "poor approximation of reality"; footnote Wiener chỉ ra mâu thuẫn: nếu parallel shift đúng thì có arbitrage.
- Macaulay duration restricted; các định nghĩa thay thế tồn tại nhưng Gultekin-Rogalski (1984) cho thấy Macaulay works at least as well.
- §21.5 chỉ nêu ví dụ 4 trái phiếu, phần chi tiết numeric table chưa đọc hết (extract dừng giữa bảng §21.5).

---

## 7. Trích dẫn nguồn

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 21, §21.1–21.5, trang 539–547: định nghĩa immunization, mô hình cơ bản, ví dụ 3 trái phiếu (Bond1/2/3, durations 7.6655/10.0000/14.6361), convexity, second-derivative matching.
- Trích dẫn trong sách: Redington (1952); Bierwag et al. (1981, 1983a, 1983b); Cox, Ingersoll & Ross (1985); Vasicek (1977); Gultekin & Rogalski (1984); Orwell *Animal Farm*; Zvi Wiener (footnote arbitrage).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 539 | Overview, định nghĩa immunization, V0=Q/(1+r)^N, VB | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 540 | First-order ΔV0/ΔVB, điều kiện duration asset=obligation, proposition, 2 limitations | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 541 | Numerical example, 3 bonds mô tả, immunization problem schematic | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 542 | Bảng price/duration 3 bonds (7.6655/10.0000/14.6361) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 543 | Terminal wealth @6% = $1,790.85 cả 3 bonds | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 544 | Terminal wealth @5% (Bond1 thiếu/Bond3 thừa/Bond2≈) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 545 | Convexity, danh mục Bond1&3 λ=0.6651, duration 10 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 546 | Redington rule, footnote arbitrage (Wiener) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 546–547 | §21.5 second-derivative match N(N+1) formula, 4-bond example | DIRECTLY_VERIFIED (công thức) / PARTIAL (bảng số) | Bảng §21.5 chưa đọc hết |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch21-Def-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 21 | 21.1–21.2 | 539–540 | Immunization def, V0=Q/(1+r)^N, điều kiện Duration(asset)=Duration(obligation)=N first-order, 2 limitations (first-order + parallel shift) | DIRECTLY_VERIFIED | Bond immunization (FIX/ANL) | none-yet | `BR-02-benninga-ch21-immunization.md` |
| BR-02-benninga-ch21-Example-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 21 | 21.3 | 541–544 | 3 bonds durations 7.6655/10.0000/14.6361, terminal wealth @6%=$1,790.85, @5% Bond2≈$1,792.97, buy Bond2 | DIRECTLY_VERIFIED | Immunization example (FIX) | none-yet | `BR-02-benninga-ch21-immunization.md` |
| BR-02-benninga-ch21-Convexity-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 21 | 21.4–21.5 | 545–547 | Danh mục λ=0.6651 duration 10 more convex, Redington rule, footnote arbitrage (Wiener), N(N+1)=Σ t(t+1)Pt/(1+r)^t second-derivative match | DIRECTLY_VERIFIED | Portfolio convexity (FIX/ANL) | none-yet | `BR-02-benninga-ch21-immunization.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch21 Immunization / §21.1–21.5
- Trang in cuối đã xử lý: **547**
- Trang dừng: 547 (§21.5 bảng số 4-bond chưa đọc hết; Ch22 Term Structure p548+ chưa đọc)
- Next session resume: Ch22 Term Structure (Nelson-Siegel, p548+) hoặc Ch23 Risky Bonds (default/Markov) hoặc Ch7 Leasing (p179).