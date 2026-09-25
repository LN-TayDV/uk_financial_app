# Screen architecture — loại màn · vai trò · mapping

> Canonical rule: [`../RULES.md`](../RULES.md) §3 (SCR-*).

---

## 1. Screen type S1–S12

Mỗi path có **đúng một** primary type.

| Code | Tên | Dùng khi |
|------|-----|----------|
| **S1** | Decision | Ra quyết định trên 1 domain |
| **S2** | Analytical | Khám phá quan hệ (trend, driver, benchmark) |
| **S3** | Operational | Chạy 1 việc vận hành hằng ngày |
| **S4** | Exploration | Duyệt / tìm hiểu tập dữ liệu |
| **S5** | Entry | Nhập liệu hàng loạt |
| **S6** | Detail | Một object đào sâu |
| **S7** | Comparison | So sánh phương án / kỳ / kịch bản |
| **S8** | Scenario | What-if / giả định dự báo |
| **S9** | Workflow | Nhiều bước: duyệt / phê duyệt / import |
| **S10** | Report | Xuất báo cáo / đầu ra |
| **S11** | Config | Cấu hình (SET) |
| **S12** | Search/Selection | Chọn 1 trong nhiều bản ghi |

### Decision tree

```text
Có quyết định phải ra?      → S1
Khám phá quan hệ?           → S2
Chạy việc hằng ngày?       → S3
Duyệt tập dữ liệu?         → S4
Nhập hàng loạt?             → S5
Một object cần đào sâu?     → S6
So sánh nhiều phương án?     → S7
Giả định dự báo?            → S8
Quy trình nhiều bước?       → S9
Xuất báo cáo?                → S10
Thiết lập?                  → S11
Chọn 1/N?                   → S12
```

---

## 2. Vai trò bề mặt (screen role)

SoT chi tiết: `.claude/archive/fn-screen/SCREEN-ROLE-MAP.md`.

| Role | Nghĩa | Quy tắc |
|------|-------|---------|
| `main` | Màn độc lập trong nav | Có entry route riêng |
| `set-modal` | Modal cấu hình mở từ Main | `ScreenModal` + `registerOnly` |
| `tab-of` | Tab của một Main | Không entry route riêng |
| `chrome` | Toolbar/shell dùng chung | Không phải màn nghiệp vụ |

→ `SCR-002`: mỗi path phải có **đúng 1** role; **cấm** gọi màn là `main` khi thực chất là modal/tab.

- **SET = set-modal từ Main**, không phải menu-first cho mọi màn cấu hình (`NAV-004`).
- Màn cần vào menu điều hướng: `@Bean` + `index.vue`/`*.vm.ts` **chưa đủ** — phải đăng ký `ProgramsManager` (4 file Java trong `uk.com.web`) để hiện trên menu.
- **Cấm** gọi một màn là `main` khi thực chất là modal/tab.

---

## 3. Context prefix

`SCR-003` — Context prefix chuẩn:

| Context | Prefix | Context | Prefix |
|---------|--------|---------|--------|
| Home | HOM | Accounts | ACC |
| Portfolio | PFL | Analytics | ANL |
| Securities | SEC | Settings | SET |
| Orders | ORD | AP/AR | APA |
| Tax | TAX | Cash flow | CFN |
| | | Data | DAT |
| | | Formula | FRM |
| | | Governance | GOV |
| | | System | SYS |
| | | Tax stock | TSX |
| | | UID | UID |

---

## 4. Cấu trúc thư mục

`SCR-004` — layout bắt buộc:

```text
.claude/reference/screens/{CTX}/{NNN}/{SECTION}/
```

```text
HOM/001/a/   → HOM-001 màn chính
HOM/001/b/   → HOM-001 tab/modal con
PFL/001/a/   → PFL-001 màn chính
```

- `a` = **luôn** màn chính của screen đó
- `b, c, d…` = tab/modal con
- `HOM-002a` = màn chính của HOM-002; `HOM-002b` = tab con

### Mỗi màn phải có

`SCR-005` — artefact bắt buộc:

```text
{CONTEXT}/{NNN}/{SECTION}/
├── SPEC.md              # BA spec (bắt buộc)
├── {ctx-nnn}.html       # HTML wireframe
├── domain/design.md
├── entity/design.md
└── i18n/
    ├── vi.json
    └── en.json
```

---

## 5. I18N key convention

`SCR-006` — convention:

```text
HOM-001       → tên màn
HOM-001_1     → section 1
HOM-001_2     → section 2
HOM-001_2_1   → item 1 trong section 2
```

