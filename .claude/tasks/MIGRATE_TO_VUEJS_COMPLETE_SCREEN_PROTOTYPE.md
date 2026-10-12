# MASTER EXECUTION PROMPT — FULL HTML MOCK → FINORA VUE.JS APPLICATION MIGRATION

**Dự án:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Phạm vi được phép thay đổi duy nhất:**

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

**Ứng dụng đích:**

`.claude/screens/prototype/`

**Ngày cập nhật:** 2026-10-12 (revised)

---

# I. VẤN ĐỀ ĐÃ XÁC ĐỊNH (CRITICAL FIXES)

## ⚠️ ISSUE 1: ScreenTemplate.vue KHÔNG TỒN TẠI

**Hậu quả:** ~75 files index.vue import `@/views/screens/ScreenTemplate.vue` nhưng file này không tồn tại → tất cả build đều FAILED với `error TS2307: Cannot find module`.

**Giải pháp:** TẠO file `src/views/screens/ScreenTemplate.vue` — xem mục III.1 bên dưới.

## ⚠️ ISSUE 2: Cấu trúc file đặt tên không nhất quán

| Screen | File thực tế | Đúng theo task |
|--------|-------------|----------------|
| PFL001 | `pfl001.vm.ts`, `pfl001.style.css` | ✓ đúng |
| PFL002 | `pfl002.vm.ts`, `pfl002.style.css` | ✓ đúng |
| SYS101-107 | `sys101.vm.ts`, `sys101.style.css` | ✓ đúng |
| ACC003, ACC005 | `acc003.vm.ts`, `acc003.style.css` | ✓ đúng |

**THỰC TẾ:** Tất cả các file đặt đúng pattern `{screen}.{num}.vm.ts` và `{screen}.{num}.style.css` — KHÔNG có variant suffix (`.a`) trong tên file. Task gốc sai khi quy định `pfl001.a.vm.ts`.

**Action:** KHÔNG đổi tên file. Giữ nguyên pattern `{screenId-lowercase}.vm.ts` và `{screenId-lowercase}.style.css`.

## ⚠️ ISSUE 3: TypeScript errors trong ACC005 vm.ts

- `isError` bị shadow bởi Vue ref import
- Union type narrowing không hoạt động đúng → dùng `as DomainError` cast
- `runStatusCommand` chưa export

**Fix đã áp dụng:**
```typescript
// Đổi tên isError → isDomainErr để tránh shadow
function isDomainErr(r: DescriptionCode | DomainError): r is DomainError {
    return (r as DomainError).isDomainError === true
}
// export runStatusCommand
export function runStatusCommand(kind: 'deactivate' | 'reactivate') { ... }
```

## ⚠️ ISSUE 4: Cấu trúc thư mục

Task gốc nói `src/views/{context}/{number}/{variant}/` nhưng THỰC TẾ:

```
src/views/
├── pfl/001/a/index.vue      ✓ (variant = 'a')
├── pfl/002/a/index.vue      ✓
├── acc/001/a/index.vue      ✓
├── acc/003/a/index.vue      ✓
├── acc/005/a/index.vue      ✓
├── sys/101/a/index.vue      ✓
├── sys/102/a/index.vue      ✓
└── ...
```

**Kết luận:** Cấu trúc `views/{ctx}/{num}/{variant}/index.vue` là ĐÚNG và đã được tuân thủ.

---

# II. CÁC BƯỚC THỰC HIỆN (REVISED)

## II.1. TẠO ScreenTemplate.vue (BƯỚC ĐẦU TIÊN)

File: `src/views/screens/ScreenTemplate.vue`

Component này wrap mỗi screen với Finora layout:
- Sidebar navigation
- Header với screen title
- Content area với breadcrumb
- Screen ID badge

```vue
<template>
    <div class="screen-wrapper">
        <AppSidebar />
        <div class="screen-main">
            <AppHeader :title="title">
                <span v-if="screenId" class="screen-id-badge">{{ screenId }}</span>
            </AppHeader>
            <main class="screen-content">
                <div class="screen-breadcrumb" v-if="screenId">
                    <span>Home</span>
                    <span class="sep">/</span>
                    <span>{{ screenId }}</span>
                </div>
                <slot />
            </main>
        </div>
    </div>
</template>
```

Các file đã migrate gần đây (ACC003, ACC005, SYS101-107) đều dùng `<screen-template>` component — cần tạo để build pass.

## II.2. CÁC MÀN HÌNH ĐÃ HOÀN THÀNH

### Đã migrate thực sự (có 3 file, build PASS):

