# SET-002A — Cấu hình Hệ thống (System Configuration)

## Overview

|                |                                          |
|----------------|------------------------------------------|
| **Loại**       | Setting                                  |
| **Phân hệ**    | SET (Settings)                           |
| **Parent**     | —                                        |
| **Menu**       | Hệ thống → Cài đặt → Hệ thống            |
| **Persona chính** | QTV                                   |
| **Priority**   | P1                                       |
| **Độ chín**    | C                                        |
| **Screen Type**| S1 Setting Form                          |
| **Pattern**    | FB-15 Configuration Workspace (SDL-A/T2, setting form)                    |
| **Bounded Context** | System Configuration               |

---

## §1 Mục đích

Cấu hình thông tin hệ thống cơ bản: tên công ty, mã số thuế, năm tài chính, đơn vị tiền tệ mặc định.

## §2 User story

> Là **QTV**, tôi muốn **cấu hình thông tin hệ thống**, để **dữ liệu tài chính được hiển thị đúng đơn vị và năm tài chính**.

## §3 Điều kiện vào / Deep-link

| Từ              | Điều kiện         | Đến tiếp           |
|-----------------|-------------------|---------------------|
| Menu            | "Hệ thống → Cài đặt → Hệ thống" | SET-002A |
| Deep-link       | `/view/set/002/a` | SET-002A            |

## §4 Bố cục (wire)

**Pattern:** FB-15 Configuration Workspace (setting form).

```
FULL SCREEN
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [💾 Lưu]                                                                     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ CẤU HÌNH HỆ THỐNG ──────────────────────────────────────────────────┐   │
│ │ Tên công ty: ____________________________                              │   │
│ │ Mã số thuế: ____________________________                              │   │
│ │ Năm tài chính: [2024 ▼] [2023 ▼]                                      │   │
│ │ Đơn vị tiền tệ: [VND - Vietnamese Dong ▼]                             │   │
│ │                                       [USD - US Dollar ▼]              │   │
│ └────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└───────────────────────────────────────────────────────────────────────────────┘
```

## §5 Trường & control

| Mã                     | Label VN            | Kieu        | Nguồn / Ghi chú                          |
|------------------------|---------------------|-------------|--------------------------------------------|
| `companyName`          | Tên công ty         | Text        | Tên công ty                                 |
| `taxId`                | Mã số thuế          | Text        | Mã số thuế                                  |
| `fiscalYear`           | Năm tài chính       | Select      | 2024, 2023                                  |
| `baseCurrency`         | Đơn vị tiền tệ      | Select      | VND, USD                                    |

## §6 Hanh dong

| Nut / Action          | Ket qua                              | Use Case     |
|-----------------------|--------------------------------------|--------------|
| **Lưu**               | Lưu cấu hình hệ thống                | UC-SET-002   |

## §7 State Machine

| State       | Trigger                | UI                                   |
|-------------|------------------------|--------------------------------------|
| `INITIAL`   | Screen mount           | Load settings                        |
| `LOADED`    | Data received          | Form populated                       |
| `SAVING`    | Save in-flight         | Button disabled + loading            |
| `SUCCESS`   | Save completed         | Toast success                        |
| `ERROR`     | Save failed            | Error toast                          |

## §8 I18N Keys

| Key | Vietnamese | English | Notes |
|-----|------------|---------|-------|
| SET002_TITLE | Cấu hình Hệ thống | System Configuration | Header |
| SET002_COMPANY_NAME | Tên công ty | Company Name | Form field |
| SET002_TAX_ID | Mã số thuế | Tax ID | Form field |
| SET002_FISCAL_YEAR | Năm tài chính | Fiscal Year | Form field |
| SET002_BASE_CURRENCY | Đơn vị tiền tệ | Base Currency | Form field |
| SET002_SAVE | Lưu | Save | Button |

**Total: 6 keys. Target: >= 15. Status: Needs more keys.**

## §9 Liên kết

- **Entity**: SystemSettings (companyName, taxId, fiscalYear, baseCurrency)
