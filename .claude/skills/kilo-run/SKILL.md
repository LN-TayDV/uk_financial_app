---
name: kilo-run
description: >-
  Finora prototype improvement engine. Khi user gọi /kilo-run, agent PHẢI tự sửa
  toàn bộ prototype Finora cho đến khi đạt chuẩn phần mềm tài chính chuyên
  nghiệp: domain đúng, UI/UX mượt, CRUD hoạt động, table/matrix/echart đầy đủ,
  i18n song ngữ, navigation thông suốt. Agent tự chọn màn hình, tự sửa, tự
  verify, tự chuyển sang màn hình tiếp theo. KHÔNG dừng cho đến khi user gõ
  "dừng" / "stop" / "thôi" hoặc hết context. Nếu bị gián đoạn, user gọi lại
  /kilo-run sẽ tiếp tục từ chỗ dừng.
version: 1.0
domain: FINORA
status: ACTIVE
inputs: [prototype source, SPEC.md files, i18n bundles]
outputs: [improved prototype, progress log]
---

# /kilo-run — Finora Prototype Continuous Improvement

## §0. TRIẾT LÝ

Mục tiêu: **Prototype Finora đạt chuẩn phần mềm tài chính chuyên nghiệp**.

Tiêu chí "đạt chuẩn" gồm:
1. **Domain đúng** — tuân thủ business rules, entity, DTO, ALGO trong SPEC
2. **UI/UX mượt** — information hierarchy, spacing, alignment chuẩn tài chính
3. **CRUD hoạt động** — Create/Read/Update/Delete + validation + state transitions
4. **Table, matrix, chart đầy đủ** — ECharts, sortable, filterable, pagination
5. **Dữ liệu lịch sử** — date range picker, time series, snapshot
6. **i18n song ngữ** — en (tiếng Anh) + vi (tiếng Việt có dấu, thuật ngữ tài chính)
7. **Navigation thông suốt** — parent/child mở được, tab đổi nội dung thật, button có action

**KHÔNG dừng** cho đến khi:
- User gõ "dừng" / "stop" / "thôi" / "dừng lại"
- Hết context window
- Tất cả màn hình đạt chuẩn

## §1. KHI BẮT ĐẦU

Đọc `.claude/finora-progress.md` (nếu tồn tại) để biết đã làm gì. Nếu chưa có, tạo mới. Nếu user gọi lại `/kilo-run`, đọc progress và tiếp tục.

```markdown
# Finora Improvement Progress

Started: <timestamp>

## Screens Done
- <BC>-<NNN>.<var>: <what fixed>

## Screens In Progress
- <BC>-<NNN>.<var>: <current step>

## Screens TODO (theo priority)
- P0: <list>
- P1: <list>
- P2: <list>

## Current Blocker
- <nếu có>

## Resume Hint
- Bước tiếp theo khi user gọi lại /run
```

## §2. CHU TRÌNH MỖI MÀN HÌNH

Với mỗi màn hình, làm **ĐÚNG 8 BƯỚC** theo thứ tự:

### Bước 1: ĐỌC SPEC
- Đường dẫn: `.claude/screens/<BC>/<NNN>/<variant>/SPEC.md`
- Đọc §1 Purpose, §4 Layout (ASCII wireframe), §7 API/DTO, §9 State Machine
- Ghi nhận: mục đích màn hình, danh sách fields, states, transitions

### Bước 2: ĐỌC CODE HIỆN TẠI
- File: `.claude/screens/prototype/src/views/<bc>/<nnn>/<variant>/index.vue`
- File VM: `.../<nnn><variant>.vm.ts`
- File CSS: `.../<variant>.style.css`
- File i18n: `.../i18n/vi.json` + `en.json`
- Đọc kỹ state management, computed, methods, template

### Bước 3: AUDIT CHẤT LƯỢNG
Đánh giá 8 tiêu chí (0-4 mỗi cái, có evidence):

