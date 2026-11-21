# RUNTIME CONTEXT AUDIT — Phase C-1

> **Chỉ đo. Chưa xoá, chưa move gì trong Phase C.**
> Ngày đo: 2026-09-25 · Sau Phase B.
> Nguồn: `.claude/DESIGN_CLEANUP_MAP.md` (`# PHASE B — RESULT`).
> Phương pháp: **path / size / reference-grep / dependency graph**. Không đọc nội dung
> `screens/**` hay `archive/**` (2.499 file) — chỉ đọc 5 file trên runtime chain + 6 file audit.

---

## 0. Kết luận một dòng

> **84,5% context mà Claude có thể bị kéo vào sau `AGENTS.md` là ARCHIVE — chỉ vì 11 link
> trong 5 file active.** Đó là toàn bộ vấn đề của Phase C. Không cần dọn folder nào thêm.

---

## 1. Đo 5 chỉ số (§4)

| # | Chỉ số | Giá trị |
|---|---|---|
| 1 | **Total files** trong `.claude/` | **2.500** (gồm file audit này) |
| 2 | **Total size** | **25.178.536 B = 24.588 KB** |
| 3 | **Runtime files** (transitive closure, đã trừ archive) | **51** |
| 4 | **Runtime size** | **314.112 B = 307 KB** |
| 5 | **Runtime → reference fan-out** (archive bị kéo vào) | **213 file / 1.712.833 B = 1.673 KB** |

**Tổng context lý thuyết phải nạp = 264 file / 1.980 KB** (runtime 307 KB + archive 1.673 KB).
*(Baseline Phase B trước khi tạo file audit này: 2.499 file / 24.562 KB.)*

---

## 2. Câu hỏi trực tiếp của §4

> *Một task bình thường bắt đầu từ `AGENTS.md` thì Claude phải đi qua bao nhiêu file
> trước khi tới implementation?*

| Kịch bản | File | Size |
|---|---|---|
| **Tối thiểu** — đọc chain, dừng ở RULES, mở **1** section file | **6** | **~55 KB** |
| **Trung bình** — chain + 3 section file (workflow/implementation/qa) | **8** | **~68 KB** |
| **Xấu nhất** — làm theo **mọi** link trong `SKILL.md` | **242** | **~1.98 MB** |

Đường đi tối thiểu:

```text
AGENTS.md 5,357 B
  └─ fn-router.md 3,097 B
       └─ LAW.md 3,350 B
            └─ uk-design/SKILL.md 8,970 B
                 └─ uk-design/RULES.md 31,359 B
                      └─ <1 section file>   ← DỪNG Ở ĐÂY
                         └─ CODE
```

**5 node chain = 52.133 B (51 KB).** Đây là chi phí nền không tránh được và là hợp lý.
Vấn đề là **237 file còn lại (1.93 MB) không bắt buộc** nhưng vẫn reachable.

---

## 3. Phân loại A–E (§3)

Phân loại bằng **path + inbound reference + hash**, không đọc nội dung.

| Nhóm | Files | Size | Cách nhận biết |
|---|---:|---:|---|
| **A — RUNTIME** | **51** | **307 KB** | Transitive closure từ `AGENTS.md`, đã trừ archive |
| **B — ON-DEMAND REFERENCE** | 353 | 1.107 KB | `screens/**` (352) + `screens/REGISTRY.md` — không ai gọi tự động |
| **C — ARCHIVE** | **2.113** | **23.279 KB** | `.claude/archive/**` — nhưng 213 file **đang bị A kéo vào** |
| **D — ORPHAN** | **2.020** | **19.846 KB** | 0 inbound reference (đo bằng grep toàn repo) |
| **E — DUPLICATE** | **739** | **1.498 KB** | MD5 trùng, 369 nhóm |

> B và D chồng nhau: phần lớn `screens/**` vừa là reference vừa là orphan (link sibling đã chết).
> A và D không chồng: **0 file runtime nào bị orphan** — runtime chain sạch.

---

## 4. Bản đồ fan-out từng node (§13)

| Node | Size | Direct deps | → uk-design | → **archive** | → screens | → other |
|---|---:|---:|---:|---:|---:|---:|
| `AGENTS.md` | 5.357 B | 10 | 0 | **3** | 0 | 7 |
| `.claude/fn-router.md` | 3.097 B | 2 | 0 | **1** | 0 | 1 |
| `.claude/LAW.md` | 3.350 B | 4 | 0 | **1** | 0 | 3 |
| `uk-design/SKILL.md` | 8.970 B | **36** | **24** | **6** | 0 | 6 |
| `uk-design/RULES.md` | 31.359 B | 11 | 4 | **5** | 0 | 2 |

### 4.1. 11 link archive trên runtime chain — thủ phạm

