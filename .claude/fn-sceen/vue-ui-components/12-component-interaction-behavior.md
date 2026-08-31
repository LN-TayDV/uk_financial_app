# 12 — Component Interaction Behavior (hành vi thao tác thống nhất)

> **PHASE:** SoT hành vi **primitive / composite** — mọi màn `uk.fn/**/view/**` và mọi sửa `vue-ui` control phải tuân.  
> **Chuẩn ngoài:** [WAI-ARIA APG Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) · [React Aria (adobe/react-spectrum)](https://github.com/adobe/react-spectrum) (tham chiếu hành vi, **không** port runtime) · [Primer interactive states](https://github.com/primer/primitives).  
> **SoT UK liên quan:** [00](./00-uks-fe-layout-interaction-contract.md) shell · [01-playbook](./00b-uks-fe-interaction-playbook.md) dialog/focus màn · [09](./15-component-selection-matrix.md) chọn tag · [03](./03-grid-tree-list.md) API grid.  
> **Skill / rule:** `Skill(fn-component-interaction)` · `.claude/rules/fn-component-interaction.mdc`.  
> **Chỉnh sửa:** được phép khi BA/APG lệch thực tế uk.vue — ghi **CHANGELOG** cuối file + cập nhật gap table §5; **không** sửa lặng lẽ từng màn lệch SoT mới.

---

## 0. Meta & ưu tiên xung đột

| Field | Value |
|-------|-------|
| Áp dụng | Mọi màn mới / đại tu / migrate `view/**` · sửa control `vue-ui` |
| Ngày seal | 2026-08-01 |
| Sửa rule | OK nếu cần — phải CHANGELOG + không phá 00/01/09 |

**Ưu tiên xung đột:**

1. **00** — chỗ đặt Area / dialog / banner / scroll shell  
2. **01 playbook** — state machine dialog / loading lock / `#actions`→dialog  
3. **12 (file này)** — keyboard · focus · selection · states **trong** component  
4. **09** — chọn tag (`nts-t-grid` vs list…)  
5. **01–04 catalog** — tên/API props  

> ARIA role **không** thay keyboard. Custom widget phải implement focus + phím + cập nhật state (APG · React Aria).

---

## 1. Luật ngang — mọi control tương tác (R-ix-*)

### R-ix-01 — Composite = một Tab stop
- Tab / Shift+Tab vào **một** điểm của widget composite (tablist, listbox, grid, toolbar, radio group).
- Bên trong: mũi tên / Home / End — **không** Tab từng item/cell.
- Kỹ thuật: roving `tabindex` **hoặc** `aria-activedescendant` trên container.
- **Cấm:** `tabindex` > 0.

### R-ix-02 — focus-visible bắt buộc
- Mọi control tương tác: ring/outline qua `:focus-visible` (token hệ).
- **Cấm:** chỉ `:focus` (hiện ring khi click chuột) — Primer NEVER.
- Evidence visual: input đã có (00 R-form-02); button/link/tab/grid row **cùng chuẩn**.

### R-ix-03 — Kích hoạt: Enter + Space (Button) · Enter (Link)
- `nts-button` / role=button: Enter **và** Space → cùng handler click.
- `nts-link-button` / link thật: Enter (Space không bắt buộc nếu là `<a>`).
- Handler chính = **click** (device-independent) — không chỉ `mousedown`.
- **Cấm:** `div`/`span` `@click` điều hướng/hành động mà không keyboard (AP-20 / raw nav).

### R-ix-04 — Interactive states (Primer MUST)
Mỗi control phải định nghĩa:

| State | Selector / prop | Ghi chú |
|-------|-----------------|--------|
| Rest | mặc định | |
| Hover | `:hover` | Chỉ pointer chuột — không sticky hover touch |
| Focus | `:focus-visible` | R-ix-02 |
| Active | `:active` | |
| Disabled | `:disabled` | **Ra khỏi** tab order |
| Loading | prop/`aria-disabled` | **Giữ** focus + tab stop; spinner; không mất vị trí Tab |
| Inactive | optional | Vẫn focus được để giải thích (tooltip/dialog) — khác disabled |

- **Cấm** nhầm **loading** = **disabled** trên `#actions` (mất focus / không đọc được vì sao).
- Loading shell toàn màn: playbook I-05 — **không** nuốt Esc của dialog đang mở phía trên.

### R-ix-05 — Selection model (React Aria)
Chọn **một** mode SoT theo loại list — ghi trong VM/comment nếu lệch mặc định:

| Mode | Hành vi | Dùng khi (UK) |
|------|---------|----------------|
| **`replace`** (mặc định master) | Click/Enter thay selection; ↑↓ move focus **và** selection (single) | Master 1 dòng: DATA-001 pack, DATA-101 kênh, DATA-102 map |
| **`toggle`** | Click/Space toggle; ↑↓ chỉ move focus | Multi-select + cột checkbox |

- Tách **selection** (`v-model` / `selectedKeys`) vs **action** (`onAction` / double-click / nút `#actions`):  
  - Enter trên dòng master = chọn (replace) **hoặc** mở detail — **một** SoT/màn, không cả hai mơ hồ.
- Xóa dòng đang chọn → clear selection + focus hàng kế (không mất focus trang).

### R-ix-06 — Focus lifecycle (bổ sung playbook)
- Mở dialog → focus vào dialog (nút chính / first field) — I-01.
- Đóng dialog → restore opener — I-06.
- Đổi tab (`nts-tab-panel`) → focus tab đang chọn (hoặc panel); **không** nhảy lên `#actions`/chrome.
- Lỗi validate → `focusFieldByKey` / error dialog — 00 R-js / playbook.

### R-ix-07 — Pointer / keyboard parity
- Mọi hành động chuột phải làm được bằng bàn phím (trừ gesture thuần pointer như drag-resize cột — ADR nếu thiếu).
- **Cấm:** hover-only để hiện hành động hủy diệt mà không keyboard-focusable.

---

## 2. Hợp đồng theo pattern (APG → uk.vue)

| Pattern APG | uk.vue / FN | Keyboard tối thiểu | Selection / ghi chú |
|-------------|-------------|--------------------|---------------------|
| **Button** | `nts-button` | Enter, Space | 1 `primary` / nhóm (00 R-area) |
| **Link** | `nts-link-button` | Enter | Nav trong `__nav` |
| **Tabs** | `nts-tab-panel` | 1 Tab stop vào list; ←→ (ngang) / ↑↓ (dọc); Home/End; optional Auto-activate | `v-model` = tab id |
| **Listbox / simple grid** | `nts-t-grid` (master) | ←→↑↓; Enter/Space chọn dòng | Master = **replace** via `@row-click` |
| **Grid** | `nts-t-grid` | ←→↑↓; Home/End/Page*; Tab **ra** khỏi grid | Chi tiết ≥5 cột (09 / G2-GRID) |
| **Dialog** | `app-shell-dialog` / `NtsDialog` | Esc; focus trap; restore | Playbook I-01… |
| **Alert Dialog** | `shellConfirm` / danger | Focus nút chính; Esc = cancel | Xóa / phá hủy |
| **Combobox** | `nts-combo-box` | ↓ mở; typeahead; Enter chọn; Esc đóng | |
| **Checkbox** | `nts-checkbox` | Space | |
| **Radio Group** | `nts-radio-box-group` | ↑↓/←→ trong nhóm; Tab ra | 1 Tab stop nhóm |
| **Alert** (không modal) | `#alert` / StatusMessage | **Không** cướp focus | 00 R-status-01 |

### R-ix-tab-01 — Tabs
- Thanh tab **không** biến thành cụm nút Area (00 R-tab-01).
- Hướng dọc/ngang: phím mũi tên theo hướng list.
- Đổi tab chỉ đổi content trong khung fill (`uk-app-page--fill`) — không nhảy height shell (G2-UX/fill).

### R-ix-grid-01 — TGrid master (catalog / master-detail)
- `createTGridOptions` + `selectionMode: 'row'` + `@row-click` = selection replace.
- Host `.uk-app-grid-host`; profile **master** `minRows` 8…12 hoặc main 10…15 — xem **11 R-grid-viewport-02**.
- Cột nhận diện: `#`, label, module/note — detail form bên phải (09 R-comp-03).
- Visual: **cả dòng nền xanh** (`--tg-row-selected-bg`) + thanh accent trái. Grid chỉ đọc **không** vẽ khung active cell — khung ô chỉ hứa hẹn “chọn ô/sửa ô” khi ô đó thật sự có control.
- **Cấm** `watch(grid.selection.lastSelected)` / `ref.getGrid()` để lấy dòng chọn — dùng `@row-click` hoặc `@selection-change` (payload `rowId`). Bảng chỉ đọc (không hành động theo dòng) được phép không gắn handler.

### R-ix-grid-02 — TGrid chi tiết / editable
- `createTGridOptions` + `fmt*`; viewport theo **R-grid-viewport-02**; host `.uk-app-grid-host`.
- Bảng ‖ chart: `stretch: 'fill'` (R-compose-04). Detail editable có thể **cell mode**; master luôn row mode.
- Khung active cell (`--tg-active-cell-outline`) chỉ hiện khi `selectionMode: 'cell'` **hoặc** ô có `ntsControl`/`ntsControls` — `shouldShowActiveCell`.
- Scrollbar chrome (header gutter / corner) do engine — không vá CSS màn (R-grid-viewport-03).
- Điều hướng ô theo APG Grid khi engine hỗ trợ; gap → §5.

### R-ix-dlg-01 — Dialog
- Toàn bộ confirm/explain quan trọng → dialog (00 AP-06 · playbook I-10).
- `#actions` chỉ mở dialog / submit — không expand panel inline.

---

## 3. Áp dụng khi đại tu / code màn (checklist bắt buộc)

Trước khi merge màn mới hoặc wave đại tu:

- [ ] Đã đọc **12** + playbook I-nn liên quan + 09 (nếu có bảng)
- [ ] Mọi navigate = `nts-link-button`; proceed = `nts-button` trong `#actions`
- [ ] Master list: `nts-t-grid` + `selectionMode: 'row'` + `@row-click` (R-ix-05 / R-ix-grid-01)
- [ ] Bảng chi tiết ≥5 cột / tiền / lỗi / matrix = `nts-t-grid` (G2-GRID)
- [ ] Tabs = `nts-tab-panel` (không raw sidebar button)
- [ ] Confirm/xóa/explain = dialog SoT
- [ ] Không `tabindex>0`; không click-only `div`
- [ ] Loading trên nút ≠ disabled cứng (R-ix-04)
- [ ] Page fill khi có tab/grid chính: `uk-app-page--fill`
- [ ] Gap APG ở control dùng chung → ghi §5 / ADR — **không** tự chế keyboard trong `view/`

**Cấm khi đại tu:** “cleanup layout” lan ngoài ticket; port React Aria/Radix vào màn; sửa `GRID_MAX_WIDTH_CHAR` / engine TGrid ngoài scope BA.

---

## 4. Anti-pattern (AP-ix-*)

| ID | Anti-pattern | Rule |
|----|--------------|------|
| AP-ix-01 | Tab từng ô/tab item bằng Tab | R-ix-01 |
| AP-ix-02 | Ring focus chỉ khi click (`:focus`) | R-ix-02 |
| AP-ix-03 | Button chỉ `@click` — không Enter/Space | R-ix-03 |
| AP-ix-04 | `disabled` khi đang loading (mất focus) | R-ix-04 |
| AP-ix-05 | Master multi-click mơ hồ (vừa chọn vừa navigate) | R-ix-05 |
| AP-ix-06 | Sidebar/`role=button` span thay `nts-tab-panel` | R-ix-tab-01 |
| AP-ix-07 | Tự viết keydown trong `view/` thay vì sửa control / ADR | §3 |
| AP-ix-08 | Hover-only hiện nút Xóa | R-ix-07 |

---

## 5. Gap uk.vue vs APG (chỉnh rule hoặc component — không vá trong view)

| Control | Gap hiện tại | Hướng xử lý |
|---------|--------------|-------------|
| `NtsTabPanel` | **DONE 2026-08-01** — `role=tablist/tab` · roving tabindex · ←→/↑↓ · Home/End · auto-activate | Giữ trong vue-ui; màn vẫn **cấm** tự `@keydown` |
| `NtsGridList` | **DONE 2026-08-01** — host `tabindex=0` · ↑↓/Home/End · single=`replace` · multi=focus+Space/Enter toggle | ADR-FE-08 sealed |
| `NtsTGrid` | Grid navigation APG từng phần | Giữ engine; không fork trong view |
| Button loading vs disabled | Cần thống nhất prop trên `nts-button` | Align R-ix-04 khi đụng Area |

Khi fix gap ở `vue-ui`: cập nhật hàng này + CHANGELOG. Khi chấp nhận lệch lâu dài: ADR-FE-xx trong `ADR-BLOCKED-NODES.md`.

---

## 6. Evidence ngoài (không copy code)

| Nguồn | Dùng để |
|-------|---------|
| [APG Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) | Keyboard + roles từng pattern |
| [APG Keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) | Tab stop / roving / aria-activedescendant |
| [React Aria — Accessibility](https://react-aria.adobe.com/) / Selection | Hành vi selection toggle/replace; focus overlay |
| [Primer DESIGN_TOKENS_GUIDE](https://github.com/primer/primitives/blob/main/DESIGN_TOKENS_GUIDE.md) | Rest/hover/focus-visible/active/disabled · motion |
| [Primer Button](https://primer.style/product/components/button/) | 1 primary · loading · tránh disable mất a11y |

---

## CHANGELOG

| Ngày | Thay đổi |
|------|----------|
| 2026-08-01 | **Seal v1** — R-ix-01…07 · map APG→uk.vue · checklist đại tu · gap §5 · AP-ix-* |
| 2026-08-01 | **FUNC catalog** — master list chuyển `nts-t-grid` row mode + `@row-click`; R-ix-grid-01/02 cập nhật |
| 2026-08-01 | **Selection visual** — row xanh rõ; khung active cell chỉ ở ô có control hoặc cell mode (`shouldShowActiveCell`) |
| 2026-08-02 | **R-grid-viewport** — anatomy + profile context + scrollbar chrome; table-chart bắt buộc `stretch:fill` |
| 2026-08-02 | **R-ix-grid-01** — cấm watch `lastSelected`; master dùng `@row-click` (CFO-003/004) |
