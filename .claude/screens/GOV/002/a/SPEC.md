# GOV-002A — Trạng thái Hợp nhất (Consolidation Status)

## Overview

|                |                                          |
|----------------|------------------------------------------|
| **Loại**       | Monitoring                               |
| **Phân hệ**    | GOV (Governance)                         |
| **Parent**     | GOV-001 (Chốt kỳ báo cáo)                |
| **Menu**       | Quản trị → Hợp nhất BCTC → Trạng thái    |
| **Persona chính** | KTT, QTV                             |
| **Priority**   | P1                                       |
| **Độ chín**    | C                                        |
| **Screen Type**| S2 Monitoring                            |
| **Pattern**    | R-fin-L-02 (Data Table)                  |
| **Bounded Context** | Consolidation Governance            |

---

## 1. Mục đích

Hiển thị trạng thái hợp nhất BCTC theo từng đơn vị trong hệ thống, cho phép người dùng theo dõi tiến độ hợp nhất, xác định đơn vị đang xử lý hoặc chờ xử lý, và xuất báo cáo trạng thái.

## 2. User story

> Là **KTT**, tôi muốn **xem trạng thái hợp nhất BCTC của từng đơn vị**, để **biết đơn vị nào đã hoàn thành, đang xử lý hoặc chưa bắt đầu**, từ đó theo dõi tiến độ chốt kỳ.

## 3. Điều kiện vào / Deep-link

| Từ              | Điều kiện         | Đến tiếp           |
|-----------------|-------------------|---------------------|
| GOV-001         | Sau khi chốt kỳ | GOV-002             |
| Menu            | "Quản trị → Hợp nhất BCTC → Trạng thái" | GOV-002 |
| Deep-link       | `/view/gov/002/a` | GOV-002             |

## 4. Bố cục (wire)

**Pattern:** SDL-A (Master List) với zone Z-CMD/Z-WORK.

