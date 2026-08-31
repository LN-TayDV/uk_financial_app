# RECURSION_STATE — E20 FORCED TALL GRID

**ssot:** `src/{FIN}/` → `build-spa.ps1`  
**status:** **E20 FIXED** (+ E19 · E02b · UNIFIED-FIX)  
**build:** `spa.html` · Gates #27–29 PASS

---

## E20 — IGGRID / BOARD ÉP CAO THỪA (hug rows)

**FAIL:** bảng ít dòng mà `.fd-ig-grid` / `__table` / `.fd-l1-board` cao vượt (biển trắng dưới hàng cuối) — MAIN-CFO-02 Cam kết vay.

### Nguyên tắc (R23 siết)
1. Chiều cao igGrid = caption + rows (+ 1px viền) — không min-height giả  
2. `.fd-viz-pair { align-items: start }` — bảng hug; chart ~160–220px  
3. Cấm `min-height:440` / `height:100%` trên igGrid/`__body` khi ngắn  
4. Scroll-y trong `.table-wrap` chỉ khi >15 hàng (`data-fd-rows-scroll=1`)

### Fix
- **CSS** `spa-product.css`: L1 + base + dialog viz-pair → `align-items: start`; gỡ `min-height:160` pair L1; hug `height:auto; min-height:0` trên igGrid/body/table-wrap; cột `__table` `overflow:visible`
- **JS** `product-modals.js`: `hugL1PairGrid` cho pair ngoài live/vtable; `polishPairCharts` L1 board-stack không ép 480
- **Scan** `_tools/scan-e20-height.py`: 0 wrapper bảng có `style="height:…"` (chart-host giữ nguyên)

### QR
«E20; igGrid hug rows; pair align-items start; no forced tall; continuing.»

---

## E02b — PAIR LỆCH CHÉO

**status:** FIXED · scan `ok_pairs=84 · fail=0`  
**QR:** «E02b; diagonal→50/50 row; igGrid block 100%; FIN004+global CSS; continuing.»

---

## E19 — GLOBAL ACTION LEAK (+ E19b re-fix)

**FAIL:** «Chạy mô phỏng / Lưu thành kế hoạch / So sánh kịch bản» dính MAIN-CFO-02 (và mọi hash).  
**Fix E19:** restore + marker hoist Zone1 · chỉ MAIN-CFO-04.  
**Fix E19b (còn sót sau E20):**
- CSS: `[data-fd-cfo04]` / `[data-fd-zone1-local]` **display:none** trừ `#MAIN-CFO-04.active .fd-top-actions`
- JS: `purgeCfo04LeakOrphans` mỗi refresh/hashchange; `isFeatureControl` không nhận nhãn leak
- Orphan `.app-main > .btn-row|button` ẩn + remove

**QR:** «E19b; CFO-04 buttons CSS+purge only on MAIN-CFO-04.active; continuing.»


---

## INTAKE-LIVE (follow-up)

- [Live MAIN-DATA-02/05 SET-DATA](a1ffac0f-a152-441c-9b2f-a8bf685eda66): FIN018 · FIN021 · FIN035–037  
- [Live SET-CFO/CF/GOV/SYS](af3c45a8-b953-4b90-a6af-be6969364863): FIN023 · FIN027 · FIN029 · FIN031–034 · FIN038–043 (FIN028/030 giữ live sẵn)  
- Deferred: MAIN-FORM / SET-FORM  
