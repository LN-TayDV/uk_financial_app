# WORKFLOW: 80 VIEWS × 5/SESSION = 16 SESSIONS TỰ ĐỘNG

> **Kilo sẽ tự loop qua 16 sessions. Mỗi session 5 views. Evidence mỗi session.**

## KHI USER GỌI `/kilo-task-run Txx`

Kilo làm theo workflow này (KHÔNG skip bước nào):

### BƯỚC 1: ĐỌC TASK FILE

```bash
cat .claude/work/tasks/kilo-tasks/Txx-*.md
```

Xác định:
- Title
- Scope (80 views hoặc subset)
- Quy tắc sửa
- Verify commands

### BƯỚC 2: GENERATE 80 VIEWS LIST

```bash
cd .claude/screens/prototype
find src/views -name "index.vue" | sort > /tmp/views-80.txt
wc -l /tmp/views-80.txt
```

Nếu không đúng 80 → ghi vào log, tiếp tục với số view thực tế.

### BƯỚC 3: CHIA 16 SESSIONS

```bash
split -l 5 -d -a 2 /tmp/views-80.txt /tmp/session-
ls /tmp/session-* | wc -l  # phải ra 16
```

### BƯỚC 4: CHECK PROGRESS

```bash
# Đếm session đã done
DONE=0
for i in 00 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15; do
  if [ -f ".claude/work/tasks/kilo-tasks/logs/Txx-session${i}.txt" ]; then
    DONE=$((DONE + 1))
  fi
done
echo "Progress: $DONE/16"
```

### BƯỚC 5: VÒNG LẶP CHẠY TỪNG SESSION

Với mỗi session cần chạy:

```python
# Pseudocode cho Kilo
for session_num in range(1, 17):
    session_file = f"/tmp/session-{session_num-1:02d}"
    views = read_lines(session_file, limit=5)

    print(f"\n=================================")
    print(f"SESSION {session_num}/16")
    print(f"=================================\n")

    # Mỗi view: 6-step evidence
    for i, view in enumerate(views, 1):
        print(f"[VIEW {i}/5] {view}")

        # STEP 1: READ
        path = view
        lines = count_lines(path)
        state = analyze_current_state(path)
        print(f"  [1] READ: {lines} lines, {state}")

        # STEP 2: PLAN
        plan = make_plan(path, task)
        print(f"  [2] PLAN: {plan}")

        # STEP 3: EXECUTE
        diff = apply_changes(path, plan)
        print(f"  [3] EXECUTE: {diff}")

        # STEP 4: VERIFY
        result = verify_three_commands()
        print(f"  [4] VERIFY: {result}")

        # STEP 5: EVIDENCE
        evidence = collect_evidence(view, diff, result)
        print(f"  [5] EVIDENCE: {evidence}")

        # STEP 6: CHECKLIST
        print(f"  [6] CHECKLIST: all 6 items ✓")

    # Sau 5 views: ghi evidence file
    write_evidence_file(f"logs/Txx-session{session_num:02d}.txt")

    # Verify toàn session
    run_full_verify()

    print(f"[SESSION {session_num}/16] Done")

    # CHECKPOINT
    if session_num < 16:
        response = ask_user(f"Session {session_num}/16 done. Continue to session {session_num+1}/16? (y/n/stop)")
        if response in ["n", "stop", "dừng"]:
            break
```

### BƯỚC 6: SAU 16 SESSIONS

```bash
echo "=== TASK COMPLETE ==="
echo "Total sessions: 16"
echo "Total views: 80"
echo "Evidence: logs/Txx-session00.txt to logs/Txx-session15.txt"
```

## 6-STEP EVIDENCE MỖI VIEW (BẮT BUỘC)

```
=== VIEW: src/views/acc/001/a/index.vue ===

[1] READ
  Path: src/views/acc/001/a/index.vue
  Lines: 245
  Current: 12 hardcoded, 3 console.log, 0 alert, 0 i18n keys

[2] PLAN
  - Add 6 i18n keys (ACC001_50..ACC001_55)
  - Replace 12 hardcoded strings
  - Remove 3 console.log
  - Keep 0 alert

[3] EXECUTE
  Files modified:
    - src/views/acc/001/a/index.vue (+12, -12)
    - src/views/acc/001/a/acc001.vm.ts (+6, -0)

[4] VERIFY (3 lệnh)
  vue-tsc --noEmit: 0 errors
  vitest run: 46 passed
  vite build: PASS

[5] EVIDENCE
  git diff --stat:
    index.vue     | 24 +++++++++++--------
    acc001.vm.ts  |  6 ++++++
  Lines: +18, -12

[6] CHECKLIST
  [✓] READ
  [✓] PLAN
  [✓] EXECUTE
  [✓] VERIFY
  [✓] EVIDENCE
  [✓] CHECKLIST
```

