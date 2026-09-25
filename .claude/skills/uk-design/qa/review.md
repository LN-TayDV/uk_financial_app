# Review — checklist review UI

> Nguồn: `screen-review` (đã rút gọn phần trùng với [`../workflow/review.md`](../workflow/review.md)).
> File này là **checklist review riêng cho UI/UX** — dùng khi review thay đổi UI.

---

## 1. Khi nào dùng

- Sau khi implement UI (nhiều hơn 1 file, hoặc đụng layout)
- Trước khi báo "xong" cho user
- Khi review một diff task UI

**Không** dùng cho review BA/test chung → [`../workflow/review.md`](../workflow/review.md).

---

## 2. Visual audit checklist (bắt buộc trước DONE)

```text
[ ] Trong 3s biết màn này để làm gì
[ ] Role / hierarchy rõ (Info ≠ Input ≠ Setting ≠ Result)
[ ] Hành động có chủ sở hữu rõ (ở #actions)
[ ] Độ nổi bật của Result đúng
[ ] Bảng scan được · cột theo nội dung · số căn phải
[ ] Không cột bằng rộng không lý do
[ ] Không card/box trang trí cho mọi thứ
[ ] Không whitespace vô nghĩa / vị trí đặt theo chỗ trống
[ ] Alert gọn + thẳng · không page CSS reshape (UI-MSG-002) · multi-context OK
[ ] Luồng đọc tự nhiên · group nhất quán
```

Bất kỳ dòng nào FAIL → **chưa DONE** → sửa → review lại.

---

## 3. Second pass (bắt buộc)

Sau implement đầu tiên:

1. Review **toàn** màn như người dùng mới
2. Tìm **≥3 lỗi layout** và sửa
3. Pass 3: review toàn màn — một fix không được tạo fail vùng khác
4. Chạy lint lần cuối

**DONE sau một pass = FAIL** (vi phạm `QA-02`).

---

## 4. Self-critique (5 giây)

| Câu hỏi | Trả lời |
|----------|---------|
| 5 giây có hiểu màn này làm gì không? | |
| Nhìn đâu trước? | |
| Bấm đâu? | |
| Đọc / nhảy mắt có nhiều không? | |
| Có size nào sai không? | |
| Có hành động nào cạnh tranh không? | |
| Còn component nào chỉ còn vì code không? | |
| Có whitespace vô nghĩa không? | |

→ **YES / MAYBE / UNCLEAR = chưa DONE**

---

## 5. Anti-pattern review

Đọc [`audit.md`](./audit.md) §8 và hỏi từng dòng:

- [ ] Không mega-screen / nhiều job
- [ ] Không card overload
- [ ] Không KPI wall
- [ ] Không chart overload / chart trang trí
- [ ] Không tab-per-entity
- [ ] Không modal overload
- [ ] Cột không bằng nhau tùy tiện
- [ ] Không nested scroll trap
- [ ] Không leftover stretch
- [ ] Không orphan relation
- [ ] Không per-view button height
- [ ] Không visual noise

---

## 6. Rule conformance

| Kiểm tra | Nguồn |
|----------|-------|
| Có câu mục đích 1 dòng? | PURPOSE-001 |
| 1 việc chính? | SIMP-001 |
| Đã gọi tên PRIMARY anchor? | REL-004 |
| Mọi vị trí lớn có lý do? | SPACE-001 / SPACE-TEST |
| Layout theo grammar, không theo chỗ trống? | SPACE-002 / GRID-005 |
| Đúng S-type + density? | SCR-001 / DENS-001 |
| Đúng archetype? | R-fin-L |
| Đúng tag có sẵn? | IMP-02 |
| Số format + kỳ + đơn vị + căn phải? | FIN-001…005 |
| Đủ empty/loading/error? | A11Y-004 |
| Focus/keyboard OK? | R-ix-01…07 |
| Màu có kênh thứ hai? | A11Y-001 |

---

## 7. Evidence

| ID | Rule |
|----|------|
| QA-07 (M) | UK Pattern ID → Rule → Screen → Component → Decision |
| QA-08 (M) | `UK-VIEW-COVERAGE.md` `NOT_ANALYZED = 0` trước khi claim "đã phân tích UK" |
| QA-04 (M) | Fix ở root cause, không magic number |
| QA-05 (M) | Không "visual patch component" |

**Báo cáo dài không evidence = FAIL** (superficial compliance).

---

## 8. Output

```markdown
# UI Review — {SCREEN_ID}

## Summary: Pass / Fail
## Visual audit
| Dòng | Trạng thái | Ghi chú |
## Anti-pattern
| AP | Có / Không | Bằng chứng |
## Rule conformance
| Rule | Pass / Fail / N/A |
## Second pass — ≥3 lỗi đã tìm & sửa
| # | Lỗi | Root cause | Fix |
## Lint
## Verdict
```

**Fail** → quay lại [`../workflow/implementation.md`](../workflow/implementation.md).
**Không tự sửa** trừ khi user yêu cầu.
