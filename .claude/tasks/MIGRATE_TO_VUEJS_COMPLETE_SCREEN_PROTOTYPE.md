# MASTER EXECUTION PROMPT — DOMAIN-FIRST, SPEC-LOCKED, NAVIGATION-DRIVEN FINORA VUE.JS MIGRATION

**Dự án:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Phạm vi duy nhất được phép thay đổi:**

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

**Ứng dụng đích:** `.claude/screens/prototype/`

**Ngôn ngữ làm việc và báo cáo:** Tiếng Việt.

**Phương pháp:** Research → Source Mapping → Domain & SPEC Review → Screen Relationship Modeling → Navigation Redesign → Shared Foundation → Sequential Migration → Integration Testing → Verification → Checkpoint.

## I. MỤC TIÊU VÀ NGUYÊN TẮC BẤT BIẾN

Tiếp tục nghiên cứu, sửa chữa và hoàn thiện toàn bộ hệ thống màn hình HTML mock sang ứng dụng Vue.js Finora.

Không coi đây là nhiệm vụ chuyển HTML sang Vue một cách cơ học, tạo component hàng loạt hoặc chỉ sửa lỗi để build thành công.

Mục tiêu là xây dựng một ứng dụng tích hợp có:

1. Domain và thuật ngữ nghiệp vụ chính xác.
2. Giao diện tuân thủ SPEC đã được phê duyệt.
3. Cấu trúc Navigation phản ánh đúng hệ thống chức năng.
4. Mạng lưới màn hình liên kết theo quan hệ nghiệp vụ, không phải tập hợp các trang độc lập.
5. Cơ chế mở màn hình con, Modal, Drawer, Tab và trang chi tiết đúng ngữ cảnh.
6. Shared components được thiết kế nhất quán và tái sử dụng đúng cách.
7. Router, breadcrumb, tiêu đề và i18n đồng bộ.
8. Chức năng tương tác thực sự hoạt động.
9. Kiểm thử và checkpoint dựa trên bằng chứng thực tế.

### 1.1. Các nguyên tắc bắt buộc

- **DOMAIN-FIRST:** Hiểu nghiệp vụ trước khi triển khai.
- **SPEC-LOCKED:** Không tự ý thay đổi thiết kế hoặc hành vi đã được phê duyệt.
- **NAVIGATION-DRIVEN:** Mọi màn hình phải có vị trí và cách truy cập hợp lý trong hệ thống.
- **RELATIONSHIP-DRIVEN:** Thiết kế quan hệ cha–con và liên kết ngang theo nghiệp vụ.
- **MODAL-AWARE:** Phân loại đúng màn hình độc lập và màn hình con được mở trong Modal.
- **IMPLEMENTATION-DRIVEN:** Trực tiếp sửa code, không chỉ lập kế hoạch hoặc báo cáo.
- **SEQUENTIAL EXECUTION:** Làm tuần tự trong một luồng, không để nhiều agent sửa đồng thời.
- **EVIDENCE-BASED:** Chỉ báo cáo những gì đã kiểm tra và có bằng chứng.
- **STRICT SCOPE CONTROL:** Tuyệt đối không sửa file ngoài phạm vi được phép.

Không đánh đổi domain, SPEC hoặc chất lượng tích hợp để tăng tốc độ migration.

---

## II. PHẠM VI THAY ĐỔI

Chỉ được tạo, sửa, đổi tên hoặc xóa file nằm trong:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

Được phép đọc tài liệu và mã nguồn ngoài phạm vi để nghiên cứu dependency, router, design system, domain và cấu trúc dự án, nhưng không được chỉnh sửa chúng.

Không được thay đổi:

- Domain artifacts nguồn.
- SPEC nguồn nằm ngoài phạm vi.
- Mã nguồn ứng dụng bên ngoài `.claude/screens/`.
- Package manifest, lockfile hoặc cấu hình build bên ngoài phạm vi.
- Router, TypeScript configuration hoặc các file khác bên ngoài phạm vi.
- Thư mục khác chỉ để làm cho build thành công.

Nếu một lỗi phụ thuộc file ngoài phạm vi:

1. Ghi nhận file và vị trí.
2. Nêu bằng chứng và ảnh hưởng.
3. Kiểm tra phương án xử lý an toàn trong phạm vi.
4. Nếu không thể xử lý hợp lệ, ghi `BLOCKED_OUT_OF_SCOPE`.
5. Tiếp tục các công việc độc lập có thể thực hiện.

Không được âm thầm mở rộng phạm vi hoặc tuyên bố đã sửa lỗi bên ngoài phạm vi.

---

## III. BƯỚC 0 — KHẢO SÁT NGUỒN CHUẨN VÀ HIỆN TRẠNG

Đây là bước đầu tiên bắt buộc.

**Không bắt đầu code trước khi khảo sát filesystem thực tế. Không mặc định file hoặc component thiếu chỉ vì prompt cũ nói như vậy.**

### 3.1. Khảo sát filesystem

Tìm và xác minh các nguồn thực tế trong `.claude/screens/`, bao gồm:

- MATRIX hoặc danh mục màn hình.
- Domain artifacts và tài liệu domain.
- Các file `SPEC.md`.
- HTML mock.
- Design system và `SCREEN_DESIGN_LANGUAGE.md` nếu tồn tại.
- DTO, ALGO và tài liệu nghiệp vụ.
- Prototype Vue.js hiện tại.
- Router, layouts và shared components nằm trong phạm vi.
- Checkpoint, migration plan và báo cáo trước đó.
- Navigation mẫu và những file liên quan.

Không đoán đường dẫn từ tên file. Không coi danh sách màn hình trong prompt hoặc checkpoint cũ là danh sách đầy đủ.

