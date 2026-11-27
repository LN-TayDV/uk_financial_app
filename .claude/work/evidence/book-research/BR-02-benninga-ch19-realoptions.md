# BR-02 — Chapter Evidence: Financial Modeling Ch19 Real Options (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 19 — Real Options
**Mục:** 19.1 Overview → 19.3 The Abandonment Option (phần đầu); §19.4–19.5 đọc tiêu đề
**Số trang gốc (in sách):** 493–499 (đã xác minh trực tiếp từ nội dung trang in; offset ~+31 so với trang PDF vật lý, chỉ dùng để mở file)
**Trạng thái artifact:** PARTIAL-COMPLETE — §19.1–19.3 (option to expand, abandonment) DIRECTLY_VERIFIED; §19.4–19.5 (abandonment as puts, biotech) chưa đọc chi tiết.

---

## 1. Khái niệm và định nghĩa

- **Real Options:** quyền chọn thực (trên tài sản thực/dự án) — mở rộng NPV bằng cách tính linh hoạt quản lý (option to wait/expand/abandon/switch).
- **Option to expand (call):** quyền thay/mở rộng đầu tư sau khi thử nghiệm; là call option trên giá trị PV dòng tiền tương lai.
- **Abandonment option (put):** quyền từ bỏ dự án nếu hoạt động kém; là put option ngầm trong nhiều dự án ("option to contract scale").
- **Các real options (Trigeorgis 1996):** option to defer/wait, time-to-build (staged), alter operating scale, abandon, switch inputs/outputs, growth option.
- **NPV underestimate:** NPV chuẩn bỏ qua real options → đánh giá thấp giá trị dự án; real options làm tăng giá trị.
- **State prices:** từ option pricing, dùng định giá dự án có abandonment.

---

## 2. Công thức và ý nghĩa từng biến

**Option to expand — NPV package (trang 494–495):**
```
NPV single machine = NPV(12%, CF) + CF0 = 932.52 − 1000 = −67.48
Project value = NPV(single) + N·OptionValue
```
- `S` = PV dòng tiền tương lai máy = 932.52; `X` = chi phí máy = 1000; `N` = số máy mua thêm (5).

**Black-Scholes cho option to expand (trang 495):**
```
d1 = (LN(S/X) + (r + 0.5σ²)·T)/(σ·√T)
d2 = d1 − σ·√T
Option value = S·N(d1) − X·e^{−rT}·N(d2)
```
- Ví dụ: S=932.52, X=1000, r=6%, T=1, σ=40% → d1=0.1753, d2=−0.2247, N(d1)=0.5696, N(d2)=0.4111 → option value=143.98.
- Project value = −67.48 + 5·143.98 = 652.39.

**Sensitivity theo σ (trang 496):** project value tăng theo σ (1%→−63.48, 40%→652.39, 70%→1191.81) — giá trị đến từ bất định.