| File active | Trỏ tới | Kéo theo |
|---|---|---|
| `AGENTS.md` | `archive/history/CLAUDE.md` | 1 file · 9.279 B |
| `AGENTS.md` | `archive/docs/ui-governance/FINAL-UI-CONSTITUTION.md` | **cả 16 file · 73.601 B** |
| `AGENTS.md` | `archive/fn-sceen/vue-ui-components/README.md` | **cả 23 file · 325.023 B** |
| `fn-router.md` | `archive/history/CONSOLIDATION.md` | 1 · 10.865 B |
| `LAW.md` | `archive/history/CONSOLIDATION.md` | (cùng trên) |
| `SKILL.md` | `archive/docs/ui-governance/` | 16 · 73.601 B |
| `SKILL.md` | `archive/fn-sceen/vue-ui-components/` | **23 · 325.023 B** |
| `SKILL.md` | `archive/fn-screen/rules/` | **34 · 239.439 B** |
| `SKILL.md` | `archive/product-ba/09-product-ba/` | **5 · 72.390 B** |
| `SKILL.md` | `archive/history/MAP.md` | 1 · 15.946 B |
| `RULES.md` | `archive/history/{MAP,CONSOLIDATION,CLAUDE}.md` + `fn-screen/rules/` + `product-ba/` | (đã tính) |
| `RULES.md` | `archive/…` qua §7 conflict register (5 link) | (đã tính) |

**4 link trong `AGENTS.md` (3 archive) là file đầu tiên Claude đọc** → 1 file entry kéo
**322 KB** archive vào context trước khi làm bất cứ việc gì.

### 4.2. 4 dir-reference kéo nguyên subtree

| Reference dạng thư mục | Files | Size |
|---|---:|---:|
| `archive/fn-sceen/vue-ui-components/` | 23 | 325.023 B |
| `archive/fn-screen/rules/` | 34 | 239.439 B |
| `archive/docs/ui-governance/` | 16 | 73.601 B |
| `archive/product-ba/09-product-ba/` | 5 | 72.390 B |

Đây là loại reference nguy hiểm nhất: trỏ **thư mục** thay vì file → agent phải liệt kê
toàn bộ subtree để "tìm đúng file".

### 4.3. `SKILL.md` fan-out 24/26 section file

`SKILL.md` trỏ **24/26** section file của chính nó. Nghĩa là **không có tính chọn**:
đọc `SKILL.md` ≈ khai báo "đọc hết skill". Không có cây quyết định nào để agent
dừng lại. Đây là nguyên nhân khiến kịch bản "xấu nhất" = 242 file.

---

## 5. RUNTIME SURFACE thật sự cần (§5)

Sau khi cắt 11 link archive và chuyển `DESIGN_CLEANUP_MAP.md` ra archive:

| Thành phần | Files | Size | Bắt buộc? |
|---|---:|---:|---|
| `AGENTS.md` + `fn-router.md` + `LAW.md` | 3 | 11.804 B | ✅ entry chain |
| `fn-uk-constitution.md` · `fn-be-python-ddd.md` · `fn-formula.md` | 3 | 3.699 B | ✅ path-scoped |
| `uk-design/SKILL.md` + `RULES.md` | 2 | 40.329 B | ✅ skill core |
| `uk-design/{design,screen,responsive,workflow,implementation,qa}/` | 24 | 132.843 B | ⚠ on-demand (6 dir-node trong closure chỉ vì SKILL liệt kê) |
| `uk.vue/…/{vue-ui,screen-runtime}/CLAUDE.md` + 4 doc | 6 | 15.812 B | ✅ path-scoped hygiene |
| **Tổng** | **38** | **204.487 B = 200 KB** | |
| `DESIGN_CLEANUP_MAP.md` | 1 | 35.737 B | ❌ **audit record — KHÔNG phải runtime** |
| `screens/REGISTRY.md` | 1 | 6.805 B | ⚠ reference, không nên từ `AGENTS.md` |
| **Hiện tại (đo được)** | **51** | **314.112 B = 307 KB** | |
| **Mục tiêu sau C1–C4** | **38** | **~200 KB** | **−13 file, −107 KB (−35%)** |

> `DESIGN_CLEANUP_MAP.md` là **sản phẩm audit**, không phải input runtime — nhưng
> `RULES.md C-08` và `fn-router.md` đang trỏ tới nó, nên nó nằm trong closure.

---

## 6. ORPHAN (§12) — 2.020 file / 19.846 KB

Đo bằng: file trong `.claude/` **không có inbound reference** từ bất kỳ `.md/.json/.ts/.vue/.py`
nào trong repo (trừ `.kilo/worktrees`).