### 3.2. Xác định thứ tự ưu tiên nguồn chuẩn

Áp dụng theo chức năng của từng nguồn:

1. **Domain artifacts được phê duyệt:** định nghĩa khái niệm, quan hệ và quy tắc nghiệp vụ.
2. **SPEC đã phê duyệt của màn hình:** định nghĩa giao diện, bố cục, thành phần và hành vi của màn hình.
3. **DTO, ALGO và use case được xác nhận:** định nghĩa dữ liệu, phép tính và luồng xử lý.
4. **Design system và Screen Design Language:** định nghĩa ngôn ngữ trình bày và quy ước UI.
5. **HTML mock và Vue implementation hiện tại:** nguồn đối chiếu về giao diện, cấu trúc và hành vi đang có.
6. **Checkpoint và báo cáo cũ:** chỉ là thông tin tham khảo, phải xác minh lại.

Nếu các nguồn mâu thuẫn, không tự ý chọn cách triển khai thuận tiện nhất. Ghi rõ mâu thuẫn, xác định nguồn có thẩm quyền đối với nội dung đó và đánh dấu `SOURCE_CONFLICT` khi chưa thể kết luận.

### 3.3. Nghiên cứu domain

Đọc những domain artifacts có liên quan:

- Bounded context.
- Entity, Value Object và Aggregate.
- Quan hệ giữa các đối tượng nghiệp vụ.
- Business rules và trạng thái hợp lệ.
- DTO, ALGO và use case.
- Công thức tài chính đã được xác nhận.
- Thuật ngữ tài chính.
- Những khoảng trống hoặc khái niệm chưa được xác định.

Không suy ra nghiệp vụ chỉ từ HTML mock hoặc giao diện hiện tại. Không tự tạo công thức, API, DTO, quan hệ dữ liệu hoặc business rules.

Khi thiếu căn cứ, sử dụng `UNKNOWN`, `DOMAIN_GAP` hoặc `SOURCE_CONFLICT` phù hợp. Không biến suy luận thành sự thật đã được phê duyệt.

### 3.4. Đọc SPEC của từng màn hình

Với mỗi Screen ID và variant, xác định:

- Mục đích nghiệp vụ.
- Bounded context và domain references.
- Vai trò của màn hình.
- Layout, wireframe và thứ tự các vùng.
- KPI, bảng, cột, bộ lọc, form.
- Tabs và nested tabs.
- Modal, Drawer, Dialog, Picker và menu.
- Hành vi tương tác.
- Trạng thái loading, empty, error, success và validation.
- DTO, ALGO và dữ liệu đầu vào/đầu ra.
- i18n và thuật ngữ.
- Quan hệ với các màn hình khác nếu được đặc tả.

Phải đọc nội dung SPEC thực tế, không chỉ xác minh file tồn tại.

Nếu SPEC thiếu hoặc chưa đủ căn cứ, ghi `BLOCKED_SOURCE_GAP` cho phần liên quan và tiếp tục những màn hình khác đủ nguồn. Không tự thiết kế để lấp khoảng trống.

### 3.5. Lập bản đồ nguồn

Tạo hoặc cập nhật tài liệu khảo sát trong phạm vi được phép, ghi:

| Hạng mục | Nội dung |
|---|---|
| Screen ID/variant | Mã và biến thể thực tế |
| SPEC | Đường dẫn đã xác minh |
| Domain | Nguồn domain liên quan |
| HTML | File mock |
| Vue | Component hiện tại |
| ViewModel | File TypeScript |
| CSS | File style |
| Route | Route thực tế |
| Navigation | Nhóm menu hiện tại |
| Relationships | Màn hình cha, con và liên kết ngang |
| UI presentation | Trang, Modal, Drawer, Tab hoặc hình thức khác |
| Gaps | Lỗi và khoảng trống đã xác minh |
| Status | Trạng thái thực tế |

Không điền dữ liệu phỏng đoán.

---

## IV. BƯỚC 1 — REVIEW TOÀN BỘ IMPLEMENTATION

Không tin máy móc vào các trạng thái `PASS`, `DONE`, `COMPLETED` hoặc `IN_PROGRESS` trong checkpoint cũ.

### 4.1. Review từng màn hình

Đối chiếu:

1. SPEC.
2. Domain references.
3. HTML mock.
4. Vue template.
5. ViewModel TypeScript.
6. CSS.
7. Shared components.
8. Route và Navigation.
9. i18n.
10. Hành vi tương tác và trạng thái dữ liệu.

Phân biệt rõ các điều kiện:

- File tồn tại.
- Giao diện đã triển khai.
- Chức năng đã triển khai.
- Route hoạt động.
- Quan hệ màn hình đã được xác định.
- Domain và SPEC đã được đối chiếu.
- i18n đã được kiểm tra.
- Build đã chạy thành công.
- Giao diện render thực tế đã được kiểm tra.
- Tương tác đã được kiểm tra.

Không dùng một điều kiện thay cho tất cả điều kiện còn lại.

### 4.2. Phân loại lỗi

Sử dụng các nhóm:

- `DOMAIN_MISMATCH`
- `SPEC_MISMATCH`
- `VISUAL_MISMATCH`
- `FUNCTIONAL_GAP`
- `I18N_ERROR`
- `TYPE_ERROR`
- `IMPORT_ERROR`
- `ROUTE_ERROR`
- `NAVIGATION_ERROR`
- `SCREEN_RELATIONSHIP_ERROR`
- `MODAL_INTEGRATION_ERROR`
- `SHARED_COMPONENT_ERROR`
- `BUILD_ERROR`
- `SOURCE_GAP`
- `SOURCE_CONFLICT`
- `OUT_OF_SCOPE_BLOCKER`

