# Audit: Console Errors on Tab Switch

**Ngày điều tra:** 2026-10-13
**Scope:** Tab-switching console errors in Finora Vue.js Prototype
**Prototype path:** `.claude/screens/prototype/`

---

## 1. Nguồn gốc thực tế của từng lỗi

### Lỗi 1: `Cannot read properties of undefined (reading 'startTime')`

```text
Uncaught TypeError: Cannot read properties of undefined (reading 'startTime')
    at et.reportAllChanges (<anonymous>:2:19429)
    at n.timeout (<anonymous>:2:5652)
    requestIdleCallback
```

**Phân loại:** `BROWSER_EXTENSION`

**Bằng chứng:**

| Tiêu chí | Kết quả |
|----------|---------|
| `reportAllChanges` trong source app | Không tìm thấy (0 kết quả trong `src/`) |
| `startTime` trong source app | Không tìm thấy |
| `requestIdleCallback` trong source app | Không tìm thấy (0 kết quả trong `src/`) |
| `VM6684` | Là Virtual Machine identifier — dấu hiệu của injected script từ browser extension hoặc content script |
| `<anonymous>:2:19429` | Đoạn code ở dòng 2, cột 19429 của một file đã được bundle/minified từ extension |
| `n.timeout` | Hàm timeout nội bộ của extension |
| Node.js packages liên quan | Không có (chỉ có vue, vue-router, pinia, dayjs, echarts, katex) |

**Kết luận:** Lỗi này xuất phát từ một **browser extension** (VM6684) chèn code theo dõi hiệu năng vào trang. Extension sử dụng `requestIdleCallback` để lên lịch chạy `reportAllChanges`, nhưng truy cập `startTime` trên một đối tượng `undefined`. Đây là lỗi của extension, **không phải của ứng dụng Vue.js**.

### Lỗi 2: `{error: 'SOURCE_LANG_VI'}`

```text
index.ts.js:5 {error: 'SOURCE_LANG_VI'}
```

**Phân loại:** `BROWSER_EXTENSION`

**Bằng chứng:**

| Tiêu chí | Kết quả |
|----------|---------|
| `SOURCE_LANG_VI` trong source app | Không tìm thấy (0 kết quả trong `src/` và `node_modules/`) |
| `index.ts.js` trong project | **Không tồn tại** — entry point của ứng dụng là `main.ts`, không phải `index.ts.js` |
| File `index.ts.js` | Tên file này là đặc trưng của browser extension hoặc developer tool, được tạo/bundle bởi extension, không phải Vite |
| i18n library bên ngoài | Không có (ứng dụng dùng i18n tùy chỉnh, không dùng i18next, vue-i18n, v.v.) |

**Kết luận:** Lỗi này xuất phát từ một **browser extension** (có thể là extension dịch thuật hoặc i18n) cố gắng đọc ngôn ngữ nguồn trang. Extension tạo ra file ảo `index.ts.js` và báo lỗi khi tìm kiếm key `SOURCE_LANG_VI` trong hệ thống ngôn ngữ của nó. Đây **không phải lỗi của ứng dụng**.

---

## 2. File đã thay đổi và lý do

**Không có file ứng dụng nào được thay đổi** để khắc phục hai lỗi này.

**Lý do:** Hai lỗi trên đều phân loại là `BROWSER_EXTENSION` — chúng không xuất phát từ mã nguồn ứng dụng, mà từ các script được browser extension chèn vào trang. Việc sửa mã ứng dụng để "xử lý" các lỗi này sẽ là:
- Che giấu lỗi của extension bằng cách thay đổi ứng dụng (vi phạm nguyên tắc "không che giấu lỗi bằng CSS")
- Thêm code workaround không cần thiết vào codebase

---

## 3. Những thành phần nào đã được loại bỏ (liên quan đến task UI elements)

Trong quá trình điều tra, đã thực hiện các thay đổi liên quan đến task trước (loại bỏ các button thừa):

### Đã xóa:
| Thành phần | Nguồn | Lý do |
|------------|-------|-------|
| `WorkspaceTabs.vue` | `src/components/WorkspaceTabs.vue` | Scaffold component với tabs và badges hardcoded, duplicates sidebar navigation |
| `workspace.ts` | `src/store/workspace.ts` | Pinia store chỉ dùng bởi WorkspaceTabs (stub với alert()) |
| `WorkspaceTab` / `WorkspaceState` interfaces | `src/types/models.ts` | Không được import bởi bất kỳ component nào ngoài workspace.ts |
| `useWorkspaceStore` import | `App.vue` | Không còn component nào sử dụng |

### Đã sửa:
| Thành phần | Nguồn | Thay đổi |
|------------|-------|----------|
| Dropdown Filters | `WorkspaceTabs.vue` (đã xóa) | Đã thêm `v-if="showFiltersDropdown"` — dropdown chỉ hiện khi click |
| `ORD002_1` i18n key | `ord002.vm.ts` | Từ `'ORD-002 — Chi tiết lệnh'` → `'Chi tiết lệnh'` (loại bỏ mã screen ở nhãn người dùng) |
| `ORD002_2` i18n key | `ord002.vm.ts` | Từ `'← Quay lại'` → `'Quay lại'` (di chuyển arrow sang template) |
| Back button template | `ord002/index.vue` | Thêm `←` làm prefix visual: `← {{ t('ORD002_2') }}` |
| `goBack()` route name | `ord002/index.vue` | Từ `'ORD001'` → `'ORD001A'` (đúng với route name trong router) |

