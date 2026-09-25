# Visual system — màu · border · gap · modal · token

> Canonical rule: [`../RULES.md`](../RULES.md) §1, §3, §4.
> Token giá trị sống ở **LAW.md** + KO sass. File này là **ngữ pháp**, không phải bảng hex.

---

## 1. Vibe

**Financial Decision Dense** — một mạch focus. Không biển trắng, không marketing airy, không "SaaS card gallery".

Tinh thần Kinjirou: **task focus · progressive disclosure · spatial consistency · predictable interaction · density**.
**KHÔNG** clone màu / chrome / logo / màn hình Kinjirou.

---

## 2. Token map (không tạo hệ song song)

**Cấm** khai báo lại `:root` / hệ token mới. Chỉ **extend** token sẵn có.

### Vue Lane C (sản phẩm)

| Vai trò | Token |
|---------|-------|
| Gap B2 siblings / criteria | `--uk-app-gap` (giá trị theo `LAW.md` §Gap) |
| Gap trong `.uk-app-field` | `--uk-app-gap-field` (`4px`) |
| Chiều cao nút | `--uk-app-action-height` (`30px`) |
| Gap hàng nút | `--uk-app-action-gap` |
| Card padding | `var(--uk-app-gap)` |

**SoT code:** KO sass `nts.uk.com.js.web/.../lib/nittsu/ui/style/sass/` → shim Vue là **glue only**.
Sửa `uk.vue` CSS → rebuild `common.bundle` + hard refresh.

### SPA Lane E (tham chiếu — không dùng ở Lane C)

| Cell | Token |
|------|-------|
| intra | `--fd-gap-xs` |
| inter | `--fd-gap-sm` |
| section | `--fd-gap` |
| body | `--text-base` |
| label | `--text-sm` |
| H2 | `--text-lg` / `--ig-font-title` |
| H1 | `--text-xl` → `--text-2xl` chỉ khi đã có |
| control height | `--btn-h` (`25`) |

> **Không** so sánh chéo giữa `--uk-app-*` và `--fd-*` (xem `../RULES.md` §7 **C-03**).
> Token **giá trị** của Lane C không nằm ở file này — nó sống ở [`../../../LAW.md`](../../../LAW.md) §MUST.
> File này là **ngữ pháp**; `LAW.md` là **SoT giá trị** (conflict C-04).

---

## 3. Gap grammar

**Proximity:** cùng việc → gần. Khác việc → xa **một** bậc.

**4 chunk L1:** Hỏi · Vùng chức năng · Lấy số (timebar) · Vị thế + Việc

| Luật | PASS | FAIL |
|------|------|------|
| inter | ≈ 0.75–1× control height giữa chunk | ≥ gap-xl mặc định giữa hỏi/V1/timebar/Position |
| timebar → Position | ≤ 2× control height | > 2× = FAIL |
| park / hidden / empty | `display:none` — không giữ chỗ | placeholder cao trống |
| content | `flex-start` + gap token | `space-between` / `flex-grow` phình |

**Cách làm:** parent = flex/grid + `gap` (không dựa `margin-bottom` bị `:last-child` nuốt).

**Cấm:** `margin:0` / `gap:0` / `padding:0` trên panel có border làm bảng dính mép · pad lệch L/R · pad từng `td` thay wrapper.

---

## 4. Border grammar — "ít khung"

**Rule vàng:** panel border **chỉ khi** màn lớn cần tách **nhiều vùng dữ liệu khác loại** (table‖chart · table · khối nút) để nhìn dễ.
**Đã chia layout rồi** (tab-nav‖content · modal live · board cha) → **không thêm** panel border — chỉ bảng / chart.

### Có border

| Trường hợp | Vì sao |
|------------|--------|
| 1 khung vùng dữ liệu modal | Tách vùng cuộn số khỏi chrome |
| Nhiều vùng L1 khác loại, hoặc 1 board table‖chart | Phân khối trên màn lớn |
| `border-left` accent trạng thái (kpi-ok/warn) | Tín hiệu, không phải "hộp" |

### Không border

| Trường hợp | Vì sao |
|------------|--------|
| Bên trong vtable (nav‖content đã chia) | Divider nav đủ — cấm khung shell + khung bọc bảng |
| `card` / `x-card` / `side-panel` / `kpi` / grid **trong** modal live | Live đã là 1 khung |
| Nửa pair **trong** L1 board | Board đã đủ |
| Bảng lone trong pane/workspace đã chia | Header bảng = tín hiệu |
| Tab strip | Chỉ hairline |

### Thay viền bằng gì

| Giữ | Bỏ |
|-----|-----|
| 1 thanh header bảng | Border card + grid + table chồng |
| 1 hairline dưới tab / giữa các card | Viền đứng / full-box mỗi KPI |
| Khoảng cách khối (gap token) | Box-shadow card trong modal |

---

## 5. Equal gaps (R24) — đệ quy

Trong **cùng một khung**:

1. **Padding đối xứng:** `padding: var(--gap)` — **L = R = T = B** cùng token. Cấm `padding: 12px 3px 12px 10px`.
2. **Gap con đồng nhất:** một giá trị cho mọi khe giữa các con cùng cấp.
3. **Scrollbar:** `scrollbar-gutter: stable both-edges` — chừa hai bên, không lệch phải.
4. **Lồng khung (panel trong panel):** khoảng cách từ viền ngoài → khối trong **bằng nhau 4 cạnh** cùng 1 token. Cấm pad thêm lệch L/R ở cấp con. Cấp trong fill 100% width; bảng không `inline-block` hẹp.

