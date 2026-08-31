# business-analysis — fn-siif-001 (MAIN-SIIF-00 — Hub Rủi ro Đầu tư Quốc gia)

> Bổ sung [workflow.md](./workflow.md). BA + Coder đọc khi phân tích task.
> SPEC nguồn: [`fn-screen/spa/MAIN-SIIF-00/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-SIIF-00/SPEC.md)
> Mock HTML nguồn (lấy đúng taxonomy/số liệu, không tự nghĩ khác): [`fn-screen/spa/MAIN-SIIF-00/index.html`](../../../../../skills/fn-screen/spa/MAIN-SIIF-00/index.html)
> Domain reference (bối cảnh, không cần đọc sâu — chỉ port UI mock): [`fn-sceen/siif-country-risk/README.md`](../../../fn-sceen/siif-country-risk/README.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 0. Đặc thù màn — P-Explore, KHÔNG thuộc MVP

Module **SIIF** (Rủi ro đầu tư quốc gia — địa chính trị/vĩ mô cho outbound FDI) là module **thăm dò**
(`Priority: P-Explore`), tách biệt hoàn toàn khỏi CFO Decision Analytics MVP (~48 màn CF/SYS/DATA/GOV/
FORM/CFO/HOME/APAR đã `fe-built`). Chỉ **1/7 màn** của module có mock (MAIN-SIIF-00 — Hub); 6 màn còn
lại (`MAIN-SIIF-01…05`, `SET-SIIF-01`) **chưa có SPEC.md/mock nào** — không tạo, chỉ mock router
(`navigateToScreenId`) no-op dẫn tới chúng. Badge **"Prototype thăm dò — chưa MVP"** phải luôn hiển
thị trên UI (SPEC §4).

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

MAIN-SIIF-00 là **điểm vào** sau khi chọn 1 **hồ sơ phân tích** (Quốc gia × Loại hình dự án × Khung
thời gian đầu tư) — hiển thị:

1. **Biến nút cổ chai** (theo dõi liên tục) — Dự trữ ngân hàng/tháng nhập khẩu, chart 8 quý
2. **5 lớp rủi ro** — mỗi lớp là 1 card độc lập, ghi rõ `combineType` (cộng dồn / nhân-điều tiết /
   nhân-khuếch đại) — **không** cộng dồn thành 1 điểm tổng
3. **Chuỗi nhân quả đang active** cho hồ sơ đang chọn — mỗi chuỗi có nhãn trạng thái 🔶 (giả thuyết)
   hoặc 🔷 (định nghĩa kế toán, chỉ Chain 5)
4. **5 lối vào quyết định** (card, không phải 1 CTA đơn) — mỗi card trả lời 1 câu hỏi quyết định khác
   nhau (QĐ1 Sàng lọc thị trường … QĐ5 Giám sát/thoái vốn)
5. **Nút cấu hình danh mục nước** — dẫn tới `SET-SIIF-01` (chưa có mock)

### 1.2 Nguồn số liệu — PORT nguyên mock HTML, không tự nghĩ số/taxonomy khác

Khác các module trước (HOME/GOV — tái tạo số từ VM đã bootstrap thật), SIIF **chưa có màn nào khác
đã bootstrap** để đọc lại. Toàn bộ dữ liệu lấy **đúng nguyên văn** từ `index.html` (biến JS `COUNTRIES`,
`PROJECT_EMPHASIS`, `HORIZON_EMPHASIS`, `CHAIN_META`):

| Hồ sơ | Bottleneck 8 quý (tháng NK) | L1 Thể chế | L2 Chính trị (MIGA) | L3 Macro-EWS | L4 Địa kinh tế | L5 Khí hậu | Chains active |
|---|---|---|---|---|---|---|---|
| Indonesia (mặc định) | 7,4→6,8 (ổn định) | TB (Pháp quyền ~45th pct) | Thấp–TB (ước lượng chuyên gia) | Ổn định (CA/GDP −0,5%) | Trung lập hoá chiến lược · TB | Vật lý TB-cao · CS đang xây dựng | c2, c4slow (+c5) |
| Serbia | 5,6→3,6 (giảm liên tục, Chain 1 active) | TB-thấp | TB (ước lượng chuyên gia) | Căng thẳng (CA/GDP −6,8%) | Phân mảnh tăng tốc · Đang tăng | Vật lý TB · CS theo lộ trình EU | c1, c2, c3, c4slow (+c5) |
| Mexico | 4,1→4,7 (cải thiện, nearshoring) | TB (Pháp quyền ~40th pct) | TB (ước lượng chuyên gia) | Cải thiện (CA/GDP −0,8%) | Hội nhập khu vực sâu hơn · TB-thấp | Vật lý TB (bão Vịnh) · CS TB | c2, c4slow (+c5) |

`PROJECT_EMPHASIS` (5 loại: MFG/EXT/RE/SVC/FIN) nối vào ghi chú Layer 2. `HORIZON_EMPHASIS` (S/M/L)
nối vào ghi chú Layer 5. `CHAIN_META` định nghĩa 5 chain (c1, c2, c3, c4slow, c5) với icon 🔶/🔷,
label, tooltip giả thuyết, text mô tả — mỗi hồ sơ chỉ hiện chain thuộc `c.chains` + luôn thêm `c5`.

### 1.3 Luồng end-to-end (Phase 2 — FE mock, chưa BE)

```
Mở màn → mặc định hồ sơ Indonesia × Sản xuất/Nhà máy (MFG) × Dài hạn (L)
Đổi 1 trong 3 dropdown → render() lại toàn bộ: bottleneck chart + 5 layer card + chain list + bit note
  (client-side thuần, không gọi API — SPEC §8 rule 5: đổi hồ sơ PHẢI đổi số liệu thật)
Bấm 1 trong 5 card quyết định → navigateToScreenId('SIIF00{1..5}_A') — no-op (chưa bootstrap)
Bấm "Cấu hình danh mục nước" → navigateToScreenId('SIIFSET001_A') — no-op (chưa bootstrap)
Hover nhãn 🔶/🔷 → tooltip giải thích trạng thái giả thuyết/định nghĩa kế toán
```

---

## 2. Phân tích theo Field/Control

*(Chưa có API thật — phân tích theo field/control trong `siif001.a.vm.ts`.)*

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `hoSoQuocGia` | Quốc gia đang xem | Select (ID/RS/MX) | `COUNTRIES` trong `index.html`, mặc định `ID` | Đổi dropdown không cập nhật card (vi phạm rule 5) |
| `hoSoLoaiDuAn` | Loại hình dự án | Select (MFG/EXT/RE/SVC/FIN) | `PROJECT_EMPHASIS`, mặc định `MFG` | Ghi chú Layer 2 không đổi theo loại dự án |
| `hoSoKhungThoiGian` | Khung thời gian đầu tư | Select (S/M/L) | `HORIZON_EMPHASIS`, mặc định `L` (Dài hạn) | Ghi chú Layer 5 không đổi theo khung thời gian |
| `bottleneckSeries` | Biến nút cổ chai 8 quý | Chart (bar/line) + note | `COUNTRIES[x].bottleneck` (8 số) + `bottleneckNote` | Chart không đổi khi đổi quốc gia; thiếu Time Series First (phải hiện lịch sử 8 quý, không chỉ giá trị hiện tại) |
| `layers[1..5]` | 5 card lớp rủi ro | Object[] | `l1..l5` mỗi quốc gia trong `COUNTRIES` | **Cộng dồn hiển thị 1 điểm tổng** (vi phạm rule 1); Layer 4 lộ ký tự `%` (vi phạm rule 2) |
| `activeChains` | Chuỗi nhân quả đang active | Object[] | `c.chains` + luôn thêm `c5`, tra `CHAIN_META` | Thiếu nhãn 🔶/🔷 (vi phạm rule 3); hiển thị mũi tên như sự thật đã chứng minh |
| `bitNote` | Ghi chú Pháp lý (Taxonomy G) | Text | `COUNTRIES[x].bit` | Không cập nhật khi đổi quốc gia |
| `decisionCards` | 5 lối vào quyết định + 1 cấu hình | Object[] | Theo SPEC §7 — nhãn câu hỏi QĐ1..QĐ5 + Cấu hình danh mục nước | Bấm gọi `navigateToScreenId` thật dù màn đích chưa tồn tại → lỗi runtime |
| `goTo(screenId)` | Điều hướng | Method | `navigateToScreenId` — nhưng **toàn bộ 6 screenId đích đều chưa bootstrap** | Vô tình implement thật thay vì no-op/toast |

---

## 3. FE vs BE validation gap

**N/A — SIIF chưa có BE**, module `planned` (chưa qua Discovery/Phase 0 riêng theo registry.md mục
"Nền tri thức module tương lai"). Toàn bộ dữ liệu `data-mock="true"` mức file, không dùng demo khách
hàng như số liệu thật (SPEC §9).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc `index.html` lấy đúng nguyên văn `COUNTRIES`/`PROJECT_EMPHASIS`/`HORIZON_EMPHASIS`/`CHAIN_META`
      — **không** tự nghĩ ra taxonomy/số liệu khác (SPEC §12 "Taxonomy chưa chốt BA" là ghi chú cho
      thiết kế MỚI sau này, không áp dụng khi port mock)
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §7
- [ ] Badge "Prototype thăm dò — chưa MVP" luôn hiển thị trên header (SPEC §4)
- [ ] **Rule 1 (SPEC §8):** không có ô "Điểm tổng" cộng dồn 5 layer
- [ ] **Rule 2:** Layer 4 (Địa kinh tế) không có ký tự `%` — chỉ nhãn định tính + tên kịch bản
- [ ] **Rule 3:** mọi chain hiển thị kèm icon 🔶/🔷 + tooltip trạng thái
- [ ] **Rule 4:** Layer 2 ghi rõ "(ước lượng chuyên gia)" nếu nguồn Delphi/khảo sát
- [ ] **Rule 5 — bắt buộc, không trang trí:** đổi 1 trong 3 dropdown phải thật sự đổi bottleneck chart
      + 5 layer card + chain list + bit note tại chỗ (client-side, không reload)
- [ ] 5 card quyết định + 1 nút cấu hình dùng `navigateToScreenId('SIIF00{1..5}_A' | 'SIIFSET001_A')`
      — no-op (màn đích chưa bootstrap), không throw lỗi runtime
- [ ] Tái dùng component `app-dashboard-layout`/`app-metric-strip-layout`/`app-metric-card`/`nts-combo-box`/
      `nts-chart` theo catalog — không tạo component mới

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi hằng số 1 trong 3 nước (`COUNTRIES`) | TM-01-* | đối chiếu lại đúng `index.html` |
| Đổi rule điều hướng (`goTo`) | TM-04-* | no-op đúng cho cả 6 screenId chưa bootstrap |
| Đổi copy/label 5 layer hoặc 5 decision card | TM-02-*, TM-03-* | copy đúng SPEC §5/§7 |
| Đổi logic đổi hồ sơ (dropdown) | TM-01-*, TM-02-* | rule 5 — số liệu phải đổi thật, không phải trang trí |

---

## 7. Ma trận test theo thao tác

> **File đầy đủ:** [test-matrix.md](./test-matrix.md)

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn (mặc định Indonesia × MFG × Dài hạn) | Sai giá trị mặc định | TM-01-01 |
| OP-02 | Đổi dropdown Quốc gia/Loại dự án/Khung thời gian | Card không cập nhật (vi phạm rule 5) | TM-02-01 |
| OP-03 | Xem 5 card layer | Có ô tổng cộng dồn (rule 1) hoặc `%` ở Layer 4 (rule 2) | TM-03-01, TM-03-02 |
| OP-04 | Bấm 5 card quyết định + nút cấu hình | Vẫn điều hướng dù màn đích chưa tồn tại | TM-04-01 |
| OP-05 | Hover nhãn 🔶/🔷 | Thiếu tooltip hoặc thiếu nhãn | TM-05-01 |

**BA §9:** repro → OP → TM regression từ test-matrix §3.

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🔴 | E-SIIF001-01 | Cộng dồn 5 layer thành 1 điểm tổng hiển thị (vi phạm rule 1 — SPEC §8) |
| 🔴 | E-SIIF001-02 | Hiện ký tự `%` ở Layer 4 Địa kinh tế (vi phạm rule 2) |
| 🔴 | E-SIIF001-03 | Đổi dropdown không cập nhật số liệu — nút trang trí (vi phạm rule 5) |
| 🟠 | E-SIIF001-04 | 5 card quyết định/nút cấu hình gọi `navigateToScreenId` thật tới màn chưa tồn tại → lỗi runtime |
| 🟠 | E-SIIF001-05 | Thiếu nhãn 🔶/🔷 trên chuỗi nhân quả, hoặc vẽ như quan hệ đã chứng minh (vi phạm rule 3) |
| 🟡 | E-SIIF001-06 | Bịa taxonomy/số liệu khác `index.html` (VD thêm nước thứ 4, đổi tên loại dự án) |

---

## 9. Không thuộc phạm vi Phase 2 (ghi rõ để tránh scope creep)

- Không tạo `MAIN-SIIF-01…05`/`SET-SIIF-01` — chưa có SPEC.md/mock cho 6 màn này (registry.md ghi
  rõ SIIF là module `planned`, 1/7 màn tồn tại).
- Taxonomy "Loại hình dự án" (SPEC §12 mục 2) là ghi chú cho **thiết kế MỚI** sau này, **không** áp
  dụng ở đây — Coder port đúng 5 giá trị MFG/EXT/RE/SVC/FIN đang có trong mock, không tự đề xuất
  taxonomy khác.
- Đăng ký `ProgramsManager` — bước tiếp theo xử lý riêng theo yêu cầu user (giống các module trước).
- Nối API thật cho SIIF — ngoài phạm vi, chờ user duyệt thiết kế riêng (`new-logic`).

---

## Kiến thức cần trước khi phát triển BE thật

- **Độ chín thấp** — chỉ 1/7 màn SIIF tồn tại (`MAIN-SIIF-00` hub), 6 màn còn lại
  (`MAIN-SIIF-01…05`/`SET-SIIF-01`) chưa có SPEC.md/mock, chưa qua Discovery/Phase 0. Trước khi đầu
  tư BE cho hub, cần quyết định có tiếp tục phát triển đủ 7 màn (module SIIF là **P-Explore, ngoài
  CFO MVP**) hay dừng ở mức thăm dò.
- Chưa có nguồn dữ liệu vĩ mô/địa chính trị thật nào được xác định — cần chốt: mua API dữ liệu ngoài
  (rủi ro quốc gia, chỉ số vĩ mô), nhập tay theo kỳ, hay kết hợp cả hai, trước khi thiết kế domain model.
- 5 lớp rủi ro (không cộng dồn) và chuỗi nhân quả 🔶/🔷 hiện là dữ liệu tĩnh port từ mock HTML — cần
  quyết định cơ chế lưu trữ/inference thật (rule engine? nhập chuyên gia? mô hình định lượng?).
- 5 lối vào quyết định (card) hiện `navigateToScreenId` no-op vì đích đến chưa tồn tại — cần bootstrap
  các màn đích trước khi nối điều hướng thật.
- Biến bottleneck 8 quý cần nguồn chuỗi thời gian thật — hiện là minh hoạ tĩnh port từ `index.html`.

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*
