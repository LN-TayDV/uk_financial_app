# BA Prototype & Product Pack — Phân tích & Ra quyết định Tài chính (VN)

> **Phiên bản:** **1.2** · **Ngày:** 15/07/2026  
> **Định vị:** **CFO Decision Analytics** — không phải phần mềm hỗ trợ nhân viên kế toán làm sổ.  
> Tóm tắt: [`product/17-dinh-vi-decision-analytics.md`](./product/17-dinh-vi-decision-analytics.md) · Scope: [`product/10-product-scope-boundary.md`](./product/10-product-scope-boundary.md)

---

## Đánh giá sẵn sàng

**→ [`99-danh-gia-san-sang.md`](./99-danh-gia-san-sang.md)** (**v1.17**) · Review ERP/world: [`99-review-erp-world-models.md`](./99-review-erp-world-models.md) (**v1.6**) · Tích hợp lớn: [`product/14`](./product/14-integrations.md) §7

**Rule — luôn đánh giá lại sau sửa BA:** [`00-quy-tac-danh-gia-lai-ba.md`](./00-quy-tac-danh-gia-lai-ba.md)

**Rule — Research First & Collaboration Contract (mọi module, kể cả ngoài scope MVP):** [`00-research-first-and-collaboration-contract.md`](./00-research-first-and-collaboration-contract.md)

**Rule — khung thiết kế/rà soát 1 màn cụ thể (vai BA+CFO+ERP Designer):** [`02-khung-thiet-ke-man-hinh-erp.md`](./02-khung-thiet-ke-man-hinh-erp.md)

**Rule — phân rã hệ sinh thái Module quanh 1 MAIN screen (Scope Gate với `product/10`):** [`03-phan-ra-he-sinh-thai-module.md`](./03-phan-ra-he-sinh-thai-module.md)

**Per-screen UI mocks:** [`../financial-screens/screens/index.html`](../financial-screens/screens/index.html) · SPEC trong từng folder · [Gap](../financial-screens/screens/_GAP-REVIEW.md)

---

## Hai tầng tài liệu

| Tầng | Dùng khi | Vào |
|------|----------|-----|
| **A. Prototype** | Demo insight | Playbook + "Ghi chú BA prototype / demo" cuối mỗi [`../financial-screens/`](../financial-screens/) README (ưu tiên CFO/FORM/CF/HOME) |
| **B. Product BA** | Kickoff engineering | `product/10–17` |

```
docs/ba-prototype/
├── README.md
├── 00 / 01 / 05 / 99
├── catalog/
├── mock/
└── product/
    ├── 10-product-scope-boundary.md   ★ Decision-first v1.2
    ├── 11 … 16
    └── 17-dinh-vi-decision-analytics.md  ★
```

---

## Lộ trình đọc

### Sponsor / PO

1. [product/17-dinh-vi-decision-analytics.md](./product/17-dinh-vi-decision-analytics.md)  
2. [product/10-product-scope-boundary.md](./product/10-product-scope-boundary.md) — **ký**  
3. [99-danh-gia-san-sang.md](./99-danh-gia-san-sang.md)

### Engineering (thứ tự backlog Core)

`SYS` → **`DATA (6 Main, gồm bulk lịch sử)`** → `GOV certify` → `FORM + WACC` → `CFO RANGE + Explain` → **`TS Hub`** → `CF-02 lock` → `APAR 24M` → `HOME`

### Designer prototype bán hàng

Ưu tiên: [CFO](../financial-screens/CFO/README.md) · [CF](../financial-screens/CF/README.md) · [HOME](../financial-screens/HOME/README.md) · [FORM](../financial-screens/FORM/README.md) · [DATA](../financial-screens/DATA/README.md) · [APAR](../financial-screens/APAR/README.md)

> **Đã xóa module ops:** `02-de-xuat-chi`, `04-ke-toan` (đồng bộ cắt EXP/ACC trên `financial-screens`).

---

## Sprint prototype — hai lịch

| Lịch | Khi nào dùng |
|------|----------------|
| **Decision-first** (khuyến nghị product) | Theo file [17](./product/17-dinh-vi-decision-analytics.md) |
| **Ops-first** | Không khuyến nghị — ACC/EXP đã cắt khỏi đặc tả |

---

## Conflict resolution

| Xung đột | Ưu tiên |
|----------|---------|
| “Làm sâu cho KT?” vs “Insight CFO?” | **product/10 + 17** |
| Field UI | `financial-screens` |
| series / #CT | `catalog/` |

---

*v1.2 — chốt DNA sản phẩm: phân tích & quyết định.*
