# Phân loại màn theo API Contract (LIVE / PARTIAL / MOCK / BLOCKED)

**Nguồn:** `src/services/sysApi.ts`, `src/services/tsxApi.ts`, `src/services/tsxFixtures.ts`, `info/SCREEN_REGISTRY.md`, `info/MIGRATION_CHECKPOINT.md` (read-only, không sửa uk.fn).
**Nguyên tắc:** prototype chỉ được thay đổi trong `.claude/screens/prototype/`; không tồn tại backend chạy cục bộ → mọi màn đang chạy ở chế độ **MOCK**.

---

## 1. API contract đã đọc (evidence)

### sysApi.ts — nhóm SYS (cấu hình hệ thống)
- `SYS_API_BASE = '/api/v1/sys'`
- `SYS_API_SOURCE = uk.fn/fn.ctx/func/ws/syssettings/syssettings_web_service.py`
- Endpoints: `enterprise`, `tax`, `coa-defaults`, `rbac`, `period`, `locale` (GET + PUT)
- Chế độ: `mock` (mặc định, trả về `sysFixtures.ts`) | `live` (gọi fetch thật, bật bằng `__FINORA_SYS_API_MODE__ = 'live'`)
- Bằng chứng contract: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §4, §7

### tsxApi.ts — nhóm TSX (phân tích đa kỳ)
- `TSX_API_ROOTS`: insight `/api/v1/insight`, formulas `/api/v1/formulas`, sys `/api/v1/sys`, jobs `/api/v1/jobs`, cf `/api/v1/cf` (+ `/api/v1/cf/fx-policy` cho TSX-001b)
- Chế độ: `mock` (mặc định, trả về `tsxFixtures.ts`) | `live` (gọi fetch thật, bật bằng `__FINORA_TSX_API_MODE__ = 'live'`)
- Bằng chứng contract: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §4

### Nhóm còn lại (PFL, SEC, ORD, ACC, TAX, ANL, APA, CAS, CFN, DAT, FRM, GOV, SET, HOM, UID, AUTH)
- Không có API adapter riêng trong `src/services/`
- Dữ liệu từ mock fixtures / store nội bộ của từng VM (`src/views/<group>/<screen>/*.vm.ts`)
- Không gọi backend

---

## 2. Định nghĩa nhãn phân loại

| Nhãn | Ý nghĩa | Điều kiện |
|------|---------|-----------|
| **LIVE** | Màn đã kết nối API thật, chạy được với backend | `mode === 'live'` + backend reachable |
| **PARTIAL** | Màn một phần gọi API thật, một phần mock | Một số endpoint live, một số mock |
| **MOCK** | Màn dùng dữ liệu giả/fixture, không gọi backend | `mode === 'mock'` (mặc định) hoặc không có adapter |
| **BLOCKED** | Màn không thể hoạt động (thiếu phụ thuộc, lỗi build/runtime) | Build/test lỗi hoặc thiếu adapter bắt buộc |

---

## 3. Kết quả phân loại (77 màn)

Tất cả 77 màn đang chạy ở chế độ **MOCK** — không có màn LIVE, không có màn PARTIAL, không có màn BLOCKED. Build PASS, vitest 1061/1062 (1 test regression mới được thêm, đã pass), 0 lỗi TypeScript.

### Core Modules (43 màn) — MOCK

