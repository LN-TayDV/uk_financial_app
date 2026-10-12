# KILO MASTER TASK — TÁI THIẾT KẾ FRONTEND VUE.JS, TÍCH HỢP TOÀN BỘ MÀN HÌNH VÀ XÁC MINH NGHIỆP VỤ

**Dự án:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Nguồn chuẩn quản lý màn hình:** `.claude/MATRIX.md`

**Template giao diện bắt buộc:** `.claude/screens/template/finora_portfolio_all_tabs_prototype_v3.html`

## 1. MỤC TIÊU VÀ PHẠM VI

Đây là task triển khai phần mềm thực tế, không phải task lập kế hoạch hoặc chỉ viết báo cáo.

Trực tiếp tái thiết kế và triển khai frontend Vue.js trong repository hiện tại, tích hợp toàn bộ màn hình chính thức thành một ứng dụng thống nhất có thể chạy, điều hướng, tương tác và kiểm thử.

Mục tiêu là đưa toàn bộ 75 màn hình đã nghiên cứu và thiết kế vào sản phẩm thực tế. Không để domain model, use case, business rules, calculation specification, Wireframe, nghiên cứu tài chính hoặc thiết kế UI chỉ tồn tại trong tài liệu.

Không tạo 75 trang rời hoặc bắt buộc 75 file Vue độc lập. Mỗi Screen ID phải được tích hợp đúng vai trò nghiệp vụ, có nội dung và hành vi riêng, điểm truy cập phù hợp, khả năng truy vết và bằng chứng kiểm thử.

Trước khi thực hiện, xác minh số lượng, danh sách và trạng thái thực tế trong `MATRIX.md`. Nếu khác 75, xác định nguyên nhân và tuân theo nguồn chuẩn; không tự ý thêm, xóa hoặc bỏ qua màn hình.

**Nguyên tắc thành công:** Không chỉ chuyển đổi màn hình. Phải xây dựng một hệ thống làm việc thống nhất, dễ điều hướng, giữ được ngữ cảnh, đúng nghiệp vụ, nhất quán về giao diện và có thể tiếp tục phát triển lâu dài.

## 2. KHẢO SÁT NGUỒN CHUẨN VÀ KIẾN TRÚC HIỆN CÓ

Trước khi sửa code, kiểm tra theo thứ tự:

1. Quy tắc repository, cấu hình Kilo, skill và workflow hiện có.
2. `MATRIX.md` cùng các artifact quản lý màn hình.
3. Domain model, bounded context, entity, value object, use case và business rules.
4. Data/API contracts, calculation specifications và governance.
5. Specification, Wireframe, i18n và tài liệu thiết kế từng màn hình.
6. Template Finora và `SCREEN_DESIGN_LANGUAGE.md`.
7. Frontend/backend hiện có, routing, state management, UI library, build, test và validator.

Xác minh đường dẫn, phiên bản công nghệ và nguồn chuẩn thực tế. Đọc nội dung file trước khi đưa ra kết luận về chúng.

Khi có xung đột, xác định thẩm quyền theo governance. Domain quyết định ý nghĩa và quy tắc nghiệp vụ; specification và Wireframe quyết định chức năng và cấu trúc màn hình; Finora và SDL định hướng trình bày; kiến trúc repository quyết định cách triển khai.

Không tự ý sửa nguồn chuẩn, thay công nghệ, xóa code hoặc loại bỏ yêu cầu mâu thuẫn khi chưa có căn cứ. Nếu thiếu nguồn, tiếp tục phần độc lập có thể thực hiện an toàn và ghi rõ phần bị chặn.

Không quét lại toàn repository nhiều lần nếu không có thay đổi liên quan.

## 3. FINORA VÀ DESIGN SYSTEM TOÀN ỨNG DỤNG

