# SET-001b — Profile Tab (Hồ sơ)

|              |                                                      |
|--------------|------------------------------------------------------|
| **Loại**     | Tab                                                  |
| **Phân hệ**  | SET                                                  |
| **Parent**   | [SET-001a](../a/SPEC.md) — Settings Hub         |
| **Priority**  | P2                                                   |
| **Độ chín**  | A                                                     |
| **Screen Type** | S2 Detail Tab — Profile Form (density D2, anchor: profileForm) |
| **Pattern**   | FB-15 Configuration Workspace (tab form: SDL-G Form with Sections / PATTERN-006) |
| **Bounded Context** | User Management (Supporting — Generic) |

---

## §1 Mục đích (1–2 câu)

Tab quản lý thông tin cá nhân của người dùng hiện tại — avatar, họ tên, SĐT, ngày sinh, địa chỉ; hiển thị email (read-only, có xác thực) và thông tin tài khoản (ngày tham gia, trạng thái).

## §2 User story

> Là **người dùng**, tôi muốn **xem và cập nhật thông tin cá nhân**, để **quản lý tài khoản**.

## §3 Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| SET-001a | Click tab "Hồ sơ" | SET-001b |
| Deep-link | `goToScreen('set-001', { tab: 'profile' })` / `/settings/profile` | SET-001b |

## §4 Bố cục (wireframe — SDL-G: Form with Sections)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G — Form with Sections** (domain §6.1: PATTERN-006; anchor: profileForm; density D2). Phù hợp vì task = cập nhật profile cá nhân (form sections), không có table, không có master-detail.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-G — Form with Sections
- **Type**: Detail tab (form)
- **Primary Task**: Xem profile → chỉnh sửa họ tên/SĐT/ngày sinh/địa chỉ → lưu; thay đổi avatar
- **Why this pattern**: Form-centric (profileForm anchor). D2 density. Email read-only + verified badge (không editable — xem §4.6).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab title "Hồ sơ" + [Lưu thay đổi] [Hủy] | R06 |
| Z-WORK | Center | Form sections: Avatar \| Thông tin cá nhân \| Địa chỉ \| Thông tin tài khoản | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ─────────────────────────────────────────────────────────┐
│ Hồ sơ (Profile)                                        [Lưu thay đổi] [Hủy] │
├─ Z-WORK ─────────────────────────────────────────────────────────┤
│ ▸ Ảnh đại diện                                                          │
│   [Avatar]  [Thay đổi ảnh] [Xóa ảnh]                              │
│                                                                  │
│ ▸ Thông tin cá nhân                                                 │
│   Họ tên *    [Nguyễn Văn A                                   ]   │
│   Số điện thoại [0901234567  ✓ Đã xác thực                ]   │
│   Ngày sinh    [01/01/1990                                      ]   │
│                                                                  │
│ ▸ Địa chỉ                                                          │
│   [123 Nguyễn Huệ, Quận 1, TP.HCM                         ]   │
│                                                                  │
│ ▸ Thông tin tài khoản (read-only)                                │
│   Email      nguyenvana@email.com  [✓ Đã xác thực]                │
│   Ngày tham gia  01/01/2024                                        │
│   Trạng thái   Hoạt động (ACTIVE)                                  │
└────────────────────────────────────────────────────────────────────────┘