```
FULL SCREEN
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [🔄 Làm mới]  [📤 Xuất Excel]                                                │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ BẢNG TRẠNG THÁI HỢP NHẤT ───────────────────────────────────────────┐   │
│ │ Đơn vị          | Mã   | Kỳ     | Trạng thái | Tiến độ | Cập nhật cuối │   │
│ │────────────────|------|--------|----------|---------|---------------│   │
│ │ Công ty TNHH ABC| ABC  | Q3/2024| Hoàn thành | 100%    | 30/09/2024    │   │
│ │ Công ty CP XYZ  | XYZ  | Q3/2024| Hoàn thành | 100%    | 29/09/2024    │   │
│ │ Chi nhánh HCM   | HCM  | Q3/2024| Đang xử lý | 65%     | 15/10/2024    │   │
│ │ Chi nhánh ĐN    | DN   | Q3/2024| Đang chờ   | 0%      | 10/10/2024    │   │
│ └───────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│ [Toast: Thông báo thành công/lỗi]                                            │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Badge màu xanh: Hoàn thành (done)
- Badge màu vàng: Đang chờ (pending)
- Badge màu xám: Đang xử lý (processing)
- Progress bar hiển thị tỷ lệ phần trăm hoàn thành
- Nút [Làm mới] tải lại dữ liệu
- Nút [Xuất Excel] xuất bảng trạng thái

## 5. Truong & control

| Mã                     | Label VN            | Kieu        | Nguồn / Ghi chú                          |
|------------------------|---------------------|-------------|--------------------------------------------|
| `unitName`             | Đơn vị              | Text        | Tên đơn vị kiểm toán                      |
| `unitCode`             | Mã                  | Text        | Mã đơn vị                                 |
| `period`               | Kỳ                  | Text        | Kỳ báo cáo (ví dụ: Q3/2024)               |
| `status`               | Trạng thái          | Badge       | done/pending/processing                   |
| `progress`             | Tiến độ             | Progress bar| 0–100%                                    |
| `lastUpdated`          | Cập nhật cuối       | Text        | Thời gian cập nhật gần nhất               |

## 6. Hanh dong

| Nut / Action          | Ket qua                              | Use Case     |
|-----------------------|--------------------------------------|--------------|
| **Làm mới**           | Tải lại dữ liệu trạng thái hợp nhất   | UC-GOV-002   |
| **Xuất Excel**        | Xuất bảng trạng thái ra Excel         | UC-GOV-002   |

## 7. State Machine

| State       | Trigger                | UI                                   |
|-------------|------------------------|--------------------------------------|
| `INITIAL`   | Screen mount           | Skeleton loader                      |
| `LOADING`   | Data fetch in-flight   | Skeleton loader                      |
| `LOADED`    | Consolidation data received | Table populated with badges     |
| `ERROR`     | API failure            | Error banner + Retry                 |

## 8. §36A — Domain Traceability

| # | Screen Item       | Type     | Domain Meaning          | DTO Field       | Use Case   | State | Interaction          |
|---|-------------------|----------|-------------------------|-----------------|------------|-------|----------------------|
| 1 | screenTitle       | header   | Screen identity         | —               | —          | —     | —                    |
| 2 | refreshBtn        | button   | Refresh data            | —               | UC-GOV-002 | LOADED| Click → reload       |
| 3 | exportBtn         | button   | Export to Excel         | —               | UC-GOV-002 | LOADED| Click → download     |
| 4 | consolidationTable| table    | Consolidation unit list | ConsolidationRecord[] | UC-GOV-002 | LOADED| —                  |
| 5 | colUnit           | table-col| Unit name               | unitName        | —          | —     | —                    |
| 6 | colCode           | table-col| Unit code               | unitCode        | —          | —     | —                    |
| 7 | colPeriod         | table-col| Period                  | period          | —          | —     | —                    |
| 8 | colStatus         | table-col| Consolidation status    | status          | —          | —     | Badge                |
| 9 | colProgress       | table-col| Progress percent        | progress        | —          | —     | Progress bar         |
| 10| colLastUpdated    | table-col| Last updated            | lastUpdated     | —          | —     | —                    |
| 11| badgeDone         | badge    | Status = done           | status='done'   | —          | —     | Green badge          |
| 12| badgePending      | badge    | Status = pending        | status='pending'| —          | —     | Yellow badge         |
| 13| badgeProcessing   | badge    | Status = processing     | status='processing'| —        | —     | Gray badge           |
| 14| loadingSkeleton   | skeleton | Loading state           | —               | —          | LOADING| —                   |
| 15| errorBanner       | error    | API error               | —               | —          | ERROR | + Retry              |

**Total: 15 items. Target: >= 10. Status: PASS.**

## 9. I18N Keys

| Key | Vietnamese | English | Notes |
|-----|------------|---------|-------|
| GOV002_SCREEN_NAME | GOV-002 — Trạng thái Hợp nhất | GOV-002 — Consolidation Status | Header |
| GOV002_LOADING | Đang tải... | Loading... | Loading |
| GOV002_ERROR | Đã xảy ra lỗi | An error occurred | Error |
| GOV002_NO_DATA | Không có dữ liệu | No data | Empty |
| GOV002_SAVE | Lưu | Save | Button |
| GOV002_CANCEL | Hủy | Cancel | Button |
| GOV002_DELETE | Xóa | Delete | Button |
| GOV002_EDIT | Sửa | Edit | Button |
| GOV002_ADD | Thêm | Add | Button |
| GOV002_EXPORT | Xuất Excel | Export Excel | Button |
| GOV002_REFRESH | Làm mới | Refresh | Button |
| GOV002_SEARCH | Tìm kiếm | Search | Button |
| GOV002_FILTER | Lọc | Filter | Button |
| GOV002_CONFIRM | Xác nhận | Confirm | Button |
| GOV002_SUCCESS | Thành công | Success | Toast |
| GOV002_REQUIRED | Bắt buộc | Required | Validation |
| GOV002_INVALID | Không hợp lệ | Invalid | Validation |
| GOV002_UNIT | Đơn vị | Unit | Table column |
| GOV002_CODE | Mã | Code | Table column |
| GOV002_PERIOD | Kỳ | Period | Table column |
| GOV002_STATUS | Trạng thái | Status | Table column |
| GOV002_PROGRESS | Tiến độ | Progress | Table column |
| GOV002_LAST_UPDATED | Cập nhật cuối | Last Updated | Table column |
| GOV002_DONE | Hoàn thành | Completed | Badge |
| GOV002_PENDING | Đang chờ | Pending | Badge |
| GOV002_PROCESSING | Đang xử lý | Processing | Badge |

**Total: 24 keys. Target: >= 15. Status: PASS.**

## 10. Liên kết

- **Parent**: GOV-001 (Chốt kỳ báo cáo)
- **Entity**: ConsolidationRecord (unitName, unitCode, period, status, progress, lastUpdated)
- **Domain**: Governance / Consolidation
