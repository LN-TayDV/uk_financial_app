# SYS — Screen System Design (Group SoT)

> **Vai trò:** SoT cho **screen system** của nhóm SYS — information architecture, vai trò từng màn, layout theo nghiệp vụ,
> interaction map, context contract.
> **Prerequisite:** `SYS_DOMAIN_RESET.md` (SoT domain cấp nhóm). Mọi quyết định dưới đây phải truy vết được về capability trong file đó.
> **Ngày:** 2026-10-20.

---

## 1. Kiến trúc trước / sau

### 1.1 Trước

```
Sidebar "Hệ thống" (7 mục ngang hàng)
├── SYS-101  Doanh nghiệp & chế độ BCTC   (nav: "Công ty")
├── SYS-102  Thuế suất mô hình            (nav: "Người dùng"  ← SAI)
├── SYS-103  Tài khoản ngân hàng          (nav: "Ngân hàng")
├── SYS-104  Phân quyền màn hình          (nav: "Quyền hạn")
├── SYS-105  Kỳ phân tích & báo cáo       (nav: "Kỳ kế toán")
├── SYS-106  Cài đặt Ngôn ngữ & Địa phương(nav: "Ngôn ngữ & Vùng")
└── SYS-107  Ngôn ngữ & định dạng         (nav: "Audit log"  ← SAI)

Vấn đề:
 • 7 mục cấp cao cho 6 capability (SYS-106/107 trùng nhau) → 2 mục giả
 • 2 nhãn nav sai domain (SYS-102, SYS-107)
 • 7 màn dùng CÙNG một pattern "form + Lưu/Hủy" dù nghiệp vụ khác hẳn
 • SYS-102/105/107 chỉ là stub, không có hành vi
 • 0 màn nào gọi API thật
```

### 1.2 Sau

```
Sidebar "Hệ thống" (2 mục cấp cao)
├── SYS-101  Cấu hình doanh nghiệp        [MAIN]  ← entry point của nhóm
│    ├── SYS-102  Tham số thuế mô hình        (child, cross-link từ SYS-101)
│    ├── SYS-103  TK thanh khoản mặc định     (child, cross-link từ SYS-101)
│    ├── SYS-105  Kỳ phân tích                (child, cross-link từ SYS-101)
│    └── SYS-106  Ngôn ngữ & định dạng        (child, cross-link từ SYS-101)
└── SYS-104  Phân quyền màn hình            [MAIN]  ← quản trị vận hành, tách khỏi cấu hình DN

SYS-107  →  HỢP NHẤT vào SYS-106, loại khỏi registry + navigation
```

---

## 2. Quyết định từng màn

| Screen | Quyết định | Business purpose (độc lập?) | Capability | Vì sao giữ màn riêng |
|--------|-----------|------------------------------|------------|------------------------|
| **SYS-101** | **GIỮ + ĐỔI VAI TRÒ** → entry point / configuration workspace của nhóm SYS | ✅ Có | C1 (+ tổng hợp trạng thái của C2–C6) | Company là aggregate root; mọi capability còn lại scope theo doanh nghiệp. Là nơi duy nhất người dùng trả lời "hệ thống đã cấu hình xong chưa" |
| **SYS-102** | **GIỮ + ĐỔI VAI TRÒ** → "Tham số thuế mô hình" (tách khỏi nghiệp vụ khai thuế của TAX) | ✅ Có | C2 | CIT là **tham số đầu vào mô hình** (1−T), không phải nghĩa vụ thuế. Khác TAX-001/002 về actor và vòng đời |
| **SYS-103** | **GIỮ + ĐỔI VAI TRÒ** → hạ cấp thành **child của SYS-101**, đổi tên "TK thanh khoản mặc định" | ✅ Có (nhưng nhỏ) | C6 | Là **con trỏ** tới 1 trong N tài khoản; master data thuộc CAS-101. Đứng độc lập ở top-level thì mất ngữ cảnh (chọn cái gì?) → hạ cấp, giữ nguyên route + SPEC + test |
| **SYS-104** | **GIỮ, giữ top-level** → tách khỏi cấu hình doanh nghiệp | ✅ Có | C3 | Actor khác (QTV), vòng đời khác (sửa liên tục theo vai trò mới), khác trạng thái "đã khai báo doanh nghiệp" |
| **SYS-105** | **GIỮ + ĐỔI VAI TRÒ** → hạ cấp thành child của SYS-101; bỏ trường `annualDeadline` (không có trong contract) | ✅ Có | C4 | Là **ngữ cảnh toàn cục** (mọi màn insight đọc) — có giá trị độc lập, nhưng phải nằm trong nhóm cấu hình để dễ tìm |
| **SYS-106** | **GIỮ + HỢP NHẤT** → nhận `defaultCurrency` + cờ MVP-lock từ SYS-107 | ✅ Có | C5 | Là nơi **duy nhất** ghi tài nguyên `/sys/locale` |
| **SYS-107** | **LOẠI BỎ** (hợp nhất vào SYS-106) | ❌ Không | — | Cùng ghi 1 tài nguyên `sys-locale.json` với SYS-106 → split-brain. Nội dung riêng (`defaultCurrency`) đã gộp |

