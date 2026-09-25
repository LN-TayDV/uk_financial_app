# RULES â€” canonical rule source cá»§a `uk-design`

> **ÄÃ¢y lÃ  nguá»“n luáº­t UI duy nháº¥t.** KhÃ´ng tá»“n táº¡i `RULES-v2`, `RULES-final`, `RULES-new`.
> Luáº­t trÃ¹ng Ã½ á»Ÿ nhiá»u nÆ¡i â†’ chá»‰ giá»¯ báº£n á»Ÿ Ä‘Ã¢y hoáº·c file section, vÃ  section trá» vá» Ä‘Ã¢y.
> **Precedence:** [`.claude/LAW.md`](../../LAW.md) > file nÃ y > `fn-uk-constitution.md` > archive.

Cáº¥p Ä‘á»™: **M** = MANDATORY (báº¯t buá»™c) Â· **R** = RECOMMENDED Â· **O** = OPTIONAL.

---

## 1. AUTHORITY & SCOPE

| ID | Rule | Cáº¥p |
|----|------|-----|
| AUTH-01 | `LAW.md` lÃ  living UI SoT. Má»i rule á»Ÿ Ä‘Ã¢y pháº£i **khÃ´ng trÃ¡i** LAW. | M |
| AUTH-02 | File nÃ y lÃ  canonical cho UI **ngoÃ i** pháº¡m vi LAW. | M |
| AUTH-03 | `docs/ui-governance/*` Â· `fn-screen/vue-ui-components/*` Â· `fn-screen/SCREEN-ROLE-MAP.md` = tra cá»©u chi tiáº¿t + rationale, **khÃ´ng** pháº£i SoT, **khÃ´ng** Ä‘Æ°á»£c override. | M |
| AUTH-04 | Rule má»›i chá»‰ thÃªm sau **Abstraction Test**: Ä‘Ã£ cÃ³ rule nÃ o phá»§ cÃ¹ng Ã½ chÆ°a? ÄÃ£ cÃ³ trong LAW chÆ°a? Ãp dá»¥ng Ä‘Æ°á»£c >1 mÃ n khÃ´ng? KhÃ´ng â†’ **REJECT**. | M |
| AUTH-05 | KhÃ´ng táº¡o parallel "design authority". Má»™t rule = má»™t ID = má»™t nÆ¡i. | M |
| AUTH-06 | Rule Ä‘Ã£ cÃ³ thá»ƒ dÃ¹ng `KEEP / UPDATE / REPLACE / REMOVE / MERGE` â€” báº¥t ká»³ hÆ°á»›ng nÃ o. Má»¥c tiÃªu: **Ã­t rule hÆ¡n, máº¡nh hÆ¡n**. | R |
| AUTH-07 | Äá»•i pháº¡m vi rule (Vue â†” SPA, Lane C â†” E) â†’ **báº¯t buá»™c** ghi vÃ o Â§7. | M |

---

## 2. CORE DESIGN (nhÃ³m A â†’ `design/`)

| ID | Rule | Cáº¥p |
|----|------|-----|
| SIMP-001 | Má»™t mÃ n = **má»™t** viá»‡c chÃ­nh, mÃ´ táº£ Ä‘Æ°á»£c báº±ng 1 cÃ¢u "Äá»ƒ â€¦". Nhiá»u viá»‡c Ä‘á»™c láº­p â†’ **tÃ¡ch** (mÃ n con / tab / modal / drill / panel). | M |
| SIMP-002 | Báº¯t Ä‘áº§u tá»«: viá»‡c chÃ­nh + input báº¯t buá»™c + output báº¯t buá»™c + hÃ nh Ä‘á»™ng chÃ­nh. **KHÃ”NG** báº¯t Ä‘áº§u tá»« "toÃ n diá»‡n"/"báº£o tÃ ng". | M |
| SIMP-003 | TrÆ°á»›c khi thÃªm section/KPI/chart/table/filter/tab/card, tráº£ lá»i **WHY trÃªn mÃ n nÃ y?** Pháº£i khá»›p â‰¥1: cáº§n cho task Â· hiá»ƒu káº¿t quáº£ Â· ra quyáº¿t Ä‘á»‹nh Â· hÃ nh Ä‘á»™ng chÃ­nh Â· cháº·n lá»—i nghiÃªm trá»ng. KhÃ´ng â†’ chuyá»ƒn/gá»™p/drill/bá». | M |
| SIMP-004 | **Removal pass**: bá» háº¿t khÃ´ng-cá»‘t-lÃµi, kiá»ƒm tra task cÃ²n hiá»ƒu Ä‘Æ°á»£c khÃ´ng â†’ giá»¯ nguyÃªn viá»‡c Ä‘Ã£ bá». | M |
| SIMP-005 | Viewport Ä‘áº§u tráº£ lá»i: Ä‘ang á»Ÿ Ä‘Ã¢u Â· Ä‘ang lÃ m gÃ¬ Â· cáº§n thÃ´ng tin gÃ¬ Â· bÆ°á»›c káº¿ tiáº¿p lÃ  gÃ¬. | M |
| SIMP-006 | TrÃªn-fold = task chÃ­nh + context chÃ­nh + hÃ nh Ä‘á»™ng chÃ­nh. **KHÃ”NG** Ã©p má»i thá»© lÃªn fold; L4/L5 Ä‘Æ°á»£c scroll/tab/drill. | M |
| SIMP-007 | Drill-down thay vÃ¬ dump: summary â†’ category â†’ txn. | R |
| SIMP-008 | CÃ¢n nháº¯c tÃ¡ch khi: >1 task chÃ­nh Â· mental model khÃ¡c Â· chuyá»ƒn context liÃªn tá»¥c Â· nhÃ³m thiá»ƒu sá»‘ chiáº¿m chá»— Â· supporting > primary Â· pháº£i scroll má»›i tháº¥y primary Â· nhiá»u báº£ng/chart khÃ´ng liÃªn quan Â· tabs che job khÃ´ng liÃªn quan. | M |
| SIMP-009 | Quan trá»ng-nhÆ°ng-khÃ´ng-Ä‘á»“ng-thá»i â†’ tÃ¡ch nav destination. **KHÃ”NG** gá»™p domain chá»‰ Ä‘á»ƒ giáº£m sá»‘ mÃ n. | R |
| SIMP-010 | ÄÆ¡n giáº£n â‰  trá»‘ng. **KHÃ”NG** bá» chá»©c nÄƒng báº¯t buá»™c vÃ¬ tháº©m má»¹. | M |
| COMPLEXITY-001 | PhÃ¢n loáº¡i C1 Ä‘Æ¡n giáº£n Â· C2 vá»«a Â· C3 phá»©c táº¡p (pháº£i biá»‡n minh) Â· C4 quÃ¡ phá»©c táº¡p â†’ **redesign IA, khÃ´ng polish**. | M |
| FINAL-SIMP-TEST | Gate: 1 cÃ¢u Â· 1 viá»‡c Â· primary rÃµ Â· next action rÃµ Â· khÃ´ng trá»™n dashboard+report+table+workflow Â· cÃ³ cáº£m giÃ¡c "cÃ´ng cá»¥ táº­p trung" khÃ´ng pháº£i PPT. CÃ¢u cuá»‘i "bá»›t 20â€“30% cÃ³ tá»‘t hÆ¡n khÃ´ng?" â†’ YES = **NOT READY**. | M |

