# T20: FINAL VERIFICATION & EVIDENCE

**Độ khó:** ⭐⭐ Dễ
**Thời gian:** 10-15 phút
**Yêu cầu:** T19 PASS
**Mục tiêu:** Verify toàn bộ Finora prototype đạt acceptance gates.

---

## NHIỆM VỤ

Chạy 3 lệnh kiểm tra + verify 5 trang runtime. Ghi FULL evidence vào `logs\T20.txt`.

---

### Bước 1: Static checks

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit 2>&1 | tee ..\..\work\tasks\kilo-tasks\logs\T20-tsc.txt | tail -3
```

Phải: **0 errors**.

```bash
npx vitest run 2>&1 | tee ..\..\work\tasks\kilo-tasks\logs\T20-vitest.txt | tail -6
```

Phải: **≥ 46 tests passed**.

```bash
npx vite build 2>&1 | tee ..\..\work\tasks\kilo-tasks\logs\T20-build.txt | tail -3
```

Phải: **built in <time>**.

### Bước 2: Runtime verification (nếu preview khả dụng)

```bash
npx vite --port 5182 > ..\..\work\tasks\kilo-tasks\logs\T20-vite.log 2>&1 &
sleep 5

# Check 5 trang
for path in \
  "/view/dat/200/a" \
  "/view/dat/201/a" \
  "/view/dat/202/a" \
  "/view/cfn/101/a" \
  "/view/hom/001/a"; do
  status=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:5182$path")
  echo "$path: $status"
done
```

Phải: tất cả **HTTP 200**.

### Bước 3: Functional verification (nếu có browser tool)

Nếu Kilo có MCP browser tool:

1. **/view/dat/200/a**:
   - Verify "Tổng: 43" hiển thị
   - Filter Domain = "RISK" → 12 rows
   - Click row 1 → detail panel hiển thị "Risk-Free Rate (Rf)"

2. **/view/dat/201/a**:
   - Country tab: 154 rows
   - Industry tab: 96 rows
   - Click row → detail panel với provenance

3. **/view/dat/202/a**:
   - Tổng: 25 formulas
   - 9 categories
   - First row click → "FM-wacccalc-KE-001" detail

4. **/view/cfn/101/a**:
   - WACC computed
   - Badge "FKB FM-wacccalc-XXX" hiển thị
   - Đổi Beta → WACC thay đổi

5. **/view/hom/001/a**:
   - FKB Status card hiển thị
   - 4 KPI cards: 43, 25, 250, 9
   - 3 verification badges

### Bước 4: Kill dev server

```bash
# Tìm và kill vite process
netstat -ano | grep "5182" | awk '{print $5}' | sort -u | while read pid; do
  taskkill /F /PID $pid 2>/dev/null
done
```

### Bước 5: Ghi kết quả

`logs\T20.txt`:
```
=== STATIC CHECKS ===
vue-tsc: <0|N> errors
vitest: <X passed (Y)>
vite build: <PASS|FAIL>: <details>

=== RUNTIME CHECKS (if preview available) ===
/view/dat/200/a: <HTTP status>
/view/dat/201/a: <HTTP status>
/view/dat/202/a: <HTTP status>
/view/cfn/101/a: <HTTP status>
/view/hom/001/a: <HTTP status>

=== FUNCTIONAL CHECKS (if browser available) ===
[results from Bước 3]

=== SUMMARY ===
VERIFIED: yes/no
Acceptance gates met: yes/no
Issues found: <list or "none">
```

---

## NẾU FAIL

| Failure | Action |
|---------|--------|
| vue-tsc có errors | DỪNG. Ghi lỗi. KHÔNG tự sửa. |
| vitest giảm | DỪNG. Ghi diff. Tôi sẽ review. |
| vite build fail | DỪNG. Ghi traceback. |
| HTTP 404 | Kiểm tra route name. Có thể thiếu import trong router. |
| Detail panel không mở | Có thể T14-T19 có bug. Ghi file bị ảnh hưởng. |

**KHÔNG tự sửa. CHỈ verify + báo cáo.**

---

## KẾT THÚC

Sau T20 PASS, tôi sẽ review evidence và cập nhật STATUS.md.
Nếu bất kỳ bước nào fail, paste output về và tôi sẽ viết task T21+ để fix.
