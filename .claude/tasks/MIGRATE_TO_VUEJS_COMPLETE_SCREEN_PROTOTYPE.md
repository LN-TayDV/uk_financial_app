# MASTER EXECUTION PROMPT — DOMAIN-FIRST, SPEC-LOCKED, NAVIGATION-DRIVEN FINORA VUE.JS MIGRATION

**Dự án:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Phạm vi duy nhất được phép thay đổi:**

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

**Ứng dụng đích:**

`.claude/screens/prototype/`

**Ngôn ngữ làm việc và báo cáo:** Tiếng Việt.

**Phương pháp thực hiện:** Research → Domain & SPEC Mapping → Navigation Redesign → Foundation Repair → Sequential Migration → Verification → Checkpoint.

**Nguyên tắc bất biến:**

- DOMAIN-FIRST.
- SPEC-LOCKED.
- NAVIGATION-DRIVEN.
- IMPLEMENTATION-DRIVEN.
- SEQUENTIAL EXECUTION.
- EVIDENCE-BASED VERIFICATION.
- STRICT SCOPE CONTROL.

---

# I. MỤC TIÊU TỔNG THỂ

Tiếp tục rà soát, sửa chữa và hoàn thiện quá trình chuyển đổi toàn bộ hệ thống màn hình HTML mock sang ứng dụng Vue.js Finora.

Không coi đây là nhiệm vụ chuyển HTML thành Vue một cách cơ học, tạo component hàng loạt hoặc chỉ sửa lỗi TypeScript để làm cho build thành công.

Mục tiêu là tạo ra một ứng dụng Vue.js có cấu trúc điều hướng hợp lý, đúng nghiệp vụ, đúng giao diện đã phê duyệt, có đầy đủ chức năng được đặc tả và có thể kiểm chứng bằng kết quả thực tế.

Toàn bộ công việc gồm sáu nhóm:

1. Nghiên cứu và xác định nguồn chuẩn về domain, màn hình và thiết kế.
2. Review hiện trạng implementation, phát hiện khoảng cách giữa code và đặc tả.
3. Nghiên cứu lại hệ thống Navigation dựa trên navigation mẫu và toàn bộ hệ thống màn hình hiện tại.
4. Khắc phục các vấn đề nền tảng dùng chung.
5. Migrate và hoàn thiện từng màn hình theo SPEC đã chốt.
6. Kiểm tra tích hợp, xác minh chất lượng và cập nhật checkpoint.

## 1.1. Tiêu chuẩn ưu tiên

Mỗi màn hình phải đáp ứng các yêu cầu:

- Đúng domain và ý nghĩa nghiệp vụ.
- Tuân thủ SPEC đã được phê duyệt của chính màn hình đó.
- Giữ đúng bố cục và thành phần giao diện đã chốt.
- Có hành vi tương tác đúng với đặc tả.
- Có dữ liệu, kiểu dữ liệu và trạng thái phù hợp.
- Có i18n tiếng Anh và tiếng Việt đúng quy ước.
- Có route và khả năng truy cập phù hợp với Navigation.
- Không có lỗi kỹ thuật được phát hiện trong phạm vi kiểm tra.
- Có bằng chứng xác minh tương ứng với trạng thái báo cáo.

**Không đánh đổi tính đúng đắn của domain hoặc thiết kế đã chốt để tăng tốc độ migrate hay đạt build PASS.**

---

# II. QUY ĐỊNH PHẠM VI THAY ĐỔI

Chỉ được tạo, sửa, đổi tên hoặc xóa file nằm trong:

`.claude/screens/`

Có thể đọc tài liệu nguồn ở ngoài phạm vi này khi cần thiết để hiểu domain, SPEC, design system hoặc cấu trúc dự án, nhưng không được chỉnh sửa chúng.

Không được thay đổi:

- Mã nguồn ứng dụng bên ngoài `.claude/screens/`.
- Domain artifacts nguồn.
- SPEC nguồn nằm ngoài phạm vi.
- Package manifest hoặc lockfile nằm ngoài phạm vi.
- Cấu hình build, TypeScript, router hoặc các file khác nằm ngoài phạm vi.
- Những thư mục khác của dự án chỉ để làm cho build thành công.

Nếu phát hiện lỗi cần sửa bên ngoài phạm vi:

1. Ghi rõ file, vị trí và bằng chứng lỗi.
2. Xác định ảnh hưởng.
3. Kiểm tra xem có phương án hợp lệ trong phạm vi cho phép hay không.
4. Nếu không thể khắc phục an toàn, đánh dấu `BLOCKED_OUT_OF_SCOPE`.
5. Tiếp tục các công việc độc lập có thể thực hiện.

Không âm thầm mở rộng phạm vi và không tự sửa file ngoài phạm vi để hoàn thành nhiệm vụ.

---

# III. BƯỚC 0 — KHẢO SÁT TOÀN BỘ NGUỒN CHUẨN VÀ HIỆN TRẠNG

Đây là bước đầu tiên bắt buộc.

**Không bắt đầu code, không mặc định ScreenTemplate đang thiếu và không lấy checkpoint cũ làm sự thật trước khi khảo sát filesystem.**

