# KILO MASTER TASK — TÁI THIẾT KẾ, TÍCH HỢP VÀ KIỂM CHỨNG TOÀN BỘ GIAO DIỆN TÀI CHÍNH BẰNG VUE.JS

## 0. THÔNG TIN DỰ ÁN VÀ RANH GIỚI THAO TÁC BẮT BUỘC

**Repository gốc:**

`C:\Users\PC\Documents\AI_project\uk_financial_app`

**THƯ MỤC DUY NHẤT ĐƯỢC PHÉP TẠO, SỬA, XÓA HOẶC ĐỔI TÊN FILE:**

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

**Nguồn chuẩn quản lý màn hình:**

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\step3\MATRIX.md`

**Template giao diện bắt buộc:**

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\template\finora_portfolio_all_tabs_prototype_v3.html`

**Nguồn mã ứng dụng hiện có để tham khảo, chỉ đọc:**

`C:\Users\PC\Documents\AI_project\uk_financial_app\uk.vue\src\main\webapp\`

### 0.1. Quy tắc giới hạn phạm vi

Đây là ràng buộc ưu tiên cao nhất, áp dụng cho toàn bộ quá trình thực thi.

1. Chỉ tạo mới, chỉnh sửa, xóa hoặc đổi tên file nằm bên trong `.claude\screens`.
2. Được phép đọc các file bên ngoài `.claude\screens` để nghiên cứu domain, nghiệp vụ, kiến trúc, công nghệ và hiện trạng ứng dụng. Không được sửa các file đó.
3. Không sửa `package.json`, lockfile, cấu hình build, router, entry point, backend, database, Kilo skills, tài liệu domain hoặc bất kỳ file nào nằm ngoài phạm vi được phép.
4. Không tạo dự án frontend độc lập ở thư mục gốc repository hoặc bất kỳ vị trí nào khác bên ngoài `.claude\screens`.
5. Không di chuyển, đổi tên hoặc xóa các file bên ngoài `.claude\screens`.
6. Không tự động chạy lệnh có thể sửa file ngoài phạm vi, cập nhật dependency, ghi lại lockfile hoặc thay đổi cấu hình ứng dụng chính.
7. Mọi script, mã nguồn Vue.js, CSS, JavaScript, cấu hình thử nghiệm, kiểm thử, tài liệu thực thi và checkpoint do task tạo ra phải nằm trong `.claude\screens`.
8. Không tự ý mở rộng phạm vi vì thiếu dependency, cấu hình hoặc công cụ kiểm thử.

Nếu một thao tác có nguy cơ ghi ra ngoài thư mục cho phép, phải dừng thao tác đó và tìm phương án thay thế.

**Phân biệt rõ hai kết quả:**

- `Prototype implemented`: prototype Vue.js đã được triển khai trong `.claude\screens`.
- `Main application integrated`: đã tích hợp vào ứng dụng chính và có bằng chứng thực tế.

Trong task này, chỉ được chỉnh sửa `.claude\screens`, nên không được tuyên bố đã tích hợp trực tiếp vào ứng dụng chính. Có thể thiết kế kiến trúc prototype để thuận lợi cho việc tích hợp sau này, nhưng phải báo cáo rõ ranh giới đó.

---

## 1. MỤC TIÊU

Đây là task triển khai phần mềm thực tế, không phải task chỉ lập kế hoạch, viết tài liệu hoặc tạo mockup tĩnh.

Trực tiếp tái thiết kế và triển khai một prototype Vue.js thống nhất trong `.claude\screens`, dựa trên toàn bộ màn hình chính thức được quản lý trong `MATRIX.md`.

Prototype phải cho phép người dùng:

- Mở và sử dụng các màn hình đã triển khai.
- Điều hướng theo cấu trúc nghiệp vụ.
- Mở và chuyển đổi giữa nhiều màn hình trong workspace.
- Thực hiện các tương tác chính.
- Theo dõi dữ liệu và ngữ cảnh giữa những màn hình có quan hệ nghiệp vụ.
- Kiểm thử các luồng nghiệp vụ xuyên màn hình.
- Chuyển đổi ngôn ngữ Việt/Anh.
- Kiểm tra các trạng thái tải, dữ liệu rỗng, lỗi và xác thực.
- Tiếp tục phát triển để tích hợp vào ứng dụng chính sau này.

Mục tiêu không phải tạo đủ số lượng file Vue hoặc route. Mục tiêu là chuyển các nghiên cứu, domain model, use case, business rules, calculation specifications, Wireframe và thiết kế giao diện thành một sản phẩm prototype có cấu trúc, có hành vi thực tế và có thể kiểm chứng.

Không giả lập hoàn thành nghiệp vụ bằng cách tạo hàng loạt màn hình chỉ thay tiêu đề, sao chép dữ liệu hoặc hiển thị nút không có hành vi.

## 2. KHẢO SÁT VÀ XÁC MINH NGUỒN CHUẨN

Trước khi sửa code, khảo sát theo thứ tự:

1. Quy tắc repository, cấu hình Kilo, skill và workflow liên quan; chỉ đọc ngoài phạm vi cho phép.
2. `MATRIX.md` và các artifact quản lý màn hình hiện có.
3. Cấu trúc thực tế trong `.claude\screens`.
4. Domain model, bounded context, entity, value object, use case và business rules.
5. Data/API contracts, calculation specifications và governance.
6. Specification, Wireframe, i18n và tài liệu thiết kế từng màn hình.
7. Template Finora và `SCREEN_DESIGN_LANGUAGE.md`.
8. Frontend/backend hiện có trong repository để tham khảo kiến trúc và giới hạn kỹ thuật.
9. Công cụ build, test, validator và dependency hiện có; chỉ đọc cấu hình ngoài phạm vi.

Phải đọc nội dung file trước khi kết luận về file đó. Không suy luận rằng một file đã được kiểm tra chỉ vì biết đường dẫn hoặc tên file.

### 2.1. Kiểm kê màn hình

Đối chiếu trực tiếp `MATRIX.md` để xác định:

- Tổng số Screen ID chính thức.
- Danh sách Screen ID.
- Trạng thái từng màn hình.
- Các artifact và nguồn chuẩn liên quan.
- Những màn hình đã có code, mới có thiết kế, còn thiếu hoặc có dấu hiệu lỗi thời.
- Các quan hệ nghiệp vụ và phụ thuộc giữa màn hình.

Con số 75 chỉ là số lượng mục tiêu ban đầu, không phải lý do để tự ý thêm, xóa hoặc bỏ qua màn hình nếu `MATRIX.md` cho kết quả khác.

Tận dụng artifact hiện có. Không tạo thêm một hệ thống tài liệu trùng lặp chỉ để phục vụ hình thức.

### 2.2. Thẩm quyền nguồn

Khi phát hiện mâu thuẫn, áp dụng governance hiện hành:

- Domain và business rules quyết định ý nghĩa nghiệp vụ.
- Use case xác định mục tiêu và trình tự xử lý.
- Data contracts xác định cấu trúc dữ liệu và giao tiếp.
- Specification xác định chức năng và điều kiện.
- Wireframe xác định cấu trúc và nội dung màn hình.
- Finora và SDL định hướng trình bày và hành vi giao diện.
- Kiến trúc ứng dụng hiện có định hướng khả năng tương thích.

Không tự ý sửa nguồn chuẩn bên ngoài `.claude\screens`. Nếu có mâu thuẫn chưa giải quyết được, ghi nhận bằng chứng và triển khai phần độc lập có thể thực hiện an toàn.

---

## 3. PHÂN TÍCH VÀ TÁI SỬ DỤNG FINORA DESIGN SYSTEM

Đọc trực tiếp HTML, CSS và JavaScript của:

`.claude\screens\template\finora_portfolio_all_tabs_prototype_v3.html`

Xác định những thành phần có thể tái sử dụng:

- Application shell.
- Sidebar, header, toolbar và vùng nội dung.
- Tree Navigation và cấu trúc workspace.
- Typography, spacing, màu sắc, design tokens và phân cấp thông tin.
- KPI cards, bảng dữ liệu, bộ lọc, biểu đồ và biểu mẫu.
- In-page Tabs.
- Modal, drawer, notification và confirmation.
- Loading, empty, error và validation states.
- Responsive behavior và các tương tác.
- Các thành phần có thể chuyển thành Vue components.

Không tuyên bố đã đọc template nếu không truy cập được file.

Finora là chuẩn thiết kế và trình bày, không phải nguồn thay thế specification hoặc Wireframe. Phải bảo toàn mục tiêu, dữ liệu, hành vi và cấu trúc riêng của từng màn hình.

Ưu tiên tái sử dụng design tokens và component hiện có. Không tạo thêm hệ thống CSS hoặc component trùng lặp khi không cần thiết.

---

## 4. THIẾT KẾ KIẾN TRÚC ĐIỀU HƯỚNG VÀ WORKSPACE

Thiết kế kiến trúc UX thống nhất trước khi triển khai hàng loạt màn hình.

### 4.1. Tree Navigation

Xây dựng cây điều hướng phân cấp theo domain, nhóm nghiệp vụ và chức năng.

Yêu cầu:

- Mở rộng và thu gọn nhánh.
- Hiển thị rõ vị trí và ngữ cảnh nghiệp vụ.
- Cho phép mở màn hình bằng node tương ứng.
- Hỗ trợ thu gọn sidebar.
- Không tạo phân cấp chỉ dựa trên tên màn hình.
- Không đưa mọi thành phần nhỏ vào cây nếu không phù hợp.
- Có điểm truy cập hợp lý cho từng Screen ID.
- Dùng chung screen registry và routing.

### 4.2. Workspace Tabs

Xây dựng vùng làm việc hỗ trợ nhiều màn hình đang mở.

Các hành vi bắt buộc:

- Mở màn hình từ Tree Navigation hoặc từ hành động nghiệp vụ.
- Chuyển đổi giữa các tab.
- Đóng tab và xác định tab tiếp theo.
- Tránh mở trùng cùng ngữ cảnh không cần thiết.
- Hỗ trợ nhiều ngữ cảnh của cùng một loại màn hình nếu nghiệp vụ yêu cầu.
- Cảnh báo khi rời màn hình có dữ liệu chưa lưu.
- Duy trì bộ lọc, phân trang, lựa chọn và ngữ cảnh cần thiết.
- Phối hợp hợp lý với routing và browser history.
- Tránh state điều hướng mâu thuẫn hoặc làm mất dữ liệu ngoài ý muốn.

Chỉ triển khai đóng các tab khác, mở lại tab đã đóng hoặc tiện ích nâng cao khi phù hợp.

### 4.3. Phân biệt ba loại điều hướng

- **Tree Navigation:** Tìm và mở chức năng.
- **Workspace Tabs:** Chuyển đổi giữa các màn hình đang mở.
- **In-page Tabs:** Chuyển đổi giữa các phần nội dung thuộc cùng một màn hình.

Không đồng nhất ba khái niệm và không tạo các lớp tab lồng nhau không cần thiết.

### 4.4. Tiện ích bổ sung

Khi phù hợp, bổ sung:

- Breadcrumb.
- Tìm kiếm theo tên, Screen ID và từ khóa nghiệp vụ.
- Recent Screens.
- Favorites.
- Tiêu đề, trạng thái và ngữ cảnh của màn hình đang hoạt động.
- Liên kết đến các màn hình liên quan.

Không tạo hệ thống điều hướng thứ hai độc lập với screen registry.

---

## 5. BẢN ĐỒ TÍCH HỢP TOÀN BỘ MÀN HÌNH

Với mỗi Screen ID chính thức, xác định:

- Domain và bounded context.
- Mục tiêu nghiệp vụ.
- Specification, Wireframe và nguồn dữ liệu.
- Component hoặc code hiện có.
- Presentation mode phù hợp.
- Điểm truy cập.
- Các màn hình liên quan.
- Dữ liệu đầu vào, đầu ra và state.
- Hành động và điều kiện chuyển tiếp.
- Tiêu chí kiểm thử.
- Trạng thái xác minh.

Các presentation mode có thể gồm:

- Page.
- Detail route.
- In-page Tab.
- Modal.
- Drawer.
- Wizard step.
- Panel.
- Reusable domain component.

Không mặc định một Screen ID tương ứng một route hoặc một file Vue.

Nếu một màn hình được thể hiện bên trong màn hình cha, vẫn phải bảo toàn nội dung, hành vi, khả năng truy vết và tiêu chí kiểm thử của nó.

Không tạo template chung chỉ thay tên màn hình để đánh dấu hoàn thành.

### 5.1. Kết nối theo use case

Xác định các luồng nghiệp vụ có căn cứ từ nguồn chuẩn.

Với mỗi luồng, kiểm tra:

1. Điểm bắt đầu.
2. Màn hình hoặc thành phần tiếp theo.
3. Dữ liệu và ngữ cảnh được truyền.
4. Hành động được thực hiện.
5. Kết quả được cập nhật.
6. State cần được giữ.
7. Cách quay lại, đóng hoặc tiếp tục.
8. Cách xử lý dữ liệu chưa lưu hoặc lỗi.

Ví dụ về các luồng danh mục đầu tư, tài sản, giao dịch và phân tích chỉ được áp dụng nếu phù hợp với use case thực tế.

Không suy đoán quan hệ nghiệp vụ chỉ từ tên màn hình.

---

## 6. KIẾN TRÚC VUE.JS TRONG PHẠM VI CHO PHÉP

Toàn bộ kiến trúc prototype phải được tạo và duy trì trong `.claude\screens`.

Khảo sát công nghệ hiện có trước khi chọn phương án. Ưu tiên Vue 3 và PrimeVue nếu phù hợp với các nguồn tham khảo. Sử dụng Vue Router, Pinia, Vue I18n hoặc giải pháp tương đương khi cần thiết.

Không tự ý cập nhật dependency hoặc sửa cấu hình ứng dụng chính.

### 6.1. Các thành phần kiến trúc

Tổ chức hợp lý các thành phần:

- Application shell.
- Tree Navigation.
- Workspace Tabs.
- Routing.
- Screen registry.
- Design tokens và shared UI components.
- i18n.
- State management.
- Services và data adapters.
- Domain/use-case logic.
- Validation và notification.
- Kiểm thử.

Screen registry phải có khả năng đối chiếu với `MATRIX.md` và phát hiện:

- Screen ID trùng.
- Screen ID chưa đăng ký.
- Component không tồn tại.
- Mapping sai.
- Route không hợp lệ.
- Màn hình chưa có điểm truy cập.

Không tạo một module khổng lồ chứa toàn bộ logic.

### 6.2. Quản lý state

Phân loại:

- State cục bộ component.
- State màn hình.
- State theo workspace tab.
- State điều hướng.
- State dùng chung.
- Dữ liệu backend.
- Dữ liệu mock.

Chỉ đưa state vào store toàn cục khi có nhu cầu thực sự. Tránh lưu trùng nguồn dữ liệu và làm mất ngữ cảnh khi chuyển màn hình.

### 6.3. Khả năng mở rộng

- Phân chia module hợp lý theo domain.
- Lazy-load khi phù hợp.
- Không khởi tạo đồng thời toàn bộ màn hình nếu không cần.
- Tránh render lại không cần thiết.
- Giữ component dùng chung ở phạm vi trách nhiệm rõ ràng.
- Không thêm thư viện nếu công nghệ hiện có đã đáp ứng.

### 6.4. Khả năng chạy độc lập

Vì không được chỉnh sửa file ngoài `.claude\screens`, prototype phải tận dụng môi trường và công cụ hiện có mà không làm thay đổi ứng dụng chính.

Nếu cần cấu hình build hoặc dependency chưa có:

1. Xác định chính xác phần còn thiếu.
2. Kiểm tra khả năng sử dụng công cụ đã được cài đặt.
3. Thử phương án kiểm thử độc lập trong phạm vi được phép.
4. Không sửa file ngoài phạm vi để khắc phục.
5. Báo cáo rõ phần nào có thể chạy, phần nào chưa thể chạy và nguyên nhân.

Không tự tuyên bố prototype chạy thành công khi chưa thực sự kiểm tra.

---

## 7. CHUYỂN HÓA DDD VÀ NGHIÊN CỨU THÀNH TRIỂN KHAI

Với mỗi màn hình, đối chiếu domain model, use case, business rules, calculation specifications, data contracts, specification, Wireframe, SDL và governance.

Áp dụng đúng vai trò:

- Domain model → dữ liệu và hành vi nghiệp vụ.
- Use case → luồng tương tác.
- Business rules → validation và xử lý nghiệp vụ.
- Calculation specification → logic tính toán và test đối chiếu.
- Data contract → service hoặc adapter.
- Specification → trường dữ liệu, hành động và trạng thái.
- Wireframe → cấu trúc nội dung UI.
- Finora/SDL → design system và shared components.
- Governance → nguồn gốc và độ tin cậy dữ liệu.

Không nhất thiết biến mỗi tài liệu thành component riêng. Phải đưa kiến thức vào đúng tầng triển khai và có thể kiểm chứng.

Không tự bịa:

- Nghiệp vụ.
- Công thức tài chính.
- API.
- Giá chứng khoán.
- Số dư tài khoản.
- Kết quả tính toán.
- Quyền truy cập.
- Trạng thái giao dịch.

Không đặt logic nghiệp vụ phức tạp trong Vue template.

Bảo toàn các trạng thái governance theo định nghĩa chính thức, bao gồm:

`VERIFIED`, `DERIVED`, `FINANCIAL_REFERENCE`, `MOCK`, `UNVERIFIED`, `DOMAIN_GAP`.

Nếu chưa có backend, sử dụng mock adapter có cấu trúc và gắn nhãn rõ ràng. Không giả vờ đã kết nối API thật.

---

## 8. CHUẨN HÓA TRẢI NGHIỆM DỮ LIỆU TÀI CHÍNH

Xây dựng quy ước nhất quán cho:

- Bảng dữ liệu.
- Bộ lọc, tìm kiếm, sắp xếp và phân trang.
- Xem chi tiết và hành động theo dòng.
- Tiền tệ, số, phần trăm, ngày tháng và số âm.
- Giá trị bằng 0, dữ liệu trống, chưa tải, không hợp lệ và không áp dụng.
- Loading, empty, error và retry.
- Nguồn dữ liệu, trạng thái xác minh và nhãn mock.
- Biểu đồ có đơn vị, khoảng thời gian và chú giải.
- Xác nhận hành động ảnh hưởng dữ liệu.
- Thông báo kết quả thao tác.

Không áp dụng cùng một quy tắc cho các loại dữ liệu có ngữ nghĩa khác nhau.

Shared components phải nhận cấu hình rõ ràng, không tự suy diễn nghiệp vụ.

Chỉ triển khai những tiện ích phù hợp với specification và nhu cầu thực tế.

---

## 9. TƯƠNG TÁC VÀ I18N

Các chức năng đã triển khai phải có hành vi thực tế:

- Tree Navigation.
- Workspace Tabs.
- In-page Tabs.
- Routing và breadcrumb.
- Tìm kiếm chức năng.
- Bộ lọc, sắp xếp và phân trang.
- Form và validation.
- Lưu, hủy và xác nhận.
- Modal, drawer và wizard.
- Hành động theo dòng.
- KPI, bảng và biểu đồ.
- Loading, empty và error states.

Không chấp nhận event handler rỗng, nút không hoạt động, modal chỉ có giao diện hoặc `alert()` thay thế xử lý nghiệp vụ.

### 9.1. Ngôn ngữ

Hỗ trợ `vi` và `en` theo quy ước dự án.

- Tiếng Việt có dấu, tự nhiên và đúng thuật ngữ.
- Tiếng Anh chính xác về nghiệp vụ.
- Giữ namespace và key hiện có khi đó là chuẩn.
- Không hardcode chuỗi trái quy định.
- Không để thiếu key, key rỗng, `undefined`, `null` hoặc key nội bộ trên giao diện.
- Đổi ngôn ngữ không được làm vỡ bố cục.
- Cấu hình locale của UI library khi phù hợp.

Sau mỗi màn hình:

1. Kiểm tra key i18n.
2. Đọc lại file dịch.
3. Kiểm tra cả hai locale.
4. Chạy validator hiện có nếu có thể.
5. Ghi nhận lỗi chưa xử lý.

Không đánh dấu PASS nếu còn lỗi bắt buộc chưa được giải quyết.

---

## 10. UX, RESPONSIVE VÀ KHẢ NĂNG TIẾP CẬN

Kiểm tra chất lượng giao diện thực tế, không chỉ kiểm tra component có render.

Đối chiếu Finora, Wireframe và SDL về:

- Typography.
- Spacing.
- Màu sắc.
- Phân cấp thông tin.
- Kích thước điều khiển.
- Hover, focus và disabled states.
- Bảng rộng và nội dung dài.
- Co giãn cửa sổ.
- Tràn nội dung và cuộn lồng nhau.
- Bố cục khi đổi ngôn ngữ.
- Điều hướng bằng bàn phím.
- Focus visibility.
- Nhãn truy cập.
- Độ tương phản.
- Modal/drawer và focus.
- Loading, empty, error và xác nhận hành động.

Ưu tiên khả năng đọc dữ liệu, hiệu quả thao tác và tính nhất quán. Không hy sinh khả năng sử dụng để sao chép hình thức template.

---

## 11. QUY TRÌNH THỰC THI TUẦN TỰ

Không chuyển đổi hàng loạt trước khi kiến trúc nền tảng được kiểm chứng.

### Giai đoạn 1 — Khảo sát

- Kiểm tra ranh giới thư mục.
- Xác minh `MATRIX.md`.
- Kiểm kê Screen ID.
- Đọc Finora và các nguồn chuẩn.
- Khảo sát code hiện có ở chế độ chỉ đọc.
- Xác định giới hạn kỹ thuật và nguồn thiếu.

### Giai đoạn 2 — Thiết kế tích hợp

- Xác định vai trò từng màn hình.
- Lập mapping giữa Screen ID và presentation mode.
- Thiết kế Tree Navigation.
- Thiết kế Workspace Tabs.
- Thiết kế routing, registry và state.
- Xác định các luồng nghiệp vụ có căn cứ.

### Giai đoạn 3 — Xây dựng vertical slice

Chọn một luồng nghiệp vụ đại diện có căn cứ từ use case hiện có.

Vertical slice phải kiểm chứng:

- Application shell theo Finora.
- Tree Navigation.
- Workspace Tabs.
- Screen registry và routing.
- Hành trình qua các màn hình hoặc thành phần liên quan.
- Truyền dữ liệu và ngữ cảnh.
- Duy trì state và quay lại.
- i18n.
- Loading, empty và error states.
- Kiểm thử chức năng và giao diện.

Vertical slice phải có thể sử dụng và kiểm thử, không chỉ là demo tĩnh.

### Giai đoạn 4 — Xác minh nền tảng

Kiểm tra build, runtime, routing, state, i18n, tương tác và bố cục trong khả năng của môi trường.

Sửa vấn đề nền tảng trước khi nhân rộng.

### Giai đoạn 5 — Triển khai toàn bộ màn hình

Xử lý từng Screen ID theo trình tự:

`DISCOVER → TRACE SOURCES → DESIGN INTEGRATION → IMPLEMENT → TEST → VISUAL VERIFY → DOMAIN VERIFY → READ BACK → UPDATE STATUS → NEXT SCREEN`

Với mỗi màn hình:

1. Xác minh ID và trạng thái trong MATRIX.
2. Đọc nguồn chuẩn liên quan.
3. Xác định vai trò, điểm truy cập và presentation mode.
4. Triển khai component trong `.claude\screens`.
5. Tích hợp vào shell, registry và routing prototype.
6. Hoàn thiện nội dung, dữ liệu, state và tương tác.
7. Hoàn thiện i18n.
8. Chạy test phù hợp.
9. Kiểm tra giao diện render nếu môi trường hỗ trợ.
10. Đối chiếu nghiệp vụ.
11. Đọc lại file và kiểm tra import, reference, key i18n.
12. Cập nhật trạng thái và bằng chứng trong phạm vi cho phép.
13. Chuyển sang màn hình tiếp theo.

Không bỏ qua màn hình đã `PASS` hoặc `DONE`; phải kiểm tra tính tương thích với kiến trúc mới.

Có thể dùng script để phát hiện lỗi cấu trúc và mẫu lỗi lặp lại, nhưng không dùng script thay thế review nghiệp vụ.

### Giai đoạn 6 — Tích hợp luồng nghiệp vụ

Kết nối các màn hình theo use case và kiểm tra:

- Điểm bắt đầu.
- Điều hướng.
- Dữ liệu được truyền.
- Hành động.
- Kết quả.
- State.
- Quay lại và tiếp tục.
- Xử lý lỗi.
- Dữ liệu chưa lưu.

### Giai đoạn 7 — Nghiệm thu

Chạy các kiểm tra có thể thực hiện mà không vi phạm ranh giới thư mục. Ghi nhận các giới hạn còn lại.

---

## 12. KIỂM THỬ VÀ BẰNG CHỨNG

Phân biệt các mức xác minh:

- **Structure:** Component, import, registry và route hợp lệ.
- **Build:** Biên dịch thành công.
- **Functional:** Tương tác, validation và state hoạt động.
- **Visual:** Giao diện thực tế phù hợp thiết kế.
- **Domain:** Dữ liệu và hành vi đúng nguồn nghiệp vụ.
- **Integration:** Các màn hình hoạt động cùng nhau.
- **Regression:** Không làm hỏng thành phần đã hoàn thành.
- **Scope:** Không có file nào bị sửa ngoài `.claude\screens`.

Sau mỗi màn hình, thực hiện các kiểm tra phù hợp:

- Cú pháp và import.
- Component, composable, store và business logic.
- i18n.
- Routing và registry.
- Tương tác quan trọng.
- Dữ liệu và state.
- Regression của shared components.
- Visual verification nếu môi trường hỗ trợ.

Khi nghiệm thu toàn bộ:

1. Đối chiếu Screen ID với MATRIX.
2. Xác minh mapping và điểm truy cập.
3. Kiểm tra Tree Navigation.
4. Kiểm tra Workspace Tabs.
5. Kiểm tra routing và state.
6. Kiểm tra các luồng nghiệp vụ xuyên màn hình.
7. Chạy build và test suite phù hợp.
8. Chạy validator i18n.
9. Kiểm tra runtime/console nếu có công cụ.
10. Xác minh danh sách file thay đổi.

Build thành công không đồng nghĩa mọi màn hình đã đạt.

Không tuyên bố đã kiểm tra browser, screenshot hoặc runtime nếu chưa thực hiện thực tế.

Nếu môi trường không hỗ trợ một hình thức kiểm thử, ghi rõ giới hạn và không tuyên bố đã kiểm tra.

---

## 13. GOVERNANCE VÀ KIỂM SOÁT THAY ĐỔI

- Chỉ sử dụng một luồng thực thi tuần tự.
- Không để nhiều agent cùng sửa một phạm vi.
- Không dừng ở việc lập kế hoạch.
- Không tạo dự án frontend bên ngoài `.claude\screens`.
- Không chỉnh sửa file ngoài phạm vi.
- Không quét lại repository nhiều lần nếu không có thay đổi liên quan.
- Không xóa code, tài liệu hoặc bằng chứng chưa xác định được vai trò.
- Không thay đổi domain hoặc công thức đã xác minh.
- Không tạo tài liệu, checkpoint hoặc workflow trùng lặp.
- Không đánh dấu PASS khi thiếu bằng chứng.
- Không tuyên bố prototype đã tích hợp vào ứng dụng chính.
- Không che giấu giới hạn của mock data, backend hoặc môi trường test.

Khi gần hết context, dừng tại ranh giới an toàn và cập nhật checkpoint trong `.claude\screens`, bao gồm:

- Màn hình đã xử lý.
- File đã tạo hoặc sửa.
- Test đã chạy.
- Kết quả thực tế.
- Lỗi còn tồn tại.
- Màn hình tiếp theo.
- Giới hạn kỹ thuật.
- Xác nhận không sửa file ngoài phạm vi.

Phiên tiếp theo tiếp tục từ checkpoint, không audit lại từ đầu nếu không có thay đổi ảnh hưởng.

### 13.1. Xử lý khi bị chặn

Nếu không thể hoàn thành một phần do thiếu dependency, cấu hình, backend hoặc công cụ:

1. Xác định chính xác blocker.
2. Xác minh bằng chứng.
3. Hoàn thành các phần độc lập còn khả thi.
4. Không tự ý sửa ngoài phạm vi.
5. Ghi nhận giới hạn và phương án tiếp tục.

---

## 14. TIÊU CHÍ NGHIỆM THU CUỐI CÙNG

Chỉ kết luận hoàn thành phần prototype khi:

- Đã đối chiếu toàn bộ danh sách chính thức trong `MATRIX.md`.
- Mọi Screen ID đều có trạng thái rõ ràng.
- Màn hình đã triển khai có nội dung nghiệp vụ riêng.
- Mỗi màn hình có mapping, điểm truy cập và tiêu chí kiểm thử phù hợp.
- Không bỏ sót màn hình vì nó được triển khai dưới dạng tab, modal, drawer hoặc component con.
- Tree Navigation, Workspace Tabs và routing hoạt động thực tế trong prototype.
- Các luồng nghiệp vụ quan trọng đã được kết nối và kiểm tra.
- State và ngữ cảnh được giữ đúng yêu cầu.
- Finora được áp dụng mà không làm mất đặc thù Wireframe.
- Domain, use case và calculation specifications được áp dụng ở nơi phù hợp.
- Dữ liệu mock và phần chưa xác minh được gắn nhãn đúng.
- Tương tác, i18n, responsive và khả năng tiếp cận đã được kiểm tra trong phạm vi có thể.
- Build, test và validator đã chạy khi môi trường hỗ trợ.
- Các blocker và giới hạn được công khai.
- Checkpoint phản ánh đúng kết quả.
- Toàn bộ file được tạo, sửa hoặc xóa nằm trong `.claude\screens`.

**Không được đánh đồng việc đủ số file Vue, đủ route hoặc validator cấu trúc PASS với việc hoàn thành nghiệp vụ.**

Không được tuyên bố tích hợp trực tiếp vào ứng dụng chính, vì task này không cho phép sửa mã nguồn ứng dụng chính.

---

## 15. LỆNH BẮT ĐẦU

Bắt đầu thực thi ngay trong repository hiện tại.

Thực hiện tuần tự:

`KIỂM TRA PHẠM VI → KHẢO SÁT MATRIX → PHÂN TÍCH FINORA → LẬP BẢN ĐỒ TÍCH HỢP → THIẾT KẾ UX ARCHITECTURE → XÂY DỰNG VERTICAL SLICE → XÁC MINH NỀN TẢNG → TRIỂN KHAI TỪNG MÀN HÌNH → KẾT NỐI LUỒNG NGHIỆP VỤ → TEST → VISUAL VERIFY → DOMAIN VERIFY → KIỂM TRA FILE THAY ĐỔI → CẬP NHẬT CHECKPOINT`

Không dừng sau khi tạo kế hoạch hoặc hoàn thành một vài màn hình. Tiếp tục cho đến khi hoàn thành toàn bộ phạm vi có thể triển khai an toàn.

### Báo cáo cuối

Báo cáo ngắn gọn nhưng phải có bằng chứng:

1. Tổng số Screen ID chính thức theo MATRIX.
2. Số màn hình đã triển khai.
3. Số màn hình đã kiểm thử và xác minh.
4. Số màn hình còn tồn đọng và nguyên nhân.
5. Kết quả build, test, i18n và runtime.
6. Kết quả kiểm tra Tree Navigation, Workspace Tabs và các luồng nghiệp vụ.
7. Các giới hạn hoặc phụ thuộc backend.
8. Đường dẫn checkpoint.
9. Xác nhận phạm vi file đã thay đổi.

Phân biệt rõ `PASS`, `FAIL`, `BLOCKED`, `NOT TESTED` và các trạng thái governance tương ứng. Không dùng `PASS` khi chưa có bằng chứng.

**Nguyên tắc cuối cùng:** Xây dựng một prototype ứng dụng tài chính thống nhất, trong đó mọi màn hình có vai trò rõ ràng, mọi tương tác cốt lõi có hành vi thực tế, mọi quy tắc nghiệp vụ có nguồn căn cứ, mọi kết luận nghiệm thu có bằng chứng và mọi thay đổi đều nằm trong ranh giới `.claude\screens`.
