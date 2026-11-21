---
name: s13-evidence-audit
description: Verify evidence from any Finora task driver. PHẢI reject nếu evidence không có thật. Anti-fabrication: kiểm tra git diff có khớp với report, verify commands có exit code đúng, checklist có tick đủ. Bước bảo vệ user khỏi "hallucination pass" của task driver. Khi user gọi /s13-evidence-audit, đọc logs, cross-check với git diff + file system thực tế, output PASS/FAIL.
---
# /s13-evidence-audit — Evidence Auditor

## §0. TRIẾT LÝ

**User complaint**: "Task driver 1-2 phút mark done 80 màn hình, vô lý."

**Root cause**: Task driver có thể tự report "done" mà không có bằng chứng thật.

**Giải pháp**: Skill này là **bước kiểm tra độc lập**:
- Đọc report từ task driver
- Cross-check với git diff
- Cross-check với file system
- Cross-check với verify command output
- **REJECT nếu không khớp**

## §1. KHI BẮT HÀU

Hỏi user: "Verify task nào? (Txx)"

Đọc: `.claude/work/tasks/logs/Txx.txt`

## §2. CHECKLIST VERIFY (5 BƯỚC)

### Bước 1: READ report
Đọc file log, ghi nhận:
- Scope (số views)
- Danh sách views claimed modified
- Lines added/removed per view
- Verify output claimed

### Bước 2: CROSS-CHECK git diff

```bash
cd .claude/screens/prototype
git status
git diff --stat
git diff --name-only
```

So sánh:
- File claimed modified → có trong `git diff`?
- Lines added/removed → khớp với `git diff --stat`?
- Scope claimed (5 views) → khớp với số file modified?

### Bước 3: CROSS-CHECK file mtime

```bash
cd .claude/screens/prototype
# Check file modification time
for f in <claimed files>; do
  stat "$f" | grep Modify
done
```

Nếu file modification time **trước thời điểm task start** → FABRICATION.

### Bước 4: CROSS-CHECK verify commands

Chạy lại 3 lệnh:

```bash
cd .claude/screens/prototype
npx vue-tsc --noEmit 2>&1 | tail -5
npx vitest run 2>&1 | tail -6
npx vite build 2>&1 | tail -3
```

So sánh output với report:
- vue-tsc errors count → khớp?
- vitest tests passed → khớp? (KHÔNG được giảm so với baseline)
- vite build status → PASS/FAIL khớp?

### Bước 5: SCOPE CHECK

```
Nếu task scope = 5 views, mà git diff = 0 files modified
  → FABRICATION: "done" nhưng không sửa gì

Nếu task scope = 5 views, mà git diff = 50 files modified
  → OVERREACH: vượt scope

Nếu task scope = 5 views, mà git diff = 3 files modified
  → PARTIAL: chưa đủ scope
```

### Bước 4bis: DESIGN/UX CLAIM CROSS-CHECK (bổ sung 2026-11-05, WP3)

> `git diff` chứng minh **file thay đổi**, không chứng minh **design review đã xảy ra**.
> Không có bước này, một claim "đã review design" là không thể bị bác bỏ.

Nếu report (hoặc task) claim bất kỳ trạng thái nghiệm thu nào sau đây cho một màn hình:

| Claim | Artefact bắt buộc | Cách kiểm |
|---|---|---|
| `DOMAIN_PASS` | SPEC §10 → `domain/design.md §6.1` | §36A rows ≥10, cột Domain Source + DTO Field + Use Case + State đầy |
| `FUNCTIONAL_PASS` | `COMPONENT_INTERACTION_REVIEW_MATRIX.md` trong review record | cột "Behaviour verified" không còn `NO` |
| `DESIGN_REVIEW_PASS` | `SCREEN_DESIGN_REVIEW_CHECKLIST.md` §2–§5 | các mục bắt buộc có verdict + evidence; **§4.8 "alternative considered"** không rỗng |
| `UX_REVIEW_PASS` | checklist §6–§8 + `SCREEN_DESIGN_CRITIQUE_REPORT.md` | §7 state đầy đủ; **critique §5 có nội dung** (hoặc bằng chứng giữ nguyên) |
| `SCREEN_ACCEPTANCE_PASS` | review record header + issue register | mọi trạng thái trên PASS **và** không còn finding CRITICAL/HIGH mở |

**Điều kiện bác bỏ (FABRICATION):**
- review record **không tồn tại** cho màn được claim
- record tồn tại nhưng **rỗng** / chỉ có header
- có dòng `PASS` nhưng **evidence trỏ tới file không tồn tại** hoặc tới dòng không nói gì
- claim `DESIGN_REVIEW_PASS` mà checklist §4.8 (phương án thay thế) rỗng
- claim `UX_REVIEW_PASS` mà critique §5 rỗng

