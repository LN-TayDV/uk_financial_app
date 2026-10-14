# MASTER EXECUTION PROMPT — FINORA FULL SCREEN MIGRATION, SPEC-FIRST REDESIGN, NAVIGATION & WORKFLOW INTEGRATION

**Dự án:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Phạm vi được phép chỉnh sửa:** Chỉ bên trong:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

**Prototype Vue.js:** `.claude\screens\prototype\`

**Phương thức làm việc:** Một luồng tuần tự, trực tiếp kiểm tra, triển khai, sửa lỗi và xác minh. Không giao việc cho nhiều agent chạy song song.

---

# I. MỤC TIÊU TỔNG THỂ

Thực hiện rà soát, tái thiết kế, migration và tích hợp toàn bộ hệ thống màn hình Finora từ HTML mock sang Vue.js.

Không được coi việc chuyển HTML sang Vue là thao tác sao chép markup. Mục tiêu là tạo ra một prototype có cấu trúc giao diện đúng, nội dung đầy đủ theo SPEC, điều hướng phù hợp nghiệp vụ và các tương tác thực sự hoạt động.

Phải xử lý đồng thời các vấn đề sau:

1. Có màn hình Vue gần như trống hoặc thiếu nhiều nội dung mặc dù SPEC đã mô tả đầy đủ.
2. Agent có thể đã sao chép HTML mock mà không đối chiếu SPEC, dẫn đến việc sao chép luôn những phần HTML còn thiếu.
3. Nhiều tab có tiêu đề nhưng bấm vào không thay đổi nội dung.
4. Nhiều button tồn tại nhưng không có handler hoặc không thực hiện đúng hành động.
5. Nhiều modal, drawer và màn hình con đã có SPEC nhưng không thể mở từ các điểm tương tác tương ứng.
6. Navigation hiện tại có thể chỉ là bản sao của navigation mẫu, chưa phản ánh cấu trúc domain và workflow thực tế của Finora.
7. Một số màn hình, tab hoặc chức năng có thể đã được triển khai nhưng không được kết nối vào luồng sử dụng.
8. Một số bảng dữ liệu có nút Add/Edit/Delete lặp lại ở từng hàng, làm giao diện rối và thiếu nhất quán.
9. Nội dung tiếng Việt có thể sai dấu, sai thuật ngữ hoặc sai quy ước i18n; nội dung tiếng Anh có thể bị lẫn tiếng Việt.
10. Kết quả migration trước đây có thể được đánh dấu hoàn thành dù mới chỉ đạt build hoặc chỉ có component sơ bộ.

**Đích đến:** Mọi màn hình được đánh giá theo SPEC và domain có thẩm quyền; mọi gap được sửa hoặc ghi rõ blocker; mọi đường dẫn điều hướng và hành vi giao diện được kiểm tra; không có kết luận PASS giả.

---

# II. PHẠM VI, AN TOÀN VÀ KỶ LUẬT THỰC THI

## 2.1. Phạm vi chỉnh sửa bắt buộc

Chỉ tạo, sửa, đổi tên hoặc xóa file bên trong:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\`

Được phép đọc các nguồn nằm ngoài phạm vi này để nghiên cứu kiến trúc, domain, SPEC, HTML mock, cấu hình và quy ước của dự án.

Không chỉnh sửa các file ngoài `.claude\screens\`, kể cả:

- `package.json` ở ngoài phạm vi.
- Cấu hình build bên ngoài phạm vi.
- Source code ứng dụng nằm ngoài phạm vi.
- Tài liệu domain gốc.
- Cấu hình backend hoặc database.

Nếu một thay đổi cần thiết nằm ngoài phạm vi, ghi rõ `BLOCKED_OUT_OF_SCOPE`, đường dẫn, lý do và phương án cần được phê duyệt. Không âm thầm mở rộng phạm vi.

## 2.2. Trước khi thao tác

1. Đọc checkpoint và báo cáo migration hiện có.
2. Xác định trạng thái thực tế của repository và prototype.
3. Kiểm tra file nào đã tồn tại, file nào còn thiếu.
4. Xác minh inventory màn hình, SPEC, HTML mock, Vue, TypeScript, CSS, router và shared components.
5. Không giả định các báo cáo PASS/DONE trước đây còn chính xác.
6. Không tạo file trùng với tài liệu đã có chức năng tương đương.
7. Không xóa hoặc ghi đè implementation hiện có trước khi hiểu tác dụng của nó.
8. Chỉ đọc lại những nguồn cần thiết; lưu kết quả nghiên cứu vào checkpoint để tránh đọc trùng lặp.

Nếu đã có checkpoint, cập nhật checkpoint hiện hữu. Chỉ tạo checkpoint mới khi thực sự chưa có tài liệu tương đương.

## 2.3. Quy trình làm việc

Phải thực thi theo thứ tự:

**Inventory → Source Research → Gap Analysis → Architecture & Workflow Mapping → Redesign → Implementation → Integration → Verification → Checkpoint.**

Không dừng sau khi lập kế hoạch.

Không chỉ tạo báo cáo rồi để nguyên lỗi.

Không đánh dấu hoàn thành chỉ vì:

- File Vue đã tồn tại.
- Component đã được import.
- Route đã khai báo.
- Button đã hiển thị.
- Tab có trạng thái active.
- Build thành công.
- HTML mock đã được sao chép.
- Có dữ liệu mock để lấp đầy màn hình.

---

# III. THỨ TỰ ƯU TIÊN CỦA CÁC NGUỒN

Phải xác định nguồn có thẩm quyền cho từng loại quyết định.

## 3.1. Nghiệp vụ và domain

Dựa vào các domain artifacts và kiến trúc domain có thẩm quyền của dự án. Kiểm tra trực tiếp nguồn thực tế, không dựa vào tên file hoặc báo cáo cũ.

Không tự phát minh:

- Business rules.
- Entity hoặc Value Object.
- Quan hệ domain.
- Công thức tài chính.
- DTO hoặc schema.
- Quy tắc tính toán.
- Workflow nghiệp vụ.
- Quyền truy cập.
- Quy tắc CRUD.
- API hoặc database contract.

Nếu thiếu nguồn hoặc nguồn mâu thuẫn, ghi `SOURCE_GAP`, `SOURCE_CONFLICT` hoặc `DOMAIN_GAP`.

`UNKNOWN` là một kết quả hợp lệ. Không biến thông tin chưa biết thành quy tắc giả định.

## 3.2. Thiết kế màn hình

Đối với từng screen ID, xác minh và sử dụng:

1. SPEC của chính màn hình.
2. Domain và use case liên quan.
3. DTO, ALGO và data contracts khi áp dụng.
4. Screen Design Language và design system được phê duyệt.
5. HTML mock tương ứng.
6. Implementation Vue hiện tại.
7. Các shared components và quy ước của prototype.

**SPEC quyết định phạm vi và nội dung cần có của màn hình. HTML mock là nguồn tham khảo hình ảnh và tương tác, không phải giới hạn của implementation.**

Nếu HTML mock thiếu nội dung được SPEC yêu cầu, phải thiết kế bổ sung.

Nếu HTML mock chứa nội dung không có căn cứ trong SPEC hoặc domain, không mặc nhiên sao chép nội dung đó.

Nếu SPEC mâu thuẫn với domain authority, ghi nhận xung đột và không tự ý biến suy đoán thành sự thật nghiệp vụ.

## 3.3. Xác minh quy ước

Trước khi tạo hoặc đổi tên file, phải đọc các ví dụ thực tế để xác định:

- Quy ước tên thư mục.
- Quy ước tên Vue, TypeScript và CSS.
- Cách khai báo route.
- Cách đặt screen ID.
- Cách khai báo i18n key.
- Cách sử dụng shared components.
- Cách quản lý trạng thái.
- Cách tổ chức style.
- Cách truyền dữ liệu giữa các màn hình.

Không áp dụng quy ước suy đoán nếu chưa có bằng chứng trong dự án.

---

# IV. INVENTORY TOÀN BỘ MÀN HÌNH VÀ NGUỒN

Lập inventory từ nguồn quản lý màn hình thực tế, chẳng hạn MATRIX, FEATURE_TREE, screen registry hoặc tài liệu tương đương nếu tồn tại.

Không mặc định số lượng màn hình từ báo cáo cũ là chính xác.

Với mỗi screen ID, xác định:

- Tên và mục đích nghiệp vụ.
- SPEC tương ứng.
- Domain/use case.
- DTO/ALGO/data contract liên quan.
- HTML mock.
- Vue component.
- ViewModel hoặc TypeScript.
- CSS/style.
- Route.
- Navigation entry.
- Tab, modal, drawer hoặc child screen.
- Các screen liên quan.
- Trạng thái implementation.
- Các gap đã phát hiện.
- Mức độ ưu tiên.
- Bằng chứng xác minh.

Phân loại trạng thái trung thực:

- `NOT_STARTED`
- `IN_PROGRESS`
- `IMPLEMENTED`
- `VERIFIED`
- `BLOCKED_SOURCE_GAP`
- `BLOCKED_OUT_OF_SCOPE`
- `NOT_VERIFIED_VISUAL`

`IMPLEMENTED` không đồng nghĩa với `VERIFIED`.

Không tự động coi một màn hình là hoàn thành chỉ vì tên file hoặc route đã tồn tại.

---

# V. SPEC-FIRST SCREEN COMPLETENESS AUDIT

Đây là quality gate bắt buộc trước khi đánh giá bất kỳ màn hình nào.

## 5.1. Vấn đề cần giải quyết

Có thể một số màn hình đã được migration bằng cách sao chép HTML mock mà không đọc toàn bộ SPEC. Kết quả là Vue chỉ có tiêu đề, card rỗng, một bảng sơ sài hoặc một tab trong khi SPEC mô tả nhiều thành phần hơn.

Phải rà soát toàn bộ màn hình, không chỉ những màn hình đã được người dùng báo lỗi.

## 5.2. Đối chiếu từng màn hình

Với từng screen ID:

1. Đọc toàn bộ SPEC liên quan.
2. Xác định cấu trúc và nội dung nghiệp vụ yêu cầu.
3. Đọc domain, DTO, ALGO hoặc use case có liên quan.
4. Đọc HTML mock.
5. Đọc implementation Vue, TypeScript và CSS.
6. So sánh từng yêu cầu với giao diện thực tế.
7. Lập danh sách gap.
8. Thiết kế và triển khai phần thiếu.
9. Kiểm tra lại sau khi sửa.

Tạo hoặc cập nhật `SPEC_SCREEN_COMPLETENESS_AUDIT.md` trong `.claude\screens\`, nếu chưa có tài liệu tương đương.

Mỗi màn hình phải được đối chiếu theo các hạng mục áp dụng:

| Hạng mục            | SPEC            | HTML mock | Vue hiện tại | Gap        | Hành động    |
| ------------------- | --------------- | --------- | ------------ | ---------- | ------------ |
| Page structure      | Yêu cầu thực tế | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| Header và context   | Theo SPEC       | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| Summary/KPI         | Nếu có          | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| Filters             | Nếu có          | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| Tables              | Nếu có          | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| Forms               | Nếu có          | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| Tabs và tab panels  | Theo SPEC       | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| Modal/drawer        | Theo SPEC       | Có/thiếu  | Có/thiếu     | Chênh lệch | Tích hợp     |
| Actions             | Theo SPEC       | Có/thiếu  | Có/thiếu     | Chênh lệch | Wire handler |
| Data display        | Theo domain/DTO | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| Empty/loading/error | Khi áp dụng     | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| Validation          | Khi áp dụng     | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| I18n                | Theo quy ước    | Có/thiếu  | Có/thiếu     | Chênh lệch | Sửa          |
| Navigation          | Theo workflow   | Có/thiếu  | Có/thiếu     | Chênh lệch | Tích hợp     |

Không bắt buộc mọi màn hình phải có KPI, filter, form hay CRUD. Chỉ áp dụng những thành phần được yêu cầu hoặc có căn cứ rõ ràng.

## 5.3. Phát hiện màn hình thiếu nội dung

Đặc biệt tìm kiếm:

- Chỉ có page title.
- Chỉ có một card trống.
- Có placeholder nhưng không có nội dung thực tế.
- Bảng thiếu các cột được yêu cầu.
- Form thiếu trường được SPEC mô tả.
- Chỉ có một tab trong khi SPEC có nhiều tab.
- Tab header có nhưng tab panel trống.
- Có filter nhưng không có kết quả tương ứng.
- Có section trong SPEC nhưng không được render.
- Component được định nghĩa nhưng không được sử dụng.
- Có button nhưng không có handler.
- Nội dung bị ẩn do điều kiện render sai.
- Route mở đúng component nhưng giao diện trắng.
- Giao diện không đầy đủ so với SPEC mặc dù build thành công.

Không đánh giá chất lượng chỉ dựa trên số dòng code, số component hoặc độ đẹp bên ngoài.

## 5.4. Quy trình redesign

Với mỗi gap:

1. Xác định yêu cầu nguồn.
2. Xác định dữ liệu và quy tắc đã được xác minh.
3. Thiết kế layout để đáp ứng đầy đủ yêu cầu.
4. Tham khảo HTML và design system hiện có.
5. Tái sử dụng shared components khi phù hợp.
6. Bổ sung Vue implementation.
7. Hoàn thiện trạng thái và tương tác.
8. Kiểm tra i18n.
9. Kiểm tra lại từng yêu cầu trong SPEC.

**Không lấy HTML mock làm checklist nghiệm thu duy nhất.**

---

# VI. GLOBAL NAVIGATION REDESIGN — ĐIỀU HƯỚNG THEO NGHIỆP VỤ

## 6.1. Không sao chép navigation mẫu một cách máy móc

Navigation mẫu chỉ là điểm xuất phát về phong cách, cấu trúc thị giác và một số pattern.

Phải nghiên cứu lại Finora để xác định navigation phù hợp với:

- Domain và bounded context.
- Nhiệm vụ của người sử dụng.
- Workflow nghiệp vụ.
- Quan hệ giữa màn hình cha và màn hình con.
- Những màn hình được truy cập thường xuyên.
- Các màn hình chỉ được mở từ context cụ thể.
- Các màn hình cấu hình và quản trị.
- Các màn hình phân tích, báo cáo hoặc drill-down.

Không đưa tất cả screen ID vào sidebar chỉ vì chúng tồn tại.

Không loại bỏ màn hình chỉ vì nó không nằm trong navigation mẫu.

## 6.2. Xây dựng workflow map

Với từng nhóm nghiệp vụ, xác định:

- Điểm bắt đầu.
- Màn hình chính.
- Các bước thực hiện.
- Màn hình con.
- Tab và modal liên quan.
- Điểm xem chi tiết.
- Các hành động chuyển tiếp.
- Điểm quay lại.
- Context cần giữ lại.
- Các nhánh và điều kiện đã được xác minh.

Tạo hoặc cập nhật `NAVIGATION_WORKFLOW_MAP.md` nếu chưa có tài liệu tương đương.

Phân loại điểm truy cập:

- `SIDEBAR_ENTRY`
- `CHILD_ROUTE`
- `CONTEXTUAL_LINK`
- `TAB_PANEL`
- `MODAL_ENTRY`
- `DRAWER_ENTRY`
- `DRILL_DOWN`
- `ACTION_ONLY`

Mỗi điểm truy cập phải có lý do nghiệp vụ hoặc căn cứ từ SPEC.

## 6.3. Sửa triệt để lỗi click navigation

Với hiện tượng bấm navigation nhưng màn hình không đổi, truy vết toàn bộ chuỗi:

`Click → Event Handler → Navigation Action → Router → Route Match → Target Component → Rendered Screen`

Kiểm tra:

- `router.push` hoặc cơ chế điều hướng thực tế.
- Route path và route name.
- Route params/query.
- Nested routes.
- Route guards.
- Menu item configuration.
- Event handler.
- Active state.
- `RouterView`.
- Điều kiện render.
- Component import.
- CSS overlay và `pointer-events`.
- Lỗi runtime.
- Page title.
- State bị giữ lại khiến nội dung không cập nhật.

Không dừng ở việc URL thay đổi. Phải xác minh nội dung màn hình thực sự thay đổi.

Không sửa bằng cách chỉ đổi màu active state.

Nếu lỗi xuất phát từ shared component, sửa nguyên nhân gốc và kiểm tra tất cả nơi sử dụng component đó.

---

# VII. GLOBAL SCREEN, MODAL, DRAWER & WORKFLOW INTEGRATION

## 7.1. Inventory quan hệ màn hình

Đối chiếu toàn bộ SPEC, route, Vue component, modal, drawer, tab và các entry points.

Tạo hoặc cập nhật:

- `SCREEN_RELATIONSHIP_AUDIT.md`
- `SCREEN_MODAL_INTEGRATION_AUDIT.md`

Chỉ tạo tài liệu mới khi chưa có tài liệu tương đương.

Phải xác định:

- Screen đã có SPEC nhưng chưa có implementation.
- Component đã có nhưng chưa có entry point.
- Route đã có nhưng không có navigation phù hợp.
- Button không mở modal hoặc màn hình đích.
- Modal đã có nhưng không thể mở.
- Modal mở được nhưng không truyền dữ liệu.
- Modal đóng nhưng không trả kết quả cho màn hình cha.
- Child screen không giữ context cần thiết.
- Workflow bị đứt đoạn.
- Có component trùng lặp cho cùng chức năng.

## 7.2. Phân loại đúng hành vi

Mỗi action phải được xác định là một trong các loại:

- Điều hướng đến route.
- Mở modal.
- Mở drawer.
- Chuyển tab.
- Thực hiện hành động trực tiếp.
- Chọn hoặc drill-down vào dữ liệu.
- Mở một màn hình con trong context hiện tại.

Không biến tất cả thành route. Không biến tất cả thành modal.

Quyết định phải căn cứ vào SPEC, workflow và pattern của dự án.

## 7.3. Truy vết toàn bộ action

Với từng button hoặc interaction:

`User Action → Event Handler → UI/Business Action → Route/Modal/Drawer/Tab → Target Component → Result → State Update`

Xác minh:

- Có thể thực hiện action.
- Đúng đích.
- Truyền đúng context.
- Hiển thị đúng giao diện.
- Xử lý kết quả.
- Cập nhật trạng thái phù hợp.
- Có thể đóng hoặc quay lại theo thiết kế.
- Không để lại trạng thái sai.

Không để button tồn tại chỉ để trang trí.

Không tạo một chức năng mới chỉ vì button trông có vẻ cần có.

---

# VIII. GLOBAL TAB INTERACTION AUDIT

Kiểm tra tất cả tab trên toàn bộ prototype, bao gồm:

- Tab cấp trang.
- Tab lồng nhau.
- Tab trong modal.
- Tab trong drawer.
- Tab của component dùng chung.
- Tab trong các màn hình đã được migration.
- Tab của các màn hình hiện đang được đánh dấu hoàn thành.

Tạo hoặc cập nhật `TAB_INTERACTION_AUDIT.md`.

## 8.1. Truy vết

Với từng tab:

`Click → Event → State Update → Active Tab → Panel Selection → Rendered Content`

Kiểm tra các pattern hiện có như:

- `activeTab`
- `selectedTab`
- `currentTab`
- `v-model`
- `v-tabs`
- `v-tab`
- `v-if`
- `v-show`
- `WorkspaceTabs`
- Emits và props
- CSS pointer events, overlay và stacking

Không giới hạn ở các tên trên. Phải kiểm tra implementation thực tế.

## 8.2. Điều kiện đạt

Khi bấm tab:

1. Active state thay đổi đúng.
2. Nội dung panel thực sự thay đổi.
3. Dữ liệu tương ứng được hiển thị.
4. Tab lồng nhau hoạt động độc lập đúng thiết kế.
5. Modal/drawer có tab vẫn hoạt động khi mở và đóng.
6. Không có tab dẫn đến panel trống ngoài ý muốn.
7. Không chỉ đổi màu hoặc underline mà không đổi nội dung.

Sửa nguyên nhân gốc, không chỉ sửa CSS highlight.

---

# IX. TABLE UX STANDARDIZATION — BẢNG DỮ LIỆU NHẤT QUÁN

Rà soát tất cả bảng trong prototype, kể cả bảng nằm trong tab, modal, drawer và shared components.

Tạo hoặc cập nhật `TABLE_UX_AUDIT.md`.

## 9.1. Mẫu thao tác mặc định

Đối với bảng dữ liệu quản lý nhiều bản ghi, ưu tiên:

1. Checkbox chọn từng dòng.
2. Checkbox ở header để chọn tất cả bản ghi trong phạm vi đã xác định.
3. Một khu vực chức năng dùng chung phía trên bảng.
4. Các nút Add/Edit/Delete hoặc thao tác phù hợp.
5. Modal hoặc confirmation dialog khi workflow yêu cầu.

Không mặc định tạo một cột chứa Add/Edit/Delete lặp lại trên từng dòng.

## 9.2. Quy tắc chọn và thao tác

- Add thường không yêu cầu chọn dòng.
- Edit chỉ khả dụng khi điều kiện selection được đáp ứng.
- Nếu chỉ hỗ trợ sửa một bản ghi, phải yêu cầu đúng một bản ghi.
- Chỉ hỗ trợ bulk edit khi có căn cứ nghiệp vụ.
- Delete cần chọn bản ghi và xác nhận khi phù hợp.
- Bulk delete chỉ triển khai khi được hỗ trợ.
- Header checkbox phải thể hiện trạng thái indeterminate khi chỉ chọn một phần.
- Phạm vi select-all phải rõ ràng; mặc định chỉ trang hiện tại nếu SPEC không quy định khác.
- Selection phải dùng stable record IDs, không dựa vào vị trí dòng.
- Xử lý selection khi đổi filter, sort, pagination, tab hoặc refresh.
- Khi đóng modal, cập nhật trạng thái bảng theo workflow đã xác minh.

## 9.3. Không áp đặt CRUD lên mọi bảng

Bảng báo cáo, analytics, lịch sử hoặc dữ liệu chỉ đọc không mặc nhiên có Add/Edit/Delete.

Chỉ dùng row action khi nó có giá trị ngữ cảnh rõ ràng, chẳng hạn:

- Mở chi tiết.
- Drill-down.
- Xem một bản ghi cụ thể.
- Hành động riêng của bản ghi theo SPEC.

Không vừa cung cấp CRUD ở toolbar vừa lặp lại cùng chức năng trong từng dòng nếu không có lý do rõ ràng.

Tái sử dụng shared components khi phù hợp nhưng không tạo abstraction quá phức tạp cho những trường hợp đơn giản.

---

# X. MIGRATION ARCHITECTURE VÀ CẤU TRÚC FILE

Trước khi tạo file mới, xác minh quy ước thực tế của prototype.

Nếu dự án xác nhận quy ước sau, áp dụng nhất quán:

- `index.vue`: component màn hình chính.
- `{screen-id-lowercase}.vm.ts`: ViewModel.
- `{screen-id-lowercase}.style.css`: style của màn hình.
- Thư mục riêng cho các variant nếu kiến trúc yêu cầu.

Không tự động áp dụng các tên file trên nếu bằng chứng trong repository cho thấy quy ước khác.

Không nhét toàn bộ logic vào một file Vue khi dự án đã có pattern tách biệt rõ ràng.

Không tạo các bản sao component chỉ để tránh tích hợp vào shared components hiện hữu.

## 10.1. Mỗi màn hình cần có

Tùy theo SPEC và kiến trúc thực tế:

- Template hoàn chỉnh.
- Layout đúng nghiệp vụ.
- Các tab và panel tương ứng.
- Bảng, form, filter và summary cần thiết.
- Handler cho actions.
- Modal/drawer integration.
- Route/navigation integration.
- Data binding.
- Loading/empty/error/validation states khi áp dụng.
- I18n.
- TypeScript typing.
- Style tuân thủ design system.

Không dùng placeholder để thay thế chức năng đã được SPEC yêu cầu.

Không tạo dữ liệu nghiệp vụ giả như thể đó là dữ liệu thực. Nếu cần mock để prototype hoạt động, phải phân biệt rõ mock với dữ liệu đã được xác minh.

---

# XI. TYPESCRIPT VÀ STATE MANAGEMENT

Khai báo kiểu dữ liệu rõ ràng cho:

- Variables.
- Function parameters.
- Return types.
- Props.
- Emits.
- State.
- Table rows.
- Mock data.
- Event handlers.
- Filter models.
- Selection state.
- Modal payload.
- Route params và query khi áp dụng.

Nếu không xác định được kiểu chính xác, chỉ sử dụng `any` tường minh khi thực sự cần thiết và ghi nhận giới hạn. Không để kiểu không rõ ràng chỉ vì bỏ qua việc phân tích.

Không sử dụng `@ts-ignore` để che lỗi.

Không giải quyết lỗi type bằng cách vô hiệu hóa type-check.

State phải có một nguồn quản lý nhất quán, tránh tình trạng:

- Active tab không đồng bộ với panel.
- Selection không đồng bộ với dữ liệu.
- Modal mở với dữ liệu cũ.
- Filter thay đổi nhưng bảng không cập nhật.
- Navigation thay đổi nhưng page state bị giữ sai.
- Parent và child không đồng bộ kết quả.

---

# XII. I18N — HARD QUALITY GATE

Kiểm tra toàn bộ nội dung hiển thị của từng màn hình bằng cả tiếng Việt và tiếng Anh.

## 12.1. Quy tắc ngôn ngữ

- `vi`: tiếng Việt có đầy đủ dấu, đúng ngữ pháp và thuật ngữ tài chính.
- `en`: tiếng Anh nhất quán.
- Không để nội dung tiếng Anh mặc định xuất hiện trong giao diện tiếng Việt nếu chưa có ngoại lệ được xác nhận.
- Không dùng tiếng Việt không dấu.
- Không dịch sai thuật ngữ domain.
- Không dùng key thiếu hoặc key không tồn tại.
- Không dùng text hardcoded ở nơi phải dùng i18n.
- Không tạo key dựa trên phỏng đoán.

## 12.2. Quy tắc key

Đọc và tuân thủ convention thực tế trong dự án.

Không tự suy diễn rằng một convention ví dụ là quy tắc áp dụng cho mọi màn hình.

Kiểm tra:

- Page title.
- Navigation labels.
- Tabs.
- Buttons.
- Table columns.
- Filters.
- Modal titles.
- Form labels.
- Placeholders.
- Validation messages.
- Loading.
- Empty states.
- Error states.
- Confirmation dialogs.
- Tooltips.
- Accessibility labels nếu có.

## 12.3. Xác minh i18n

Với từng màn hình:

1. Kiểm tra đầy đủ key.
2. Kiểm tra cả hai locale.
3. Tìm text hardcoded.
4. Tìm key trùng, sai hoặc thiếu.
5. Kiểm tra các trạng thái hiển thị sau tương tác.
6. Kiểm tra modal và tab lồng nhau.
7. Chạy công cụ kiểm tra hiện có nếu khả dụng.

Không đánh dấu hoàn thành khi locale `vi` hoặc `en` vẫn có lỗi nghiêm trọng.

---

# XIII. CSS, DESIGN SYSTEM VÀ TAILWIND

Đọc các nguồn style hiện có trước khi quyết định cách triển khai.

Kiểm tra:

- Global styles.
- Design tokens.
- Typography.
- Spacing.
- Color palette.
- Layout system.
- Responsive rules.
- Shared components.
- CSS scoping.
- Style conflicts.
- Overlay và stacking.
- Overflow và scroll.
- Pointer events.
- Responsive behavior.

Không tự tạo một hệ thống style thứ hai nếu dự án đã có hệ thống được phê duyệt.

Nếu Tailwind được yêu cầu trong tài liệu có thẩm quyền, kiểm tra dependency và cấu hình thực tế. Không giả định Tailwind đã hoạt động.

Nếu việc cài đặt hoặc cấu hình đòi hỏi chỉnh sửa file ngoài phạm vi, ghi `BLOCKED_OUT_OF_SCOPE`. Không giả vờ rằng Tailwind đang được sử dụng, không dùng CDN để né giới hạn và không thay đổi ngoài phạm vi.

Nếu Tailwind không phải yêu cầu bắt buộc, tiếp tục dùng style system đã được phê duyệt của dự án.

---

# XIV. RÀ SOÁT LỖI RUNTIME VÀ NGUYÊN NHÂN GỐC

Phân loại rõ các lỗi:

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
- `TAB_INTERACTION_ERROR`
- `TABLE_UX_ERROR`
- `SHARED_COMPONENT_ERROR`
- `CSS_FRAMEWORK_GAP`
- `BUILD_ERROR`
- `RUNTIME_ERROR`
- `SOURCE_GAP`
- `SOURCE_CONFLICT`
- `OUT_OF_SCOPE_BLOCKER`
- `ENVIRONMENT_ERROR`
- `EXTERNAL_EXTENSION_ERROR`

Khi gặp lỗi console, phải truy nguồn trước khi sửa.

Nếu có lỗi tương tự:

`onboarding.js:48 Uncaught (in promise) undefined`

hoặc:

`index.ts.js:5 {error: 'SOURCE_LANG_VI'}`

không được mặc định coi đó là lỗi của ứng dụng hoặc nguyên nhân làm navigation hỏng.

Phải xác minh:

- Nguồn phát sinh.
- File hoặc dependency liên quan.
- Có phải extension/injected script hay không.
- Có thuộc source ứng dụng hay không.
- Có tương quan nhân quả với lỗi giao diện hay không.

Nếu xác nhận là lỗi từ extension bên ngoài, ghi `EXTERNAL_EXTENSION_ERROR`. Không sửa extension và không đổ lỗi cho extension khi chưa có bằng chứng.

Không sửa theo phỏng đoán chỉ để console trông sạch.

---

# XV. QUY TRÌNH THỰC HIỆN TUẦN TỰ

## Phase 0 — Baseline và checkpoint

- Đọc checkpoint hiện có.
- Xác minh trạng thái thực tế.
- Xác định inventory.
- Kiểm tra build và lỗi baseline nếu môi trường cho phép.
- Ghi lại các blocker ban đầu.

## Phase 1 — Source mapping và SPEC completeness

- Đối chiếu screen inventory với SPEC.
- Tìm màn hình trống hoặc thiếu nội dung.
- Phân biệt gap của SPEC, HTML và Vue.
- Xác định nguồn thẩm quyền.
- Xếp hạng mức độ thiếu hụt.

## Phase 2 — Navigation và screen relationship

- Xây dựng workflow map.
- Xác định entry point của từng màn hình.
- Truy vết lỗi click.
- Phân loại route, tab, modal, drawer và contextual navigation.
- Sửa các lỗi gốc thuộc phạm vi.

## Phase 3 — Tab, modal và action integration

- Audit toàn bộ tab.
- Audit toàn bộ button và actions.
- Audit modal/drawer.
- Kiểm tra data flow giữa parent và child.
- Đảm bảo các chức năng có entry point hợp lý.

## Phase 4 — Table UX

- Audit toàn bộ bảng.
- Chuẩn hóa selection và function area.
- Tích hợp modal/form/confirmation theo SPEC.
- Loại bỏ CRUD dư thừa.
- Không thêm thao tác vào bảng chỉ đọc.

## Phase 5 — Foundation và shared components

- Kiểm tra layout, style, i18n và typing.
- Sửa shared components khi đã xác minh nguyên nhân.
- Đảm bảo thay đổi không phá vỡ màn hình khác.

## Phase 6 — Sequential screen migration/rework

Làm từng màn hình một:

1. Đọc SPEC và domain.
2. Đọc HTML mock.
3. Đọc Vue/TS/CSS hiện có.
4. Hoàn thiện checklist yêu cầu.
5. Thiết kế layout.
6. Implement nội dung còn thiếu.
7. Tích hợp tab/actions/modal/routes.
8. Hoàn thiện i18n.
9. Kiểm tra TypeScript.
10. Kiểm tra trực quan và tương tác khi có môi trường.
11. Cập nhật checkpoint.
12. Chuyển sang màn hình tiếp theo.

Không migration hàng loạt bằng template rỗng hoặc sao chép markup máy móc.

## Phase 7 — Global regression

- Kiểm tra lại navigation.
- Kiểm tra các tab.
- Kiểm tra modal/drawer.
- Kiểm tra các bảng.
- Kiểm tra i18n.
- Kiểm tra shared components.
- Kiểm tra màn hình đã sửa và các màn hình bị ảnh hưởng.

## Phase 8 — Final verification

- Chạy build/type-check phù hợp.
- Kiểm tra lỗi import, route và console.
- Kiểm tra runtime/browser nếu khả dụng.
- Phân biệt kết quả build với kết quả kiểm thử trực quan.
- Cập nhật checkpoint và báo cáo cuối cùng.

Nếu một phase bị blocker, ghi rõ blocker và tiếp tục các công việc độc lập còn khả thi. Không tuyên bố toàn bộ dự án hoàn thành khi vẫn còn gap chưa giải quyết.

---

# XVI. QUẢN LÝ ƯU TIÊN

Ưu tiên dựa trên tác động và phụ thuộc thực tế.

Thứ tự mặc định:

1. Lỗi làm navigation không hoạt động.
2. Màn hình SPEC đã hoàn chỉnh nhưng Vue trống hoặc thiếu nghiêm trọng.
3. Màn hình có SPEC nhưng chưa có entry point hoặc route.
4. Actions, modal hoặc drawer không thể sử dụng.
5. Tab không thay đổi nội dung.
6. Sai workflow hoặc data flow.
7. Bảng có tương tác sai hoặc CRUD không phù hợp.
8. I18n lỗi.
9. Layout và style không đáp ứng SPEC.
10. Những sai lệch nhỏ về trình bày.

Nếu một lỗi shared component gây lỗi trên nhiều màn hình, ưu tiên sửa nguyên nhân chung trước.

Thứ tự màn hình cụ thể phải căn cứ vào inventory và checkpoint thực tế. Nếu đã có danh sách ưu tiên được phê duyệt, giữ lại trừ khi có bằng chứng cho thấy cần thay đổi.

Không bỏ qua các màn hình đã được đánh dấu PASS/DONE. Chúng vẫn nằm trong phạm vi audit.

---

# XVII. TESTING VÀ ĐIỀU KIỆN NGHIỆM THU

## 17.1. Build không phải là nghiệm thu đầy đủ

Build thành công chỉ xác nhận một phần chất lượng kỹ thuật.

Không thể suy ra từ build rằng:

- Màn hình đầy đủ theo SPEC.
- Navigation hoạt động.
- Modal mở được.
- Tab chuyển đúng nội dung.
- Bảng có đầy đủ chức năng.
- I18n chính xác.
- Layout giống thiết kế.
- Workflow hoạt động đầu cuối.

## 17.2. Kiểm tra theo màn hình

Với từng màn hình, kiểm tra các điều kiện áp dụng:

- Mở được qua đúng entry point.
- Render đúng component.
- Hiển thị đầy đủ các section được yêu cầu.
- Tab hoạt động.
- Button thực hiện đúng action.
- Modal/drawer mở và đóng được.
- Dữ liệu truyền đúng.
- Selection và toolbar hoạt động.
- Filter và table cập nhật đúng.
- Validation hoạt động khi có yêu cầu.
- Loading/empty/error states phù hợp.
- Locale `vi` và `en` đúng.
- Không có lỗi runtime do implementation.
- Layout có thể sử dụng và không bị che khuất.

## 17.3. Kiểm thử workflow đầu cuối

Với các workflow đã được xác minh, kiểm tra đường đi thực tế:

`Entry Point → Main Screen → Action → Modal/Child Screen → Result → Return/State Update`

Không chỉ kiểm tra từng component riêng lẻ. Phải xác minh chúng được tích hợp với nhau.

## 17.4. Trạng thái nghiệm thu

Chỉ đánh dấu `VERIFIED` khi có bằng chứng phù hợp với phạm vi yêu cầu.

Nếu chỉ kiểm tra source và build nhưng chưa chạy browser, ghi rõ chưa xác minh trực quan.

Nếu không thể chạy runtime do môi trường, dùng `NOT_VERIFIED_VISUAL` hoặc trạng thái tương đương.

Nếu thiếu nguồn nghiệp vụ, dùng `BLOCKED_SOURCE_GAP`.

Nếu bị giới hạn bởi phạm vi chỉnh sửa, dùng `BLOCKED_OUT_OF_SCOPE`.

Không tạo báo cáo PASS chỉ từ sự hiện diện của file hoặc component.

---

# XVIII. CHECKPOINT VÀ BÁO CÁO

Cập nhật checkpoint sau mỗi màn hình và mỗi phase quan trọng.

Checkpoint phải thể hiện:

- Phase hiện tại.
- Screen ID đang xử lý.
- Các nguồn đã đọc.
- Các file đã sửa.
- Gap đã xác minh.
- Lỗi đã sửa.
- Kiểm thử đã chạy.
- Kết quả thực tế.
- Việc chưa hoàn thành.
- Blocker.
- Bước tiếp theo.

Tạo hoặc cập nhật các tài liệu tương đương trong `.claude\screens\`:

- `SPEC_SCREEN_COMPLETENESS_AUDIT.md`
- `NAVIGATION_WORKFLOW_MAP.md`
- `SCREEN_RELATIONSHIP_AUDIT.md`
- `SCREEN_MODAL_INTEGRATION_AUDIT.md`
- `TAB_INTERACTION_AUDIT.md`
- `TABLE_UX_AUDIT.md`
- Checkpoint hiện hữu.

Không bắt buộc tạo tất cả file nếu đã có tài liệu tương đương. Ưu tiên cập nhật tài liệu hiện có và tránh trùng lặp.

## Báo cáo cuối cùng

Báo cáo bằng tiếng Việt, ngắn gọn nhưng có số liệu và bằng chứng:

1. Tổng số màn hình trong inventory đã xác minh.
2. Số màn hình đã audit.
3. Số màn hình thiếu nội dung theo SPEC.
4. Số màn hình đã sửa.
5. Số màn hình còn gap.
6. Số lỗi navigation đã xác minh và sửa.
7. Số tab đã audit, số tab lỗi và kết quả sửa.
8. Số modal/drawer/actions đã audit và tích hợp.
9. Kết quả table UX audit.
10. Kết quả i18n và TypeScript.
11. Kết quả build.
12. Kết quả kiểm thử runtime/visual thực tế.
13. Các blocker và lý do.
14. Checkpoint và bước tiếp theo.

Mọi con số phải được tính từ bằng chứng thực tế, không ước lượng rồi trình bày như kết quả xác minh.

---

# XIX. CHỈ THỊ CUỐI CÙNG

Thực hiện trực tiếp trong phạm vi được phép. Không chỉ viết kế hoạch, không chỉ lập checklist và không dừng sau khi phát hiện lỗi.

**Các nguyên tắc không được vi phạm:**

1. SPEC xác định những gì màn hình cần đáp ứng.
2. Domain và các nguồn nghiệp vụ có thẩm quyền xác định tính đúng đắn nghiệp vụ.
3. HTML mock là tài liệu tham khảo, không phải giới hạn của thiết kế.
4. Màn hình Vue phải đầy đủ theo SPEC, không phải chỉ giống HTML.
5. Navigation phải phản ánh workflow Finora, không sao chép máy móc navigation mẫu.
6. Mọi tab phải đổi nội dung đúng.
7. Mọi action phải được nối tới đúng đích.
8. Modal, drawer và child screens phải có entry point phù hợp và data flow đúng.
9. Bảng phải có UX nhất quán nhưng không áp đặt CRUD lên dữ liệu chỉ đọc.
10. I18n và TypeScript phải được kiểm tra thực tế.
11. Sửa nguyên nhân gốc, không che lỗi.
12. Không đánh dấu PASS/DONE khi chưa đủ bằng chứng.
13. Không chỉnh sửa ngoài `.claude\screens\`.
14. Làm tuần tự, checkpoint liên tục, tránh đọc lặp và tránh báo cáo dài không tạo ra kết quả.

**Bắt đầu bằng việc xác minh checkpoint và inventory thực tế, sau đó triển khai tuần tự từ các lỗi có mức độ nghiêm trọng cao nhất. Không hỏi lại những thông tin có thể tìm được từ repository. Khi thiếu nguồn, ghi rõ blocker; khi đủ nguồn, phải thực hiện sửa chữa và xác minh.**