### 2.1 Lý do giữ 2 mục top-level thay vì 1

- **SYS-101** là *cấu hình doanh nghiệp* — actor KTT/CFO, thay đổi theo chu kỳ đổi mô hình kinh doanh.
- **SYS-104** là *quản trị truy cập* — actor QTV, thay đổi theo biến động nhân sự, và là màn duy nhất trong nhóm có hành vi phá session.

Gộp chúng vào một mục sẽ đẩy RBAC xuống 2 click và làm sai mô hình phân quyền (người có quyền sửa DN nhưng không có quyền phân quyền sẽ bị chặn nhầm).

---

## 3. Information architecture

### 3.1 Cây điều hướng (hierarchy)

```
HOM001A  (Trang chủ)
  └── SYS101A  Cấu hình doanh nghiệp                    [main entry]
        ├── SYS102A  Tham số thuế mô hình                (child, hierarchy)
        ├── SYS103A  TK thanh khoản mặc định             (child, hierarchy)
        ├── SYS105A  Kỳ phân tích                        (child, hierarchy)
        └── SYS106A  Ngôn ngữ & định dạng                (child, hierarchy)
  └── SYS104A  Phân quyền màn hình                      [main entry]
```

### 3.2 Quy tắc điều hướng

| Quy tắc | Nội dung |
|----------|----------|
| R-NAV-01 | Màn child **không** xuất hiện trên thanh điều hướng chính; chỉ mở từ SYS-101 (status tile) hoặc deep-link |
| R-NAV-02 | Child mở bằng **modal/drawer từ SYS-101**? → **Không**. Vì chúng có form + validation + save riêng và người dùng cần quay lại form DN mà không mất dữ liệu → mở bằng route riêng, giữ form DN ở SYS-101 (không điều hướng đi) |
| R-NAV-03 | SYS-104 **không** phải child của SYS-101 → không breadcrumb "Cấu hình doanh nghiệp › Phân quyền". SYS-101 chỉ **cross-link** sang SYS-104 |
| R-NAV-04 | Back từ child → quay lại SYS-101 và **giữ nguyên** trạng thái form DN chưa lưu (restoreOnBack) |
| R-NAV-05 | Mọi child là **singleton toàn cục** → `requiredParams = []`, `inherits = []`; context không theo entity |
| R-NAV-06 | Child nào cần dữ liệu từ màn khác thì dùng **cross-link**, không khai báo parent (vd SYS-103 → CAS-101) |

### 3.3 Context contract

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| SYS102A | — | — | `hasChanges` (nếu rời khi dirty → hỏi xác nhận) | C2 là singleton, không scope entity |
| SYS103A | — | — | `hasChanges` | C6 là singleton |
| SYS105A | — | — | `hasChanges` | C4 là singleton |
| SYS106A | — | — | `hasChanges` | C5 là singleton |
| SYS104A | — | — | `hasChanges` | C3 là singleton |

> **Không truyền `companyId`/`periodId`**: SYS là cấu hình single-tenant, mọi giá trị đã scope theo chính deployment.

---

## 4. Vai trò từng màn (business purpose → layout)

### 4.1 SYS-101 — Cấu hình doanh nghiệp

