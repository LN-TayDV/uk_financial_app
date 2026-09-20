---
name: fn-financial-screens
description: >-
  Decision Analytics (SoI) VN — màn Vue home/data/gov/cfo/cf/apar/form/sys + vertical slice
  InsightStore. Bộ cũ fov/frp/frs/fst/fse đã ẩn menu (TAXONOMY-MAP). Dùng khi thiết kế/nối API
  màn tài chính; tra công thức + pháp lý VN; KHÔNG evolve spa.html.
---

# fn-financial-screens — Decision Analytics (SSOT mới)

> **31/07/2026:** Đọc [CONSOLIDATION.md](../../CONSOLIDATION.md) trước.
> SoT nghiệp vụ: [`fn-sceen/MASTER.md`](../../fn-sceen/MASTER.md).
> Vertical slice: [`VERTICAL-SLICE.md`](../../fn-sceen/VERTICAL-SLICE.md).
> Map cũ→mới: [`TAXONOMY-MAP.md`](../../fn-sceen/TAXONOMY-MAP.md).

## Runtime UI (giữ)

`uk.fn/.../view/{home,data,gov,cfo,cf,apar,form,sys}/` + `ctx/func/insight/*`

## Archive / không SoT

- `archive/fn-screen/spa/` — HTML prototype (có `ARCHIVE.md` nếu ghi được)
- `legacy-fn-financial-analysis/` — 32 màn cũ (chỉ VB-06/11, Altman #256)
- Menu GROUP_FOV/FRP/FRS/FST/FSE — đã ẩn khỏi `ProgramMaster`

## Bộ cũ (tham chiếu pháp lý)

Chi tiết 18 VB + đối chiếu catalog: `fn-sceen/legacy-fn-financial-analysis/` (ARCHIVE).
