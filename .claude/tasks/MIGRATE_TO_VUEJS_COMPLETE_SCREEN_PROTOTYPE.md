# MASTER TASK — CHUYỂN ĐỔI HTML MOCK SANG VUE.JS APPLICATION

## MỤC TIÊU NHIỆM VỤ

Nghiên cứu toàn bộ HTML mock và artifact thiết kế trong `.claude\screens`; tái thiết kế theo Finora; chuyển đổi và hợp nhất **tất cả màn hình** vào một Vue.js application duy nhất trong `prototype`; dùng thư viện Vue có sẵn để hạn chế CSS tự viết; kiểm thử; sau khi có bản thay thế đạt yêu cầu mới xóa HTML mock cũ.

**Không phải** nhiệm vụ chỉ thống kê màn hình, lập kế hoạch, tạo báo cáo hoặc chuyển vài trang demo. Đây là migration thực sự.

---

## 1. PHẠM VI VÀ RÀNG BUỘC

### 1.1. Thư mục duy nhất được phép thay đổi

```
C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens
```

### 1.2. Các đường dẫn quan trọng

| Mục đích | Đường dẫn |
|-----------|------------|
| Ứng dụng Vue.js đích | `.claude\screens\prototype` |
| Vue views (migrate vào đây) | `.claude\screens\prototype\src\views` |
| Template Finora chuẩn | `.claude\screens\template\finora_portfolio_all_tabs_prototype_v3.html` |
| HTML mock nguồn | `.claude\screens\{CONTEXT}\{NUMBER}\{VARIANT}\{file}.html` |
| Checkpoint | `.claude\screens\prototype\MIGRATION_CHECKPOINT.md` |

### 1.3. Context directories có HTML

```
ACC, APA, ANL, CAS, CFN, DAT, FRM, GOV, HOM, ORD, PFL, SEC, SET, SYS, TAX, TSX, UID
```

### 1.4. Những việc BỊ CẤM

1. **Không đọc hoặc khảo sát code production.**
2. **Không truy tìm** `uk.fn`, backend, API thật, database hoặc cấu hình ứng dụng chính.
3. **Không chỉnh sửa** bất kỳ file nào ngoài `.claude\screens`.
4. **Không tạo** ứng dụng thứ hai ở thư mục gốc repository hoặc nơi khác.
5. **Không tự ý cập nhật** dependency hoặc ghi ra ngoài phạm vi.
6. **Không tự bịa** nghiệp vụ, công thức tài chính, Screen ID hoặc mapping.
7. **Không tuyên bố** đã tích hợp vào production khi chỉ mới có mock application.

---

## 2. CẤU TRÚC FILE MỖI MÀN HÌNH (3-FILE PATTERN)

### 2.1. Pattern bắt buộc

Mỗi màn hình phải có 3 files trong cùng thư mục:

```
view/pfl/001/a/
├── pfl001.vue         ← Template (Vue component)
├── pfl001.vm.ts      ← ViewModel (logic, i18n, types, mock data)
└── pfl001.style.css  ← Styles (từ HTML source)
```

### 2.2. File pattern chi tiết

| File | Mục đích | Nội dung |
|------|-----------|----------|
| `{screen}.vue` | Template | Vue template syntax, imports từ .vm.ts |
| `{screen}.vm.ts` | ViewModel | TypeScript types, i18n, mock data, functions, state |
| `{screen}.style.css` | Styles | CSS thuần từ HTML source |

### 2.3. Ví dụ tên file

| Screen ID | Tên file Vue | Tên file VM | Tên file CSS |
|-----------|--------------|-------------|---------------|
| PFL001 | `pfl001.vue` | `pfl001.vm.ts` | `pfl001.style.css` |
| SEC001 | `sec001.vue` | `sec001.vm.ts` | `sec001.style.css` |
| ACC001A | `acc001a.vue` | `acc001a.vm.ts` | `acc001a.style.css` |

---

## 3. CÁCH ĐỌC HTML SOURCE

### 3.1. Tìm HTML source

```bash
# Ví dụ: tìm PFL001
ls .claude/screens/PFL/001/a/*.html
# → pfl-001.html

# Ví dụ: tìm SYS105
ls .claude/screens/SYS/105/a/*.html
# → sys-105.html
```

### 3.2. Cấu trúc HTML source

Mỗi HTML file chứa:

```html
<head>
<style>
    /* CSS Variables */
    :root { --uk-app-primary: #2563eb; ... }
    /* CSS Classes - copy to .style.css */
</style>
</head>
<body>
    <!-- HTML Structure -->
</body>
<script>
    // LAYER 1: I18N
    var i18nData = { vi: {...}, en: {...} }
    
    // LAYER 2: Domain Data Source (Mock)
    var DomainDataSource = { getPortfolioList() {...}, ... }
    
    // LAYER 3: Dialog Service
    var DialogService = { showCreateModal() {...}, ... }
    
    // LAYER 4: Screen Controller
    function viewPortfolio(id) {...}
</script>
```

### 3.3. Trích xuất i18n

Copy `i18nData` object vào `.vm.ts`:

```typescript
export const i18n = {
    vi: {
        'KEY_1': 'Giá trị Tiếng Việt',
        'KEY_2': 'Giá trị 2',
    },
    en: {
        'KEY_1': 'English Value',
        'KEY_2': 'Value 2',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}
```

### 3.4. Trích xuất Mock Data

```typescript
export interface Portfolio {
    id: string
    name: string
    value: number
    pl: number
    plPercent: number
    positions: number
    status: 'ACTIVE' | 'INACTIVE'
}

export function getPortfolioList(): Portfolio[] {
    return [
        { id: 'pfl-001', name: 'Danh mục chính', value: 150000000, pl: 15000000, ... },
        ...
    ]
}
```

### 3.5. Trích xuất Styles

Copy CSS từ `<style>` block trong HTML vào `.style.css`:

```css
/* Copy nguyên CSS từ HTML source */
.kpi-strip {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: var(--uk-app-gap);
}

/* Giữ nguyên CSS variables */
:root {
    --uk-app-primary: #2563eb;
    --uk-app-success: #16a34a;
    ...
}
```

---

## 4. QUY TẮC SCREEN ID, MODULE PATH VÀ URL ROUTE

### 4.1. Screen ID

**Định dạng bắt buộc:** `{CONTEXT}{NUMBER}{SECTION}` (không dấu gạch ngang, có section)

### 4.2. Module Path

**Quy ước:** `view/{context}/{number}/{variant}`

| Screen ID | Module Path | URL Route |
|-----------|-------------|-----------|
| `PFL001` | `view/pfl/001/a` | `/view/pfl/001/a` |
| `SYS101` | `view/sys/101/a` | `/view/sys/101/a` |
| `ACC002B` | `view/acc/002/b` | `/view/acc/002/b` |

### 4.3. Tên file Vue

**Pattern:** `{screen}.vue` (lowercase)

| Screen ID | Tên file |
|-----------|----------|
| `PFL001` | `pfl001.vue` |
| `SEC001` | `sec001.vue` |
| `ACC002B` | `acc002b.vue` |

### 4.4. Cập nhật Router

Khi tạo view mới, thêm vào `router/index.ts`:

```typescript
// Dynamic import
const PFL001 = () => import('@/views/pfl/001/a/pfl001.vue')

// Route
{ 
    path: '/view/pfl/001/a', 
    name: 'PFL001', 
    component: PFL001, 
    meta: { requiresAuth: true, screenId: 'PFL001' } 
}
```

---

## 5. CÁC THÀNH PHẦN CẦN SỬ DỤNG

### 5.1. ScreenTemplate

Component base cho mọi screen:

```vue
<template>
    <screen-template screen-id="PFL001" :title="t('TITLE_KEY')">
        <!-- Content here -->
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
</script>
```

### 5.2. CSS Variables từ HTML

Luôn sử dụng CSS variables định nghĩa trong HTML:

```css
--uk-app-primary
--uk-app-success
--uk-app-danger
--uk-app-warning
--uk-app-canvas
--uk-app-surface
--uk-app-border
--uk-app-text
--uk-app-text-muted
--uk-app-radius-lg
--uk-app-radius-sm
```

---

## 6. QUY TRÌNH MIGRATE TỪNG MÀN HÌNH

### Bước 1: Đọc HTML source
```bash
cat .claude/screens/{CONTEXT}/{NUMBER}/{VARIANT}/{file}.html
```

### Bước 2: Tạo 3 files
```bash
# Tạo thư mục nếu chưa có
mkdir -p view/{context}/{number}/{variant}

# Tạo 3 files
touch {screen}.vue {screen}.vm.ts {screen}.style.css
```

### Bước 3: Viết content

1. **.vm.ts**: Copy i18n, types, mock data, functions
2. **.style.css**: Copy CSS từ HTML
3. **.vue**: Viết template sử dụng i18n và mock data