**Abandonment (state prices, trang 497):** dự án CF0=−50, CF1∈{100,−50}, CF2∈{...}; định giá bằng state prices qu, qd từ option pricing.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: USD; r, σ theo %; T năm.
- Quy ước: CF0 âm (chi đầu tư); CF tương lai dương/âm.
- Option to expand: S=PV CF tương lai, X=chi phí mở rộng; chỉ exercise được nếu mua máy đầu tiên.
- Black-Scholes cho real options là xấp xỉ (giả định continuous trading, constant r, no early exercise KHÔNG phù hợp real options).
- Real options thường có early exercise (staged) và "dividend" (abandonment pays cash flows) → Black-Scholes chỉ近似.
- State prices từ binomial (Ch16) dùng cho abandonment.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Option to expand (ABC Corp, trang 494–496):** 6 máy, thay 1 máy $1000, CF 220/300/400/200/150, r=12% → NPV single=−67.48; thử 1 máy, nếu OK mua thêm 5; BS: S=932.52, X=1000, r=6%, T=1, σ=40% → option=143.98; project=−67.48+5·143.98=652.39; data table theo σ.
- **Sidebar (trang 496–497):** Black-Scholes KHÔNG phù hợp real options (continuous trading, constant r, no early exercise sai); staged=early exercise, abandonment=pays dividend; chỉ xấp xỉ.
- **Abandonment (trang 497+):** CF0=−50, CF1∈{100,−50}; dùng state prices qu/qd định giá; abandonment = put.

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 494–495: bảng "THE OPTION TO EXPAND" (CF single machine, NPV=−67.48; BS: S=932.52, X=1000, r=6%, T=1, σ=40%, d1=0.1753, option=143.98, project=652.39).
- Trang 496: data table "Project Value as Function of Sigma" (σ 1%→−63.48 ... 70%→1191.81) + biểu đồ.
- Trang 497: bảng abandonment project (CF0=−50, CF1∈{100,−50}).

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Black-Scholes KHÔNG phải công cụ đúng cho real options (tác giả nói rõ "almost certainly no"); chỉ xấp xỉ.
- Real options có early exercise (staged) và dividend (abandonment) → vi phạm giả định BS.
- Project value cực nhạy với σ; σ thấp → project value âm (không đáng đầu tư).
- NPV chuẩn bỏ qua real options → đánh giá thấp; nhưng không phải mọi dự án đều có real option đáng kể.
- State prices approach (binomial) chính xác hơn BS cho abandonment/early exercise.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 19 "Real Options", §19.1, trang 493–494: NPV không tính flexibility; option to wait/expand (call), abandonment (put); Trigeorgis (1996) list real options; NPV underestimate.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 19, §19.2, trang 494–496: option to expand ABC Corp; NPV single=−67.48; BS `option=S·N(d1)−X·e^{−rT}N(d2)`, S=932.52, X=1000, r=6%, T=1, σ=40% → option=143.98, project=652.39; data table theo σ.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 19, §19.2 sidebar, trang 496–497: Black-Scholes KHÔNG phù hợp real options (continuous trading, constant r, no early exercise sai); staged=early exercise, abandonment=dividend.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 19, §19.3, trang 497+: abandonment option; state prices qu/qd; CF0=−50, CF1∈{100,−50} (chưa đọc chi tiết §19.4–19.5).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 493–494 | Real options overview, Trigeorgis list | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 494–496 | Option to expand, BS valuation, project=652.39 | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 496–497 | Sidebar BS không phù hợp, abandonment intro | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 497–499 | Abandonment as puts, biotech | INVENTORIED | Chỉ tiêu đề, chưa đọc chi tiết |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch19-Expand-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 19 | 19.1–19.2 | 493–496 | Real options (Trigeorgis list), option to expand = BS call S=932.52 X=1000 → 143.98, project=652.39, NPV underestimate | DIRECTLY_VERIFIED | Real options / capital budgeting (CFN/APA) | none-yet | `BR-02-benninga-ch19-realoptions.md` |
| BR-02-benninga-ch19-BS-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 19 | 19.2 sidebar | 496–497 | Black-Scholes KHÔNG phù hợp real options (early exercise, dividend); chỉ xấp xỉ | DIRECTLY_VERIFIED | Real options limitations (CFN/ANL) | none-yet | `BR-02-benninga-ch19-realoptions.md` |
| BR-02-benninga-ch19-Abandon-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 19 | 19.3 | 497+ | Abandonment option (put), state prices qu/qd, CF0=−50 CF1∈{100,−50} | INVENTORIED | Abandonment option (CFN) | none-yet | `BR-02-benninga-ch19-realoptions.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch19 Real Options / §19.1–19.3 (+ §19.4–19.5 inventory)
- Trang in cuối đã xử lý: **497** (chi tiết); 499 (inventory)
- Trang dừng: 497 (§19.4 abandonment as puts, §19.5 biotech chưa đọc chi tiết)
- Next session resume: Ch19 §19.4–19.5 (p497–499) hoặc Ch13 Black-Litterman (p218+) hoặc Ch15 options intro.