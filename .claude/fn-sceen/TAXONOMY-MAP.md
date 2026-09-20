# TAXONOMY-MAP — Bộ cũ (fov…) → Decision Analytics (home/cfo…)

> SSOT UI = cột **Mới**. Cột cũ chỉ tham chiếu / archive.
> Menu mega: GROUP_FOV/FRP/FRS/FST/FSE **đã ẩn** (2026-07-31).
> **Cleanup 2026-08-01:** xóa cây view `fov/frp/frs/fst/fse`; gỡ FFR/SIIF/CFO-05…09 khỏi `ProgramsManager` + menu (FN+COM).
> **Đợt 2 (cùng ngày):** xóa nốt view mồ côi trong uk.fn — `ffr/001`, `ffr/003`, `cfo/005–009`, `cfo/103–104`, `siif/001`, và bản sao `demo/001` (bản gốc ở COM) + `hbm/001` (bản gốc ở AT). View ↔ `ProgramsManager` nay khớp 1-1; màn mặc định dev = `HOM/001/a/a`.
> **Cleanup 2026-09-20:** Đợt 2 đã hoàn tất. 30 màn thừa archived tại `.claude/archive/extra-screens/`. 42 màn chính thức: `HOM/001/a` → `UID/002/a`.

| Cũ (screen) | Mới (screen) | Ghi chú |
|-------------|--------------|---------|
| FOV001_A Dashboard | HOME001_A | Hub Pulse + Radar |
| FOV001_B Setting dashboard | SYS / SET-CFO thresholds | Không tách FOV nữa |
| FRP001_A BCTC tabs | DATA002_A + CFO001/002 | SoR intake vs insight |
| FRP001_B Chế độ KT | SYS101_A | |
| FRP001_C Kết nối DL | DATA101_A + DATA006_A | Bulk = P0 |
| FRP002_A Dòng tiền | CF001–003 | |
| FRP002_B Tham số tiền | CF101 / CF102 | |
| FRP003_A Vốn lưu động | CF + APAR | CCC/DSO/DPO |
| FRS001_* Đòn bẩy/WACC | CFO004 + CFO101 | |
| FRS001_C Trần lãi NĐ132 | **Chưa có màn mới** — backlog scope | VB-06 |
| FRS002_* Huy động vốn | **Chưa có** — backlog | VB-11 |
| FRS003_* FX hedge | CF004_A | |
| FRS004_* Cảnh báo phá sản | CFO002_A (Z') | Dùng #256/#257 DN chưa NY |
| FST001_* Tăng trưởng | CFO004 / FORM | |
| FST002_* NPV/MC | CFO003_A | |
| FST003_* Chi phí vốn | CFO101 (WACC) | |
| FST004_* M&A | **Out / backlog** — chưa In scope SoI | |
| FSE001/002 | SYS101–106 | |

## 4 nhóm cũ chưa có màn mới (chờ ký Scope)

1. Huy động vốn & hạn mức TCTD (VB-11)  
2. Trần lãi vay 30% EBITDA (VB-06)  
3. Phòng ngừa FX nâng cao (ngoài CF-04)  
4. M&A  

→ Mặc định **Out MVP** cho đến khi user ký In.
