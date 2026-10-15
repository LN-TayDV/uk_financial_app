# MASTER EXECUTION PROMPT — FINORA VUE.JS SYSTEM RECONSTRUCTION, DOMAIN-FIRST MIGRATION, CSS/Tailwind INTEGRATION, WORKFLOW NAVIGATION & INTERACTION REPAIR

**Dự án nguồn:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Ứng dụng đích:** `C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\prototype`

**Phạm vi duy nhất được phép tạo, sửa, đổi tên hoặc xóa file:**

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

**Ngôn ngữ làm việc và báo cáo:** Tiếng Việt.

**Phương pháp thực thi:**

`RESEARCH → SOURCE MAPPING → DOMAIN/SPEC REVIEW → CSS RESEARCH → ARCHITECTURE REVIEW → SCREEN RELATIONSHIP MODELING → NAVIGATION REDESIGN → TAB/INTERACTION REPAIR → SHARED FOUNDATION → SEQUENTIAL MIGRATION → INTEGRATION TESTING → VERIFICATION → CHECKPOINT`

---

# I. MỤC TIÊU TỔNG THỂ

Tiếp tục nghiên cứu, sửa chữa và hoàn thiện toàn bộ hệ thống giao diện Finora đang được chuyển từ HTML mock sang Vue.js.

Đây không phải nhiệm vụ chuyển đổi HTML cơ học, thêm CSS cho đẹp, tạo component hàng loạt hoặc làm cho build thành công bằng mọi giá.

Mục tiêu là xây dựng một ứng dụng tích hợp có kiến trúc rõ ràng, nghiệp vụ chính xác, giao diện nhất quán, điều hướng hợp lý và tương tác hoạt động thực tế.

Phải xử lý đồng thời các nhóm công việc sau:

1. **Domain và SPEC:** Đọc, đối chiếu và tuân thủ nguồn nghiệp vụ đã được xác nhận.
2. **CSS mẫu và Tailwind:** Điều tra yêu cầu CSS mẫu ban đầu, tìm/tải/nghiên cứu các tài nguyên phù hợp, xác minh và triển khai Tailwind theo yêu cầu thực tế.
3. **Layout:** Khắc phục sai lệch bố cục, typography, spacing, màu sắc, responsive và xung đột CSS.
4. **Shared components:** Chuẩn hóa component dùng chung, không tạo nhiều cơ chế trùng chức năng.
5. **Navigation:** Thiết kế lại theo phân hệ, nhiệm vụ và workflow của người dùng, không chỉ theo tên thư mục hoặc Screen ID.
6. **Screen relationships:** Xây dựng cây phân cấp màn hình và đồ thị liên kết nghiệp vụ.
7. **Modal, Drawer và nested views:** Mở đúng màn hình con trong đúng ngữ cảnh và trả kết quả về màn hình cha.
8. **Tab interaction:** Điều tra và sửa toàn bộ lỗi tab không chuyển nội dung, bao gồm nested tabs và tabs trong Modal/Drawer.
9. **Vue.js migration:** Hoàn thiện các màn hình còn dùng mẫu cũ, bảo đảm cấu trúc file đúng quy ước thực tế.
10. **I18N:** Đảm bảo tiếng Anh và tiếng Việt có dấu, nhất quán trên toàn bộ giao diện.
11. **Runtime và routing:** Điều tra lỗi runtime, route sai, Promise rejection và các lỗi tích hợp có bằng chứng.
12. **Verification:** Kiểm thử thực tế, ghi rõ phần đã xác minh và phần còn bị chặn.
13. **Checkpoint:** Quản lý tiến độ theo từng màn hình, không dùng số lượng file hoặc build PASS thay cho chất lượng.

## 1.1. Nguyên tắc bất biến

- `DOMAIN-FIRST`: Hiểu nghiệp vụ trước khi triển khai.
- `SPEC-LOCKED`: SPEC đã được phê duyệt là chuẩn giao diện và hành vi.
- `CSS-EVIDENCE-BASED`: Chỉ kết luận đã tích hợp CSS mẫu/Tailwind khi có bằng chứng.
- `WORKFLOW-DRIVEN`: Navigation phản ánh cách người dùng hoàn thành nhiệm vụ.
- `RELATIONSHIP-DRIVEN`: Màn hình được liên kết theo đối tượng và quy trình nghiệp vụ.
- `INTERACTION-COMPLETE`: Click phải tạo ra hành vi thực, không chỉ thay đổi màu hoặc trạng thái active.
- `SHARED-FOUNDATION-FIRST`: Sửa đúng nguyên nhân dùng chung trước khi thêm workaround riêng.
- `SEQUENTIAL-EXECUTION`: Một luồng sửa code tuần tự, không để nhiều agent sửa đồng thời.
- `EVIDENCE-BASED`: Không báo cáo điều chưa kiểm tra.
- `STRICT-SCOPE-CONTROL`: Không chỉnh sửa file ngoài phạm vi được phép.

Không đánh đổi tính chính xác của domain, SPEC, tương tác hoặc kiến trúc để tăng tốc độ migration.

---

# II. QUY TẮC PHẠM VI VÀ QUẢN LÝ THAY ĐỔI

## 2.1. Phạm vi được phép

Chỉ được tạo, sửa, đổi tên hoặc xóa file trong:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

Được phép đọc file ngoài phạm vi để nghiên cứu domain, SPEC, cấu hình build, router, dependency, design system và cách ứng dụng khởi chạy.

Không được sửa:

- Domain artifacts nguồn ngoài phạm vi.
- SPEC nguồn ngoài phạm vi.
- `package.json`, lockfile hoặc cấu hình build nằm ngoài phạm vi.
- Router hoặc mã nguồn ứng dụng ngoài phạm vi.
- Cấu hình TypeScript/PostCSS/Vite ngoài phạm vi.
- File của browser extension hoặc dependency bên ngoài.
- Thư mục khác chỉ để làm build thành công.

Nếu một công việc phụ thuộc file ngoài phạm vi:

1. Xác định chính xác file cần thay đổi.
2. Chứng minh vì sao file đó cần thay đổi.
3. Kiểm tra giải pháp hợp lệ bên trong phạm vi.
4. Nếu không có giải pháp đúng, ghi `BLOCKED_OUT_OF_SCOPE`.
5. Nêu thay đổi tối thiểu cần người có quyền thực hiện.
6. Tiếp tục các công việc độc lập không bị chặn.

Không tạo bản sao cấu hình, package manifest hoặc router giả bên trong `.claude/screens/` để né giới hạn.

## 2.2. Quản lý thay đổi an toàn

Trước khi sửa:

- Xác minh file thực tế.
- Đọc nội dung liên quan.
- Xác định tham chiếu/import.
- Ghi nhận trạng thái hiện tại.
- Xác định phạm vi ảnh hưởng.

Sau khi sửa:

- Kiểm tra diff.
- Kiểm tra import và tham chiếu.
- Chạy kiểm tra phù hợp.
- Cập nhật checkpoint.
- Không ghi đè thay đổi người dùng chưa được hiểu rõ.
- Không xóa file hoặc cấu hình chỉ vì cho rằng không cần thiết.

