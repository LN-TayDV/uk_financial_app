# TEMPLATE — Screen Design Critique Report

> **Dùng cho:** mỗi màn hình, điền vào `.claude/screens/SCREEN_MASTER/review/screens/{SCREEN_ID}.md`.
> **Bản chất:** đây là **vòng phản biện**, không phải bảng kiểm tra. Mục tiêu là **tìm ra
> vấn đề**, không phải xác nhận rằng không có vấn đề.
>
> **Quy tắc bắt buộc:** mục §5 (những điểm chưa tối ưu) phải có nội dung. Nếu thật sự
> không tìm ra điểm nào, §5 phải ghi rõ **đã kiểm tra những gì**, **bằng chứng nào
> hỗ trợ kết luận**, và **vì sao giữ nguyên thiết kế**. "Không thấy vấn đề" không phải
> là một kết luận hợp lệ nếu không có bằng chứng.

---

## 1. The screen, restated from the domain (không phải từ màn hình)

> Nếu phần này viết lại y hệt SPEC §1/§2 thì vòng phản biện chưa bắt đầu — nó đã
> chấp nhận màn hình làm chuẩn. Phần này phải bắt nguồn từ `domain/design.md` /
> `entity/design.md`.

| Question | Answer (with source) |
|---|---|
| What business decision does this screen support? | |
| Who is the actor and what are they accountable for? | |
| What must they be able to do after looking at it? | |
| What would make this screen *wrong*, from the domain's point of view? | |
| Which entity owns the truth shown here? | |
| Which calculation produces each non-obvious number? | |

## 2. Critique — against the business requirement

> Không hỏi "màn này có lỗi không". Hỏi "màn này có phục vụ đúng việc không".

| # | Question | Finding | Severity | Evidence | Finding ID |
|---|---|---|---|---|---|
| 2.1 | Does the screen answer the business question, or a nearby easier one? | | | | |
| 2.2 | Is anything on the screen *not* needed for that question? | | | | |
| 2.3 | Is something needed for that question **missing**? | | | | |
| 2.4 | Does the primary action exist and is it the right one? | | | | |
| 2.5 | Would a domain expert recognise this screen as *their* screen? | | | | |

## 3. Critique — against information architecture

| # | Question | Finding | Severity | Evidence | Finding ID |
|---|---|---|---|---|---|
| 3.1 | Is the most important information visible without scrolling? | | | | |
| 3.2 | Is the reading order the task order? | | | | |
| 3.3 | Is anything visually loud but analytically secondary? | | | | |
| 3.4 | Are the things to be compared actually comparable on screen? | | | | |
| 3.5 | Does the layout survive 10× the data? | | | | |
| 3.6 | Is the navigation in/out unambiguous? | | | | |
| 3.7 | Was a better layout available and rejected for a bad reason? | | | | |

## 4. Critique — against visual quality

| # | Question | Finding | Severity | Evidence | Finding ID |
|---|---|---|---|---|---|
| 4.1 | Does the visual hierarchy match the analytical importance? | | | | |
| 4.2 | Do spacing/alignment make comparisons easy or hard? | | | | |
| 4.3 | Is colour doing analytical work, or decoration? | | | | |
| 4.4 | Does the screen look like part of the same product? | | | | |
| 4.5 | Is it legible at real density (numbers, long labels, many periods)? | | | | |
| 4.6 | Does the visual treatment misrepresent the data (scale, truncation, colour-coding)? | | | | |

## 5. Sub-optimal points — actively sought (§3.8)

> **Bắt buộc có nội dung.** Đây là phần cốt lõi của vòng phản biện: những chỗ *chưa
> tối ưu* — kể cả những chỗ không sai nhưng có thể tốt hơn.

| # | Area | Current | Sub-optimal because | Proposed improvement | Severity | Finding ID |
|---|---|---|---|---|---|---|
| 5.1 | | | | | | |
| 5.2 | | | | | | |
| 5.3 | | | | | | |

> Nếu không có dòng nào: điền bảng "bằng chứng giữ nguyên" bên dưới.

**Bằng chứng giữ nguyên (chỉ khi thật sự không có điểm nào):**

| Đã kiểm tra | Bằng chứng cụ thể | Vì sao giữ nguyên |
|---|---|---|
| | | |

## 6. Critique — per component

> Tóm tắt; chi tiết ở `COMPONENT_INTERACTION_REVIEW_MATRIX.md`.

| # | Component | Verdict | Sub-optimal point | Finding ID |
|---|---|---|---|---|
| 6.1 | | | | |

## 7. Critique — interaction behaviour

| # | Interaction | Verdict | Sub-optimal point | Finding ID |
|---|---|---|---|---|
| 7.1 | | | | |

## 8. Critique — real-world usability

> Bối cảnh: một chuyên viên tài chính thật, một ngày làm việc thật, dữ liệu thật.

| # | Question | Finding | Severity | Evidence | Finding ID |
|---|---|---|---|---|---|
| 8.1 | Can the task be completed in one sitting? | | | | |
| 8.2 | How many interactions to answer the primary question? (count) | | | | |
| 8.3 | What is the most likely mistake the user makes here? | | | | |
| 8.4 | Is the mistake recoverable and recoverable *obviously*? | | | | |
| 8.5 | Does anything force the user to leave the screen to finish? | | | | |

## 9. Improvement loop

| Step | Content |
|---|---|
| Improvements implemented (Finding ID → change) | |
| Files changed | |
| **Re-check after improvement** — what was re-verified, and what the re-check showed | |
| Residual issues after re-check | |

## 10. Verdict

| Status | Verdict | Basis |
|---|---|---|
| `TECHNICAL_PASS` | | |
| `DOMAIN_PASS` | | |
| `FUNCTIONAL_PASS` | | |
| `DESIGN_REVIEW_PASS` | | |
| `UX_REVIEW_PASS` | | |
| `SCREEN_ACCEPTANCE_PASS` | | *(set only by SCREEN-MASTER GATE I)* |
