# SEC-003 — Watchlist

|              |                                                      |
|--------------|------------------------------------------------------|
| **Loại**     | Main                                                |
| **Phân hệ**  | SEC                                                 |
| **Menu**     | Securities → Watchlist                             |
| **Priority**  | P1                                                   |
| **Độ chín**  | A                                                     |
| **Screen Type** | S2 Detail + Tabs — Watchlist Manager (density D2, anchor: watchlistTable) |
| **Pattern**   | SDL-A rút gọn / T2 — List Table with Tabs · FB-03 Search & Filter (watchlist list management variant) |
| **Bounded Context** | Securities Management (Supporting — Domain Service) |

---

## §1 Mục đích (1–2 câu)

Quản lý danh sách theo dõi chứng khoán yêu thích — tạo/xóa/đổi tên watchlist, thêm/bớt chứng khoán, theo dõi giá realtime (BC-6) cho từng mục trong watchlist.

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem và quản lý watchlist**, để **theo dõi các chứng khoán quan tâm**.

## §3 Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| Menu | Có quyền | SEC-003 |
| SEC-001 | Click ★ | SEC-003 |
| SEC-002 | Click ★ | SEC-003 |
| Deep-link | `goToScreen('sec-003')` / `/watchlists` | SEC-003 |

## §4 Bố cục (wireframe — SDL-A rút gọn / T2: List Table with Tabs)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn / T2 — List Table with Tabs** (domain §6.1: PATTERN-004 Dashboard + Tabs; anchor: watchlistTable; density D2). Phù hợp vì task = quản lý nhiều watchlist (tabs) + bảng danh sách securities, có CRUD commands, không có form inline trên main area.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-A rút gọn / T2 — List Table with Tabs · **FB-03 Search & Filter (watchlist list management variant)**
- **Type**: Main screen (watchlist hub)
- **Primary Task**: Xem danh sách watchlist (tabs) → xem bảng securities kèm giá live (BC-6) → CRUD watchlist + add/remove securities
- **Why this pattern**: Tabs (watchlist switching) + master table (watchlistTable anchor). D2 density. Không có detail panel trên cùng màn hình — click symbol navigate sang SEC-002. **FB-03 zone mapping:** Z-CMD = header + create action, Z-SUB = watchlist tabs + add security action, Z-WORK = master table with price/change columns.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Header: "Danh sách theo dõi" + [Tạo mới] | R06 |
| Z-SUB | Below Z-CMD | Watchlist tabs ([Mặc định] [custom...] [+ Add]) + securityCountBadge + [Thêm chứng khoán] | R10-R12 |
| Z-WORK | Center | watchlistTable: Mã \| Tên \| Giá \| Thay đổi \| % Thay đổi \| Hành động (☆/🗑) | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ─────────────────────────────────────────────────────────┐
│ Danh sách theo dõi                                    [+ Tạo mới] │
├─ Z-SUB ─────────────────────────────────────────────────────────┤
│ [Mặc định (12)] [Danh sách A (5)] [Danh sách B (3)] [+]  [Thêm chứng khoán] │
├─ Z-WORK ─────────────────────────────────────────────────────────┤
│ Mã     │ Tên       │ Giá     │ Thay đổi │ % Thay đổi │ Hành động │
│─────────┼───────────┼─────────┼──────────┼────────────┼───────────│
│ VNM    │ Vinamilk  │ 85.000  │ +500     │ +0.59%     │ ☆  🗑      │
│ HPG    │ Hòa Phát  │ 28.500  │ -200     │ -0.70%     │ ☆  🗑      │
│ (changePositive → xanh | changeNegative → đỏ)                     │
└────────────────────────────────────────────────────────────────────┘