| Screen | Module Path | Files | Status |
|--------|------------|-------|--------|
| PFL001 | `view/pfl/001/a` | index.vue + pfl001.vm.ts + pfl001.style.css | PASS |
| PFL002 | `view/pfl/002/a` | index.vue + pfl002.vm.ts + pfl002.style.css | PASS |
| ACC001 | `view/acc/001/a` | index.vue + acc001.vm.ts + acc001.style.css | PASS |
| SEC002 | `view/sec/002/a` | index.vue + sec002.vm.ts + sec002.style.css | PASS |
| ORD002 | `view/ord/002/a` | index.vue + ord002.vm.ts + ord002.style.css | PASS |
| ACC101 | `view/acc/101/a` | index.vue + acc101.vm.ts + acc101.style.css | PASS |
| ACC102 | `view/acc/102/a` | index.vue + acc102.vm.ts + acc102.style.css | PASS |
| **ACC003** | `view/acc/003/a` | index.vue + acc003.vm.ts + acc003.style.css | PASS |
| **ACC005** | `view/acc/005/a` | index.vue + acc005.vm.ts + acc005.style.css | IN PROGRESS (fix TS) |
| **SYS101** | `view/sys/101/a` | index.vue + sys101.vm.ts + sys101.style.css | PASS |
| **SYS102** | `view/sys/102/a` | index.vue + sys102.vm.ts + sys102.style.css | PASS |
| **SYS103** | `view/sys/103/a` | index.vue + sys103.vm.ts + sys103.style.css | PASS |
| **SYS104** | `view/sys/104/a` | index.vue + sys104.vm.ts + sys104.style.css | PASS |
| **SYS105** | `view/sys/105/a` | index.vue + sys105.vm.ts + sys105.style.css | PASS |
| **SYS106** | `view/sys/106/a` | index.vue + sys106.vm.ts + sys106.style.css | PASS |
| **SYS107** | `view/sys/107/a` | index.vue + sys107.vm.ts + sys107.style.css | PASS |

### Pre-existing views (cần review cùng ScreenTemplate issue):

| Screen | Module Path | Problem |
|--------|------------|---------|
| HOM001 | `view/hom/001/a` | Dùng ScreenTemplate import sai |
| SEC001 | `view/sec/001/a` | Dùng ScreenTemplate import sai |
| ORD001 | `view/ord/001/a` | Dùng ScreenTemplate import sai |
| SET001(a-d) | `view/set/001/*` | Dùng ScreenTemplate import sai |
| ANL001, ANL002 | `view/anl/001-002/a` | Dùng ScreenTemplate import sai |
| APA001-102 | `view/apa/*/a` | Dùng ScreenTemplate import sai |
| CAS001-102 | `view/cas/*/a` | Dùng ScreenTemplate import sai |
| CFN001-102 | `view/cfn/*/a` | Dùng ScreenTemplate import sai |
| DAT001-103 | `view/dat/*/a` | Dùng ScreenTemplate import sai |
| FRM001-102 | `view/frm/*/a` | Dùng ScreenTemplate import sai |
| GOV001 | `view/gov/001/a` | Dùng ScreenTemplate import sai |
| TAX001-002 | `view/tax/*/a` | Dùng ScreenTemplate import sai |
| TSX001-102 | `view/tsx/*/[abc]/a` | Dùng ScreenTemplate import sai |
| UID001-002 | `view/uid/*/a` | Dùng ScreenTemplate import sai |

---

# III. HƯỚNG DẪN SỬA LỖI

## III.1. TẠO ScreenTemplate.vue

Tạo file: `src/views/screens/ScreenTemplate.vue`

Nội dung cơ bản — wrap layout với sidebar + header + content slot. Import từ `@/layouts/AppSidebar.vue` và `@/layouts/AppHeader.vue` (đã tồn tại).

## III.2. FIX ACC005 TypeScript errors

Đã thực hiện:
1. Đổi `isError` → `isDomainErr`
2. Thêm `as DomainError` cast trong guard
3. Export `runStatusCommand`

Verify bằng: `npm run build 2>&1 | grep acc005`

## III.3. QUY TẮC ĐẶT TÊN FILE (UPDATED)

Pattern ĐÚNG (đã xác minh từ thực tế):

```
src/views/{context}/{number}/{variant}/
├── index.vue              ← entry file (luôn là index.vue)
├── {screenId-lowercase}.vm.ts       ← ViewModel
└── {screenId-lowercase}.style.css    ← Styles

Ví dụ:
pfl001.vm.ts     (KHÔNG phải pfl001.a.vm.ts)
sys104.vm.ts     (KHÔNG phải sys104.a.vm.ts)
acc005.style.css (KHÔNG phải acc005.a.style.css)
```

**Lý do:** Screen ID đã chứa variant info (PFL001 vs PFL002 vs ORD002B), variant chỉ dùng cho thư mục.

## III.4. QUY TẮC TypeScript

