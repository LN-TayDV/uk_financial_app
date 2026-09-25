# FIN041 窶・UX/UI Spec (Screen)

> SPA hash: `SET-SYS-04` ﾂｷ Role: `setting` ﾂｷ Spec pack ﾄ黛ｻ冂 l蘯ｭp (R26)  
> Depth-5 notes: W1:inventory-ok ﾂｷ W2:setting-no-fake-position ﾂｷ W3:R5-R17-R18-checked ﾂｷ W4:id-scheme+FIN041 ﾂｷ W5:baseline-consistent

# Screen Overview

- **M盻･c tiﾃｪu mﾃn hﾃｬnh:** Ai ﾄ柁ｰ盻｣c xem tﾃｬnh hﾃｬnh DN vﾃ ai ﾄ柁ｰ盻｣c ch盻奏 s盻・k盻ｳ? 窶・surface UX ﾄ黛ｻ・ﾄ黛ｻ皇 / thao tﾃ｡c theo role `setting`.
- **Ngﾆｰ盻拱 dﾃｹng s盻ｭ d盻･ng khi nﾃo:** Khi ﾄ訴盻「 hﾆｰ盻嬾g menu trﾃ｡i t盻嬖 `SET-SYS-04` ho蘯ｷc deep-link `#SET-SYS-04`.
- **Vai trﾃｲ trong h盻・th盻創g:** setting surface trong taxonomy SPA (Role Map). Khﾃｴng thay modal; modal lﾃ surface riﾃｪng.

---

# Layout

## Shell (app)

- Left Sidebar navigation (spa chrome)
- Top demo banner (illustration warning)
- Main content panel (white board)

## Screen regions

1. **Header (dd-header)** 窶・cﾃ｢u h盻淑 / kicker / meta k盻ｳﾂｷph蘯｡m viﾂｷngu盻渡
2. **Toolbar / Top actions** 窶・K蘯ｿt qu蘯｣ ﾂｷ Sim ﾂｷ S盻・ki盻ノ ch盻ｩng ﾂｷ Hﾆｰ盻嬾g d蘯ｫn (runtime)
3. **Timebar (n蘯ｿu cﾃｳ)** 窶・hﾃng 2 dﾆｰ盻嬖 flow (R18)
4. **Content Area** 窶・Position / Focus / trend keep / forms theo role
5. **Parked evidence** 窶・蘯ｩn L1; ch盻・vﾃo modal S盻・ki盻ノ ch盻ｩng (khﾃｴng n蘯ｱm trong layout L1 active)
6. **Footer** 窶・khﾃｴng footer screen riﾃｪng; modal cﾃｳ foot riﾃｪng

---

# UI Components

### Tab (top actions)
- V盻・trﾃｭ: dﾆｰ盻嬖 header / thanh top-actions runtime
- Kﾃｭch thﾆｰ盻嫩: hﾃng ngang full width content
- Ch盻ｩc nﾄハg: m盻・K蘯ｿt qu蘯｣ / Sim / S盻・ki盻ノ ch盻ｩng / Hﾆｰ盻嬾g d蘯ｫn
- States: Normal ﾂｷ Selected (active tab) ﾂｷ Disabled (khﾃｴng cﾃｳ pack)

### Grid / Table #1 (data)
- V盻・trﾃｭ: Content Area / Position ho蘯ｷc evidence
- Kﾃｭch thﾆｰ盻嫩: 100% c盻冲 content; rows theo R23
- Columns: Mﾃn hﾃｬnh ﾂｷ KTT ﾂｷ CFO ﾂｷ GD ﾂｷ QTV 白 luﾃｴn Full
- States: Normal ﾂｷ Empty ﾂｷ Loading ﾂｷ Focus-row ﾂｷ Readonly

### Button
- V盻・trﾃｭ: top-actions ﾂｷ focus ﾂｷ timebar ﾂｷ modal foot
- Kﾃｭch thﾆｰ盻嫩: theo design token btn
- States: Normal ﾂｷ Hover ﾂｷ Primary ﾂｷ Disabled ﾂｷ Loading
- Inventory: 竊・Tﾃｬnh hﾃｬnh DN ﾂｷ Input Hub ﾂｷ SET-DATA-* ﾂｷ SET-CFO-* ﾂｷ Khﾃｴi ph盻･c m蘯ｷc ﾄ黛ｻ杵h ﾂｷ Lﾆｰu ﾂｷ H盻ｧy

### Dialog / Modal host
- V盻・trﾃｭ: overlay SPA (khﾃｴng ph蘯｣i document nﾃy 窶・xem MxxA窶泥)
- States: Closed ﾂｷ Open ﾂｷ Size-locked (R19) ﾂｷ Nested


### Text / Note blocks

- V盻・trﾃｭ: dﾆｰ盻嬖 Position / Focus
- States: Visible ﾂｷ Hidden (park) ﾂｷ Readonly
- Labels sample: 窶・
### Inputs (26)

- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error

---

# UX Rules