| ID | Rule | Cáº¥p |
|----|------|-----|
| REL-001 | Pháº£i phÃ¢n tÃ­ch rÃµ cÃ¡c cáº·p quan há»‡ trÆ°á»›c khi layout: FILTERâ†”RESULT Â· TABLEâ†”DETAIL/CHART/KPI Â· LISTâ†”DETAIL/FORM Â· MASTERâ†”DETAIL Â· SUMMARYâ†”DETAIL Â· KPIâ†”ANALYSIS Â· ACTIONâ†”RESULT. | M |
| REL-002 | Tráº£ lá»i trÆ°á»›c khi layout: PRIMARY lÃ  gÃ¬ Â· ai giáº£i thÃ­ch nÃ³ Â· ai lá»c nÃ³ Â· ai tÃ³m táº¯t nÃ³ Â· ai cho detail Â· ai cho hÃ nh Ä‘á»™ng. | M |
| REL-003 | GÃ¡n role cho má»—i khá»‘i: **PRIMARY / SUPPORTING / CONTEXTUAL / DETAIL / ACTION**. | M |
| REL-004 | ÄÃºng **má»™t** visual anchor (TABLE xor CHART xor FORM xor DETAIL xor SUMMARY). Táº¥t cáº£ ngang nhau = má»i thá»© quan trá»ng = khÃ´ng cÃ³ gÃ¬ quan trá»ng. | M |
| REL-005 | Filter Ä‘áº·t **trÆ°á»›c/trÃªn** result mÃ  nÃ³ Ä‘iá»u khiá»ƒn, chung vÃ¹ng / chung mÃ©p. Filter khÃ´ng má»“ cÃ´i. | M |
| REL-006 | LIST/TABLEâ†”DETAIL: selection pháº£i tháº¥y rÃµ Â· detail cáº­p nháº­t theo selection Â· detail rá»—ng = prompt nháº¹, **khÃ´ng** panel rá»—ng khá»•ng lá»“. | M |
| REL-007 | TABLEâ†”CHART: má»™t bÃªn PRIMARY, bÃªn kia há»— trá»£; cÃ¹ng há» Ä‘á»‘i tÆ°á»£ng; **khÃ´ng** chart domain A cáº¡nh table domain B cÃ¹ng fold náº¿u khÃ´ng cÃ³ mode switch. | R |
| REL-008 | KPI/summary náº±m trÃªn hoáº·c cáº¡nh báº±ng chá»©ng giáº£i thÃ­ch nÃ³. **KHÃ”NG** orphan KPI. | R |
| REL-009 | LISTâ†”FORM: form sá»­a **Ä‘Ãºng** entity Ä‘ang chá»n; táº¡o má»›i pháº£i cÃ³ mode "new" rÃµ rÃ ng. | R |
| REL-010 | HÃ nh Ä‘á»™ng chÃ­nh tÃ¡c Ä‘á»™ng lÃªn result/selection **Ä‘ang nhÃ¬n tháº¥y**, Ä‘áº·t á»Ÿ vÃ¹ng dá»± Ä‘oÃ¡n Ä‘Æ°á»£c. | M |
| REL-011 | SUMMARY tráº£ lá»i *what* Â· DETAIL tráº£ lá»i *which/why*. KhÃ´ng láº·p full summary + full detail cÃ¹ng trá»ng sá»‘. | R |
| REL-TEST | Gate 7 cÃ¢u: primary Ä‘Ã£ gá»i tÃªn? Quan há»‡ tá»«ng hÃ ng xÃ³m Ä‘Ã£ gá»i tÃªn? Má»™t anchor? selectionâ†’detail rÃµ? filter gáº¯n result? chart/table/KPI cÃ¹ng Ä‘á»‘i tÆ°á»£ng? action gáº¯n result? | M |