Mỗi lỗi phải có bằng chứng: file, vị trí, route, component, thành phần giao diện, hành vi sai hoặc kết quả kiểm tra.

Không ghi nhận xét chung chung như “cần cải thiện giao diện” mà không chỉ ra sai lệch so với SPEC.

### 4.3. Trạng thái

- `NOT_STARTED`: Chưa triển khai.
- `IN_PROGRESS`: Đang triển khai.
- `IMPLEMENTED`: Đã code nhưng chưa hoàn tất xác minh.
- `BLOCKED`: Có blocker chưa giải quyết.
- `VERIFIED`: Đã đáp ứng các điều kiện nghiệm thu áp dụng và có bằng chứng.

Không sử dụng `VERIFIED` chỉ vì component tồn tại hoặc build thành công.

---

## V. BƯỚC 2 — THIẾT KẾ MẠNG LƯỚI MÀN HÌNH THEO NGHIỆP VỤ

Đây là yêu cầu kiến trúc cốt lõi.

**Không xem toàn bộ màn hình là những trang độc lập. Không đưa tất cả Screen ID lên Navigation. Phải xác định người dùng đang ở đâu, đang thao tác với đối tượng nào và bước nghiệp vụ tiếp theo hợp lý là gì.**

### 5.1. Xây dựng hai mô hình liên kết

Phải xây dựng đồng thời:

**A. Cây phân cấp màn hình**

Thể hiện phân hệ, điểm vào, màn hình cha và các cấp màn hình con.

**B. Đồ thị liên kết nghiệp vụ**

Thể hiện các liên kết ngang giữa những màn hình có quan hệ dữ liệu hoặc workflow, kể cả khi chúng thuộc các phân hệ khác nhau.

Không ép toàn bộ hệ thống vào một cây duy nhất nếu một màn hình có nhiều điểm truy cập hợp lệ.

Không tạo bản sao màn hình chỉ vì nó được mở từ nhiều nơi.

### 5.2. Phân loại vai trò từng màn hình

Mỗi màn hình phải được phân loại theo bằng chứng thực tế:

- Điểm vào cấp cao.
- Trang tổng quan.
- Trang danh sách hoặc tìm kiếm.
- Trang chi tiết đối tượng.
- Trang tạo hoặc chỉnh sửa.
- Trang phân tích.
- Màn hình tác vụ con.
- Nội dung Modal.
- Nội dung Drawer hoặc Dialog.
- Tab hoặc vùng nội dung thuộc màn hình khác.
- Màn hình hỗ trợ hoặc cấu hình.

Một màn hình có thể có nhiều vai trò trình bày nếu có yêu cầu thực tế, nhưng không được tự ý tạo nhiều bản triển khai trùng logic.

### 5.3. Lập quan hệ cho từng màn hình

Ghi rõ:

- Screen ID và tên màn hình.
- Bounded context.
- Vai trò nghiệp vụ.
- Màn hình cha hoặc các điểm truy cập.
- Màn hình con.
- Liên kết ngang.
- Hành động kích hoạt điều hướng.
- Hình thức trình bày đích.
- Dữ liệu hoặc định danh cần truyền.
- Kết quả cần trả về màn hình cha nếu có.
- Điều kiện mở và quyền truy cập nếu được xác định.
- Căn cứ từ SPEC, domain hoặc code.
- Trạng thái triển khai và xác minh.

Không xác định quan hệ chỉ dựa trên ID, tên file, hậu tố variant hoặc vị trí thư mục.

### 5.4. Ví dụ về luồng nghiệp vụ

Các ví dụ dưới đây chỉ minh họa phương pháp tư duy, không phải sự thật đã được xác nhận của dự án:

- Danh mục đầu tư → Danh sách vị thế → Chi tiết vị thế → Giao dịch liên quan.
- Danh mục đầu tư → Phân bổ tài sản → Nhóm tài sản → Thành phần thuộc nhóm.
- Giao dịch → Danh sách giao dịch → Chi tiết giao dịch → Đối tượng tài chính liên quan.

Agent phải nghiên cứu domain và SPEC để xác định các luồng thực tế, không được tạo màn hình hoặc quan hệ mới chỉ vì ví dụ minh họa.

### 5.5. Mọi liên kết phải có hành vi thực

Khi người dùng click một mục, hàng dữ liệu, nút hoặc tab:

- Mở đúng nội dung đích.
- Truyền đúng ngữ cảnh cần thiết.
- Cập nhật giao diện đúng.
- Giữ trạng thái màn hình cha khi hợp lý.
- Xử lý loading, lỗi hoặc dữ liệu không tồn tại theo yêu cầu.
- Không chỉ thay đổi URL mà nội dung vẫn giữ nguyên.
- Không để các nút hoặc mục điều hướng chỉ có hình thức.

---

## VI. BƯỚC 3 — TÁI THIẾT KẾ NAVIGATION

Navigation mẫu Finora là nguồn tham khảo để tái sử dụng UI và hành vi phù hợp, không phải cấu trúc nghiệp vụ cuối cùng.

### 6.1. Nguyên tắc

- Navigation chính chứa các phân hệ hoặc điểm vào nghiệp vụ cấp cao.
- Mục menu được nhóm theo chức năng nghiệp vụ đã xác minh.
- Màn hình con được mở từ màn hình cha, bảng dữ liệu, thao tác nghiệp vụ, tab hoặc liên kết phù hợp.
- Chỉ đưa màn hình con lên Navigation trực tiếp khi có lý do sử dụng thực tế và phù hợp với thiết kế.
- Không đưa tất cả Screen ID vào một menu phẳng.
- Không tạo quá nhiều cấp menu.
- Không tạo nhóm nghiệp vụ chỉ dựa trên tên thư mục.
- Không bỏ chức năng chỉ vì Navigation mẫu chưa có mục tương ứng.