## 3.1. Khảo sát cấu trúc thực tế

Xác định các thư mục và file thực tế bên trong `.claude/screens/`, bao gồm khi tồn tại:

- Domain artifacts.
- MATRIX hoặc danh mục màn hình.
- Các file `SPEC.md`.
- HTML mock.
- Design system hoặc screen design language.
- DTO, ALGO và tài liệu nghiệp vụ.
- Router, layouts và shared components của prototype.
- Checkpoint, migration plan và báo cáo cũ.

Không tự đoán đường dẫn từ tên file hoặc prompt cũ.

Phải tìm ra nguồn thực tế và ghi nhận vị trí của chúng.

## 3.2. Nghiên cứu domain

Đọc những domain artifacts có liên quan tới hệ thống màn hình, bao gồm:

- Bounded context.
- Entity, Value Object và Aggregate.
- Quan hệ giữa các khái niệm nghiệp vụ.
- Business rules và trạng thái hợp lệ.
- DTO và ALGO.
- Công thức tài chính đã được xác nhận.
- Thuật ngữ tài chính và quy tắc tính toán.
- Các nguồn tham chiếu nghiệp vụ được dự án công nhận.

Mục đích là hiểu ý nghĩa thực sự của màn hình trước khi triển khai giao diện.

Không tự tạo nghiệp vụ, quy tắc, công thức, API hoặc quan hệ dữ liệu chỉ vì HTML mock đang thể hiện một cách xử lý nào đó.

Nếu phát hiện domain gap, ghi rõ nội dung chưa được xác định. Không tự coi một suy luận là domain đã được phê duyệt.

## 3.3. Nghiên cứu SPEC của từng màn hình

Tìm và đọc SPEC tương ứng với từng screen ID và variant.

SPEC đã được phê duyệt là nguồn chuẩn trực tiếp cho việc triển khai màn hình đó.

Phải xác định:

- Screen ID và variant.
- Mục đích nghiệp vụ.
- Domain và bounded context liên quan.
- Các vùng giao diện và thứ tự hiển thị.
- Layout, wireframe và thành phần đã chốt.
- Tabs và nested tabs.
- KPI, bảng, cột, bộ lọc và biểu mẫu.
- Dialog, drawer, picker và menu.
- Hành vi tương tác.
- Trạng thái loading, empty, error, success và validation.
- DTO, ALGO hoặc domain references.
- i18n và thuật ngữ hiển thị.
- Những phần còn thiếu hoặc chưa được xác định.

Không chỉ kiểm tra file có tồn tại. Phải đọc nội dung và sử dụng nó trong quá trình triển khai.

Nếu SPEC có wireframe hoặc mô tả bố cục chi tiết, phải giữ đúng cấu trúc đó. Không thay bằng layout tự thiết kế.

Nếu thiếu SPEC, ghi nhận `BLOCKED_SOURCE_GAP` cho màn hình đó và tiếp tục các màn hình khác đã có đủ nguồn chuẩn.

## 3.4. Nghiên cứu design system

Xác định tài liệu chuẩn về:

- Layout và phân vùng giao diện.
- Sidebar, header, breadcrumb và page title.
- Grid, spacing, typography và màu sắc.
- Tables, KPI, forms và controls.
- Tabs, dialogs, drawers và trạng thái tương tác.
- Responsive behavior.
- Quy ước component dùng chung.
- i18n.

Không tạo một design system mới nếu dự án đã có nguồn chuẩn.

## 3.5. Tạo bản đồ nguồn chuẩn

Tạo tài liệu khảo sát bên trong phạm vi được phép, hoặc cập nhật tài liệu khảo sát hiện có.

Ghi lại:

| Hạng mục | Nội dung |
|---|---|
| Screen ID | Mã màn hình và variant |
| SPEC | Đường dẫn SPEC thực tế |
| Domain source | Nguồn domain liên quan |
| HTML source | File HTML mock |
| Current Vue | File Vue hiện tại |
| ViewModel | File TypeScript hiện tại |
| Styles | File CSS hiện tại |
| Route | Route hiện tại |
| Navigation | Nhóm menu hiện tại |
| Dependencies | Layout và shared components |
| Gaps | Các lỗi hoặc khoảng trống đã xác minh |
| Status | Trạng thái triển khai thực tế |

Không điền thông tin chưa được xác minh.

---

# IV. BƯỚC 1 — REVIEW TOÀN BỘ HIỆN TRẠNG

Không tin máy móc vào các trạng thái `PASS`, `DONE`, `COMPLETED` hoặc `IN PROGRESS` trong checkpoint cũ.

Phải kiểm tra lại bằng code và kết quả thực tế.

## 4.1. Review từng màn hình

Với mỗi màn hình:

1. Đọc SPEC.
2. Đọc domain references.
3. Đọc HTML mock.
4. Đọc code Vue, TypeScript và CSS hiện tại.
5. Kiểm tra route và Navigation.
6. So sánh implementation với thiết kế đã chốt.
7. Kiểm tra các chức năng được mô tả.
8. Ghi nhận lỗi và khoảng cách thực tế.

Phân biệt rõ:

- Có file.
- Có giao diện.
- Có chức năng.
- Có route.
- Đã đối chiếu domain.
- Đã đối chiếu SPEC.
- Đã kiểm tra i18n.
- Đã build.
- Đã kiểm tra giao diện thực tế.
- Đã kiểm tra tương tác.

Các điều kiện này không đồng nghĩa với nhau.

## 4.2. Phân loại lỗi

Sử dụng các nhóm lỗi:

- `DOMAIN_MISMATCH`
- `SPEC_MISMATCH`
- `VISUAL_MISMATCH`
- `FUNCTIONAL_GAP`
- `I18N_ERROR`
- `TYPE_ERROR`
- `IMPORT_ERROR`
- `ROUTE_ERROR`
- `NAVIGATION_ERROR`
- `SHARED_COMPONENT_ERROR`
- `BUILD_ERROR`
- `SOURCE_GAP`
- `OUT_OF_SCOPE_BLOCKER`

Mỗi lỗi phải có bằng chứng cụ thể: file, component, route, thành phần giao diện, hành vi sai hoặc kết quả kiểm tra.

Không ghi nhận xét chung chung như “cần cải thiện giao diện” mà không chỉ ra sai lệch so với SPEC.

## 4.3. Trạng thái thực tế

- `NOT_STARTED`: Chưa triển khai.
- `IN_PROGRESS`: Đang triển khai.
- `BLOCKED`: Có blocker chưa giải quyết.
- `IMPLEMENTED`: Đã code nhưng chưa hoàn tất xác minh.
- `VERIFIED`: Đã hoàn thành các điều kiện nghiệm thu áp dụng và có bằng chứng.

Không dùng `VERIFIED` cho một màn hình chỉ vì build thành công.

---

# V. BƯỚC 2 — NGHIÊN CỨU VÀ TÁI THIẾT KẾ NAVIGATION

Đây là một hạng mục bắt buộc và độc lập trong migration.

Ứng dụng hiện có một Navigation mẫu của Finora. Navigation mẫu là điểm xuất phát về giao diện và component, không mặc nhiên là cấu trúc điều hướng nghiệp vụ cuối cùng.

**Yêu cầu không chỉ đổi tên menu hoặc icon. Phải nghiên cứu lại toàn bộ hệ thống màn hình và tái cấu trúc Navigation cho phù hợp với ứng dụng hiện tại.**

## 5.1. Nguồn chuẩn để thiết kế Navigation

Sử dụng:

1. Domain artifacts để hiểu các lĩnh vực nghiệp vụ và bounded context.
2. MATRIX hoặc danh mục màn hình chuẩn để xác định đầy đủ các screen ID và variant.
3. SPEC từng màn hình để hiểu mục đích và chức năng thực tế.
4. DTO, ALGO và các tài liệu liên quan khi cần xác định ranh giới chức năng.
5. Navigation mẫu để tái sử dụng các thành phần giao diện phù hợp.
6. Router và code hiện tại để hiểu cấu trúc đường dẫn thực tế.

Không sử dụng Navigation mẫu làm căn cứ duy nhất để quyết định các nhóm nghiệp vụ.

Không suy ra cấu trúc domain từ cây thư mục Vue.

## 5.2. Khảo sát Navigation hiện tại

Xác minh:

- Nơi khai báo menu.
- Cấu trúc menu cấp một, cấp hai và cấp ba.
- Label, icon và route.
- Active state.
- Expand/collapse.
- Responsive behavior.
- Breadcrumb và page title.
- Các route đang được đăng ký.
- Những màn hình có code nhưng chưa thể truy cập.
- Những mục menu trùng lặp hoặc trỏ sai route.
- Các variant và cách điều hướng giữa chúng.

Không mặc định code hiện tại đúng chỉ vì menu đang render.

## 5.3. Lập bản đồ màn hình và Navigation

Tạo bảng ánh xạ toàn bộ màn hình đã xác định:

| Screen ID | Domain/context | Chức năng theo SPEC | Nhóm navigation | Route hiện tại | Route dự kiến |
|---|---|---|---|---|---|

Phân nhóm dựa trên chức năng nghiệp vụ chính và cách người dùng sử dụng hệ thống.

Các màn hình thuộc những context khác nhau có thể nằm gần nhau trong một quy trình công việc, nhưng không được vì vậy mà gộp các bounded context thành một domain duy nhất.

Mỗi màn hình phải có cách truy cập hợp lý. Tuy nhiên, không bắt buộc tất cả màn hình đều là mục menu trực tiếp.

Đối với màn hình được mở từ một workflow, dialog hoặc thao tác cụ thể, hãy giữ đúng mô hình truy cập phù hợp với SPEC.

Nếu chưa xác định được mục đích của một màn hình, không tự ý phân nhóm.

## 5.4. Thiết kế cấu trúc Navigation mới

Xác định:

- Nhóm navigation cấp cao.
- Các mục con.
- Thứ tự hiển thị.
- Label tiếng Anh và tiếng Việt.
- Icon theo quy ước hiện có.
- Route thực tế.
- Quan hệ giữa menu, breadcrumb và page title.
- Cách thể hiện variant.
- Các màn hình cần truy cập trực tiếp.
- Các màn hình chỉ cần truy cập qua workflow.