Không sử dụng các báo cáo cũ làm bằng chứng duy nhất về hiện trạng.

---

# III. BƯỚC 0 — KHẢO SÁT TOÀN BỘ NGUỒN CHUẨN VÀ HIỆN TRẠNG

**Đây là bước bắt buộc trước mọi thay đổi code.**

Không giả định số lượng màn hình, đường dẫn, trạng thái migration, component hoặc cấu hình từ prompt cũ là chính xác. Phải kiểm tra filesystem hiện tại.

## 3.1. Khảo sát filesystem

Tìm và xác minh:

- MATRIX hoặc danh mục màn hình chuẩn.
- Domain artifacts.
- SPEC của từng màn hình và variant.
- HTML mock.
- DTO, ALGO, use case và tài liệu nghiệp vụ.
- Design system và `SCREEN_DESIGN_LANGUAGE.md` nếu tồn tại.
- Tài liệu CSS mẫu, URL mẫu và yêu cầu framework trước đây.
- Prototype Vue.js hiện tại.
- Router, layouts và shared components.
- CSS entry, design tokens, global styles và component styles.
- Cấu hình Tailwind, PostCSS, Vite và dependency hiện có.
- I18N dictionaries và quy ước key.
- Navigation mẫu.
- Checkpoint, migration plan và báo cáo trước đây.
- Các file hoặc module liên quan đến tab, Modal, Drawer và routing.
- Những lỗi runtime đã được báo cáo.

Không chỉ liệt kê file. Phải đọc các file cần thiết để hiểu cấu trúc và nội dung thực tế.

## 3.2. Thứ tự ưu tiên nguồn chuẩn

Áp dụng theo trách nhiệm của từng nguồn:

1. Domain artifacts được phê duyệt: định nghĩa khái niệm và quy tắc nghiệp vụ.
2. SPEC được phê duyệt: định nghĩa giao diện và hành vi màn hình.
3. DTO, ALGO, use case đã xác nhận: định nghĩa dữ liệu và xử lý.
4. Design system/SDL: định nghĩa quy tắc trình bày.
5. CSS mẫu đã được lựa chọn: tham khảo hệ thống style, component và responsive.
6. HTML mock và Vue implementation: đối chiếu cấu trúc và hành vi.
7. Checkpoint và báo cáo cũ: thông tin tham khảo, phải xác minh lại.

Không áp dụng một thứ tự máy móc cho mọi mâu thuẫn. Ví dụ, CSS mẫu không được phép ghi đè quy tắc nghiệp vụ trong SPEC; HTML mock không được phép ghi đè SPEC đã phê duyệt.

Nếu nguồn mâu thuẫn, ghi `SOURCE_CONFLICT`, trích dẫn file/vị trí và xác định phần nào chưa thể kết luận.

## 3.3. Lập inventory thực tế

Lập danh sách đầy đủ Screen ID và variant từ nguồn chuẩn đã xác minh.

Đối với từng màn hình, ghi:

- Screen ID và variant.
- SPEC và domain references.
- HTML mock.
- Vue component.
- ViewModel TypeScript.
- CSS.
- Route.
- Navigation hiện tại.
- Shared components được sử dụng.
- Tabs và nested tabs.
- Modal, Drawer, Dialog, Picker.
- Quan hệ cha–con và liên kết ngang.
- Trạng thái i18n.
- Lỗi hiện có.
- Trạng thái migration và verification.

Các thông tin lịch sử như 77 màn hình, 59 vị trí có tab, 17 feature clusters hoặc 71 màn hình chưa chuyển đổi chỉ là dữ kiện cần kiểm tra lại. Không được mặc định chúng vẫn chính xác.

---

# IV. BƯỚC 1 — DOMAIN, SPEC VÀ MAPPING MÀN HÌNH

## 4.1. Nghiên cứu domain

Đọc các domain artifacts liên quan:

- Bounded context.
- Entity, Value Object, Aggregate.
- Quan hệ giữa các đối tượng.
- Business rules và trạng thái.
- DTO, ALGO và use case.
- Công thức tài chính đã xác nhận.
- Thuật ngữ chuyên ngành.
- Nguồn dữ liệu và giới hạn dữ liệu.
- Các khoảng trống chưa được xác định.

Không suy ra business rules từ tên component, giao diện hoặc dữ liệu mock.

Không tự tạo API, DTO, công thức tài chính, quan hệ dữ liệu hoặc hành vi nghiệp vụ chưa được nguồn xác nhận.

Sử dụng trạng thái phù hợp:

- `VERIFIED`
- `DERIVED`
- `FINANCIAL_REFERENCE`
- `MOCK`
- `UNVERIFIED`
- `DOMAIN_GAP`
- `SOURCE_CONFLICT`

Phải phân biệt sự thật đã được xác nhận với suy luận thiết kế.

## 4.2. Review SPEC từng màn hình

Đọc nội dung thực tế của SPEC, không chỉ xác nhận file tồn tại.

Xác định:

- Mục tiêu nghiệp vụ.
- Người dùng và tác vụ nếu được xác định.
- Domain references.
- Layout và wireframe.
- KPI, bảng, cột, filter, form.
- Tabs và nested tabs.
- Modal, Drawer, Dialog, Picker.
- Hành vi và trạng thái.
- DTO, ALGO và dữ liệu vào/ra.
- i18n và thuật ngữ.
- Quan hệ màn hình.
- Điều kiện điều hướng và hành vi quay lại.

Không tự lấp khoảng trống của SPEC bằng suy đoán. Ghi `SOURCE_GAP` hoặc `BLOCKED_SOURCE_GAP` theo trạng thái thực tế.

## 4.3. Review implementation

Đối chiếu SPEC với:

- Vue template.
- ViewModel TypeScript.
- CSS.
- Shared components.
- Router.
- Navigation.
- I18N.
- Các event handlers.
- Data mapping.
- Runtime behavior.

Phân loại lỗi:

- `DOMAIN_MISMATCH`
- `SPEC_MISMATCH`
- `VISUAL_MISMATCH`
- `FUNCTIONAL_GAP`
- `TAB_INTERACTION_ERROR`
- `I18N_ERROR`
- `TYPE_ERROR`
- `IMPORT_ERROR`
- `ROUTE_ERROR`
- `NAVIGATION_ERROR`
- `SCREEN_RELATIONSHIP_ERROR`
- `MODAL_INTEGRATION_ERROR`
- `SHARED_COMPONENT_ERROR`
- `CSS_ERROR`
- `TAILWIND_INTEGRATION_ERROR`
- `BUILD_ERROR`
- `RUNTIME_ERROR`
- `SOURCE_GAP`
- `SOURCE_CONFLICT`
- `OUT_OF_SCOPE_BLOCKER`

Mỗi lỗi phải chỉ rõ file, vị trí, hành vi sai, căn cứ và ảnh hưởng.

Không dùng nhận xét chung chung như “cần cải thiện UI”.

---

# V. BƯỚC 2 — ĐIỀU TRA VÀ TRIỂN KHAI CSS MẪU / TAILWIND CSS