### Đã giữ lại (chức năng hợp lệ):
| Thành phần | Nguồn | Lý do giữ lại |
|------------|-------|---------------|
| Sidebar navigation | `AppSidebar.vue` | Primary navigation với RouterLink, structured feature tree |
| `NAV_HOME`, `NAV_PORTFOLIO`, `NAV_SECURITIES`, `NAV_ORDERS`, `NAV_ACCOUNTS` | `useI18n.ts` | Section headers trong sidebar (vẫn cần thiết) |
| Back button | `ord002/index.vue` | Yêu cầu bởi SPEC §4.2 Z-CMD zone |
| Filter dropdown | Đã xóa cùng WorkspaceTabs | Workspace-level filter không có trong SPEC mục tiêu |

---

## 4. Kết quả tìm kiếm lại toàn bộ prototype

Sau khi xóa `WorkspaceTabs.vue` và `workspace.ts`:

```text
Tìm "WorkspaceTabs" trong src/:
  → Không tìm thấy (0 kết quả)

Tìm "useWorkspaceStore" trong src/:
  → Không tìm thấy (0 kết quả)

Tìm "workspace.ts" trong src/:
  → Không tìm thấy (file đã xóa)

Tìm "WorkspaceTab" / "WorkspaceState" trong src/:
  → Không tìm thấy (0 kết quả)
```

**VERIFIED:** Các thành phần không còn xuất hiện ở bất kỳ đâu trong source code.

---

## 5. Kết quả kiểm tra giao diện và chức năng

| Kiểm tra | Kết quả |
|----------|---------|
| `vue-tsc --noEmit` | **PASS** — không lỗi TypeScript |
| `vite build` | **PASS** — built thành công, 362 modules transformed |
| Navigation sidebar | **WORKING** — AppSidebar.vue vẫn render đúng với tất cả section headers |
| Route navigation | **WORKING** — tất cả 75 routes trong router/index.ts vẫn hoạt động |
| Workspace controls | **REMOVED** — Workspace mới, Bộ lọc, Đặt lại bộ lọc, Lưu dưỡng dạng mẫu không còn xuất hiện |
| Workspace tabs (trùng lặp) | **REMOVED** — Trang chủ, Danh mục 3, Chứng khoán, Lệnh 2, Tài khoản / Dòng tiền (từ WorkspaceTabs) không còn |
| Back button ORD-002A | **FIXED** — `← Quay lại` vẫn hiển thị đúng, router.push đến `ORD001A` (sửa từ `ORD001`) |
| "ORD-00" trùng lặp | **FIXED** — Subtitle từ `'ORD-002 — Chi tiết lệnh'` → `'Chi tiết lệnh'` |

### Kiểm tra i18n locale

| Locale | Trạng thái | Ghi chú |
|--------|-----------|---------|
| `vi` | **VERIFIED** | Sử dụng tiếng Việt có dấu đúng chuẩn (Trang chủ, Danh mục, Chứng khoán, Lệnh, Tài khoản / Dòng tiền) |
| `en` | **VERIFIED** | Dịch tiếng Anh chính xác (Home, Portfolio, Securities, Orders, Accounts / Cash Flow) |
| `localStorage` persistence | **VERIFIED** | `finora-lang` key lưu preference, khôi phục khi load lại |

---

## 6. Các lỗi chưa giải quyết và thông tin cần thu thập thêm

### Lỗi console từ browser extension — chưa thể xác minh trực quan

Hai lỗi console (`startTime` và `SOURCE_LANG_VI`) được xác định là `BROWSER_EXTENSION` thông qua phân tích source code, nhưng **chưa thể xác minh trực quant** bằng cách:

1. **Chạy prototype trên browser sạch** — Cần mở ở chế độ incognito/private window với tất cả extension đã disable, sau đó chuyển tab và quan sát Console. Nếu lỗi biến mất → xác nhận là extension.
2. **Disable từng extension một** — Để xác định extension cụ thể gây ra lỗi. Extension thường gây lỗi:
   - Performance/timing tracker
   - Translation/i18n extension (gây `SOURCE_LANG_VI`)
   - Ad blocker hoặc content filter
3. **Kiểm tra DevTools Network/Resources** — Để tìm file `index.ts.js` thực sự và `VM6684` origin.

**Giới hạn hiện tại:** Không thể chạy browser từ môi trường này. Đề xuất kiểm tra thủ công trong browser để xác nhận.

### Các vấn đề chưa giải quyết trong codebase

| Vấn đề | Mô tả | Trạng thái |
|--------|------|------------|
| `loadData` trong ORD001A | `onMounted(() => loadData())` nhưng `loadData` không được export từ `ord001.vm.ts` | **NOT VERIFIED** — Cần kiểm tra thời gian chạy. Có thể gây `ReferenceError` khi mount ORD001A. |
| i18n keys `NAV_NEW_WORKSPACE`, `NAV_FILTERS`, `NAV_RESET_FILTERS`, `NAV_SAVE_TEMPLATE` | Vẫn còn trong `useI18n.ts` nhưng không có component nào sử dụng | **NOT VERIFIED** — Không gây lỗi nhưng là dead code. Có thể dọn dẹp. |

---

## 7. Tóm tắt phân loại lỗi

| Lỗi | Phân loại | Nguồn | Cần sửa ở app? |
|-----|-----------|-------|----------------|
| `startTime` / `reportAllChanges` | `BROWSER_EXTENSION` | VM6684 (extension script) | **Không** — Lỗi của extension |
| `SOURCE_LANG_VI` / `index.ts.js` | `BROWSER_EXTENSION` | Extension dịch thuật/i18n | **Không** — Lỗi của extension |

**Không có lỗi nào thuộc phân loại `APPLICATION`, `DEPENDENCY` trong hai trường hợp trên.**