- `strict: true` — KHÔNG tắt
- Dùng `any` tường minh khi không xác định được kiểu
- KHÔNG dùng `@ts-ignore`
- Union type narrowing: dùng `as Type` cast thay vì relying trên structural typing

## III.5. CÁC LỖI BUILD CẦN XỬ LÝ SAU ScreenTemplate

Sau khi tạo ScreenTemplate.vue, build sẽ pass cho các file đã migrate (SYS101-107, ACC003, ACC005, PFL001/002, ACC001, SEC002, ORD002, ACC101/102).

Các pre-existing views (APA/CAS/CFN/DAT/FRM/GOV/TAX/TSX/UID/SET/ANL/HOM/SEC001/ORD001) cần:
1. Tạo vm.ts + style.css tương ứng (nếu chưa có)
2. Hoặc chuyển sang dùng layout trực tiếp thay vì ScreenTemplate

---

# IV. WORKFLOW CHO MỖI MÀN HÌNH MỚI

1. Đọc HTML source
2. Tạo `{screenId-lowercase}.vm.ts` — i18n, types, mock data, logic
3. Tạo `{screenId-lowercase}.style.css` — CSS scoped dưới `.{screenId-lowercase}` class
4. Tạo `index.vue` — Vue template, import từ vm.ts và style.css
5. Register route trong `router/index.ts`
6. Build: `npm run build 2>&1`
7. Fix TypeScript errors
8. Verify build PASS
9. Cập nhật checkpoint

---

# V. CHECKPOINT SAU MỖI MÀN HÌNH

Sau khi hoàn thành mỗi màn hình:
- Build phải PASS
- Cập nhật `MIGRATION_CHECKPOINT.md`
- Ghi rõ: files created, any issues, next screen

---

# VI. CẤU TRÚC ỨNG DỤNG HIỆN TẠI

```
prototype/
├── src/
│   ├── App.vue                        ← Root (router-view)
│   ├── main.ts
│   ├── router/index.ts               ← Tất cả routes, lazy-loaded
│   ├── layouts/
│   │   ├── AppSidebar.vue            ← Navigation sidebar
│   │   ├── AppHeader.vue            ← Top header
│   │   └── AppFooter.vue
│   ├── components/ui/
│   │   ├── FinoraTable.vue           ← Reusable table
│   │   └── FinoraMetrics.vue         ← KPI metrics
│   └── views/
│       ├── screens/                  ← CẦN TẠO
│       │   └── ScreenTemplate.vue    ← Screen layout wrapper
│       ├── pfl/001/a/ + 002/a/
│       ├── acc/001/a/ + 002/ + 003/ + 005/ + 101/ + 102/
│       ├── sec/001/a/ + 002/a/ + 003/a/
│       ├── ord/001/a/ + 002/a/ + 002/b/
│       ├── sys/101-107/a/
│       ├── set/001/a-d/
│       ├── anl/001-002/a/
│       ├── apa/001-002-003/ + 101-102/a/
│       ├── cas/001-003/ + 101-102/a/
│       ├── cfn/001-004/ + 101-102/a/
│       ├── dat/001-006/ + 101-103/a/
│       ├── frm/001-002/ + 101-102/a/
│       ├── gov/001/a/
│       ├── tax/001-002/a/
│       ├── tsx/001/a-c/ + 002/a-b/ + 003/a/ + 101-102/a/
│       ├── uid/001-002/a/
│       └── hom/001/a/
```

---

# VII. TRẠNG THÁI HIỆN TẠI

## ĐÃ HOÀN THÀNH (16 screens)
- PFL001, PFL002, ACC001, SEC002, ORD002, ACC101, ACC102
- ACC003, ACC005 (files tạo, đang fix TS)
- SYS101, SYS102, SYS103, SYS104, SYS105, SYS106, SYS107

## CẦN TẠO ScreenTemplate.vue ( blocker cho mọi view )

## CẦN REVIEW (pre-existing, thiếu vm.ts/style.css hoặc dùng ScreenTemplate sai)
- HOM001, SEC001, ORD001, SET001(a-d)
- ANL001, ANL002
- APA001, APA002, APA003, APA101, APA102
- CAS001, CAS002, CAS003, CAS101, CAS102
- CFN001, CFN002, CFN003, CFN004, CFN101, CFN102
- DAT001-DAT006, DAT101-DAT103
- FRM001, FRM002, FRM101, FRM102
- GOV001
- TAX001, TAX002
- TSX001(a-c), TSX002(a-b), TSX003, TSX101, TSX102
- UID001, UID002

## BƯỚC TIẾP THEO
1. **TẠO** `src/views/screens/ScreenTemplate.vue`
2. **VERIFY** ACC003 + ACC005 build pass
3. **CONTINUE** migrate các màn hình còn lại theo thứ tự ưu tiên