### 6.2. Khảo sát và lập bản đồ

Xác minh cấu trúc menu, route, label, icon, active state, expand/collapse, breadcrumb và page title hiện tại.

Lập bảng:

| Screen ID | Domain/context | Vai trò | Điểm truy cập | Nhóm Navigation | Route hoặc cơ chế mở |
|---|---|---|---|---|---|

Phân biệt màn hình cần truy cập trực tiếp với màn hình được mở trong workflow hoặc Modal.

### 6.3. Triển khai

- Tái sử dụng component Navigation hiện có nếu phù hợp.
- Đồng bộ menu và route.
- Bảo đảm các mục menu được phê duyệt mở đúng màn hình.
- Kiểm tra active state, expand/collapse, breadcrumb và page title.
- Hỗ trợ locale `en` và `vi`.
- Không làm hỏng responsive layout.
- Không sửa router ngoài phạm vi cho phép.

Nếu router nằm ngoài phạm vi và không thể tích hợp hợp lệ, ghi blocker thay vì tự sửa.

### 6.4. Tiêu đề và breadcrumb

- Tiêu đề trình duyệt phải phản ánh tên màn hình hiện tại và locale.
- Khi chuyển màn hình, tiêu đề phải cập nhật theo nội dung thực sự đang mở.
- Breadcrumb phải phản ánh đường đi hợp lý trong hệ thống, không chỉ ghép `Home` với Screen ID.
- Không hiển thị lặp lại page title, Screen ID hoặc breadcrumb kỹ thuật trong phần nội dung nếu chúng đã được xử lý ở vùng điều hướng chung và không được SPEC yêu cầu.
- Không xóa metadata hoặc định danh cần thiết ở những nơi khác.

---

## VII. BƯỚC 4 — KIẾN TRÚC MODAL DÙNG CHUNG

Phải xây dựng hoặc hoàn thiện cơ chế Modal dùng chung để những tính năng được xác định là tác vụ con có thể mở đúng nội dung trong ngữ cảnh màn hình cha.

Không được mặc định tất cả màn hình con đều là Modal. Cũng không được mặc định mọi variant `.b` là Modal.

### 7.1. Kiểm kê trước khi tạo

Kiểm tra các Modal, Dialog, Drawer và shared components hiện có.

Nếu đã có component phù hợp, ưu tiên tái sử dụng hoặc sửa tại nguồn. Không tạo một cơ chế Modal thứ hai chỉ vì tên component khác nhau.

Nếu chưa có, xây dựng component Modal dùng chung trong phạm vi cho phép.

### 7.2. Trách nhiệm của Modal dùng chung

Component Modal quản lý:

- Trạng thái mở và đóng.
- Tiêu đề và i18n.
- Kích thước, bố cục và vùng cuộn.
- Hiển thị nội dung component tương ứng.
- Truyền dữ liệu đầu vào.
- Sự kiện xác nhận, hoàn tất, lưu và hủy.
- Kết quả trả về màn hình cha.
- Loading, error và validation khi cần.
- Khả năng đóng và xử lý bàn phím phù hợp.
- Responsive behavior và khả năng truy cập.
- Dọn dẹp trạng thái khi đóng hoặc thay đổi nội dung.

Modal dùng chung chỉ chịu trách nhiệm về khung và cơ chế tích hợp. Nghiệp vụ riêng vẫn nằm trong component nội dung tương ứng.

Không tạo một Modal khổng lồ chứa hàng loạt điều kiện nghiệp vụ riêng của từng màn hình.

### 7.3. Cách mở Modal

Khi một tính năng được xác định là Modal:

1. Người dùng thực hiện đúng hành động trên màn hình cha.
2. Cơ chế điều phối mở đúng component nội dung.
3. Nội dung nhận dữ liệu và ngữ cảnh cần thiết.
4. Người dùng thực hiện tác vụ.
5. Kết quả được trả về màn hình cha theo hợp đồng đã xác định.
6. Màn hình cha cập nhật khi cần.
7. Modal đóng hoặc giữ mở theo kết quả và quy tắc nghiệp vụ.

Không mở Modal rỗng, sai tiêu đề, sai nội dung hoặc thiếu handler.

Không tạo route hoặc mục Navigation riêng chỉ để truy cập một tác vụ đã được xác định là Modal.

### 7.4. Ví dụ ACC001.b

`ACC001 → click tính năng → Modal hiển thị nội dung ACC001.b → xác nhận hoặc hủy → trả kết quả về ACC001`

Đây là ví dụ minh họa yêu cầu tích hợp, không phải xác nhận vai trò thực tế của `ACC001.b`.

Agent phải đọc SPEC, domain và code để xác minh:

- `ACC001.b` thực sự là gì.
- Có phải Modal hay không.
- Màn hình cha nào được phép mở.
- Dữ liệu đầu vào cần truyền.
- Kết quả đầu ra.
- Hành vi khi xác nhận, hủy hoặc xảy ra lỗi.

**Không dùng hậu tố `.a`, `.b`, `.c`, `.d` để tự động quyết định hình thức trình bày.** Chỉ áp dụng quy ước variant khi đã xác minh quy ước dự án và đối chiếu với SPEC.

### 7.5. Khi nào không dùng Modal

Dùng trang độc lập khi cần một route riêng, điều hướng trực tiếp hoặc một không gian làm việc đầy đủ theo thiết kế.

Dùng Tab khi các nội dung thuộc cùng ngữ cảnh và SPEC yêu cầu chuyển đổi trong một màn hình.

Dùng Drawer hoặc Dialog khi phù hợp với nhiệm vụ và đặc tả.