Đây là nhiệm vụ bắt buộc, không được bỏ qua.

Người dùng đã yêu cầu nghiên cứu/tải CSS mẫu nhưng trạng thái trước đó cho thấy Tailwind chưa được cài đặt. Phải điều tra yêu cầu gốc và triển khai phần còn thiếu, thay vì chỉ tiếp tục viết CSS riêng cho từng màn hình.

## 5.1. Tìm lại yêu cầu CSS mẫu ban đầu

Tìm trong các prompt, tài liệu, checkpoint và file có liên quan trong phạm vi:

- Nguồn CSS mẫu đã được yêu cầu.
- URL hoặc repository nếu đã có.
- Tên template/framework.
- Những tài nguyên đã tải.
- Những file mẫu đã được áp dụng.
- Những phần còn thiếu.

Nếu tìm thấy nguồn gốc, sử dụng nguồn đó làm căn cứ.

Nếu không tìm thấy, báo rõ nguồn ban đầu chưa xác định được. Có thể nghiên cứu các nguồn CSS mẫu thay thế phù hợp, nhưng không tuyên bố đó là nguồn đã được phê duyệt.

## 5.2. Nghiên cứu và tải CSS mẫu

Nếu môi trường cho phép truy cập Internet:

1. Truy xuất tài liệu chính thức hoặc repository gốc của nguồn CSS/framework được lựa chọn.
2. Xác minh framework, phiên bản, giấy phép và yêu cầu kỹ thuật.
3. Tải các tài nguyên thực sự cần thiết vào vị trí hợp lệ bên trong `.claude/screens/`.
4. Không tải toàn bộ repository nếu chỉ cần một số file hoặc mẫu.
5. Không đưa mã không rõ nguồn gốc vào ứng dụng.
6. Không tự động thêm thư viện hoặc script bên ngoài không được xác minh.
7. Đọc nội dung tài nguyên đã tải và xác định cách sử dụng thực tế.
8. Ghi rõ nguồn, file, phiên bản và phần đã áp dụng.

Không được chỉ đưa URL vào báo cáo rồi tuyên bố đã download. Không được tạo file rỗng hoặc placeholder thay cho CSS mẫu.

Nếu không có Internet hoặc không thể tải file, ghi rõ giới hạn và tiếp tục phần có thể thực hiện.

## 5.3. Xác minh Tailwind hiện tại

Kiểm tra thực tế:

- Dependency và phiên bản Tailwind.
- Lockfile.
- Vite/PostCSS.
- CSS entry.
- Cơ chế quét file Vue/TypeScript.
- Cấu hình theme và design tokens.
- Utility classes đang được sử dụng.
- CSS đầu ra sau build nếu có thể kiểm tra.

Không kết luận Tailwind đã được tích hợp chỉ vì có file cấu hình hoặc package.

## 5.4. Triển khai Tailwind theo yêu cầu

Nếu yêu cầu gốc xác nhận phải sử dụng Tailwind, phải thực hiện tích hợp thực sự:

- Chọn phiên bản phù hợp với cấu trúc dự án hiện tại.
- Thiết lập dependency và cấu hình cần thiết trong phạm vi được phép.
- Đảm bảo CSS entry được xử lý qua pipeline build.
- Đảm bảo source files được quét đúng.
- Áp dụng utility classes vào các component được chọn.
- Kiểm tra responsive utilities và trạng thái tương tác.
- Xác minh CSS được sinh ra và áp dụng khi render.

Không chỉ cài package rồi bỏ nguyên ứng dụng sử dụng CSS riêng như trước.

Nếu việc tích hợp cần sửa `package.json`, lockfile hoặc cấu hình nằm ngoài `.claude/screens/`, ghi `BLOCKED_OUT_OF_SCOPE` và cung cấp danh sách thay đổi tối thiểu cần thực hiện. Không tự ý sửa file ngoài phạm vi.

Nếu nguồn CSS mẫu không sử dụng Tailwind hoặc yêu cầu gốc không bắt buộc Tailwind, không tự ý chuyển đổi toàn bộ ứng dụng chỉ vì Tailwind phổ biến. Hãy ghi rõ căn cứ và phương án phù hợp.

## 5.5. Hợp nhất CSS và design tokens

Các biến như `--primary`, `--bg`, `--card-bg`, `--text` trong `global.scss` là design tokens; chúng không thay thế Tailwind và cũng không chứng minh CSS mẫu đã được áp dụng.

Khi kết hợp Tailwind và CSS hiện có:

- Duy trì một nguồn giá trị màu sắc và token nhất quán.
- Tái sử dụng design tokens khi phù hợp.
- Dùng utility classes cho layout, spacing, responsive và các style lặp lại nếu đó là kiến trúc được chọn.
- Giữ component CSS cho những quy tắc thực sự đặc thù.
- Không để global styles, utility classes và scoped CSS ghi đè lẫn nhau tùy tiện.
- Không xóa các quy tắc cũ trước khi xác minh mọi nơi đang sử dụng.
- Không viết lại toàn bộ CSS chỉ để áp dụng framework.

## 5.6. Chuẩn hóa layout toàn hệ thống

Rà soát các thành phần:

- Application shell.
- Sidebar và Navigation.
- Header.
- Page header.
- Content area.
- KPI cards.
- Tables.
- Tabs.
- Forms và filters.
- Buttons.
- Dropdown và tooltip.
- Modal và Drawer.
- Loading, empty và error states.

Chuẩn hóa:

- Typography và hierarchy.
- Spacing.
- Kích thước và căn chỉnh.
- Màu sắc.
- Border, radius và shadow.
- Focus, hover, active và disabled states.
- Responsive behavior.
- Overflow và vùng cuộn.
- Accessibility cơ bản.

Không ép mọi màn hình có bố cục giống nhau. Chuẩn hóa ngôn ngữ trình bày nhưng vẫn tuân thủ layout nghiệp vụ trong SPEC.

---

# VI. BƯỚC 3 — THIẾT KẾ CÂY MÀN HÌNH VÀ ĐỒ THỊ NGHIỆP VỤ

**Không coi các màn hình là những trang độc lập. Không đưa tất cả Screen ID lên menu.**

## 6.1. Hai mô hình bắt buộc

Xây dựng:

**A. Screen Hierarchy**

Cây phân cấp phân hệ, điểm vào, màn hình cha và các màn hình con.

**B. Business Navigation Graph**

Đồ thị liên kết ngang giữa các màn hình dựa trên đối tượng, tác vụ, dữ liệu và workflow.

Một màn hình có thể có nhiều điểm truy cập hợp lệ. Không tạo nhiều bản sao màn hình chỉ để phục vụ các điểm truy cập đó.

## 6.2. Phân loại màn hình

Phân loại dựa trên SPEC, domain và implementation:

- Main entry.
- Dashboard.
- List/Search.
- Detail.
- Create/Edit.
- Analysis.
- Workflow step.
- Child task.
- Modal content.
- Drawer content.
- Tab content.
- Dialog/Picker.
- Configuration/support.