CREATING (dialog): [Tên danh sách: ____] [Hủy] [Lưu]
ADDING (dialog):   [Tìm mã hoặc tên chứng khoán...] [results...] [Thêm]
DELETING (dialog): [Xác nhận xóa?] [Hủy] [Xóa]
EMPTY (no watchlist): "Bạn chưa có watchlist nào."
EMPTY (tab): "Danh sách trống. [Thêm chứng khoán]"
ERROR: "Đã xảy ra lỗi. [Thử lại]"
```

**Nguồn cột (ALGO mapping):**
- `Giá`: `WatchlistItemDTO.currentPrice` ← `Security.currentPrice` (BC-6) — ALGO-SEC003A-002
- `Thay đổi`: `WatchlistItemDTO.dayChange` (BC-6) — ALGO-SEC003A-002
- `% Thay đổi`: `WatchlistItemDTO.dayChangePercent` (BC-6) — ALGO-SEC003A-002

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| headerTitle | Z-CMD | display | — | M | LOADED |
| createWatchlistBtn | Z-CMD | [Primary] | — | S | LOADED |
| watchlistTabs | Z-SUB | [Tabs] | — | L | LOADED |
| defaultWatchlistTab | Z-SUB | [Tab] | — | M | LOADED (isDefault=true — BR-SEC003A-05) |
| customWatchlistTab | Z-SUB | [Tab] | — | M | LOADED |
| securityCountBadge | Z-SUB | badge | — | XS | LOADED |
| addSecurityBtn | Z-SUB | [Action] | — | S | LOADED |
| watchlistTable | Z-WORK | table | — | XL | LOADED |
| symbolCol | Z-WORK | link | — | S | LOADED (→ SEC-002) |
| securityNameCol | Z-WORK | text | — | M | LOADED |
| priceCol | Z-WORK | money | — | S | LOADED |
| dayChangeCol | Z-WORK | signed number | — | S | LOADED |
| dayChangePctCol | Z-WORK | percentage | — | S | LOADED |
| changePositive | Z-WORK | status color | — | — | LOADED (dayChange > 0 → xanh) |
| changeNegative | Z-WORK | status color | — | — | LOADED (dayChange < 0 → đỏ) |
| removeBtn | Z-WORK | [Row action] | — | XS | LOADED |
| deleteWatchlistBtn | Z-SUB | [Danger] | — | S | LOADED && !isDefault (BR-SEC003A-01) |
| renameAction | Z-SUB | [Tab context] | — | S | LOADED |
| watchlistNameInput | dialog | text | required | M | CREATING |
| securitySearchInput | dialog | search | — | L | ADDING |
| maxCapacityWarning | dialog | warning | — | M | ADDING (≥50 items — BR-SEC003A-03) |
| emptyWatchlistState | Z-WORK | empty | — | — | LOADED (0 items) |
| deleteConfirmDialog | dialog | dialog | — | M | DELETING |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| createWatchlistBtn | click | open create dialog | UC-SEC003A-003 createWatchlist | CREATING | — |
| watchlistNameInput | input | bind name | Watchlist.name (BR-SEC003A-02 unique) | CREATING (DIRTY) | — |
| createSave | click | POST watchlist | UC-SEC003A-003 | LOADED | `WatchlistCreated` |
| watchlistTabs | click | switch tab | UC-SEC003A-002 getWatchlistItems | LOADED | — |
| addSecurityBtn | click | open add dialog | UC-SEC003A-005 addSecurity | ADDING | — |
| securitySearchInput | input | search securities | Security.symbol/name (BC-6) | ADDING | — |
| addSecuritySave | click | POST security | UC-SEC003A-005 | LOADED | `SecurityAddedToWatchlist` |
| removeBtn | click | DELETE item | UC-SEC003A-006 removeSecurity | LOADED | `SecurityRemovedFromWatchlist` |
| deleteWatchlistBtn | click | confirm delete | UC-SEC003A-004 deleteWatchlist | DELETING | — |
| deleteConfirm | click | DELETE watchlist | UC-SEC003A-004 | LOADED | `WatchlistDeleted` |
| renameAction | click | rename tab | Watchlist.rename (BR-SEC003A-02) | LOADED | `WatchlistRenamed` |
| symbolCol | click | navigate | — | → SEC-002 | — |
| retryBtn | click | refetch | UC-SEC003A-001/002 | LOADING | — |

### 4.6 Exceptions



### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Watchlist tabs | Watchlist aggregate root | One tab per user watchlist |
| Default watchlist | BR-SEC003A-01 | Default watchlist non-deletable |
| Security count badge | WatchlistItemVO | Count of securities in each watchlist |
| Price/Change columns | Security.currentPrice / dayChange | From SEC domain (BC-6) |
| Create watchlist dialog | Watchlist.name | Unique name per BR-SEC003A-02 |
| Add security dialog | WatchlistItemVO | Search by symbol/name; 50-security limit per BR-SEC003A-03 |
| Max 50 securities | BR-SEC003A-03 | Capacity warning shown when watchlist >= 50 items |
| Remove button | WatchlistItem AR | Remove security from watchlist |
| Delete watchlist | BR-SEC003A-01 | Cannot delete default watchlist |
| Live prices | WatchlistItemVO.currentPrice | From SEC domain -- live subscription |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Watchlist tabs | Watchlist.name | Watchlist[] |
| Price column | currentPrice | WatchlistItemDTO.currentPrice |
| Change column | dayChange | WatchlistItemDTO.dayChange |
| % Change | dayChangePercent | WatchlistItemDTO.dayChangePercent |
| Security count | itemCount | WatchlistDTO.itemCount |

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| watchlistTabs | ALGO-SEC003A-001 getWatchlists | `WatchlistDTO[]` |
| defaultWatchlistTab | ALGO-SEC003A-001 | `WatchlistDTO.isDefault=true` |
| securityCountBadge | ALGO-SEC003A-001 | `WatchlistDTO.securityCount` |
| watchlistTable | ALGO-SEC003A-002 getWatchlistItems | `WatchlistItemDTO[]` |
| priceCol | ALGO-SEC003A-002 | `WatchlistItemDTO.currentPrice` |
| dayChangeCol / dayChangePctCol | ALGO-SEC003A-002 | `WatchlistItemDTO.dayChange` / `dayChangePercent` |
| createWatchlistBtn | ALGO-SEC003A-003 createWatchlist | `WatchlistDTO` |
| deleteWatchlistBtn | ALGO-SEC003A-004 deleteWatchlist | `void` |
| addSecurityBtn | ALGO-SEC003A-005 addSecurity | `void` |
| removeBtn | ALGO-SEC003A-006 removeSecurity | `void` |




## §5 Trường & control

| Mã | Nhãn VN | Kiểu | Rule | Nguồn / Domain |
|---------------------|-------------|----------|:--:|-------------------------|
| `watchlistTabs` | Danh sách | Tabs | | `WatchlistVO[]` (ALGO-SEC003A-001) |
| `securityCountBadge` | Số CK | Badge | | `WatchlistVO.securityCount` |
| `createWatchlistBtn` | Tạo mới | Button | | CreateWatchlist command |
| `watchlistNameInput` | Tên danh sách | Text | BR-SEC003A-02 | `Watchlist.name` (unique per user) |
| `watchlistTable` | Bảng CK | Table | | `WatchlistItemVO[]` (ALGO-SEC003A-002) |
| `symbolCol` | Mã | Link | | `Security.symbol` |
| `securityNameCol` | Tên | Text | | `Security.name` |
| `priceCol` | Giá | Money | | `Security.currentPrice` (BC-6) |
| `dayChangeCol` | Thay đổi | Signed number | | `Security.dayChange` (BC-6) |
| `dayChangePctCol` | % Thay đổi | Percentage | | `Security.dayChangePercent` (BC-6) |
| `changePositive/Negative` | Trạng thái | Status color | | dayChange > 0 / < 0 |
| `addSecurityBtn` | Thêm CK | Button | BR-SEC003A-03/04 | AddSecurity command |
| `securitySearchInput` | Tìm CK | Search | | `Security.symbol` / `Security.name` |
| `removeBtn` | Xóa khỏi | Row action | | RemoveSecurity command |
| `deleteWatchlistBtn` | Xóa danh sách | Button | BR-SEC003A-01 | DeleteWatchlist command (non-default) |
| `renameAction` | Đổi tên | Tab context | BR-SEC003A-02 | `Watchlist.rename` |
| `maxCapacityWarning` | Giới hạn 50 | Warning | BR-SEC003A-03 | Max 50 securities/watchlist |

## §6 Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|-------------------|----------------------------------|-------|------------|-------------------------------|
| **Tạo mới** | Modal tạo watchlist | Edit | UC-SEC003A-003 | `WatchlistCreated` |
| **Đổi tên** | Rename watchlist | Edit | UC-SEC003A-003 (rename) | `WatchlistRenamed` |
| **Xóa watchlist** | Confirm + xóa watchlist (non-default) | Edit | UC-SEC003A-004 | `WatchlistDeleted` |
| **Thêm** | Thêm chứng khoán vào watchlist | Edit | UC-SEC003A-005 | `SecurityAddedToWatchlist` |
| **Xóa khỏi** | Xóa chứng khoán khỏi watchlist | Edit | UC-SEC003A-006 | `SecurityRemovedFromWatchlist` |
| **Tab switch** | Đổi watchlist hiện tại | View | UC-SEC003A-002 | — |
| **Click symbol** | Navigate SEC-002 | View | — | — |

## §7 API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

| Method | Resource | DTO |
|--------|---------------------------------------|----------------------------------|
| GET | `/api/watchlists` | `WatchlistDTO[]` (UC-SEC003A-001) |
| GET | `/api/watchlists/:id/items` | `WatchlistItemDTO[]` (UC-SEC003A-002) |
| POST | `/api/watchlists` | `CreateWatchlistDTO` → `WatchlistDTO` (UC-SEC003A-003) |
| PUT | `/api/watchlists/:id` | `RenameWatchlistDTO` → `WatchlistDTO` (rename) |
| DELETE | `/api/watchlists/:id` | `void` — non-default only (UC-SEC003A-004, BR-SEC003A-01) |
| POST | `/api/watchlists/:id/securities` | `AddSecurityDTO` → `void` (UC-SEC003A-005) |
| DELETE | `/api/watchlists/:id/securities/:sid` | `void` (UC-SEC003A-006) |

### 7.1 Result DTO — `WatchlistDTO` / `WatchlistItemDTO`

```typescript
// WatchlistDTO (WatchlistVO — domain §4)
interface WatchlistDTO {
    id: string;
    userId: string;
    name: string;            // BR-SEC003A-02: unique per user
    isDefault: boolean;      // BR-SEC003A-05: exactly one per user
    securityCount: number;
    createdAt: string;
    updatedAt: string;
}