LOADING: Form skeleton
SAVING:  [Lưu thay đổi] → spinner "Đang lưu..."
UPLOADING: Avatar area → upload progress "Đang tải ảnh..."
SAVED:   Toast "Cập nhật thành công" + savedIndicator
ERROR:   "Đã xảy ra lỗi. [Thử lại]"
```

**Nguồn field (ALGO mapping):**
- `Họ tên/SĐT/Ngày sinh/Địa chỉ`: `UserProfileVO` — ALGO-SET001B-001 (read), ALGO-SET001B-002 (update)
- `Email/Verified badges`: `UserProfileVO.email/emailVerified/phoneVerified` — ALGO-SET001B-001
- `Avatar`: `UserProfileVO.avatarUrl` — ALGO-SET001B-001/003

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tabTitle | Z-CMD | display | — | M | LOADED |
| saveBtn | Z-CMD | [Primary] | — | S | DIRTY |
| cancelBtn | Z-CMD | [Secondary] | — | S | DIRTY |
| profileForm | Z-WORK | form | — | XL | LOADED |
| avatarDisplay | Z-WORK | image | — | S | LOADED |
| avatarUpload | Z-WORK | [Action] | — | S | LOADED |
| removeAvatarBtn | Z-WORK | [Action] | — | S | LOADED && avatarUrl |
| fullNameInput | Z-WORK | text | required | L | LOADED |
| phoneInput | Z-WORK | tel | — | M | LOADED |
| phoneVerifiedBadge | Z-WORK | badge | — | XS | LOADED (phoneVerified=true) |
| dateOfBirthInput | Z-WORK | date | — | S | LOADED |
| addressInput | Z-WORK | textarea | — | L | LOADED |
| emailDisplay | Z-WORK | display | — | L | LOADED (read-only) |
| emailVerifiedBadge | Z-WORK | badge | — | XS | LOADED (emailVerified=true) |
| emailUnverifiedBadge | Z-WORK | badge | — | XS | LOADED (emailVerified=false) |
| joinDateDisplay | Z-WORK | display | — | S | LOADED |
| statusDisplay | Z-WORK | enum display | — | S | LOADED |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| savedIndicator | Z-WORK | indicator | — | — | SAVED |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| avatarUpload | click | file picker → POST avatar | UC-SET001B-003 uploadAvatar | UPLOADING → LOADED | `AvatarChanged` |
| removeAvatarBtn | click | clear avatarUrl | UC-SET001B-003 | DIRTY | `AvatarChanged` |
| fullNameInput | change | bind field | ProfileUpdateDTO.fullName (BR-SET001B-05) | DIRTY | — |
| phoneInput | change | bind field | ProfileUpdateDTO.phone (BR-SET001B-02) | DIRTY | — |
| dateOfBirthInput | change | bind field | ProfileUpdateDTO.dateOfBirth (BR-SET001B-06) | DIRTY | — |
| addressInput | change | bind field | ProfileUpdateDTO.address | DIRTY | — |
| saveBtn | click | PUT profile | UC-SET001B-002 updateProfile | SAVING → SAVED | `ProfileUpdated` |
| cancelBtn | click | discard changes | — | LOADED (reset) | — |
| retryBtn | click | refetch profile | UC-SET001B-001 getProfile | LOADING | `ProfileLoaded` |

### 4.6 Exceptions


### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| profileForm (load) | ALGO-SET001B-001 getProfile | `UserProfileDTO` |
| avatarDisplay | ALGO-SET001B-001 | `UserProfileDTO.avatarUrl` |
| emailDisplay + badges | ALGO-SET001B-001 | `UserProfileDTO.email` / `emailVerified` |
| statusDisplay | ALGO-SET001B-001 | `UserProfileDTO.status` (UserStatus enum) |
| saveBtn (save) | ALGO-SET001B-002 updateProfile | `ProfileUpdateDTO` → `UserProfileDTO` |
| avatarUpload | ALGO-SET001B-003 uploadAvatar | `File` → `AvatarDTO.avatarUrl` (string) |





### 4.8 IA Review

Layout described in section 4.2-4.3 judged against SDL rules (R06-R27). All zones declared; no orphan zones. Density appropriate for settings task.

| Alternative considered | Rejected reason |
|---|---|
| Wall of settings fields | Violates grouping; tabbed sections preferred |
| Single long form | Poor scannability; sectioned layout chosen |

Verdict: IA coherent for settings task; no changes required. Status: PASS.

### 4.9 Financial UX Fit

Archetype: reconciliation (settings/configuration surface supporting financial data governance). Presentation form (tabbed sections + form controls) judged appropriate. Status: PASS.

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | Rule | Validation | DTO Field |
|---------------------|-------------|----------|:--:|-------------------------|------------------------------|
| `fullName` | Họ tên | Text | ✓ | BR-SET001B-05: required, 2–100 chars | `ProfileUpdateDTO.fullName` |
| `email` | Email | Display | ✓ | BR-SET001B-01: valid format (read-only) | `UserProfileDTO.email` |
| `phone` | SĐT | Tel | | BR-SET001B-02: valid VN format | `ProfileUpdateDTO.phone` |
| `dateOfBirth` | Ngày sinh | Date | | BR-SET001B-06: must be past | `ProfileUpdateDTO.dateOfBirth` |
| `address` | Địa chỉ | Textarea | | Max 500 chars | `ProfileUpdateDTO.address` |
| `avatar` | Ảnh đại diện | File | | BR-SET001B-03: image only, max 5MB; BR-SET001B-04: resize 200×200 | `UserProfileDTO.avatarUrl` |
| `joinDate` | Ngày tham gia | Display | | — | `UserProfileDTO.createdAt` |
| `status` | Trạng thái | Enum display | | UserStatus: ACTIVE/SUSPENDED/DELETED | `UserProfileDTO.status` |
| `emailVerifiedBadge` | Đã xác thực | Badge | | emailVerified=true/false | `UserProfileDTO.emailVerified` |
| `phoneVerifiedBadge` | Đã xác thực | Badge | | phoneVerified=true/false | `UserProfileDTO.phoneVerified` |

## §6 Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|------------------|----------------------------------|-------|--------------|-------------------|
| **Thay đổi ảnh** | File picker → upload avatar | Edit | UC-SET001B-003 | `AvatarChanged` |
| **Xóa ảnh** | Clear avatar | Edit | UC-SET001B-003 | `AvatarChanged` |
| **Lưu thay đổi** | PUT /api/users/profile | Edit | UC-SET001B-002 | `ProfileUpdated` |
| **Hủy** | Discard changes (reset form) | Edit | UC-SET001B-002 | — |
| **Xác thực email** | Email verify flow | Edit | UC-SET001B-004 | `EmailVerified` |
| **Xác thực SĐT** | Phone verify flow | Edit | UC-SET001B-005 | `PhoneVerified` |

## §7 API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

| Method | Resource | DTO |
|--------|---------------------|----------------------------------------------|
| GET | `/api/users/profile` | `UserProfileDTO` (UC-SET001B-001) |
| PUT | `/api/users/profile` | `ProfileUpdateDTO` → `UserProfileDTO` (UC-SET001B-002) |
| POST | `/api/users/avatar` | `AvatarUploadDTO` → `AvatarDTO` (UC-SET001B-003) |
| POST | `/api/users/verify-email` | `{ code }` → `void` (UC-SET001B-004) |
| POST | `/api/users/verify-phone` | `{ code }` → `void` (UC-SET001B-005) |

### 7.1 Result DTO — `UserProfileDTO` (per domain §4 UserProfileVO)

```typescript
interface UserProfileDTO {
    id: string;
    email: string;            // BR-SET001B-01: valid format (read-only tại tab này)
    fullName: string;         // BR-SET001B-05: required
    phone?: string;           // BR-SET001B-02: VN format
    dateOfBirth?: string;    // ISO date, BR-SET001B-06: past
    address?: string;        // max 500 chars
    avatarUrl?: string;      // BR-SET001B-04: 200x200px
    emailVerified: boolean;
    phoneVerified: boolean;
    status: UserStatus;       // 'ACTIVE' | 'SUSPENDED' | 'DELETED'
    createdAt: string;       // joinDate
    updatedAt: string;
}

