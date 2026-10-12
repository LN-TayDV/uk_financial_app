# MASTER TASK — CHUYỂN ĐỔI HTML MOCK SANG VUE.JS APPLICATION

## MỤC TIÊU NHIỆM VỤ

Nghiên cứu toàn bộ HTML mock và artifact thiết kế trong `.claude\screens`; tái thiết kế theo Finora; chuyển đổi và hợp nhất **tất cả màn hình** vào một Vue.js application duy nhất trong `prototype`; dùng thư viện Vue có sẵn để hạn chế CSS tự viết; kiểm thử; sau khi có bản thay thế đạt yêu cầu mới xóa HTML mock cũ.

**Không phải** nhiệm vụ chỉ thống kê màn hình, lập kế hoạch, tạo báo cáo hoặc chuyển vài trang demo. Đây là migration thực sự.

---

## 1. PHẠM VI VÀ RÀNG BUỘC

### 1.1. Thư mục duy nhất được phép thay đổi

```
C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens
```

Mọi thay đổi mã nguồn, tài liệu tiến độ, checkpoint và file kiểm thử đều phải nằm trong thư mục này.

### 1.2. Các đường dẫn quan trọng

| Mục đích | Đường dẫn |
|-----------|------------|
| Ứng dụng Vue.js đích | `.claude\screens\prototype` |
| Template Finora chuẩn | `.claude\screens\template\finora_portfolio_all_tabs_prototype_v3.html` |
| HTML mock nguồn | Các context directory: `ACC`, `APA`, `ANL`, `CAS`, `CFN`, `DAT`, `FRM`, `GOV`, `HOM`, `ORD`, `PFL`, `SEC`, `SET`, `SYS`, `TAX`, `TSX`, `UID` |
| Checkpoint | `.claude\screens\prototype\MIGRATION_CHECKPOINT.md` |

### 1.3. Những việc BỊ CẤM

1. **Không đọc hoặc khảo sát code production.**
2. **Không truy tìm** `uk.fn`, backend, API thật, database hoặc cấu hình ứng dụng chính.
3. **Không chỉnh sửa** bất kỳ file nào ngoài `.claude\screens`.
4. **Không tạo** ứng dụng thứ hai ở thư mục gốc repository hoặc nơi khác.
5. **Không tự ý cập nhật** dependency hoặc ghi ra ngoài phạm vi.
6. **Không tự bịa** nghiệp vụ, công thức tài chính, Screen ID hoặc mapping.
7. **Không tuyên bố** đã tích hợp vào production khi chỉ mới có mock application.

### 1.4. Khi thiếu nguồn

Nếu thiếu nguồn, thiếu dependency hoặc thiếu môi trường kiểm thử, **phải tiếp tục những phần độc lập** có thể hoàn thành bằng nguồn hiện có và mock data, đồng thời **ghi rõ giới hạn**.

---

## 2. QUY TẮC SCREEN ID, MODULE PATH VÀ URL ROUTE — ƯU TIÊN CAO NHẤT

### 2.1. Screen ID

**Định dạng bắt buộc:** `{CONTEXT}{NUMBER}{SECTION}` (không dấu gạch ngang, có section)

| Nguồn cũ | Screen ID đúng | Ghi chú |
|-----------|----------------|---------|
| SYS-101 | `SYS101A` | Section A |
| SYS-101 | `SYS101B` | Section B (nếu có) |
| SYS-105 | `SYS105A` | Section A |
| ACC-001 | `ACC001A` | Section A |

**Cấm:**
- Dùng `SYS-101` làm `screenId` (sai định dạng)
- Bỏ section khi màn hình có section
- Tự thêm section B, C... khi chưa có căn cứ từ artifact

### 2.2. Module Path

**Quy ước:** `view/{context}/{number}/{variant}`

| Screen ID | Module Path đúng |
|-----------|------------------|
| `SYS101A` | `view/sys/101/a` |
| `SYS102A` | `view/sys/102/a` |
| `SYS105A` | `view/sys/105/a` |
| `ACC001A` | `view/acc/001/a` |
| `ACC002B` | `view/acc/002/b` |

**Cấm:**
- Tự đổi thành `view/system/email` cho SYS105A
- Tự tạo module path theo tiêu đề chức năng
- Đổi cấu trúc thư mục tùy ý

### 2.3. URL Route

**Module path và URL route là hai khái niệm khác nhau.**

