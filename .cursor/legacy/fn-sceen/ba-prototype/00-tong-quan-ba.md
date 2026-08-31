# 00 — Tổng quan Business Analysis

> Phần mở đầu bộ **BA Prototype Pack**. Đọc trước khi dựng bất kỳ prototype nào.

| | |
|--|--|
| **Sản phẩm** | **Phân tích & Ra quyết định Tài chính (CFO)** — Việt Nam · *không phải phần mềm KT vận hành* |
| **Phạm vi UI** | ~40 ô màn/setting Core+DATA+TS (`financial-screens` **v3.2**) |
| **Phạm vi số** | Thư viện công thức `#1–510` (Ross/RWJ + mở rộng) |
| **Đầu ra BA pack** | Prototype + Product BA · Decision-first · Table·TS·Đa kỳ |
| **Đánh giá sẵn sàng** | [99-danh-gia-san-sang.md](./99-danh-gia-san-sang.md) · **v1.7** |
| **Rule đánh giá lại** | [00-quy-tac-danh-gia-lai-ba.md](./00-quy-tac-danh-gia-lai-ba.md) |
| **Định vị** | [product/17-dinh-vi-decision-analytics.md](./product/17-dinh-vi-decision-analytics.md) |

---

## 1. Mục tiêu sản phẩm (1 câu / persona)

| Persona | Mức | Mục tiêu trong 30–60 giây |
|---------|-----|---------------------------|
| **CFO** | ★ Primary | Insight, dự báo, Dupont/Z/NPV/WACC, what-if, quyết định |
| **GD** | ★ Primary | HOME KPI + cảnh báo quyết định |
| **KTT** | ◆ Secondary | Xác nhận số import, cấu hình chiến lược |
| **KT viên** | ◦ Không phải user chính | Không thiết kế journey làm sổ hàng ngày |
| **NV** | ◦ Optional | EXP chỉ khi bật thin ops |
| **QTV** | ◆ | Setting |

> Chi tiết In/Out: [product/10-product-scope-boundary.md](./product/10-product-scope-boundary.md) (**v1.3**).

---

## 2. Kiến trúc thông tin (cho prototype)

```text
Mock Event (chứng từ JSON)
        ↓
Mock Ledger / Master
        ↓
Time-series snapshot (mảng theo ngày/tuần/tháng)
        ↓
Công thức (#CT hoặc calc UI)
        ↓
KPI + Chart + Table + Alert
```

Prototype **không cần** backend thật — nhưng **bắt buộc** đặt tên `series_id` và `#CT` giống production để sau gắn API không đổi UI.

---

## 3. Bảy phân hệ nghiệp vụ + Home + SYS

> ⚠ **Sơ đồ & bảng dưới đây là bản nháp sớm (v1.0), đã lỗi thời.** `ACC` (Kế toán) và `EXP`
> (Đề xuất chi) đã **cắt khỏi đặc tả UI** từ v3.0 — xem quyết định chính thức ở
> [`product/10-product-scope-boundary.md`](./product/10-product-scope-boundary.md) §3.3 và §9.
> Bộ phân hệ hiện hành (9 phân hệ, không ACC/EXP, có thêm DATA/GOV/TS) nằm ở
> [`financial-screens/README.md`](../financial-screens/README.md). Giữ nguyên phần dưới làm
> lịch sử thiết kế, không dùng làm căn cứ cho task mới.

```mermaid
flowchart TB
  SYS[SET-SYS Tham số nền]
  SYS --> ACC[ACC Kế toán]
  SYS --> CF[CF Dòng tiền]
  SYS --> EXP[EXP Đề xuất chi]
  SYS --> APAR[APAR Công nợ]
  ACC --> CFO[CFO Phân tích]
  CF --> CFO
  APAR --> CFO
  FORM[FORM #1-510] --> CFO
  CF --> HOME[HOME Hub]
  EXP --> HOME
  APAR --> HOME
  CFO --> HOME
```