Không xác định loại màn hình chỉ từ Screen ID, tên file, hậu tố `.a`, `.b`, `.c`, `.d` hoặc thư mục.

## 6.3. Lập quan hệ màn hình

Với từng màn hình, ghi:

- Screen ID/variant.
- Bounded context.
- Vai trò nghiệp vụ.
- Màn hình cha.
- Màn hình con.
- Liên kết ngang.
- Hành động kích hoạt.
- Cơ chế mở: route, Modal, Drawer, Tab hoặc Dialog.
- Dữ liệu đầu vào.
- Kết quả đầu ra.
- Hành vi quay lại.
- Căn cứ từ SPEC/domain/code.
- Trạng thái xác minh.

Không biến các quan hệ suy luận thành domain facts.

## 6.4. Kiểm tra hành trình người dùng

Đối với các workflow được xác nhận:

- Xác định điểm bắt đầu.
- Xác định mục tiêu của tác vụ.
- Xác định các màn hình và đối tượng cần thao tác.
- Xác định điểm chuyển tiếp.
- Xác định cách quay lại.
- Xác định ngữ cảnh cần giữ.
- Xác định những liên kết ngang giúp tránh thao tác dư thừa.

Không bịa vai trò người dùng hoặc business process chưa được nguồn xác nhận.

---

# VII. BƯỚC 4 — TÁI THIẾT KẾ NAVIGATION THEO USER WORKFLOW

Navigation mẫu là nguồn tham khảo UI, không phải kiến trúc nghiệp vụ cuối cùng.

## 7.1. Nguyên tắc tổ chức

- Menu chính đại diện cho các phân hệ hoặc điểm vào quan trọng.
- Nhóm menu theo chức năng nghiệp vụ đã xác minh.
- Chỉ hiển thị trực tiếp những màn hình có vai trò điểm vào phù hợp.
- Màn hình con được mở từ điểm truy cập hợp lý.
- Không tạo menu phẳng gồm toàn bộ Screen ID.
- Không tạo cây quá sâu chỉ để phản ánh thư mục.
- Không bỏ màn hình hoặc chức năng vì Navigation mẫu không có mục tương ứng.
- Không tạo shortcut trùng lặp gây nhầm lẫn.

## 7.2. Đánh giá Navigation hiện tại

Kiểm tra:

- Cấu trúc feature clusters.
- `FEATURE_TREE.md` nếu tồn tại.
- `AppSidebar.vue` và component liên quan.
- Router và route metadata.
- `isMainEntry`, `feature`, `parentScreen`, `titleKey` nếu có.
- Expand/collapse.
- Active state.
- Breadcrumb.
- Page title.
- Locale.
- Responsive behavior.

Không mặc định các metadata hiện có là đúng chỉ vì trước đây đã build thành công.

## 7.3. Mapping bắt buộc

Tạo bảng:

| Screen ID | Domain/context | User task | Vai trò | Điểm truy cập | Nhóm menu | Cơ chế mở | Căn cứ |
|---|---|---|---|---|---|---|---|

Mỗi màn hình phải có cách truy cập phù hợp. Điều đó không đồng nghĩa mọi màn hình phải có mục menu riêng.

## 7.4. Navigation phải hoạt động thực tế

Kiểm tra:

- Click menu mở đúng route và nội dung.
- Active state phản ánh route hiện tại.
- Expand/collapse hoạt động.
- Màn hình con có điểm truy cập phù hợp.
- Liên kết từ bảng và trang chi tiết mở đúng đích.
- Breadcrumb không gây nhầm lẫn.
- Page title cập nhật theo màn hình và locale.
- Điều hướng qua lại không làm mất dữ liệu hoặc ngữ cảnh ngoài ý muốn.

Không chỉ đổi URL mà giữ nguyên nội dung component.

---

# VIII. BƯỚC 5 — ĐIỀU TRA VÀ SỬA TẤT CẢ TAB INTERACTION BUGS

Đây là hạng mục ưu tiên cao vì đã có tình trạng click tab nhưng nội dung không thay đổi.

Không được coi tab hoạt động chỉ vì màu active thay đổi.

## 8.1. Kiểm kê toàn bộ tab

Tìm tab ở mọi vị trí:

- Tabs cấp cao của màn hình.
- Nested tabs.
- `WorkspaceTabs.vue` nếu tồn tại.
- Tabs bên trong Modal, Drawer và Dialog.
- Tabs trong các component dùng chung.
- Các màn hình phân tích.
- Các màn hình nghiệp vụ.
- Tabs được sinh từ dữ liệu.
- Tabs có trạng thái điều khiển từ component cha.

Không giới hạn vào danh sách file đã biết như CAS002, CFN001/002, ANL001. Phải tìm toàn bộ nguồn thực tế.

Tạo inventory có:

- Screen ID.
- File/component.
- Tab label/key.
- Trạng thái active.
- Event handler.
- Điều kiện render nội dung.
- Nội dung tương ứng.
- Kết quả kiểm tra.
- Lỗi đã phát hiện.

## 8.2. Truy nguyên nguyên nhân

Với mỗi tab, kiểm tra:

1. Click có phát event không?
2. Handler có được gọi không?
3. State có được cập nhật không?
4. Giá trị active có khớp với key của tab không?
5. `v-if`, `v-else-if`, `v-show` hoặc dynamic component có render đúng panel không?
6. Có trường hợp tất cả tab dùng chung một điều kiện hoặc một nội dung không?
7. Có biến active bị trùng giữa nested tabs không?
8. Component cha có reset state ngoài ý muốn không?
9. Có lỗi reactivity, event propagation hoặc overlay chặn click không?
10. Có CSS làm panel bị ẩn hoặc nằm ngoài vùng hiển thị không?
11. Có `key` hoặc mapping sai khiến component tái sử dụng nhầm nội dung không?
12. Có lỗi runtime khiến panel không render không?

Không sửa bằng cách thêm một `ref` mới mà không xác định nguyên nhân.

## 8.3. Hợp đồng tương tác của tab

Mỗi tab phải có đủ:

- Định danh ổn định.
- Trạng thái active.
- Event chuyển tab.
- Nội dung panel tương ứng.
- Quan hệ rõ ràng giữa tab và panel.
- Trạng thái disabled nếu có.
- Hỗ trợ locale.
- Hành vi nested độc lập.
- Trạng thái loading/empty/error khi SPEC yêu cầu.

Khi click tab:

1. Active tab cập nhật.
2. Nội dung đúng tab được render.
3. Nội dung tab khác không tiếp tục xuất hiện sai cách.
4. State con được giữ hoặc reset đúng theo SPEC.
5. Không điều hướng sang route khác nếu tab chỉ thuộc cùng một màn hình.
6. Không có lỗi Console.

Nếu tab được thiết kế để điều hướng route, phải tuân thủ SPEC thay vì ép tất cả tab thành local state.

## 8.4. Sửa shared component tại nguồn

Nếu lỗi nằm trong `WorkspaceTabs.vue` hoặc một component dùng chung:

- Sửa tại component gốc.
- Kiểm tra tất cả nơi sử dụng.
- Xác minh API props và events.
- Bảo đảm component không phụ thuộc tên Screen ID cố định.
- Không thêm workaround riêng cho từng màn hình nếu không cần thiết.
- Không phá vỡ các tab đã hoạt động.

Nếu mỗi màn hình có logic riêng, chỉ sửa phần cần thiết theo SPEC và tái sử dụng shared component ở mức hợp lý.

## 8.5. Kiểm thử từng tab

Với từng tab:

1. Mở đúng màn hình.
2. Ghi nhận nội dung ban đầu.
3. Click tab.
4. Xác minh active state.
5. Xác minh nội dung thực sự đổi.
6. Click tab khác.
7. Xác minh nội dung mới thay thế đúng.
8. Kiểm tra nested tabs độc lập.
9. Kiểm tra tab trong Modal/Drawer.
10. Kiểm tra quay lại và chuyển locale khi phù hợp.
11. Kiểm tra lỗi runtime.

Không dùng một test chung cho tất cả tab nếu các màn hình có hành vi khác nhau.

Nếu không thể sử dụng trình duyệt hoặc công cụ tương tác, ghi `NOT_VERIFIED_FUNCTIONAL`. Không tuyên bố tất cả tab đã hoạt động chỉ từ việc đọc code.

---

# IX. BƯỚC 6 — MODAL, DRAWER VÀ MÀN HÌNH CON

## 9.1. Kiểm kê trước khi triển khai

Tìm các cơ chế Modal/Drawer/Dialog hiện có. Kiểm tra API, state management và các màn hình đang sử dụng.

Ưu tiên tái sử dụng hoặc sửa component phù hợp. Không tạo thêm cơ chế trùng chức năng.

## 9.2. Modal dùng chung

Nếu dự án chưa có cơ chế phù hợp, xây dựng Modal dùng chung trong phạm vi cho phép.

Modal manager chịu trách nhiệm về:

- Open/close.
- Title và i18n.
- Kích thước và vùng cuộn.
- Nội dung component.
- Dữ liệu đầu vào.
- Events và kết quả đầu ra.
- Loading/error/validation.
- Keyboard và accessibility.
- Responsive.
- Cleanup state.
- Xử lý đóng, xác nhận và hủy.

Nghiệp vụ vẫn nằm trong component nội dung, không nhồi vào Modal manager.

## 9.3. Phân loại đúng hình thức trình bày

Không mặc định mọi variant `.b` là Modal.

Ví dụ `ACC001.b` chỉ là trường hợp cần điều tra:

- Đọc SPEC.
- Đọc domain references.
- Xem code và quan hệ.
- Xác minh đó là trang, Modal, Drawer, Tab hay loại khác.
- Xác định dữ liệu vào/ra và hành vi xác nhận/hủy.

Không dùng hậu tố file để quyết định hình thức trình bày.

## 9.4. Kiểm tra tích hợp

Khi mở màn hình con:

- Đúng component.
- Đúng title.
- Đúng dữ liệu.
- Đúng locale.
- Đúng hình thức trình bày.
- Đúng hành vi xác nhận/hủy.
- Trả kết quả về cha nếu được đặc tả.
- Cập nhật cha đúng cách.
- Giữ ngữ cảnh cha khi cần.
- Không có sự kiện hoặc nút inert.
- Không giữ dữ liệu cũ sai quy tắc khi mở lại.

Không mở Modal rỗng hoặc Modal có tiêu đề đúng nhưng nội dung sai.

---

# X. BƯỚC 7 — SHARED FOUNDATION VÀ SCREEN TEMPLATE

## 10.1. ScreenTemplate

Kiểm tra `ScreenTemplate.vue` hiện có và các nơi sử dụng.

Nếu cần sửa:

- Hỗ trợ slot và actions slot theo nhu cầu thực tế.
- Không hardcode title hoặc Screen ID.
- Không tạo header, breadcrumb hoặc page title trùng lặp.
- Không chứa nghiệp vụ riêng của màn hình.
- Không ép mọi màn hình vào một layout nếu SPEC khác nhau.
- Không tự ý bỏ những thành phần SPEC yêu cầu.

Màn hình có thể sở hữu page header riêng nếu đó là thiết kế đúng.

## 10.2. Shared components

Khảo sát và sửa các component dùng chung thực tế:

- Application shell.
- Sidebar.
- Header.
- Page header.
- Tabs.
- Modal.
- Drawer.
- Buttons.
- Form controls.
- Tables.
- KPI/metrics.
- Filters.
- Dropdowns.
- Loading/empty/error states.

Không giả định component nào đang thiếu. Không tạo một component mới trước khi kiểm tra component tương đương đã có.

## 10.3. Ưu tiên sửa nguyên nhân gốc

Nếu nhiều màn hình gặp cùng một lỗi:

1. Xác định lỗi có chung nguyên nhân hay không.
2. Nếu thuộc shared component, sửa tại nguồn.
3. Kiểm tra tất cả nơi sử dụng.
4. Chỉ dùng workaround riêng khi có căn cứ nghiệp vụ hoặc SPEC.
5. Ghi nhận ảnh hưởng và kết quả hồi quy.

---

# XI. BƯỚC 8 — MIGRATION TOÀN BỘ MÀN HÌNH

## 11.1. Cấu trúc file

Xác minh quy ước thực tế trước khi đổi tên.

Khi phù hợp với cấu trúc hiện hành:

`prototype/src/views/{context}/{number}/{variant}/`

Ví dụ:

`prototype/src/views/gov/001/a/`

File chính:

- `index.vue`
- `{screenId-lowercase}.vm.ts`
- `{screenId-lowercase}.style.css`

Ví dụ:

- `index.vue`
- `gov001.vm.ts`
- `gov001.style.css`

Không thêm hậu tố `.a`, `.b`, `.c`, `.d` vào file Vue chính nếu quy ước yêu cầu `index.vue`.

Không đổi tên hàng loạt mà chưa kiểm tra import, router và tham chiếu.

## 11.2. Quy trình cho từng màn hình

Với từng Screen ID:

1. Đọc SPEC và domain references.
2. Đọc HTML mock.
3. Đọc Vue/TS/CSS hiện tại.
4. Xác định vai trò và quan hệ.
5. Kiểm tra route/Navigation.
6. Kiểm tra tabs và child views.
7. Đối chiếu CSS mẫu/design system.
8. Liệt kê sai lệch.
9. Triển khai sửa chữa.
10. Kiểm tra i18n.
11. Kiểm tra state và event handlers.
12. Kiểm tra Modal/Drawer và liên kết màn hình.
13. Chạy kiểm tra kỹ thuật.
14. Kiểm tra giao diện và tương tác nếu môi trường hỗ trợ.
15. Cập nhật checkpoint.
16. Chuyển sang màn hình tiếp theo.

Không copy một màn hình khác rồi chỉ thay tiêu đề hoặc dữ liệu.

## 11.3. Tuân thủ SPEC

- Không bỏ thành phần đã đặc tả.
- Không đổi layout tùy tiện.
- Không thay bảng bằng card chỉ vì tiện.
- Không xóa tab vì chưa triển khai.
- Không tạo nút giả.
- Không tạo dữ liệu mock rồi trình bày như backend thật.
- Không bịa công thức, API, DTO hoặc business rules.