URL route trong Vue prototype phải tuân thủ quy ước đã được xác minh từ cấu trúc và mapping hiện có bên trong `.claude\screens`. Không tự sáng tạo URL theo tên nghiệp vụ.

**Nếu chưa xác minh được URL route, ghi nhận `UNVERIFIED`; không tự đoán.**

### 2.4. Tên file Vue

Giữ chính xác quy ước đặt tên file đã được xác định. Kiểm tra cấu trúc thực tế trong `prototype` trước khi tạo file mới.

**Cấm:**
- Tự chuyển sang `Acc001.vue`, `ACC-001.vue`, `acc001.vue`
- Dùng `index.vue` thay thế file màn hình có định danh riêng

### 2.5. Nguyên tắc tổng quát

> **Không đoán. Không tự đặt ID. Không tự tạo mapping. Không đổi path theo tên nghiệp vụ. Khi chưa có đủ căn cứ, ghi `UNVERIFIED` và tiếp tục phần độc lập có thể thực hiện.**

---

## 3. KHẢO SÁT TOÀN BỘ MÀN HÌNH

### 3.1. Yêu cầu

Khảo sát **từng HTML mock và artifact** trong `.claude\screens`, không chỉ đọc tên file hoặc chọn vài màn hình đại diện.

### 3.2. Thông tin cần xác định với mỗi màn hình

| STT | Thông tin | Mô tả |
|-----|-----------|--------|
| 1 | Screen ID, context, section | Định danh chính xác theo quy ước |
| 2 | Module path nguồn | Đường dẫn file HTML nguồn |
| 3 | Chức năng, mục tiêu | Mục đích nghiệp vụ |
| 4 | Bố cục, phân cấp | Layout và hierarchy |
| 5 | KPI, bảng, chart, form | Các thành phần UI |
| 6 | Tabs, modal, drawer | Presentation modes |
| 7 | Hành động, trạng thái | Interactions |
| 8 | Dữ liệu vào/ra | Data model |
| 9 | Quan hệ màn hình | Navigation flow |
| 10 | Component dùng chung | Reusable elements |
| 11 | Điểm cần giữ/tái thiết kế | Finora adaptation |
| 12 | Mapping Vue module | Module path đích |
| 13 | Trạng thái chuyển đổi | Status |

### 3.3. Đếm số lượng

Xác định tổng số HTML thực tế và danh sách Screen ID từ artifact được phép đọc. **Con số ~75 là mục tiêu dự kiến, không phải lý do tự thêm hoặc bỏ màn hình.** Nếu số lượng thực tế khác, ghi nhận chênh lệch.

---

## 4. FINORA LÀ CHUẨN THIẾT KẾ

### 4.1. Đọc Finora trực tiếp

Đọc file nguồn (không phụ thuộc localhost hoặc trạng thái trình duyệt):

```
.claude\screens\template\finora_portfolio_all_tabs_prototype_v3.html
```

### 4.2. Hai khía cạnh cần kế thừa

**A. Layout và Design System:**
- Application shell, sidebar, header
- Tree Navigation
- Workspace Tabs
- In-page Tabs
- Typography, spacing, màu sắc
- Bảng, biểu mẫu, modal, responsive

**B. Tư duy trình bày dữ liệu tài chính:**
- Cách tổ chức KPI và chỉ số tổng hợp
- Cách bố trí bảng số liệu
- Cách chọn loại biểu đồ phù hợp
- Cách thể hiện trục, đơn vị, legend, tooltip
- Cách kết hợp chart với KPI và bảng chi tiết
- Màu trạng thái: xanh (positive), đỏ (negative), vàng (warning)
- Phân cấp thông tin: tổng quan → chi tiết

### 4.3. Lưu ý

- **Không ép mọi màn hình** thành cùng bố cục nội dung
- **Không thêm chart trang trí** nếu mục tiêu nghiệp vụ không cần
- **Không sao chép** cùng chart sang mọi màn hình
- Mỗi màn hình phải phù hợp với **chức năng riêng**, đồng thời tận dụng **mẫu trình bày Finora**

---

## 5. MỘT VUE.JS APPLICATION DUY NHẤT

### 5.1. Mở rộng prototype hiện có

Không tạo ứng dụng độc lập cho mỗi màn hình. Mở rộng Vue prototype trong `prototype`.

### 5.2. Các thành phần bắt buộc

