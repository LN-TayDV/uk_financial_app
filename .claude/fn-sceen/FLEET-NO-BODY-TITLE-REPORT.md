# FLEET — CẤM title/subtitle trùng body

**Date:** 2026-08-09 · **Commit:** không  
**Rule:** Title màn chỉ shell (`layout.screenTitle` / Area). Body = criteria / KPI / desk — không H1/purpose trùng.

## Validate

| Check | Result |
|-------|--------|
| CF-004 `app-page-layout` `title` / `subtitle` | **Đã gỡ** |
| `app-page-layout` title/subtitle trên product `cf/**` `cfo/**` `data/**` `apar/**` `form/**` | **0** còn lại |
| CF-001/002 desk | Không đụng |

## Report

| screenId | đã gỡ gì | residual |
|----------|----------|----------|
| CF004_A | `title` + `subtitle` trên `app-page-layout` | — |
| CF001–003, CF101–103 | Không có body title/purpose (skip) | — |
| CFO/** / DATA/** / APAR/** / FORM/** | Không có `app-page-layout` title/subtitle / purpose / page-title (skip) | Dialog `title=` = modal OK |
| HBM001_A | `title` + `subtitle` trên layout | — |
| FFR001_A | `title` + `subtitle` trên layout | — |
| FFR003_A | `title` + `subtitle` trên layout | — |
| GOV001_A | — | `app-approval-layout` `:title`/`:subtitle` = tiêu đề chứng từ kỳ (không phải screenTitle shell) |
| SIIF001_A | — | R11 hub `<h1>` toolbar — không phải `app-page-layout` screenTitle |
| demo/** | — | Catalog cố ý demo API `title`/`subtitle` — skip |

## Glob sau sửa

- `app-page-layout` + `title=` / `subtitle=` trong `view/**/a/index.vue` (non-demo): **0**
- `*-purpose` / `page-title` / `group-intro` / `<h1>` trong `cf|cfo|data/**/a`: **0**