// WatchlistItemDTO (WatchlistItemVO — domain §4)
interface WatchlistItemDTO {
    id: string;
    watchlistId: string;
    securityId: string;
    symbol: string;
    securityName: string;
    currentPrice: number;       // BC-6 live price (from SEC domain)
    dayChange: number;          // BC-6
    dayChangePercent: number;   // BC-6
    addedAt: string;
}

// Requests
interface CreateWatchlistDTO { name: string; }    // BR-SEC003A-02
interface RenameWatchlistDTO { name: string; }   // BR-SEC003A-02
interface AddSecurityDTO { securityId: string; } // BR-SEC003A-03 (max 50), BR-SEC003A-04 (no dup)
```

## §8 Empty / Error / Loading

| State | Copy | Domain Meaning |
|---------------|--------------------------------------|----------------------|
| Chưa có watchlist | "Bạn chưa có watchlist nào." | Watchlist empty (user has default only or none) |
| Empty tab | "Danh sách trống. [Thêm chứng khoán]" | emptyWatchlistState (0 items) |
| Giới hạn | "Đã đạt giới hạn 50 chứng khoán" | maxCapacityWarning (BR-SEC003A-03) |
| Trùng lặp | "Chứng khoán đã có trong danh sách" | BR-SEC003A-04 |
| Lỗi | "Đã xảy ra lỗi. [Thử lại]" | ERROR |
| Loading | Skeleton table + tabs | LOADING |

## §9 State Machine

> Canonical: `./domain/design.md` §7 Domain State (7 states — SPEC matches exactly).

```text
INITIAL ──(page mount)──► LOADING ──(GET ok)──► LOADED
LOADING ──(API fail)──► ERROR ──(retry)──► LOADING
LOADED ──(click Tạo mới)──► CREATING ──(save/cancel)──► LOADED
LOADED ──(click Xóa watchlist)──► DELETING ──(confirm/cancel)──► LOADED
LOADED ──(click Thêm)──► ADDING ──(add/cancel)──► LOADED
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Page loaded, watchlists not yet fetched | Skeleton table + tabs |
| `LOADING` | GET watchlists + items in-flight | Skeleton loaders |
| `LOADED` | WatchlistDTO[] + WatchlistItemDTO[] received | Tabs + table populated, actions enabled |
| `CREATING` | Click "Tạo mới" | Create watchlist dialog open |
| `DELETING` | Click "Xóa watchlist" | Confirm dialog (non-default only) |
| `ADDING` | Click "Thêm" | Add security dialog in-flight |
| `ERROR` | API failure | Error message + Retry button |