| Thuộc tính | Giá trị |
|------------|---------|
| **Business purpose** | Khai báo danh tính pháp lý + chế độ BCTC của doanh nghiệp; đồng thời là **bảng trạng thái cấu hình** của nhóm SYS |
| **Actor** | KTT (đọc/sửa), QTV (sửa) |
| **Workflow** | WF-1 (khai báo doanh nghiệp) |
| **Input** | `CompanyProfile` (C1) + trạng thái tóm tắt của C2–C6 |
| **Output** | `PUT /api/v1/sys/enterprise`; trạng thái mới cho SYS-102/103/105/106 |
| **Entities / BR** | C1; BR-SYS101-01/02/04/06/07 |
| **Queries** | `GET /api/v1/sys/enterprise` + 5 GET tóm tắt |
| **Commands** | `PUT /api/v1/sys/enterprise` |
| **Primary action** | `[Lưu]` (form pháp lý) |
| **Secondary actions** | `[Hủy]`, `[Áp dụng]` (đổi chế độ BCTC → modal xác nhận remap) |
| **Pattern** | **R-fin-L-10 Param/Settings** + **Z-AUX status strip** |
| **Vì sao không hợp nhất** | Form pháp lý dài, vòng đời khác; status strip cần đọc 5 nguồn (C2–C6) |

**Vì sao không phải "hub chỉ chứa link":** status strip hiển thị **giá trị hiện hành** của từng capability
(`CIT 20% (2026)`, `Q2/2026`, `VCB 0123456789`, `vi-VN · dd/MM/yyyy · #.### ₫`, `4 vai trò × 7 nhóm màn`)
→ đây là **nội dung nghiệp vụ** đọc từ 5 nguồn, không phải menu.

### 4.2 SYS-102 — Tham số thuế mô hình