Không nhồi một workflow phức tạp vào Modal nếu điều đó trái với SPEC hoặc làm mất ngữ cảnh thao tác.

Nếu cùng một nội dung thực sự cần được truy cập dưới cả dạng trang độc lập và Modal, chỉ dùng chung logic/component khi phù hợp, tránh nhân đôi nghiệp vụ.

### 7.6. Kiểm thử Modal

Kiểm tra thực tế:

- Mở đúng nội dung từ đúng màn hình cha.
- Truyền đúng dữ liệu.
- Tiêu đề và locale chính xác.
- Xác nhận và hủy đúng hành vi.
- Validation và lỗi được giữ đúng.
- Màn hình cha được cập nhật đúng.
- Trạng thái màn hình cha không bị mất ngoài ý muốn.
- Mở lại Modal không giữ dữ liệu cũ sai quy tắc.
- Không có Modal chồng lấp ngoài thiết kế.
- Không có sự kiện hoặc thao tác không hoạt động.
- Không làm hỏng router và các luồng khác.

---

## VIII. BƯỚC 5 — ỔN ĐỊNH SHARED FOUNDATION

Chỉ sửa những vấn đề đã xác minh.

### 8.1. ScreenTemplate

Kiểm tra `ScreenTemplate.vue` có thực sự tồn tại, đang được dùng ở đâu và có lỗi gì.

Nếu cần tạo hoặc sửa, phải:

- Tái sử dụng layout và design system hiện có.
- Hỗ trợ slot hoặc cơ chế truyền nội dung phù hợp.
- Khai báo props, event và kiểu dữ liệu rõ ràng.
- Không hardcode Screen ID hoặc title riêng.
- Không tạo sidebar, header, breadcrumb hoặc page title trùng lặp.
- Không ép mọi màn hình dùng một layout nếu SPEC quy định khác.
- Không chứa nghiệp vụ riêng của từng màn hình.

Không mặc định `ScreenTemplate.vue` đang thiếu.

### 8.2. Shared components

Kiểm tra các component thực tế đang có, bao gồm Navigation, header, table, metrics, form controls, Modal, Drawer và các UI primitives khác.

Ưu tiên sửa lỗi dùng chung tại nguồn. Không thêm workaround riêng cho từng màn hình nếu nguyên nhân thực sự nằm ở shared component.

Không tạo component trùng chức năng.

### 8.3. Build baseline

1. Xác định script build và kiểm tra hiện có.
2. Chạy trong môi trường hiện tại.
3. Ghi lại kết quả và lỗi.
4. Phân biệt lỗi nền tảng với lỗi từng màn hình.
5. Lưu kết quả vào checkpoint.

Nếu công cụ hoặc dependency không khả dụng, ghi rõ. Không tự tuyên bố build thành công.

---

## IX. BƯỚC 6 — MIGRATION TỪNG MÀN HÌNH

Thực hiện tuần tự từng màn hình trong một luồng, không cho nhiều agent sửa đồng thời shared components hoặc cùng screen.

### 9.1. Quy trình cho mỗi màn hình

1. Đọc SPEC và domain references.
2. Đọc HTML mock.
3. Đọc Vue, TypeScript và CSS hiện tại.
4. Xác định vai trò, quan hệ màn hình và hình thức trình bày.
5. Đối chiếu Navigation, route và các điểm truy cập.
6. Lập danh sách sai lệch so với SPEC.
7. Triển khai phần còn thiếu.
8. Kiểm tra i18n.
9. Kiểm tra tương tác và trạng thái.
10. Kiểm tra tích hợp với màn hình cha, con và shared components.
11. Chạy các kiểm tra kỹ thuật phù hợp.
12. Cập nhật checkpoint bằng bằng chứng.
13. Chuyển sang màn hình tiếp theo.

Không copy một màn hình khác rồi chỉ thay tiêu đề và dữ liệu.

### 9.2. Giữ nguyên thiết kế đã phê duyệt

- SPEC là chuẩn triển khai giao diện.
- HTML mock là nguồn đối chiếu và tham khảo implementation.
- Nếu HTML mock khác SPEC, ưu tiên SPEC đã được phê duyệt.
- Không tự đổi thứ tự các vùng.
- Không bỏ KPI, bảng, bộ lọc, tab hoặc hành vi đã đặc tả.
- Không thay bảng bằng card chỉ vì tiện triển khai.
- Không tự thêm chức năng nghiệp vụ.
- Không làm giao diện sơ sài để đánh dấu hoàn thành.

Nếu SPEC và domain mâu thuẫn, ghi nhận và xử lý theo quy tắc source conflict; không tự giải quyết bằng cách bịa nghiệp vụ.

### 9.3. ViewModel — TypeScript

- Khai báo kiểu dữ liệu rõ ràng cho biến, tham số, props, state, mock data, event và kiểu trả về.
- Tái sử dụng domain model và DTO phù hợp.
- Không tự tạo domain model chỉ để thuận tiện cho UI.
- Không bịa công thức hoặc quy tắc nghiệp vụ.
- Phân biệt rõ dữ liệu thực, dữ liệu mock và dữ liệu chưa xác minh.
- Không trình bày mock data như dữ liệu backend thực.
- Không đặt logic phức tạp trong template.
- Không dùng `@ts-ignore`.
- Không tắt `strict`.
- Chỉ dùng `any` tường minh khi chưa xác định được kiểu cụ thể và giới hạn phạm vi sử dụng.

Không tuyên bố đã tích hợp API nếu chưa có API hoặc bằng chứng tích hợp thực tế.

### 9.4. Chức năng

Triển khai tất cả hành vi có trong SPEC:

- Tab và nested tab phải đổi đúng nội dung.
- Search và filter phải ảnh hưởng đến kết quả.
- Sort và pagination phải hoạt động.
- Form phải xử lý input và validation.
- Modal, Drawer, Dialog và Picker phải mở đúng nội dung.
- Các nút phải có handler phù hợp.
- Các liên kết phải mở đúng màn hình và truyền đúng ngữ cảnh.
- Loading, empty, error và success phải phản ánh đúng trạng thái.
- Không hiển thị thông báo thành công khi thao tác chưa thành công.

Nếu backend chưa tồn tại, chỉ mô phỏng hành vi trong phạm vi có thể kiểm chứng và ghi rõ giới hạn. Không giả lập thành công cho những thao tác chưa thực sự xử lý.

---

## X. BƯỚC 7 — I18N VÀ THUẬT NGỮ

### 10.1. Locale

- `en`: tiếng Anh.
- `vi`: tiếng Việt có dấu, đúng ngữ pháp và thuật ngữ tài chính.

Không dùng tiếng Việt không dấu. Không trộn ngôn ngữ tùy tiện.

Không để `Search`, `Cancel`, `Loading` xuất hiện trong giao diện tiếng Việt nếu không được glossary hoặc quy ước đã duyệt cho phép.

### 10.2. Translation keys

Đọc quy ước i18n hiện có và áp dụng đúng.

Nếu dự án sử dụng dạng `SEC001_1`, phải tuân thủ chính xác. Không tự tạo quy ước key mới.

Không để chuỗi giao diện viết cứng trong template khi dự án yêu cầu dùng translation keys.

### 10.3. Phạm vi kiểm tra

Kiểm tra tất cả nội dung của màn hình:

- Page title và breadcrumb.
- Navigation.
- Tabs và nested tabs.
- KPI và header bảng.
- Filter và placeholder.
- Buttons, menus và tooltips.
- Modal, Drawer, Dialog và Picker.
- Loading, empty, error và success.
- Validation, confirmation và thông báo.
- Các trạng thái mặc định và tương tác.

Kiểm tra cả hai locale trên từng màn hình đã triển khai. Không kết luận hoàn chỉnh chỉ từ một số chuỗi mặc định.

---

## XI. BƯỚC 8 — QUY ƯỚC FILE

Trước khi đổi tên hoặc tạo file, xác minh quy ước thực tế và các tham chiếu hiện có.

Khi phù hợp với cấu trúc hiện hành, sử dụng:

`prototype/src/views/{context}/{number}/{variant}/`

Ví dụ:

`prototype/src/views/gov/001/a/`

Quy ước file:

- Vue chính: `index.vue`
- ViewModel: `{screenId-lowercase}.vm.ts`
- CSS: `{screenId-lowercase}.style.css`

Ví dụ:

- `index.vue`
- `gov001.vm.ts`
- `gov001.style.css`

Không thêm `.a`, `.b`, `.c`, `.d` vào tên file Vue chính nếu quy ước yêu cầu `index.vue`.

Không thêm các hậu tố này vào file ViewModel hoặc CSS nếu quy ước chuẩn là `{screenId-lowercase}.vm.ts` và `{screenId-lowercase}.style.css`.

Phải phân biệt variant trong cấu trúc thư mục với tên file thực tế.

Trước khi đổi tên:

1. Xác minh quy ước.
2. Kiểm tra file và tham chiếu.
3. Kiểm tra xung đột.
4. Thực hiện thay đổi thực tế.
5. Kiểm tra lại các import và đường dẫn.

Không chỉ sửa tài liệu rồi báo đã đổi tên file.

---

## XII. BƯỚC 9 — THỨ TỰ THỰC THI

### Giai đoạn A — Khảo sát

- Tìm nguồn chuẩn thực tế.
- Lập danh mục màn hình.
- Review implementation.
- Nghiên cứu domain và SPEC.
- Lập bản đồ quan hệ màn hình.
- Đánh giá Navigation và Modal.
- Xác định blocker.

### Giai đoạn B — Thiết kế kiến trúc tích hợp

- Hoàn thiện mô hình cây màn hình và đồ thị liên kết.
- Phân loại trang, Modal, Drawer, Tab và Dialog.
- Xác định Navigation và route phù hợp.
- Xác định các shared components cần sửa.
- Không triển khai theo suy đoán khi chưa có căn cứ.

### Giai đoạn C — Ổn định nền tảng

- Kiểm tra ScreenTemplate và shared components.
- Sửa lỗi import, layout và routing trong phạm vi.
- Xây dựng hoặc hoàn thiện Modal dùng chung.
- Tích hợp Navigation với cấu trúc màn hình đã xác minh.
- Chạy build baseline và kiểm tra lại.

### Giai đoạn D — Review màn hình đã có

Ưu tiên review những màn hình từng được ghi nhận trong checkpoint cũ:

- PFL001, PFL002.
- ACC001, ACC003, ACC005, ACC101, ACC102.
- SEC002.
- ORD002.
- SYS101–SYS107.

Danh sách này chỉ là thứ tự ưu tiên ban đầu, không phải danh sách đầy đủ hoặc bằng chứng màn hình đã đạt yêu cầu.

### Giai đoạn E — Các màn hình còn lại

Đối chiếu MATRIX và danh mục chuẩn thực tế. Kiểm tra các nhóm đã được ghi nhận trước đây, bao gồm:

- HOM001.
- SEC001, SEC003.
- ORD001 và các variant thực tế.
- SET001 và các variant.
- ANL001, ANL002.
- APA001, APA002, APA003, APA101, APA102.
- CAS001, CAS002, CAS003, CAS101, CAS102.
- CFN001–CFN004, CFN101, CFN102.
- DAT001–DAT006, DAT101–DAT103.
- FRM001, FRM002, FRM101, FRM102.
- GOV001.
- TAX001, TAX002.
- TSX001–TSX003, TSX101, TSX102 và các variant thực tế.
- UID001, UID002.

