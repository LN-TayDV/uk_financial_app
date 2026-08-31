# Module prototype — CF Dòng tiền & Thanh khoản

| | |
|--|--|
| **Đặc tả UI** | [`../../financial-screens/01-phan-he-dong-tien.md`](../../financial-screens/01-phan-he-dong-tien.md) |
| **Sprint** | P2 (CF-01) → P5 (CF-02) → CF-03 sau ACC |
| **Pháp lý** | VAS 03, B03, TK 111/112, TT47 |

---

## 1. Mục tiêu prototype

1. **CF-01:** Thấy tiền thật theo NH + thu/chi tuần + sổ GD.  
2. **CF-02:** Dự báo 13 tuần × 3 kịch bản, tuần thiếu hụt tô đỏ.  
3. **CF-03:** Waterfall LCTT + dòng FCF (mock từ BCTC).

---

## 2. Danh sách màn

| Mã | Prototype |
|----|-----------|
| MAIN-CF-01 | **P2 — ưu tiên** |
| MAIN-CF-02 | **P5** |
| MAIN-CF-03 | Sau có TB/BCTC mock |
| SET-CF-01 | Stub: danh sách TK NH |
| SET-CF-02 | Stub: trọng số / bật tắt scenario |

---

## 3. MAIN-CF-01 — Dashboard

### Layout

```
Tab TK: [VCB] [TCB] [Quỹ] [Tất cả]
KPI: Tổng số dư | Hệ số thanh toán nhanh (#12)
Donut phân bổ NH | Column Thu/Chi 4 tuần
Filter ngày | Grid giao dịch
```

### Series & charts

| Element | Chart | series_id |
|---------|-------|-----------|
| Phân bổ NH | Donut | derive từ balance theo TK |
| Thu/Chi | Column | `cash.in_out` grain W |
| Số dư | Line | `cash.balance` grain D |

### Grid cột

`Ngày GD | Nội dung | Thu | Chi | Số dư | Đối chiếu | Thao tác`

### #CT

`#12`, `#13` trên KPI; optional `#173–174` runway.

### Exception

- Số dư < `min_cash` (setting stub) → banner vàng  
- GD chưa đối chiếu → badge trên cột  

---

## 4. MAIN-CF-02 — Dự báo 13 tuần

### Layout

```
Scenario tabs: Cơ sở | Lạc quan | Thận trọng
Area chart closing cash 13W
Table matrix 13 hàng
Cảnh báo tuần Net < 0
[Phase 1.1] Panel nguồn: AR | AP | Nợ vay | Chi định kỳ
```

### Table matrix

| Tuần | Thu chắc | Thu ước | Chi chắc | Chi ước | Net | Closing | Scenario |
|------|----------|---------|----------|---------|-----|---------|----------|

### Series

`cash.in_out` grain `W`, `scenario` ∈ Base/Optimistic/Pessimistic.

### Nguồn giả lập thu/chi

| Dòng | Lấy mock từ |
|------|-------------|
| Thu chắc | AR đến hạn (APAR) |
| Thu ước | % collection |
| Chi chắc | AP + **lịch vay** (Phase 1.1) + recurring chắc |
| Chi ước | Giả định bổ sung (payroll Phase 1.1) |

Chi tiết entity `LoanScheduleLine` / `RecurringPayment`: [`../product/15-r2r-bctc-and-phase2-modules.md`](../product/15-r2r-bctc-and-phase2-modules.md).

### Exception

Tuần closing < 0 → hàng đỏ + list “đề xuất: trì hoãn AP / đôn đốc thu AR”.

---

## 5. MAIN-CF-03 — LCTT

### Charts

- Waterfall: LN → điều chỉnh → OCF → ICF → FCF  
- Line `cash.fcf` 12–24 tháng  

### #CT

`#4` OCF, `#10` FCF, `#1–2` NWC.

### Nhãn VN

“Báo cáo lưu chuyển tiền tệ (mẫu B03)” + `CheDoKeToan` đang chọn.

---

## 6. Setting stubs

| SET | Field tối thiểu |
|-----|-----------------|
| CF-01 | Grid TK: SoTK, TenNH, currency, active |
| CF-02 | Bật 3 scenario; % điều chỉnh thu/chi Opt/Pes |

---

## 7. Seed mock tối thiểu

- 3 TK: VCB 80 tỷ, TCB 70 tỷ, Quỹ 4,23 tỷ → tổng 154,23 tỷ  
- 30 ngày GD  
- 13 tuần forecast đủ 3 scenario  

---

## 8. Checklist

- [ ] CF-01: donut + column + grid + format VND  
- [ ] CF-02: đổi tab scenario → chart/table đổi  
- [ ] Σ thu−chi tuần = Net (assert)  
- [ ] Tooltip #CT  
- [ ] Căn cứ pháp lý 1 dòng footer  

---

## 9. Script demo (CF-01+02)

1. Mở CF-01 — chỉ tổng số dư — drill tab VCB  
2. Chỉ tuần có chi lớn  
3. Sang CF-02 — Chỉ tuần âm trên Thận trọng  
4. Mở SET-CF-02 tăng % chi Pes — giải thích impact  

---

## 10. BA Notes

```
Mock kỳ:
min_cash:
Linked APAR/EXP:
Gaps:
```