| Nhóm | Files | Size | Phân loại |
|---|---:|---:|---|
| `archive/fn-screen/**` | 1.417 | 8.974.173 B | **D+E** — 0 inbound; chứa 369 nhóm duplicate (SPA `_src/**` vs `src/FIN*`) |
| `archive/research/**` | 21 orphan *(trong tổng 106 file / 8.495 KB)* | 6.924.873 B orphan | **C** — chỉ 21/106 file orphan; **cần xem trước** |
| `archive/docs/**` | 10 | 1.677.369 B | **C** — 0 inbound (ngoài 1 link FINAL-UI-CONSTITUTION) |
| `archive/financial-screens-walkthrough/**` | 60 | 364.262 B | **REVIEW** — Phase B đã xếp REVIEW, không có yêu cầu xoá |
| `screens/DAT/**` | 54 | 135.581 B | **B** — reference (sibling link chết) |
| `screens/CAS + CFN + SYS + TSX + PFL + SET + ORD + SEC + FRM + APA + ACC + ANL + TAX + UID + GOV + HOM` | 240 | 971.494 B | **B** — reference |
| `archive/deep-research-skills-master/**` | 40 | 117.858 B | **C** — 0 inbound, không liên quan repo |
| `archive/fn-sceen-vue-ui-tools/**` | 25 | 115.128 B | **C** |
| `archive/pre-merge/**` | 22 | 86.658 B | **C** — Phase B giữ có chủ ý |
| `archive/screens-legacy/**` | 23 | 71.748 B | **C** — Phase B giữ có chủ ý |
| `archive/skills-merged/**` | 8 | 27.878 B | **C** — provenance 136 rule ID |
| `archive/framework/**` | 15 | 27.838 B | **C** — còn 3 pointer |
| `launch.json` · `settings.local.json` | 2 | 899 B | ✅ tool config, cần |

**Điểm quan trọng:** `archive/research` chỉ **21 file** nhưng **6,9 MB** — lớn hơn
toàn bộ `archive/fn-screen` (1.417 file). Cần xem trước khi quyết định (xem §9 REVIEW).

---

## 7. DUPLICATE (§10) — 369 nhóm / 739 file / 1.498.192 B

Đo bằng MD5. Không đọc nội dung.

| Nhóm duplicate | Files | Size dư thừa | Nguồn |
|---|---:|---:|---|
| `archive/fn-screen/spa/_src/{screens,modals}/**` ≡ `archive/fn-screen/src/FIN*/**` | ~660 | **~1.44 MB** | Cùng màn hình, **hai hệ id** (`MAIN-CFO-01` vs `FIN008`) |
| `archive/deep-research-skills-master/{skills,agents}` ≡ `{…,agents-codex}` | 8 | 5.2 KB | bản en/zh + agents vs agents-codex |
| `archive/pre-merge/_nested_*/rules/*.mdc` | 4 | 6.8 KB | 3 bản `.mdc` giống nhau |

> Nhóm lớn nhất là **mirror code SPA dưới 2 hệ id**. Đây là lý do `screens/**` có
> 46 dead link trỏ `MAIN-*`/`SET-*`: **id đã đổi, bản cũ vẫn còn trong archive.**

---

## 8. `fn-sceen` / `fn-screen` (§9) — CẦN CANONICALIZE

Canonical theo Phase C: `archive/fn-screen/`. Hiện có **cả hai**:

| Path | Files | Size | Nội dung |
|---|---:|---:|---|
| `archive/fn-screen/` | 1.597 | 10.614 KB | Gate, R0–R26, `spa/`, `src/FIN*`, `research/`, `rules/` |
| `archive/fn-sceen/` | 56 | 780 KB | `MASTER.md`, `vue-ui-components/**` (23 file), `financial-screens/`, `ARCHITECTURE.md` |
| `archive/fn-sceen-vue-ui-tools/` | 25 | 112 KB | migration scripts |
| `archive/fn-sceen-uk-viewport-reviews/` | 4 | 20 KB | viewport review |

**Reference `fn-sceen` ngoài `archive/` = 290 hit**, phân bố:

| File | Hits | Loại |
|---|---:|---|
| `AGENTS.md` | 4 | **active — cần đổi** |
| `uk-design/RULES.md` | 3 | **active — cần đổi** |
| `uk-design/responsive/viewport.md` | 3 | **active — cần đổi** |
| `uk-design/implementation/ui-stack.md` | 2 | **active — cần đổi** |
| `uk-design/{SKILL,commands,patterns,interaction,screen/architecture}.md` | 1 mỗi file | **active — cần đổi** |
| `.claude/fn-router.md` | 1 | **active — cần đổi** |
| `README.md` (repo root) | 1 | active |
| `uk.vue/…/vue-ui/CLAUDE.md` · `README.md` · `tgrid/constants.ts` ×2 | 5 | active (cần kiểm tra: code hay comment) |
| `uk.fn/…/view/_shared/insight-api.ts` | 1 | active (**cần kiểm tra: có phải comment?**) |
| `.claude/screens/**/SPEC.md` | ~90 | **B — để nguyên** (§16: không sửa hàng loạt) |
| `.claude/DESIGN_CLEANUP_MAP.md` | 17 | audit record |