---

## 6. Modal — 3 vùng (bắt buộc, đúng thứ tự)

```text
┌─────────────────────────────────────────┐
│ (1) VÙNG TIÊU ĐỀ                       │  nền brand · chữ trắng · CĂN GIỮA
├─────────────────────────────────────────┤
│ (2) VÙNG NÚT THỰC THI                  │  lệch trái · primary → secondary
├─────────────────────────────────────────┤
│ (3) VÙNG DỮ LIỆU / CHỨC NĂNG           │  nền trắng · bảng / form / filter
└─────────────────────────────────────────┘
```

| Vùng | Việc | Không được |
|------|------|------------|
| Tiêu đề | Nói modal **là gì** | Nhồi số, KPI, banner coaching |
| Nút thực thi | Việc **làm được** trên modal | Nhảy màn, chữ hướng dẫn dài |
| Dữ liệu | Đọc / lọc / sửa số | Trùng ý tiêu đề bằng paragraph |

Nested (lỗi / xác nhận): **cùng ngữ pháp** — tiêu đề brand căn giữa · thân ngắn · nút ở chân.

**Một modal = một nút Đóng.** Cấm: × trên title + Đóng toolbar + Đóng trong body.

### Căn chỉnh

| Phần | Căn |
|------|-----|
| Tiêu đề modal | **Giữa** thanh brand |
| Nút ở **top** (toolbar) | **Lệch trái** · việc chính + Đóng cùng hàng trái |
| Nút ở **chân** (footer) | **Căn giữa** |
| Thứ tự nút top | Việc chính (primary) trước · Đóng cùng cụm trái |
| Bảng / filter | Trái theo lưới — không center block dữ liệu |

### Stacking (modal trong modal)

| Lớp | Token | Giá trị |
|-----|-------|---------|
| Modal chính | `--fd-modal-z` | `100` |
| Modal lồng | `--fd-modal-nested-z` | `200` |

Bắt buộc: nested luôn z cao hơn + đứng **sau** primary trong DOM / top-layer để che modal cha + backdrop riêng. Escape đóng nested trước, rồi mới đóng primary.

### Checklist khi thêm modal

1. Đủ 3 vùng?
2. Title bar = brand + chữ trắng + căn giữa?
3. Primary chỉ **một** tín hiệu solid?
4. Không banner / hook coaching trong vùng 3?
5. Chart thuộc vùng dữ liệu, click mới mở?
6. L1 board table‖chart có khung riêng? Modal chỉ **một** viền?
7. Các khối có gap/padding theo token — không dính sát?
8. Trong cùng khung, padding L=R=T=B cùng token?

---

## 7. Màu — rule hệ thống

| Token | Dùng cho |
|-------|----------|
| brand / title bar | **Chỉ** thanh tiêu đề modal + **một** nút thực thi chính |
| Title ink | Chữ trên thanh tiêu đề |
| Exec strip bg | Nền vùng nút |
| Secondary btn | Đóng / Hủy / việc phụ |
| Primary exec | Xuất / Chạy / Lưu chính trong modal |
| Data bg | Vùng dữ liệu |
| Table head | Header cột |

**Cấm:**
- Đổ brand lên cả body modal hoặc cả L1
- Primary "xanh nhạt fill" làm mất tín hiệu thực thi
- Glow · gradient tím · badge trang trí
- Màu mang nghĩa mà không kèm nhãn/ký hiệu (vi phạm `A11Y-001`)

> **Phân biệt feedback cũ:** "nền xanh đậm xấu" = khi brand bị **rải lung tung**.
> Brand **đúng chỗ** (title bar + 1 CTA) là ngữ pháp Kinjirou — giữ.

---

## 8. L1 vs Modal — cùng hệ màu, khác việc

| | L1 | Modal |
|--|----|-------|
| Tiêu đề | Câu hỏi (ink đậm, không bar xanh full) | Bar brand + chữ trắng giữa |
| Nút | Thanh xám nhạt · lệch trái | Strip exec · primary solid brand |
| Data | Bảng vị thế | Bảng / form / chart-on-demand |

---

## 9. Function Area — nút & link (UI-ACT-003)

```text
Function Area
┌───────────────────────────────────────────────────────────────┐
│ [Primary]  [Secondary]  [Secondary]   link · link              │
└───────────────────────────────────────────────────────────────┘
     └──── main + support = MỘT cluster (gap) ────┘
```

- Nút chính trước, **gap** nhất quán (container — không random margin)
- Link hỗ trợ **ngay sau** main — không chen giữa các nút main, không `margin-left:auto` mồ côi ở mép chrome
- Màn anh em → top nav / một support link — **không** footer "Nhóm: …" dưới bảng
- Markup: `.fn-actions` > `.fn-actions__main` + `.fn-actions__support`
- **Đánh giá:** user phân biệt được Function Area vs Input vs Information vs Result vs Supporting — không phải "trông đẹp"

Chiều cao: `BTN-HEIGHT-001` — xem [`../RULES.md`](../RULES.md) §3.

---

## 10. Warning / Alert — CSS isolation (UI-MSG-002)

- **Shared Component > Page CSS.** Page **không** override cấu trúc Warning (`display`/`position`/`flex`/`line-height`/`height`…)
- Layout do `NtsNotification` sở hữu (icon | flex message | close). Trong page **không** dùng `#operation-info`
- Cần hành vi khác → grammar **variant**, không phải page CSS
- Sửa cascade từ root cause; fix chỉ một màn = **FAIL**
- Test: full-width · MD/detail · panel · cạnh peer · message dài