Nếu SPEC mâu thuẫn với domain, ghi source conflict và xử lý theo căn cứ có thẩm quyền.

## 11.4. TypeScript

- Khai báo kiểu rõ ràng cho biến, tham số, props, state, mock data, event và return values.
- Tái sử dụng domain model/DTO đã được xác nhận.
- Không đặt logic phức tạp trong template.
- Không dùng `@ts-ignore`.
- Không tắt strict checking.
- Chỉ dùng `any` tường minh khi không thể xác định kiểu cụ thể, giới hạn phạm vi và ghi lý do nếu ảnh hưởng đáng kể.

---

# XII. BƯỚC 9 — I18N VÀ PAGE TITLE

## 12.1. Locale

- `en`: tiếng Anh thực sự.
- `vi`: tiếng Việt có dấu, đúng ngữ pháp và thuật ngữ tài chính.

Không sử dụng tiếng Việt không dấu.

Không để các chuỗi `Search`, `Cancel`, `Loading` hoặc nội dung tiếng Anh xuất hiện trong locale tiếng Việt trừ khi glossary đã phê duyệt cho phép.

## 12.2. Translation keys

Đọc quy ước key hiện có và tuân thủ chính xác.

Nếu dự án dùng dạng `SEC001_1`, giữ đúng convention. Không tự tạo quy ước mới.

Kiểm tra tất cả nội dung:

- Page title.
- Navigation.
- Breadcrumb.
- Tabs.
- Table headers.
- Filter.
- Forms.
- Buttons.
- Modal/Drawer/Dialog.
- Loading/empty/error/success.
- Validation và confirmation.
- Tooltip và trạng thái tương tác.

## 12.3. Dynamic browser tab title

Kiểm tra `usePageTitle.ts` và cách router cập nhật `document.title` nếu chúng tồn tại.

Yêu cầu:

- Tiêu đề trình duyệt thay đổi đúng theo route.
- Tên màn hình đúng locale.
- Không chỉ hiển thị tên ứng dụng chung khi đã biết màn hình hiện tại.
- Route không có title phải có fallback hợp lệ.
- Chuyển locale cập nhật title nếu kiến trúc hiện tại hỗ trợ.
- Modal không tự ghi đè browser title trừ khi thiết kế xác định như vậy.
- Không khai báo trùng title mapping không cần thiết.

Kiểm tra mapping của toàn bộ màn hình thực tế, không mặc định mapping cũ đã đủ hoặc đúng.

---

# XIII. BƯỚC 10 — ĐIỀU TRA LỖI RUNTIME VÀ CONSOLE

Một lỗi đã được báo cáo:

`onboarding.js:48 Uncaught (in promise) undefined`

Stack trace có nhắc:

- `createOnboardingFrame`
- `content-script.js:30`
- Các nhánh `Promise.then`

Đây là đầu mối điều tra, không phải bằng chứng rằng lỗi thuộc Vue.js.

## 13.1. Xác định nguồn

- Kiểm tra URL thực tế của `onboarding.js` và `content-script.js`.
- Xác định script thuộc ứng dụng, dependency, browser extension, iframe hay dịch vụ bên ngoài.
- Tìm các tên này trong mã nguồn dự án.
- Kiểm tra DevTools Sources, call stack và Network nếu môi trường hỗ trợ.
- Tái hiện lỗi và xác định thao tác trước khi lỗi xuất hiện.

Không tạo file `onboarding.js` trong dự án chỉ để sửa theo tên stack trace.

## 13.2. Truy nguyên Promise

Nếu script thuộc phạm vi có thể sửa:

- Tìm Promise bị reject.
- Xác định nguồn của giá trị `undefined`.
- Kiểm tra `throw undefined`, `reject()` không có đối số hoặc lỗi bị mất trong quá trình truyền.
- Kiểm tra iframe, event/message, timeout, listener và khởi tạo.
- Sửa nguyên nhân gốc và bảo toàn thông tin lỗi.

Không nuốt lỗi bằng `.catch(() => {})`.

Không thêm `try/catch` chỉ để làm Console im lặng.

Nếu lỗi thuộc extension hoặc script bên ngoài:

- Ghi nguồn và bằng chứng.
- Thử đối chứng trong môi trường sạch nếu có thể.
- Không sửa mã ứng dụng để che lỗi bên ngoài.
- Ghi rõ phần nằm ngoài phạm vi.

## 13.3. Kiểm tra runtime toàn ứng dụng

Kiểm tra các lỗi liên quan đến:

- Tab không render nội dung.
- Component chưa đăng ký.
- Import sai.
- Event handler không chạy.
- State không reactive.
- Route không khớp.
- CSS che hoặc đẩy nội dung ra ngoài viewport.
- I18N key thiếu.
- Modal không đóng hoặc không trả dữ liệu.
- Promise rejection.
- Lỗi render khi đổi locale hoặc route.

Chỉ báo đã xử lý khi có bằng chứng thực tế.

---

# XIV. BƯỚC 11 — ROUTING VÀ NAVIGATION INTEGRATION

Xác minh router thực tế, metadata và các route tương ứng.

Nếu router nằm ngoài phạm vi chỉnh sửa, không tự ý thay đổi. Hãy đánh giá giải pháp hợp lệ trong phạm vi và ghi blocker khi cần.

Với từng route:

- Component đúng.
- Metadata đúng.
- Feature đúng.
- Parent screen đúng nếu được xác nhận.
- Main entry đúng.
- Title key đúng.
- Navigation item đúng.
- Deep link hoạt động nếu được hỗ trợ.
- Không có route trùng hoặc đích không tồn tại.
- Không chỉ thay URL mà không render component tương ứng.

Kiểm tra tích hợp giữa:

- Router.
- Sidebar.
- Screen hierarchy.
- Page title.
- Breadcrumb.
- Modal/Drawer.
- Các link giữa màn hình.

Không mặc định `feature`, `parentScreen`, `isMainEntry` hoặc `titleKey` hiện có đã chính xác.

---

# XV. BƯỚC 12 — KIỂM THỬ VÀ VERIFICATION

Build PASS là điều kiện cần, không phải điều kiện đủ.

## 15.1. Build và static checks

Tìm lệnh build/type-check/test thực tế. Không giả định tên script.

Ghi lại:

- Lệnh thực sự chạy.
- Exit status.
- Lỗi hoặc cảnh báo.
- Phần không thể kiểm tra.
- Kết quả trước và sau sửa nếu có thể so sánh.

Không ghi build PASS nếu chưa chạy hoặc chưa có kết quả đáng tin cậy.

## 15.2. Visual verification

Nếu môi trường hỗ trợ trình duyệt hoặc screenshot:

- Mở các route quan trọng.
- So sánh với SPEC.
- Kiểm tra layout, spacing, typography và responsive.
- Kiểm tra các component dùng chung.
- Kiểm tra Modal/Drawer.
- Kiểm tra cả hai locale.