| Thành phần | Mô tả |
|------------|--------|
| Application Shell | Theo Finora |
| Tree Navigation | Theo nhóm nghiệp vụ |
| Workspace Tabs | Quản lý màn hình đang mở |
| In-page Tabs | Nội dung trong màn hình |
| Screen Registry | Ánh xạ Screen ID |
| Vue Router | Routing tương thích |
| Vue Screen Modules | Từng màn hình |
| Shared UI Components | Reusable components |
| Mock Services | Data adapters |
| State Management | Pinia/Context |
| TypeScript Types | Kiểu dữ liệu |
| i18n | Tiếng Việt/Anh |

### 5.3. Phân biệt ba lớp điều hướng

| Lớp | Trách nhiệm |
|------|--------------|
| Tree Navigation | Tìm và mở chức năng |
| Workspace Tabs | Chuyển đổi màn hình đang mở |
| In-page Tabs | Chuyển đổi nội dung trong màn hình |

### 5.4. Yêu cầu

- Mỗi màn hình tích hợp vào cùng shell bằng Vue component
- Dùng dynamic import hoặc cơ chế phù hợp
- **Không dùng iframe** thay thế chuyển HTML sang Vue
- Các màn hình liên quan truyền dữ liệu nhất quán
- **Không tạo hàng loạt** component chỉ thay tiêu đề
- **Không dùng placeholder** để giả vờ hoàn thành
- **Không nhồi** toàn bộ ứng dụng vào một component

---

## 6. UI LIBRARY FIRST — HẠN CHẾ CSS TỰ VIẾT

### 6.1. Thứ tự ưu tiên

```
TÁI SỬ DỤNG LIBRARY
→ CẤU HÌNH THEME
→ DÙNG SHARED COMPONENT
→ VIẾT COMPONENT RIÊNG KHI CẦN
→ CSS TÙY CHỈNH CHO PHẦN ĐẶC THÙ
```

### 6.2. Thành phần cần ưu tiên dùng thư viện

| Loại | Ví dụ |
|------|-------|
| DataTable | PrimeVue, Element Plus, Naive UI, Vuetify |
| Input/Select | Form components từ UI library |
| Date picker | Date picker từ thư viện |
| Tabs/Toolbar | Tab và menu components |
| Modal/Drawer | Dialog components |
| Tooltip/Notification | Toast, tooltip components |
| Form validation | Validation từ thư viện |
| Icons | Icon library |
| Charts | ECharts, Chart.js, ApexCharts |
| Loading/Skeleton | Loading states |

*Tên thư viện chỉ là tham khảo, không yêu cầu cài tất cả.*

### 6.3. Cấm

- **Không tự viết lại** table, form, button, dropdown, tabs hoặc modal nếu thư viện đã cung cấp
- **Không tạo CSS framework riêng**
- **Không dành phần lớn thời gian** căn chỉnh thủ công component phổ biến
- Nếu môi trường không có thư viện phù hợp, **nêu rõ giới hạn**

---

## 7. TYPESCRIPT — KHAI BÁO KIỂU BẮT BUỘC

### 7.1. Yêu cầu

| Đối tượng | Yêu cầu |
|-----------|----------|
| Biến, tham số, return | Khai báo kiểu |
| Props, emits | Định nghĩa interface |
| State, handlers | Kiểu tường minh |
| Mock data, services | Type/interface cụ thể |
| Generic | Sử dụng khi phù hợp |

### 7.2. Xử lý khi chưa biết kiểu

- Nếu không xác định được kiểu phù hợp: dùng `any` tường minh
- Không bỏ khai báo kiểu vì chưa biết
- Không dùng `@ts-ignore`
- Không dùng `any` tùy tiện khi đã biết kiểu

### 7.3. Nhất quán

Kiểu phải nhất quán giữa UI, state và mock services. Kiểm tra TypeScript khi môi trường cho phép. Nếu chưa chạy được, ghi `NOT TESTED`.

---

## 8. MOCK DATA FIRST

### 8.1. Nguyên tắc

- Tái sử dụng mock data và fixtures đã có
- Tạo mock data có cấu trúc khi cần
- **Gắn nhãn `MOCK`** cho dữ liệu giả lập
- Tách dữ liệu và xử lý mock khỏi UI khi phù hợp
- **Không truy tìm** backend, API, `uk.fn` hoặc database

### 8.2. Thiết kế Data Adapter

Thiết kế adapter để về sau có thể thay mock bằng API thật mà không phải viết lại toàn bộ UI. Không triển khai backend trong task này.

### 8.3. Mô phỏng hành vi

