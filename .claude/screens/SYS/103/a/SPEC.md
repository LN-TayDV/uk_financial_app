# SYS-103 — Tài khoản ngân hàng (nguồn thanh khoản)

|                   |                              |
|-------------------|------------------------------|
| **Loại**         | Setting                      |
| **Phân hệ**      | SYS                          |
| **Parent**        | [SYS-101](../101/a/SPEC.md) |
| **Menu**         | Cài đặt → Ngân hàng          |
| **Priority MVP**  | P0                           |
| **Độ chín**     | A                            |
| **Screen Type**   | S3 — Settings Form           |
| **Pattern**       | FB-15 Configuration Workspace (SDL-G — Form with Sections / PATTERN-006) |
| **Bounded Context** | Settings (Supporting — Generic) |
| **Damodaran BC**  | BC-1 (Data Sources)          |

---

## §1 Mục đích (1–2 câu)

Điểm vào cấu hình thanh khoản — link tới SET-CF-01 chi tiết và chọn TK mặc định hiển thị trên CF-01.

> **Merge decision (design note):** Cấu hình chi tiết tài khoản ngân hàng (bankName, accountNumber, GL mapping, account type) thuộc SET-CF-01 — màn này **chỉ giữ** lựa chọn TK mặc định cho CF-01 (domain §1: "SET-CF-01 = detailed config").

## §2 User story

> Là **KTT**, tôi muốn **chọn TK mặc định trên dashboard dòng tiền**, để **mở CF-01 đúng tài khoản chính**.

## §3 Điều kiện vào / Deep-link

| Từ        | Điều kiện             | Đến tiếp |
|-----------|--------------------------|----------|
| SYS-101   | Menu → Ngân hàng         | SYS-103  |
| Deep-link  | `/settings/bank-default`  | SYS-103  |

---

## §4 Bố cục (SDL-G — Form with Sections)

### 4.1 Pattern Decision

| Decision | Value | Rationale |
|---|---|---|
| Pattern | SDL-G — Form with Sections (PATTERN-006) | Singleton settings form, 1 entity (BankDefaultSettings), ≤2 fields, Save/Cancel commands — domain §1 "Transaction Script (form save)" |
| Sections | 1 section (Không có nhóm field phụ) | Form chỉ có 1 dropdown + 1 navigation link |
| Density | D2 (Settings) | domain §6.1 header |
| Anchor | bankForm | domain §6.1 header |

### 4.2 Zone Allocation

| Zone | Content | Slot |
|---|---|---|
| Z-CMD | Navigation link "Cấu hình chi tiết" (→ SET-CF-01) + Save/Cancel | linkSetCf01, saveBtn, cancelBtn |
| Z-WORK | Form section: dropdown TK mặc định CF-01 (options từ SET-CF-01, read-only) | defaultAccountDropdown, accountOption, accountOptionLabel |
| Z-FB | Loading skeleton / saved indicator / error + retry / empty-state warning + link | loadingState, savedIndicator, errorState, emptyAccountsWarning, emptyAccountsLink |

### 4.3 ASCII Wireframe

```
┌─ Ngân hàng — nguồn thanh khoản ────────────────────────────────────────┐
│ [Cấu hình chi tiết → SET-CF-01]                                        │
│                                                                         │
│  Tài khoản hiển thị mặc định trên CF-01:                               │
│  [VCB 1234567890 — Nguyễn Văn A        ▼]   ← options từ SET-CF-01    │
│                                                                         │
│  (trạng thái rỗng — BR-SYS103-02):                                     │
│  ⚠ Chưa có tài khoản — [Cấu hình CF → SET-CF-01]                       │
│                                                                         │
│                          [Lưu] [Hủy]                                   │
│  ✓ Đã lưu tài khoản mặc định (SAVED)                                   │
│  ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                                   │
└─────────────────────────────────────────────────────────────────────────┘
```


### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Bank account dropdown | BankDefaultVO.bankAccountId | Select default from SET-CF-01 bank account list |
| Default badge | defaultMatrix = true | Indicates which bank account is the system default |
| Save/cancel | BankDefaultService | Save or revert changes |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Bank dropdown | bankAccountId | BankDefaultVO.bankAccountId |
| Default badge | defaultMatrix | BankDefaultVO.defaultMatrix |

### 4.4 Slot Sheet

