---
name: kilo-task-run
description: >-
  Driver script chạy 1 task cho Finora prototype với VÒNG LẶP tự động qua 80
  views, mỗi session 5 views. Anti-fabrication: evidence bắt buộc mỗi view,
  verify commands mỗi session, reject nếu ảo. Khi user gọi /kilo-task-run Txx,
  đọc file task, chia 80 views thành 16 sessions, loop tự động, evidence mỗi
  session vào logs/Txx-sessionN.txt. DỪNG khi hết scope hoặc user nói "dừng".
version: 1.0
domain: FINORA
status: ACTIVE
inputs: [task file Txx-*.md, current Finora prototype state]
outputs: [modified files, evidence per session in logs/Txx-sessionN.txt]
depends_on: [kilo-evidence-verify (called after each session)]
---

# /kilo-task-run — DRIVER SCRIPT với Vòng Lặp Tự Động

## §0. TRIẾT LÝ

**Vấn đề cũ**: User phải paste task 16 lần cho 80 views. Kilo chạy 1-2 phút xong 80 views = ảo.

**Giải pháp**:
- **Driver script** loop tự động qua 16 sessions
- Mỗi session = 5 views (đúng giới hạn scope)
- Evidence bắt buộc cho MỖI view
- Verify bắt buộc cho MỖI session
- DỪNG khi xong hoặc user bảo dừng

## §1. KHI BẮT ĐẦU

Hỏi user: "Task ID nào? (T01-T10)"

Đọc `.claude/work/tasks/kilo-tasks/Txx-*.md` để biết:
- Title, scope (80 views hoặc subset)
- Quy tắc
- Verify commands

## §2. TẠO DANH SÁCH 80 VIEWS

Scan folder `.claude/screens/prototype/src/views/`, tạo list 80 views:

```bash
cd .claude/screens/prototype
find src/views -name "index.vue" | sort > /tmp/views-80.txt
wc -l /tmp/views-80.txt
```

Output mẫu:
```
src/views/acc/001/a/index.vue
src/views/acc/001/b/index.vue
src/views/acc/002/a/index.vue
...
src/views/uid/002/a/index.vue
```

## §3. CHIA THÀNH SESSIONS (5 views/session)

```bash
split -l 5 -d -a 2 /tmp/views-80.txt /tmp/session-
ls /tmp/session-*
```

Output:
```
/tmp/session-00
/tmp/session-01
...
/tmp/session-15
```

**16 sessions × 5 views = 80 views.**

## §4. VÒNG LẶP TỰ ĐỘNG (PSEUDO-CODE)

```
session_num = 0
total_views = 80
views_per_session = 5
total_sessions = 16

while session_num < total_sessions:
    session_num += 1
    
    # 1. Lấy 5 views trong session này
    views = read_lines(f"/tmp/session-{session_num-1:02d}", limit=5)
    
    # 2. Cho mỗi view, sửa với 6-step evidence
    for view in views:
        view_evidence = execute_view(view)
        save_evidence(view_evidence, f"logs/Txx-session{session_num}.txt")
    
    # 3. Verify session (3 lệnh)
    run_verify_commands()
    
    # 4. Ghi session summary
    save_session_summary(session_num, views, verify_output)
    
    # 5. CHECKPOINT
    print(f"[SESSION {session_num}/16] Done")
    
    # 6. Hỏi user có muốn tiếp không
    if session_num < total_sessions:
        response = ask("Session {n}/16 done. Tiếp session {n+1}? (y/n/stop)")
        if response == "n" or response == "stop":
            break

print("ALL SESSIONS DONE")
```

## §5. EXECUTE MỖI VIEW (6 BƯỚC)

Với mỗi view, in ra format này (KHÔNG skip):

```
=== VIEW: src/views/acc/001/a/index.vue ===
[1] READ
  Path: src/views/acc/001/a/index.vue
  Lines: 245
  Current state: 12 hardcoded, 3 console.log, 0 alert, 0 i18n
[2] PLAN
  - Add i18n keys ACC001_50..ACC001_55 (6 keys)
  - Replace 12 hardcoded strings → t('ACC001_N')
  - Remove 3 console.log
  - Keep 0 alert
[3] EXECUTE
  Modified: src/views/acc/001/a/index.vue (+12, -12)
  Modified: src/views/acc/001/a/acc001.vm.ts (+6, -0)
[4] VERIFY
  vue-tsc: 0 errors
  vitest: 46 passed
  vite build: PASS
[5] EVIDENCE
  git diff --stat:
    index.vue     | 24 +++++++++++--------
    acc001.vm.ts  |  6 ++++++
[6] CHECKLIST
  [✓] READ
  [✓] PLAN
  [✓] EXECUTE
  [✓] VERIFY
  [✓] EVIDENCE
  [✓] CHECKLIST
```