## EVIDENCE FILE FORMAT

`logs/Txx-sessionNN.txt`:

```
=== TASK Txx SESSION NN/16 ===

Task: i18n hardcoded (T03)
Session: NN/16
Started: 2026-10-17 14:30:00
Ended: 2026-10-17 14:55:00
Duration: 25 minutes

=== VIEWS MODIFIED ===
1. src/views/acc/001/a/index.vue
   - Lines added: 12
   - Lines removed: 12
   - Hardcoded before: 12
   - Hardcoded after: 0
   - i18n keys added: 6
   - console.log before: 3
   - console.log after: 0
   - Verify: vue-tsc 0 / vitest 46 / build PASS

2. src/views/acc/001/b/index.vue
   - Lines added: 8
   - Lines removed: 8
   - ... etc

3. ...

4. ...

5. ...

=== TOTAL ===
Views: 5
Lines added: 54
Lines removed: 54
i18n keys: 30
console.log removed: 15

=== GIT DIFF STAT ===
 acc/001/a/index.vue     | 24 +++++++++++--------
 acc/001/a/acc001.vm.ts  |  6 ++++++
 acc/001/b/index.vue     | 16 ++++++------
 3 files changed, 30 insertions(+), 30 deletions(-)

=== VERIFY ===
vue-tsc --noEmit: 0 errors
vitest run: Test Files 4 passed (4) / Tests 46 passed (46)
vite build: built in 3.18s

=== STATUS ===
PASS

=== NEXT ===
Session NN+1/16: <next 5 views>
```

## CHECKPOINT OUTPUT

Mỗi session in:

```
=================================
SESSION 1/16: i18n Task
=================================

[VIEW 1/5] acc/001/a/index.vue
  [1] READ: 245 lines, 12 hardcoded
  [2] PLAN: add 6 keys, replace 12
  [3] EXECUTE: +12/-12
  [4] VERIFY: 0/46/PASS
  [5] EVIDENCE: git diff OK
  [6] CHECKLIST: 6/6 ✓

[VIEW 2/5] acc/001/b/index.vue
  ... (same format)

[VIEW 3/5] acc/002/a/index.vue
  ... (same format)

[VIEW 4/5] acc/003/a/index.vue
  ... (same format)

[VIEW 5/5] acc/004/a/index.vue
  ... (same format)

[VERIFY] vue-tsc 0 / vitest 46 / build PASS
[EVIDENCE] logs/T03-session01.txt

[SESSION 1/16] Done
```

## ANTI-FABRICATION (10 ĐIỀU)

```
1. KHÔNG scan folder rồi nói "done"
2. KHÔNG chạy 1 lệnh rồi nói "all pass"
3. KHÔNG modify 0 file mà nói "sửa 5 views"
4. KHÔNG skip 6-step evidence
5. KHÔNG chạy > 5 views trong 1 session
6. KHÔNG tự ý chuyển session mà không hỏi user
7. KHÔNG bỏ qua verify commands
8. KHÔNG tự ý chuyển sang Txx khác
9. KHÔNG mark "task done" khi chưa đủ 16 sessions
10. KHÔNG tự tạo evidence ảo
```

## RULE OF THUMB

- **5 phút / 1 view** = quá nhanh → nghi ngờ
- **30 phút / 1 view** = quá lâu → scope lớn
- **25 phút / 1 session (5 views)** = balance
- **8 giờ / 16 sessions / 80 views** = realistic

## DRIVER SCRIPT

Có file `.claude/work/tasks/kilo-tasks/kilo-loop.sh` để reference. Kilo có thể dùng làm template hoặc tự viết logic tương đương.

## KẾT THÚC

Sau 16 sessions:
```
=== TASK Txx COMPLETE ===
Total: 16 sessions × 5 views = 80 views
Total time: ~8 hours
All evidence: logs/Txx-session00.txt ... logs/Txx-session15.txt
Final verify: vue-tsc 0 / vitest ≥46 / build PASS
```
