# T07: UI CONSISTENCY — 80 VIEWS (RỦI RO THẤP - UI/UX)

**Độ khó:** ⭐⭐⭐ Trung bình
**Thời gian:** 60-90 phút
**Mục tiêu:** Thống nhất style, spacing, color, typography cho 80 views.

---

## BỨC TRANH HIỆN TẠI

Mỗi view tự viết CSS → inconsistency. Cần thống nhất:

| Token | Giá trị chuẩn | Apply |
|-------|---------------|-------|
| Primary color | `#2563eb` | Tất cả button primary |
| Success | `#10b981` | Status COMPLETED, VERIFIED |
| Warning | `#f59e0b` | Status PENDING, PARTIALLY |
| Danger | `#ef4444` | Status FAILED, REJECTED |
| Border | `#e5e7eb` | Card, table border |
| Bg hover | `#f9fafb` | Row hover, card hover |
| Radius | `8px` | Card, button |
| Shadow | `0 1px 2px rgba(0,0,0,0.04)` | Card |
| Font (UI) | system-ui, -apple-system | Body |
| Font (mono) | ui-monospace, SFMono-Regular | ID, code |

## FILE CSS CHUNG

Tạo file `src/assets/css/tokens.css`:

```css
:root {
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  --color-gray-50: #f9fafb;
  --color-gray-100: #f3f4f6;
  --color-gray-200: #e5e7eb;
  --color-gray-300: #d1d5db;
  --color-gray-500: #6b7280;
  --color-gray-700: #374151;
  --color-gray-900: #111827;
  
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.04);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.07);
  
  --font-sans: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
```

## BƯỚC 1: Tạo file tokens.css

```bash
cd .claude\screens\prototype
mkdir -p src\assets\css
# Tạo file với content ở trên
```

Import trong `src/main.ts`:
```typescript
import './assets/css/tokens.css'
```

## BƯỚC 2: Tìm hardcoded colors

```bash
cd .claude\screens\prototype
grep -rn "background.*#\|color.*#\|border.*#" src\views\ --include="*.vue" 2>/dev/null | wc -l
```

## BƯỚC 3: Replace hardcoded → CSS variables

Với mỗi file:
- `#2563eb` → `var(--color-primary)`
- `#10b981` → `var(--color-success)`
- ... etc

KHÔNG đổi sang màu khác. CHỈ thay hardcode bằng var.

## BƯỚC 4: Thống nhất spacing

Pattern:
- Padding card: `16px`
- Padding toolbar: `12px 16px`
- Gap: `12px` (small), `16px` (medium)
- Table cell padding: `10px 12px`

## BƯỚC 5: Thống nhất typography

- Heading 1: `24px / 600`
- Heading 2: `18px / 600`
- Heading 3: `16px / 600`
- Body: `14px / 400`
- Small: `12px / 400`
- Mono: `font-family: var(--font-mono)`

## BƯỚC 6: Verify mỗi 10 file

```bash
cd .claude\screens\prototype
npx vue-tsc --noEmit  # 0 errors
```

## BƯỚC 7: Final

```bash
npx vitest run  # ≥ 46 passed
npx vite build  # PASS
```

## GIỚI HẠN

- **80 views** (cả những view đã OK từ T01-T05)
- Chỉ thay **hardcoded color → var**, không thay đổi giá trị
- Mỗi view: tối đa **50 dòng CSS sửa**

## GHI KẾT QUẢ

`logs\T07.txt`:
```
tokens.css created: yes
main.ts import: yes
Views modified: <N/80>
Hardcoded colors remaining: <N>
CSS variables used: <N>
vue-tsc: 0 errors
vitest: ≥ 46 passed
vite build: PASS
```

**Màn đã OK (T01-T05 PASS) → giờ polish UI cho đẹp hơn. KHÔNG bỏ qua.**