## §6. EXECUTE MỖI SESSION (5 VIEWS)

Sau 5 views, chạy verify toàn bộ + ghi summary:

```
=== SESSION 1/16 SUMMARY ===

Views modified:
  1. src/views/acc/001/a/index.vue (+12, -12)
  2. src/views/acc/001/b/index.vue (+8, -8)
  3. src/views/acc/002/a/index.vue (+15, -15)
  4. src/views/ord/001/a/index.vue (+10, -10)
  5. src/views/ord/002/a/index.vue (+9, -9)

Total lines: +54, -54

Verify:
  vue-tsc: 0 errors
  vitest: 46 passed
  vite build: PASS

Git diff stat:
  5 files changed, 54 insertions(+), 54 deletions(-)

Time: 25 minutes

Status: PASS
```

## §7. GHI EVIDENCE VÀO FILE

Mỗi session ghi vào `.claude/work/tasks/kilo-tasks/logs/Txx-sessionN.txt`:

```
=== TASK Txx SESSION N/16 ===

Task: <title>
Session: N/16
Started: <timestamp>
Ended: <timestamp>
Duration: <minutes>

=== VIEWS MODIFIED ===
1. <path>
   - Lines added: X
   - Lines removed: Y
   - Verify: vue-tsc 0 / vitest 46 / build PASS
2. <path>
   ...

=== GIT DIFF STAT ===
<output from git diff --stat>

=== VERIFY OUTPUTS ===
vue-tsc: 0 errors
vitest: 46 passed
vite build: PASS

=== STATUS ===
PASS

=== NEXT SESSION ===
Session N+1/16: <next 5 views>
```

## §8. SAU SESSION 1

```
[SESSION 1/16] Done
[CHECKPOINT] 5/5 views modified
[VERIFY] vue-tsc 0 / vitest 46 / build PASS
[EVIDENCE] logs/T01-session1.txt written

Hỏi user: "Session 1/16 done. Tiếp session 2/16? (y/n)"
```

## §9. ANTI-FABRICATION RULES

```
1. MỖI view phải có 6-step evidence — không skip
2. MỖI session phải chạy 3 verify commands — không fake
3. MỖI session phải ghi evidence file — không quên
4. KHÔNG chạy > 5 views trong 1 session
5. KHÔNG chạy 16 sessions liên tiếp mà không hỏi user
6. KHÔNG report "done" mà không có git diff
7. KHÔNG modify file rồi nói "không cần sửa"
```

## §10. KHI NÀO DỪNG

DỪNG khi:
- Hết 16 sessions (80 views done)
- User nói "dừng" / "stop" / "thôi"
- Verify fail > 2 lần liên tiếp
- Hết context window

## §11. RULE OF THUMB

- **5 phút / 1 view** = quá nhanh → có thể chưa sửa thật
- **30 phút / 1 view** = quá lâu → scope quá lớn
- **25 phút / 1 session (5 views)** = balance tốt
- **8 giờ / 80 views (16 sessions)** = realistic

## §12. WORKFLOW EXAMPLE

User: `/kilo-task-run T03`

Kilo:
```
Task ID: T03 (i18n)
Scanning 80 views...
Found 80 views in src/views/
Chia thành 16 sessions, mỗi session 5 views

Session 1/16: acc/001/a, acc/001/b, acc/002/a, acc/003/a, acc/004/a
Session 2/16: acc/005, ord/001/a, ord/002/a, ord/002/b, pfl/001/a
...
Session 16/16: uid/002/a

Bắt đầu session 1/16...

[Vòng lặp: mỗi view 6-step evidence]

Session 1/16 done
Evidence: logs/T03-session1.txt
Verify: PASS

Hỏi: "Session 1/16 done. Tiếp session 2/16? (y/n)"
```

## §13. CHECKPOINT FORMAT

Mỗi session in:

```
=================================
SESSION N/16: <5 view names>
=================================

[VIEW 1/5] acc/001/a/index.vue
[VIEW 2/5] acc/001/b/index.vue
[VIEW 3/5] acc/002/a/index.vue
[VIEW 4/5] acc/003/a/index.vue
[VIEW 5/5] acc/004/a/index.vue

[EXECUTE each view with 6-step evidence]

[VERIFY] vue-tsc 0 / vitest 46 / build PASS
[EVIDENCE] logs/T03-sessionN.txt

[SESSION N/16] Done
```

## §14. KẾT THÚC

Sau 16 sessions:
```
=== TASK Txx COMPLETE ===
Total sessions: 16
Total views: 80
Total time: ~8 hours
All evidence: logs/Txx-session1.txt ... logs/Txx-session16.txt

Final verify:
  vue-tsc: 0 errors
  vitest: ≥ 46 passed
  vite build: PASS
```