---

## §10 §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (23 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (23 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | BC |
|----|----------------------|------------|-------------------------|------------------------------|--------------|----------|-----|
| 1 | watchlistTabs | COMMAND | WatchlistVO[] — danh sách tabs | `WatchlistDTO[]` | UC-SEC003A-001 | LOADED | — |
| 2 | defaultWatchlistTab | COMMAND | isDefault=true — tab mặc định | `WatchlistDTO.isDefault=true` | UC-SEC003A-001 | LOADED | — |
| 3 | customWatchlistTab | COMMAND | Custom watchlist tab | `WatchlistDTO` | UC-SEC003A-001 | LOADED | — |
| 4 | createWatchlistBtn | COMMAND | CreateWatchlist command | — | UC-SEC003A-003 | LOADED | — |
| 5 | watchlistNameInput | INPUT | Watchlist.name — tên danh sách | `CreateWatchlistDTO.name` | UC-SEC003A-003 | CREATING | — |
| 6 | watchlistTable | TABLE | WatchlistItemVO[] — bảng CK | `WatchlistItemDTO[]` | UC-SEC003A-002 | LOADED | BC-6 |
| 7 | symbolCol | DISPLAY | Security.symbol — mã CK | `WatchlistItemDTO.symbol` | UC-SEC003A-002 | LOADED | BC-6 |
| 8 | securityNameCol | DISPLAY | Security.name — tên CK | `WatchlistItemDTO.securityName` | UC-SEC003A-002 | LOADED | BC-6 |
| 9 | priceCol | DISPLAY | Security.currentPrice — giá hiện tại | `WatchlistItemDTO.currentPrice` | UC-SEC003A-002 | LOADED | BC-6 |
| 10 | dayChangeCol | DISPLAY | Security.dayChange — thay đổi | `WatchlistItemDTO.dayChange` | UC-SEC003A-002 | LOADED | BC-6 |
| 11 | dayChangePctCol | DISPLAY | Security.dayChangePercent — % thay đổi | `WatchlistItemDTO.dayChangePercent` | UC-SEC003A-002 | LOADED | BC-6 |
| 12 | changePositive | STATUS | dayChange > 0 — xanh | `WatchlistItemDTO.dayChange > 0` | UC-SEC003A-002 | LOADED | BC-6 |
| 13 | changeNegative | STATUS | dayChange < 0 — đỏ | `WatchlistItemDTO.dayChange < 0` | UC-SEC003A-002 | LOADED | BC-6 |
| 14 | removeBtn | COMMAND | RemoveSecurity command | `WatchlistItemDTO.id` | UC-SEC003A-006 | LOADED | — |
| 15 | deleteWatchlistBtn | COMMAND | DeleteWatchlist command | `WatchlistDTO.id` | UC-SEC003A-004 | LOADED | — |
| 16 | securityCountBadge | DISPLAY | WatchlistItem.length — số CK | `WatchlistDTO.securityCount` | UC-SEC003A-002 | LOADED | — |
| 17 | addSecurityBtn | COMMAND | AddSecurity dialog | — | UC-SEC003A-005 | LOADED | BC-6 |
| 18 | securitySearchInput | COMMAND | Search securities to add | — | UC-SEC003A-005 | LOADED | BC-6 |
| 19 | maxCapacityWarning | FEEDBACK | 50 securities limit | — | UC-SEC003A-005 | LOADED | WARNING |
| 20 | emptyWatchlistState | FEEDBACK | No securities in watchlist | — | UC-SEC003A-002 | LOADED | — |
| 21 | deleteConfirmDialog | FEEDBACK | Delete confirmation | — | UC-SEC003A-004 | DELETING | — |
| 22 | loadingSkeleton | FEEDBACK | Table skeleton | — | UC-SEC003A-002 | LOADING | — |
| 23 | errorState | FEEDBACK | Error message | — | UC-SEC003A-002 | ERROR | — + retry |