Đây không phải danh sách đầy đủ đã được xác nhận. Phải tìm các màn hình khác trong nguồn chuẩn và không bỏ sót màn hình chỉ vì nó không xuất hiện trong checkpoint cũ.

### Giai đoạn F — Tích hợp và hồi quy

- Kiểm tra Navigation toàn hệ thống.
- Kiểm tra các luồng cha–con.
- Kiểm tra các Modal và kết quả trả về màn hình cha.
- Kiểm tra route, breadcrumb và page title.
- Kiểm tra shared components sau thay đổi.
- Kiểm tra các màn hình đã triển khai để phát hiện lỗi hồi quy.
- Cập nhật checkpoint.

---

## XIII. BƯỚC 10 — VERIFICATION

Build thành công là điều kiện cần, không phải điều kiện đủ.

### 13.1. Domain verification

Kiểm tra thuật ngữ, quan hệ dữ liệu, trạng thái, công thức và hành vi theo domain đã xác nhận. Không có nghiệp vụ hoặc quy tắc tự bịa.

### 13.2. Visual verification

So sánh giao diện render thực tế với SPEC:

- Bố cục tổng thể và thứ tự các vùng.
- Khoảng cách, kích thước và căn chỉnh.
- Typography và hierarchy.
- KPI, bảng, form, tab và controls.
- Modal, Drawer và Dialog.
- Trạng thái dữ liệu.
- Locale và responsive behavior.

Nếu môi trường hỗ trợ trình duyệt hoặc screenshot, phải kiểm tra giao diện thực tế. Không chỉ đọc code rồi kết luận UI đúng.

Nếu không thể kiểm tra trực quan, ghi `NOT_VERIFIED_VISUAL`.

### 13.3. Functional verification

Thực hiện các thao tác thực tế:

- Navigation và route.
- Tab và nested tab.
- Search, filter, sort và pagination.
- Mở và đóng Modal, Drawer, Dialog và Picker.
- Truyền dữ liệu giữa màn hình cha–con.
- Xác nhận, hủy và validation.
- Cập nhật màn hình cha sau thao tác.
- Loading, empty, error và success.
- Chuyển locale.
- Quay lại và bảo toàn ngữ cảnh.

Ghi kết quả đã thực hiện, không ghi kết quả dự kiến.

### 13.4. Technical verification

Kiểm tra import/export, TypeScript, Vue template, CSS, assets, route registration, runtime errors và build bằng các công cụ thực tế có sẵn.

Ghi rõ lệnh kiểm tra và kết quả. Không dùng một lệnh lọc log không trả kết quả làm bằng chứng duy nhất cho build PASS.

Nếu môi trường không hỗ trợ một loại kiểm thử, ghi rõ phạm vi chưa xác minh.

---

## XIV. CHECKPOINT VÀ QUẢN LÝ TIẾN ĐỘ

Sau mỗi màn hình hoặc nhóm thay đổi nền tảng, cập nhật checkpoint trong `.claude/screens/`.

Tái sử dụng checkpoint phù hợp đã tồn tại. Không tạo nhiều tài liệu trùng chức năng.

Mỗi màn hình phải ghi:

- Screen ID và variant.
- Đường dẫn SPEC.
- Domain references đã đối chiếu.
- Vai trò và quan hệ màn hình.
- Hình thức trình bày: trang, Modal, Drawer, Tab hoặc loại khác.
- Route và Navigation.
- File đã tạo, sửa, đổi tên hoặc xóa.
- Sai lệch đã xử lý.
- Kết quả domain, UI, chức năng và i18n.
- Kết quả build.
- Mục chưa xác minh.
- Blocker và nguyên nhân.
- Màn hình tiếp theo.

Không ghi kết quả dự kiến như kết quả đã xảy ra. Không dùng số lượng file hoặc số màn hình đã tạo để thay thế bằng chứng chất lượng.

---

## XV. ĐIỀU KIỆN NGHIỆM THU

Một màn hình chỉ được đánh dấu `VERIFIED` khi đáp ứng các điều kiện áp dụng và có bằng chứng:

1. Đã đọc SPEC và domain references.
2. Đã xác định vai trò và quan hệ điều hướng.
3. Giao diện đúng SPEC.
4. Các thành phần được đặc tả đã triển khai.
5. Các tương tác hoạt động.
6. Trạng thái dữ liệu được xử lý phù hợp.
7. i18n tiếng Anh và tiếng Việt được kiểm tra.
8. TypeScript và Vue được kiểm tra.
9. Route, Navigation và cơ chế Modal phù hợp.
10. Build đã chạy và có kết quả xác nhận.
11. Giao diện render thực tế đã được kiểm tra nếu môi trường hỗ trợ.
12. Các luồng liên quan đã được kiểm tra trong phạm vi có thể thực hiện.
13. Không che giấu blocker chưa giải quyết.

Nếu chưa đủ điều kiện, sử dụng `IMPLEMENTED`, `IN_PROGRESS` hoặc `BLOCKED` phù hợp.

### 15.1. Nghiệm thu Navigation và tích hợp

Chỉ xác nhận hoàn thành khi:

- Toàn bộ màn hình trong phạm vi đã được đối chiếu với danh mục chuẩn.
- Navigation phản ánh đúng các phân hệ.
- Cây màn hình và đồ thị liên kết được lập dựa trên bằng chứng.
- Không đưa mọi màn hình vào menu một cách máy móc.
- Các màn hình con được mở bằng đúng hình thức trình bày.
- Modal dùng chung được tích hợp và kiểm thử nếu cần.
- Dữ liệu và kết quả được truyền đúng giữa màn hình cha–con.
- Các route và liên kết hợp lệ.
- Breadcrumb, page title và i18n chính xác.
- Không có lỗi điều hướng hoặc tích hợp chưa được ghi nhận.

