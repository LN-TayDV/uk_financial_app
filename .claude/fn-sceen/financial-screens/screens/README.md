# Mục lục — Đặc tả chi tiết từng màn (folder + HTML)

> **HTML** = mock UI màn hình (clickable, giống app) · **SPEC.md** = đặc tả BA (user story, UAT, API…)

> **Folder:** `docs/financial-screens/screens/`  
> **Phiên bản:** 1.2 · **Ngày:** 15/07/2026  
> **Cấu trúc:** **1 màn = 1 folder** chứa `SPEC.md` + `index.html` · **42** folders (có UI-PERIOD-BAR)  
> **Mở HTML:** [`index.html`](./index.html) (catalog) hoặc `{MÃ}/index.html`  
> **Gap:** [_GAP-REVIEW.md](./_GAP-REVIEW.md) · **Template:** [_TEMPLATE.md](./_TEMPLATE.md)

---

## Cấu trúc mỗi màn

```
screens/
├── index.html          ← mục lục HTML (mở bằng trình duyệt)
├── README.md           ← file này
├── _shared/app-ui.css
├── _GAP-REVIEW.md
├── _TEMPLATE.md
└── MAIN-CFO-01/
    ├── SPEC.md         ← đặc tả BA đầy đủ (SSOT text)
    └── index.html      ← mock UI màn hình (clickable, giống app)
```

| File trong folder màn | Vai trò |
|-----------------------|---------|
| `index.html` | **Mock UI** màn hình (sidebar, topbar, wire/field từ SPEC §4–5–7) |
| `SPEC.md` | **Đặc tả BA** (user story, UAT, API…) — SSOT text, không nhúng vào HTML |

---

## Catalog (41) — link HTML

### Hub & Governance

| Mã | HTML | SPEC | Độ chín |
|----|------|------|:-------:|
| HOME-00 | [index](./HOME-00/index.html) | [SPEC](./HOME-00/SPEC.md) | B |
| MAIN-GOV-01 | [index](./MAIN-GOV-01/index.html) | [SPEC](./MAIN-GOV-01/SPEC.md) | A |
| UI-PERIOD-BAR | [index](./UI-PERIOD-BAR/index.html) | [SPEC](./UI-PERIOD-BAR/SPEC.md) | A |
| UI-EXPLAIN | [index](./UI-EXPLAIN/index.html) | [SPEC](./UI-EXPLAIN/SPEC.md) | A |

### DATA

| Mã | HTML | SPEC | Độ chín |
|----|------|------|:-------:|
| MAIN-DATA-01 | [index](./MAIN-DATA-01/index.html) | [SPEC](./MAIN-DATA-01/SPEC.md) | A |
| MAIN-DATA-02 | [index](./MAIN-DATA-02/index.html) | [SPEC](./MAIN-DATA-02/SPEC.md) | A |
| MAIN-DATA-03 | [index](./MAIN-DATA-03/index.html) | [SPEC](./MAIN-DATA-03/SPEC.md) | B |
| MAIN-DATA-04 | [index](./MAIN-DATA-04/index.html) | [SPEC](./MAIN-DATA-04/SPEC.md) | B |
| MAIN-DATA-05 | [index](./MAIN-DATA-05/index.html) | [SPEC](./MAIN-DATA-05/SPEC.md) | C |
| MAIN-DATA-06 | [index](./MAIN-DATA-06/index.html) | [SPEC](./MAIN-DATA-06/SPEC.md) | A |
| SET-DATA-01 | [index](./SET-DATA-01/index.html) | [SPEC](./SET-DATA-01/SPEC.md) | C |
| SET-DATA-02 | [index](./SET-DATA-02/index.html) | [SPEC](./SET-DATA-02/SPEC.md) | C |
| SET-DATA-03 | [index](./SET-DATA-03/index.html) | [SPEC](./SET-DATA-03/SPEC.md) | C |

### CFO · TS · CF · APAR · FORM · SYS

Mở **[index.html](./index.html)** để duyệt đủ 41 màn (bảng + badge độ chín).

| Phân hệ | Folders |
|---------|---------|
| CFO | `MAIN-CFO-01`…`04`, `SET-CFO-01`…`02` |
| TS | `MAIN-TS-01`…`03`, `SET-TS-01`…`02` |
| CF | `MAIN-CF-01`…`03`, `SET-CF-01`…`02` |
| APAR | `MAIN-APAR-01`…`02`, `SET-APAR-01` |
| FORM | `MAIN-FORM-01`…`02`, `SET-FORM-01`…`02` |
| SYS | `SET-SYS-01`…`05`, `SET-SYS-07` |

---

## Ngoài catalog (P1)

| Mã đề xuất | Ghi chú |
|------------|---------|
| SET-MKT-01 / SET-IND-01 | WACC / peer |
| MAIN-GOV-02 | ~~Bulk CERT~~ — **Defer**: dùng tab G5 trên MAIN-GOV-01 |

---

## Khi sửa đặc tả

1. Sửa `{MÃ}/SPEC.md`  
2. Cập nhật `{MÃ}/index.html` (hoặc yêu cầu agent regenerate)  
3. Chạy đánh giá BA lại — [`../../ba-prototype/00-quy-tac-danh-gia-lai-ba.md`](../../ba-prototype/00-quy-tac-danh-gia-lai-ba.md)

*Parent module `../0x-*.md` vẫn là SSOT khái niệm phân hệ.*