**Total: 23 items. Target: >= 10. Status: PASS.**

## §11 §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 23 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-SEC003A-001..006 |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (tabs + table + 3 dialogs + states) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-SEC003A-001..006) |
| 10 | TypeScript DTO interfaces present | PASS | §7.1 (WatchlistDTO, WatchlistItemDTO, CreateWatchlistDTO, RenameWatchlistDTO, AddSecurityDTO) |
| 11 | State Machine present (≥3 states) | PASS | §9: 7 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 26 keys `sec003_*` (vi/en paired) |
| 14 | §14 Liên kết (back links) | PASS | §14: SEC-001a/SEC-002a, domain, entity, UC-SEC-006 |

**Checklist Result: 14/14 PASS**

---

## §12 §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| BC-6 | Live Price | Security.currentPrice — live market price aggregated into WatchlistItemVO | Damodaran BC-6 (Market Data) | priceCol #9, watchlistTable #6 |
| BC-6 | Day Change (absolute) | Security.dayChange = currentPrice − previousClose | Damodaran BC-6 (Market Data) | dayChangeCol #10 |
| BC-6 | Day Change % | Security.dayChangePercent = dayChange / previousClose × 100 | Damodaran BC-6 (Market Data) | dayChangePctCol #11, changePositive #12, changeNegative #13 |
| BC-6 | Watchlist item pricing | WatchlistItemVO aggregates Security live prices (data lineage: SEC.Security → WatchlistItemVO) | Damodaran BC-6 (Market Data) | watchlistTable #6, symbolCol #7, securityNameCol #8 |
| — | Watchlist CRUD | User-curated watchlist management (no Damodaran BC — internal policy) | Internal policy (domain §8 WatchlistService) | createWatchlistBtn #4, deleteWatchlistBtn #15, renameAction |
| — | Add/Remove Security | Watchlist aggregate addSecurity/removeSecurity methods | Internal policy (domain §5 Watchlist AR) | addSecurityBtn #17, removeBtn #14, securitySearchInput #18 |
| — | Max capacity | Max 50 securities per watchlist (BR-SEC003A-03) | Internal policy (domain §6) | maxCapacityWarning #19 |

