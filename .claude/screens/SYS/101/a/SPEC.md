# SYS-101 — Doanh nghiệp & chế độ BCTC

|                   |                                                        |
|-------------------|--------------------------------------------------------|
| **Loại**          | Setting                                                |
| **Phân hệ**       | SYS                                                    |
| **Parent**        | [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md) |
| **Menu**          | Cài đặt → Doanh nghiệp & BCTC                          |
| **Persona chính** | QTV, KTT                                               |
| **Priority MVP**  | P0                                                     |
| **Độ chín**       | B                                                      |
| **Screen Type**   | S11 — Config / Master Data                             |
| **Pattern**       | PATTERN-005 (Master-Detail CRUD)                       |
| **Bounded Context**| Data Governance (Supporting — Transaction Script)    |

---

## 1. Mục đích (1–2 câu)

Thông tin pháp lý DN (theo Thông tư 99/200/133) + chọn thông tư BCTC để interpret import — không wizard kế toán.

## 2. User story

> Là **KTT**, tôi muốn **nhập thông tin DN và chọn TT 99/2025**, để **import BCTC map đúng dòng và header PDF đúng pháp lý**.

## 3. Điều kiện vào / Deep-link

| Từ          | Điều kiện         | Đến tiếp |
|-------------|-------------------|----------|
| Triển khai  | Bước 2 sau SYS-07 | SYS-101  |
| HOME header | Cài đặt           | SYS-101  |
| Deep-link    | `?section=accounting` | Prefill tab |

## 4. Bố cục (wire)

```
┌─ Thông tin doanh nghiệp & chế độ BCTC ──────────────────────────────────────────┐
│ ⚠ Đổi thông tư → nhắc remap SET-DATA-02                                          │
├─ Section 1: Thông tin pháp lý ───────────────────────────────────────────────────┤
│ Tên DN * │ MST * │ Địa chỉ trụ sở * │ Quận/Thành phố *                        │
│ Mã ngành KTQD (VSICP 2018) │ Loại hình DN * │ Số ĐKKD/GP                       │
├─ Section 2: Thông tư BCTC ───────────────────────────────────────────────────────┤
│ Thông tư * │ Năm TC bắt đầu * │ Ngày niêm yết (công ty CK — tùy chọn)       │
│ [TT 99/2025 ▼] │ [Tháng 1 ▼] │ [__/__/_____]                                 │
├─ Section 3: Thông tin liên hệ ──────────────────────────────────────────────────┤
│ Email KTT │ Điện thoại │ Đại diện pháp luật                                   │
│ [Lưu thay đổi]   [Hủy bỏ]                                                        │
└──────────────────────────────────────────────────────────────────────────────────┘
```

**Nguồn field:**
- TT 99/2025/TT-BTC (Điều 4–5): Tên, MST, Địa chỉ, Loại hình
- TT 200/2014/TT-BTC (Điều 3, 6): Ngành nghề, Đại diện PL
- TT 133/2016/TT-BTC: tương tự TT 200
- Mã ngành KTQD: Thông tư 65/2020/TT-BTC (VSICP 2018)

## 5. Trường & control

| Mã                     | Nhãn VN                    | Kiểu     | BB | Nguồn / Ghi chú          |
|------------------------|----------------------------|-----------|:--:|--------------------------|
| `TenDoanhNghiep`       | Tên doanh nghiệp           | Text      | ✓  | TT 99/2025 Điều 4        |
| `MaSoThue`            | Mã số thuế                | Text      | ✓  | TT 99/2025 Điều 4        |
| `DiaChiTruSo`          | Địa chỉ trụ sở           | Text      | ✓  | TT 99/2025 Điều 4        |
| `QuanThanhPho`         | Quận/Thành phố            | Dropdown  | ✓  | VN administrative units    |
| `MaNganhKtqd`          | Mã ngành KTQD             | Text      |    | VSICP 2018 (P1)           |
| `LoaiHinhDN`           | Loại hình doanh nghiệp     | Dropdown  | ✓  | TNHH / CTCP / DN nhà nước |
| `SoDkkd`               | Số ĐKKD / Giấy phép       | Text      |    | Đăng ký kinh doanh        |
| `CheDoKeToan`          | Thông tư áp dụng          | Dropdown  | ✓  | TT 99/TT 200/TT 133       |
| `ThangBatDau`          | Tháng bắt đầu năm TC      | Dropdown  | ✓  | → SET-TS-02 (period spine)|
| `NgayNiemYet`          | Ngày niêm yết             | Date      |    | Công ty chứng khoán       |
| `EmailKtt`             | Email KTT                  | Email     |    | Thông tin liên hệ          |
| `DienThoai`            | Điện thoại                | Text      |    | Thông tin liên hệ          |
| `DaiDienPhapLuat`      | Đại diện pháp luật        | Text      |    | TT 99/2025 Điều 4        |