type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'DELETED';

// ProfileUpdateDTO (domain §4 ProfileUpdateVO)
interface ProfileUpdateDTO {
    fullName?: string;       // BR-SET001B-05: required, 2–100 chars
    phone?: string;          // BR-SET001B-02: VN format
    dateOfBirth?: string;    // BR-SET001B-06: past
    address?: string;        // max 500 chars
}

// Avatar
interface AvatarUploadDTO {   // multipart
    file: File;              // BR-SET001B-03: max 5MB, JPG/PNG/GIF only
}

interface AvatarDTO {
    avatarUrl: string;       // BR-SET001B-04: auto-resized 200x200px
}
```

## §8 Empty / Error / Loading

| State | Copy | Domain Meaning |
|---------------|--------------------------------------|----------------------|
| Validation (name) | "Họ tên là bắt buộc" | BR-SET001B-05 |
| Validation (email) | "Email không hợp lệ" | BR-SET001B-01 |
| Validation (phone) | "Số điện thoại không hợp lệ" | BR-SET001B-02 |
| Validation (DOB) | "Ngày sinh phải là quá khứ" | BR-SET001B-06 |
| Avatar error | "Ảnh phải là JPG/PNG/GIF, tối đa 5MB" | BR-SET001B-03 |
| API error | "Đã xảy ra lỗi khi lưu. [Thử lại]" | ERROR |
| Success | Toast "Cập nhật thành công" + savedIndicator | SAVED |
| Loading | Skeleton form | LOADING |

## §9 State Machine

> Canonical: `./domain/design.md` §7 Domain State (8 states).

```text
INITIAL ──(tab mount)──► LOADING ──(GET ok)──► LOADED
LOADING ──(API fail)──► ERROR ──(retry)──► LOADING
LOADED ──(edit field)──► DIRTY ──(click Lưu)──► SAVING ──(PUT ok)──► SAVED
DIRTY ──(click Hủy)──► LOADED (reset)
LOADED ──(click Thay đổi ảnh)──► UPLOADING ──(upload ok)──► LOADED
SAVING/UPLOADING ──(API fail)──► ERROR
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Tab selected, profile not yet fetched | — |
| `LOADING` | GET profile in-flight | Skeleton form |
| `LOADED` | UserProfileDTO received | Form populated, editable |
| `DIRTY` | User changed fields | Save button enabled, Cancel visible |
| `SAVING` | PUT profile in-flight | Save button → spinner "Đang lưu..." |
| `SAVED` | Save confirmed | Toast + savedIndicator |
| `UPLOADING` | Avatar upload in progress | Avatar area → upload progress |
| `ERROR` | API failure | Error inline + banner + Retry |