- Tìm kiếm, lọc, sắp xếp, phân trang
- Xem chi tiết, tạo, sửa, lưu, hủy
- Chuyển trạng thái
- Loading, empty, error, validation states

---

## 9. QUY TRÌNH MIGRATION

### 9.1. Chu trình thực hiện

```
INVENTORY
→ READ SOURCE
→ ANALYZE FUNCTION
→ REDESIGN WITH FINORA
→ IMPLEMENT VUE MODULE
→ REGISTER (Registry/Router)
→ CONNECT MOCK DATA
→ TEST
→ READ BACK
→ UPDATE STATUS
```

### 9.2. Bắt đầu

Bắt đầu bằng **vertical slice có thể sử dụng** để kiểm chứng:
- Application shell
- UI library
- Module loading
- Registry
- Routing
- State
- Mock data

Sau đó tiếp tục toàn bộ màn hình còn lại.

### 9.3. Triển khai mỗi màn hình

1. Đọc HTML nguồn và artifact liên quan
2. Xác định Screen ID, module path đúng
3. Áp dụng Finora pattern phù hợp
4. Implement Vue component
5. Đăng ký vào registry/router
6. Kết nối mock data
7. Kiểm thử

---

## 10. XÓA HTML MOCK CŨ

### 10.1. Điều kiện xóa

Trước khi xóa từng HTML, xác minh:

| STT | Điều kiện | Kiểm tra |
|-----|-----------|----------|
| 1 | Có mapping Vue thay thế | Đã đăng ký |
| 2 | Nội dung và chức năng chính đã chuyển | Kiểm tra UI |
| 3 | Vue module truy cập được | Route hoạt động |
| 4 | Import/tài nguyên không phụ thuộc HTML cũ | Kiểm tra references |
| 5 | Kiểm thử cần thiết đã thực hiện | Test results |
| 6 | Không lỗi nghiêm trọng | Không có critical issues |

### 10.2. Không xóa

- Finora template
- `SPEC.md`, `domain/design.md`, `entity/design.md`
- `i18n/vi.json`, `i18n/en.json`
- Wireframe và artifact còn cần
- File Vue, TypeScript, mock data cần thiết
- Entry point chạy ứng dụng
- Bất kỳ file nào **bên ngoài `.claude\screens`**

### 10.3. Sau khi xóa

Kiểm tra lại toàn bộ import, mapping và ứng dụng để phát hiện **tham chiếu bị hỏng**.

---

## 11. KIỂM THỬ VÀ TIÊU CHÍ NGHIỆM THU

### 11.1. Nhóm kiểm thử

| Nhóm | Nội dung |
|------|----------|
| Screen coverage | Mapping và screen count |
| Architecture | Shell, UI library, module loading |
| Naming | Screen ID, file naming |
| Registry/Routing | Module loading, navigation |
| Finora consistency | Layout, colors, spacing |
| Functional | Forms, buttons, modals, validation |
| TypeScript | Type declarations |
| Mock data | Structure, consistency |
| i18n | Vietnamese/English |
| Responsive | Layout, tables, content |
| Charts/KPI | Consistency |
| Integration | Cross-screen navigation |
| Regression | Shared components |
| Cleanup | HTML deletion |

### 11.2. Trạng thái kiểm thử

| Status | Ý nghĩa |
|--------|---------|
| `PASS` | Có bằng chứng đã kiểm tra và đạt |
| `FAIL` | Đã kiểm tra và phát hiện lỗi |
| `BLOCKED` | Có blocker xác định được |
| `NOT TESTED` | Chưa thực hiện kiểm tra |

### 11.3. Xác nhận

Không tuyên bố build, browser, runtime, screenshot thành công **nếu chưa thực sự kiểm tra**.

---

## 12. CHECKPOINT VÀ HANDOFF — TIẾP TỤC QUA NHIỀU PHIÊN

### 12.1. Checkpoint chính

**Đường dẫn:** `.claude\screens\prototype\MIGRATION_CHECKPOINT.md`

**Cập nhật khi:**
- Bắt đầu phiên mới
- Kết thúc phiên làm việc
- Hoàn thành milestone quan trọng
- Phát hiện blocker

### 12.2. Nội dung checkpoint