Không tạo menu phẳng chứa toàn bộ screen ID.

Không tạo quá nhiều cấp điều hướng.

Không thêm nhóm nghiệp vụ không có căn cứ.

Không loại bỏ chức năng chỉ vì nó không phù hợp với menu mẫu.

## 5.5. Triển khai Navigation

Sau khi hoàn thành nghiên cứu và bản đồ ánh xạ:

- Tái sử dụng Navigation mẫu khi phù hợp.
- Cập nhật cấu trúc nhóm và menu.
- Đồng bộ menu với router.
- Đảm bảo mọi mục menu được phê duyệt trỏ tới route hợp lệ.
- Kiểm tra active state và expand/collapse.
- Đồng bộ breadcrumb và page title.
- Đảm bảo i18n tiếng Anh và tiếng Việt.
- Giữ responsive behavior hiện có nếu phù hợp.
- Không làm hỏng các màn hình đã hoạt động.
- Không sửa file ngoài phạm vi cho phép.

Nếu router phụ thuộc vào file bên ngoài phạm vi, ghi nhận blocker thay vì tự ý sửa.

## 5.6. Kiểm tra Navigation

Phải kiểm tra:

- Nhóm menu phù hợp với hệ thống chức năng.
- Không bỏ sót màn hình cần có lối truy cập.
- Không có route menu bị sai hoặc không tồn tại.
- Click menu thực sự mở đúng màn hình.
- Active state đúng khi chuyển route.
- Breadcrumb và page title đúng.
- Variant không bị ánh xạ nhầm.
- Locale `en` và `vi` chính xác.
- Navigation không phá vỡ layout theo SPEC.

Đối chiếu danh sách màn hình chuẩn với danh sách route và menu. Phân biệt màn hình cần xuất hiện trực tiếp trong Navigation với màn hình được mở qua một workflow.

**Không chấp nhận kết quả chỉ đổi label, icon hoặc màu sắc của Navigation mẫu.**

---

# VI. BƯỚC 3 — SỬA NỀN TẢNG DÙNG CHUNG

Chỉ thực hiện sau khi đã khảo sát và xác định các vấn đề thực tế.

## 6.1. Kiểm tra ScreenTemplate.vue

Prompt cũ cho rằng `ScreenTemplate.vue` bị thiếu và gây lỗi import. Phải xác minh lại.

Kiểm tra:

- File có thực sự tồn tại không.
- Import có đúng đường dẫn không.
- Những màn hình nào đang sử dụng.
- `AppSidebar.vue` và `AppHeader.vue` có tồn tại không.
- Props, slots và event.
- Layout hiện có.
- Những lỗi build thực tế liên quan.

Nếu component thực sự thiếu và cần thiết, tạo:

`prototype/src/views/screens/ScreenTemplate.vue`

Trước khi tạo, phải kiểm tra các layout và component hiện có để tránh trùng chức năng.

## 6.2. Yêu cầu đối với ScreenTemplate

Nếu cần tạo, component phải:

- Sử dụng layout theo design system.
- Hỗ trợ slot cho nội dung màn hình.
- Có props với kiểu dữ liệu rõ ràng.
- Không hardcode screen ID hoặc tiêu đề của một màn hình cụ thể.
- Không tạo breadcrumb, header, sidebar hoặc badge trùng với thành phần đã render ở nơi khác.
- Không áp đặt một layout chung lên những màn hình có layout khác biệt đã được SPEC phê duyệt.
- Không chứa nghiệp vụ riêng của từng screen.

## 6.3. Kiểm tra shared components

Kiểm tra các component đang thực sự tồn tại và được sử dụng, ví dụ:

- `AppSidebar.vue`
- `AppHeader.vue`
- `AppFooter.vue`
- `FinoraTable.vue`
- `FinoraMetrics.vue`
- Các component UI khác.

Không mặc định các component trên đều thiếu hoặc đều cần sửa.

Nếu một component dùng chung gây lỗi trên nhiều màn hình, ưu tiên sửa tại nguồn trong phạm vi cho phép thay vì thêm workaround riêng cho từng screen.

## 6.4. Build baseline

Trước khi sửa hàng loạt:

1. Xác định script build thực tế.
2. Chạy kiểm tra trong môi trường hiện có.
3. Ghi lại kết quả.
4. Phân loại lỗi nền tảng và lỗi riêng của từng screen.
5. Ghi nhận vào checkpoint.

Không sửa cấu hình ngoài phạm vi để che giấu lỗi.

---

# VII. BƯỚC 4 — MIGRATION THEO TỪNG SCREEN

Mọi màn hình phải được triển khai theo cùng một quy trình nhưng dựa trên SPEC riêng.

Không copy màn hình khác rồi chỉ đổi tiêu đề và dữ liệu.

## 7.1. Đọc nguồn trước khi code

Với mỗi màn hình:

1. Đọc SPEC.
2. Đọc domain references.
3. Đọc HTML mock.
4. Đọc code hiện tại.
5. Đối chiếu Navigation và route.
6. Lập danh sách các thành phần và chức năng phải triển khai.
7. Xác định các khoảng trống hoặc mâu thuẫn.