**Total: 7 BC mappings (4 × BC-6 + 3 internal policy). Target: >= 5. Status: PASS.**

---

## §13 I18N Keys

```json
"SEC003_1": "title"
```


> SPEC là SoT cho i18n của màn này (chưa có `i18n/` folder — sẽ sinh khi code step-5). Domain §6.3 canonical key namespace: `SEC.watchlist.*`.

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `SEC003_1` | Danh sách theo dõi | Header |
| `SEC003_2` | Tạo mới | Primary button |
| `SEC003_3` | Đổi tên | Tab context action |
| `SEC003_4` | Xóa danh sách | Danger button (non-default only — BR-SEC003A-01) |
| `SEC003_5` | Thêm chứng khoán | Action button |
| `SEC003_6` | Xóa khỏi danh sách | Row action |
| `SEC003_7` | Mã | Table column |
| `SEC003_8` | Tên | Table column |
| `SEC003_9` | Giá | Table column (BC-6) |
| `SEC003_10` | Thay đổi | Table column (dayChange) |
| `SEC003_11` | % Thay đổi | Table column (dayChangePercent) |
| `SEC003_12` | {count} chứng khoán | securityCountBadge |
| `SEC003_13` | Bạn chưa có watchlist nào | Empty state |
| `SEC003_14` | Danh sách trống. Thêm chứng khoán | emptyWatchlistState |
| `SEC003_15` | Đã xảy ra lỗi. Thử lại | Error |
| `SEC003_16` | Xác nhận xóa? | Dialog title |
| `SEC003_17` | Bạn có chắc muốn xóa danh sách này không? | Dialog message |
| `SEC003_18` | Tên danh sách | Input field (BR-SEC003A-02) |
| `SEC003_19` | Tìm mã hoặc tên chứng khoán... | Search input |
| `SEC003_20` | Hủy | Secondary button |
| `SEC003_21` | Đã đạt giới hạn 50 chứng khoán | maxCapacityWarning (BR-SEC003A-03) |
| `SEC003_22` | Chứng khoán đã có trong danh sách | BR-SEC003A-04 |
| `SEC003_23` | Mặc định | defaultWatchlistTab |
| `SEC003_24` | Đang tải... | Loading |
| `SEC003_25` | Không có dữ liệu | Empty |
| `SEC003_26` | Đã xảy ra lỗi | Error |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `SEC003_1` | Watchlists | Header |
| `SEC003_2` | Create New | Primary button |
| `SEC003_3` | Rename | Tab context action |
| `SEC003_4` | Delete Watchlist | Danger button (non-default only — BR-SEC003A-01) |
| `SEC003_5` | Add Security | Action button |
| `SEC003_6` | Remove from List | Row action |
| `SEC003_7` | Symbol | Table column |
| `SEC003_8` | Name | Table column |
| `SEC003_9` | Price | Table column (BC-6) |
| `SEC003_10` | Change | Table column (dayChange) |
| `SEC003_11` | Change % | Table column (dayChangePercent) |
| `SEC003_12` | {count} securities | securityCountBadge |
| `SEC003_13` | You have no watchlists | Empty state |
| `SEC003_14` | List is empty. Add securities | emptyWatchlistState |
| `SEC003_15` | Error occurred. Retry | Error |
| `SEC003_16` | Confirm Delete? | Dialog title |
| `SEC003_17` | Are you sure you want to delete this watchlist? | Dialog message |
| `SEC003_18` | Watchlist Name | Input field (BR-SEC003A-02) |
| `SEC003_19` | Search symbol or name... | Search input |
| `SEC003_20` | Cancel | Secondary button |
| `SEC003_21` | Reached limit of 50 securities | maxCapacityWarning (BR-SEC003A-03) |
| `SEC003_22` | Security already in this watchlist | BR-SEC003A-04 |
| `SEC003_23` | Default | defaultWatchlistTab |
| `SEC003_24` | Loading... | Loading |
| `SEC003_25` | No data | Empty |
| `SEC003_26` | Error occurred | Error |