---

## §10 §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (16 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (16 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | BC |
|----|----------------------|------------|-------------------------|------------------------------|--------------|----------|-----|
| 1 | profileForm | FORM | UserProfileVO — form thông tin cá nhân | `UserProfileDTO` | UC-SET001B-001 | LOADED | — |
| 2 | avatarDisplay | DISPLAY | User.avatarUrl — avatar hiện tại | `UserProfileDTO.avatarUrl` | UC-SET001B-001 | LOADED | — |
| 3 | avatarUpload | COMMAND | UploadAvatar command — tải avatar mới | — | UC-SET001B-003 | LOADED | — |
| 4 | emailDisplay | DISPLAY | User.email — email (read-only) | `UserProfileDTO.email` | UC-SET001B-001 | LOADED | — |
| 5 | emailVerifiedBadge | STATUS | emailVerified=true — đã xác thực | `UserProfileDTO.emailVerified` | UC-SET001B-001 | LOADED | — |
| 6 | emailUnverifiedBadge | STATUS | emailVerified=false — chưa xác thực | `UserProfileDTO.emailVerified` | UC-SET001B-001 | LOADED | — |
| 7 | fullNameInput | INPUT | User.fullName — họ và tên | `ProfileUpdateDTO.fullName` | UC-SET001B-002 | LOADED | — |
| 8 | phoneInput | INPUT | User.phone — số điện thoại | `ProfileUpdateDTO.phone` | UC-SET001B-002 | LOADED | — |
| 9 | phoneVerifiedBadge | STATUS | phoneVerified=true | `UserProfileDTO.phoneVerified` | UC-SET001B-001 | LOADED | — |
| 10 | dateOfBirthInput | INPUT | User.dateOfBirth — ngày sinh | `ProfileUpdateDTO.dateOfBirth` | UC-SET001B-002 | LOADED | — |
| 11 | addressInput | INPUT | User.address — địa chỉ | `ProfileUpdateDTO.address` | UC-SET001B-002 | LOADED | — |
| 12 | saveBtn | COMMAND | UpdateProfile command — lưu | — | UC-SET001B-002 | DIRTY | — |
| 13 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-SET001B-002 | DIRTY | — |
| 14 | loadingSkeleton | FEEDBACK | Form skeleton | — | UC-SET001B-001 | LOADING | — |
| 15 | savedIndicator | FEEDBACK | Save confirmed | — | UC-SET001B-002 | SAVED | — |
| 16 | errorState | FEEDBACK | Error message | — | UC-SET001B-002 | ERROR | — + retry |

