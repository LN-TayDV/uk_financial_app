# Fleet UK Gap Review — FN product screens

> **Date:** 2026-08-07  
> **Input:** `catalog.json` + 47× `uk-viewport-review.md` + ảnh Kinjiro user (2026-08-07)  
> **Skill:** `uk-viewport-upgrade`  
> **Không** refactor trong file này — chỉ đối chiếu.

---

## 1. Verdict

Wave E/F đã đưa FN về **đúng họ component** (`#actions`, MD phẳng, `nts-t-grid`) nhưng **chưa đạt mật độ/chrome UK** trên từng twin. Gap lớn nhất:

| Gap class | Mô tả | Severity fleet |
|-----------|--------|----------------|
| **Hub grammar** | home vẫn dashboard-tile SaaS vs hub card + mũi tên UK | P0 |
| **MD chrome** | Filter/required/header list chưa chứng minh pixel-UK | P0 trên mọi SET MD |
| **tGrid width** | Engine fillParent/stretch đã sửa — cần verify runtime mọi màn | P0 verify |
| **MAIN storytelling** | Nhiều màn đúng switch/tab nhưng work panel/CSS còn lệch | P1 |
| **ADR-FE-07** | Matrix/editor table cố ý giữ — không gộp wave viewport | P2 (ticket riêng) |

---

## 2. Map ảnh UK → archetype → màn FN

| Ảnh UK (chat) | Archetype | FN twin gần |
|---------------|-----------|-------------|
| Hub 3 cột + mũi tên (スケジュール設定 / 打刻カード) | D-Hub | **home-001** |
| MD search+list‖form (シフト登録 / 取込設定 / 職場グループ) | A-MD | **cf/cfo/data/apar/form *101–103** |
| Nested grid + checkbox trong detail | A-MD+sub | data-102, apar-101 |
| Alarm block 01/02 + message (必須) | B-config list | (ít twin — form settings) |
| Tree modal 職場選択 | Tree-dialog | dialogs sau |
| Calendar | G-Calendar | không twin FN hiện tại |
| Wizard + empty grid | H-Wizard | flow sau |
| Blotter nhiều cột + paging/sheet | F-Blotter | data-002, cf-004, apar-003 |
| MAIN switch overview‖table | E-MAIN | **cfo-001**, cfo-010, cf-002, apar-002 |

---

## 3. Wave đề xuất (refactor)

### Wave U0 — Verify engine (1 buổi)
- Reload FE; xác nhận tGrid không còn ~100px trên **cfo-010**, **cfo-001**, **data-005**, mọi MD master.
- Fail → sửa engine; không mở CSS màn.

### Wave U1 — GOLD (3 màn) — bắt buộc trước fleet
| Screen | Review | Mục tiêu |
|--------|--------|----------|
| `fn-cf-101` | READY | MD y hệt twin シフト登録 |
| `fn-cfo-001` | READY | E-MAIN y hệt grammar §6 |
| `fn-home-001` | READY | Hub card + mũi tên (ADR-FE-06) |

**Exit:** User PASS ảnh; skill dùng 3 màn làm mẫu.

### Wave U2 — All SET MD (P0)
`cf-101..103`, `cfo-102..103`, `data-101..102`, `apar-101`, `form-001`, `form-101`  
Copy chrome từ GOLD cf-101 (filter row, required, header, empty hint).

### Wave U3 — MAIN / Blotter (P0–P1)
`cfo-001,007,008,010,011`, `cf-001,002,004`, `data-001..006`, `apar-001..003`, `form-102`  
Siết switch/tab + work panel + tGrid fill; bỏ soft-card sót.

### Wave U4 — Hub + GOV
`home-001`, `gov-001` (tab + ADR giữ matrix).

### Wave U5 — SYS form (P2, hẹp OK)
`sys-101..106`, `data-103` — chỉ Area/field ngang; không ép 2400.

### Wave U6 — ADR-FE-07 convert (ticket riêng)
`cfo-002,003,004,005,006,009,101,103`, `cf-003`, `gov-001`, `sys-102,104` — transpose → tGrid khi BA/engine đủ.

---

## 4. Đếm Status (sau generate)

| Status | Count |
|--------|-------|
| READY (GOLD) | 3 — cf-101, cfo-001, home-001 |
| DRAFT | 44 |
| PASS | 0 |

Sau mỗi màn refactor: agent cập nhật Status → PASS trong `uk-viewport-review.md` §5.

---

## 5. Rủi ro

- Batch >3 màn → lại “qua loa” (đã mắc).  
- Port Kinjiro green header → vi phạm `16`.  
- Gộp ADR-07 vào U2/U3 → scope nổ.

---

## CHANGELOG

- 2026-08-07 — Fleet review từ catalog + ảnh user.