| ID | Rule | Cáº¥p |
|----|------|-----|
| SPACE-001 | Má»—i vÃ¹ng lá»›n pháº£i biá»‡n minh: trÃªn/dÆ°á»›i Â· trÃ¡i/pháº£i Â· rá»™ng Â· cao Â· tá»©c thÃ¬ hay lÅ©y tiáº¿n. **KHÃ”NG** Ä‘áº·t "chá»— cÃ²n trá»‘ng". KhÃ´ng cÃ³ cÃ¢u tráº£ lá»i â†’ bá» / chuyá»ƒn / thu nhá». | M |
| SPACE-002 | Chuá»—i: `TASK FLOW â†’ RELATIONSHIP â†’ INFO PRIORITY â†’ VISUAL HIERARCHY â†’ SPATIAL HIERARCHY â†’ POSITION â†’ SIZE â†’ STYLE`. **KHÃ”NG** chá»n flex/grid/position trÆ°á»›c. | M |
| SPACE-003 | Scan order máº·c Ä‘á»‹nh: CONTEXT â†’ FILTER â†’ PRIMARY RESULT â†’ ANALYSIS â†’ ACTION â†’ DETAIL. Theo task flow tháº­t khi khÃ¡c. | R |
| SPACE-004 | Task chÃ­nh giá»¯ trá»ng sá»‘ khÃ´ng gian máº¡nh nháº¥t. **KHÃ”NG** dÃ nh vÃ¹ng lá»›n cho phá»¥ / trang trÃ­ / rá»—ng / trÃ¹ng láº·p. | M |
| SPACE-005 | Size = tÃ­n hiá»‡u Æ°u tiÃªn. Cáº¥m panel/dashboard rá»—ng khá»•ng lá»“ chá»‰ Ä‘á»ƒ láº¥p trang. | M |
| SPACE-006 | Whitespace chá»‰ há»£p lá»‡ khi tÃ¡ch/nhÃ³m/hierarchy/Ä‘á»c/táº­p trung/hit-target. VÃ¹ng trá»‘ng lá»›n â†’ Ä‘iá»u tra, **khÃ´ng** tá»± Ä‘á»™ng nhá»“i component. | R |
| SPACE-007 | **Cáº¥m leftover stretch.** KhÃ´ng Ä‘áº·t A,B,C rá»“i kÃ©o C giÃ£n pháº§n cÃ²n láº¡i. Äá»‹nh nghÄ©a vÃ¹ng trÆ°á»›c khi build. | M |
| SPACE-008 | **Cáº¥m** `width:100%` máº·c Ä‘á»‹nh khÃ´ng lÃ½ do. Cáº¥m form 4 field ngáº¯n full-viewport. Cáº¥m báº£ng 3â€“5 cá»™t ngáº¯n giÃ£n 1700px Ã´ rá»—ng. | M |
| SPACE-009 | Form: thá»© tá»± field theo workflow/nghÄ©a, **khÃ´ng** theo DB/API/DTO/Java (xem SPACE-010). Má»™t chiáº¿n lÆ°á»£c cÄƒn label duy nháº¥t. | M |
| SPACE-010 | **Cáº¥m** dÃ¹ng thá»© tá»± field DB lÃ m luáº­t layout. | M |
| SPACE-011 | Báº£ng: trÆ°á»›c khi dá»±ng pháº£i tráº£ lá»i quyáº¿t Ä‘á»‹nh nÃ o há»— trá»£ Â· thá»© tá»± scan Â· cá»™t chÃ­nh Â· dÃ²ng nÃ o hÃ nh Ä‘á»™ng Ä‘Æ°á»£c. Chiá»u cao theo ná»™i dung, **khÃ´ng** fix 500px cho 4 dÃ²ng. | M |
| SPACE-012 | Dashboard: primary decision â†’ primary signal â†’ supporting â†’ analysis â†’ detail. Cáº¥m KPI wall / card-to-fill / chart-to-fill. | M |
| SPACE-013 | CONTEXT ZONE (ká»³ Â· tiá»n tá»‡ Â· Ä‘Æ¡n vá»‹ Â· tá»• chá»©c Â· entity) gom láº¡i trÆ°á»›c result. **KHÃ”NG** ráº£i scope control. Hierarchy: SCREEN CONTEXT â†’ SCOPE â†’ CONTENT. | M |
| SPACE-014 | Filter **trÆ°á»›c** result. Filter chÃ­nh â‰ˆ3â€“5, filter nÃ¢ng cao lÅ©y tiáº¿n. Má»™t hÃ nh Ä‘á»™ng chÃ­nh rÃµ. **Cáº¥m** 10â€“15 nÃºt ngang hÃ ng. PhÃ¢n nhÃ³m primary/secondary/destructive/overflow. | M |
| SPACE-015 | Nhá»‹p dá»c cÃ³ chá»§ Ä‘Ã­ch; cÃ¡c khá»‘i lá»›n dÃ¹ng chung má»™t lÆ°á»›i/mÃ©p. **Cáº¥m** gap 4/30/8/50/6px khÃ´ng hierarchy. | R |
| SPACE-TEST | Gate 8 cÃ¢u (justify háº¿t vá»‹ trÃ­? primary giá»¯ khÃ´ng gian? cÃ²n leftover stretch? detail/panel rá»—ng to? width form/báº£ng cÃ³ chá»§ Ä‘Ã­ch? context zone gom? filter trÆ°á»›c result? hÃ nh Ä‘á»™ng chÃ­nh khÃ´ng bá»‹ chrome cáº¡nh tranh?). | M |

