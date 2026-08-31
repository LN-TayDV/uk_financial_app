# 13 — NFR · Audit · Bảo mật · Vận hành (MVP)

> Yêu cầu phi chức năng tối thiểu để gọi là **sản phẩm**, không chỉ prototype.

> **Rà lại 21/07/2026:** §2 (audit-trail entity), §3 (SoD), §4 (hiệu năng "list journal"), §7
> (Posted/HĐĐT) trước đây mô tả nguyên trạng workflow `ACC`/`EXP` đã cắt khỏi đặc tả UI (xem
> [`10-product-scope-boundary.md`](./10-product-scope-boundary.md) §3.3/§9,
> [`11-domain-model.md`](./11-domain-model.md) §6 "Out-of-domain"). Đã sửa từng mục theo tương
> đương thật trong domain hiện hành (`ImportBatch`/`PeriodCertification`/`CreditLimit`/`WaccParams`/
> `Covenant`/`CashForecastRun`); mục nào không có tương đương thật (SoD maker-checker, HĐĐT) ghi rõ
> "không áp dụng" thay vì mô tả workflow đã cắt.

---

## 1. Phân loại dữ liệu

| Loại | Ví dụ | Yêu cầu |
|------|-------|---------|
| Bí mật | Token HĐĐT, kết nối NH | Mã hóa at-rest; không log full token |
| Cá nhân / DN nhạy cảm | MST, STK, số tiền lương stub | RBAC; mask trên UI role thấp |
| Tài chính | Số dư, BCTC, KPI | Audit đọc với role CFO+ *(tuỳ chính sách)* |
| Công khai nội bộ | Danh mục chi phí | |

---

## 2. Rem authenticity — Audit trail

Mọi thay đổi trên:

`ImportBatch` (publish), `PeriodCertification` (certify/reopen), `CreditLimit`, `WaccParams`, `Covenant`, `CashForecastRun` (version/lock).

| Field AuditLog | Bắt buộc |
|----------------|:--------:|
| `id`, `at`, `actorId`, `actorRole` | ✓ |
| `entityType`, `entityId` | ✓ |
| `action` (Create/Update/Status/Delete) | ✓ |
| `beforeJson`, `afterJson` (diff ok) | ✓ |
| `requestId` / correlation | ✓ |
| `ip` / userAgent | khuyến nghị |

**UI:** màn “Lịch sử” drawer trên chứng từ quan trọng (import DATA, chốt kỳ GOV, cấu hình SYS-05).

**Giữ liệu:** ≥ **36 tháng** online (MVP); archive policy ghi ở Phase 2.

---

## 3. Phân quyền & SoD

| Rule | |
|------|--|
| RBAC theo ma trận SYS-04 | Enforced API + UI |
| SoD (maker-checker "tạo ≠ duyệt cùng bước") | **Không áp dụng** — domain MVP không có luồng duyệt nhiều bước kiểu EXP (đã cắt, xem `11-domain-model.md` §6). Ràng buộc thật là RBAC theo vai trò (dòng dưới), không phải người tạo khác người duyệt |
| Khóa kỳ | Chỉ KTT certify; QTV reopen + lý do bắt buộc |
| Formula authoring | QTV/CFO — không KT thường sửa `#CT` production |

---

## 4. Hiệu năng (mục tiêu MVP)

| Kịch bản | Mục tiêu |
|----------|----------|
| List AR/AP open items 1 kỳ ≤ 5k dòng (paged 50) | p95 < 1,5s |
| Aging AR 10k HĐ snapshot | job EOD < 10 phút |
| Dashboard HOME | p95 < 2s (có cache KPI) |
| Evaluate 1 formula | p95 < 500ms |
| 13-week forecast run | < 3s |

Volume giả định MVP: 1 org, ≤ 50 user, ≤ 100k dòng AR/AP invoice + bank txn / năm (không có journal
lines trong domain MVP — xem `11-domain-model.md` §6).

---

## 5. Availability & backup

| Hạng mục | MVP |
|----------|-----|
| RPO | ≤ 24h |
| RTO | ≤ 8h (giờ hành chính) |
| Backup | Daily DB + config |
| Health | `/health` BE, ping HĐĐT không block login |

---

## 6. Quan sát & lỗi

- Correlation id trên mọi API  
- Log không chứa token / full STK (mask)  
- Metric: job fail, covenant warning count, số kỳ có cảnh báo lệch số dư NH (soft warning, xem §7)  

---

## 7. Tuân thủ & lưu vết dữ liệu

- Không xóa cứng dữ liệu import đã gắn vào kỳ đã `Certified` — chỉ **Reopen** kỳ (QTV, kèm lý do
  bắt buộc, xem §3) rồi nạp lại/điều chỉnh qua DATA-02/06 (thay `Posted`/JE: domain MVP không có
  bút toán để "điều chỉnh/đảo", xem `11-domain-model.md` §6)
- Export Excel/PDF có watermark org + kỳ *(khuyến nghị)*
- HĐĐT: **không áp dụng** — HĐĐT ops đã cắt khỏi MVP (`10-product-scope-boundary.md` §3.3); nếu
  Scope mở lại tường minh, bổ sung lại mục lưu mã tra cứu/UUID nhà cung cấp khi đó

---

## 8. Checklist BA → Dev

- [ ] AuditLog entity trong domain  
- [ ] Mã lỗi VN §12  
- [ ] Mask STK trên role NV  
- [ ] Reopen period bắt buộc `reason`  
- [ ] Test RBAC role restriction (certify=KTT, reopen=QTV, formula authoring=QTV/CFO) trong catalog test — không phải SoD maker-checker, xem §3  

---

## Liên kết

- Domain: [11-domain-model.md](./11-domain-model.md)  
- API errors: [12-api-and-events.md](./12-api-and-events.md)  
- Pháp lý: [../catalog/phap-ly-vn.md](../catalog/phap-ly-vn.md)  