| Mã | Phân hệ | Vai trò trong prototype |
|----|---------|-------------------------|
| HOME | Trung tâm | KPI + alert + shortcut |
| CF | Dòng tiền | Chart thu/chi, dự báo 13 tuần |
| EXP | Đề xuất chi | Form + funnel duyệt — **đã cắt, xem banner trên** |
| APAR | Công nợ | Aging stacked + DSO/DPO |
| ACC | Kế toán | Grid NK + bank rec 2 cột — **đã cắt, xem banner trên** |
| CFO | Phân tích | Dupont tree, Z gauge, NPV, sliders |
| FORM | Công thức | Catalog + evaluate mock |
| SYS | Cài đặt | Radio TT, VAT, NH, quyền |

---

## 4. Ba lớp tham chiếu (không trộn)

| Lớp | Nguồn | Dùng để |
|-----|-------|---------|
| **A. Ross / công thức** | `#1–510`, textbook RWJ | Logic KPI, tooltip, FORM |
| **B. Process quốc tế** | O2C, P2P, R2R, Treasury, FP&A | Luồng màn, trạng thái |
| **C. Pháp lý VN** | TT 133/200/99, VAT, HĐĐT, NH, SoD | Setting, nhãn, constraint |

Prototype đạt khi **A + B + C** đều thấy được (dù chỉ badge / tooltip).

---

## 5. Phạm vi pháp lý (sản phẩm — không phải toàn bộ luật VN)

Chi tiết: [catalog/phap-ly-vn.md](./catalog/phap-ly-vn.md)

Tóm tắt bắt buộc trên prototype SYS:

- Chọn được **TT 133 / 200 / 99**
- VAT 0/5/8/10%, TNDN (vd 20%)
- Format `dd/MM/yyyy` và `###.### ₫`
- Có chỗ cho HĐĐT provider (stub)
- Có ma trận quyền tối thiểu NV/KT/KTT/CFO/GD

---

## 6. Definition of Done — BA / Prototype / Product

| Cấp | Đạt khi |
|-----|---------|
| **Wireframe tĩnh** | Đủ khối layout theo `financial-screens` |
| **Prototype mẫu (mức này)** | Đủ 7 tiêu chí trong [README](./README.md) + playbook |
| **MVP product** | API thật + evaluate `#CT` + khóa kỳ + audit |
| **Giao hàng** | Chỉ **user** xác nhận (Screen Agent gate) |

---

## 7. Rủi ro BA thường gặp khi làm prototype

| Rủi ro | Cách tránh trên prototype |
|--------|---------------------------|
| Chart đẹp nhưng số không gắn CT | Tooltip `#17 DSO` trên KPI |
| Hard-code Rf = 3% (demo Mỹ) | Panel SET-CFO: Rf TPCP VN, ERP VN-Index |
| Một thông tư duy nhất | Radio 3 chế độ trên SYS-01 |
| Aging không khớp tổng | Assert: Σ bucket = tổng còn nợ |
| Quên scenario dự báo | Tab Base / Lạc quan / Thận trọng |
| UI tiếng Anh | Checklist nguyên tắc chung |

---

## 8. Tài liệu đọc tiếp

0. [00-research-first-and-collaboration-contract.md](./00-research-first-and-collaboration-contract.md) — **kỷ luật nghiên cứu/cộng tác, áp dụng cho mọi module (kể cả ngoài scope MVP như SIIF)**
1. [product/10-product-scope-boundary.md](./product/10-product-scope-boundary.md) — **ký phạm vi trước kickoff**  
2. [02-khung-thiet-ke-man-hinh-erp.md](./02-khung-thiet-ke-man-hinh-erp.md) — **khung bắt buộc khi thiết kế/rà soát 1 màn cụ thể** (vai BA+CFO+ERP Designer)
2b. [03-phan-ra-he-sinh-thai-module.md](./03-phan-ra-he-sinh-thai-module.md) — **khung bắt buộc khi thiết kế/rà soát 1 MAIN screen** (module ecosystem quanh màn đó, có Scope Gate)
3. [05-huong-dan-prototype.md](./05-huong-dan-prototype.md) — thao tác dựng prototype  
4. [01-ross-va-kien-truc.md](./01-ross-va-kien-truc.md) — map Ross  
5. [`product/`](./product/) — domain, API, NFR, tích hợp, UAT  
6. Module sprint trong "Ghi chú BA prototype / demo" cuối mỗi [`../financial-screens/`](../financial-screens/) README · [`catalog/`](./catalog/)  

---

*Phiên bản 1.1 — bổ sung Product BA sau đánh giá khoảng trống mô hình thế giới.*
