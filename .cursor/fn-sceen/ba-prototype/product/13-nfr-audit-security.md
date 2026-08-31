# 13 — NFR · Audit · Bảo mật · Vận hành (MVP)

> Yêu cầu phi chức năng tối thiểu để gọi là **sản phẩm**, không chỉ prototype.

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

`ExpenseRequest`, `JournalEntry` (post), `FiscalPeriod` (close/lock/reopen), `CreditLimit`, `WaccParams`, `Covenant`, `BankRecSession` complete, `BudgetCell`, `CoA` (đổi TK).

| Field AuditLog | Bắt buộc |
|----------------|:--------:|
| `id`, `at`, `actorId`, `actorRole` | ✓ |
| `entityType`, `entityId` | ✓ |
| `action` (Create/Update/Status/Delete) | ✓ |
| `beforeJson`, `afterJson` (diff ok) | ✓ |
| `requestId` / correlation | ✓ |
| `ip` / userAgent | khuyến nghị |

**UI:** màn “Lịch sử” drawer trên chứng từ quan trọng (ACC, EXP, SYS-05).

**Giữ liệu:** ≥ **36 tháng** online (MVP); archive policy ghi ở Phase 2.

---

## 3. Phân quyền & SoD

| Rule | |
|------|--|
| RBAC theo ma trận SYS-04 | Enforced API + UI |
| SoD EXP | Tạo ≠ duyệt cùng bước |
| Khóa kỳ | Chỉ KTT close; QTV reopen + lý do bắt buộc |
| Formula authoring | QTV/CFO — không KT thường sửa `#CT` production |

---

## 4. Hiệu năng (mục tiêu MVP)

| Kịch bản | Mục tiêu |
|----------|----------|
| List journal 1 kỳ ≤ 5k dòng (paged 50) | p95 < 1,5s |
| Aging AR 10k HĐ snapshot | job EOD < 10 phút |
| Dashboard HOME | p95 < 2s (có cache KPI) |
| Evaluate 1 formula | p95 < 500ms |
| 13-week forecast run | < 3s |

Volume giả định MVP: 1 org, ≤ 50 user, ≤ 100k journal lines / năm.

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
- Metric: job fail, covenant warning count, bank-rec diff open  

---

## 7. Tuân thủ & chứng từ điện tử

- Không xóa cứng chứng từ đã `Posted` — chỉ điều chỉnh / đảo  
- Export Excel/PDF có watermark org + kỳ *(khuyến nghị)*  
- HĐĐT: lưu mã tra cứu / UUID nhà cung cấp khi có  

---

## 8. Checklist BA → Dev

- [ ] AuditLog entity trong domain  
- [ ] Mã lỗi VN §12  
- [ ] Mask STK trên role NV  
- [ ] Reopen period bắt buộc `reason`  
- [ ] Test SoD trong catalog test  

---

## Liên kết

- Domain: [11-domain-model.md](./11-domain-model.md)  
- API errors: [12-api-and-events.md](./12-api-and-events.md)  
- Pháp lý: [../catalog/phap-ly-vn.md](../catalog/phap-ly-vn.md)  