| Thuộc tính | Giá trị |
|------------|---------|
| **Business purpose** | Khai báo tham số thuế **dùng cho mô hình tài chính** (CIT theo năm → hệ số `(1−T)` cho WACC); VAT chỉ là tham chiếu |
| **Actor** | KTT (cập nhật), CFO (đọc) |
| **Workflow** | WF-1 bước 2 |
| **Input** | `ModelTaxParams` (C2) |
| **Output** | `PUT /api/v1/sys/tax`; CFN-101 tính lại WACC |
| **BR** | BR-SYS102-01/02/03/04/**05** |
| **Pattern** | **R-fin-L-10 Param/Settings** + **grid ladder nhỏ** (năm → CIT %) + **preview (1−T)** |

**Khác biệt cấu hình so với bản cũ:** bản cũ có **1** ô `taxRate`; contract thật (`sys-tax-params.json`) có
**ladder theo năm** + `policyBaseline` + `vatReference`. → layout phải là **bảng ladder**, không phải 1 input.

### 4.3 SYS-103 — TK thanh khoản mặc định

| Thuộc tính | Giá trị |
|------------|---------|
| **Business purpose** | Chọn tài khoản nào là **nguồn thanh khoản mặc định** hiển thị trên bảng điều khiển dòng tiền |
| **Actor** | KTT |
| **Workflow** | WF-3 |
| **Input** | `LiquidityDefault` (C6) — `cashAccounts[]` từ `/api/v1/sys/coa-defaults` |
| **Output** | `PUT /api/v1/sys/coa-defaults` |
| **BR** | BR-SYS103-01/02 |
| **Pattern** | **R-fin-L-10 Param/Settings** — **danh sách chọn 1 (radio)**, không phải dropdown |

**Sửa lỗi bản cũ:** prototype cũ render **cả danh sách tài khoản lẫn dropdown** → trùng lặp thông tin.
→ Một **radio list**, mỗi dòng là 1 tài khoản (bank · số TK · GL · tiền tệ), chọn 1.
Empty state khi `cashAccounts[]` rỗng → link tới **CAS-101** (không phải "SET-CF-01" không tồn tại).

### 4.4 SYS-104 — Phân quyền màn hình

| Thuộc tính | Giá trị |
|------------|---------|
| **Business purpose** | Quy định vai trò nào được quyền gì trên nhóm màn hình nào |
| **Actor** | QTV |
| **Workflow** | WF-4 |
| **Input** | `PermissionMatrix` (C3) |
| **Output** | `PUT /api/v1/sys/rbac` + cảnh báo session |
| **BR** | BR-SYS104-01/02/04/05 + `ERR_QTV_SELF_LOCK` |
| **Pattern** | **R-fin-L-06 Analytical matrix** (biến thể **editable**, ô 3 trạng thái) |

**Khác biệt so với bản cũ:** bản cũ dùng level `edit|view|none` tự chế, **không khớp** contract (`config|view|none|partial`),
và **không khoá cột QTV** dù domain nói luôn EDIT. → sửa theo fixture + khoá cột QTV + badge `defaultMatrix`.

### 4.5 SYS-105 — Kỳ phân tích

| Thuộc tính | Giá trị |
|------------|---------|
| **Business purpose** | Chọn **kỳ phân tích đang xem** — ngữ cảnh toàn cục cho mọi màn insight |
| **Actor** | KTT (đổi), mọi role (đọc) |
| **Workflow** | WF-2 |
| **Input** | `CurrentPeriodSettings` (C4) |
| **Output** | `PUT /api/v1/sys/period` + broadcast `GlobalPeriodChanged` |
| **BR** | BR-SYS105-01/03/05 |
| **Pattern** | **R-fin-L-10 Param/Settings** + **Z-AUX status strip** (data status theo kỳ) + **Z-AUX "kỳ khả dụng"** list |

**Khác biệt so với bản cũ:** bản cũ là stub 47 dòng với `status: 'draft'|'ready'` (không có nghĩa nghiệp vụ).
→ thay bằng state machine thật + `availablePeriods` từ contract + `dataStatus` thật.

### 4.6 SYS-106 — Ngôn ngữ & định dạng (gộp SYS-107)

| Thuộc tính | Giá trị |
|------------|---------|
| **Business purpose** | Chốt **chính sách hiển thị** toàn hệ thống: ngôn ngữ, định dạng ngày, định dạng số, ký hiệu & số thập phân tiền tệ, tiền tệ mặc định |
| **Actor** | QTV |
| **Workflow** | WF-4 |
| **Input** | `DisplayPolicy` (C5) |
| **Output** | `PUT /api/v1/sys/locale` + broadcast |
| **BR** | BR-SYS106-01/04/08/11/12 + BR-SYS107-01/02 (khoá MVP) |
| **Pattern** | **R-fin-L-10 Param/Settings** + **Z-AUX live preview** (3 mẫu: số, ngày, tiền tệ) |

**Gộp gì từ SYS-107:** `defaultCurrency` (VND/USD) + cờ khoá MVP cho `language` / `dateFormat` / `currencyFormat`
(có bằng chứng `ERR_LOCALE_LOCKED_P1` trong fixture).
**Không gộp:** `LocaleResource` / `LocaleKey` / `LocaleValue` (trình biên dịch i18n) — **không phải capability nghiệp vụ** (C8), đã loại khỏi phạm vi SYS.

---

## 5. Layout theo nghiệp vụ (zone allocation)

| Screen | Pattern | Z-CMD | Z-WORK | Z-ACTION | Z-AUX |
|--------|---------|-------|--------|----------|-------|
| SYS-101 | L-10 + status strip | Title + `[Lưu] [Hủy]` | Status strip (5 tile · C2–C6) + 3 form section pháp lý | Hint + `[Lưu] [Hủy]` | Modal remap regime, toast, error banner |
| SYS-102 | L-10 + ladder grid | Title + `[Lưu] [Hủy]` | Section 1 ladder (năm → CIT %) · Section 2 VAT reference (readonly) | Hint + `[Lưu] [Hủy]` | Preview `(1−T)` + cảnh báo lỗ hổng ladder |
| SYS-103 | L-10 + radio list | Title + link CAS-101 + `[Lưu] [Hủy]` | Radio list tài khoản (1 cột, 4 cột: bank · số TK · GL · tiền tệ) | Hint + `[Lưu] [Hủy]` | Empty state, toast, error |
| SYS-104 | L-06 matrix (editable) | Title + `[Khôi phục mặc định] [Lưu] [Hủy]` | Matrix: cột = vai trò (KTT/CFO/GD/QTV, QTV khoá) · dòng = nhóm màn | Legend + hint | Badge `mặc định`, cảnh báo session, toast |
| SYS-105 | L-10 + status strip | Title + `[Lưu] [Hủy]` | Section 1 chọn kỳ (danh sách kỳ khả dụng, radio) | Hint + `[Lưu] [Hủy]` | Status strip trạng thái dữ liệu + breadcrumb kỳ |
| SYS-106 | L-10 + live preview | Title + `[Lưu] [Hủy]` | Section 1 locale (khoá) · Section 2 định dạng ngày/số · Section 3 tiền tệ + mặc định | Hint + `[Lưu] [Hủy]` | Panel preview (số / ngày / tiền tệ) |

**Quy tắc dùng chung:**
- Z-CMD và Z-ACTION đều mang `[Lưu]`/`[Hủy]` (bản cũ SYS-103 làm vậy) — giữ để tránh cuộn dài.
- **Không dùng tab** ở bất kỳ màn nào: không màn nào có 2 facet độc lập cần chuyển qua lại. (Cảnh báo: SEC/PFL đã có tab; SYS thì không có nhu cầu.)
- Mọi màn có 6 trạng thái tối thiểu: `INITIAL / LOADING / LOADED / DIRTY / SAVING / SAVED / ERROR`.

---

## 6. Interaction map (nút → command/query → trạng thái)

> Luật: **không có nút chỉ đổi trạng thái giao diện**. Mỗi nút dưới đây đều có command/query thật.

### SYS-101

| Nút | Loại | Command/Query | Tác động dữ liệu | Thành công | Thất bại |
|-----|------|---------------|------------------|-----------|-----------|
| Lưu (form pháp lý) | submit | `PUT /api/v1/sys/enterprise` | `enterprise.*` | `SAVED` → toast → `LOADED` | `ERROR` → banner + giữ form |
| Hủy | cancel | — | khôi phục `original` | `LOADED` | — |
| Áp dụng chế độ BCTC | confirm-dialog → submit | `PUT /api/v1/sys/enterprise` | `enterprise.bctcCircular` | `SAVED` + cảnh báo "cần remap DAT-002" | `ERROR` |
| Tile "Tham số thuế" | navigate | — | — | → SYS-102 | — |
| Tile "Kỳ phân tích" | navigate | — | — | → SYS-105 | — |
| Tile "TK thanh khoản" | navigate | — | — | → SYS-103 | — |
| Tile "Ngôn ngữ" | navigate | — | — | → SYS-106 | — |
| Tile "Phân quyền" | navigate (cross-link) | — | — | → SYS-104 | — |

### SYS-102

| Nút | Loại | Command/Query | Tác động | Thành công | Thất bại |
|-----|------|---------------|----------|-----------|-----------|
| Lưu | submit | `PUT /api/v1/sys/tax` | `citLadder[]`, `vatReference` | `SAVED` | `ERROR` |
| Hủy | cancel | — | khôi phục | `LOADED` | — |
| Thêm năm | record-action | — (cục bộ) | thêm dòng ladder | `DIRTY` | — |
| Xoá năm | record-action | — (cục bộ) | xoá dòng ladder | `DIRTY` | — |

### SYS-103

| Nút | Loại | Command/Query | Tác động | Thành công | Thất bại |
|-----|------|---------------|----------|-----------|-----------|
| Lưu | submit | `PUT /api/v1/sys/coa-defaults` | `defaultCf01AccountId` | `SAVED` | `ERROR` |
| Hủy | cancel | — | khôi phục | `LOADED` | — |
| Chọn tài khoản | input | — (đánh dấu dirty) | `selectedId` | `DIRTY` | — |
| Cấu hình tài khoản (CAS-101) | navigate (cross-link) | — | — | → CAS-101 | — |

### SYS-104

| Nút | Loại | Command/Query | Tác động | Thành công | Thất bại |
|-----|------|---------------|----------|-----------|-----------|
| Lưu | submit | `PUT /api/v1/sys/rbac` | `matrix[]` | `SAVED` + cảnh báo session | `ERROR` |
| Hủy | cancel | — | khôi phục | `LOADED` | — |
| Khôi phục mặc định | confirm-dialog → submit | `PUT /api/v1/sys/rbac` (payload mặc định) | `matrix[]` reset | `SAVED` | `ERROR` |
| Ô quyền | input | — (đánh dấu dirty) | 1 ô | `DIRTY` | — |

### SYS-105

| Nút | Loại | Command/Query | Tác động | Thành công | Thất bại |
|-----|------|---------------|----------|-----------|-----------|
| Lưu | submit | `PUT /api/v1/sys/period` | `periodId` | `SAVED` + broadcast | `ERROR` |
| Hủy | cancel | — | khôi phục | `LOADED` | — |
| Chọn kỳ | input | — (đánh dấu dirty) | `selectedPeriodId` | `DIRTY` | — |

### SYS-106

| Nút | Loại | Command/Query | Tác động | Thành công | Thất bại |
|-----|------|---------------|----------|-----------|-----------|
| Lưu | submit | `PUT /api/v1/sys/locale` | `locale/dateFormat/numberFormat/currency*` | `SAVED` + broadcast | `ERROR` |
| Hủy | cancel | — | khôi phục | `LOADED` | — |

---

## 7. Data contract thật (đồng bộ với backend)

> Toàn bộ màn dùng **một** adapter `src/services/sysApi.ts`. Không màn nào tự chế fixture riêng.
> Mock trong adapter **sao chép nguyên văn** `uk.core/fixtures/api_registry/sys-*.json` → mock không bị nhầm với production,
> và khi backend đổi fixture thì chỉ sửa 1 chỗ.

| Endpoint | Resource | Dùng bởi |
|----------|----------|----------|
| `GET/PUT /api/v1/sys/enterprise` | `sys-enterprise-profile.json` | SYS-101 |
| `GET/PUT /api/v1/sys/tax` | `sys-tax-params.json` | SYS-102 |
| `GET/PUT /api/v1/sys/coa-defaults` | `sys-coa-defaults.json` | SYS-103 |
| `GET/PUT /api/v1/sys/rbac` | `sys-rbac.json` | SYS-104 |
| `GET/PUT /api/v1/sys/period` | `sys-period.json` | SYS-105 |
| `GET/PUT /api/v1/sys/locale` | `sys-locale.json` | SYS-106 |

---

## 8. i18n

| Nhóm | Prefix | Quy tắc |
|------|--------|---------|
| Nav | `NAV_SYS_*` | Sửa nhãn sai: `NAV_SYS_USERS` → `NAV_SYS_TAX`, `NAV_SYS_AUDIT` → `NAV_SYS_DISPLAY` |
| Màn | `SYS101_` … `SYS106_` | Mỗi màn 1 namespace; vi/en **parity tuyệt đối**; không dev-shorthand (`SYS101_1` là shorthand → chuyển sang key mô tả) |

> **Mức độ ưu tiên i18n:** các key dạng `SYS101_1` là **shorthand động** — vi phạm §36D. Trong reset này,
> 6 màn SYS được đổi sang key mô tả (`SYS101_TITLE`, `SYS101_FIELD_LEGAL_NAME`, …) và parity vi/en được test tự động.

---

## 9. Kiểm định (Phase E checklist áp dụng cho SYS)

| # | Tiêu chí | Nguồn kiểm |
|---|----------|-----------|
| E-01 | Mọi screen ID có business purpose hoặc quyết định hợp nhất/loại bỏ | §2 |
| E-02 | Mọi màn truy vết được về capability + workflow | §4 ↔ `SYS_DOMAIN_RESET.md` §3/§2 |
| E-03 | Navigation khớp parent–child | §3.1 ↔ `router/index.ts` `meta.parentScreen` |
| E-04 | Entity & BR không mâu thuẫn giữa các màn | `SYS_DOMAIN_RESET.md` §4/§5 |
| E-05 | API/source ownership có bằng chứng | `SYS_DOMAIN_RESET.md` §4/§7 |
| E-06 | Mock không bị nhầm với production | `src/services/sysApi.ts` có nhãn `MOCK` + `FIXTURE_SOURCE` |
| E-07 | SPEC / wireframe / prototype thống nhất | §5 ↔ `SPEC.md` §4 ↔ `index.vue` |
| E-08 | i18n đủ cho nội dung dùng thật | test parity vi/en |
| E-09 | Không nút/tab/modal giả | §6 |
| E-10 | Typecheck + unit test + build | `npm run type-check`, `npx vitest run`, `npm run build` |

---

## 10. Thứ tự triển khai sau reset

> Chỉ triển khai sâu **sau khi** domain reset + screen system design đã được xác lập (điều kiện hoàn thành của task này).

| Ưu tiên | Màn | Lý do |
|----------|-----|-------|
| 1 | **Hạ tầng** `sysApi` + `sysFixtures` | Mọi màn đều cần; không có nó thì mọi màn tiếp tục là mock rời rạc |
| 2 | SYS-101 (entry point) | Là gốc; status strip cần 5 nguồn (C2–C6) → sẽ chứng minh contract |
| 3 | SYS-105 | Stub hiện tại không có hành vi; contract đơn giản (`periodId`) |
| 4 | SYS-106 | Gộp SYS-107; có validation + preview sẵn |
| 5 | SYS-102 | Cần đổi layout từ 1 input → ladder grid |
| 6 | SYS-104 | Matrix + khoá QTV + session warning |
| 7 | SYS-103 | Giữ nguyên test; chỉ sửa DTO + đổi dropdown → radio list + sửa upstream |
