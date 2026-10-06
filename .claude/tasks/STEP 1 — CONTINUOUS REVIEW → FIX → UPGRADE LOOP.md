# STEP 1 — CONTINUOUS REVIEW → FIX → UPGRADE LOOP

## 1. MỤC TIÊU

Thực hiện STEP 1 theo vòng lặp bắt buộc:

**REVIEW → ROOT CAUSE → FIX → RESEARCH → VERIFY → UPGRADE → RE-REVIEW**

Không được chạy một lần rồi kết thúc.

Mục tiêu cuối cùng là tạo ra một STEP 1 đủ mạnh để xây dựng:

**Legal → Policy → Computational → Mathematical → Financial → Causal → Exposure → Shock → Portfolio → Domain Knowledge**

làm nền tảng cho STEP 2 — DDD Domain Design.

---

## 2. FILE CẦN LÀM VIỆC

### Review

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\tasks\REVIEW STEP 1 — GOVERNMENT POLICY KNOWLEDGE.md`

### Task cần nâng cấp

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\tasks\STEP 1 — GOVERNMENT POLICY RESEARCH → DOMAIN KNOWLEDGE.md`

---

# 3. BƯỚC 1 — REVIEW

Đọc toàn bộ REVIEW và đối chiếu với kết quả nghiên cứu thực tế.

Không chỉ đọc kết luận của review.

Kiểm tra trực tiếp xem nghiên cứu đã thực sự:

- đọc và xác minh nguồn luật chính thức chưa;
- bao phủ đủ nhóm luật tài chính liên quan chưa;
- phân tích đúng Law → Article → Rule chưa;
- xử lý amendment / replacement / repeal chưa;
- xử lý effective date và temporal semantics chưa;
- xử lý applicability / condition / exception / constraint chưa;
- tách legal fact khỏi economic/financial inference chưa;
- xây dựng computational semantics chưa;
- bảo toàn mathematical semantics chưa;
- xác định financial impact chưa;
- xây dựng causal transmission chưa;
- xây dựng company / industry exposure chưa;
- mô hình hóa policy shock chưa;
- truyền tác động tới risk / valuation / portfolio chưa;
- tạo domain candidates có bằng chứng chưa;
- có provenance và reverse trace chưa.

Đặc biệt phải tìm:

**thiếu, sai, mâu thuẫn, duplicate, assumption không có nguồn, mapping sai và blind spot.**

---

# 4. BƯỚC 2 — ROOT CAUSE

Mỗi vấn đề phải truy ngược về **nguyên nhân gốc**, không chỉ sửa triệu chứng.

Phân loại nguyên nhân:

```text
LEGAL SOURCE
LEGAL COVERAGE
LEGAL INTERPRETATION
VERSION / TEMPORAL
APPLICABILITY
POLICY MODEL
COMPUTATIONAL MODEL
MATHEMATICAL MODEL
FINANCIAL MODEL
CAUSAL MODEL
EXPOSURE MODEL
SHOCK MODEL
PORTFOLIO MODEL
DOMAIN DISCOVERY
PROVENANCE
GRAPH / TRACEABILITY
RESEARCH METHODOLOGY
```

Nếu cùng một lỗi xuất hiện nhiều lần, không patch từng chỗ.

Phải sửa **research methodology** gây ra lỗi.

Nguyên tắc:

> **ROOT CAUSE > PATCH**

---

# 5. BƯỚC 3 — FIX TASK

Dùng kết quả review + root cause để **sửa trực tiếp file STEP 1**:

`STEP 1 — GOVERNMENT POLICY RESEARCH → DOMAIN KNOWLEDGE.md`

Không tạo thêm hàng loạt task/report phụ.

Task mới phải:

- giữ lại requirement đúng của phiên bản cũ;
- bổ sung những gì review phát hiện thiếu;
- sửa methodology nếu methodology sai;
- loại bỏ requirement trùng lặp;
- làm rõ những phần còn ambiguity;
- nâng chất lượng nghiên cứu thay vì chỉ đổi câu chữ.

---

# 6. BƯỚC 4 — RESEARCH / REBUILD

Sau khi task được nâng cấp, phải thực sự chạy lại phần nghiên cứu bị ảnh hưởng.

Không được chỉ sửa Markdown rồi tuyên bố DONE.

Nếu thay đổi methodology làm ảnh hưởng các kết quả cũ:

```text
RESEARCH AGAIN
→ REBUILD AFFECTED KNOWLEDGE
→ REBUILD AFFECTED GRAPH
→ RECHECK DOWNSTREAM IMPACT
```

Không cần chạy lại mọi thứ nếu defect chỉ cục bộ.

Nhưng nếu root cause mang tính hệ thống thì phải chạy lại toàn bộ affected scope.

---

# 7. BƯỚC 5 — VERIFY

Sau mỗi lần fix phải kiểm tra:

### Legal

`Source → Document → Article → Rule`

### Policy

`Rule → Parameter → Condition → Exception → Constraint → Applicability`

### Computational

`Input → Condition → Transformation → Operation → Output`

### Mathematical

