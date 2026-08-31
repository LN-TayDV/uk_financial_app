---
name: rules-06-jp-visual
description: >-
  06.01 — JP Visual System. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 06.01 — JP Visual System

## Mục lục (§1…§1)

1. [JP Visual System](#jp-visual-system)

## §1 JP Visual System

# Hệ thống thị giác vận hành kiểu Nhật (Kinjiro → CFO SPA)

**Phạm vi:** màu · căn chỉnh · 3 vùng modal — không chỉ “layout IA”.  
**Tham chiếu:** Kinjiro 修正履歴 / エラー / hàng nút màn.  
**Áp vào:** `spa.html` dialog `.fd-dialog` · L1 thanh tính năng.

---

## 1. Ba vùng modal (bắt buộc, đúng thứ tự)

```
┌─────────────────────────────────────┐
│  (1) VÙNG TIÊU ĐỀ                   │  nền brand · chữ trắng · căn giữa
├─────────────────────────────────────┤
│  (2) VÙNG NÚT THỰC THI              │  lệch trái · primary → secondary
├─────────────────────────────────────┤
│  (3) VÙNG DỮ LIỆU / CHỨC NĂNG       │  nền trắng · bảng / form / filter
└─────────────────────────────────────┘
```

| Vùng | Việc | Không được |
|------|------|------------|
| Tiêu đề | Nói modal **là gì** | Nhồi số, KPI, banner coaching |
| Nút thực thi | Việc **làm được** trên modal | Nhảy màn, chữ hướng dẫn dài |
| Dữ liệu | Đọc / lọc / sửa số | Trùng ý tiêu đề bằng paragraph |

Nested (lỗi / xác nhận): cùng ngữ pháp — tiêu đề xanh căn giữa · thân ngắn · nút chân.

---

## 2. Màu (rule hệ thống)

| Token | Giá trị | Dùng cho |
|-------|---------|----------|
| `--brand` / title bar | `#0a5c45` | **Chỉ** thanh tiêu đề modal + **một** nút thực thi chính (như 出力) |
| Title ink | `#ffffff` | Chữ trên thanh tiêu đề |
| Exec strip bg | `#f3f4f6` | Nền vùng nút |
| Secondary btn | nền `#e8eaed` · viền `#c8cdd5` · chữ `#344054` | Đóng / Hủy / việc phụ |
| Primary exec | nền `#0a5c45` · chữ `#fff` | Xuất / Chạy / Lưu chính trong modal |
| Data bg | `#ffffff` | Vùng (3) |
| Table head | xám `#5a6578` · chữ trắng | Header cột (đã có trên L1) |

**Cấm**

- Đổ brand lên cả body modal / cả L1  
- Primary “xanh nhạt fill” làm mất tín hiệu thực thi (trừ L1 feature bar nếu cần nhẹ)  
- Glow, gradient tím, badge trang trí  

**Phân biệt với feedback cũ:** “nền xanh đậm xấu” = khi brand bị **rải lung tung**. Brand **đúng chỗ** (title bar + 1 CTA) là ngữ pháp Kinjiro — giữ.

---

## 3. Căn chỉnh (rule)

| Phần | Căn |
|------|-----|
| Tiêu đề modal | **Giữa** thanh brand |
| Nút ở **top** (toolbar) | **Lệch trái** · việc chính + Đóng cùng hàng trái |
| Nút ở **chân** (footer) | **Căn giữa** |
| Thứ tự nút top | Việc chính (primary) trước · Đóng cùng cụm trái |
| Bảng / filter | Trái theo lưới · không center block dữ liệu |
| Nested chân | Nút hành động **giữa** (cùng rule chân) |
## 3d. Ít khung — Border grammar (R20) + tab sát panel (R25)

**Rule vàng:** panel border **chỉ khi** màn hình lớn cần tách **nhiều vùng dữ liệu khác loại** (table‖chart · table · khối nút chức năng…) để nhìn cho dễ.  
**Đã chia layout rồi** (tab-nav ‖ content · modal live · board cha) → **không thêm** panel border — chỉ bảng / chart.

### Lúc NÀO cần viền / panel có border

| Có border | Lý do |
|-----------|--------|
| **1 khung vùng dữ liệu modal** (`.fd-mflow__live`) | Tách vùng cuộn số khỏi chrome (title / nút / tab ngang) |
| **Nhiều vùng L1 khác loại** hoặc **1 board table‖chart lone** (`.fd-l1-board`) | Phân khối table / chart / action trên màn lớn |
| **Accent trạng thái** (`border-left` kpi-ok/warn) | Tín hiệu, không phải “hộp” |

### Lúc NÀO **không** border

| Không border | Lý do |
|--------------|--------|
| **Bên trong `.fd-vtable`** (nav ‖ content đã chia) | Divider nav đủ — **cấm** khung shell + khung bọc bảng |
| `card` / `x-card` / `side-panel` / `kpi` / `fd-ig-grid` **trong** `.fd-mflow__live` | Live đã là 1 khung |
| `card` / nửa pair **trong** `.fd-l1-board` | Board L1 đã đủ |
| Bảng lone trong pane / workspace đã nằm trong layout chia | Header bảng = tín hiệu; không hộp bọc |
| Tab strip | Chỉ hairline — không hộp bọc tab |

### R25 — Tab-nav sát panel border

Trong `.fd-vtable`: live có vtable → class `fd-live--vtable` **padding 0** (không pad kép live+nav).  
Nav: padding L/R **0**; **content pane** inset = `--fd-gap-xs` (bảng không flush mép content; tab vẫn sát border panel). Accent tab chạm gần mép trái khung.

**SSOT:** runtime `ensureL1BoardPanels` + `markBareTableLive` (`fd-live--vtable`).  
`.fd-vtable` = **không** `border` full-box — chỉ `border-right` trên nav.

### Thay viền bằng gì

| Giữ | Bỏ |
|-----|-----|
| 1 thanh header bảng (nền tối) | Border card + ig-grid + table chồng |
| 1 hairline dưới tab / giữa các x-card | Viền đứng / full-box mỗi KPI |
| Khoảng cách khối (`--fd-gap` / `--ig-block-gap`) | Box-shadow card trong modal |

### 3e. Gap grammar (R22)

**Rule vàng:** không có hai khối dữ liệu chạm nhau — luôn có khoảng thở theo vị trí.

| Token | px | Dùng khi |
|-------|-----|----------|
| `--fd-gap-xs` | 8 | Trong hàng nút / chip sát · **content pane** `.fd-vtable` (R25) |
| `--fd-gap-sm` | 12 | Header card · legend · tab ↔ nội dung |
| `--fd-table-inset` | = sm (12) | **Inset bảng** trong panel có border (L=R=T=B) |
| `--fd-gap` | 16 | **Mặc định** giữa section / panel / table‖chart / card |
| `--fd-gap-lg` | 20 | Giữa các khối L1 trong `main.content` |
| `--fd-gap-xl` | 24 | Tách vùng lớn (hiếm) |

**Cách làm:** parent = flex/grid + `gap` (không dựa margin-bottom bị `:last-child` nuốt).  
**Padding trong:** `.card-b` / `.side-panel` / `.fd-mflow__live` / `.fd-workspace__main` / `.fd-l1-board` ≥ `--fd-table-inset` (bảng không flush viền panel).  
**Cấm:** `margin:0` / `gap:0` / `padding:0` trên panel có border làm bảng dính mép; pad lệch L/R; pad từng `td` thay wrapper.

#### Equal gaps (R24) — đệ quy

Trong **cùng một khung** (`.fd-mflow__live` · `.fd-vtable` · `.fd-l1-board` · `.fd-viz-pair`):

1. **Padding đối xứng:** `padding: var(--fd-gap*)` — **L = R = T = B** cùng token. Cấm `padding: 12px 3px 12px 10px`.
2. **Gap con đồng nhất:** `gap: var(--fd-gap*)` một giá trị cho mọi khe giữa các con cùng cấp.
3. **Scrollbar:** `scrollbar-gutter: stable both-edges` — chừa hai bên, **không** lệch phải.
4. **Lồng khung (panel border trong panel border):** khoảng cách từ viền ngoài → khối trong **bằng nhau 4 cạnh** cùng 1 token. Cấm pad thêm lệch L/R ở cấp con (vd content pad trong khi nav sát mép). Cấp trong fill 100% width; bảng không `inline-block` hẹp.

**Một modal = một nút Đóng** (vùng thực thi hoặc chân nested). Cấm: × trên title + Đóng toolbar + Đóng trong body.

## 3b. Stacking (modal trong modal)

| Lớp | z-index token | Giá trị |
|-----|---------------|---------|
| Modal chính | `--fd-modal-z` | `100` |
| Modal lồng (từ modal chính) | `--fd-modal-nested-z` | `200` |

**Bắt buộc:** mở nested → luôn `z-index` cao hơn + đứng sau primary trong DOM / top-layer, để che modal cha + backdrop riêng.  
Escape đóng nested trước, rồi mới đóng primary.

---

## 4. L1 vs Modal (cùng hệ màu, khác việc)

| | L1 | Modal |
|--|----|--------|
| Tiêu đề | Câu hỏi (ink đậm, không bar xanh full) | Bar brand + chữ trắng giữa |
| Nút | Thanh xám nhạt · lệch trái · Nguồn phải | Strip exec · primary solid brand |
| Data | Bảng vị thế | Bảng / form / chart-on-demand |

---

## 5. Checklist khi thêm modal

1. Đủ 3 vùng theo §1?  
2. Title bar = brand + chữ trắng + căn giữa?  
3. Primary chỉ **một** tín hiệu solid brand?  
4. Không banner / hook coaching trong vùng (3)?  
5. Chart (nếu có) thuộc vùng dữ liệu · click mới mở?  
6. **R20:** L1 board table‖chart có `.fd-l1-board`? Modal chỉ **một** viền (`.fd-mflow__live`)?  
7. **R22:** các khối có gap/padding theo `--fd-gap*` — không dính sát?  
8. **R24:** trong cùng khung, padding L=R=T=B cùng token — không lệch vì scrollbar?  


*Layout IA:* [`JP-WORKSPACE-LESSONS.md`](./JP-WORKSPACE-LESSONS.md) · *Data:* [`JP-DATA-PRESENTATION.md`](./JP-DATA-PRESENTATION.md) · *Focus:* [`02_reference-ux/SKILL.md`](./02_reference-ux/SKILL.md)*