```markdown
# Migration Checkpoint

## Trạng thái tổng thể
[Trạng thái: IN_PROGRESS / BLOCKED / COMPLETE]

## Đường dẫn Master Task
`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\tasks\MIGRATE_TO_VUEJS_COMPLETE_SCREEN_PROTOTYPE.md`

## Inventory
- Tổng số HTML: [số]
- Tổng số Screen ID: [số]
- Đã hoàn thành: [số]
- Đang triển khai: [số]
- Chưa bắt đầu: [số]

## Danh sách đã hoàn thành
| Screen ID | Module Path | Status |
|-----------|-------------|--------|
| ACC001A | view/acc/001/a | PASS |

## Mapping đã xác minh / UNVERIFIED
[List]

## File đã tạo/sửa
[List đường dẫn]

## File đã xóa
[List đường dẫn]

## UI Library
[Tên thư viện đang sử dụng]

## Kiểm thử
- Build: [PASS/FAIL/NOT TESTED]
- TypeScript: [PASS/FAIL/NOT TESTED]
- Runtime: [PASS/FAIL/NOT TESTED]

## Lỗi còn tồn tại
[List]

## HTML đã xóa
[List]

## HTML chưa xóa
[List + Lý do]

## Bước tiếp theo
[Bước cụ thể cần làm]

## Quy tắc cần nhớ khi tiếp tục
[Quy tắc quan trọng]
```

### 12.3. Khi sắp hết token/đổi phiên

**Phải làm:**

1. Hoàn tất thao tác đang thực hiện hoặc dừng tại ranh giới an toàn
2. Cập nhật checkpoint chính xác theo trạng thái file thực tế
3. Ghi lại test đã chạy và kết quả
4. Ghi rõ file còn dang dở và bước tiếp theo
5. **Không đánh dấu `PASS`** cho việc chưa kiểm chứng
6. **Không xóa HTML** nếu bản Vue chưa đạt tiêu chí

**Không hứa chạy background.** Chỉ ghi trạng thái và hướng dẫn tiếp tục.

### 12.4. Khi khởi động lại

**Trình tự bắt buộc:**

1. Đọc lại master task này
2. Đọc `prototype\MIGRATION_CHECKPOINT.md`
3. Kiểm tra nhanh file và trạng thái checkpoint chỉ ra
4. Đối chiếu checkpoint với thực tế để tránh dùng thông tin lỗi thời
5. **Tiếp tục từ công việc còn dang dở đầu tiên**
6. Không khảo sát lại toàn bộ từ đầu
7. Không hỏi người dùng chọn giai đoạn
8. **Không chỉ trả lời bằng báo cáo; phải tiếp tục code**

---

## 13. BÁO CÁO CUỐI

### 13.1. Nội dung báo cáo

| Thông tin | Yêu cầu |
|-----------|----------|
| Tổng HTML nguồn khảo sát | Số lượng |
| Tổng Screen ID xác minh | Số lượng |
| Vue module đã triển khai | Số lượng |
| PASS / FAIL / BLOCKED / NOT TESTED | Số lượng từng loại |
| Application shell | Trạng thái |
| Registry / Routing | Trạng thái |
| UI Library | Tên và phạm vi CSS tự viết |
| TypeScript | Kết quả nếu kiểm tra |
| HTML đã xóa | Số lượng |
| HTML còn giữ lại | Số lượng + Lý do |
| Mapping UNVERIFIED | Danh sách |
| Checkpoint | Đường dẫn |
| Xác nhận phạm vi | Chỉ `.claude\screens` |
| Xác nhận mock | Chưa kết nối backend |

### 13.2. Xác nhận cuối

```
✓ Tất cả thay đổi nằm trong: .claude\screens
✓ Prototype chưa kết nối backend thật
✓ Prototype chưa được tích hợp vào production
```

---

## 14. LỆNH THỰC THI

**Bắt đầu làm việc trực tiếp trong `.claude\screens`.**

**Ưu tiên:**
1. Kiểm tra cấu trúc prototype hiện có
2. Xác minh Screen ID và module paths từ HTML nguồn
3. Hoàn thiện vertical slice có thể tương tác
4. Triển khai các màn hình còn lại
5. Kiểm thử toàn bộ
6. Xóa HTML sau khi Vue đạt tiêu chí

**Cấm:**
- Không chỉ lập kế hoạch
- Không truy tìm backend
- Không sửa code production
- Không vi phạm quy tắc Screen ID/module path
- Không tự sáng tạo định danh

---

**Đường dẫn Master Task:**
`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\tasks\MIGRATE_TO_VUEJS_COMPLETE_SCREEN_PROTOTYPE.md`

**Đường dẫn Checkpoint:**
`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\prototype\MIGRATION_CHECKPOINT.md`