| Slot | Zone | Type | §36A # |
|---|---|---|---|
| headerTitle | Z-TITLE | DISPLAY | #1 |
| linkSetCf01 | Z-CMD | NAVIGATION | #2 |
| defaultAccountDropdown | Z-WORK | SELECT | #3 |
| accountOption | Z-WORK | DISPLAY | #4 |
| accountOptionLabel | Z-WORK | DISPLAY | #5 |
| emptyAccountsWarning | Z-FB | STATUS | #6 |
| emptyAccountsLink | Z-FB | NAVIGATION | #7 |
| saveBtn | Z-CMD | COMMAND | #8 |
| cancelBtn | Z-CMD | COMMAND | #9 |
| loadingState | Z-FB | FEEDBACK | #10 |
| savedIndicator | Z-FB | FEEDBACK | #11 |
| errorState | Z-FB | FEEDBACK | #12 |

### 4.5 Binding Sheet

| Slot | Bind | Source | API |
|---|---|---|---|
| defaultAccountDropdown | `BankDefaultSettingsDTO.defaultAccountId` | BankDefaultSettings | GET/PUT `/settings/sys/bank-default` |
| accountOption / accountOptionLabel | `CashFlowAccountVO[]` (id, bankName + accountNumber) | SET-CF-01 (read-only) | GET `/settings/cf/accounts` |
| saveBtn | `UpdateBankDefaultSettingsDTO { defaultAccountId }` | — | PUT `/settings/sys/bank-default` |

### 4.6 Exceptions


### 4.7 ALGO Mapping

| Damodaran BC | §36A Item | Regulation / Source | Notes |
|---|---|---|---|
| BC-1 (Data Sources) | #3 `defaultAccountDropdown` | Damodaran — Data Sources (bank account data feeding CF dashboard) | defaultAccountId chọn nguồn dữ liệu thanh khoản cho CF-01 |
| BC-1 (Data Sources) | #4 `accountOption`, #5 `accountOptionLabel` | Damodaran — Data Sources | CashFlowAccountVO[] đọc read-only từ SET-CF-01 |
| BC-1 (Data Sources) | #2 `linkSetCf01`, #7 `emptyAccountsLink` | Damodaran — Data Sources | Navigation tới nguồn cấu hình dữ liệu (SET-CF-01) |
| Internal policy | #3 `defaultAccountDropdown` | BR-SYS103-01 | defaultAccountId phải tồn tại trong SET-CF-01 account list (CRITICAL) |
| Internal policy | #6 `emptyAccountsWarning`, #7 `emptyAccountsLink` | BR-SYS103-02 | SET-CF-01 rỗng → empty state + link (WARNING) |
| Internal policy | #3 `defaultAccountDropdown` → CF-01 | BR-SYS103-03 | Thay đổi defaultAccountId → CF-01 hiển thị TK mới ngay (WARNING) |




> **Regulation misattribution removed (Vòng 2 defect):** SPEC cũ viện dẫn "TT 219/2013/TT-BTC: bank account reference" — **sai**: TT 219/2013/TT-BTC là Thông tư hướng dẫn thuế GTGT, không liên quan đến lựa chọn tài khoản ngân hàng. Không có quy định pháp luật nào điều chỉnh việc chọn TK mặc định hiển thị trên dashboard → các row trên được phân loại đúng là Damodaran BC-1 (Data Sources) + internal policy (business rules).

---

## §13 I18N Keys

```json
"SYS103_1": "title"
```


### 13.1 Actual keys — `./i18n/vi.json` + `./i18n/en.json` (18 keys, vi/en parity OK)

| Key | vi | en |
|---|---|---|
| screenId | SYS-103 | SYS-103 |
| screenName | SYS-103 — Tài khoản ngân hàng (nguồn thanh khoản) | SYS-103 ⚠ |
| fields.LinkSetCf01 | Cấu hình chi tiết | Cấu hình chi tiết ⚠ |
| fields.TaiKhoanHienThiMacDinh | TK mặc định CF-01 | TK mặc định CF-01 ⚠ |
| messages.loading | Đang tải... | Loading... |
| messages.error | Đã xảy ra lỗi | An error occurred |
| messages.noData | Không có dữ liệu | No data |
| messages.save | Lưu | Save |
| messages.cancel | Hủy | Cancel |
| messages.delete | Xóa | Delete ⚠ |
| messages.edit | Sửa | Edit ⚠ |
| messages.add | Thêm | Add ⚠ |
| messages.export | Xuất Excel | Export Excel ⚠ |
| messages.refresh | Làm mới | Refresh ⚠ |
| messages.search | Tìm kiếm | Search ⚠ |
| messages.filter | Lọc | Filter ⚠ |
| messages.confirm | Xác nhận | Confirm ⚠ |
| messages.success | Thành công | Success ⚠ |
| messages.required | Bắt buộc | Required ⚠ |
| messages.invalid | Không hợp lệ | Invalid ⚠ |