**Lưu ý về màn chưa review:** nếu màn **chưa có** review record thì nó là
`UNREVIEWED`, không phải `FAIL` — nhưng cũng **không được** claim bất kỳ trạng thái
PASS nào. Đây là điểm khác biệt then chốt so với §6 anti-fabrication cũ.

## §3. VERDICT

### PASS criteria (TẤT CẢ phải đúng):
- [ ] Số file modified = scope claimed
- [ ] Lines added/removed khớp git diff
- [ ] File mtime > task start time
- [ ] vue-tsc 0 errors
- [ ] vitest ≥ baseline
- [ ] vite build PASS
- [ ] Checklist 6 mục có tick
- [ ] **Nếu report claim bất kỳ trạng thái nghiệm thu nào (design/UX/functional) → mỗi claim phải có artefact trỏ tới trong `SCREEN_MASTER/review/screens/{SCREEN_ID}.md`, artefact không rỗng, và mọi dòng PASS có evidence cụ thể.** Không có artefact ⇒ **FABRICATION** (xem §2bis).

### FAIL criteria (1 trong các):
- ❌ Số file modified ≠ scope
- ❌ git diff không khớp report
- ❌ File không có modification time mới
- ❌ vue-tsc có errors
- ❌ vitest giảm so với baseline
- ❌ vite build FAIL
- ❌ Thiếu checklist item
- ❌ Report "done 80 views" mà chỉ sửa 1 file (hallucination)

### PARTIAL:
- ⚠ Số file modified < scope (ví dụ: scope 5, chỉ sửa 3)
- ⚠ Lines added/removed không khớp

## §4. OUTPUT

```
=== EVIDENCE VERIFY REPORT ===

Task: Txx
Verifier: s13-evidence-audit
Time: <timestamp>

=== STEP 1: REPORT READ ===
Scope claimed: N views
Files claimed: <list>
Lines claimed: +X / -Y
Verify claimed: vue-tsc 0 / vitest 46 / build PASS

=== STEP 2: GIT DIFF CROSS-CHECK ===
Files actually modified: M
Match: YES / NO / PARTIAL

=== STEP 3: FILE MTIME CHECK ===
All claimed files modified after task start: YES / NO

=== STEP 4: VERIFY RECHECK ===
vue-tsc: 0 errors ✓ / N errors ✗
vitest: 46 passed ✓ / 42 passed ✗ (DOWN)
vite build: PASS ✓ / FAIL ✗

=== STEP 5: SCOPE CHECK ===
Scope: 5 views
Actual: M files
Match: YES / NO / PARTIAL

=== VERDICT ===
PASS / FAIL / PARTIAL

=== ISSUES (if any) ===
- <list specific issues>

=== RECOMMENDATION ===
<next steps>
```

## §5. CÁCH SỬ DỤNG

User: `/s13-evidence-audit T03`

Agent:
1. Đọc logs/T03.txt
2. Chạy git diff
3. Chạy lại 3 verify commands
4. So sánh, output verdict
5. Nếu FAIL → ghi lại evidence thiếu, hỏi user "Có muốn task driver làm lại?"

## §6. ANTI-FABRICATION

```
Skill này PHẢI reject evidence ảo. Các dấu hiệu fabrication:
1. Report "80 views" mà git diff = 0 file
2. Lines added = 0 mà nói "đã sửa"
3. Verify command exit code 1 mà nói "PASS"
4. File không thay đổi nhưng claim modified
5. Test giảm mà không acknowledge
6. Scope > 5 views mà task file nói < 5
7. **Claim trạng thái nghiệm thu (design/UX/functional) mà không có review record — hoặc record rỗng** (§2bis)
8. **Claim `DESIGN_REVIEW_PASS` mà checklist §4.8 "phương án thay thế đã cân nhắc" rỗng**
9. **Claim `UX_REVIEW_PASS` mà critique §5 "điểm chưa tối ưu" rỗng và không có bằng chứng giữ nguyên**

Khi phát hiện → GHI RÕ vào report, không pass qua.
```

## §7. KHI FAIL

```bash
# Reset progress (optional)
git checkout .claude/screens/prototype/src/views/...
# Yêu cầu task driver làm lại
```

## §8. RULE OF THUMB

- **Trust git diff > report text**: git diff là ground truth
- **Trust file mtime > report time**: file modification là bằng chứng vật lý
- **Trust exit code > "PASS" text**: command output không nói dối

Nếu 3 cái trên conflict → ưu tiên cái nào có bằng chứng vật lý hơn.
