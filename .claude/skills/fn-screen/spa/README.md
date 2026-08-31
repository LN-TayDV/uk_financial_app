# Mục lục — Đặc tả chi tiết từng màn (folder + SPA)

> **SSOT UI:** [`_src/`](./_src/) — sửa source, rồi `build-spa.ps1`  
> **Artifact:** [`spa.html`](./spa.html) — **không** sửa tay  
> **Law:** [`../../../RULES.md`](../../../RULES.md) · Gate [`../../../rules/08-validation/CONSTITUTION-GATE.md`](../../../rules/08-validation/CONSTITUTION-GATE.md)  
> **Domain docs:** [`../../../rules/10-domain/`](../../../rules/10-domain/) · **Map:** [`../../../MAP.md`](../../../MAP.md)  
> **Kiến trúc:** [`SPA.md`](./SPA.md) · **Catalog HTML:** [`index.html`](./index.html)  
> **Stub:** `{MÃ}/index.html` → `spa.html#{MÃ}` · **Legacy:** [`_legacy/`](./_legacy/)

---

## Cấu trúc

```
screens/
├── _src/               ← ★ SSOT UI
├── spa.html            ← artifact build
├── SPA.md · index.html · README.md
├── _shared/ · _tools/ · _bundle/
├── _legacy/            ← junction → archives/screens-legacy/
└── {MÃ}/
    ├── SPEC.md
    └── index.html      ← stub
```

| File / folder | Vai trò |
|---------------|---------|
| `_src/` | Mock UI nguồn chính |
| `spa.html` | Build artifact |
| `{MÃ}/SPEC.md` | Đặc tả BA |
| `{MÃ}/index.html` | Stub redirect |

---

## Catalog