Nếu thiếu nguồn chuẩn, ghi nhận blocker. Không tự suy diễn để lấp chỗ trống.

## 7.2. Implementation mapping

Tạo bảng đối chiếu những thành phần thực sự có trong SPEC:

| Thành phần SPEC | Implementation | Nguồn dữ liệu | Điều kiện xác minh |
|---|---|---|---|
| Layout | Vue template và CSS | SPEC/design system | Đúng bố cục |
| KPI | Component phù hợp | DTO/domain | Giá trị và trạng thái |
| Table | Component bảng | DTO hoặc mock minh bạch | Cột, sort, filter, pagination |
| Tabs | Vue state/template | SPEC | Nội dung đổi đúng |
| Forms | Form controls | DTO/domain | Validation và submit |
| Dialog/drawer | Component tương ứng | SPEC | Mở, đóng và nội dung |
| Loading/empty/error | State và template | Quy tắc hiện có | Render đúng điều kiện |
| i18n | Translation keys | Quy ước dự án | Đúng ngôn ngữ |

Không tạo chức năng không có căn cứ trong SPEC.

## 7.3. ViewModel — TypeScript

File ViewModel quản lý state, kiểu dữ liệu và logic trình bày.

Yêu cầu:

- Khai báo kiểu dữ liệu rõ ràng cho biến, tham số, props, state, mock data, event và kiểu trả về.
- Tái sử dụng domain model và DTO phù hợp.
- Không tự tạo domain model mới để tiện cho UI.
- Không trình bày dữ liệu mock như dữ liệu backend thực.
- Không bịa công thức tài chính hoặc quy tắc nghiệp vụ.
- Phân biệt rõ dữ liệu thực, dữ liệu mẫu và dữ liệu chưa xác minh.
- Không đặt nghiệp vụ phức tạp trực tiếp trong template.
- Không dùng `@ts-ignore`.
- Không tắt `strict`.
- Chỉ dùng `any` tường minh khi chưa thể xác định kiểu cụ thể, trong phạm vi tối thiểu.

Các thao tác trong SPEC phải được triển khai trong prototype hoặc được ghi nhận rõ nếu phụ thuộc backend chưa có.

## 7.4. Vue template và giao diện

`index.vue` phải tuân thủ thiết kế đã chốt.

Không được:

- Tự đổi thứ tự vùng giao diện.
- Bỏ KPI, bảng, tab hoặc bộ lọc đã được đặc tả.
- Gộp các thành phần khác nhau mà không có căn cứ.
- Tự thêm chức năng nghiệp vụ.
- Thay bảng bằng card chỉ vì thuận tiện.
- Ép màn hình vào một layout chung khi SPEC yêu cầu cấu trúc khác.
- Tạo giao diện sơ sài rồi coi là hoàn thành.

Nếu HTML mock khác SPEC, ưu tiên SPEC.

## 7.5. CSS

CSS phải:

- Phản ánh đúng bố cục và hierarchy của SPEC.
- Tuân thủ design system.
- Có phạm vi class rõ ràng.
- Không làm ảnh hưởng các màn hình khác.
- Không dùng style để che lỗi cấu trúc.
- Không tự ý thiết kế lại giao diện đã phê duyệt.

## 7.6. Chức năng tương tác

Tất cả hành vi được mô tả trong SPEC phải được triển khai.

Ví dụ:

- Tab đổi nội dung.
- Nested tab đổi vùng nội dung tương ứng.
- Search và filter tác động đến kết quả.
- Sort thay đổi thứ tự.
- Pagination chuyển trang.
- Form xử lý input và validation.
- Dialog, drawer và picker hoạt động đúng.
- Nút thực hiện hành động được mô tả.
- Loading, empty, error và success state hiển thị đúng điều kiện.

Không tạo nút chỉ có hình thức.

Không tạo các tab hiển thị cùng một nội dung nếu SPEC yêu cầu khác nhau.

Không hiển thị thông báo thành công khi thao tác chưa thành công.

Nếu chưa có backend, có thể sử dụng mô phỏng có giới hạn và minh bạch. Không tuyên bố đã tích hợp API khi chưa có bằng chứng.

---

# VIII. BƯỚC 5 — I18N VÀ THUẬT NGỮ TÀI CHÍNH

## 8.1. Locale

- `en`: tiếng Anh.
- `vi`: tiếng Việt có dấu và thuật ngữ tài chính phù hợp.

Không dùng bản dịch không dấu.

Không trộn ngôn ngữ tùy tiện.

Không để các chuỗi như `Search`, `Cancel`, `Loading` xuất hiện trong locale tiếng Việt nếu không có căn cứ từ glossary được duyệt.

Không tự dịch những thuật ngữ domain đã có quy ước chuẩn.

## 8.2. Translation keys

Đọc quy ước i18n hiện có và áp dụng chính xác.

Nếu dự án quy định dạng `SEC001_1`, sử dụng đúng dạng đó.

Không tự tạo một quy ước mới.

