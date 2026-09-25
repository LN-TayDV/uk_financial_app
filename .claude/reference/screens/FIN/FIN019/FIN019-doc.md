# FIN019 窶・UX/UI Spec (Screen)

> SPA hash: `MAIN-DATA-03` ﾂｷ Role: `intake` ﾂｷ Spec pack ﾄ黛ｻ冂 l蘯ｭp (R26)  
> Depth-5 notes: W1:inventory-ok ﾂｷ W3:R5-R17-R18-checked ﾂｷ W4:id-scheme+FIN019 ﾂｷ W5:baseline-consistent

# Screen Overview

- **M盻･c tiﾃｪu mﾃn hﾃｬnh:** Sao kﾃｪ / ti盻］ m蘯ｷt ﾄ妥｣ ﾄ黛ｻｧ m盻嬖 ﾄ黛ｻ・tin s盻・dﾆｰ trﾃｪn tﾃｬnh hﾃｬnh DN chﾆｰa? 窶・surface UX ﾄ黛ｻ・ﾄ黛ｻ皇 / thao tﾃ｡c theo role `intake`.
- **Ngﾆｰ盻拱 dﾃｹng s盻ｭ d盻･ng khi nﾃo:** Khi ﾄ訴盻「 hﾆｰ盻嬾g menu trﾃ｡i t盻嬖 `MAIN-DATA-03` ho蘯ｷc deep-link `#MAIN-DATA-03`.
- **Vai trﾃｲ trong h盻・th盻創g:** intake surface trong taxonomy SPA (Role Map). Khﾃｴng thay modal; modal lﾃ surface riﾃｪng.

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
- Columns: Ngﾃ｢n hﾃng ﾂｷ S盻・TK ﾂｷ S盻・dﾆｰ ﾂｷ Ngﾃy c蘯ｯt s盻・ﾂｷ Ngu盻渡 ﾂｷ Tr蘯｡ng thﾃ｡i
- States: Normal ﾂｷ Empty ﾂｷ Loading ﾂｷ Focus-row ﾂｷ Readonly

### Grid / Table #2 (data)
- V盻・trﾃｭ: Content Area / Position ho蘯ｷc evidence
- Kﾃｭch thﾆｰ盻嫩: 100% c盻冲 content; rows theo R23
- Columns: Ngﾃy GD ﾂｷ Tﾃi kho蘯｣n ﾂｷ N盻冓 dung ﾂｷ Thu ﾂｷ Chi ﾂｷ S盻・dﾆｰ sau GD ﾂｷ Ngu盻渡
- States: Normal ﾂｷ Empty ﾂｷ Loading ﾂｷ Focus-row ﾂｷ Readonly

### Grid / Table #3 (data)
- V盻・trﾃｭ: Content Area / Position ho蘯ｷc evidence
- Kﾃｭch thﾆｰ盻嫩: 100% c盻冲 content; rows theo R23
- Columns: Th盻拱 ﾄ訴盻ノ ﾂｷ File / Ngu盻渡 ﾂｷ Ngﾃy c蘯ｯt s盻・ﾂｷ Ngﾆｰ盻拱 th盻ｱc hi盻㌻ ﾂｷ Ph蘯｡m vi ﾂｷ L盻㌘h BCTC窶哲H ﾂｷ Tr蘯｡ng thﾃ｡i ﾂｷ Thao tﾃ｡c
- States: Normal ﾂｷ Empty ﾂｷ Loading ﾂｷ Focus-row ﾂｷ Readonly

### Button
- V盻・trﾃｭ: top-actions ﾂｷ focus ﾂｷ timebar ﾂｷ modal foot
- Kﾃｭch thﾆｰ盻嫩: theo design token btn
- States: Normal ﾂｷ Hover ﾂｷ Primary ﾂｷ Disabled ﾂｷ Loading
- Inventory: 2026-Q2 笨・ﾂｷ ch盻肱 file t盻ｫ mﾃ｡y tﾃｭnh ﾂｷ T蘯｣i file m蘯ｫu ﾂｷ Import CSV/JSON ﾂｷ N蘯｡p s盻・ngﾃ｢n hﾃng ﾂｷ Publish nhﾃ｡p ﾂｷ Danh sﾃ｡ch TK ﾂｷ Giao d盻議h ﾂｷ L盻議h s盻ｭ import ﾂｷ L盻皇 ﾂｷ Xu蘯･t Excel ﾂｷ Xem chi ti蘯ｿt