| ID | Rule | Cáº¥p |
|----|------|-----|
| HIER-001 | Trá»ng sá»‘: L1/T1 > L2/T2 > L3/T3 > L4/T4 > L5/T5. | M |
| HIER-002 | **Cáº¥m** cho L4/T4 cÃ¹ng trá»ng sá»‘ vá»›i L1/T1 (card/chart báº±ng nhau). | M |
| HIER-003 | Test máº¯t nhe / zero-decoration: chá»‰ tháº¥y "card card card" â†’ há»ng hierarchy. | R |
| HIER-004 | (= SIMP-004, Ä‘Ã£ merge â€” khÃ´ng cÃ²n ID riÃªng.) | â€” |
| HIER-005 | Overview = *what* Â· Analysis = *why* Â· Detail = *which records* Â· Action = *what to do*. | R |
| GRID-001 | Grid theo hierarchy â†’ nhÃ³m â†’ quan há»‡, **khÃ´ng** "12 cá»™t rá»“i Ä‘iá»n". | M |
| GRID-002 | Tá»‰ lá»‡ `12` Â· `8/4` Â· `7/5` Â· `6/6` Â· `4/4/4` chá»‰ khi nÃ³ **mÃ£ hoÃ¡ quan há»‡ thÃ´ng tin**. | R |
| GRID-003 | **Cáº¥m** cá»™t báº±ng rá»™ng cho ná»™i dung khÃ¡c má»©c quan trá»ng. | M |
| GRID-004 | Æ¯u tiÃªn `app-*-layout` / layout Ä‘Ã£ Ä‘Äƒng kÃ½ hÆ¡n tá»± dá»±ng CSS grid trong `view/`. | R |
| GRID-005 | **Cáº¥m** kÃ©o giÃ£n khá»‘i chá»‰ Ä‘á»ƒ Äƒn háº¿t flex/grid cÃ²n láº¡i. | M |
| GRID-006 | mÃ©p chung cho title Â· filter Â· primary Â· secondary. | R |
| DENS-001 | Má»—i mÃ n Ä‘Ãºng **má»™t** density class. | M |
| DENS-002 | **Cáº¥m** spacing D1 lÃªn blotter D4, hoáº·c D4 lÃªn Pulse. | M |
| DENS-003 | D3/D4 â†’ chrome budget `14` + token `11`. | R |
| DENS-004 | GiÃ¡ trá»‹ thÃ´ng tin / chi phÃ­ nháº­n thá»©c â€” nhiá»u metric â‰  tá»‘t hÆ¡n. | R |
| DENS-005 | **Cáº¥m** coi "D2 Analytical" lÃ  giáº¥y phÃ©p KPIÃ—6 + chartÃ—5. Má»—i khá»‘i váº«n pháº£i qua SIMP-003. | M |
| FIN-001 | Sá»‘ / % / lÃ£i suáº¥t dÃ¹ng `fmt*` + grid formatter. **Cáº¥m** `toFixed` thÃ´ trong template. | M |
| FIN-002 | Ká»³ + tiá»n tá»‡/Ä‘Æ¡n vá»‹ hiá»ƒn thá»‹ á»Ÿ L0 khi cÃ³ sá»‘. | M |
| FIN-003 | Biáº¿n Ä‘á»™ng pháº£i cÃ³: thá»±c táº¿ Â· tham chiáº¿u Â· chÃªnh lá»‡ch Â· hÆ°á»›ng Â· ká»³. KhÃ´ng Ä‘á»ƒ tráº§n trá»¥i `+10M`. | M |
| FIN-004 | Sá»‘ tá»‘i Æ°u cho scan dá»c â€” cÄƒn tháº³ng theo nhÃ³m ngá»¯ nghÄ©a. | R |
| FIN-005 | MÃ u chá»‰ mang nghÄ©a (pos/neg/warn/critical/selected), **khÃ´ng** 12 mÃ u trang trÃ­. | R |
| CHART-001 | TrÆ°á»›c má»—i chart: **QUESTION Â· INSIGHT Â· ACTION**. KhÃ´ng tráº£ lá»i Ä‘Æ°á»£c â†’ khÃ´ng táº¡o. | M |
| CHART-002 | Má»™t chart chÃ­nh = má»™t cÃ¢u há»i má»—i fold. | M |
| CHART-003 | Chá»n theo má»¥c Ä‘Ã­ch: trendâ†’line Â· compareâ†’bar Â· rankâ†’sorted bar Â· compositionâ†’cáº©n tháº­n Â· detailâ†’table. | R |
| CHART-SCALE-001 | **Cáº¥m** pie/donut/gauge cho composition N lá»›n. DÃ¹ng Top-N + "KhÃ¡c", báº£ng xáº¿p háº¡ng, hoáº·c chuyá»ƒn mode. | M |
| CHART-004 | **Cáº¥m** chart trang trÃ­. | M |
| TABLE-FIRST-001 | Job = tÃ¬m/so sÃ¡nh/kiá»ƒm chá»©ng/audit/export/correct dÃ²ng â†’ **báº£ng lÃ  L1**. | M |
| A11Y-001 | **Cáº¥m** chá»‰ dá»±a vÃ o mÃ u Ä‘á»ƒ nÃªu pos/neg/status. | M |
| A11Y-002 | Metric cÃ³ nhÃ£n; caption chart nÃªu cÃ¢u há»i Ä‘Æ°á»£c tráº£ lá»i. | R |
| A11Y-003 | Keyboard/focus theo [`implementation/interaction.md`](./implementation/interaction.md). | R |
| A11Y-004 | Báº¯t buá»™c cÃ³ empty / loading / error cho vÃ¹ng chÃ­nh. | M |

> Nguá»“n: `constitution/00,01,02,03,04,05,06,07,11,12,13` (Ä‘Ã£ merge â€” xem ).

---

## 3. SCREEN ARCHITECTURE (nhÃ³m B â†’ `screen/`)