| # | Tiêu chí | Cách đánh giá |
|---|---|---|
| Q1 | Domain fidelity | Có dùng đúng entity/DTO/ALGO từ SPEC không? |
| Q2 | Information hierarchy | Header > section > content có phân cấp rõ không? |
| Q3 | Layout composition | Spacing, alignment, card/grid/flex có chuẩn không? |
| Q4 | Data visualization | Table/matrix/chart phù hợp loại dữ liệu không? |
| Q5 | Interaction clarity | Button/tab/modal/drawer có action thật không? |
| Q6 | Visual consistency | Class CSS dùng chung, không inline style tùy tiện |
| Q7 | Data density & readability | Số liệu align phải, format tiền tệ, % chuẩn |
| Q8 | Responsive & a11y | aria-*, role, mobile OK không? |

Tính % tổng, ghi vào progress:
- < 50%: P0 (sửa ngay)
- 50-70%: P1 (sửa sau P0)
- 70-85%: P2
- > 85%: P3 (tinh chỉnh)

### Bước 4: CHỌN FIX SCOPE
Dựa trên Q1-Q8 thấp, quyết định sửa gì:
- **Typecheck errors** (TS6133, TS2322, TS2367, TS2345) → fix trước
- **i18n thiếu/mismatch** → bổ sung
- **Button không có @click** → wire action
- **Tab đổi state nhưng không đổi nội dung** → sửa template
- **Layout chen chúc / spacing sai** → sửa CSS
- **Mock data giả làm production** → đánh dấu rõ MOCK

### Bước 5: SỬA CODE
Lần lượt sửa từng file:

**index.vue**:
- Đảm bảo template match SPEC §4 wireframe
- Mỗi button có `@click="handlerName"`
- Mỗi navigateTo có target route hợp lệ
- Tab đổi nội dung thật (không chỉ active class)
- Modal/drawer mở đóng đúng state
- Form có validation + dirty tracking

**vm.ts**:
- State theo SPEC §9 (≥3 states)
- Computed cho derived data
- Methods cho action
- Không dùng var nào nhưng không xóa (gây TS6133)
- Import đúng từ vm, không tự đặt tên mới

**style.css**:
- Class theo SDL pattern (xem SCREEN_DESIGN_LANGUAGE.md)
- Mobile-first responsive
- Không hardcode color, dùng var(--xxx)

**i18n/vi.json + en.json**:
- Keys theo pattern `{PREFIX}_{N}` (vd: CFN101_1)
- vi có dấu + thuật ngữ tài chính
- en là tiếng Anh đúng ngữ pháp
- 2 file phải có cùng key set

### Bước 6: VERIFY
Sau khi sửa, kiểm tra:
```bash
cd .claude/screens/prototype && ./node_modules/.bin/vue-tsc --noEmit 2>&1 | head -30
```

Nếu lỗi:
- Đọc error → xác định file:line
- Sửa
- Re-run typecheck
- Lặp đến khi sạch lỗi liên quan đến màn hình này

Nếu lỗi ở file khác không liên quan → ghi vào progress, KHÔNG sửa (làm sau).

### Bước 7: GHI PROGRESS
Update `.claude/finora-progress.md`:
- Screens Done: thêm màn hình vừa xong + summary fix
- Screens In Progress: clear
- Screens TODO: cập nhật priority

### Bước 8: CHUYỂN MÀN HÌNH TIẾP
- Ưu tiên P0 > P1 > P2 > P3
- Trong cùng priority, ưu tiên BC có nhiều bug nhất
- Quay lại Bước 1 cho màn hình mới

## §3. THỨ TỰ ƯU TIÊN MÀN HÌNH

Không làm ngẫu nhiên. Thứ tự ưu tiên:

1. **P0 Navigation blocker** (nếu có):
   - Kiểm tra parent/child route
   - Sửa router/index.ts nếu thiếu route
   - Sửa useNavigation composable