| Rule | Behavior |
|------|----------|
| Tab Switching | Top action / modal tabs ﾄ黛ｻ品 pack; L1 khﾃｴng reload hash |
| Loading | ﾃ｝ d盻･ng timebar 竊・status live; b蘯｣ng/chart refresh |
| Empty State | B蘯｣ng khﾃｴng dﾃｲng 竊・toolbar-note; chart empty host |
| Scroll | L1 main scroll; modal scroll trong `.fd-mflow__live` |
| Responsive | table窶膨hart 50/50 竕･640px; stack khi h蘯ｹp (R4) |
| Focus | Focus row Position (`dd-row--focus`) |
| Keyboard | Tab order header竊誕ctions竊稚imebar竊稚able; Esc ﾄ妥ｳng modal |
| Accessibility | aria-label tables/timebar; status `aria-live` |
| Animation | Tab active underline/background; modal open lock size |
| Confirmation | Khﾃｴng confirm ﾄ妥ｳng L1; modal ﾄ静ｳng = discard sim draft (modal state) |
| Error Display | Time range invalid 竊・status error text |
| Permission | Demo: all visible; production: role gate trﾃｪn action |
| R20 Panel | Border ch盻・khi chia nhi盻「 vﾃｹng d盻ｯ li盻㎡ |
| R21 Vtable | 竕･2 kh盻訴 s盻・竊・nav窶膨ontent |
| R25 Tab flush | Nav sﾃ｡t panel border trong modal vtable |

---

# Navigation

| From | To | How |
|------|----|-----|
| Sidebar | This screen | Click nav item 竊・`#SET-SYS-04` |
| This screen | Other MAIN/SET | Sidebar only (R5 窶・khﾃｴng hash-jump L1 btn) |
| This screen | Modal FIN041A | Action K蘯ｿt qu蘯｣ |
| This screen | Modal FIN041B | Action Th盻ｭ gi蘯｣ ﾄ黛ｻ杵h (n蘯ｿu cﾃｳ) |
| This screen | Modal FIN041C | Action S盻・ki盻ノ ch盻ｩng |
| This screen | Modal FIN041D | Action Hﾆｰ盻嬾g d蘯ｫn |
| Modal | This screen | ﾄ静ｳng 窶・quay L1; **khﾃｴng** k蘯ｿ th盻ｫa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vﾃo `SET-SYS-04` t盻ｫ sidebar  
2. ﾄ雪ｻ皇 Header (cﾃ｢u h盻淑)  
3. (N蘯ｿu cﾃｳ) ch盻穎h Timebar 竊・ﾃ｝ d盻･ng  
4. ﾄ雪ｻ皇 Position / primary content  
5. Ch盻肱 action top: K蘯ｿt qu蘯｣ / Sim / S盻・ki盻ノ ch盻ｩng / Hﾆｰ盻嬾g d蘯ｫn  
6. Lﾃm vi盻㌘ trong **modal ﾄ黛ｻ冂 l蘯ｭp** 竊・ﾄ静ｳng v盻・L1  
7. (Optional) ﾄ黛ｻ品 mﾃn b蘯ｱng sidebar  

---

# Design Principles

- R3 Composition: Main ﾂｷ Tab ﾂｷ Modal ﾂｷ Table ﾂｷ Chart ﾂｷ Button  
- R5 Khﾃｴng hash-jump L1  
- R16 L1 ti蘯ｿng ngﾆｰ盻拱 dﾃｹng  
- R17 Main xﾆｰﾆ｡ng ﾂｷ dﾆｰ 竊・modal  
- R18窶迭25 layout/control/gap/vtable  
- R26 Spec pack ﾄ黛ｻ冂 l蘯ｭp (file nﾃy)
<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Screen Detail pack 窶・added screen.js/css; data-fin on L1
- 2026-07-26: PARITY-PHỤ — CTA Lưu/Áp dụng/Hủy trên ma trận phân quyền.
- 2026-07-26: NUÔI N1–N6 — class D RBAC · mock sys-rbac · feeds HOME visibility

## Global pattern · Local VN

- **Global pattern:** RBAC policy ops — role × screen matrix (IAM desk pattern).
- **Local VN:** N1–N6 strip · class D policy · QTV locked · N6 HOME visibility.

## SOURCE_CONTRACT · FIELD_PROVENANCE

| Field | Class | WHERE | HOW | WHAT |
|-------|-------|-------|-----|------|
| matrix[screen×role] | D | Policy ops desk | GET rbac | none/view/config |
| SET-* partial | D | Scope rules | badge not dropdown | partial access |
| QTV column | D | System rule | locked config | no self-lock |

**API:** `GET/PUT /api/v1/sys/rbac` · fixture `mock/api/sys-rbac.json`.

**Pipeline N1–N6:** Nguồn · Thu thập · Chuẩn hóa · Chất lượng · Hiệu lực kỳ · Nuôi Decision.

## DATA_FLOW

RBAC policy D → ma trận screen×role → count Decision view → PUT nháp → HOME visibility.

## FEATURE_DETAIL

### F1 — Matrix change → Decision view count
- **representation:** ma trận select + `#setsys04-decision-count`
- **interaction_loop:** đổi quyền HOME/CFO/FORM → live count roles with Xem/Cấu hình
- **live_effect:** counter updates on every select change

### F2 — Lưu nháp flash
- **representation:** CTA
- **interaction_loop:** Lưu nháp → `#setsys04-status` PublishedDraft flash
- **live_effect:** status badge 3.5s