### Dialog / Modal host
- V盻・trﾃｭ: overlay SPA (khﾃｴng ph蘯｣i document nﾃy 窶・xem MxxA窶泥)
- States: Closed ﾂｷ Open ﾂｷ Size-locked (R19) ﾂｷ Nested


### Text / Note blocks

- V盻・trﾃｭ: dﾆｰ盻嬖 Position / Focus
- States: Visible ﾂｷ Hidden (park) ﾂｷ Readonly
- Labels sample: Ngﾃy c蘯ｯt s盻・ﾂｷ Tﾃi kho蘯｣n ﾂｷ T盻ｫ ngﾃy ﾂｷ ﾄ雪ｺｿn ngﾃy

### Inputs (4)

- `date` 窶・input/date ﾂｷ default `2026-07-11` ﾂｷ states Normal/Disabled/Error
- `select` 窶・select/select ﾂｷ default `窶覗 ﾂｷ states Normal/Disabled/Error
- `date` 窶・input/date ﾂｷ default `2026-06-01` ﾂｷ states Normal/Disabled/Error
- `date` 窶・input/date ﾂｷ default `2026-06-30` ﾂｷ states Normal/Disabled/Error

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
| Sidebar | This screen | Click nav item 竊・`#MAIN-DATA-03` |
| This screen | Other MAIN/SET | Sidebar only (R5 窶・khﾃｴng hash-jump L1 btn) |
| This screen | Modal FIN019A | Action K蘯ｿt qu蘯｣ |
| This screen | Modal FIN019B | Action Th盻ｭ gi蘯｣ ﾄ黛ｻ杵h (n蘯ｿu cﾃｳ) |
| This screen | Modal FIN019C | Action S盻・ki盻ノ ch盻ｩng |
| This screen | Modal FIN019D | Action Hﾆｰ盻嬾g d蘯ｫn |
| Modal | This screen | ﾄ静ｳng 窶・quay L1; **khﾃｴng** k蘯ｿ th盻ｫa doc modal |

Back: browser hash / sidebar. Refresh: F5 reload SPA; time Apply = data refresh.

---

# User Flow

1. Vﾃo `MAIN-DATA-03` t盻ｫ sidebar  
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
## Global pattern · Local VN

- **Global pattern:** Bank/GL intake reconcile queue (Ghostfolio / Firefly-style) — matched vs unmatched txn counts, per-account stale as-of, gate Publish until queue clean; then % materiality to Decision cash.
- **Local VN:** Board `data-fd-intake=recon-queue` 847/12/1 · banner chặn Publish · Feeds CF-01 · Fed by SET-DATA-03.

<!-- screen-detail-pack -->
## Changelog
- 2026-07-26: Nâng tầm — recon-queue matched/unmatched/stale (Ghostfolio/Firefly pattern)
- 2026-07-26: SECONDARY LAYOUT — Intake grammar H1→ctx→fetch→drop→board→banner→tabs; asOf→Ngày tham chiếu; KPI→metrics row.
- 2026-07-26: Screen Detail pack — added screen.js/css; data-fin on L1

## Composition — link graph

- **Feeds →** MAIN-CF-01
- **Fed by ←** SET-DATA-03
- **Menu VN:** Thanh khoản → Tiền & thanh khoản

## DATA_FLOW

role: main · spa: MAIN-DATA-03 · kind: intake  
inputs: SET-DATA-03 materiality + bank SLA (D/B · `data-quality-thresholds.json`) · sao kê/feed NH (B · `data-bank-recon-queue.json`) · transforms: S1–S5 pipeline + recon-queue matched/unmatched/stale · outputs: PublishedDraft gated → nuôi MAIN-CF-01 `data-fd-recon` · live lệch 2,4% > SET-DATA-03 2%.

## FEATURE_DETAIL

- **role:** main · **spa:** MAIN-DATA-03
- **name:** Bank recon queue + S1–S5 intake
- **representation:** pipeline table `data-fd-pipeline=S1-S5` + board `data-fd-intake=recon-queue` + banner-warn
- **live_effect:** 847 matched / 12 unmatched / 1 stale BIDV · badge 2,4% vs ≤2% SET-DATA-03 · Publish chặn
- **interaction_loop:** 1) Đọc S3 Quality + recon-queue board 2) Xếp unmatched/stale (tabs TK/GD) 3) Retry BIDV feed nếu cần 4) Publish nháp khi queue sạch → CF-01 đọc materiality
- **source_fixture:** `mock/api/data-bank-recon-queue.json` · fed by SET-DATA-03
- **adr_gap:** MAIN-DATA-03::modals MISSING_DIR — không invent modal stub Wave 2