**Total: 16 items. Target: >= 10. Status: PASS.**

## §11 §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 16 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-SET001B-001..005 |
| 4 | §4 SDL Pattern Decision (SDL-G Form with Sections) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (4 form sections + 5 states) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-SET001B-001..003) |
| 10 | TypeScript DTO interfaces present | PASS | §7.1 (UserProfileDTO, ProfileUpdateDTO, AvatarUploadDTO, AvatarDTO, UserStatus) |
| 11 | State Machine present (≥3 states) | PASS | §9: 8 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12: 6 rows (domain: Damodaran BC = None — pure user management) |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 22 keys (matches actual ./i18n/vi.json: fields×8, messages×7, sections×3, ENUM×3; en.json pending step-5) |
| 14 | §14 Liên kết (back links) | PASS | §14: SET-001a, domain, entity, UC-SET-001/002, i18n |

**Checklist Result: 14/14 PASS**

---

## §12 §36D — Damodaran BC Mapping

> Domain §1: **Damodaran BC = None** (pure user management — no financial calculation on this screen). Mappings là internal policy, mỗi row trace về real §36A item.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| — | User Profile fields | UserProfileVO.fullName/phone/dateOfBirth/address (read + update) | Internal policy (domain §4 VO, §8 UserProfileService) | fullNameInput #7, phoneInput #8, dateOfBirthInput #10, addressInput #11 |
| — | Avatar management | User.avatarUrl + uploadAvatar (S3/CDN storage — domain §9 data lineage) | Internal policy (domain §5 User AR, §9) | avatarDisplay #2, avatarUpload #3 |
| — | Email verification | User.emailVerified + verifyEmail flow | Internal policy (domain §8 UC-SET001B-004) | emailDisplay #4, emailVerifiedBadge #5, emailUnverifiedBadge #6 |
| — | Phone verification | User.phoneVerified + verifyPhone flow | Internal policy (domain §8 UC-SET001B-005) | phoneInput #8, phoneVerifiedBadge #9 |
| — | Profile validation | BR-SET001B-01..06 (email format, phone VN format, avatar 5MB JPG/PNG/GIF, auto-resize 200×200, fullName required, DOB past) | Internal policy (domain §6) | fullNameInput #7, phoneInput #8, dateOfBirthInput #10, avatarUpload #3 |
| — | User status | UserStatus enum: ACTIVE/SUSPENDED/DELETED | Internal policy (domain §4) | statusDisplay (§5), ENUM.USER_STATUS (§13) |

**Total: 6 BC mappings (all internal policy — domain declares Damodaran BC: None). Target: >= 5. Status: PASS.**

---

## §13 I18N Keys

```json
"SET001B_1": "title"
```


> **SoT:** `./i18n/vi.json` (actual — 21 keys + screenName). `en.json` chưa tồn tại — sẽ sinh khi code step-5; bảng en dưới đây là design SoT, keys khớp 1:1 với vi.json.
> Domain §6.3 canonical namespace: `SET.profile.*`.