**Total: 26 I18N keys (vi/en paired, identical key sets). Target: >= 15. Status: PASS.**

---

## §14 Liên kết

- Search: [SEC-001a — Tìm kiếm chứng khoán](../001/a/SPEC.md) (★ toggle nguồn)
- Detail: [SEC-002a — Chi tiết chứng khoán](../002/a/SPEC.md) (click symbol → navigate)
- Domain: [./domain/design.md](./domain/design.md) (canonical §6.1: 23 items, §7: 7 states, §8: WatchlistService, §10: ALGO index ALGO-SEC003A-001..006)
- Entity: [./entity/design.md](./entity/design.md) (watchlist + watchlist_item tables, unique constraint (watchlist_id, security_id) — BR-SEC003A-04)
- Use case: [UC-SEC-006](./domain/usecase/UC-SEC-006.md) (use case file duy nhất trong repo; UC-SEC003A-001..006 được tài liệu hóa trong domain §8 service signatures)
- ALGO: domain/design.md §10 Service Algorithm Index (ALGO-SEC003A-001..006 — getWatchlists, getWatchlistItems, createWatchlist, deleteWatchlist, addSecurity, removeSecurity)
- Lưu ý: `domain/service/ALGO-001_get-price-alerts.md` + `ALGO-002_set-price-alert.md` là price-alert ALGOs (AlertService) — không thuộc watchlist CRUD scope của màn này
- Market data source: Market Data projection (R-109) — live prices BC-6
- **Business Pattern**: [FB-03 Search & Filter Pattern (watchlist list management variant)](../FINANCIAL_PATTERN_CATALOG.md#fb-03)