| Mã | SPEC | SPA |
|----|------|-----|
| HOME-00 | [SPEC](./HOME-00/SPEC.md) | [#HOME-00](./spa.html#HOME-00) |
| MAIN-APAR-01 | [SPEC](./MAIN-APAR-01/SPEC.md) | [#MAIN-APAR-01](./spa.html#MAIN-APAR-01) |
| MAIN-APAR-02 | [SPEC](./MAIN-APAR-02/SPEC.md) | [#MAIN-APAR-02](./spa.html#MAIN-APAR-02) |
| MAIN-CF-01 | [SPEC](./MAIN-CF-01/SPEC.md) | [#MAIN-CF-01](./spa.html#MAIN-CF-01) |
| MAIN-CF-02 | [SPEC](./MAIN-CF-02/SPEC.md) | [#MAIN-CF-02](./spa.html#MAIN-CF-02) |
| MAIN-CF-03 | [SPEC](./MAIN-CF-03/SPEC.md) | [#MAIN-CF-03](./spa.html#MAIN-CF-03) |
| MAIN-CF-04 | [SPEC](./MAIN-CF-04/SPEC.md) | [#MAIN-CF-04](./spa.html#MAIN-CF-04) |
| MAIN-CFO-01 | [SPEC](./MAIN-CFO-01/SPEC.md) | [#MAIN-CFO-01](./spa.html#MAIN-CFO-01) |
| MAIN-CFO-02 | [SPEC](./MAIN-CFO-02/SPEC.md) | [#MAIN-CFO-02](./spa.html#MAIN-CFO-02) |
| MAIN-CFO-03 | [SPEC](./MAIN-CFO-03/SPEC.md) | [#MAIN-CFO-03](./spa.html#MAIN-CFO-03) |
| MAIN-CFO-04 | [SPEC](./MAIN-CFO-04/SPEC.md) | [#MAIN-CFO-04](./spa.html#MAIN-CFO-04) |
| MAIN-CFO-05 | [SPEC](./MAIN-CFO-05/SPEC.md) | [#MAIN-CFO-05](./spa.html#MAIN-CFO-05) |
| MAIN-CFO-06 | [SPEC](./MAIN-CFO-06/SPEC.md) | [#MAIN-CFO-06](./spa.html#MAIN-CFO-06) |
| MAIN-CFO-07 | [SPEC](./MAIN-CFO-07/SPEC.md) | [#MAIN-CFO-07](./spa.html#MAIN-CFO-07) |
| MAIN-CFO-08 | [SPEC](./MAIN-CFO-08/SPEC.md) | [#MAIN-CFO-08](./spa.html#MAIN-CFO-08) |
| MAIN-CFO-09 | [SPEC](./MAIN-CFO-09/SPEC.md) | [#MAIN-CFO-09](./spa.html#MAIN-CFO-09) |
| MAIN-DATA-01 | [SPEC](./MAIN-DATA-01/SPEC.md) | [#MAIN-DATA-01](./spa.html#MAIN-DATA-01) |
| MAIN-DATA-02 | [SPEC](./MAIN-DATA-02/SPEC.md) | [#MAIN-DATA-02](./spa.html#MAIN-DATA-02) |
| MAIN-DATA-03 | [SPEC](./MAIN-DATA-03/SPEC.md) | [#MAIN-DATA-03](./spa.html#MAIN-DATA-03) |
| MAIN-DATA-04 | [SPEC](./MAIN-DATA-04/SPEC.md) | [#MAIN-DATA-04](./spa.html#MAIN-DATA-04) |
| MAIN-DATA-05 | [SPEC](./MAIN-DATA-05/SPEC.md) | [#MAIN-DATA-05](./spa.html#MAIN-DATA-05) |
| MAIN-DATA-06 | [SPEC](./MAIN-DATA-06/SPEC.md) | [#MAIN-DATA-06](./spa.html#MAIN-DATA-06) |
| MAIN-FORM-01 | [SPEC](./MAIN-FORM-01/SPEC.md) | [#MAIN-FORM-01](./spa.html#MAIN-FORM-01) |
| MAIN-FORM-02 | [SPEC](./MAIN-FORM-02/SPEC.md) | [#MAIN-FORM-02](./spa.html#MAIN-FORM-02) |
| MAIN-GOV-01 | [SPEC](./MAIN-GOV-01/SPEC.md) | [#MAIN-GOV-01](./spa.html#MAIN-GOV-01) |
| MAIN-SIIF-00 | [SPEC](./MAIN-SIIF-00/SPEC.md) | [#MAIN-SIIF-00](./spa.html#MAIN-SIIF-00) |
| SET-APAR-01 | [SPEC](./SET-APAR-01/SPEC.md) | [#SET-APAR-01](./spa.html#SET-APAR-01) |
| SET-CF-01 | [SPEC](./SET-CF-01/SPEC.md) | [#SET-CF-01](./spa.html#SET-CF-01) |
| SET-CF-02 | [SPEC](./SET-CF-02/SPEC.md) | [#SET-CF-02](./spa.html#SET-CF-02) |
| SET-CF-03 | [SPEC](./SET-CF-03/SPEC.md) | [#SET-CF-03](./spa.html#SET-CF-03) |
| SET-CFO-01 | [SPEC](./SET-CFO-01/SPEC.md) | [#SET-CFO-01](./spa.html#SET-CFO-01) |
| SET-CFO-02 | [SPEC](./SET-CFO-02/SPEC.md) | [#SET-CFO-02](./spa.html#SET-CFO-02) |
| SET-CFO-03 | [SPEC](./SET-CFO-03/SPEC.md) | [#SET-CFO-03](./spa.html#SET-CFO-03) |
| SET-CFO-04 | [SPEC](./SET-CFO-04/SPEC.md) | [#SET-CFO-04](./spa.html#SET-CFO-04) |
| SET-DATA-01 | [SPEC](./SET-DATA-01/SPEC.md) | [#SET-DATA-01](./spa.html#SET-DATA-01) |
| SET-DATA-02 | [SPEC](./SET-DATA-02/SPEC.md) | [#SET-DATA-02](./spa.html#SET-DATA-02) |
| SET-DATA-03 | [SPEC](./SET-DATA-03/SPEC.md) | [#SET-DATA-03](./spa.html#SET-DATA-03) |
| SET-FORM-01 | [SPEC](./SET-FORM-01/SPEC.md) | [#SET-FORM-01](./spa.html#SET-FORM-01) |
| SET-FORM-02 | [SPEC](./SET-FORM-02/SPEC.md) | [#SET-FORM-02](./spa.html#SET-FORM-02) |
| SET-SYS-01 | [SPEC](./SET-SYS-01/SPEC.md) | [#SET-SYS-01](./spa.html#SET-SYS-01) |
| SET-SYS-02 | [SPEC](./SET-SYS-02/SPEC.md) | [#SET-SYS-02](./spa.html#SET-SYS-02) |
| SET-SYS-03 | [SPEC](./SET-SYS-03/SPEC.md) | [#SET-SYS-03](./spa.html#SET-SYS-03) |
| SET-SYS-04 | [SPEC](./SET-SYS-04/SPEC.md) | [#SET-SYS-04](./spa.html#SET-SYS-04) |
| SET-SYS-05 | [SPEC](./SET-SYS-05/SPEC.md) | [#SET-SYS-05](./spa.html#SET-SYS-05) |
| SET-SYS-07 | [SPEC](./SET-SYS-07/SPEC.md) | [#SET-SYS-07](./spa.html#SET-SYS-07) |
| UI-EXPLAIN | [SPEC](./UI-EXPLAIN/SPEC.md) | [#UI-EXPLAIN](./spa.html#UI-EXPLAIN) |
| UI-PERIOD-BAR | [SPEC](./UI-PERIOD-BAR/SPEC.md) | [#UI-PERIOD-BAR](./spa.html#UI-PERIOD-BAR) |

**Tổng:** 47 folders · build từ `_src/`. Meta cũ (`_GAP-REVIEW`, bak) → `fn-sceen/archives/screens-meta/`.