Nếu không thể truy cập dev server hoặc công cụ trình duyệt không hoạt động, không tuyên bố đã xem giao diện thực tế.

Ghi `NOT_VERIFIED_VISUAL` và nêu chính xác blocker.

Không kết luận CSS hoặc Tailwind hoạt động chỉ dựa trên việc source code chứa class.

## 15.3. Functional verification

Thực hiện các thao tác thực tế:

- Click từng mục Navigation.
- Click từng tab và nested tab.
- Kiểm tra nội dung panel.
- Search/filter/sort/pagination.
- Mở/đóng Modal/Drawer.
- Xác nhận/hủy.
- Kiểm tra dữ liệu truyền giữa màn hình cha–con.
- Kiểm tra page title và locale.
- Kiểm tra quay lại.
- Kiểm tra lỗi runtime.

Không ghi kết quả dự kiến thành kết quả thực tế.

## 15.4. Regression verification

Sau khi sửa shared components, kiểm tra các nơi sử dụng.

Đặc biệt:

- Sau khi sửa tab component, kiểm tra tất cả màn hình sử dụng.
- Sau khi sửa Navigation, kiểm tra các route.
- Sau khi thay CSS, kiểm tra layout và tương tác.
- Sau khi sửa Modal, kiểm tra các màn hình cha–con.
- Sau khi sửa I18N, kiểm tra hai locale.

Không chỉ kiểm tra màn hình vừa sửa.

---

# XVI. BƯỚC 13 — CHECKPOINT VÀ TIẾN ĐỘ

Tái sử dụng checkpoint phù hợp trong `.claude/screens/`. Không tạo nhiều tài liệu trùng chức năng.

Sau mỗi màn hình hoặc thay đổi shared foundation, ghi:

- Screen ID/variant.
- SPEC/domain references.
- Vai trò và quan hệ màn hình.
- Route/Navigation.
- Hình thức trình bày.
- Files changed.
- Lỗi trước sửa.
- Nguyên nhân.
- Thay đổi thực tế.
- Kết quả build.
- Kết quả visual/functional verification.
- I18N.
- Regression tests.
- Blockers.
- Bước tiếp theo.

Trạng thái:

- `NOT_STARTED`
- `IN_PROGRESS`
- `IMPLEMENTED`
- `VERIFIED`
- `BLOCKED`
- `BLOCKED_SOURCE_GAP`
- `BLOCKED_OUT_OF_SCOPE`
- `NOT_VERIFIED_VISUAL`
- `NOT_VERIFIED_FUNCTIONAL`

Có thể dùng các trạng thái chi tiết này trong checkpoint, nhưng không được đánh đồng chúng với `VERIFIED`.

---

# XVII. THỨ TỰ THỰC THI BẮT BUỘC

## Phase A — Khảo sát

1. Xác minh filesystem.
2. Xác định danh sách màn hình thực tế.
3. Đọc domain/SPEC.
4. Review Vue/TS/CSS/router.
5. Xác minh CSS mẫu và Tailwind.
6. Kiểm kê tab và shared components.
7. Ghi nhận lỗi runtime.
8. Lập checkpoint ban đầu.

## Phase B — Lập mô hình tích hợp

1. Lập cây màn hình.
2. Lập đồ thị liên kết nghiệp vụ.
3. Phân loại trang/Modal/Drawer/Tab/Dialog.
4. Mapping Navigation theo workflow.
5. Xác định các shared components cần sửa.
6. Xác định các blocker.

## Phase C — CSS và nền tảng

1. Điều tra nguồn CSS mẫu.
2. Tải/nghiên cứu tài nguyên trong phạm vi được phép.
3. Xác minh và tích hợp Tailwind theo yêu cầu thực tế.
4. Chuẩn hóa design tokens và CSS.
5. Sửa shared foundation.
6. Kiểm tra ScreenTemplate và application shell.
7. Xác minh build baseline.

## Phase D — Sửa lỗi dùng chung

1. Điều tra và sửa tab component.
2. Kiểm tra các nơi sử dụng.
3. Hoàn thiện Modal/Drawer nếu cần.
4. Sửa Navigation integration trong phạm vi.
5. Sửa page title và i18n.
6. Kiểm tra runtime errors có thể xử lý hợp lệ.

## Phase E — Migration tuần tự

Ưu tiên review các màn hình đã được nhắc trong checkpoint trước đây:

- PFL001, PFL002.
- ACC001, ACC003, ACC005, ACC101, ACC102.
- SEC002.
- ORD002.
- SYS101–SYS107.

Đây chỉ là thứ tự ưu tiên, không phải danh sách đầy đủ.

Tiếp tục rà soát toàn bộ inventory thực tế, bao gồm những màn hình từng được ghi nhận:

- HOM001.
- SEC001, SEC003.
- ORD001 và variants thực tế.
- SET001 và variants thực tế.
- ANL001, ANL002.
- APA001, APA002, APA003, APA101, APA102.
- CAS001, CAS002, CAS003, CAS101, CAS102.
- CFN001–CFN004, CFN101, CFN102.
- DAT001–DAT006, DAT101–DAT103.
- FRM001, FRM002, FRM101, FRM102.
- GOV001.
- TAX001, TAX002.
- TSX001–TSX003, TSX101, TSX102 và variants thực tế.
- UID001, UID002.

Danh sách trên không phải inventory đầy đủ đã được xác nhận. Phải đối chiếu MATRIX và filesystem.

## Phase F — Integration và regression

1. Kiểm tra toàn bộ Navigation.
2. Kiểm tra tab và nested tab.
3. Kiểm tra workflow cha–con.
4. Kiểm tra Modal/Drawer.
5. Kiểm tra CSS/layout.
6. Kiểm tra I18N.
7. Kiểm tra browser title.
8. Kiểm tra runtime.
9. Chạy build và các test khả dụng.
10. Cập nhật checkpoint.

Làm tuần tự trong một luồng. Không khởi động nhiều agent sửa đồng thời cùng shared components hoặc cùng màn hình.

---

# XVIII. ĐIỀU KIỆN NGHIỆM THU CUỐI CÙNG

Chỉ xác nhận hoàn thành khi có bằng chứng cho các hạng mục áp dụng:

### Domain và SPEC
- Đã đối chiếu màn hình với nguồn chuẩn.
- Không có nghiệp vụ tự bịa.
- Mọi source gap và conflict được ghi nhận.

### CSS và Tailwind
- Đã điều tra yêu cầu CSS mẫu ban đầu.
- Đã xác minh trạng thái tài nguyên mẫu.
- Nếu Tailwind được yêu cầu, đã tích hợp thực sự hoặc ghi blocker chính xác.
- CSS và design tokens không xung đột.
- Các layout chính đã được kiểm tra.

### Navigation
- Menu phản ánh phân hệ và user workflow.
- Không đưa mọi màn hình vào menu một cách máy móc.
- Màn hình con có điểm truy cập phù hợp.
- Route, breadcrumb và browser title đúng.

