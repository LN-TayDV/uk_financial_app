# HOME + Nav — Simplicity P0 (fn-ui)

## Primary job (1 câu)

Sau đăng nhập, CFO chọn **đúng 1 CTA** tiếp theo từ hub, kèm kỳ/cert tối thiểu.

## A — HOME fold

| Trước | Sau |
|-------|-----|
| 3 card “Việc cần làm” song song | **1** PrimaryDecision (E1) |
| Pulse + R1–R4 + G0 + Plan + Input Hub | Header · CTA · banner DATA · KPI≤5 · alerts ngắn · shortcuts |
| Meta ADR / bootstrap lộ UI | Đã bỏ |
| `app-dashboard-layout` museum | `app-page-layout` focused |

E1 hiện tại (CF UNLOCKED): **Kiểm tra covenant** → `CFO002_A` (headroom 13.6% WARN).

## B — ProgramGroup order

```text
Trước: FUNC → CF → SYS → DATA → GOV → FORM → CFO → HOME → APAR → SIIF
Sau:   HOME → CF → APAR → CFO → DATA → GOV → SYS → FORM → FUNC → SIIF
```

Nhãn: FORM = **Công thức**; FUNC = **Máy tính công thức** (hết trùng).

### Vì sao screenshot vẫn cũ?

1. `fetchNavigationTree` từng gọi **`com`** (`/nts.uk.com.web/...`) trong khi SSOT nav nằm ở **`fn`**.
2. WAR `fn` đang chạy vẫn compile cũ (API live vẫn trả FUNC đầu, HOME gần cuối).
3. Đã sửa: fetch → `fn` + `normalizeNavigationTree` (reorder + rename phía FE). **Hard refresh** browser để xóa cache in-memory.

Java `ProgramMaster`/`ProgramGroup` đã đúng — rebuild/restart `nts.uk.fn.web` để BE khớp FE.

## Gate

- FINAL-SIMP-TEST: 1 job, 1 CTA, drill KPI/alerts — PASS  
- AP-FUI-001 mega-dashboard — PASS (≤ dual strip)  
- `home001.a.vm.test.ts` — PASS (trong 46/46 view-vm)