Không để chuỗi hiển thị trực tiếp trong template nếu hệ thống yêu cầu dùng translation keys.

## 8.3. Phạm vi kiểm tra

Kiểm tra:

- Page title và breadcrumb.
- Tab và nested tab.
- KPI.
- Header bảng.
- Filter và placeholder.
- Button và menu.
- Dialog, drawer và picker.
- Loading, empty và error.
- Validation và confirmation.
- Tooltip.
- Navigation labels.

Không kết luận i18n hoàn chỉnh chỉ từ một vài chuỗi mặc định.

---

# IX. BƯỚC 6 — QUY ƯỚC FILE VÀ CẤU TRÚC THƯ MỤC

## 9.1. Cấu trúc thư mục

Xác minh cấu trúc thực tế. Khi phù hợp với kiến trúc hiện hành, sử dụng:

`prototype/src/views/{context}/{number}/{variant}/`

Ví dụ:

`prototype/src/views/gov/001/a/`

## 9.2. Tên file chuẩn

File Vue chính:

`index.vue`

File ViewModel:

`{screenId-lowercase}.vm.ts`

File CSS:

`{screenId-lowercase}.style.css`

Ví dụ:

- `index.vue`
- `gov001.vm.ts`
- `gov001.style.css`

Không thêm hậu tố `.a`, `.b`, `.c`, `.d` vào file ViewModel hoặc CSS nếu quy ước hiện hành yêu cầu pattern `{screenId-lowercase}.vm.ts` và `{screenId-lowercase}.style.css`.

Phải phân biệt variant trong cấu trúc thư mục với hậu tố của tên file.

Trước khi đổi tên bất kỳ file nào:

1. Xác minh quy ước hiện hành.
2. Kiểm tra filesystem.
3. Kiểm tra các tham chiếu.
4. Kiểm tra xung đột.
5. Đổi tên file thực tế nếu cần.
6. Xác minh lại sau thao tác.

Không chỉ sửa tài liệu hoặc prompt rồi báo đã đổi tên file.

---

# X. BƯỚC 7 — THỨ TỰ MIGRATION

Thực hiện tuần tự trong một luồng, không cho nhiều agent đồng thời sửa cùng shared components hoặc cùng màn hình.

## 10.1. Giai đoạn A — Khảo sát và lập bản đồ

- Xác định nguồn domain và SPEC.
- Lập danh mục màn hình.
- Review code hiện tại.
- Nghiên cứu Navigation.
- Lập bản đồ domain → màn hình → Navigation → route.
- Xác định các blocker.

## 10.2. Giai đoạn B — Ổn định nền tảng

- Kiểm tra `ScreenTemplate.vue`.
- Kiểm tra shared layouts và components.
- Xử lý import và route.
- Sửa các lỗi nền tảng đã xác minh.
- Chạy build baseline và kiểm tra lại.

## 10.3. Giai đoạn C — Xác minh các màn hình đã triển khai

Ưu tiên:

- PFL001
- PFL002
- ACC001
- SEC002
- ORD002
- ACC101
- ACC102
- ACC003
- ACC005
- SYS101
- SYS102
- SYS103
- SYS104
- SYS105
- SYS106
- SYS107

Danh sách này lấy từ checkpoint cũ, không phải bằng chứng các màn hình đã đạt yêu cầu.

Đối chiếu từng màn hình với SPEC và domain. Sửa các lỗi đã xác minh trước khi mở rộng migration.

Không chỉ sửa TypeScript của ACC005 rồi kết luận màn hình hoàn chỉnh.

## 10.4. Giai đoạn D — Các màn hình còn lại

Đối chiếu MATRIX và danh mục thực tế, bao gồm những nhóm đã được ghi nhận trong checkpoint cũ:

- HOM001.
- SEC001, SEC003.
- ORD001 và các variant thực tế.
- SET001 và các variant.
- ANL001, ANL002.
- APA001, APA002, APA003, APA101, APA102.
- CAS001, CAS002, CAS003, CAS101, CAS102.
- CFN001, CFN002, CFN003, CFN004, CFN101, CFN102.
- DAT001–DAT006, DAT101–DAT103.
- FRM001, FRM002, FRM101, FRM102.
- GOV001.
- TAX001, TAX002.
- TSX001, TSX002, TSX003, TSX101, TSX102 và các variant thực tế.
- UID001, UID002.

Đây không phải danh sách đầy đủ đã được xác nhận. Phải kiểm tra MATRIX hoặc nguồn danh mục chuẩn để phát hiện những màn hình khác.

Không bỏ sót màn hình chỉ vì nó không có trong checkpoint cũ.

## 10.5. Quy tắc chuyển màn hình

Với mỗi màn hình:

1. Đọc SPEC và domain.
2. Review implementation hiện tại.
3. Triển khai phần còn thiếu.
4. Kiểm tra i18n.
5. Kiểm tra chức năng.
6. Kiểm tra route và Navigation.
7. Chạy các kiểm tra kỹ thuật phù hợp.
8. Cập nhật checkpoint.
9. Chuyển sang màn hình tiếp theo.