### Tabs
- Toàn bộ tab đã được kiểm kê.
- Các lỗi đã xác định nguyên nhân.
- Tab đổi active state và nội dung đúng.
- Nested tabs hoạt động độc lập.
- Shared tab components đã được kiểm tra hồi quy.

### Modal/Drawer
- Các màn hình được phân loại đúng.
- Nội dung mở đúng.
- Dữ liệu vào/ra đúng.
- Xác nhận/hủy hoạt động.
- Màn hình cha được cập nhật đúng.

### Migration
- Tuân thủ cấu trúc file thực tế.
- Vue/TS/CSS được liên kết đúng.
- I18N có đủ hai locale.
- Không có nút hoặc tab chỉ mang tính trang trí.

### Verification
- Build và static checks có kết quả thực tế.
- Visual/functional checks được ghi chính xác.
- Lỗi runtime được phân loại theo nguồn.
- Các phần chưa thể kiểm tra được ghi rõ.
- Checkpoint phản ánh đúng hiện trạng.

Một màn hình chỉ được `VERIFIED` khi đạt các điều kiện áp dụng và có bằng chứng. Build PASS không thay thế visual hoặc functional verification.

Không được tuyên bố toàn hệ thống hoàn thành khi còn màn hình chưa review hoặc các hạng mục nền tảng quan trọng còn bị chặn.

---

# XIX. CÁC HÀNH VI BỊ CẤM

- Chỉ lập kế hoạch mà không sửa code.
- Chuyển HTML sang Vue một cách máy móc.
- Bỏ qua yêu cầu CSS mẫu hoặc Tailwind.
- Chỉ cài Tailwind nhưng không xác minh build pipeline và utility output.
- Chỉ tải CSS mẫu nhưng không nghiên cứu hoặc áp dụng.
- Tự ý chuyển framework khi không có căn cứ.
- Đưa tất cả Screen ID lên Navigation.
- Xác định quan hệ chỉ từ tên file hoặc hậu tố variant.
- Mặc định mọi variant `.b` là Modal.
- Tạo nhiều shared components trùng chức năng.
- Nhét nghiệp vụ của nhiều màn hình vào một component khổng lồ.
- Sửa tab bằng cách chỉ đổi CSS active state.
- Nuốt Promise rejection để làm Console im lặng.
- Sửa mã ứng dụng để che lỗi browser extension.
- Bịa domain, DTO, API, công thức hoặc business rules.
- Dùng mock data như dữ liệu backend thật.
- Dùng tiếng Việt không dấu.
- Tạo file stub rồi đánh dấu hoàn thành.
- Tự ý đổi tên file khi chưa kiểm tra tham chiếu.
- Sửa file ngoài phạm vi.
- Chạy nhiều luồng sửa code đồng thời.
- Tuyên bố build, visual hoặc functional PASS khi chưa kiểm tra.
- Dùng checkpoint cũ thay cho bằng chứng.
- Báo hoàn thành chỉ dựa trên số lượng file đã sửa.

---

# XX. BÁO CÁO KẾT QUẢ

Báo cáo bằng tiếng Việt, tập trung vào kết quả thực tế.

## 20.1. Nguồn chuẩn
- Filesystem và inventory đã xác minh.
- MATRIX/SPEC/domain artifacts.
- CSS mẫu và nguồn tải.
- Tình trạng Tailwind.
- Các source gap/conflict.

## 20.2. Kiến trúc
- Screen hierarchy.
- Business navigation graph.
- Mapping Screen ID → workflow → Navigation/route.
- Phân loại trang, Modal, Drawer, Tab, Dialog.
- Shared components đã sửa.

## 20.3. CSS và layout
- CSS mẫu đã nghiên cứu/tải.
- Tailwind trước và sau.
- Files đã thay đổi.
- Layout/CSS issues đã sửa.
- Các phần chưa được xác minh trực quan.

## 20.4. Tab và runtime
- Tổng số tab đã kiểm kê theo inventory thực tế.
- Số lỗi đã xác định.
- Nguyên nhân gốc.
- Shared components đã sửa.
- Số trường hợp đã kiểm tra thực tế.
- Lỗi còn lại.
- Trạng thái `onboarding.js` và các lỗi runtime liên quan.

## 20.5. Tiến độ từng màn hình

| Screen ID | Domain/SPEC | CSS/UI | Tabs | Navigation | I18N | Technical | Verification |
|---|---|---|---|---|---|---|---|

Chỉ điền trạng thái có bằng chứng. Dùng `NOT VERIFIED` khi chưa kiểm tra.

## 20.6. File và phạm vi
- Liệt kê file đã tạo/sửa/đổi tên/xóa.
- Xác nhận thay đổi nằm trong `.claude/screens/`.
- Liệt kê `BLOCKED_OUT_OF_SCOPE`.
- Không bỏ qua thay đổi cấu hình bắt buộc nhưng nằm ngoài phạm vi.

## 20.7. Việc còn lại
Mỗi mục phải có:
- Screen ID hoặc component.
- Lỗi và bằng chứng.
- Nguyên nhân đã xác minh hoặc trạng thái chưa rõ.
- Ảnh hưởng.
- Việc cần làm tiếp theo.
- Blocker nếu có.

Không báo tỷ lệ hoàn thành nếu chưa xác minh đầy đủ tổng số màn hình.

---

# XXI. LỆNH THỰC THI

**BẮT ĐẦU NGAY TỪ PHASE A. KHÔNG BỎ QUA KHẢO SÁT NGUỒN CHUẨN.**

Thực hiện theo thứ tự:

1. Khảo sát filesystem và inventory thực tế.
2. Đọc domain/SPEC và mapping nguồn.
3. Điều tra yêu cầu CSS mẫu và Tailwind.
4. Kiểm tra kiến trúc hiện tại.
5. Lập screen hierarchy và business navigation graph.
6. Kiểm kê, điều tra và sửa tab interaction bugs.
7. Tái thiết kế Navigation theo user workflow.
8. Hoàn thiện Modal/Drawer/shared components.
9. Migration tuần tự từng màn hình.
10. Kiểm tra I18N, title, CSS, routing và runtime.
11. Chạy build, test và verification khả dụng.
12. Cập nhật checkpoint sau mỗi phần hoàn thành.
13. Tiếp tục cho đến khi hoàn tất phạm vi có thể thực hiện.

Không dừng lại sau khi lập kế hoạch. Trực tiếp nghiên cứu, sửa code, kiểm tra và cập nhật checkpoint.

Nếu gặp blocker, hoàn thành các công việc độc lập có thể thực hiện, ghi rõ blocker và tiếp tục theo thứ tự ưu tiên.

**KẾT QUẢ MONG MUỐN:** Một ứng dụng Finora tích hợp, domain chính xác, UI đúng SPEC, CSS nhất quán, Tailwind được triển khai đúng yêu cầu, Navigation theo workflow, quan hệ màn hình rõ ràng, Modal/Drawer và tabs hoạt động thực tế, i18n đầy đủ, runtime được điều tra và mọi kết luận đều có bằng chứng.

**KHÔNG ĐƯỢC NHẦM “BUILD PASS” VỚI “ỨNG DỤNG ĐÃ HOÀN THÀNH”.**