⚠ **Một số hit là substring**, không phải path: `fn-sceen-vue-ui-tools`,
`fn-sceen-uk-viewport-reviews`, và câu tiếng Anh trong `MASTER.md`.
Cần **verify từng dòng** trước khi rewrite — không regex hàng loạt.

---

## 9. REVIEW — chưa đủ bằng chứng (§21)

| # | Mục | Vì sao chưa quyết |
|---|---|---|
| R1 | `archive/research/**` (tổng 106 file / **8.495 KB**; 21 file orphan / 6,9 MB) | Chỉ 1/5 file là orphan — 85 file **có** inbound reference. Chưa biết tài liệu nghiên cứu nào đã được digest vào `uk-design`. **Cần liệt kê tên file trước khi kết luận.** Không nên xoá mù |
| R2 | `archive/fn-screen/spa/_src/**` (mirror `src/FIN*`) | Xoá được về mặt byte nhưng **phải xác nhận `_src` không phải bản mới hơn**. Chưa so timestamp |
| R3 | `archive/financial-screens-walkthrough/**` (60 file) | Phase B đã xếp REVIEW, không có yêu cầu xoá trong brief Phase C |
| R4 | 2 file trong `uk.fn/.../view/_shared/insight-api.ts` và `uk.vue/.../tgrid/constants.ts` trỏ `fn-sceen` | **Chưa đọc** để biết là comment hay path thật. Nếu là path thật thì sửa code = ngoài scope Phase C |
| R5 | `archive/framework/**` (15 file orphan) | Còn 3 pointer từ `uk-design/{discovery,review}.md`. Cắt pointer hay cắt archive? Cần quyết định C2 |
| R6 | `DESIGN_CLEANUP_MAP.md` (35.737 B) trong runtime closure | Cần chuyển `archive/history/` — nhưng `RULES.md C-08` + `fn-router.md` trỏ tới. Sửa 2 reference |
| R7 | 86 dead link `screens/**` | **Không sửa** (§16). Ghi nhận, đóng |

---

## 10. Đề xuất CLEANUP (chưa thực hiện)

Thứ tự đúng theo §17, mỗi bước verify trước khi sang bước sau:

| C | Hành động | Files | Size | Rủi ro |
|---|---|---:|---:|---|
| **C1** | Tách `DESIGN_CLEANUP_MAP.md` → `archive/history/`; sửa 2 reference | −1 | −35.737 B | thấp |
| **C2** | Bỏ 11 link archive khỏi chain; thay bằng **1 dòng provenance** không link | 0 | **−1.712.833 B khỏi closure** | thấp |
| **C3** | Rút `SKILL.md`: 24 section-link → **bảng 6 nhóm** (mỗi nhóm 1 dòng, không link từng file) | 0 | −fan-out | thấp |
| **C4** | Gỡ `fn-sceen` khỏi **9 file active** (verify từng dòng, không regex hàng loạt) | 0 | 0 | trung bình |
| **C5** | `archive/fn-sceen/**` → `archive/fn-screen/`, gộp `vue-ui-components/` + `financial-screens/` | 0 | 0 | trung bình — **phải so content trước** |
| **C6** | Xoá mirror `_src/**` (369 nhóm duplicate) | ~660 | −1,44 MB | **cao — cần R2** |
| **C7** | Xoá `archive/research/**` (chỉ phần orphan) | −21 | **−6,9 MB** | **cao — cần R1** |
| **C8** | Verify chain, đo lại | — | — | — |

**Dự kiến sau C1–C5 (không gồm C6/C7):** runtime 51 → **38 file**, 307 → **~200 KB**,
archive trong closure **1.673 KB → ~0**.

**Dự kiến sau C1–C7:** `.claude/` 2.499 → **~1.818 file**, 24.562 → **~16,2 KB**.

> **Không có bước nào ở trên được thực hiện.** Đang chờ duyệt.

---

## 11. Baseline để so Phase C

```text
BEFORE = After Phase B
  .claude/         files=2499   size=24562 KB
  RUNTIME closure  files=51     size=307 KB
  ARCHIVE in closure files=213  size=1673 KB
  ORPHAN           files=2020   size=19846 KB
  DUPLICATE        files=739    size=1498 KB
  Dead links       runtime=0    reference=86
  'fn-sceen' refs outside archive = 290

  Token reduction: NOT DIRECTLY MEASURED
```