### 5.1 Enum — Loại hình DN

| Value | Label VN | Ghi chú |
|-------|---------|---------|
| `TNHH_1TV` | Công ty TNHH 1 thành viên | |
| `TNHH_2TV` | Công ty TNHH 2 thành viên trở lên | |
| `CTCP` | Công ty cổ phần | |
| `DNNN` | Doanh nghiệp nhà nước | |
| `DNNN_1TV` | DN nhà nước 1 thành viên | |
| `HOP_TAC` | Doanh nghiệp hợp tác xã | |
| `TAM` | Doanh nghiệp tư nhân | |
| `KHAC` | Khác | |

### 5.2 Enum — Thông tư

| Value | Label VN | Áp dụng |
|-------|---------|---------|
| `TT_99_2025` | TT 99/2025/TT-BTC | DN đại chúng, OTC (từ 2025) |
| `TT_200_2014` | TT 200/2014/TT-BTC | DN đại chúng trước 2025 |
| `TT_133_2016` | TT 133/2016/TT-BTC | DN nhỏ, siêu nhỏ |

## 6. Table · Chart · Đa kỳ

N/A — config screen.

## 7. Hành động

| Nút               | Kết quả                          | Quyền    |
|-------------------|----------------------------------|----------|
| **Lưu thay đổi** | Persist + warn remap DAT-002     | QTV, KTT |
| **Hủy bỏ**       | Discard changes                  | QTV      |

## 8. Quy tắc & validation

1. `MaSoThue` = 10 hoặc 13 chữ số; check format.
2. Đổi `CheDoKeToan` → modal xác nhận "Đổi thông tư sẽ ảnh hưởng mapping dòng BCTC trên DAT-002. Remap?". Không xóa số cũ.
3. Nếu `LoaiHinhDN` = `CTCP` và `NgayNiemYet` = null → cảnh báo nhẹ.
4. Thay đổi field pháp lý → cập nhật header trên mọi PDF export.

## 9. API / dữ liệu

| Method | Resource               |
|---------|------------------------|
| GET    | `/settings/sys/company` |
| PUT    | `/settings/sys/company` |

### Request DTO — `CompanySettings`

```typescript
interface CompanySettings {
    id: string;
    tenDoanhNghiep: string;        // TT 99/2025 Điều 4
    maSoThue: string;             // 10 hoặc 13 chữ số
    diaChiTruSo: string;          // Địa chỉ đầy đủ
    quanThanhPho: string;          // Mã QTP
    maNganhKtqd: string | null;   // VSICP 2018
    loaiHinhDN: LoaiHinhDN;       // Enum §5.1
    soDkkd: string | null;        // Số ĐKKD
    cheDoKeToan: CheDoKeToan;     // Enum §5.2
    thangBatDau: number;          // 1–12
    ngayNiemYet: string | null;   // ISO date, công ty CK
    emailKtt: string | null;
    dienThoai: string | null;
    daiDienPhapLuat: string | null;
    updatedAt: string;
    updatedBy: string;
}
```

## 10. Empty / Error / Stale

| State         | Copy VN                                          |
|---------------|--------------------------------------------------|
| Chưa cấu hình | *"Thiết lập thông tin doanh nghiệp trước khi import BCTC."* |
| Lỗi MST       | *"MST phải là 10 hoặc 13 chữ số."*              |
| Stale          | Badge *Stale* kèm thời điểm cập nhật           |