### Bước 4: Cập nhật router
Thêm dynamic import và route mới vào `router/index.ts`

### Bước 5: Kiểm tra build
```bash
cd .claude/screens/prototype
npm run build
```

---

## 7. CHECKPOINT VÀ HANDOFF

### 7.1. Checkpoint file

`.claude\screens\prototype\MIGRATION_CHECKPOINT.md`

### 7.2. Cập nhật checkpoint khi

- Bắt đầu phiên mới
- Kết thúc phiên làm việc
- Hoàn thành 1+ screens
- Gặp blocker

### 7.3. Nội dung checkpoint

```markdown
## Trạng thái tổng thể
**STATUS: IN_PROGRESS / COMPLETE / BLOCKED**

## Inventory
- Tổng số HTML: ~
- Tổng số Screen ID đã xác minh: ~
- Đã triển khai: ~
- Chưa bắt đầu: ~

## Danh sách đã hoàn thành
| Screen ID | Module Path | Status |
|-----------|-------------|--------|
| PFL001 | view/pfl/001/a | PASS |

## Bước tiếp theo
1. Đọc PFL/002/a/pfl-002.html
2. Tạo pfl002.vue, pfl002.vm.ts, pfl002.style.css
3. Cập nhật router
4. Build và test
```

---

## 8. TIÊU CHÍ NGHIỆM THU

### 8.1. Mỗi screen phải có

- [ ] 3 files đúng pattern
- [ ] i18n vi/en đầy đủ
- [ ] TypeScript types đúng
- [ ] Mock data từ HTML source
- [ ] CSS từ HTML source
- [ ] Router updated
- [ ] Build thành công
- [ ] Template hoạt động

### 8.2. Trạng thái kiểm thử

| Status | Ý nghĩa |
|--------|---------|
| `PASS` | Có bằng chứng đạt tiêu chí |
| `FAIL` | Đã kiểm tra và phát hiện lỗi |
| `BLOCKED` | Có blocker xác định được |
| `NOT TESTED` | Chưa thực hiện kiểm tra |

---

## 9. DANH SÁCH SCREENS CẦN MIGRATE

### Đã hoàn thành

| Screen ID | HTML Source | Status |
|-----------|-------------|--------|
| PFL001 | PFL/001/a/pfl-001.html | ✅ PASS |
| SEC001 | SEC/001/a/sec-001.html | ✅ PASS |
| ORD001 | ORD/001/a/ord-001.html | ✅ PASS |

### Cần migrate (ưu tiên theo thứ tự)

1. PFL002 - Chi tiết danh mục
2. HOM001 - Trang chủ
3. ACC001 - Chi tiết dòng tiền
4. SEC002 - Chi tiết chứng khoán
5. ORD002 - Chi tiết lệnh
6. ACC101 - Số dư tài khoản
7. ACC102 - Chi tiết tài khoản
8. SYS101 - System config
9. ... (còn ~65 screens nữa)

### Kiểm tra screens còn lại

```bash
# Đếm tổng HTML
find .claude/screens -name "*.html" | wc -l

# Liệt kê theo context
ls .claude/screens/PFL/*/a/*.html
ls .claude/screens/SEC/*/a/*.html
```

---

## 10. HƯỚNG DẪN KHI TIẾP TỤC

### Khi bắt đầu lại

1. Đọc file này (`MIGRATE_TO_VUEJS_COMPLETE_SCREEN_PROTOTYPE.md`)
2. Đọc checkpoint (`MIGRATION_CHECKPOINT.md`)
3. Kiểm tra HTML source tiếp theo
4. Tạo 3 files theo pattern
5. Cập nhật router
6. Build và test
7. Cập nhật checkpoint

### Khi gặp lỗi

1. Đọc lỗi từ `npm run build`
2. Fix TypeScript errors (unused variables, type mismatches)
3. Build lại
4. Nếu không fix được, ghi vào checkpoint và tiếp tục screen khác

---

## 11. LỆNH THỰC THI

```bash
# Di chuyển vào thư mục prototype
cd .claude/screens/prototype

# Chạy build
npm run build

# Chạy dev server
npm run dev

# Đếm HTML files
find ../ -name "*.html" -type f | wc -l
```

---

**Cập nhật lần cuối:** 2026-10-12
**Checkpoint:** `.claude\screens\prototype\MIGRATION_CHECKPOINT.md`
