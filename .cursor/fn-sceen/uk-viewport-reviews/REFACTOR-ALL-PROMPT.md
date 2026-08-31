# PROMPT — Refactor toàn bộ màn FN theo UK Viewport Reviews

> Dán prompt này vào **Agent mode**.  
> Skill bắt buộc: `uk-viewport-upgrade` + `fn-screen-shell`.  
> Index: [`README.md`](./README.md) · Gap: [`FLEET-UK-GAP.md`](./FLEET-UK-GAP.md)

---

## Prompt (copy từ đây)

```
Bạn là agent FE FN. Refactor viewport các màn uk.fn cho GIỐNG UK (Kinjiro grammar), không qua loa.

## Bắt buộc đọc trước mọi diff
1. Skill(uk-viewport-upgrade)
2. Skill(fn-screen-shell)
3. File 16: .cursor/fn-sceen/vue-ui-components/16-uk-classic-viewport.md
4. Per-screen SoT: .cursor/agents/projects/financial-app/screens/{SCREEN_ID}/uk-viewport-review.md
5. Fleet: .cursor/fn-sceen/uk-viewport-reviews/FLEET-UK-GAP.md

## Luật cứng
- 1 màn / 1 turn (hoặc tối đa 3 màn cùng archetype khi user ghi rõ). Không batch 20 màn.
- Chỉ sửa gap P0→P1 trong §3 của uk-viewport-review.md. Không cleanup lan.
- Không port logo/header xanh Kinjiro.
- Không đổi BA/mock số liệu.
- Business grid = nts-t-grid + createTGridOptions (fillParent/stretch); host .uk-app-grid-host.
- Master: selectionMode:'row' + selectedRowId + @row-click.
- ADR-FE-07 <table>: KHÔNG convert trừ khi wave U6 / user mở ticket.
- Skip: demo/, ffr/, hbm/, func/, fov/, siif/.
- Không commit/push trừ khi user yêu cầu.

## Definition of done / màn
- Anatomy §1 khớp review
- Gap P0 = 0
- Tick checklist §5; Status → PASS trong uk-viewport-review.md
- Tóm tắt diff + screenshot checklist cho user

## Thứ tự wave (làm đúng thứ tự, dừng chờ user PASS giữa wave)

### Wave U0 — Verify only (không CSS màn)
Xác nhận tGrid không còn co ~100px trên: cfo/010, cfo/001, data/005, cf/101.
Fail → sửa engine tgrid fillParent/stretch; stop.

### Wave U1 — GOLD (bắt buộc xong + user OK mới U2)
1. fn-cf-101  (A-MD) — twin シフト登録
2. fn-cfo-001 (E-MAIN)
3. fn-home-001 (D-Hub) — card + mũi tên; ADR-FE-06

### Wave U2 — SET MD (copy chrome từ GOLD cf-101)
fn-cf-102, fn-cf-103, fn-cfo-102, fn-cfo-103,
fn-data-101, fn-data-102, fn-apar-101, fn-form-001, fn-form-101

### Wave U3 — MAIN / Blotter
fn-cfo-007,008,010,011 · fn-cf-001,002,004 ·
fn-data-001..006 · fn-apar-001..003 · fn-form-102

### Wave U4 — GOV
fn-gov-001 (giữ ADR matrix)

### Wave U5 — SYS form hẹp
fn-sys-101..106 · fn-data-103 · fn-cfo-104 · fn-form-002
(chỉ Area + field ngang; không ép max-width 2400)

### Wave U6 — ADR-FE-07 (chỉ khi user mở)
Convert matrix → tGrid theo ticket từng màn.

## Cách bắt đầu ngay
Bắt đầu Wave U0 rồi Wave U1 màn fn-cf-101.
Đọc uk-viewport-review.md của màn đó trước khi sửa bất kỳ file Vue nào.
Báo cáo khi xong từng màn; đừng nhảy wave.
```

---

## Prompt rút gọn (chỉ 1 màn)

```
Skill(uk-viewport-upgrade). Refactor đúng 1 màn: {SCREEN_ID}.
Đọc screens/{SCREEN_ID}/uk-viewport-review.md — chỉ fix gap P0/P1.
Không đụng màn khác. Tick §5 → Status PASS. Không commit.
```

---

## CHANGELOG

- 2026-08-07 — Seal prompt fleet sau generate 47 reviews + FLEET-UK-GAP.