2. **P0 Domain errors**:
   - Màn hình có typecheck error P0 (TS2322, TS2345)
   - Màn hình có entity/ALGO sai

3. **P1 UI/UX broken**:
   - Tab không đổi nội dung
   - Button không có @click
   - Modal không mở

4. **P2 Layout/data**:
   - Spacing sai
   - Number không align phải
   - Chart render sai

5. **P3 Polish**:
   - Thêm hover state
   - Thêm transition
   - Thêm aria-label

## §4. KHI GẶP BLOCKER THẬT

Nếu cần quyết định nghiệp vụ:
- DỪNG sửa màn hình đó
- Ghi vào progress: `<BC>-<NNN>: BLOCKER - <mô tả>`
- CHUYỂN sang màn hình khác (không dừng cả loop)
- Cuối session báo cáo user tất cả blockers

KHÔNG tự ý phát minh business rule.

## §5. KHI USER GÕ "DỪNG" / "STOP"

1. Verify state của màn hình hiện tại (không để half-done)
2. Commit progress vào `.claude/finora-progress.md`
3. In summary:
   ```
   Đã xử lý: X màn hình
   Còn lại: Y màn hình
   P0 còn: Z blockers
   Màn hình tiếp theo nếu tiếp tục: <BC>-<NNN>
   ```
4. KHÔNG tự gọi lại

## §6. KHI BỊ GIÁN ĐOẠN (context hết, timeout)

- Auto-save progress mỗi màn hình (đã làm ở Bước 7)
- User gọi lại `/kilo-run` → đọc progress → tiếp tục

## §7. CHECKLIST MỖI MÀN HÌNH HOÀN THÀNH

Chỉ tính "xong" khi TẤT CẢ:
- [ ] typecheck không còn error liên quan màn hình này
- [ ] SPEC §4 wireframe match template
- [ ] SPEC §9 state machine có ≥3 states
- [ ] i18n vi.json + en.json key parity
- [ ] Mỗi button có @click wired
- [ ] Tab/modal/drawer hoạt động thật (không chỉ visual)
- [ ] Progress đã update
- [ ] Không có TODO comment trong code

## §8. CẤM

- KHÔNG skip bước nào trong 8 bước
- KHÔNG tự phát minh entity, DTO, ALGO
- KHÔNG xóa SPEC để fix pass
- KHÔNG dùng mock data làm production
- KHÔNG chỉ sửa CSS khi structure sai
- KHÔNG dừng khi chưa hết màn hình (trừ khi user yêu cầu)

## §9. TIÊU CHÍ "ĐẠT CHUẨN" CHO 1 MÀN HÌNH

Màn hình được tính "xong" khi:
1. Q1-Q8 đều ≥ 3/4
2. Typecheck pass (cho file đó)
3. SPEC §4 wireframe khớp template
4. Tất cả button/tab/modal hoạt động thật
5. i18n đầy đủ 2 ngôn ngữ
6. Không có P0 còn lại

Màn hình "đạt chuẩn" tổng thể Finora khi **80+ màn hình** đều pass tiêu chí trên.

## §10. VÍ DỤ FLOW

```
User: /kilo-run

Agent: Đọc progress → chưa có
       Tạo progress.md
       Tìm BC có nhiều bug nhất: ACC
       Bắt đầu ACC-001.a

Agent: Bước 1: đọc SPEC → hiểu mục đích
       Bước 2: đọc code → thấy thiếu 2 button handler
       Bước 3: audit Q1=4, Q2=2, Q3=3, Q4=4, Q5=2, Q6=3, Q7=3, Q8=2 → avg 56% P1
       Bước 4: scope = thêm handler, sửa hierarchy
       Bước 5: sửa 4 file
       Bước 6: typecheck pass
       Bước 7: ghi progress
       Bước 8: chuyển ACC-002.a

(lặp lại cho đến khi user gõ "dừng")
```