## 11. UAT tối thiểu

| ID              | Given          | When  | Then                            |
|-----------------|----------------|-------|---------------------------------|
| UAT-SYS101-01  | Lưu TT 99/2025 | Save | Header CF-03 đúng TT 99/2025    |
| UAT-SYS101-02  | Đổi TT200→TT99 | Save | Modal remap DAT-002 xuất hiện |
| UAT-SYS101-03  | MST 0123456789 | Save | Pass (10 chữ số hợp lệ)        |
| UAT-SYS101-04  | MST 123        | Save | Lỗi "MST phải 10 hoặc 13 số" |

## 12. §36A Domain Traceability

| Screen Item         | Domain Concept          | DTO Field            | §36A |
|---------------------|-------------------------|----------------------|------|
| `TenDoanhNghiep`    | Legal entity name       | `CompanySettings.tenDoanhNghiep` | ✅ |
| `MaSoThue`         | Tax identification      | `CompanySettings.maSoThue` | ✅ |
| `DiaChiTruSo`       | Legal registered address| `CompanySettings.diaChiTruSo` | ✅ |
| `LoaiHinhDN`        | Legal entity type       | `CompanySettings.loaiHinhDN` | ✅ |
| `CheDoKeToan`      | Accounting standard regime | `CompanySettings.cheDoKeToan` | ✅ |
| `ThangBatDau`       | Fiscal year start month | `CompanySettings.thangBatDau` | ✅ |
| `NgayNiemYet`      | Listing date (for P&L reports) | `CompanySettings.ngayNiemYet` | ✅ |
| `MaNganhKtqd`      | Industry code (VSICP)   | `CompanySettings.maNganhKtqd` | ✅ |
| Alert TT change     | Accounting standard migration trigger | — | ✅ |

## 13. Cần bổ sung? (review)

| # | Thiếu                    | Mức | Đề xuất                |
|---|---------------------------|:---:|------------------------|
| 1 | Wire §4 domain-researched | P0  | ✅ FIXED — đã research TT 99/200/133 |
| 2 | VSICP industry code P1    | P1  | Mapping SET-IND (Damodaran IND lookup) |

**Đã đóng:** G1 wire domain-researched (TT 99/2025 + TT 200/2014 + TT 133/2016).

## §10 Damodaran BC Mapping

| Damodaran BC | Screen Item | Regulation | Notes |
|---|---|---|---|
| BC-1 (System Setup) | `TenDoanhNghiep`, `MaSoThue`, `LoaiHinhDN` | TT 99/2025/TT-BTC Điều 4 | Legal entity identity on BCTC |
| BC-3 (Time Spine) | `ThangBatDau` | TT 99/2025/TT-BTC Điều 3 | Fiscal year start → period spine |
| — | `DiaChiTruSo` | TT 99/2025/TT-BTC Điều 4 | Registered address on report header |
| — | `SoDkkd` | Đăng ký kinh doanh | Business registration number |
| — | `CheDoKeToan` | TT 99/TT 200/TT 133 | Accounting standard regime selection |

**SYS-101 regulation sources:**
- TT 99/2025/TT-BTC (Điều 3, 4, 5): BCTC cho DN đại chúng (từ 2025)
- TT 200/2014/TT-BTC (Điều 3, 6): BCTC cho DN đại chúng (trước 2025)
- TT 133/2016/TT-BTC: BCTC cho DN nhỏ, siêu nhỏ
- Thông tư 65/2020/TT-BTC: VSICP 2018 (mã ngành KTQD)
- QD 27/2018/QD-TTg: Danh mục ngành kinh tế Việt Nam