**KHÔNG** có hậu tố a/b/c: `HOM-001_1a` ✗ · `HOM-001_1` ✓

---

## 6. SPEC.md template

`SCR-007` — loại màn mới phải viết SPEC **trước** khi dựng wireframe:

```markdown
# {CTX}-{NNN} — {Tên màn}

| | |
|--|--|
| **Loại** | Main / Modal / Tab |
| **Phân hệ** | {CTX} |
| **Parent** | {màn cha nếu modal} |
| **Menu** | {vị trí menu} |
| **Priority** | P0 / P1 / P2 / P3 |
| **Độ chính** | A / B / C / D |

## 1. Mục đích (1–2 câu)
## 2. User story
> Là **{persona}**, tôi muốn **{hành động}**, để **{mục đích}**.
## 3. Điều kiện vào / Deep-link
## 4. Dữ liệu & công thức
## 5. Layout — pattern · S-type · density · PRIMARY anchor
## 6. Interaction & hành động
## 7. Empty / loading / error
## 8. Acceptance criteria (Given / When / Then)
```

---

## 7. Screen type map (mẫu)

> Nguồn: `principles/audits/screen-type-map.md` (đã gộp). Đồng bộ với `SCREEN-ROLE-MAP` + `UK-FLEET-INVENTORY`.

| Path | Role | S | Density | Pattern | Gold |
|------|------|---|---------|---------|------|
| `home/001` | main | S1 | D1 | decision + hub | ADR-FE-06 |
| `data/001` | main | S3 | D3 | operational | |
| `data/002` | main | S5 | D4 | financial-table | |
| `data/003` | main | S4 | D4 | financial-table | |
| `data/004` | main | S4 | D4 | financial-table | |
| `data/005` | main | S5 | D3 | entry + table | |
| `data/006` | main | S5 | D4 | entry + table | |
| `data/101` | set-modal | S11 | D3 | config | demoted menu |
| `gov/001` | main | S9 | D3 | workflow | |
| `cfo/001` | main | S1 | D2 | decision | ROE/Dupont |
| `cfo/002` | main | S1 | D2 | decision | Z-Score/covenant |
| `cfo/003` | main | S1 | D2 | decision + scenario | NPV/IRR |
| `cfo/004` | main | S8 | D2 | scenario | What-if WC |
| `cfo/009` | main | S6 | D3 | financial-detail | |
| `cfo/010`,`011` | main | S1 | D2 | decision | 011: chartFocus (was museum) |
| `cfo/101`–`104` | set-modal | S11 | D3 | config | demoted |
| `cf/001` | main | S6 | D3–D4 | detail + search-selection | **Gold** vị thế |
| `cf/002` | main | S1 | D2 | decision + scenario | **Gold** |
| `cf/003` | main | S10 | D4 | financial-table | ADR-FE-07 |
| `cf/004` | main | S1 | D2 | decision | FX risk |
| `cf/101`–`103` | set-modal | S11 | D3 | config | |
| `apar/001` | main | S1 | D2 | decision + table | Aging/DSO |
| `apar/002` | main | S1 | D2 | decision + table | AP/DPO |
| `apar/003` | main | S4 | D3 | financial-table | |
| `form/001` | main | S12 | D4 | search-selection | Thư viện công thức |
| `form/002` | tab-of | S5 | D3 | entry | Editor |
| `form/102` | set-modal | S11 | D3 | config | Sandbox |
| `sys/101`–`106` | main / set-modal | S11 | D3 | config | |
| `func/001` | chrome tool | S4 | D3 | — | fill-width |

**Tổng: 48 path.**

---

## 8. Gợi ý layout delta theo type

- **S1 decision:** alert + ≤3 KPI + 1 chart + drill → `decision-dashboard`
- **S4/S5/S10 table-first:** filter → toolbar → full-width grid — **không** KPI wall
- **S6 + N entities:** fixed view mode + ranking grid, **không** N tab
- **S11 set-modal:** form gọn, deep-link từ Main
- **S12:** master-detail search

---

## 9. Checklist khi thêm màn mới

- [ ] Đã chọn **1** S-type, ghi vào SPEC
- [ ] Đã chọn **1** density class
- [ ] Đã gán role bề mặt (`main` / `set-modal` / `tab-of`)
- [ ] Đã nêu PRIMARY anchor
- [ ] Đã chạy FINAL-SIMP-TEST
- [ ] SPEC + wireframe + domain + entity + i18n đủ
- [ ] Nếu vào menu: đã nhớ `ProgramsManager`
- [ ] Đã ghi vào screen type map + registry