Đọc trực tiếp HTML, CSS và JavaScript của:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\template\finora_portfolio_all_tabs_prototype_v3.html`

Phân tích các quy tắc có thể tái sử dụng:

- Application shell, sidebar, header, toolbar và vùng nội dung.
- Phân cấp thông tin, spacing, typography, màu sắc và design tokens.
- KPI cards, bảng dữ liệu, biểu đồ, bộ lọc, biểu mẫu và tabs.
- Modal, drawer, notification, loading, empty, error và validation states.
- Điều hướng, responsive behavior và các tương tác.
- Những component phù hợp để chuyển thành Vue components dùng chung.

Ưu tiên tận dụng design tokens, theme và component của thư viện UI hiện có. Chỉ viết CSS riêng khi thực sự cần thiết.

Finora là chuẩn bố cục và trình bày, không phải template nội dung để sao chép máy móc. Mỗi màn hình phải giữ mục tiêu, dữ liệu, hành vi và cấu trúc nghiệp vụ riêng theo specification và Wireframe.

Không tuyên bố đã đọc hoặc xác minh template nếu chưa truy cập được file.

## 4. KIẾN TRÚC TRẢI NGHIỆM VÀ ĐIỀU HƯỚNG

Trước khi triển khai hàng loạt, thiết kế kiến trúc trải nghiệm thống nhất dựa trên domain, use case, Wireframe, Finora và repository. Không ghép hàng loạt màn hình trước rồi mới tìm cách tổ chức điều hướng.

### 4.1. Tree Navigation

Xây dựng cây điều hướng phân cấp theo domain, nhóm nghiệp vụ, chức năng và quan hệ giữa màn hình.

Cây điều hướng phải:

- Hỗ trợ mở rộng và thu gọn nhánh.
- Hiển thị rõ vị trí hiện tại và nhóm nghiệp vụ.
- Cho phép mở màn hình bằng node tương ứng.
- Có khả năng thu gọn thanh điều hướng để tăng diện tích làm việc.
- Không quá sâu, rối hoặc chiếm diện tích không cần thiết.
- Không tạo quan hệ cha/con chỉ dựa trên tên màn hình.
- Không dùng cây điều hướng thay thế các luồng nghiệp vụ thực sự.

Mỗi Screen ID phải được ánh xạ vào cây điều hướng hoặc có điểm truy cập nghiệp vụ phù hợp. Các màn hình chỉ nên được đưa vào cây khi đó là cách truy cập hợp lý.

### 4.2. Workspace Tabs

Tạo vùng làm việc hỗ trợ mở và chuyển đổi giữa nhiều màn hình đang hoạt động.

Xác định và triển khai các hành vi cốt lõi:

- Mở màn hình từ cây điều hướng, liên kết nghiệp vụ hoặc hành động trong bảng.
- Chuyển đổi giữa các tab đã mở.
- Đóng tab hiện tại và xử lý tab đang hoạt động sau khi đóng.
- Tránh mở trùng màn hình không cần thiết.
- Phân biệt các ngữ cảnh khác nhau của cùng một loại màn hình khi nghiệp vụ yêu cầu.
- Cảnh báo trước khi rời màn hình có dữ liệu chưa lưu.
- Duy trì state cần thiết như bộ lọc, phân trang, lựa chọn và ngữ cảnh chi tiết.
- Khôi phục trạng thái cần thiết sau khi tải lại trang hoặc mở lại ứng dụng nếu phù hợp.
- Đồng bộ hợp lý với routing và browser history.
- Không tạo state điều hướng mâu thuẫn hoặc làm mất dữ liệu ngoài ý muốn.

Các tiện ích như đóng các tab khác, đóng tab bên cạnh hoặc mở lại tab chỉ triển khai khi hữu ích và phù hợp với kiến trúc hiện tại.

### 4.3. Phân biệt các loại tab

Tách biệt ba khái niệm:

1. **Tree Navigation:** Tìm và mở chức năng theo cấu trúc nghiệp vụ.
2. **Workspace Tabs:** Quản lý các màn hình đang mở trong vùng làm việc.
3. **In-page Tabs:** Chuyển đổi giữa các phần nội dung thuộc cùng một màn hình hoặc ngữ cảnh.

Không đồng nhất ba loại này và không tạo các lớp tab lồng nhau không cần thiết.

### 4.4. Tiện ích điều hướng

Bổ sung khi phù hợp:

- Breadcrumb cho ngữ cảnh có phân cấp.
- Tìm kiếm chức năng theo tên, Screen ID hoặc từ khóa nghiệp vụ.
- Recent Screens hoặc Favorites nếu giúp giảm thao tác lặp lại.
- Tiêu đề, ngữ cảnh và trạng thái màn hình đang hoạt động.
- Liên kết đến các màn hình liên quan ngay tại điểm người dùng cần tiếp tục công việc.

Tất cả tiện ích phải sử dụng chung screen registry và routing, không tạo hệ thống điều hướng độc lập thứ hai.

## 5. TÍCH HỢP TOÀN BỘ MÀN HÌNH

Trước khi chuyển đổi hàng loạt, lập bản đồ tích hợp dựa trên danh sách chính thức trong `MATRIX.md`.

Với mỗi Screen ID, xác định:

- Domain/bounded context và mục tiêu nghiệp vụ.
- Specification, Wireframe, code và artifact liên quan.
- Vai trò của màn hình trong ứng dụng.
- Presentation mode: page, detail route, in-page tab, modal, drawer, wizard, panel hoặc component.
- Điểm truy cập, màn hình liên quan và các luồng vào/ra.
- Dữ liệu đầu vào, đầu ra, state và ngữ cảnh cần truyền.
- Hành động, điều kiện mở, đóng, lưu, hủy hoặc quay lại.
- Tiêu chí kiểm thử và trạng thái xác minh.

Tận dụng artifact quản lý hiện có; không tạo tài liệu trùng lặp chỉ để đáp ứng hình thức.

### 5.1. Không mặc định một màn hình bằng một route

Chọn hình thức hiển thị theo nghiệp vụ và thiết kế. Không tùy tiện biến màn hình thành modal hoặc tab chỉ để giảm số route.

Screen ID là danh tính thiết kế và nghiệp vụ, không phải ràng buộc một-một với file Vue, route hoặc menu item. Khi một màn hình được tích hợp vào màn hình cha, vẫn phải giữ được nội dung, hành vi, khả năng truy vết và tiêu chí kiểm thử riêng.

Không dùng một template chung chỉ đổi tiêu đề để giả lập nhiều màn hình.

### 5.2. Kết nối theo luồng nghiệp vụ

Không chỉ tạo danh sách đủ 75 màn hình để mở độc lập. Phải nối các màn hình theo use case và quan hệ nghiệp vụ có căn cứ.

Với mỗi luồng, kiểm tra:

1. Điểm bắt đầu.
2. Màn hình hoặc thành phần tiếp theo.
3. Dữ liệu và ngữ cảnh được truyền.
4. Hành động thực hiện.
5. Kết quả và state được cập nhật.
6. Cách đóng, quay lại hoặc tiếp tục.
7. Tính nhất quán của dữ liệu giữa các màn hình liên quan.

Các luồng ví dụ như danh mục → tài sản → chi tiết → giao dịch → phân tích chỉ được triển khai khi phù hợp với nguồn chuẩn.

Không suy đoán quan hệ nghiệp vụ chỉ từ tên màn hình. Khi chưa đủ căn cứ, ghi nhận trạng thái cần xác minh.

## 6. NỀN TẢNG VUE VÀ KIẾN TRÚC ỨNG DỤNG

Khảo sát công nghệ hiện tại trước khi quyết định thay đổi.

Ưu tiên Vue 3 và PrimeVue nếu tương thích. Sử dụng Vue Router, Pinia, Vue I18n hoặc công nghệ tương đương khi phù hợp. Không tạo dự án frontend độc lập và không thay thế công nghệ hiện có nếu chưa có lý do kỹ thuật rõ ràng.

Xây dựng và kiểm tra nền tảng dùng chung:

- Application shell theo Finora.
- Tree Navigation và Workspace Tabs.
- Routing và quản lý browser history.
- Screen registry ánh xạ Screen ID đến component hoặc presentation container.
- Design tokens, theme và UI components.
- i18n toàn ứng dụng.
- State management và service/data adapters.
- Loading, empty, error, validation, confirmation và notification.
- Build, test, lint và các validator hiện có.

Screen registry phải đối chiếu được với `MATRIX.md`, phát hiện ID trùng, màn hình chưa đăng ký, mapping sai và route không hợp lệ.

Tách biệt hợp lý UI, composables, services, state, domain/use-case logic, i18n và tests. Không đưa toàn bộ logic vào một module dùng chung khổng lồ.

### 6.1. Quản lý state

Phân loại rõ:

- State cục bộ của component.
- State của màn hình.
- State của từng workspace tab.
- State điều hướng và routing.
- State dùng chung giữa các domain.
- Dữ liệu backend và dữ liệu mock.

Chỉ đưa state vào store toàn cục khi có nhu cầu chia sẻ hoặc duy trì rõ ràng. Tránh lưu trùng cùng một nguồn dữ liệu và tránh làm mất state khi chuyển màn hình.

### 6.2. Hiệu năng và khả năng mở rộng

- Chia module hợp lý theo domain.
- Lazy-load màn hình khi phù hợp.
- Không tải hoặc khởi tạo toàn bộ 75 màn hình cùng lúc chỉ để đăng ký chúng.
- Tránh render lại không cần thiết và giữ component dùng chung ở phạm vi trách nhiệm rõ ràng.
- Không thêm framework hoặc thư viện mới chỉ để triển khai tiện ích nhỏ nếu công nghệ hiện có đã đáp ứng.

## 7. BẢO TOÀN DDD VÀ BIẾN NGHIÊN CỨU THÀNH SẢN PHẨM

Với mỗi màn hình, đối chiếu domain model, use case, business rules, calculation specifications, data contracts, specification, Wireframe, SDL và governance liên quan.

Chuyển hóa kiến thức thành triển khai phù hợp:

- Domain model → cấu trúc dữ liệu và hành vi nghiệp vụ.
- Use case → luồng tương tác và điều hướng.
- Business rules → validation và xử lý nghiệp vụ.
- Calculation specification → logic tính toán và test đối chiếu.
- Data contract → service hoặc adapter.
- Specification → trường dữ liệu, hành động và trạng thái.
- Wireframe → cấu trúc và nội dung UI.
- Finora/SDL → design system và shared components.
- Governance → quy tắc về nguồn gốc, độ tin cậy và trạng thái dữ liệu.

Không phải mỗi tài liệu cần trở thành component riêng; kiến thức trong tài liệu phải được áp dụng đúng nơi và có thể kiểm chứng.

Không tự bịa nghiệp vụ, công thức tài chính, API, số dư, giá chứng khoán hoặc kết quả tính toán. Không đặt nghiệp vụ phức tạp trong Vue template.

Giữ nguyên quy ước governance hiện hành, bao gồm `VERIFIED`, `DERIVED`, `FINANCIAL_REFERENCE`, `MOCK`, `UNVERIFIED` và `DOMAIN_GAP`, theo định nghĩa chính thức của repository.

Không trình bày dữ liệu mock hoặc quy tắc chưa xác minh như dữ liệu thật. Nếu backend chưa sẵn sàng, dùng adapter/mock data có cấu trúc, ghi rõ giới hạn và không giả vờ đã kết nối API thật.

## 8. CHUẨN HÓA TRẢI NGHIỆM DỮ LIỆU TÀI CHÍNH

Xây dựng quy ước nhất quán cho các thành phần dữ liệu thường gặp:

- Bảng, bộ lọc, tìm kiếm, sắp xếp, phân trang và xem chi tiết.
- Chọn dòng, hành động theo dòng và xử lý dữ liệu nhiều cột.
- Định dạng số, tiền tệ, tỷ lệ phần trăm, ngày tháng và số âm.
- Phân biệt giá trị bằng 0, dữ liệu trống, chưa tải, không hợp lệ và không áp dụng.
- Loading, skeleton, empty, error và retry.
- Nhãn nguồn dữ liệu, trạng thái xác minh và dữ liệu mock khi có liên quan.
- Biểu đồ có đơn vị, khoảng thời gian, chú giải và trạng thái không có dữ liệu phù hợp.
- Xác nhận hành động ảnh hưởng đến dữ liệu và thông báo kết quả rõ ràng.

Không áp dụng một quy tắc hiển thị cho mọi loại dữ liệu nếu ngữ nghĩa khác nhau. Shared components phải nhận cấu hình rõ ràng và không tự suy diễn nghiệp vụ.

Chỉ triển khai tính năng phù hợp với specification, Wireframe hoặc nhu cầu có căn cứ. Không biến mọi bảng thành bảng có đầy đủ mọi tiện ích nếu không cần thiết.

## 9. TƯƠNG TÁC VÀ I18N

Các chức năng phải hoạt động trong phạm vi đã triển khai:

- Tree Navigation, Workspace Tabs và In-page Tabs.
- Tìm kiếm chức năng, breadcrumb và điều hướng.
- Bộ lọc, tìm kiếm, sắp xếp và phân trang.
- Bảng dữ liệu, xem chi tiết và hành động theo dòng.
- Form, validation, lưu, hủy và xác nhận.
- Modal, drawer, wizard và quay lại.
- Biểu đồ, KPI và cập nhật dữ liệu liên quan.
- Loading, empty, error và permission state khi nghiệp vụ yêu cầu.

Không chấp nhận event handler rỗng, nút không có hành vi, modal chỉ có giao diện hoặc `alert()` dùng thay nghiệp vụ.

Hỗ trợ tối thiểu `vi` và `en` theo quy ước dự án:

- Tiếng Việt có dấu, tự nhiên và đúng thuật ngữ.
- Tiếng Anh chính xác về nghiệp vụ.
- Giữ namespace, key và placeholder hiện có nếu đó là chuẩn.
- Không hardcode chuỗi trái quy định.
- Không để thiếu key, key rỗng, `undefined`, `null` hoặc key nội bộ xuất hiện trên giao diện.
- Cấu hình locale cho UI library khi hỗ trợ.
- Đảm bảo đổi ngôn ngữ toàn ứng dụng mà không phá vỡ bố cục.

Sau mỗi màn hình, chạy validator i18n hiện có, đọc lại file dịch và kiểm tra tính tương thích giữa hai locale. Không PASS nếu còn lỗi bắt buộc chưa xử lý.

## 10. UX, RESPONSIVE VÀ KHẢ NĂNG TIẾP CẬN

Kiểm tra chất lượng giao diện ở cấp toàn ứng dụng, không chỉ xác nhận trang có render.

Áp dụng nhất quán design tokens, typography, spacing, màu sắc, kích thước điều khiển và các trạng thái hover/focus/disabled.

Kiểm tra:

- Nội dung dài, bảng rộng và màn hình có nhiều bộ lọc.
- Co giãn cửa sổ và các viewport phù hợp với sản phẩm.
- Nội dung tràn, cuộn lồng nhau và vùng thao tác bị che khuất.
- Bố cục khi đổi ngôn ngữ Việt/Anh.
- Khả năng thao tác bằng bàn phím và focus visibility.
- Nhãn truy cập, độ tương phản và thông báo không chỉ dựa vào màu sắc.
- Modal/drawer có tiêu đề, cách đóng và hành vi focus phù hợp.
- Trạng thái tải, lỗi, dữ liệu rỗng và xác nhận hành động.

Ưu tiên khả năng đọc dữ liệu, phân cấp thông tin và hiệu quả thao tác. Không hy sinh khả năng sử dụng để sao chép hình thức template.

## 11. QUY TRÌNH TRIỂN KHAI VÀ VERTICAL SLICE

Không bắt đầu bằng việc chuyển đổi hàng loạt màn hình. Trước tiên phải kiểm chứng kiến trúc bằng một vertical slice hoàn chỉnh.

### Giai đoạn 1 — Khảo sát và kiểm kê

- Xác minh `MATRIX.md` và danh sách màn hình chính thức.
- Đọc nguồn chuẩn, code hiện có và template Finora.
- Xác định các khoảng trống, xung đột và phụ thuộc.
- Lập bản đồ tích hợp màn hình và các luồng nghiệp vụ có căn cứ.

### Giai đoạn 2 — Thiết kế kiến trúc UI

Xác định Tree Navigation, Workspace Tabs, routing, registry, state, component dùng chung và nguyên tắc trình bày. Ưu tiên tận dụng artifact hiện có, không tạo tài liệu trùng lặp.

### Giai đoạn 3 — Xây dựng vertical slice

Chọn một luồng nghiệp vụ đại diện có căn cứ từ use case hiện có. Luồng này phải đủ để kiểm chứng:

- Application shell theo Finora.
- Tree Navigation.
- Workspace Tabs và In-page Tabs nếu cần.
- Screen registry và routing.
- Một hành trình có điều hướng giữa các màn hình hoặc thành phần liên quan.
- Truyền dữ liệu/ngữ cảnh, duy trì state và quay lại.
- i18n, loading/error/empty states.
- Test và xác minh giao diện thực tế.

Vertical slice phải là phần có thể sử dụng và kiểm thử, không phải demo hình thức.

### Giai đoạn 4 — Xác minh và điều chỉnh

Chạy ứng dụng, kiểm tra build, tương tác, state, routing, i18n và bố cục. Sửa những vấn đề nền tảng trước khi nhân rộng. Không coi việc hoàn thành vertical slice là hoàn thành toàn bộ task.

### Giai đoạn 5 — Triển khai toàn bộ màn hình

Với mỗi Screen ID, thực hiện tuần tự:

`DISCOVER → TRACE SOURCES → DESIGN INTEGRATION → IMPLEMENT VUE → IMPLEMENT INTERACTIONS → TEST → VISUAL VERIFY → DOMAIN VERIFY → READ BACK → UPDATE STATUS → NEXT SCREEN`

Cụ thể:

1. Xác minh mã, nguồn chuẩn và trạng thái.
2. Đọc domain, use case, specification, Wireframe, i18n và data contract liên quan.
3. Xác định hình thức hiển thị, điểm truy cập, dữ liệu, state và hành vi.
4. Triển khai component và tích hợp vào shell, registry, routing hoặc container phù hợp.
5. Hoàn thiện nội dung riêng, i18n và các trạng thái giao diện.
6. Triển khai tương tác thực tế.
7. Chạy test phù hợp chức năng và rủi ro.
8. Xác minh giao diện render thực tế khi môi trường hỗ trợ.
9. Đối chiếu domain, dữ liệu và hành vi.
10. Đọc lại file, kiểm tra import, key i18n và kết quả test.
11. Cập nhật trạng thái cùng bằng chứng.
12. Chuyển sang màn hình tiếp theo.

Không bỏ qua màn hình đã `PASS` hoặc `DONE`; phải kiểm tra và tích hợp chúng theo kiến trúc mới.

Có thể dùng script để phát hiện lỗi cấu trúc hoặc mẫu lỗi lặp lại, nhưng script không thay thế review nghiệp vụ và nghiệm thu từng màn hình.

## 12. KIỂM THỬ VÀ XÁC MINH

Phân biệt rõ các mức xác minh:

- **Structure:** Component, import, registry và route hợp lệ.
- **Build:** Ứng dụng biên dịch thành công.
- **Functional:** Tương tác, validation và state hoạt động đúng.
- **Visual:** Giao diện thực tế phù hợp Finora, Wireframe và responsive.
- **Domain:** Dữ liệu, quy tắc và hành vi đúng nguồn nghiệp vụ.
- **Integration:** Các màn hình hoạt động cùng nhau trong hành trình thực tế.
- **Regression:** Thay đổi không làm hỏng component hoặc màn hình đã hoàn thành.

Sau mỗi màn hình, thực hiện các kiểm tra phù hợp:

- Compile, cú pháp, import và reference.
- Component, composable, store và business logic liên quan.
- i18n và validation.
- Routing và screen registry.
- Tương tác quan trọng, dữ liệu và state.
- Regression của component dùng chung.
- Visual verification và runtime khi môi trường hỗ trợ.

Ngoài test từng màn hình, xác định các hành trình xuyên màn hình từ use case. Với mỗi hành trình quan trọng, kiểm tra điểm bắt đầu, trình tự điều hướng, dữ liệu truyền, kết quả, state, quay lại và xử lý dữ liệu chưa lưu.

Sau khi hoàn thành phạm vi:

1. Chạy build và test suite phù hợp.
2. Chạy validator i18n.
3. Đối chiếu toàn bộ Screen ID với `MATRIX.md`.
4. Xác minh mọi màn hình có mapping và điểm truy cập hợp lệ.
5. Kiểm tra các luồng nghiệp vụ xuyên màn hình.
6. Kiểm tra Tree Navigation, Workspace Tabs, routing và state.
7. Kiểm tra locale và shared components.
8. Kiểm tra runtime/console nếu công cụ hỗ trợ.
9. Ghi rõ các chức năng chưa triển khai và phụ thuộc backend.

Build thành công không đồng nghĩa toàn bộ màn hình đã đạt. Không tuyên bố đã kiểm tra browser hoặc screenshot nếu chỉ đọc code. Nếu môi trường không hỗ trợ một hình thức xác minh, ghi rõ giới hạn và không tuyên bố đã thực hiện.

## 13. GOVERNANCE VÀ QUY TẮC THỰC THI

- Làm việc trực tiếp trong repository hiện tại.
- Chỉ sử dụng một luồng thực thi tuần tự; không để nhiều agent cùng sửa một phạm vi.
- Không dừng ở kế hoạch hoặc báo cáo; phải trực tiếp triển khai.
- Không tạo dự án frontend độc lập.
- Không quét lại toàn repository nhiều lần nếu không có thay đổi liên quan.
- Không xóa code, tài liệu hoặc bằng chứng chưa xác định được vai trò.
- Không tự ý thay đổi domain, công thức đã xác minh hoặc source of truth.
- Tận dụng component, service và workflow hiện có trước khi tạo mới.
- Không tạo tài liệu, checkpoint hoặc workflow trùng lặp.
- Chỉ đánh dấu `PASS` khi có bằng chứng đáp ứng tiêu chí nghiệm thu.
- Nếu bị chặn, ghi rõ nguyên nhân, bằng chứng và phần còn khả thi.

Khi phải lựa chọn giữa tốc độ và chất lượng, ưu tiên:

1. Đúng nghiệp vụ, không làm sai lệch dữ liệu.
2. Đúng cấu trúc thông tin và luồng công việc.
3. Tương tác cốt lõi hoạt động.
4. Nhất quán về giao diện và khả năng sử dụng.
5. Hiệu năng, khả năng bảo trì và tiện ích nâng cao.

Khi gần hết context, hoàn thành màn hình hiện tại hoặc dừng tại ranh giới an toàn. Cập nhật checkpoint theo quy ước dự án, ghi rõ file đã sửa, màn hình hoàn thành, test đã chạy, lỗi còn tồn tại và bước tiếp theo. Phiên sau tiếp tục từ checkpoint, không audit lại từ đầu nếu không có thay đổi ảnh hưởng.

## 14. TIÊU CHÍ NGHIỆM THU CUỐI CÙNG

Chỉ kết luận hoàn thành khi:

- Toàn bộ màn hình chính thức trong `MATRIX.md` đã được xử lý.
- Không màn hình nào bị bỏ sót vì đã trở thành tab, modal, drawer hoặc component con.
- Mỗi Screen ID có mapping, nội dung nghiệp vụ, điểm truy cập và tiêu chí kiểm thử phù hợp.
- Tree Navigation, Workspace Tabs và routing hoạt động thực tế.
- Các luồng nghiệp vụ quan trọng đã được nối và kiểm tra.
- State và ngữ cảnh được giữ theo quy tắc đã xác định.
- Finora được áp dụng nhất quán mà không làm mất đặc thù của Wireframe.
- Domain, use case, calculation specifications và nghiên cứu liên quan được áp dụng vào code hoặc test phù hợp.
- Tương tác, i18n, responsive và khả năng tiếp cận đã được kiểm tra trong phạm vi phù hợp.
- Build, test và validator đã chạy, kết quả thực tế được ghi nhận.
- Màn hình chưa đạt, giới hạn và blocker được công khai.
- `MATRIX.md` và checkpoint phản ánh đúng kết quả.

Không tuyên bố hoàn thành chỉ vì đủ số file Vue, đủ route hoặc validator cấu trúc báo PASS.

## 15. LỆNH BẮT ĐẦU

**Bắt đầu thực thi ngay trong repository hiện tại.**

Thực hiện theo trình tự:

`KHẢO SÁT → KIỂM KÊ MATRIX → PHÂN TÍCH FINORA → LẬP BẢN ĐỒ TÍCH HỢP → THIẾT KẾ UX ARCHITECTURE → XÂY DỰNG VERTICAL SLICE → XÁC MINH NỀN TẢNG → TRIỂN KHAI TỪNG MÀN HÌNH → KẾT NỐI LUỒNG NGHIỆP VỤ → TEST → VISUAL VERIFY → DOMAIN VERIFY → CẬP NHẬT TRẠNG THÁI`

Tiếp tục cho đến hết phạm vi có thể triển khai. Không dừng lại sau khi tạo kế hoạch hoặc hoàn thành một vài màn hình.

Báo cáo cuối ngắn gọn, nêu:

- Tổng số Screen ID chính thức.
- Số màn hình đã triển khai, tích hợp và xác minh.
- Số màn hình còn tồn đọng cùng nguyên nhân.
- Kết quả build, test, i18n và runtime.
- Kết quả kiểm tra Tree Navigation, Workspace Tabs và luồng nghiệp vụ.
- Các giới hạn hoặc phụ thuộc backend.
- Vị trí checkpoint và bước tiếp theo nếu chưa hoàn tất.

**Nguyên tắc cuối cùng: Xây dựng một ứng dụng tài chính thống nhất, trong đó mọi màn hình đều có vai trò rõ ràng, mọi tương tác cốt lõi đều có hành vi thực tế, mọi quy tắc nghiệp vụ đều có nguồn căn cứ và mọi kết luận nghiệm thu đều có bằng chứng.**