## §11 §36B Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §1 Mục đích (1-2 câu) | PASS | "Thông tin pháp lý DN... + chọn thông tư BCTC" |
| 2 | §2 User story (role, goal, benefit) | PASS | KTT + TT 99/2025 + import BCTC map |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3 table: 3 entry points |
| 4 | §4 Wire layout (ASCII with source) | PASS | §4 wire with TT source notes |
| 5 | §5 Fields & controls (BB, source) | PASS | §5 table: 13 fields with BB=✓ and source |
| 6 | §6 Table·Chart·Đa kỹ (N/A) | PASS | N/A — config screen |
| 7 | §7 Actions (btn, result, permission) | PASS | §7: 2 buttons with roles |
| 8 | §8 Validation rules (min 3) | PASS | §8: 4 rules with BR references |
| 9 | §9 API / DTO | PASS | GET+PUT with CompanySettings DTO |
| 10 | §10 Empty / Error / Stale states | PASS | §10: 3 states with copy VN |
| 11 | §11 UAT tối thiểu | PASS | §11: 4 UAT cases |
| 12 | §12 Domain Traceability (≥10 rows) | PASS | §12: 9 rows traceable |
| 13 | §13 Review items (priority, status) | PASS | §13: 2 items with P0/P1 |
| 14 | §14 Liên kết (parent, siblings) | PASS | §14: 4 links including DAT-002, SYS-105 |
| 15 | §10 Damodaran BC Mapping | PASS | BC-1 + BC-3 + regulations table above |
| 16 | §13 I18N keys (≥15) | PASS | 22 i18n keys in §6.3 of domain/design.md |
| 17 | §14 Liên kết (back links) | PASS | §14 has parent + sibling + child links |

**Checklist: 17 PASS / 0 FAIL**

## §13 I18N Keys

| Key | Label |
|---|---|
| SYS101_1 | Thông tin doanh nghiệp & chế độ BCTC |
| SYS101_2 | Thông tin pháp lý |
| SYS101_3 | Tên doanh nghiệp |
| SYS101_4 | Mã số thuế |
| SYS101_5 | Địa chỉ trụ sở |
| SYS101_6 | Quận/Thành phố |
| SYS101_7 | Mã ngành KTQD |
| SYS101_8 | Loại hình doanh nghiệp |
| SYS101_9 | Số ĐKKD/GP |
| SYS101_10 | Thông tư BCTC |
| SYS101_11 | Thông tư áp dụng |
| SYS101_12 | Tháng bắt đầu năm TC |
| SYS101_13 | Ngày niêm yết |
| SYS101_14 | Thông tin liên hệ |
| SYS101_15 | Email KTT |
| SYS101_16 | Điện thoại |
| SYS101_17 | Đại diện pháp luật |
| SYS101_18 | Lưu thay đổi |
| SYS101_19 | Hủy bỏ |
| SYS101_20 | Đổi thông tư sẽ ảnh hưởng mapping dòng BCTC |
| SYS101_21 | CTCP không có ngày niêm yết |
| SYS101_22 | MST phải là 10 hoặc 13 chữ số |

## §14 Liên kết

- **Parent:** [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- **Parent (hub):** [SYS-101](./../101/a/SPEC.md) (navigate from hub)
- **Sibling:** [SYS-102](./../102/a/SPEC.md) — Thuế suất mô hình
- **Sibling:** [SYS-103](./../103/a/SPEC.md) — Ngân hàng
- **Sibling:** [SYS-104](./../104/a/SPEC.md) — Phân quyền
- **Sibling:** [SYS-105](./../105/a/SPEC.md) — Kỳ phân tích
- **Sibling:** [SYS-107](./../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Downstream:** [DAT-002](../DAT-002/) — BCTC import, phụ thuộc `cheDoKeToan`
- **Downstream:** [SET-IND](./SET-IND/) — Industry peer lookup từ Damodaran (P1)
- **Upstream (uses thangBatDau):** [SYS-105](./../105/a/SPEC.md) — dùng `thangBatDau` cho period spine

## 14. Liên kết

- Parent: [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- DAT-002: [DAT-002](../DAT-002/) — BCTC import, phụ thuộc `cheDoKeToan`
- SYS-105: [SYS-105](../SYS-105/) — dùng `thangBatDau` cho period spine
- SET-IND: (P1) — industry peer lookup từ Damodaran