Nếu một màn hình bị block vì thiếu SPEC, ghi nhận bằng chứng và chuyển sang màn hình khác có đủ nguồn chuẩn. Không tự thiết kế để lấp khoảng trống.

---

# XI. BƯỚC 8 — VERIFY DOMAIN, UI, CHỨC NĂNG VÀ TÍCH HỢP

Build thành công chỉ là một điều kiện trong nhiều điều kiện nghiệm thu.

## 11.1. Domain verification

Kiểm tra:

- Thuật ngữ đúng.
- Dữ liệu có ý nghĩa nghiệp vụ đúng.
- Quan hệ dữ liệu phù hợp.
- Trạng thái hợp lệ.
- Công thức có nguồn xác nhận.
- Hành vi phù hợp với quy tắc.
- Không có quy tắc hoặc dữ liệu tự bịa.

## 11.2. Visual verification

So sánh giao diện render thực tế với SPEC:

- Cấu trúc tổng thể.
- Thứ tự các vùng.
- Kích thước và vị trí.
- Khoảng cách và căn chỉnh.
- Typography và hierarchy.
- KPI, bảng, form và controls.
- Tabs, dialogs và drawers.
- Loading, empty, error và validation.
- Giao diện ở các locale.

Nếu có công cụ trình duyệt hoặc chụp ảnh, dùng chúng để kiểm tra giao diện thực tế.

Không chỉ đọc code rồi kết luận giao diện đúng.

Nếu không thể kiểm tra trực quan, ghi rõ `NOT_VERIFIED_VISUAL`.

## 11.3. Functional verification

Thực hiện các thao tác được đặc tả:

- Chuyển tab và nested tab.
- Search, filter, sort, pagination.
- Mở và đóng dialog, drawer, picker.
- Nhập dữ liệu và kiểm tra validation.
- Kiểm tra nút hành động.
- Kiểm tra các trạng thái dữ liệu.
- Chuyển locale.
- Điều hướng qua menu và route.

Ghi nhận kết quả thực tế, không ghi kết quả dự kiến.

## 11.4. Technical verification

Kiểm tra:

- Import/export.
- TypeScript.
- Vue template.
- CSS và assets.
- Route registration.
- Runtime errors nếu môi trường hỗ trợ.
- Build trước và sau sửa.
- Regression đối với các màn hình dùng chung component vừa thay đổi.

Chạy đúng script thực tế của dự án.

Không coi một lệnh lọc log không trả kết quả là bằng chứng duy nhất rằng build thành công.

---

# XII. CHECKPOINT VÀ BẰNG CHỨNG

Sau mỗi màn hình, cập nhật checkpoint hiện có trong phạm vi `.claude/screens/`.

Không tạo nhiều checkpoint trùng chức năng.

Mỗi màn hình phải có:

- Screen ID và variant.
- Đường dẫn SPEC.
- Nguồn domain đã đối chiếu.
- Các file đã tạo, sửa, đổi tên hoặc xóa.
- Những sai lệch đã xử lý.
- Kết quả kiểm tra domain.
- Kết quả kiểm tra giao diện.
- Kết quả chức năng.
- Kết quả i18n.
- Route và Navigation.
- Kết quả build.
- Những mục chưa xác minh.
- Blocker và nguyên nhân.
- Màn hình tiếp theo.

Không ghi kết quả dự kiến như kết quả đã xảy ra.

Không dùng số lượng file hoặc số lượng màn hình để thay thế bằng chứng chất lượng.

---

# XIII. ĐIỀU KIỆN NGHIỆM THU

Một màn hình chỉ được đánh dấu `VERIFIED` khi đã đáp ứng những điều kiện áp dụng:

1. Đã đọc SPEC.
2. Đã đối chiếu domain.
3. Giao diện tuân thủ SPEC.
4. Các thành phần đã đặc tả được triển khai.
5. Các tương tác hoạt động.
6. Các trạng thái hiển thị được xử lý.
7. i18n đã được kiểm tra.
8. TypeScript và Vue được kiểm tra.
9. Route và Navigation phù hợp.
10. Build đã chạy và kết quả được xác nhận.
11. Giao diện thực tế đã được kiểm tra nếu môi trường hỗ trợ.
12. Chức năng đã được kiểm tra trong phạm vi có thể thực hiện.
13. Không che giấu blocker chưa giải quyết.

Nếu chưa đủ điều kiện, sử dụng `IMPLEMENTED`, `IN_PROGRESS` hoặc `BLOCKED` tùy tình trạng thực tế.

Không đánh dấu `PASS`, `DONE` hoặc `VERIFIED` khi chưa có bằng chứng.

## 13.1. Điều kiện nghiệm thu Navigation

Navigation chỉ được xác nhận hoàn thành khi:

- Đã nghiên cứu domain, danh mục màn hình và SPEC.
- Đã lập bản đồ màn hình → nhóm navigation → route.
- Đã triển khai cấu trúc điều hướng phù hợp.
- Các route liên kết hoạt động.
- Active state và breadcrumb đúng.
- i18n chính xác.
- Không bỏ sót màn hình cần được điều hướng.
- Không ép mọi màn hình thành menu item trực tiếp.
- Không làm sai lệch cấu trúc domain.
- Đã ghi nhận những phần chưa thể xác minh.