| ID | Rule | Cáº¥p |
|----|------|-----|
| SCR-001 | Má»—i path cÃ³ **má»™t** primary screen type (S1â€“S12). Xem [`screen/architecture.md`](./screen/architecture.md). | M |
| SCR-002 | Vai trÃ² bá» máº·t: `main` Â· `set-modal` Â· `tab-of` Â· `chrome`. SET = set-modal tá»« Main, **khÃ´ng** pháº£i menu-first. | M |
| SCR-003 | Context prefix chuáº©n: HOM PFL SEC ORD TAX ACC ANL SET APA CAS CFN DAT FRM GOV SYS TSX UID. | M |
| SCR-004 | Cáº¥u trÃºc thÆ° má»¥c mÃ n: `.claude/reference/screens/{CTX}/{NNN}/{a,b,c}/` Â· `a` = mÃ n chÃ­nh, `b,c` = tab/modal con. | M |
| SCR-005 | Má»—i mÃ n thiáº¿t káº¿ pháº£i cÃ³: `SPEC.md` Â· `{ctx-nnn}.html` (wireframe) Â· `domain/design.md` Â· `entity/design.md` Â· `i18n/vi.json` + `en.json`. | M |
| SCR-006 | I18N key **khÃ´ng** cÃ³ háº­u tá»‘ section: `HOM-001` Â· `HOM-001_1` Â· `HOM-001_2_1`. | M |
| SCR-007 | Loáº¡i mÃ n má»›i â†’ viáº¿t `SPEC.md` (má»¥c Ä‘Ã­ch, user story, Ä‘iá»u kiá»‡n vÃ o, deep-link, acceptance) **trÆ°á»›c** khi dá»±ng wireframe. | M |
| IX-001 | HÃ nh Ä‘á»™ng chÃ­nh trong `#actions` / function bar / dialog footer. **Cáº¥m** nÃºt má»“ cÃ´i giá»¯a grid. | M |
| IX-002 | Confirm / explain / error qua **dialog SoT**. **Cáº¥m** `alert()` / `confirm()`. | M |
| IX-003 | Drill: decision â†’ summary â†’ why â†’ evidence â†’ raw. | R |
| IX-004 | Modal = confirm/sá»­a/chá»n **ngáº¯n**. **KHÃ”NG** phÃ¢n tÃ­ch lá»›n / báº£ng lá»›n / mÃ´ phá»ng nhiá»u bÆ°á»›c trong modal. | M |
| IX-005 | Loading qua `useAjax().loading`. **Cáº¥m** overlay full-screen tá»± cháº¿. | R |
| IX-006 | **Cáº¥m** 10â€“15 nÃºt ngang trá»ng sá»‘ má»™t hÃ ng. | M |
| BTN-HEIGHT-001 | `nts-button` (primary/default/danger) trong `#actions`, criteria, form actions, dialog footer: `height: var(--uk-app-action-height, 30px)`. HÃ ng: `display:flex; align-items:center; gap: <token gap>`. Sá»­a **á»Ÿ SoT**, cáº¥m per-view 32/36/40. Exception: `.small/.large/.link/.schedule/fit-to-editor`, ADR-only. | M |
| NAV-001 | Nav theo mental model ngÆ°á»i dÃ¹ng, **khÃ´ng** theo schema DB. | M |
| NAV-002 | Tab chá»‰ khi: cÃ¹ng Ä‘á»‘i tÆ°á»£ng khÃ¡i niá»‡m Â· chuyá»ƒn thÆ°á»ng xuyÃªn Â· cÃ¡c view loáº¡i trá»« nhau. | R |
| NAV-003 | â‰¥8 tab â†’ review IA (gom nhÃ³m, tÃ¡ch mÃ n, workflow, disclosure). | M |
| NAV-SCALE-001 | **Cáº¥m** 1 tab/chip cho má»—i entity khi N cÃ³ thá»ƒ tÄƒng (ngÃ¢n hÃ ng, khÃ¡ch hÃ ng, sáº£n pháº©m). DÃ¹ng list cÃ³ tÃ¬m / master-detail / combo. | M |
| NAV-004 | PhÃ¢n biá»‡t NAV Â· TAB Â· RADIO Â· segmented Â· FILTER Â· ACTION â€” khÃ´ng pháº£i táº¥t cáº£ Ä‘á»u lÃ  "pill xanh". | M |

---

## 4. IMPLEMENTATION UI (nhÃ³m D â†’ `implementation/`)

| ID | Rule | Cáº¥p |
|----|------|-----|
| IMP-01 | KhÃ´ng tá»± cháº¿ chrome trang. DÃ¹ng `screen-layout` / `app-*-layout` / `ScreenModal` / `ntsModal()`. | M |
| IMP-02 | **Cáº¥m** tá»± dá»±ng component Ä‘Ã£ cÃ³ trong catalog. Thiáº¿u tag â†’ **dá»«ng, há»i user**. | M |
| IMP-03 | Báº£ng nghiá»‡p vá»¥ = `nts-t-grid` + `createTGridOptions`. **Cáº¥m** `<table>` + `v-for` (trá»« ADR-FE-07). | M |
| IMP-04 | Sá»‘ hiá»ƒn thá»‹ = `fmtNum/fmtMoney/fmtPct/fmtRatio`. **Cáº¥m** sá»‘ thÃ´. | M |
| IMP-05 | Vue: **cáº¥m** orphan `v-else`, help/span chen giá»¯a `v-if`/`v-else` (gÃ¢y 500). | M |
| IMP-06 | Sá»­a SoT SCSS/Vue control â†’ `npm run vite:common` trong `uk.vue/.../webapp`. | M |
| IMP-07 | Composite = 1 Tab stop Â· `:focus-visible` (khÃ´ng `:focus`) Â· Enter/Space cho button Â· **cáº¥m** `tabindex>0` trong view. | M |
| IMP-08 | **Cáº¥m** `@keydown` tá»± cháº¿ trong `view/`. Gap â†’ component hoáº·c ADR. | M |
| IMP-09 | KhÃ´ng Ä‘Ã¨ `.nts-input` / `.proceed` / help / tab / combo trong CSS mÃ n (width cell OK). Vue shim chá»‰ lÃ  glue. | M |
| IMP-10 | Sá»­a `uk.vue` CSS â†’ rebuild `common.bundle` + hard refresh. | M |
| IMP-11 | Chá»n archetype layout trÆ°á»›c khi chá»n tag; ghi `/** R-fin-L-0x â€¦ */` Ä‘áº§u `index.vue`. | M |
| IMP-12 | KhÃ´ng port chrome ngoÃ i (Launchpad, FAB, toolbar-2, logo, Kinjiro header) khi chÆ°a cÃ³ ADR. | M |
| IMP-13 | Cáº¥m trá»™n 2 archetype trong 1 mÃ n náº¿u khÃ´ng cÃ³ BA. | M |
| IMP-14 | Cáº¥m táº¡o `.py`/`.cjs`/`.mjs` one-off trong `view/**`, `uk.fn/**`, root. Script má»›i â†’ `uk.vue/.../build/cli/`. | M |
| IMP-15 | Master list selection dÃ¹ng `selectionMode:'row'` + `selectedRowId` + `@row-click`. **Cáº¥m** `nts-grid-list` cho business grid. | M |