*(18 keys — count ≥ 15 PASS. ⚠ = defect, see 13.2.)*

### 13.2 Defects flagged (for step-5 i18n generation)

| # | Defect | Impact |
|---|---|---|
| 1 | `en.screenName` = "SYS-103" — untranslated | English UI shows raw screen code |
| 2 | `en.fields.*` values are Vietnamese ("Cấu hình chi tiết", "TK mặc định CF-01") | vi/en parity broken semantically |
| 3 | Field key `TaiKhoanHienThiMacDinh` là legacy field code — không khớp canonical §36A screen-item ID `defaultAccountDropdown` (#3); domain §6.3 dùng scheme `SYS.bank.*` khớp với không file nào | I18N key ↔ screen item traceability broken |
| 4 | Thiếu keys cho #6 `emptyAccountsWarning`, #7 `emptyAccountsLink`, #11 `savedIndicator`, #12 `errorState` retry, dropdown placeholder | §36A items không có i18n coverage |
| 5 | 10/15 `messages.*` là boilerplate chung (delete/edit/add/export/refresh/search/filter/confirm/required/invalid) không dùng trên màn hình tối giản này | Dead keys — màn chỉ cần save/cancel/loading/error/noData |

### 13.3 Planned keys (design SoT — generate in step-5, follow actual file structure)

| Key | vi | en |
|---|---|---|
| screenName | SYS-103 — Tài khoản ngân hàng (nguồn thanh khoản) | SYS-103 — Bank Accounts (Liquidity Source) |
| fields.linkSetCf01 | Cấu hình chi tiết | Detailed configuration |
| fields.defaultAccountDropdown | TK mặc định CF-01 | Default CF-01 account |
| messages.emptyAccounts | Chưa có tài khoản — | No accounts — |
| messages.emptyAccountsLink | Cấu hình CF | Configure CF |
| messages.saved | Đã lưu tài khoản mặc định | Default account saved |
| messages.errorRetry | Đã xảy ra lỗi khi lưu. [Thử lại] | Error saving. [Retry] |
| messages.selectAccount | Chọn tài khoản ngân hàng | Select bank account |

*(giữ nguyên: screenId, messages.loading/error/noData/save/cancel — 13 planned + 5 kept = 18 keys, thay thế 10 dead boilerplate keys)*

---

## §14 Liên kết

- **Parent:** [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings:** [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-104](../104/a/SPEC.md) — Phân quyền màn hình · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-106](../106/a/SPEC.md) — Locale Settings · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Domain:** [./domain/design.md](./domain/design.md) (canonical SoT: §6.1 items, §7 states, §8 service, §10 ALGO index) · [./entity/design.md](./entity/design.md)
- **Upstream source:** SET-CF-01 (Cấu hình chi tiết tài khoản ngân hàng) — cung cấp `CashFlowAccount[]` cho dropdown. **Link pending:** SET-CF-01 chưa có SPEC file trong repo (SET context hiện chỉ có nhóm SET-001); domain §1/§9 reference SET-CF-01 là nguồn read-only.
- **Consumer:** CF-01 (Dashboard dòng tiền) — dùng `defaultAccountId` làm TK hiển thị mặc định (domain §9 Data Lineage). **Link pending:** CF-01 chưa có SPEC file trong repo (CFN-001 là Phân tích Dupont ROE — không phải CF dashboard).
- **Use cases:** `domain/usecase/` chứa UC-SYS-005 (ViewBankSettings) + UC-SYS-006 (UpdateBankSettings) — **stale scope**: mô tả bản full bank-configuration CRUD (BC "Data Governance — Bank Configuration", consumer CAS-001) đã được MERGE ra khỏi màn này; canonical UC cho màn hiện tại là UC-SYS103-001..003 theo domain §8.
- **ALGO index:** domain §10 liệt kê ALGO-SYS103-001..003 — **note:** `domain/service/` hiện chứa ALGO-001_get-user-roles.md + ALGO-002_assign-role.md (thuộc SYS-104 Phân quyền, không phải bank default); ALGO files cho SYS-103 pending step-5.

---

## §36B Canonical Checklist (§11)

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | FAIL | §36A: 3 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC rows present |
| 4 | §4 SDL Pattern Decision | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4 contains Z- zones |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | FAIL | §9: 0 states |
| 11 | I18N keys ≥15 with screen prefix | FAIL | §13: 0 keys `SYS103_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

**Total: 13 items.**
