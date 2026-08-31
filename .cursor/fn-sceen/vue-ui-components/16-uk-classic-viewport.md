# 16 — UK Classic Viewport Storytelling (Kinjiro / UniversalK)

> **PHASE:** VISUAL_SOT — học **y hệt** từ ảnh UK user cung cấp (IP制限 · ロール登録 · 雇用情報 · 部門 · 職位 · 就業時間帯 · メニュー設定 · マトリクス · flow/SAML hub).  
> **Conflict:** File này thắng *cách kể chuyện không gian & mật độ desk* khi Wave D chỉ gắn tab/switch. Shell hành vi vẫn `00`. Tên tag FN vẫn `01`/`09`.  
> **Cấm:** port logo/header xanh Kinjiro branding; cấm MSN-card shadow làm “dashboard SaaS”.

---

## 0. Lỗi đã mắc (Wave D)

| Đã làm | UK thật |
|--------|---------|
| Thêm `nts-tab-panel` / switch chồng metric+chart | Tab/switch **thay thế** vùng làm việc, không trang trí quanh dashboard card |
| MD = soft card radius 16 + shadow | MD = **phẳng**, list trái ‖ form phải, **không** card nổi |
| Metric strip lớn kiểu Stripe | UK master = form/list; KPI strip **không** là ngữ pháp SET |
| Fill-width 2400 + nhiều section | Một viewport; whitespace phải của **form** (field ngắn), không phải khoảng trống do layout sai |

---

## 1. Shell (mọi màn nghiệp vụ)

```
[ Global header — host; không đụng ]
[ pg-name = title màn ]
[ #functions-area = #actions ]
    Thêm/新規 (default) | Lưu/登録 (primary=green) | Xóa/削除 (danger=red) | Xuất… (default)
    → Nút **căn trái**, cùng hàng, cao `var(--uk-app-action-height, 30px)` (**BTN-HEIGHT-001** · R-area-04b), min-width ~100px
[ contents-area — chỉ cuộn nếu bắt buộc; ưu tiên cuộn **trong panel** ]
```

**R-UK-01** Proceed = `variant="primary"` (green). Delete = `variant="danger"` (red). New/export = default.  
**R-UK-02** Không nút CRUD dưới list/form body.  
**R-UK-03** Title màn chỉ từ shell — không `<h1>/<h2 class="title">` trong body.

---

## 2. Archetype A — Master–Detail (雇用 / ロール / 部門 / IP / メニュー)

**Evidence ảnh:** ロール登録 · 雇用情報 · 職位 · IP制限 · メニュー設定.

```
contents
 ├─ MASTER (~280–360px, cố định)
 │    ├─ (optional) switch nhỏ lọc list (担当|一般)  — nts-switch-button
 │    ├─ (optional) search + 絞り込み
 │    └─ nts-grid-list 2–3 cột: コード/名称 [+ trạng thái]
 │         header xám đậm · chọn dòng xám vừa · scroll **trong** list
 └─ DETAIL (flex 1)
      ├─ hàng field: nhãn trái ‖ input ngắn (không full-bleed)
      ├─ (optional) switch mode trong detail (特定IP|範囲 · 簡易|詳細)
      └─ (optional) grid phụ / tab dọc — scroll trong vùng
```

**R-UK-MD-01** Master ≤3 cột nhận diện.  
**R-UK-MD-02** Detail form: `.uk-app-form-row` / `.uk-app-field` **ngang**; input rộng theo nội dung (code hẹp, name vừa, memo rộng).  
**R-UK-MD-03** Shell MD **không** `border-radius` lớn + `box-shadow` card — phẳng, `border` hairline, master/detail chia `border-right`.  
**R-UK-MD-04** Chiều cao MD ≈ `calc(100vh - shell)` — list & detail body `overflow:auto`.  
**R-UK-MD-05** `#actions` order: Thêm → Lưu primary → Xóa danger → phụ.

---

## 3. Archetype B — Complex detail (就業時間帯)

**Evidence:** 就業時間帯の登録.

```
MASTER list (trái)
DETAIL (phải)
  ├─ identity fields (code/name/abbr) một cụm trên
  ├─ nts-switch-button: 簡易版 | 詳細版
  └─ nts-tab-panel direction="vertical"  (所定 | 勤務時間帯 | 残業…)
       └─ chỉ 1 panel form/time — không stack 10 section
```

**R-UK-CX-01** Switch Simple/Detail **trên** tab dọc.  
**R-UK-CX-02** Tab dọc = facet; nội dung tab = một form group + optional sub-grid.  
**R-UK-CX-03** Cấm xếp dọc nhiều h3 nặng cùng lúc.

---

## 4. Archetype C — Matrix / full grid (個人情報マトリクス)

**Evidence:** マトリクス入力.

```
#actions (登録 | エラーチェック | Excel…)
criteria 1–2 hàng (基準日 · category · mode switch)
nts-grid / nts-t-grid  FILL phần còn lại viewport (scroll trong grid)
```

**R-UK-MX-01** Criteria mỏng; **một** grid chiếm body.  
**R-UK-MX-02** Mode overwrite/history = switch, không section mới.

---

## 5. Archetype D — Hub / flow (フローメニュー · SAML cards · ロール前準備)

**Evidence:** employee flow · SAML · role prep.

- Hub = **card/widget** hoặc cột bước + mũi tên — ADR-FE-06.  
- **Không** ép MD. Không metric-Dupont giả hub.

---

## 6. Archetype E — Financial MAIN (FN — map từ UK, không có ảnh Dupont)

UK không có màn ROE; map **cùng nghề kể chuyện**:

| Cấm (SaaS) | Làm như UK |
|------------|------------|
| 6 metric-card + chart + grid cùng lúc | Switch **Tổng quan** (1 strip meta chặt + 1 chart) ‖ **Bảng** (grid only) |
| Nhiều h3 section dọc | Tab ngang **hoặc** tab dọc trong một khung work |
| Card radius/shadow trang trí | Panel phẳng, hairline |

KPI: dùng hàng meta compact (`.app-fin-meta-row`) hơn là bầy `app-metric-card` lớn khi desk density.

---

## 7. Checklist “y hệt” trước merge màn

- [ ] So với ảnh A/B: trái chọn ‖ phải làm?  
- [ ] `#actions` trái, primary xanh, danger đỏ?  
- [ ] List 2–3 cột, scroll trong panel?  
- [ ] Form nhãn‖control ngang, field không stretch 100% vô nghĩa?  
- [ ] Phức tạp = switch/tab **thay** vùng, không thêm chiều dài trang?  
- [ ] MD shell **phẳng** (không soft-card 16px shadow)?  
- [ ] Không port header Kinjiro?

---

## 8. Map component

| UK nhìn thấy | FN |
|--------------|-----|
| 新規/登録/削除 | `#actions` + `nts-button` variants |
| List コード/名称 | `nts-grid-list` width 100% |
| 担当\|一般 / 簡易\|詳細 | `nts-switch-button` |
| Tab dọc trong detail | `nts-tab-panel` `direction="vertical"` |
| Form label+(必須) | `nts-form-label` `required` + `.uk-app-field` |
| MD khung | `app-master-detail-layout` (style UK Classic §2) |

---

## CHANGELOG

- 2026-08-06 — Seal từ ảnh user; sửa hướng Wave D (tab-only → viewport storytelling y hệt).