---

## 5. VIEWPORT / RESPONSIVE (nhÃ³m G â†’ `responsive/`)

| ID | Rule | Cáº¥p |
|----|------|-----|
| RESP-001 | Collapse pháº£i giá»¯ hierarchy vÃ  luá»“ng quyáº¿t Ä‘á»‹nh â€” **khÃ´ng** xáº¿p dá»c mÃ¹. | M |
| RESP-002 | Khi collapse, pháº£i nÃªu: cÃ¡i gÃ¬ giá»¯ primary Â· cÃ¡i gÃ¬ xuá»‘ng dÆ°á»›i Â· cÃ¡i gÃ¬ scroll Â· cÃ¡i gÃ¬ áº©n. | R |
| RESP-003 | `uk.fn` **desktop-first**. ChÆ°a cÃ³ mobile rule â€” khÃ´ng bá»‹a touch target phÃ¡ desk density. | M |
| RESP-004 | Sá»­a/nÃ¢ng cáº¥p 1 mÃ n theo UK viewport review: chá»‰ sá»­a gap **P0 â†’ P1** trong báº£ng gap cá»§a review. KhÃ´ng lan mÃ n khÃ¡c. | M |
| RESP-005 | Giá»¯ BA/mock sá»‘ liá»‡u khi nÃ¢ng viewport. **Cáº¥m** port branding Kinjiro (logo, header xanh toÃ n cá»¥c). | M |
| RESP-006 | Cáº¥m batch >3 mÃ n trong má»™t turn trá»« khi user chá»‰ Ä‘á»‹nh wave. | M |
| RESP-007 | Äá»•i tag mÃ  bá» anatomy UK (filter çµžã‚Šè¾¼ã¿, `(å¿…é ˆ)`, `#actions`, nested grid) = FAIL. | M |
| RESP-008 | Cá»¡ báº£ng `minRows: 10, maxRows: 15` â€” cao theo row, khÃ´ng ná»Ÿ theo cha. | R |

---

## 6. QA (nhÃ³m E â†’ `qa/`)

| ID | Rule | Cáº¥p |
|----|------|-----|
| QA-01 | `/fn-audit` máº·c Ä‘á»‹nh **read-only**. Chá»‰ sá»­a khi user nÃ³i rÃµ "fix". | M |
| QA-02 | TrÆ°á»›c khi bÃ¡o DONE pháº£i: visual audit + **second pass tÃ¬m â‰¥3 lá»—i layout** + lint sáº¡ch (hoáº·c exception Ä‘Ã£ ghi). | M |
| QA-03 | Lint fail nÃ o P0 â†’ khÃ´ng DONE. | M |
| QA-04 | Má»i fix pháº£i á»Ÿ **root cause** (token/SoT/grammar), khÃ´ng pháº£i magic number táº¡i Ä‘iá»ƒm hiá»ƒn thá»‹. | M |
| QA-05 | **Cáº¥m** "visual patch component" â€” component sinh ra chá»‰ Ä‘á»ƒ vÃ¡ 1 lá»—i pixel cá»¥ thá»ƒ. | M |
| QA-06 | Superficial compliance = FAILURE: chá»‰ Ä‘á»•i mÃ u Â· CSS khÃ´ng Ä‘á»•i hierarchy Â· resize khÃ´ng Ä‘á»•i quan há»‡ Â· card Ä‘áº¹p Â· thÃªm khoáº£ng tráº¯ng Â· sample UK rá»“i káº¿t luáº­n Â· bÃ¡o cÃ¡o dÃ i khÃ´ng evidence Â· giá»¯ layout vÃ¬ "cháº¡y Ä‘Æ°á»£c". | M |
| QA-07 | Pháº£i kÃ¨m evidence: UK Pattern ID â†’ Rule â†’ Screen â†’ Component â†’ Decision. KhÃ´ng cÃ³ pattern ID = khÃ´ng Ä‘Æ°á»£c claim "Ä‘Ã£ Ã¡p UK". | M |
| QA-08 | Claim "Ä‘Ã£ phÃ¢n tÃ­ch UK" chá»‰ há»£p lá»‡ khi `docs/ui-grammar/UK-VIEW-COVERAGE.md` cÃ³ `NOT_ANALYZED = 0`. | M |

---

## 7. CONFLICT REGISTER

