# FINORA T11 — MASTER EXECUTION MANDATE
## DOMAIN-FIRST SPEC CORRECTION + NAVIGATION ARCHITECTURE + FINANCIAL DESIGN SYSTEM + FULL VUE IMPLEMENTATION + INTERACTION VERIFICATION

**CHẾ ĐỘ: THỰC THI LIÊN TỤC — KHÔNG DỪNG Ở KIỂM TOÁN, KẾ HOẠCH, TODO HOẶC BÁO CÁO.**

Bạn đang trực tiếp thực hiện T11 trong dự án Finora:

`C:\Users\PC\Documents\AI_project\uk_financial_app`

Phạm vi chính:

- Domain, kiến trúc, research và SPEC: `.claude\screens`
- Vue prototype: `.claude\screens\prototype`
- STEP-3/T11 artifacts và log: dùng cấu trúc `.claude\step3` hoặc vị trí đã được dự án quy định.
- Master TODO: cập nhật file hiện có, không tự tạo thêm một hệ thống theo dõi song song.

Mục tiêu không phải làm cho báo cáo trông hoàn chỉnh. Mục tiêu là **sửa đúng domain, hoàn thiện điều hướng, thiết lập hệ thống thiết kế tài chính thống nhất, triển khai giao diện thực sự, nối các tương tác và kiểm chứng bằng bằng chứng có thể truy xuất.**

---

# PHẦN 1 — NGUYÊN TẮC THỰC THI BẮT BUỘC

## 1.1. Triển khai trước, báo cáo sau

Phải làm việc theo chu trình:

1. Đọc trạng thái thực tế của phạm vi sắp làm.
2. Xác định sai lệch cụ thể giữa Domain, SPEC, navigation, Vue, TypeScript, CSS, i18n và test.
3. Sửa trực tiếp những thành phần bị sai.
4. Chạy kiểm chứng phù hợp.
5. Cập nhật Master TODO hiện có bằng kết quả thực tế.
6. Chuyển sang hạng mục tiếp theo chưa hoàn thành.

Không được kết thúc một hạng mục chỉ bằng:
- Danh sách vấn đề.
- Kế hoạch triển khai.
- Báo cáo kiểm toán.
- TODO mới.
- Một file hướng dẫn kiến trúc.
- CSS thay đổi màu sắc nhưng không sửa cấu trúc.
- Các lệnh log chạy lặp đi lặp lại mà không tạo ra thay đổi sản phẩm.
- Trạng thái PASS không có bằng chứng.

**Không được dùng việc rà soát lặp lại làm vật thay thế cho việc sửa code.**

Nếu phát hiện vấn đề, hãy sửa ngay trong phạm vi được phép. Chỉ dừng khi có blocker thực sự, thiếu dữ liệu không thể suy ra có căn cứ, hoặc có nguy cơ phá hủy dữ liệu/công việc hiện có.

## 1.2. Không phá hủy công việc trước đó

Trước khi sửa:

- Kiểm tra Git status, diff và các thay đổi đang có.
- Đọc Master TODO, báo cáo gần nhất và trạng thái thực tế của file liên quan.
- Không reset, revert, overwrite hoặc xóa thay đổi chưa được xác minh là có thể loại bỏ.
- Không dựng lại toàn bộ hệ thống nếu có thể sửa từng phần.
- Không xóa artifact hoặc thư mục chỉ vì tên gọi có vẻ dư thừa.
- Không tạo thêm bản sao của TODO, report, registry, design token hoặc navigation map khi dự án đã có nguồn chuẩn.

Nếu có mâu thuẫn giữa báo cáo và code, **code và bằng chứng chạy thực tế phải được kiểm tra lại**. Không mặc định báo cáo trước đó là đúng.

## 1.3. Phạm vi thay đổi

