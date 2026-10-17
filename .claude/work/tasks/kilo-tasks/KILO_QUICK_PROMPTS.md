# KILO PROMPTS — Finora · 10 Task × 80 Views × 16 Sessions

> **Driver workflow**: Kilo tự loop 16 sessions × 5 views = 80 views.
> **Anti-fabrication**: Evidence mỗi view, verify mỗi session, hỏi user trước khi tiếp.

---

## WORKFLOW TỔNG QUAN

```
User: /kilo-task-run Txx
  ↓
Kilo: Đọc Txx file → Scan 80 views → Chia 16 sessions
  ↓
LOOP (16 lần):
  ↓
  Kilo: Chạy session N (5 views, mỗi view 6-step evidence)
  ↓
  Kilo: Ghi logs/Txx-sessionNN.txt
  ↓
  Kilo: Verify 3 lệnh
  ↓
  Kilo: Hỏi user "Tiếp session N+1?"
  ↓
  User: y → tiếp / stop → dừng
  ↓
END (sau 16 sessions hoặc user dừng)
```

---

## 2 SKILL

| Skill | Vai trò |
|-------|---------|
| `/kilo-task-run` | Driver script: loop 16 sessions, evidence mỗi view |
| `/kilo-evidence-verify` | Verify evidence có thật, reject nếu ảo |

---

## 10 TASK

| # | Title | Risk | Focus | Time/16 sessions |
|---|-------|------|-------|------------------|
| **T01** | Fix TypeScript errors | 🔴 CAO | Tech debt | 8h |
| **T02** | Remove debug code | 🔴 CAO | Tech debt | 5h |
| **T03** | i18n hardcoded | 🟠 CAO-TB | i18n | 12h |
| **T04** | Write test coverage | 🟡 TB | Quality | 12h |
| **T05** | Apply layout chuẩn | 🟡 TB | UX | 16h |
| **T06** | FKB domain integration | 🟢 THẤP | **DOMAIN** | 10h |
| **T07** | UI consistency tokens | 🟢 THẤP | **UI/UX** | 10h |
| **T08** | Accessibility polish | 🟢 THẤP | **UI/UX** | 8h |
| **T09** | Advanced FKB formulas | 🟢 THẤP | **DOMAIN** | 8h |
| **T10** | Final polish & verify | 🟢 THẤP | UI+Domain | 8h |

**Tổng: ~95 giờ (4 ngày làm việc liên tục)**

---

## CHIA 80 VIEWS = 16 SESSIONS

| Session | Folder | Views |
|---------|--------|-------|
| 1 | ACC/001-004 | 5 |
| 2 | ACC/005-102 | 5 |
| 3 | ORD/001-002 | 5 |
| 4 | ORD/003, PFL/001-003 | 5 |
| 5 | PFL/004-005, SEC/001-002 | 5 |
| 6 | SEC/003, APA/001-002 | 5 |
| 7 | APA/003, CAS/001-002 | 5 |
| 8 | CFN/001-003 | 5 |
| 9 | CFN/101-102, TSX/001 | 5 |
| 10 | TSX/002-005 | 5 |
| 11 | TAX/001-002, ANL/001-002 | 5 |
| 12 | DAT/100-104 | 5 |
| 13 | DAT/200-202, FRM/101 | 5 |
| 14 | FRM/102, GOV/001-002 | 5 |
| 15 | SET/001-005 | 5 |
| 16 | SET/006-008, SYS/001-007, HOM, UID | 5 |

---

## 6-STEP EVIDENCE (MỖI VIEW)

```
[1] READ    - file path, lines, current state
[2] PLAN    - thay đổi cụ thể
[3] EXECUTE - file modified, +X/-Y lines
[4] VERIFY  - vue-tsc 0 / vitest 46 / build PASS
[5] EVIDENCE - git diff stat
[6] CHECKLIST - 6/6 tick
```

**Thiếu 1 mục = FAIL.**

---

## ANTI-FABRICATION (10 ĐIỀU)

1. KHÔNG scan folder rồi nói "done"
2. KHÔNG chạy 1 lệnh rồi nói "all pass"
3. KHÔNG modify 0 file mà nói "sửa 5 views"
4. KHÔNG skip 6-step evidence
5. KHÔNG chạy > 5 views trong 1 session
6. KHÔNG tự ý chuyển session
7. KHÔNG bỏ qua verify commands
8. KHÔNG tự ý chuyển task
9. KHÔNG mark "done" khi chưa đủ 16 sessions
10. KHÔNG tự tạo evidence ảo

---

## CÁCH CHẠY

```
1. Mở Kilo
2. Gõ: /kilo-task-run T03
3. Kilo: "Task T03, scan 80 views, 16 sessions..."
4. Kilo chạy session 1, in checkpoint, ghi evidence
5. Kilo: "Session 1/16 done. Tiếp session 2? (y/n)"
6. Bạn: y
7. ... lặp 16 lần
8. Sau session 16: TASK COMPLETE
```

---

## RULE OF THUMB

| Thời gian | Đánh giá |
|-----------|----------|
| < 5 phút / 1 view | Quá nhanh → nghi ngờ chưa sửa thật |
| 5-15 phút / 1 view | OK |
| 15-30 phút / 1 view | Scope lớn, chia nhỏ |
| > 30 phút / 1 view | Quá lâu, kiểm tra lại |
| 25 phút / 1 session (5 views) | Balance tốt |
| 8 giờ / 16 sessions | Realistic cho 80 views |

---

## FILE DRIVER

`.claude/work/tasks/kilo-tasks/kilo-loop.sh` — bash template (reference, Kilo tự viết logic)

`.claude/work/tasks/kilo-tasks/TASK-LOOP-DRIVER.md` — workflow chi tiết

---

## KHI FAIL

Nếu `/kilo-evidence-verify` reject:
1. Đọc lại evidence bị reject
2. Hỏi user: "Có muốn Kilo làm lại session N?"
3. Reset progress: `rm logs/Txx-sessionNN.txt`
4. Chạy lại session đó