| ID | Conflict | BÃªn A | BÃªn B | Tráº¡ng thÃ¡i | Quyáº¿t Ä‘á»‹nh + báº±ng chá»©ng |
|----|----------|-------|-------|-----------|--------------------------|
| C-01 | Page width | `LAW.md`: analysis desk `max-width: 1400`; fill-width 2400 **chá»‰** mÃ n grid-list rá»™ng | `fn-screen-shell R-fill-01` + `SPACE-008`: `:max-width="2400"` cho grid-primary, cáº¥m <1800 | **RESOLVED** | **LAW tháº¯ng.** Má»›i hÆ¡n (2026-08-31 consolidation) + pháº¡m vi háº¹p + rÃµ rÃ ng hÆ¡n. `SPACE-008` sá»­a thÃ nh: *"page fill-width chá»‰ mÃ n grid-list/fleet; **má»i width trong page váº«n pháº£i cÃ³ chá»§ Ä‘Ã­ch**"*. Nguá»“n cÅ© á»Ÿ `fn-screen-shell` bá»‹ bá». |
| C-02 | Criteria row gap | `LAW.md` Â§Gap: `--uk-app-gap: 15px` giá»¯a sibling B2/criteria; `gap: 4px` **chá»‰** trong `.uk-app-field` | `SPACE-015 CRITERIA-GAP-001` + `08-interaction`: `--uk-app-action-gap, 12px`, `align-items: flex-end` | **RESOLVED (má»™t pháº§n)** | **GiÃ¡ trá»‹: LAW tháº¯ng â†’ 15px** (LAW Â§3 ghi rÃµ supersede "criteria-gap 12px"). **Baseline: `flex-end` giá»¯** (khÃ´ng mÃ¢u thuáº«n vá»›i LAW vÃ¬ LAW chá»‰ nÃ³i gap value). Náº¿u 12px tÃ¡i xuáº¥t hiá»‡n trong code â†’ reopen. |
| C-03 | Button height | `BTN-HEIGHT-001`: `--uk-app-action-height, 30px` (Vue Lane C) | `06_design-cell-gap`: `--btn-h = 25` (SPA Lane E) | **RESOLVED â€” khÃ´ng pháº£i conflict** | KhÃ¡c lane, khÃ¡c token system. Vue dÃ¹ng `--uk-app-action-height`; SPA dÃ¹ng `--fd-*`. **KhÃ´ng** so sÃ¡nh chÃ©o. |
| C-04 | Authority cá»§a governance pack | `FINAL-UI-CONSTITUTION.md` + `principles/SKILL.md` tá»± nháº­n "SOLE AUTHORITY" | `LAW.md` Â§PRECEDENCE: LAW lÃ  SSOT duy nháº¥t, governance = reference | **RESOLVED** | LAW tháº¯ng (Ä‘Ã£ thá»‘ng nháº¥t 2026-08-31,  Round 4). `uk-design` thay tháº¿ vai trÃ² "living UI SoT" mÃ  governance pack tá»«ng tá»± nháº­n. |
| C-05 | Responsive posture | `09-responsive RESP-003`: desktop-first, chÆ°a cÃ³ mobile | UK viewport review yÃªu cáº§u anatomy desktop sÃ¡t áº£nh UK | **RESOLVED â€” khÃ´ng pháº£i conflict** | Cáº£ hai cÃ¹ng hÆ°á»›ng: desktop-first. UK viewport = **Ä‘á»™ chÃ­nh mÃ n** (anatomy), khÃ´ng pháº£i breakpoint policy. |
| C-06 | Scope `rules/**` | Task consolidation muá»‘n gá»™p háº¿t `rules/` vÃ o `uk-design` | `rules/**` lÃ  corpus FIRDE/SPA Lane B/E (product research, gate, domain catalog) â€” **khÃ´ng pháº£i UI design** | **RESOLVED â€” khÃ´ng migrate** | KhÃ´ng gá»™p vÃ o `uk-design` (vi pháº¡m "no blind copy" + lÃ m máº¥t ranh giá»›i trÃ¡ch nhiá»‡m). Round 5 relocate ra `skills/`; Round 6 (2026-09-25) **archive** háº³n â†’  (xem `C-13`). Lá»‹ch sá»­:  Â§5. |
| C-07 | Scope `fn-formula` | Task Â§12 yÃªu cáº§u giá»¯ logic `fn-formula` | Ná»™i dung lÃ  Python `FormulaCatalog`/`native`/`eval` â€” **khÃ´ng cÃ³ UI** | **RESOLVED** | Chuyá»ƒn `.claude/skills/fn-formula/` â†’ `.claude/fn-formula.md` (cÃ¹ng convention `fn-router.md`/`fn-*-ddd.md`). Zero UI content máº¥t. |
| C-08 | ÄÆ°á»ng dáº«n SoT ngoÃ i skill Ä‘Ã£ bá»‹ di dá»i | TÃ i liá»‡u nÃ y (vÃ  skill cÅ©) trá» `.claude/docs/`, `.claude/fn-screen/`, `.claude/framework/`, `.claude/fn-run/` | Repo Ä‘Ã£ move chÃºng sang `.claude/archive/â€¦`; `.claude/projects/` **Ä‘Ã£ bá»‹ xoÃ¡** | **RESOLVED** (2026-09-25, cleanup Round 6) | Path drift Ä‘Ã£ xá»­ lÃ½ báº±ng cÃ¡ch **bá» reference**, khÃ´ng pháº£i báº±ng cÃ¡ch restore. `.claude/projects/financial-app/**` (registry Â· overview Â· scan-report Â· uk-viewport-review Â· workflow Â· risk-matrix Â· test-matrix) Ä‘Ã£ xoÃ¡ vÄ©nh viá»…n â€” **khÃ´ng táº¡o láº¡i**. Workflow `discovery.md` / `review.md` Ä‘Ã£ bá» pháº§n phá»¥ thuá»™c chÃºng. Nháº­t kÃ½ consolidation â†’ . Báº£n ghi audit â†’ audit map. |
| C-09 | Token mÃ u / CSS variable | `.claude/reference/screens/REGISTRY.md` Â§CSS VARIABLES khai bÃ¡o hex `--primary: #2563eb` â€¦ lÃ  "SSOT" | `LAW.md` Â§MUST: *"`nts-*` SoT = KO sass; Vue shims = glue only"* | **RESOLVED** (2026-09-25) | **LAW tháº¯ng.** Báº£n hex Ä‘Ã£ bá»‹ gá»¡ khá»i `screens/REGISTRY.md`. `.claude/reference/screens/**` lÃ  **REFERENCE**, khÃ´ng pháº£i nguá»“n token. Token tháº­t = KO sass `nts.uk.com.js.web/.../lib/nittsu/ui/style/sass/`. |
| C-10 | Stack test | `qa/testing.md` trá» `gradle-test-guide.md` | `AGENTS.md` Â§Runtime SoT: *"Forbidden: `backend/`, `uk.be/`, Gradle/JDK toolchain"* | **RESOLVED** (2026-09-25) | **`AGENTS.md` tháº¯ng.** `qa/testing.md` chuyá»ƒn sang lá»‡nh tháº­t: `pytest uk.core` (BE) Â· `npm test` / `npm run build` (FE). KhÃ´ng tham chiáº¿u tÃ i liá»‡u Gradle/JVM. |
| C-11 | Screen taxonomy | `.claude/reference/screens/**` (17 context: HOM, PFL, SEC, ORD, ACC, TAX, ANL, SET, TSX, UID, â€¦) tá»± nháº­n "SSOT" | `uk.fn/fn.web/.../view/` (12 context tháº­t: apar, cbm, cf, cfo, data, demo, form, func, gov, home, sbiz, sys) | **RESOLVED** (2026-09-25) | **Code tháº¯ng.** Grep 1.541 file FE/BE vá»›i pattern `<CTX>-\d{3}`: PFL/SEC/ORD/ACC/TAX/SET/TSX/UID/ANL = **0 hit**; `cbm/sbiz/func/demo` cÃ³ code nhÆ°ng khÃ´ng cÃ³ spec. â†’ `.claude/reference/screens/**` = **REFERENCE** (wireframe + BA intent), **khÃ´ng pháº£i SoT**. Khi tÃ i liá»‡u vÃ  code khÃ¡c nhau â†’ `uk.fn/**/view/**` tháº¯ng. |
| C-12 | Hai entry file cáº¡nh tranh | `CLAUDE.md` root (113 dÃ²ng, trá»  lÃ m "SSOT quy trÃ¬nh", 3 dead link) | `AGENTS.md` root (72 dÃ²ng) | **RESOLVED** (2026-09-25) | **`AGENTS.md` lÃ  entry canonical duy nháº¥t.** `CLAUDE.md` Ä‘Ã£ archive (ná»™i dung cÃ²n Ä‘Ãºng merge vÃ o `AGENTS.md`; pháº§n stale bá»). Lá»‹ch sá»­ â†’ . |
| C-13 | `.claude/rules/**` cÃ²n náº±m ngoÃ i `archive/` | 50 file / 422 KB Â· **342 dead link / 34 file (100% file cÃ³ dead link)** Â· trá» `spa.html`, `build-spa.ps1`, `00-nguyen-tac-chung.md` (Ä‘Ã£ á»Ÿ ``) | `AGENTS.md` + `fn-router.md` khÃ´ng nÃªu `rules/`; **0 FIRDE reference trong code** (`uk.fn`/`uk.vue`/`uk.core`), **0 command `/firde`**, **0 skill FIRDE** trong `.claude/skills/` | **RESOLVED** (2026-09-25) | **FIRDE / Lane B = KHÃ”NG ACTIVE** â†’ `rules/**` â†’ `` + ``. Reference Ä‘Ã£ gá»¡ khá»i `SKILL.md` Â· `commands.md` Â· `fn-router.md`. KhÃ´ng restore. |
| C-14 |  bá»‹ skill sá»‘ng trá» nhÆ° quy trÃ¬nh báº¯t buá»™c | `uk-design/{discovery,review,testing}.md` trá» , `â€¦/quality/`, `â€¦/stack/` | 28/40 file trong Ä‘Ã³ chá»©a `gradle\|java\|JVM\|mvn`; `AGENTS.md` Â§Runtime SoT cáº¥m *"Gradle/JDK toolchain"* | **RESOLVED má»™t pháº§n** (2026-09-25) | `testing.md` Ä‘Ã£ bá» pointer Gradle (â†’ lá»‡nh `pytest` / `npm test` tháº­t). `discovery.md` + `review.md` giá»¯ pointer **cÃ³ chá»§ Ã½** vÃ¬ chÃºng lÃ  reference-only, khÃ´ng pháº£i authority â€” xem audit map Â§Intentionally Retained.  **khÃ´ng bao giá» override** LAW/uk-design. |

---

## 8. QUY TRÃŒNH Sá»¬A RULE

```text
1. Viáº¿t rule má»›i vÃ o file section (design/ screen/ responsive/ implementation/ qa/)
2. Náº¿u lÃ  cáº¥p M hoáº·c thay tháº¿ rule cÅ© â†’ thÃªm dÃ²ng vÃ o báº£ng tÆ°Æ¡ng á»©ng trong file nÃ y
3. Qua Abstraction Test (AUTH-04) â€” náº¿u fail thÃ¬ bá», khÃ´ng thÃªm
4. CÃ³ thay Ä‘á»•i pháº¡m vi/giÃ¡ trá»‹ cÅ© â†’ thÃªm Conflict Register Â§7 vá»›i báº±ng chá»©ng
5. KhÃ´ng táº¡o rules-v2 / rules-final / rules-new
```
