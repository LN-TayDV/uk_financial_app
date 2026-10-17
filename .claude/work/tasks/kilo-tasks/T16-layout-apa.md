# T16: APPLY LAYOUT CHUẨN TỚI 3 APA SCREENS

**Độ khó:** ⭐⭐⭐ Trung bình
**Thời gian:** 20-30 phút
**Yêu cầu:** T15 PASS
**Mục tiêu:** Tương tự T14/T15, áp dụng cho 3 file APA (Approval Workflow).

---

## NHIỆM VỤ

3 file mục tiêu:
- `src/views/apa/001/a/index.vue` (AR list)
- `src/views/apa/002/a/index.vue` (AP list)
- `src/views/apa/003/a/index.vue` (Approval detail)

### Pattern & Quy tắc

Giống T14 hoàn toàn.

### APA-specific

Approval có workflow concept:
- Status (PENDING / APPROVED / REJECTED)
- Approver
- Amount
- Due date

Action toolbar có thể có:
- "Approve all selected" (nếu có selection)
- "Export to Excel"
- "Bulk reject"

### Bước 1: Template reference

Đọc `src/views/dat/200/a/index.vue` + `dat200.style.css`.

### Bước 2: Verify

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
npx vite build        # PASS
```

## GIỚI HẠN

- **3 file**
- Mỗi file: tối đa 200 dòng sửa

## GHI KẾT QUẢ

`logs\T16.txt`:
```
Files modified: <list>
Lines added/removed: <count>
vue-tsc: 0 errors
vite build: PASS
```

**KHÔNG thêm bulk action UI (T17 sẽ làm cho ORD, copy sang APA sau). CHỈ layout.**