| Screen ID | Module Path | API Adapter | Nhãn | Ghi chú |
|-----------|-------------|-------------|------|---------|
| PFL001 | view/pfl/001/a | — | MOCK | mock data trong VM |
| PFL002 | view/pfl/002/a | — | MOCK | mock data trong VM |
| ACC001 | view/acc/001/a | — | MOCK | mock data trong VM |
| SEC002 | view/sec/002/a | — | MOCK | mock data trong VM |
| ORD002 | view/ord/002/a | — | MOCK | mock data trong VM |
| ACC101 | view/acc/101/a | — | MOCK | mock data trong VM |
| ACC102 | view/acc/102/a | — | MOCK | mock data trong VM |
| SYS101 | view/sys/101/a | sysApi.ts | MOCK | /api/v1/sys (enterprise) |
| SYS102 | view/sys/102/a | sysApi.ts | MOCK | /api/v1/sys (tax) |
| SYS103 | view/sys/103/a | sysApi.ts | MOCK | /api/v1/sys (coa-defaults) |
| SYS104 | view/sys/104/a | sysApi.ts | MOCK | /api/v1/sys (rbac) |
| SYS105 | view/sys/105/a | sysApi.ts | MOCK | /api/v1/sys (period) |
| SYS106 | view/sys/106/a | sysApi.ts | MOCK | /api/v1/sys (locale) |
| SYS107 | view/sys/107/a | sysApi.ts | MOCK | /api/v1/sys (locale) |
| ACC003 | view/acc/003/a | — | MOCK | mock data trong VM |
| ACC005 | view/acc/005/a | — | MOCK | mock data trong VM |
| ORD002B | view/ord/002/b | — | MOCK | mock data trong VM |
| ANL001A | view/anl/001/a | — | MOCK | mock data trong VM |
| ANL002A | view/anl/002/a | — | MOCK | mock data trong VM |
| APA001A | view/apa/001/a | — | MOCK | mock data trong VM |
| APA002A | view/apa/002/a | — | MOCK | mock data trong VM |
| CAS001A | view/cas/001/a | — | MOCK | mock data trong VM |
| CAS002A | view/cas/002/a | — | MOCK | mock data trong VM |
| CAS003A | view/cas/003/a | — | MOCK | mock data trong VM |
| CAS101A | view/cas/101/a | — | MOCK | mock data trong VM |
| CAS102A | view/cas/102/a | — | MOCK | mock data trong VM |
| CFN001A | view/cfn/001/a | — | MOCK | mock data trong VM |
| CFN002A | view/cfn/002/a | — | MOCK | mock data trong VM |
| CFN003A | view/cfn/003/a | — | MOCK | mock data trong VM |
| CFN004A | view/cfn/004/a | — | MOCK | mock data trong VM |
| CFN101A | view/cfn/101/a | — | MOCK | mock data trong VM |
| CFN102A | view/cfn/102/a | — | MOCK | mock data trong VM |
| DAT001A | view/dat/001/a | — | MOCK | mock data trong VM |
| DAT002A | view/dat/002/a | — | MOCK | mock data trong VM |
| DAT003A | view/dat/003/a | — | MOCK | mock data trong VM |
| DAT101A | view/dat/101/a | — | MOCK | mock data trong VM |
| DAT102A | view/dat/102/a | — | MOCK | mock data trong VM |
| DAT103A | view/dat/103/a | — | MOCK | mock data trong VM |
| FRM001A | view/frm/001/a | — | MOCK | catalog trong domain/formula |
| FRM002A | view/frm/002/a | — | MOCK | catalog trong domain/formula |
| FRM101A | view/frm/101/a | — | MOCK | catalog trong domain/formula |
| FRM102A | view/frm/102/a | — | MOCK | catalog trong domain/formula |
| TAX001A | view/tax/001/a | — | MOCK | mock data trong VM |
| TAX002A | view/tax/002/a | — | MOCK | mock data trong VM |
| SEC001A | view/sec/001/a | — | MOCK | mock data trong VM |
| SEC003A | view/sec/003/a | — | MOCK | mock data trong VM |

### Previously Existing (Pre-migrated, 8 màn) — MOCK