---

# XIV. CÁC HÀNH VI BỊ CẤM

- Bỏ qua SPEC để triển khai theo HTML mock.
- Tự thiết kế lại giao diện đã chốt.
- Tự bịa domain, công thức, API, DTO hoặc business rules.
- Chỉ sửa label và icon của Navigation mẫu.
- Tạo menu theo cây thư mục Vue.
- Chỉ sửa TypeScript hoặc build mà bỏ qua giao diện và chức năng.
- Tạo file stub rồi đánh dấu hoàn thành.
- Tạo nút không có handler.
- Tạo tab không đổi nội dung.
- Dùng mock data như dữ liệu thật.
- Dùng tiếng Việt không dấu.
- Đổi quy ước file mà không xác minh quy ước chuẩn.
- Sửa file ngoài phạm vi.
- Chạy nhiều luồng sửa code song song gây xung đột.
- Báo cáo đã kiểm tra khi chưa kiểm tra.
- Dùng checkpoint cũ thay cho bằng chứng thực tế.
- Tuyên bố build PASS khi chưa có kết quả xác nhận.
- Tuyên bố visual verification khi không kiểm tra giao diện render thực tế.
- Đánh dấu hoàn thành toàn bộ dự án khi vẫn còn màn hình chưa được review.

---

# XV. BÁO CÁO KẾT QUẢ CUỐI CÙNG

Báo cáo bằng tiếng Việt.

## 15.1. Nguồn chuẩn

- Các thư mục đã khảo sát.
- Vị trí SPEC.
- Domain artifacts đã sử dụng.
- Design system.
- Những nguồn thiếu hoặc mâu thuẫn.

## 15.2. Navigation

- Cấu trúc Navigation ban đầu.
- Các vấn đề đã phát hiện.
- Cây Navigation mới.
- Căn cứ phân nhóm.
- Bảng ánh xạ Screen ID → nhóm menu → route.
- Những màn hình còn thiếu route hoặc cần xác minh.
- Kết quả kiểm tra điều hướng.

## 15.3. Nền tảng dùng chung

- Trạng thái thực tế của `ScreenTemplate.vue`.
- Shared components đã kiểm tra.
- Các lỗi đã sửa.
- Kết quả build baseline và sau sửa.

## 15.4. Kết quả theo màn hình

| Screen ID | SPEC | Domain | UI | Chức năng | I18N | Navigation | Build | Trạng thái |
|---|---|---|---|---|---|---|---|---|

Chỉ sử dụng các trạng thái có bằng chứng. Mục chưa kiểm tra phải ghi `NOT VERIFIED`.

## 15.5. Các vấn đề còn lại

Ghi rõ:

- Screen ID.
- Loại lỗi.
- Bằng chứng.
- Ảnh hưởng.
- Nguyên nhân đã xác minh.
- Hướng xử lý.
- Blocker ngoài phạm vi nếu có.

## 15.6. Phạm vi thay đổi

Liệt kê các file đã tạo, sửa, đổi tên hoặc xóa.

Xác nhận phạm vi thay đổi không vượt quá `.claude/screens/`.

## 15.7. Công việc tiếp theo

Nêu màn hình hoặc vấn đề tiếp theo theo mức độ ưu tiên và lý do.

Không báo cáo tỷ lệ hoàn thành nếu chưa có danh sách tổng thể được xác minh.

---

# XVI. LỆNH BẮT ĐẦU THỰC THI

**BẮT ĐẦU NGAY TỪ BƯỚC 0 — KHẢO SÁT NGUỒN CHUẨN VÀ HIỆN TRẠNG THỰC TẾ.**

Không bắt đầu bằng cách tạo `ScreenTemplate.vue` theo giả định từ prompt cũ.

Trình tự bắt buộc:

1. Xác định vị trí thật của MATRIX, SPEC, domain artifacts, HTML mock và design system.
2. Lập bản đồ toàn bộ màn hình hiện tại.
3. Review implementation hiện có.
4. Nghiên cứu Navigation mẫu và tái thiết kế dựa trên domain, SPEC và danh mục màn hình.
5. Xác định các lỗi nền tảng thực sự cần sửa.
6. Ổn định shared components và routing.
7. Review và hoàn thiện từng màn hình theo SPEC.
8. Kiểm tra i18n, giao diện, chức năng và tích hợp.
9. Cập nhật checkpoint bằng bằng chứng.
10. Báo cáo các phần hoàn thành và chưa hoàn thành một cách trung thực.

Không chỉ trả về kế hoạch. Hãy trực tiếp thực hiện công việc trong phạm vi được phép.

Nếu không thể hoàn thành toàn bộ trong một lượt, hãy hoàn thành các bước có thể xác minh, cập nhật checkpoint và tiếp tục tuần tự ở lượt sau.

**Kết quả cuối cùng phải là một ứng dụng Finora có domain đúng, giao diện đúng SPEC đã chốt, Navigation phù hợp với hệ thống chức năng thực tế và các tương tác hoạt động đúng. Build PASS là điều kiện cần, không phải điều kiện đủ.**
