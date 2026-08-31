# Tài liệu đặc tả màn hình — Phân tích & Ra quyết định Tài chính (VN)

> **Phiên bản:** **3.2** · **Đối tượng:** BA, UI/UX, Product Owner  
> **Định vị:** Decision Analytics (CFO/GD) — table · time-series · **đa kỳ** (nhiều tháng/quý/năm).  
> P0: schema · CERT · Explain · CF lock · **DATA-06 bulk** · **TS Hub**.

---

## BA Prototype Pack

**→ [`docs/ba-prototype/README.md`](../ba-prototype/README.md)** · Đánh giá **[v1.17](../ba-prototype/99-danh-gia-san-sang.md)** · **UI mocks:** [`screens/index.html`](./screens/index.html) · **Portfolio:** [`screens/_GAP-REVIEW.md`](./screens/_GAP-REVIEW.md) · **CT map:** [`formulas-map §8`](../ba-prototype/catalog/formulas-map.md)

---

## Cách dùng

1. Đọc [00-nguyen-tac-chung.md](./00-nguyen-tac-chung.md)  
2. Đọc **[00-quy-tac-bang-time-series-da-ky.md](./00-quy-tac-bang-time-series-da-ky.md)** (rule vàng UI)  
3. **Per-screen (wire/dev):** mở [`screens/README.md`](./screens/README.md) — 1 file / 1 màn  
4. Hoặc mở đúng phân hệ parent `0x-*.md` cần khái niệm phân hệ  

### ★ Folder chi tiết từng màn (1 folder / màn + HTML)

| | |
|--|--|
| **Mục lục HTML** | [`screens/index.html`](./screens/index.html) ← mở bằng browser |
| Mục lục MD | [`screens/README.md`](./screens/README.md) |
| Gap “còn cần gì?” | [`screens/_GAP-REVIEW.md`](./screens/_GAP-REVIEW.md) |
| Ví dụ | [`screens/HOME-00/`](./screens/HOME-00/index.html) · [`SPEC.md`](./screens/HOME-00/SPEC.md) |

Mỗi folder màn: `SPEC.md` (đặc tả) + `index.html` (preview gắn spec).
---

## Danh mục file

| # | File | Nội dung | Số màn |
|---|------|----------|--------|
| — | [00-nguyen-tac-chung.md](./00-nguyen-tac-chung.md) | Thuật ngữ, định dạng, vai trò | — |
| — | [00-quy-tac-bang-time-series-da-ky.md](./00-quy-tac-bang-time-series-da-ky.md) | **★ Rule** Table + TS + đa kỳ | — |
| 0 | [00-home.md](./00-home.md) | Trung tâm quyết định | 1 Main |
| 1 | [01-phan-he-dong-tien.md](./01-phan-he-dong-tien.md) | Dòng tiền & thanh khoản | 3 Main + 2 Setting |
| 3 | [03-phan-he-cong-no.md](./03-phan-he-cong-no.md) | Công nợ — aging / DSO / DPO 24M | 2 Main + 1 Setting |
| 4 | [04-nguon-du-lieu.md](./04-nguon-du-lieu.md) | **★ DATA** + DATA-06 bulk lịch sử | 6 Main + 3 Setting |
| 5 | [05-phan-he-phan-tich-cfo.md](./05-phan-he-phan-tich-cfo.md) | CFO — RANGE mặc định | 4 Main + 2 Setting |
| 6 | [06-phan-he-cong-thuc.md](./06-phan-he-cong-thuc.md) | Thư viện công thức | 2 Main + 2 Setting |
| 7 | [07-cai-dat-he-thong.md](./07-cai-dat-he-thong.md) | Cài đặt hệ thống | 6 Setting |
| 8 | [08-quan-tri-so-lieu-va-giai-thich.md](./08-quan-tri-so-lieu-va-giai-thich.md) | Chốt số · Explain · CF version | 1 Main + Explain |
| 9 | [09-phan-he-phan-tich-da-ky.md](./09-phan-he-phan-tich-da-ky.md) | **TS Hub** workspace đa kỳ | 3 Main + 2 Setting |

**Tổng:** ~40 ô màn/setting (Core + DATA + TS + GOV).

### P0 Analytics Governance

| Hạng mục | Tài liệu |
|----------|----------|
| Schema + bulk `periods[]` | [`../ba-prototype/mock/IMPORT-SCHEMAS.md`](../ba-prototype/mock/IMPORT-SCHEMAS.md) |
| Charts / horizon | [`../ba-prototype/catalog/charts-timeseries.md`](../ba-prototype/catalog/charts-timeseries.md) |
| Chốt số / Explain / CF lock | [08-quan-tri…](./08-quan-tri-so-lieu-va-giai-thich.md) |

### Đã xóa (Out of scope)

| File cũ | Lý do |
|---------|-------|
| `02-phan-he-de-xuat-chi.md` | Ops duyệt chi |
| `04-phan-he-ke-toan.md` | Workstation KT |
| EXP / ACC series | Catalog đã gỡ |

---

## Sơ đồ phân hệ

```
HOME-00 ──┬── ★ Nguồn dữ liệu (DATA) ← nền tảng (+ bulk lịch sử)
          ├── Quản trị số liệu (GOV + Explain)
          ├── Phân tích CFO (RANGE table+chart)
          ├── ★ Phân tích đa kỳ (TS Hub)
          ├── Công thức (FORM)
          ├── Dòng tiền (CF)
          ├── Công nợ insight (APAR)
          └── Cài đặt (SET-SYS)
```

---

## Thứ tự triển khai UI

1. SYS — DN, TT, locale  
2. **DATA đầy đủ** (ma trận + BCTC/NH/AR-AP/drivers + **DATA-06**)  
3. GOV — Chốt số kỳ  
4. FORM + CFO (RANGE) + Explain  
5. **TS Hub** (matrix metric×period)  
6. CF (horizon D/W + 5Y B03)  
7. APAR (aging + DSO/DPO 24M)  
8. HOME  

> Không triển khai CFO “thật” trước khi DATA-01/06 cấp được dải ≥8 quý.

---

> **Phiên bản đặc tả:** 3.2 (table · time-series · đa kỳ).  
> Mục lục tổng: [../financial_screens_design.md](../financial_screens_design.md)