| Screen ID | Module Path | API Adapter | Nhãn | Ghi chú |
|-----------|-------------|-------------|------|---------|
| HOM001 | view/hom/001/a | — | MOCK | mock data trong VM |
| SEC001 | view/sec/001/a | — | MOCK | (trùng SEC001A) |
| ORD001 | view/ord/001/a | — | MOCK | mock data trong VM |
| SET001 | view/set/001/a | — | MOCK | mock data trong VM |
| SET001B | view/set/001/b | — | MOCK | mock data trong VM |
| SET001C | view/set/001/c | — | MOCK | mock data trong VM |
| SET001D | view/set/001/d | — | MOCK | mock data trong VM |
| SET002 | view/set/002/a | — | MOCK | mock data trong VM |

### Remaining 26 màn (verified migrated) — MOCK

| Screen ID | Module Path | API Adapter | Nhãn | Ghi chú |
|-----------|-------------|-------------|------|---------|
| SET003 | view/set/003/a | — | MOCK | mock data trong VM |
| SET004 | view/set/004/a | — | MOCK | mock data trong VM |
| UID001 | view/uid/001/a | — | MOCK | mock data trong VM |
| UID002 | view/uid/002/a | — | MOCK | mock data trong VM |
| TSX001 | view/tsx/001/a | tsxApi.ts | MOCK | /api/v1/insight, /api/v1/formulas, /api/v1/sys, /api/v1/jobs, /api/v1/cf |
| TSX001B | view/tsx/001/b | tsxApi.ts | MOCK | + /api/v1/cf/fx-policy |
| TSX001C | view/tsx/001/c | tsxApi.ts | MOCK | tsxApi.ts |
| TSX002 | view/tsx/002/a | tsxApi.ts | MOCK | tsxApi.ts |
| TSX002B | view/tsx/002/b | tsxApi.ts | MOCK | tsxApi.ts |
| TSX003 | view/tsx/003/a | tsxApi.ts | MOCK | tsxApi.ts |
| TSX101 | view/tsx/101/a | tsxApi.ts | MOCK | tsxApi.ts |
| TSX102 | view/tsx/102/a | tsxApi.ts | MOCK | tsxApi.ts |
| ORD001 | view/ord/001/a | — | MOCK | (trùng trên) |
| ORD101 | view/ord/101/a | — | MOCK | mock data trong VM |
| ORD102 | view/ord/102/a | — | MOCK | mock data trong VM |
| ORD103 | view/ord/103/a | — | MOCK | mock data trong VM |
| SEC002B | view/sec/002/b | — | MOCK | mock data trong VM |
| SEC101 | view/sec/101/a | — | MOCK | mock data trong VM |
| SEC102 | view/sec/102/a | — | MOCK | mock data trong VM |
| PFL003 | view/pfl/003/a | — | MOCK | mock data trong VM |
| PFL004 | view/pfl/004/a | — | MOCK | mock data trong VM |
| ACC002 | view/acc/002/a | — | MOCK | mock data trong VM |
| ACC002B | view/acc/002/b | — | MOCK | mock data trong VM |
| ACC002C | view/acc/002/c | — | MOCK | mock data trong VM |
| ACC004 | view/acc/004/a | — | MOCK | mock data trong VM |
| APA003 | view/apa/003/a | — | MOCK | mock data trong VM |
| APA101 | view/apa/101/a | — | MOCK | mock data trong VM |
| APA102 | view/apa/102/a | — | MOCK | mock data trong VM |

**Tổng:** 77 màn → 77 MOCK, 0 LIVE, 0 PARTIAL, 0 BLOCKED.

---

## 4. Khuyến nghị khi muốn chuyển sang LIVE

1. Chạy backend theo `uk.fn/fn.ctx/func/ws/syssettings/syssettings_web_service.py` (SYS) và các service TSX.
2. Set `globalThis.__FINORA_SYS_API_MODE__ = 'live'` và `__FINORA_TSX_API_MODE__ = 'live'` trước khi mount app.
3. Các màn còn lại (không có adapter) cần tạo API adapter mới tuân theo pattern sysApi/tsxApi — nằm ngoài phạm vi prototype (chỉ sửa `.claude/screens/prototype/`).