---

## XVI. CÁC HÀNH VI BỊ CẤM

- Bỏ qua SPEC và triển khai theo HTML mock khi hai nguồn mâu thuẫn.
- Tự thiết kế lại giao diện đã chốt.
- Bịa domain, công thức, API, DTO hoặc business rules.
- Tạo Navigation bằng cách liệt kê toàn bộ Screen ID.
- Xác định quan hệ màn hình chỉ từ tên file hoặc variant.
- Mặc định mọi màn hình con đều là Modal.
- Mặc định mọi variant `.b` đều là Modal.
- Tạo Modal riêng lẻ trùng chức năng khi đã có cơ chế dùng chung phù hợp.
- Đưa logic nghiệp vụ của mọi màn hình vào một Modal manager khổng lồ.
- Chỉ đổi URL mà nội dung không thay đổi.
- Tạo nút không hoạt động hoặc tab không đổi nội dung.
- Dùng mock data như dữ liệu thật.
- Dùng tiếng Việt không dấu.
- Tạo file stub rồi đánh dấu hoàn thành.
- Sửa file ngoài phạm vi.
- Thay đổi quy ước file mà không xác minh.
- Chạy nhiều luồng sửa code đồng thời gây xung đột.
- Báo cáo đã kiểm tra khi chưa kiểm tra.
- Dùng checkpoint cũ thay cho bằng chứng thực tế.
- Tuyên bố build PASS khi chưa có kết quả xác nhận.
- Tuyên bố visual verification khi không kiểm tra giao diện render thực tế.
- Đánh dấu toàn bộ dự án hoàn thành khi còn màn hình chưa được review.

---

## XVII. BÁO CÁO KẾT QUẢ

Báo cáo bằng tiếng Việt, ngắn gọn nhưng đủ bằng chứng.

### 17.1. Nguồn chuẩn

- Các thư mục và nguồn đã khảo sát.
- Vị trí MATRIX, SPEC và domain artifacts.
- Design system và Navigation mẫu.
- Nguồn thiếu hoặc mâu thuẫn.

### 17.2. Kiến trúc màn hình và Navigation

- Cấu trúc Navigation trước và sau.
- Cây màn hình theo nghiệp vụ.
- Các liên kết ngang quan trọng.
- Bảng ánh xạ Screen ID → nhóm Navigation → route hoặc cơ chế mở.
- Danh sách màn hình được phân loại là trang, Modal, Drawer, Tab hoặc Dialog.
- Những quan hệ chưa đủ căn cứ.

### 17.3. Shared components

- Trạng thái thực tế của ScreenTemplate.
- Shared components đã kiểm tra hoặc sửa.
- Component Modal dùng chung và các màn hình đã tích hợp.
- Các vấn đề còn lại.

### 17.4. Kết quả theo màn hình

| Screen ID | SPEC/domain | UI | Chức năng | I18N | Navigation/Modal | Build | Trạng thái |
|---|---|---|---|---|---|---|---|

Chỉ điền kết quả có bằng chứng. Mục chưa kiểm tra phải ghi `NOT VERIFIED`.

### 17.5. Phạm vi thay đổi

Liệt kê các file đã tạo, sửa, đổi tên hoặc xóa. Xác nhận tất cả thay đổi đều nằm trong `.claude/screens/`.

### 17.6. Việc còn lại

Nêu Screen ID, lỗi, bằng chứng, ảnh hưởng, nguyên nhân đã xác minh, blocker và hướng xử lý tiếp theo.

Không báo cáo tỷ lệ hoàn thành nếu chưa có danh sách tổng thể đã xác minh.

---

## XVIII. LỆNH BẮT ĐẦU

**BẮT ĐẦU NGAY TỪ BƯỚC 0 — KHẢO SÁT NGUỒN CHUẨN VÀ IMPLEMENTATION THỰC TẾ.**

Thực hiện theo đúng thứ tự:

1. Xác minh filesystem và nguồn chuẩn.
2. Lập danh mục toàn bộ màn hình.
3. Review implementation.
4. Đọc domain và SPEC.
5. Lập cây màn hình và đồ thị liên kết nghiệp vụ.
6. Phân loại trang độc lập, Modal, Drawer, Tab và Dialog.
7. Nghiên cứu và tái thiết kế Navigation.
8. Xác định và sửa shared foundation trong phạm vi.
9. Migration tuần tự từng màn hình.
10. Kiểm tra i18n, giao diện, chức năng và tích hợp.
11. Chạy build và các kiểm tra khả dụng.
12. Cập nhật checkpoint bằng bằng chứng.
13. Tiếp tục cho đến khi hoàn thành phạm vi có thể thực hiện; ghi rõ mọi blocker.

Không chỉ trả về kế hoạch. Hãy trực tiếp nghiên cứu, sửa code, kiểm tra và cập nhật checkpoint.

Nếu không thể hoàn thành toàn bộ trong một lượt, hãy hoàn thành phần có thể xác minh, cập nhật checkpoint và tiếp tục tuần tự ở lượt sau.

**KẾT QUẢ CUỐI CÙNG:** Một ứng dụng Finora có domain chính xác, giao diện tuân thủ SPEC, Navigation phù hợp với hệ thống chức năng, các màn hình được liên kết theo nghiệp vụ, Modal và các hình thức trình bày khác được tích hợp đúng ngữ cảnh, các tương tác hoạt động thực tế và mọi kết quả được báo cáo trung thực.

Build PASS là điều kiện cần, không phải điều kiện đủ.