`Scalar / Vector / Matrix / Time Series / Constraint / Optimization`

### Financial

`Business Driver → Financial Variable → Cash Flow → Valuation / Risk`

### Causal

`Policy → Driver → Financial Impact → Valuation`

### Exposure

`Company → Industry → Policy Exposure`

### Shock

`Policy Change → Policy Shock → Financial Shock`

### Portfolio

`Company Impact → Portfolio Impact`

### Domain

`Knowledge → Domain Candidate → Step 2`

---

# 8. GRAPH PHẢI TRACE ĐƯỢC HAI CHIỀU

Forward:

```text
LAW
→ POLICY
→ RULE
→ PARAMETER
→ FINANCIAL VARIABLE
→ EXPOSURE
→ POLICY SHOCK
→ RISK / VALUATION
→ PORTFOLIO
```

Reverse:

```text
PORTFOLIO RESULT
→ COMPANY
→ EXPOSURE
→ FINANCIAL VARIABLE
→ POLICY RULE
→ ARTICLE
→ LEGAL DOCUMENT
→ ORIGINAL SOURCE
```

Nếu không trace được thì chưa đạt.

---

# 9. REVIEW PHẢI CHỐNG CÁC LỖI SAU

Đặc biệt kiểm tra:

```text
LAW → ENTITY
```

không được suy ra máy móc.

Không được:

```text
UNKNOWN → SCALAR
UNKNOWN → CURRENT POLICY
UNKNOWN → FINANCIAL RULE
```

Không được dùng:

```text
LATEST = CURRENT
```

Không được biến:

```text
Legal Fact
```

thành:

```text
Financial Impact
```

mà không có transmission model.

Không được chỉ nghiên cứu **direct impact** mà bỏ:

```text
INDIRECT
SECOND_ORDER
FEEDBACK
OPTIONALITY
CONSTRAINT
```

Không được tạo domain candidate chỉ vì một thuật ngữ xuất hiện nhiều.

---

# 10. MỖI VÒNG PHẢI NÂNG CẤP

Sau mỗi iteration phải xác định:

```text
What was wrong?
Why was it wrong?
What was changed?
What was re-researched?
What became better?
What remains unresolved?
```

Iteration sau phải **tốt hơn iteration trước** về ít nhất một mặt:

- legal coverage;
- source verification;
- temporal accuracy;
- applicability;
- computational semantics;
- mathematical semantics;
- financial transmission;
- causal graph;
- exposure;
- shock;
- portfolio propagation;
- provenance;
- reverse trace;
- domain quality;
- research methodology.

Không được tạo iteration chỉ để đổi wording.

---

# 11. REGRESSION CHECK

Sau mỗi fix phải kiểm tra:

```text
FIXED DEFECT
+
RELATED KNOWLEDGE
+
PREVIOUSLY VALID RESULTS
+
GRAPH INTEGRITY
+
PROVENANCE
+
REVERSE TRACE
```

Một fix tạo ra lỗi mới hoặc làm hỏng kết quả cũ thì iteration chưa đạt.

---

# 12. GAP KHÔNG ĐƯỢC GIẤU

Nếu chưa thể kết luận:

```text
UNKNOWN
```

Nếu thiếu nghiên cứu:

```text
GAP
```

Nhưng phải ghi rõ:

```text
WHY
IMPACT
AFFECTED MODEL
NEXT RESEARCH
STATUS
```

Không được dùng assumption để lấp GAP.

Nguyên tắc:

> **UNKNOWN > WRONG**

---

# 13. ĐIỀU KIỆN DỪNG

Không dừng chỉ vì task đã chạy xong.

Tiếp tục vòng:

**REVIEW → ROOT CAUSE → FIX → RESEARCH → VERIFY → UPGRADE**

nếu còn:

- Critical issue;
- High issue;
- sai legal interpretation;
- thiếu provenance quan trọng;
- broken reverse trace;
- broken temporal model;
- financial transmission không có căn cứ;
- domain candidate không có evidence;
- systemic methodology defect.

Chỉ dừng khi:

### SOUND

hoặc:

### SOUND WITH EXPLICIT GAPS

và tất cả GAP còn lại đều được ghi rõ, không có silent assumption.

---

# 14. FINAL REQUIREMENT

Không được:

- review cho có;
- chỉ viết report;
- chỉ sửa Markdown;
- patch từng triệu chứng;
- tạo hàng loạt file phụ;
- tuyên bố DONE sớm.

Phải thực sự:

```text
REVIEW
↓
FIND DEFECT
↓
ROOT CAUSE
↓
UPGRADE STEP 1 TASK
↓
RESEARCH / REBUILD
↓
VERIFY
↓
REGRESSION
↓
RE-REVIEW
↓
UPGRADE AGAIN
↓
...
```

**Lặp cho đến khi hệ thống đạt quality gate thực sự.**

Mục tiêu không phải hoàn thành một task.

Mục tiêu là **mỗi vòng làm cho STEP 1 mạnh hơn, sâu hơn, chính xác hơn và đáng tin cậy hơn vòng trước.**