Ưu tiên thay đổi trong:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\prototype`

Được phép sửa SPEC và tài liệu domain liên quan trong `.claude\screens` khi có bằng chứng cho thấy nội dung hiện tại sai hoặc thiếu so với domain.

Được phép sửa registry, router, context contract, design system, i18n, test và các nguồn dùng chung khác khi cần để triển khai đúng chức năng, nhưng phải:

- Xác định rõ file nguồn chuẩn.
- Giữ tương thích với kiến trúc hiện tại.
- Kiểm tra ảnh hưởng lan truyền.
- Không chỉnh sửa ngoài phạm vi chỉ vì thuận tiện.
- Không di chuyển hoặc tái cấu trúc hàng loạt file nếu không cần thiết.

Nếu một thay đổi ngoài `.claude` thực sự bắt buộc, hãy xác định lý do và phạm vi tối thiểu trước khi thực hiện; không âm thầm mở rộng phạm vi.

---

# PHẦN 2 — THỨ TỰ ƯU TIÊN VÀ PHÂN ĐỊNH NGUỒN CHUẨN

## 2.1. Thứ tự thẩm quyền

Sử dụng nguồn có thẩm quyền phù hợp cho từng loại quyết định:

1. **DOMAIN / ARCHITECTURE:** ranh giới nghiệp vụ, bounded context, quy tắc nghiệp vụ, ownership và quan hệ giữa các domain.
2. **Entity Research / Entity Model / Data / Calculation / Analytics:** khái niệm, dữ liệu, nguồn gốc dữ liệu, thuật toán và ý nghĩa tài chính.
3. **SPEC.md:** use case, hành vi màn hình, layout theo nghiệp vụ, binding, trạng thái và navigation contract.
4. **SCREEN_DESIGN_LANGUAGE.md:** SDL-A…I và R01–R47 theo nội dung thực tế của file; đây là nguồn chuẩn về ngôn ngữ thiết kế màn hình.
5. **uk-design:** quy chuẩn trình bày và design system, không được tự ý thay đổi nghĩa nghiệp vụ.
6. **Screen registry / router / context contract:** đăng ký màn hình, quan hệ cha-con, route, tham số và điều hướng.
7. **Vue / TypeScript / CSS / i18n / tests:** triển khai thực tế và bằng chứng hành vi.
8. **Master TODO / logs / reports:** theo dõi tiến độ, không phải nguồn chứng minh duy nhất rằng chức năng đã hoạt động.

Không để Vue hiện tại tự trở thành nguồn định nghĩa nghiệp vụ khi nó mâu thuẫn với Domain hoặc SPEC đã được xác minh.

Nếu nguồn chuẩn có mâu thuẫn:
- Xác định chính xác mâu thuẫn.
- Kiểm tra bằng chứng gốc.
- Sửa nguồn sai ở phạm vi tối thiểu.
- Cập nhật những thành phần phụ thuộc.
- Không tự bịa ra quy tắc để ép các nguồn trông có vẻ nhất quán.

## 2.2. Phân biệt hệ thống nghiệp vụ

Phải duy trì ranh giới rõ ràng giữa:

**Investment Portfolio Management**
- ANL
- ORD
- PFL
- SEC

**Corporate Financial Management**
- ACC
- APA
- CAS
- CFN
- TAX

**Shared Platform và các năng lực dùng chung**
- DAT
- FRM
- GOV
- HOM
- SET
- SYS
- TSX
- UID

Đây là định hướng ban đầu, cần xác minh với kiến trúc và registry hiện hành. Không được phân loại một màn hình chỉ dựa trên `SUBSYSTEM_OWNER`.

Phân biệt rõ:
- Domain sở hữu nghiệp vụ.
- Subsystem tổ chức chức năng.
- Capability được nhiều domain sử dụng.
- Screen sở hữu use case.
- Screen cha và screen con.
- Screen điều hướng trực tiếp và screen chỉ mở theo ngữ cảnh.

Không gộp hai hệ thống tài chính thành một luồng nghiệp vụ chung chỉ vì chúng dùng chung bảng, công thức, quyền, localization hoặc UI component.

---

# PHẦN 3 — KIỂM KÊ THỰC TẾ CÓ MỤC TIÊU

## 3.1. Không kiểm kê lại toàn bộ dự án vô ích

Không chạy lại toàn bộ inventory chỉ để tạo thêm báo cáo.

Chỉ kiểm tra các file, screen, registry và test liên quan đến lát công việc sắp triển khai. Khi cần kiểm tra tác động toàn cục, sử dụng kết quả inventory đã có và chỉ cập nhật phần đã thay đổi.

Trước khi chỉnh sửa một màn hình, phải xác định được tối thiểu:

- Screen ID và variant.
- Domain hoặc capability liên quan.
- SPEC.md hiện hành.
- Vue entry/component.
- TypeScript, CSS và i18n liên quan.
- Registry và router.
- Quan hệ cha-con và context contract.
- Test hoặc validator có liên quan.
- Trạng thái thực tế trong Master TODO.

## 3.2. Phân biệt màn hình và variant

Không coi một Screen ID là một đơn vị triển khai duy nhất nếu nó có nhiều variant.

Theo dõi riêng:
- Screen ID.
- Variant A/B/C/D hoặc các variant thực tế.
- Route.
- Modal/drawer/page tương ứng.
- Trạng thái implementation.
- Trạng thái verification.

Không đánh dấu toàn bộ một screen hoàn thành khi chỉ mới sửa một variant.

Không giả định mọi variant là modal hoặc mọi variant đều là route độc lập. Xác minh theo Domain, SPEC, registry, router và context contract.

---

# PHẦN 4 — SỬA DOMAIN VÀ SPEC TRƯỚC KHI ÉP GIAO DIỆN

## 4.1. Quy trình quyết định SPEC

Với mỗi screen:

1. Đối chiếu use case với Domain.
2. Kiểm tra entity, DTO, data source và binding.
3. Kiểm tra thuật toán, công thức hoặc analytics nếu có.
4. Kiểm tra layout, navigation và interaction contract.
5. Kiểm tra trạng thái loading, empty, error, success, disabled và permission.
6. Kiểm tra i18n.
7. Xác định SPEC đúng, sai hay chưa đủ căn cứ.

Nếu SPEC đã chính xác và đầy đủ, giữ nguyên, không viết lại chỉ để tạo diff.

Nếu SPEC sai hoặc thiếu, sửa SPEC trước hoặc đồng thời với implementation theo đúng thứ tự phụ thuộc. Không tiếp tục xây UI dựa trên một hợp đồng đã biết là sai.

## 4.2. Yêu cầu đối với SPEC.md

SPEC phải giữ đúng cấu trúc chuẩn hiện hành của dự án, bao gồm các mục bắt buộc đã được quy định. Kiểm tra đầy đủ các nội dung sau khi áp dụng cho từng màn hình:

- Mục tiêu nghiệp vụ và actor.
- Use case và acceptance criteria.
- Screen ID, variant và quan hệ với screen khác.
- SDL wireframe tại §4.3 khi thuộc cấu trúc SPEC hiện hành; phải sử dụng SDL glyphs và phản ánh bố cục thực tế.
- Tabs và nested tabs.
- Toolbar, filter, query, sorting, pagination và data area.
- Nút hành động và các liên kết điều hướng.
- Modal, dialog, drawer, picker hoặc page transition.
- Entity, DTO, field binding và nguồn dữ liệu.
- Công thức, algorithm và calculation provenance nếu có.
- Context contract, required parameters, inherited parameters và restore behavior.
- Trạng thái loading, empty, error, success, permission và validation.
- i18n keys.
- Quy tắc keyboard/accessibility khi phù hợp với hệ thống.
- Acceptance criteria và bằng chứng kiểm chứng.

Nếu dự án quy định 14 section hoặc các mục đánh số cố định, phải giữ cấu trúc đó. Không tự ý thay đổi schema SPEC vì muốn rút ngắn công việc.

Wireframe phải mô tả đúng màn hình thực tế, bao gồm những phần quan trọng như:
- Vị trí navigation.
- Các vùng nội dung.
- Tabs.
- Bộ lọc.
- Bảng và cột.
- Actions.
- Modal/drawer.
- Quan hệ giữa màn hình cha và con.
- Trạng thái sau khi người dùng tương tác.

Không dùng wireframe sơ sài để hợp thức hóa một UI không phù hợp với nghiệp vụ.

---

# PHẦN 5 — TÁI THIẾT KẾ NAVIGATION TOÀN HỆ THỐNG

**Navigation là một hạng mục implementation bắt buộc của T11, không phải một ghi chú hoặc cải tiến tùy chọn.**

## 5.1. Xây dựng mô hình điều hướng có ngữ cảnh

Kiểm tra và triển khai nhất quán các loại quan hệ thực tế:

- Main navigation entry.
- Parent screen.
- Direct child screen.
- Nested child screen.
- Cross-link giữa các màn hình.
- Modal child.
- Drawer child.
- Contextual action.
- Return/back navigation.
- Screen được mở từ một bản ghi hoặc một nghiệp vụ cụ thể.

Quan hệ không nhất thiết là một cây đơn giản. Một screen có thể được truy cập từ nhiều screen khác theo các ngữ cảnh khác nhau, nhưng không vì vậy mà xuất hiện lặp lại trong sidebar.

Ví dụ minh họa về cấu trúc:

- Screen A là điểm vào nghiệp vụ.
- Screen A có link đến B, C, D.
- B có thể có các screen con.
- C có thể là screen con của B trong một use case, đồng thời có cross-link từ A trong một use case khác.
- Một screen chi tiết có thể được mở thành modal trên screen cha, thay vì trở thành mục menu chính.

Đây là ví dụ cấu trúc, không phải quy tắc gán quan hệ cho từng screen. Quan hệ thực tế phải được xác minh từ Domain và SPEC.

## 5.2. Sidebar và menu

Phải sửa menu và sidebar thực tế để:

- Chỉ hiển thị các điểm vào nghiệp vụ phù hợp.
- Không đưa mọi child variant vào main navigation.
- Không làm trùng các mục menu chỉ vì có nhiều route.
- Phân biệt nhóm chức năng của Investment Portfolio Management, Corporate Financial Management và Shared Platform.
- Có nhãn nghiệp vụ dễ hiểu, không phơi bày mã kỹ thuật một cách không cần thiết.
- Hiển thị active state đúng theo screen và ngữ cảnh.
- Hỗ trợ nested navigation khi kiến trúc hiện tại yêu cầu.
- Giữ trạng thái menu hợp lý khi chuyển màn hình.
- Không làm mất context khi điều hướng giữa các subsystem.

Không chỉ sửa metadata trong registry rồi tuyên bố navigation đã hoàn thành. Sidebar, menu, route và các liên kết trong giao diện phải thực sự hoạt động.

## 5.3. Screen registry, router và context contract

Đối chiếu và triển khai nhất quán các trường tương đương với:

- `parentScreen`
- `isMainEntry`
- `navigationRelationship`
- `contextContract`
- `inherits`
- `requiredParams`
- `restoreOnBack`

Tên trường cuối cùng phải tuân theo schema thực tế của dự án. Không tạo hệ thống trường mới trùng lặp nếu registry hiện có đã hỗ trợ cùng chức năng.

Mỗi chuyển màn hình phải xác định rõ:
- Đích đến.
- Kiểu mở: page, modal, drawer hoặc hình thức khác.
- Tham số bắt buộc.
- Context được kế thừa.
- Bản ghi hoặc đối tượng nghiệp vụ đang thao tác.
- Cách quay lại.
- Trạng thái cha cần khôi phục.
- Active navigation sau khi chuyển.

Không để một nút chuyển trang chỉ đổi URL nhưng mất portfolio, security, transaction, period, filter hoặc bản ghi hiện tại khi các thông tin đó cần thiết cho use case.

## 5.4. Kiểm chứng navigation

Kiểm tra các luồng thực tế:
- Main entry → child.
- Parent → nested child.
- Cross-link giữa hai screen.
- Mở modal/drawer từ screen cha.
- Đóng modal và giữ trạng thái screen cha.
- Quay lại sau khi mở page con.
- Chuyển locale mà không mất route/context.
- Truy cập trực tiếp route có tham số bắt buộc.
- Xử lý thiếu hoặc sai tham số.
- Active menu và breadcrumb phù hợp.
- Không xuất hiện child screen không đúng trong sidebar.
- Không có link trỏ tới route không tồn tại.

Tạo hoặc cập nhật test phù hợp với kiến trúc hiện có. Nếu một luồng chưa thể kiểm chứng tự động, phải ghi rõ bằng chứng và giới hạn.

---

# PHẦN 6 — QUY TẮC ROW CLICK VÀ MODAL/DRAWER

**Lỗi click một row nhưng tạo thêm một div inline thay vì mở modal đúng hợp đồng phải được xử lý như lỗi chức năng, không phải lỗi thẩm mỹ.**

## 6.1. Xác định đúng hành vi trước khi triển khai

Với từng bảng hoặc danh sách, xác minh row click có ý nghĩa gì:

- Mở modal chi tiết.
- Mở drawer.
- Điều hướng sang page detail.
- Chọn bản ghi.
- Mở inline expansion.
- Không có hành động khi click row; chỉ action button mới mở chi tiết.

Không mặc định mọi row đều phải mở modal. Quyết định phải có căn cứ từ Domain, SPEC, SDL và context contract.

Tuy nhiên, nếu hợp đồng quy định modal thì **phải triển khai modal thực sự**, không thay bằng một `<div>` chi tiết được append vào bảng hoặc nội dung inline không đúng thiết kế.

## 6.2. Modal contract

Khi SPEC quy định modal, implementation phải bảo đảm:

- Modal có container và cấu trúc component phù hợp.
- Có backdrop hoặc cơ chế phân lớp phù hợp với design system.
- Có tiêu đề và nội dung theo nghiệp vụ.
- Có kích thước, chiều rộng, chiều cao và scroll behavior phù hợp.
- Có close button hoạt động.
- Đóng bằng Escape/backdrop nếu đó là quy ước được hỗ trợ và không gây mất dữ liệu ngoài ý muốn.
- Xử lý xác nhận khi đóng nếu form có thay đổi chưa lưu và domain yêu cầu.
- Không bị che dưới sidebar, header, sticky toolbar hoặc dropdown.
- Không tạo scroll kép khó sử dụng.
- Không để modal tràn khỏi viewport.
- Truyền đúng record ID và context.
- Loading/error/empty state trong modal hoạt động đúng.
- Các nút Save, Cancel, Delete, Apply hoặc actions khác thực hiện đúng contract.
- Khi đóng modal, screen cha giữ đúng filter, sorting, pagination, selection và dữ liệu chưa bị thay đổi trái ý muốn.
- Không còn nội dung detail inline ngoài ý muốn.
- Không mở nhiều modal trùng lặp do event bubbling.
- Không để row click và button click kích hoạt hai hành động cùng lúc.
- Dữ liệu cũ không bị hiển thị nhầm khi mở một bản ghi khác.

Nếu project đã có Modal/Drawer primitive, phải tái sử dụng hoặc sửa primitive đó. Không tạo một modal framework song song chỉ để xử lý một màn hình.

## 6.3. Kiểm thử row và modal

Mỗi loại hành vi cần có bằng chứng kiểm thử thích hợp:

1. Click row hoặc action button.
2. Xác nhận đúng kiểu mở theo SPEC.
3. Xác nhận đúng record và context.
4. Xác nhận không có inline detail ngoài ý muốn.
5. Đóng modal/drawer.
6. Xác nhận trạng thái cha được giữ.
7. Mở bản ghi khác và xác nhận không rò dữ liệu bản ghi trước.
8. Kiểm tra loading, empty, error và validation khi có liên quan.
9. Kiểm tra các nút bên trong modal.
10. Kiểm tra layout khi viewport nhỏ hơn nếu UI phải hỗ trợ.

Không đánh dấu PASS chỉ vì modal hiển thị được. Phải kiểm tra hành vi và trạng thái.

---

# PHẦN 7 — XÂY DỰNG VÀ ÁP DỤNG FINANCIAL DESIGN SYSTEM

## 7.1. Vấn đề cần giải quyết

Finora không được trông như một tập hợp các trang CRUD rời rạc, các card giống nhau hoặc các màn hình đổi màu nhưng không đổi cấu trúc.

T11 phải tạo ra một hệ thống trình bày nhất quán giữa các màn hình tài chính, trong đó:
- Cùng một loại component có hành vi và hình thức nhất quán.
- Mỗi loại nghiệp vụ có bố cục phù hợp.
- Bảng dữ liệu, chỉ số, bộ lọc và actions có thứ bậc rõ ràng.
- Modal/drawer và navigation có contract thống nhất.
- Mật độ thông tin phù hợp với công việc tài chính.
- Các màn hình khác nhau vẫn có bản sắc nghiệp vụ riêng.

## 7.2. Audit và tái sử dụng design system hiện có

Trước khi tạo component mới, tìm và kiểm tra:
- Design tokens.
- CSS variables.
- Typography.
- Spacing scale.
- Color palette.
- Border, radius, shadow.
- Button/input/select primitives.
- Table primitives.
- Tabs.
- Modal/drawer.
- Toast/alert.
- Empty/loading/error states.
- Layout shells.
- Navigation components.

Nếu đã có design system, hãy sửa và mở rộng hệ thống đó. Không tạo thêm một bộ token hoặc component library song song.

Nếu thiếu nền tảng quan trọng, bổ sung vào đúng nguồn chuẩn, sau đó chuyển các màn hình liên quan sang dùng hệ thống mới.

## 7.3. Các lớp thiết kế phải được triển khai đồng bộ

### Lớp A — Global shell

Bao gồm:
- Application frame.
- Sidebar và navigation.
- Header.
- Breadcrumb hoặc context indicator khi cần.
- Main content area.
- Page title/action area.
- Responsive behavior.
- Global overlay và notification layer.

### Lớp B — Financial interaction primitives

Bao gồm:
- Buttons và action groups.
- Inputs, selects, date pickers.
- Search/query controls.
- Filters.
- Tabs và nested tabs.
- Data tables.
- Numeric and monetary fields.
- Status indicators.
- Modal/drawer.
- Confirmation dialogs.
- Toast/alerts.
- Loading, empty, error và permission states.

### Lớp C — Business layout patterns

Không sử dụng một `FinancialPageLayout` duy nhất để ép mọi màn hình vào cùng cấu trúc.

Thiết kế và tái sử dụng các pattern phù hợp, chẳng hạn:

- Transaction entry.
- Master-detail.
- Security detail.
- Portfolio overview và portfolio analytics.
- Financial statement analysis.
- Reporting và comparison.
- Formula/calculation workbench.
- Data management.
- System operations.
- Settings/configuration.
- Governance/permissions.

Đây là nhóm pattern tham khảo. Chỉ triển khai pattern có căn cứ trong các screen thực tế.

### Lớp D — Screen-specific composition

Mỗi màn hình phải sắp xếp các thành phần theo use case cụ thể, không chỉ thay tiêu đề và dữ liệu trong một template chung.

## 7.4. Quy chuẩn trình bày tài chính

Áp dụng nhất quán các nguyên tắc sau:

- Page title thể hiện tên nghiệp vụ; không lặp mã kỹ thuật như `ORD-001 — Mua VN` nếu mã không có mục đích nghiệp vụ rõ ràng.
- Mã screen có thể dùng trong debug, developer metadata hoặc khu vực thích hợp, không nên chiếm vị trí tiêu đề chính cho người dùng cuối.
- Tách rõ page heading, primary actions, filters/query và data area.
- Không đặt nút hành động, bộ lọc và thông tin dữ liệu lẫn lộn trong cùng một khối không có thứ bậc.
- Bảng phải dễ đọc, có header rõ, căn chỉnh cột hợp lý và hỗ trợ mật độ dữ liệu phù hợp.
- Số tiền, tỷ lệ %, ngày tháng, đơn vị và số âm phải được định dạng nhất quán.
- Các cột số liệu cần alignment phù hợp, thông thường căn phải đối với số liệu tài chính.
- Màu sắc chỉ có ý nghĩa khi được quy định rõ, không dùng màu trang trí tùy tiện.
- Không dùng card cho mọi dữ liệu; bảng, form, split view hoặc summary strip có thể phù hợp hơn.
- Chart chỉ xuất hiện khi giúp trả lời câu hỏi nghiệp vụ.
- Không làm giảm khả năng đọc dữ liệu để đổi lấy giao diện trang trí.
- Không hiển thị dữ liệu mock như dữ liệu thực.
- Không dùng các khối placeholder để giả vờ một chức năng đã được triển khai.
- Không nhồi quá nhiều khoảng trống hoặc tạo giao diện quá thưa làm giảm mật độ thông tin.
- Responsive phải bảo đảm người dùng vẫn thao tác được; không chỉ thu nhỏ desktop layout.

## 7.5. Điều kiện hoàn thành design system

Không coi design system hoàn thành khi chỉ:
- Đổi màu nền.
- Đổi font.
- Thêm shadow.
- Đổi border radius.
- Tạo thêm CSS variables nhưng không dùng.
- Chỉ sửa một screen mẫu.
- Viết tài liệu mà không cập nhật Vue.

Phải có:
1. Nguồn chuẩn của design system được xác định.
2. Component/pattern thực sự được dùng.
3. Các màn hình trong phạm vi được chuyển đổi.
4. Modal, table, navigation, forms và state được trình bày nhất quán.
5. Kiểm tra các trường hợp tương tác và viewport.
6. Không tạo ra một hệ thống CSS chồng chéo mới.

---

# PHẦN 8 — PHẠM VI BẮT BUỘC: SETTING, SYSTEM VÀ DATA

**Setting, System và Data là phạm vi bắt buộc của T11. Không được bỏ qua, không được chỉ kiểm tra tổng quan và không được tuyên bố hoàn thành khi các màn hình của các nhóm này vẫn giữ giao diện cũ hoặc chưa có tương tác.**

## 8.1. Kiểm kê từng màn hình trong ba nhóm

Dựa trên registry và file thực tế để xác định toàn bộ screen ID, variant và route thuộc:

- SET — Settings.
- SYS — System.
- DAT — Data.

Không tự suy ra danh sách từ tên thư mục hoặc `SUBSYSTEM_OWNER` duy nhất. Kiểm tra cả ownership, capability và use case.

Lập trạng thái theo từng screen/variant trong Master TODO hiện có.

Mỗi mục phải có:
- Screen ID/variant.
- SPEC status.
- Layout/pattern.
- Navigation status.
- Interaction status.
- i18n status.
- Verification status.
- Blocker cụ thể nếu có.

## 8.2. SET — Settings

Đối với từng màn hình Settings thực tế, xác minh và triển khai những phần phù hợp với domain:

- Phân nhóm cài đặt.
- Thông tin người dùng hoặc profile nếu thuộc phạm vi.
- Preferences.
- Locale và định dạng.
- Display/appearance nếu được hỗ trợ.
- Notification preferences.
- Security/session/2FA nếu thuộc screen đó.
- Form validation.
- Save, cancel, reset và confirmation.
- Trạng thái đã lưu/chưa lưu.
- Feedback khi lưu thành công hoặc thất bại.
- Navigation giữa các nhóm setting.

Không nhồi toàn bộ setting vào một form dài hoặc một tập card đồng nhất nếu use case yêu cầu nhóm cấu hình khác nhau.

Không tuyên bố chức năng bảo mật hoạt động thật khi prototype chỉ có mock. Phải ghi rõ trạng thái và giới hạn.

## 8.3. SYS — System

Với từng màn hình System thực tế, xác định đúng nghiệp vụ quản trị/vận hành của màn hình.

Các pattern có thể cần gồm:
- System status.
- Service/job/task monitoring.
- Session hoặc access management.
- Configuration.
- Operational logs.
- Error/recovery workflow.
- Confirmation cho hành động rủi ro.
- Chi tiết một record qua modal/drawer/page.
- Empty, loading, error và permission states.

Chỉ triển khai chức năng phù hợp với Domain và SPEC. Không bịa thêm endpoint, service, trạng thái hệ thống hoặc thao tác vận hành.

Các hành động nhạy cảm như xóa, revoke, restart, reset hoặc thay đổi cấu hình phải có confirmation và feedback phù hợp khi nghiệp vụ yêu cầu.

## 8.4. DAT — Data

Với từng màn hình Data thực tế, xác định vai trò cụ thể: quản lý nguồn dữ liệu, import, mapping, validation, freshness, data quality, provenance hoặc quy trình liên quan khác.

Không coi Data chỉ là một bảng CRUD.

Bố cục phải làm rõ:
- Nguồn dữ liệu và trạng thái nguồn.
- Bộ lọc và query.
- Data preview hoặc bảng kết quả.
- Trạng thái import/processing nếu thuộc use case.
- Validation errors và cách xử lý.
- Data freshness hoặc provenance khi có căn cứ.
- Detail view theo hợp đồng modal/drawer/page.
- Hành động cho phép người dùng thực hiện.
- Phân biệt dữ liệu thật, mock và dữ liệu chưa xác minh.

Không tự tạo kết nối dữ liệu hoặc giả vờ import thành công khi không có backend thật.

## 8.5. Điều kiện hoàn thành SET/SYS/DAT

Không đánh dấu hoàn thành một nhóm chỉ vì:
- Sidebar đã có mục.
- Một màn hình đại diện đã đẹp.
- Tên màn hình đã có trong registry.
- Mọi màn hình dùng chung một template.
- Các nút có hover effect.
- Test tổng thể chạy được nhưng không kiểm tra các luồng liên quan.

Phải kiểm tra từng screen/variant trong phạm vi và triển khai đủ các phần đã được xác định là cần thiết theo Domain/SPEC.

---

# PHẦN 9 — CÁC NHÓM NGHIỆP VỤ TÀI CHÍNH CÒN LẠI

Không để việc tập trung vào SET/SYS/DAT làm mất các hạng mục nghiệp vụ cốt lõi khác.

Kiểm tra và sửa các nhóm screen theo trạng thái thực tế, bao gồm:
- PFL — Portfolio.
- ANL — Analytics.
- ORD — Orders/Transactions theo Domain.
- SEC — Securities.
- APA — Accounts Payable/Receivable theo Domain.
- CFN — Corporate Finance.
- CAS — Cash.
- ACC — Accounting.
- TAX — Tax.
- TSX — Time-series hoặc các chức năng tương ứng theo Domain.
- FRM — Formula/Calculation nếu thuộc kiến trúc thực tế.
- GOV, UID, HOM và các screen Shared Platform khác.

Không tự gán ý nghĩa nghiệp vụ cho acronym khi chưa xác minh. Danh sách này là phạm vi rà soát dựa trên hệ thống hiện có, không thay thế Domain.

## 9.1. Thứ tự ưu tiên

Dùng thứ tự ưu tiên sau làm mặc định, nhưng kiểm tra trạng thái thực tế trước khi tiếp tục:

1. Khôi phục và hoàn thiện navigation contract cùng financial design system nền tảng.
2. Xử lý các lỗi điều hướng và row/modal đã được xác nhận.
3. PFL-001A → PFL-002A và các variant/liên kết liên quan nếu chưa hoàn thành.
4. Các screen PFL liên quan đến workflow đang triển khai.
5. ANL-001 và ANL-002.
6. APA-002, APA-003, APA-101.
7. CFN-002 và CFN-003.
8. CAS-001, CAS-002, CAS-003.
9. ACC-001.
10. Các variant PFL còn lại.
11. TSX-001.
12. Tất cả screen/variant SET, SYS và DAT còn chưa hoàn thành.
13. FRM, GOV, UID, HOM và các nhóm còn lại theo dependency và mức độ rủi ro.

Thứ tự này không cho phép bỏ qua SET/SYS/DAT. Nếu một blocker ở navigation, modal primitive hoặc design system đang ảnh hưởng nhiều screen, ưu tiên sửa nền tảng trước để tránh lặp lỗi.

Không bắt đầu lại từ đầu nếu những phần đã được thực hiện đúng. Tiếp tục từ trạng thái thực tế.

---

# PHẦN 10 — TRIỂN KHAI VUE, TYPESCRIPT VÀ CSS THỰC SỰ

## 10.1. Không dừng ở SPEC

Sau khi xác định SPEC đúng, phải đối chiếu với prototype.

Nếu Vue khác SPEC hoặc không đáp ứng use case:
- Sửa Vue.
- Sửa TypeScript.
- Sửa CSS.
- Nối các event và action.
- Cập nhật i18n.
- Cập nhật test.
- Chạy kiểm chứng.

Không được dùng câu “SPEC đã đúng” để biện minh cho việc giữ nguyên Vue sai.

## 10.2. Quy ước file

Tôn trọng quy ước hiện hành của dự án. Với Vue prototype, duy trì cấu trúc và naming convention đang được yêu cầu, ví dụ:

- `index.vue` cho component entry khi dự án dùng convention này.
- File TypeScript và CSS giữ Screen ID cùng variant theo convention, ví dụ `gov001.a.ts`, `gov001.a.css`.
- Không chuyển sang dạng tên khác như `gov001a.vue` nếu trái quy ước đã thống nhất.

Trước khi đổi tên hoặc tách file, kiểm tra import, route, registry và test phụ thuộc.

## 10.3. TypeScript

- Khai báo kiểu rõ ràng cho state, props, event, function parameter và return value.
- Tránh `any`; chỉ dùng fallback khi có lý do cụ thể, được giới hạn và có giải thích.
- Không dùng `@ts-ignore` để che lỗi.
- Không ép kiểu để làm mất lỗi dữ liệu.
- Giữ type của entity/DTO nhất quán với contract.
- Xử lý trường hợp null, undefined, empty và loading rõ ràng.
- Không tạo interface trùng lặp nếu đã có kiểu chuẩn.
- Không dùng mock object thiếu field nhưng vẫn giả định đó là entity đầy đủ.

## 10.4. CSS

- Ưu tiên design tokens và shared primitives.
- Hạn chế selector toàn cục có thể phá các màn hình khác.
- Không lạm dụng `!important`.
- Không thêm nhiều override chồng lên CSS cũ mà không xử lý nguyên nhân.
- Kiểm tra specificity, stacking context và overflow.
- Đặc biệt kiểm tra modal/backdrop, sticky header, table scroll, dropdown, sidebar và nested containers.
- Không thêm style chỉ để làm đẹp mà bỏ qua khả năng sử dụng.
- Không sao chép toàn bộ stylesheet sang mỗi screen nếu pattern dùng chung phù hợp.

---

# PHẦN 11 — INTERACTION CONTRACT: KHÔNG CÓ NÚT GIẢ

Mọi control hiển thị cho người dùng phải có hành vi rõ ràng.

Kiểm tra tất cả:
- Buttons.
- Row click.
- Tabs.
- Nested tabs.
- Links.
- Search.
- Filters.
- Sorting.
- Pagination.
- Date pickers.
- Selects.
- Dropdowns.
- Modal/drawer open/close.
- Form submit.
- Save/cancel/reset.
- Confirmation dialogs.
- Toasts.
- Context menus.
- Expand/collapse.
- Breadcrumb/back.
- Locale switching.
- Import/export nếu được hỗ trợ.
- Keyboard interaction khi phù hợp.

Với mỗi control:
1. Xác định mục đích nghiệp vụ.
2. Xác định event.
3. Xác định state đầu vào.
4. Xác định state hoặc kết quả đầu ra.
5. Xác định loading/error/success behavior nếu cần.
6. Kiểm tra tương tác với các control khác.

Không được coi một control là hoạt động chỉ vì:
- Có click handler.
- Đổi màu khi click.
- Đổi active class.
- Đóng modal mà không lưu dữ liệu theo contract.
- Hiện toast thành công dù thao tác thất bại.
- Thay đổi local state nhưng không cập nhật vùng dữ liệu cần thiết.
- Điều hướng tới route sai hoặc không truyền context.

Nếu prototype chưa có backend:
- Triển khai hành vi mock trong phạm vi phù hợp.
- Ghi rõ mock state và giới hạn.
- Không giả vờ API đã chạy.
- Không giả vờ dữ liệu đã được lưu bền vững.
- Không tạo domain rule, endpoint hoặc data catalog không có bằng chứng.

---

# PHẦN 12 — I18N TOÀN DIỆN

## 12.1. Nguyên tắc

Tiếng Việt và tiếng Anh phải là hai bản ngôn ngữ tự nhiên, đúng ngữ cảnh tài chính, không phải dịch máy từng từ.

Tiếng Việt:
- Dùng thuật ngữ tài chính chính xác và nhất quán.
- Không trộn tiếng Anh tùy tiện nếu đã có thuật ngữ phù hợp.
- Tránh câu chữ kỹ thuật lộ ra giao diện người dùng.

Tiếng Anh:
- Tự nhiên, đúng nghiệp vụ.
- Không dịch nguyên văn từ tiếng Việt theo cấu trúc câu thiếu tự nhiên.

## 12.2. Phạm vi kiểm tra

Kiểm tra toàn bộ chuỗi người dùng có thể nhìn thấy:
- Page title.
- Section title.
- Navigation labels.
- Tab và nested tab.
- Button.
- Column header.
- Form label.
- Placeholder.
- Tooltip.
- Modal title/body.
- Confirmation.
- Validation.
- Error message.
- Empty state.
- Loading state.
- Toast.
- Status.
- Help text.
- Accessibility label nếu có.
- Tên filter, option và các thông báo nghiệp vụ.

Không hardcode text trong Vue khi dự án yêu cầu i18n.

Duy trì convention key hiện hành. Nếu convention dự án dùng dạng tuần tự như `GOV002_1`, phải theo đúng convention thay vì tự tạo key ngữ nghĩa không thống nhất.

Không để thiếu key khi mở modal, đổi tab, submit form hoặc đi vào error state.

## 12.3. Kiểm chứng i18n

- Kiểm tra key tồn tại ở tất cả locale bắt buộc.
- Kiểm tra fallback.
- Kiểm tra không còn key hiển thị nguyên dạng.
- Kiểm tra layout khi chuỗi dài hơn.
- Kiểm tra modal, table, navigation và button ở cả hai ngôn ngữ.
- Không đánh dấu hoàn thành chỉ vì file locale đã có key.

---

# PHẦN 13 — DATA, CALCULATION VÀ PROVENANCE

Đối với screen có dữ liệu hoặc phép tính tài chính, phải xác định đúng nguồn dữ liệu và ý nghĩa của kết quả.

Sử dụng các evidence state phù hợp:
- `VERIFIED`
- `DERIVED`
- `FINANCIAL_REFERENCE`
- `MOCK`
- `UNVERIFIED`
- `DOMAIN_GAP`
- `UNKNOWN`

Không biến `MOCK` hoặc `UNVERIFIED` thành `VERIFIED` chỉ vì giá trị hiển thị hợp lý.

Đối với dữ liệu:
- Xác định nguồn và thời điểm dữ liệu nếu có.
- Xác định entity và field binding.
- Xác định đơn vị và currency.
- Xác định trạng thái dữ liệu.
- Không tạo nguồn dữ liệu hoặc catalog giả.
- Không trộn dữ liệu từ hai context khác nhau mà không có contract.

Đối với công thức/analytics:
- Xác định formula hoặc algorithm theo nguồn chuẩn.
- Kiểm tra input, output, đơn vị và assumptions.
- Giữ provenance của công thức khi có.
- Không tự sáng tạo financial rule.
- Không nhầm dữ liệu tham khảo tài chính với quy tắc nghiệp vụ của Finora.
- Nếu không đủ căn cứ, đánh dấu `DOMAIN_GAP` hoặc `UNKNOWN`, giải thích blocker và tiếp tục các hạng mục không phụ thuộc vào nó.

Không cần đưa mọi chi tiết provenance lên giao diện nếu không phù hợp với use case, nhưng phải giữ khả năng truy xuất ở nơi được kiến trúc quy định.

---

# PHẦN 14 — TESTING VÀ VERIFICATION

## 14.1. Kiểm chứng theo tầng

Sau mỗi lát implementation, chạy các kiểm tra phù hợp với thay đổi:

1. Kiểm tra cấu trúc và import.
2. Kiểm tra TypeScript/Vue typecheck.
3. Chạy test liên quan.
4. Chạy navigation/registry/spec validators nếu có.
5. Chạy build khi cần hoặc theo yêu cầu dự án.
6. Kiểm tra interaction thực tế bằng test hoặc browser tooling có sẵn.
7. Kiểm tra visual/layout tại các viewport phù hợp.
8. Kiểm tra regression ở các màn hình dùng chung primitive.

Không cần chạy lại mọi lệnh nặng sau từng chỉnh sửa nhỏ nếu có thể dùng test mục tiêu. Tuy nhiên, trước khi kết luận hoàn thành toàn bộ phạm vi, phải chạy bộ kiểm chứng tổng hợp phù hợp.

## 14.2. Bằng chứng bắt buộc

Mọi kết quả phải phân biệt:

- `PASS`: đã chạy và có bằng chứng đạt.
- `FAIL`: đã chạy và phát hiện lỗi.
- `NOT RUN`: chưa chạy.
- `BLOCKED`: không thể chạy do blocker cụ thể.
- `NOT APPLICABLE`: không phù hợp với hạng mục.

Không ghi PASS dựa trên:
- Suy đoán từ code.
- Một báo cáo cũ.
- Test không bao phủ chức năng đang tuyên bố.
- Một build thành công nhưng không kiểm tra interaction.
- Một screenshot đẹp nhưng nút không hoạt động.

Với navigation, phải có bằng chứng luồng route/context.
Với modal, phải có bằng chứng open/close/state.
Với design system, phải có bằng chứng component/pattern được áp dụng.
Với i18n, phải có bằng chứng locale và key.
Với từng screen, phải có bằng chứng tương ứng với use case.

## 14.3. Regression

Khi sửa component dùng chung, kiểm tra các màn hình phụ thuộc có nguy cơ bị ảnh hưởng, đặc biệt:
- Navigation/sidebar.
- Table.
- Modal/drawer.
- Form controls.
- Shared layout patterns.
- i18n.
- Theme/tokens.
- Context contract.

Không chỉ kiểm tra screen vừa sửa rồi bỏ qua tác động lan truyền.

---

# PHẦN 15 — MASTER TODO VÀ QUẢN LÝ TIẾN ĐỘ

Chỉ cập nhật Master TODO hiện có. Không tạo một bộ TODO hoặc report khác nếu không có yêu cầu kiến trúc cụ thể.

Mỗi screen/variant phải có trạng thái phản ánh đúng công việc thực tế, ví dụ:
- Not started.
- In progress.
- Implemented, not verified.
- Verified.
- Blocked.

Có thể dùng các trạng thái tương đương nếu Master TODO hiện tại đã định nghĩa schema khác.

Một screen chỉ được coi là verified khi:
- SPEC đúng hoặc không cần sửa và đã được đối chiếu.
- Vue/TS/CSS đúng với contract.
- Navigation đúng nếu có.
- Interaction hoạt động theo contract.
- i18n đầy đủ.
- Test phù hợp đã chạy.
- Không còn blocker quan trọng bị che giấu.

Nếu implementation đã xong nhưng chưa kiểm tra, phải ghi `Implemented, not verified`, không ghi `PASS`.

Nếu một variant hoàn thành nhưng variant khác chưa xong, phải phản ánh riêng.

Không ghi đè lịch sử hữu ích. Không tự tạo thêm thư mục hoặc báo cáo chỉ để chứa các bản tổng hợp trùng nhau.

---

# PHẦN 16 — CÁCH THỰC THI LIÊN TỤC

## 16.1. Làm theo lát nhỏ, nhưng hoàn thành đến nơi

Một lát công việc có thể là:
- Một screen.
- Một nhóm variant.
- Một navigation flow.
- Một shared component.
- Một pattern layout.
- Một tập screen SET/SYS/DAT có cùng dependency.

Không cần sửa mọi thứ cùng một lúc. Nhưng mỗi lát được chọn phải được triển khai và kiểm chứng đủ sâu trước khi chuyển tiếp, trừ khi có blocker rõ ràng.

## 16.2. Xử lý blocker

Nếu thiếu thông tin:
1. Kiểm tra các nguồn chuẩn liên quan.
2. Tìm evidence trong code, SPEC, registry và test.
3. Xác định chính xác thông tin còn thiếu.
4. Đánh dấu `DOMAIN_GAP`, `UNKNOWN` hoặc trạng thái phù hợp.
5. Không bịa quy tắc.
6. Tiếp tục phần độc lập không bị blocker.

Không dừng toàn bộ T11 vì một screen thiếu dữ liệu nếu còn những screen khác có thể triển khai an toàn.

Chỉ dừng một lát công việc khi thực sự không thể tiếp tục mà không đưa ra giả định nghiệp vụ không có căn cứ.

## 16.3. Tránh vòng lặp vô ích

Không chạy lặp vô hạn các lệnh:
- Ghi cùng một log.
- Tạo lại cùng một báo cáo.
- Scan toàn bộ project dù không có thay đổi.
- Tự xác nhận PASS mà không thực hiện test.
- Chạy lại cùng một validator sau mỗi thao tác không liên quan.

Mỗi lệnh phải phục vụ một mục tiêu cụ thể. Nếu lệnh thất bại, đọc lỗi và sửa nguyên nhân trước khi chạy lại.

Không tuyên bố đã triển khai nếu diff không có thay đổi phù hợp hoặc chưa có bằng chứng rằng thay đổi đó đáp ứng yêu cầu.

---

# PHẦN 17 — DEFINITION OF DONE CHO TOÀN BỘ T11

T11 chỉ được coi là hoàn thành khi các điều kiện sau được đáp ứng hoặc mọi ngoại lệ được ghi rõ, có căn cứ và không bị che giấu.

## A. Domain và SPEC
- Các SPEC trong phạm vi đã được đối chiếu với nguồn chuẩn.
- SPEC sai/thiếu đã được sửa.
- SPEC đúng được giữ nguyên.
- Wireframe và interaction contract phù hợp với implementation.
- Data, calculation và provenance không bị bịa.

## B. Navigation
- Registry, router, sidebar/menu và cross-links nhất quán.
- Main entry được phân biệt với child/nested child.
- Modal/drawer/page đúng theo contract.
- Context, required parameters và back/restore hoạt động.
- Không có child screen hiển thị sai trong main navigation.
- Không có route/link hỏng trong các luồng đã kiểm tra.

## C. Modal và row interaction
- Row click thực hiện đúng hành vi theo SPEC.
- Modal không bị thay bằng inline div khi contract yêu cầu modal.
- Đúng record, đúng context.
- Close/open và parent state được kiểm tra.
- Không có event bubbling gây hành động kép.
- Các trạng thái và action bên trong hoạt động theo contract.

## D. Financial design system
- Có nguồn chuẩn rõ ràng.
- Tokens/primitives/patterns được dùng thực tế.
- Layout phân biệt theo use case tài chính.
- Không áp dụng một template duy nhất cho tất cả.
- Table, forms, navigation, modal và states nhất quán.
- Không chỉ thay màu sắc hoặc CSS bề mặt.

## E. SET/SYS/DAT
- Đã xác định toàn bộ screen/variant thực tế thuộc phạm vi.
- Từng screen/variant được triển khai theo Domain/SPEC.
- Navigation và interaction được nối.
- i18n và state được xử lý.
- Không bỏ qua màn hình chỉ vì thuộc nhóm platform.
- Không tuyên bố hoàn thành chỉ dựa trên một màn hình đại diện.

## F. Các screen nghiệp vụ còn lại
- Các hạng mục theo thứ tự ưu tiên đã được tiếp tục từ trạng thái thực tế.
- Screen/variant không bị đánh dấu xong khi chưa được kiểm chứng.
- Shared components đã được kiểm tra regression phù hợp.

## G. Code và i18n
- TypeScript/Vue không có lỗi mới chưa được giải quyết trong phạm vi.
- Không dùng `@ts-ignore` để che lỗi.
- Không có chuỗi UI hardcode trái quy ước.
- Locale bắt buộc đầy đủ.
- Naming convention được giữ đúng.

## H. Verification và báo cáo
- Các test/typecheck/build liên quan đã chạy.
- Kết quả được ghi đúng trạng thái.
- Không có PASS giả.
- Master TODO phản ánh trạng thái thực.
- Không tạo báo cáo/TODO trùng lặp.
- Blocker còn lại được mô tả rõ.

Nếu chưa hoàn thành toàn bộ, phải tiếp tục triển khai các hạng mục có thể thực hiện. **Không được tuyên bố T11 hoàn thành chỉ vì đã viết báo cáo cuối.**

---

# PHẦN 18 — LỆNH BẮT ĐẦU THỰC THI NGAY

Bắt đầu từ trạng thái hiện tại của repository, không reset dự án và không giả định trạng thái từ báo cáo cũ là chính xác.

Thực hiện ngay theo trình tự:

1. Kiểm tra Git status/diff và các thay đổi đang có để bảo vệ công việc hiện tại.
2. Đọc Master TODO hiện có cùng các nguồn chuẩn liên quan đến navigation, design system, SPEC và prototype.
3. Xác định chính xác nguyên nhân navigation thiếu, các screen SET/SYS/DAT chưa được sửa và các row interaction đang tạo inline div thay vì modal theo contract.
4. Chọn lát implementation đầu tiên có tác động nền tảng lớn nhất, ưu tiên navigation/context contract và modal primitive nếu chúng đang gây lỗi lan truyền.
5. Sửa trực tiếp code và các SPEC sai/thiếu.
6. Triển khai financial design system vào các màn hình thuộc phạm vi, không dừng ở token hoặc tài liệu.
7. Tiếp tục sửa từng screen/variant theo thứ tự ưu tiên; bao gồm bắt buộc SET/SYS/DAT.
8. Kiểm tra i18n, interaction, navigation và trạng thái dữ liệu.
9. Chạy test phù hợp, đọc lỗi, sửa lỗi và kiểm tra regression.
10. Cập nhật Master TODO hiện có bằng trạng thái và bằng chứng thực tế.
11. Tiếp tục đến khi hoàn thành phạm vi có thể triển khai hoặc chỉ còn blocker được chứng minh rõ ràng.

## Quy tắc phản hồi trong khi chạy

Không gửi báo cáo dài sau mỗi lần scan. Chỉ báo ngắn gọn:
- Đã sửa screen/component nào.
- File chính đã thay đổi.
- Interaction/navigation nào đã nối.
- Lệnh kiểm chứng đã chạy và kết quả.
- Blocker thực tế nếu có.
- Lát công việc tiếp theo.

**Ưu tiên thay đổi sản phẩm, không ưu tiên tạo tài liệu báo cáo.**

**BẮT ĐẦU THỰC THI T11 NGAY. KHÔNG CHỈ LẬP KẾ HOẠCH. KHÔNG CHỈ KIỂM TOÁN. KHÔNG DỪNG SAU MỘT VÀI MÀN HÌNH. KHÔNG BÁO PASS KHI CHƯA CÓ BẰNG CHỨNG.**
