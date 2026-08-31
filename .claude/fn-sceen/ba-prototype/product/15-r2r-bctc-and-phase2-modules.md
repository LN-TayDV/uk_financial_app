# 15 — R2R / BCTC · Module Phase 1.1 & Phase 2

> Làm rõ độ sâu **Record-to-Report** và các module thế giới sẽ bổ sung sau MVP.

---

## 1. R2R nhẹ trong MVP

| Bước R2R chuẩn | MVP | Ghi chú |
|----------------|-----|---------|
| Source documents | EXP, bank, AR/AP collect, JE tay | |
| Journal entry | ACC-02 | INV-01 |
| Subledgers | AR/AP/Cash | Không Inventory/FA |
| Trial balance | API `/reports/trial-balance` | |
| Adjustments | JE điều chỉnh + bank rec | |
| Close / lock | SYS-05 | |
| Statutory reports | B03 có UI; B01/B02 xem hoặc import | §2 |
| Management reports | CFO pack | |

---

## 2. BCTC Việt Nam — mức hỗ trợ

| Mẫu | Tên | MVP | Phase 1.1 |
|-----|-----|-----|-----------|
| B01 | CDKT (BS) | Import **hoặc** báo cáo rút gọn từ TB | Đầy đủ hơn theo TT đang chọn |
| B02 | KQHĐKD (P&L) | Import **hoặc** rút gọn | Đầy đủ hơn |
| B03 | LCTT | MAIN-CF-03 | Nâng gián tiếp đầy đủ |
| Thuyết minh | — | Out | Template tối thiểu |

**Quy tắc:** Header BCTC luôn in `TenDoanhNghiep`, `MaSoThue`, `CheDoKeToan`, kỳ.

Map TB → dòng B01/B02: bảng mapping theo TT lưu trong SET-ACC (chi tiết do SME điền khi chọn TT).

---

## 3. Phase 1.1 — Lịch vay & chi định kỳ (Treasury realism)

### 3.1 LoanContract + LoanScheduleLine

| Field | Mô tả |
|-------|-------|
| `loanId`, NH, gốc, ngày giải ngân | |
| `Kd`, phương thức (gốc đều / gốc cuối) | |
| Lịch: `dueDate`, `principal`, `interest`, `status` | |

**Feed CF-02:** dòng `Chi chắc` = gốc+lãi đến hạn tuần.  
**Feed CFO:** `Kd` → WACC; số dư vay → Debt/EBITDA.

**Màn gợi ý:** không bắt buộc màn mới — tab trong SET-SYS-03 / SET-CFO hoặc subview CF-02 “Nợ vay”.

### 3.2 RecurringPayment (payroll stub)

| Field | Mô tả |
|-------|-------|
| Tên (Lương kỳ 1, Thuê VP…) | |
| Số tiền ước / ngày trong tháng | |
| Active | |

Feed CF-02 `Chi ước` hoặc `Chi chắc` tùy cấu hình.

---

## 4. SET-MKT-01 & SET-IND-01 (chính thức hóa đề xuất)

| Màn | Mục tiêu | Fields chính |
|-----|----------|--------------|
| SET-MKT-01 | Lịch sử Rf, ERP, FX; stale warning | series `mkt.*` |
| SET-IND-01 | Benchmark ngành theo năm | `DSO_Nganh`, … |

Gắn UI: SYS menu hoặc CFO settings group.  
Chi tiết field: [../catalog/params-market-industry-bank.md](../catalog/params-market-industry-bank.md).

---

## 5. Phase 2 modules (backlog có chủ)

| Module ID | Tên VN | Process thế giới | Entity mới (ví dụ) | Priority gợi ý |
|-----------|--------|------------------|--------------------|----------------|
| INV | Tồn kho & giá vốn | WC / CCC full | `StockMove`, DIO | Cao nếu DN sản xuất/TM |
| FA | TSCĐ & KH | R2R | `FixedAsset`, `DepRun` | Cao nếu CapEx lớn |
| PUR | Mua hàng PO/GR | P2P full | `PO`, `GR`, 3-way | Cao anti-fraud |
| SAL | Bán hàng & DT | O2C full | `SO`, `SalesInvoice` | Cao nếu chưa có CRM/ERP |
| FX | Đa tiền tệ | Treasury | reval JE | TBĐ |
| CON | Hợp nhất | Group | elim | TBĐ |
| TAX | Tờ khai thuế | Compliance | VAT return | Cao trước go-live “thế kế toán” |
| TRD | Deal treasury | Treasury full | FX forward, deposit | Thấp SME |

Mỗi module Phase 2 khi mở: bootstrap screen-agent + cập nhật scope boundary.

---

## 6. CCC khi chưa có Inventory

Trên UI MVP:

```
CCC = DSO + DIO − DPO
DIO: N/A (chưa phân hệ tồn kho) — hiển thị cảnh báo xám
```

Không假造 DIO = 0 im lặng.

---

## 7. DoD

- [ ] Chọn A/B + mức B01/B02 trong hợp đồng triển khai  
- [ ] Phase 1.1 loan/payroll có mock trong CF-02 prototype  
- [ ] Backlog Phase 2 có ID module thống nhất  