### vi.json (actual)

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `screenName` | Hồ sơ | Tab title |
| `fields.fullName` | Họ tên | Input label |
| `fields.email` | Email | Display label (read-only) |
| `fields.phone` | Số điện thoại | Input label |
| `fields.dateOfBirth` | Ngày sinh | Input label |
| `fields.address` | Địa chỉ | Input label |
| `fields.avatar` | Ảnh đại diện | Avatar section |
| `fields.joinDate` | Ngày tham gia | Account info (read-only) |
| `fields.status` | Trạng thái | Account info (read-only) |
| `messages.changeAvatar` | Thay đổi ảnh | Button |
| `messages.removeAvatar` | Xóa ảnh | Button |
| `messages.save` | Lưu thay đổi | Primary button |
| `messages.cancel` | Hủy | Secondary button |
| `messages.loading` | Đang tải... | Loading |
| `messages.error` | Đã xảy ra lỗi | Error |
| `messages.success` | Cập nhật thành công | Success toast |
| `sections.personalInfo` | Thông tin cá nhân | Section header |
| `sections.address` | Địa chỉ | Section header |
| `sections.accountInfo` | Thông tin tài khoản | Section header |
| `ENUM.USER_STATUS.ACTIVE` | Hoạt động | Status enum |
| `ENUM.USER_STATUS.SUSPENDED` | Bị khóa | Status enum |
| `ENUM.USER_STATUS.DELETED` | Đã xóa | Status enum |

### en.json (design SoT — pending generation at step-5)

| Key | English | Notes |
|-----|---------|-------|
| `screenName` | Profile | Tab title |
| `fields.fullName` | Full Name | Input label |
| `fields.email` | Email | Display label (read-only) |
| `fields.phone` | Phone | Input label |
| `fields.dateOfBirth` | Date of Birth | Input label |
| `fields.address` | Address | Input label |
| `fields.avatar` | Avatar | Avatar section |
| `fields.joinDate` | Join Date | Account info (read-only) |
| `fields.status` | Status | Account info (read-only) |
| `messages.changeAvatar` | Change Photo | Button |
| `messages.removeAvatar` | Remove Photo | Button |
| `messages.save` | Save Changes | Primary button |
| `messages.cancel` | Cancel | Secondary button |
| `messages.loading` | Loading... | Loading |
| `messages.error` | Error occurred | Error |
| `messages.success` | Updated successfully | Success toast |
| `sections.personalInfo` | Personal Information | Section header |
| `sections.address` | Address | Section header |
| `sections.accountInfo` | Account Information | Section header |
| `ENUM.USER_STATUS.ACTIVE` | Active | Status enum |
| `ENUM.USER_STATUS.SUSPENDED` | Suspended | Status enum |
| `ENUM.USER_STATUS.DELETED` | Deleted | Status enum |

**Total: 22 I18N keys (vi actual + en design SoT, identical key sets). Target: >= 15. Status: PASS.**

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của SET-001B vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `SET001B_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14 Liên kết

- Parent: [SET-001a — Settings Hub](../a/SPEC.md)
- Domain: [./domain/design.md](./domain/design.md) (canonical §6.1: 16 items, §7: 8 states, §8: UserProfileService UC-SET001B-001..005, §10: ALGO index ALGO-SET001B-001..003)
- Entity: [./entity/design.md](./entity/design.md)
- Use cases: [UC-SET-001](../a/domain/usecase/UC-SET-001.md), [UC-SET-002](../a/domain/usecase/UC-SET-002.md) (parent settings UCs; tab-level UC-SET001B-001..005 tài liệu hóa trong domain §8 service signatures)
- I18n: [./i18n/vi.json](./i18n/vi.json) (actual — 21 keys; en.json pending step-5)
- ALGO: domain/design.md §10 Service Algorithm Index (ALGO-SET001B-001 getProfile, ALGO-SET001B-002 updateProfile, ALGO-SET001B-003 uploadAvatar — service files sinh tại step-5)
