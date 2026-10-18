# T11 — Global Screen Orchestration Mandate

> Supplement appended to the previous prompt. Architectural mandate for Finora screen relationship & presentation orchestration.

# FINORA — GLOBAL SCREEN ORCHESTRATION MANDATE

## Chuẩn hóa toàn bộ quan hệ màn hình cha–con, cách hiển thị và vòng đời điều hướng

### 1. Phạm vi và nguyên tắc tối cao

Đây là yêu cầu bổ sung trực tiếp vào tiến trình triển khai hiện tại. Không hủy, khởi động lại hoặc ghi đè các công việc agent đang thực hiện.

Phải xử lý vấn đề ở cấp kiến trúc toàn hệ thống, áp dụng nhất quán cho tất cả subsystem, capability, screen, table, form, detail view và các luồng tương tác liên màn hình trong Finora.

**Không được giải quyết bằng cách sửa riêng table click, thêm CSS cho modal hoặc viết điều kiện đặc biệt cho từng screen ID.**

Mục tiêu là xây dựng hoặc hoàn thiện một cơ chế điều phối màn hình dùng chung, trong đó:

- Quan hệ nghiệp vụ giữa các màn hình được mô hình hóa rõ ràng.
- Hành động mở màn hình được tách khỏi cơ chế render màn hình.
- Presentation mode được quyết định theo hợp đồng và ngữ cảnh.
- Trạng thái màn hình cha được bảo toàn khi mở màn hình con.
- Các quan hệ cha–con nhiều cấp và quan hệ điều hướng chéo đều được hỗ trợ.
- Mọi screen sử dụng chung một cơ chế điều phối, trừ những trường hợp ngoại lệ có lý do kiến trúc rõ ràng.

### 2. Phân biệt các khái niệm bắt buộc

Không được đánh đồng những khái niệm sau:

1. **Screen identity:** định danh của màn hình.
2. **Business ownership:** màn hình thuộc miền nghiệp vụ hoặc capability nào.
3. **Navigation relationship:** quan hệ điều hướng giữa các màn hình.
4. **Presentation mode:** cách màn hình được hiển thị.
5. **Invocation context:** ngữ cảnh gọi màn hình, bao gồm bản ghi, tham số và nguồn gọi.
6. **Screen lifecycle:** vòng đời mở, tải dữ liệu, chỉnh sửa, lưu, đóng và quay lại.
7. **Authorization:** quyền truy cập chức năng và dữ liệu.

Không suy ra presentation mode chỉ từ subsystem, screen ID, hậu tố A/B/C/D hoặc việc một màn hình được gọi là màn con.

Một màn hình có thể được gọi từ nhiều nơi với các presentation mode khác nhau nếu hợp đồng nghiệp vụ cho phép.

### 3. Chuẩn hóa quan hệ màn hình

Rà soát và mở rộng mô hình đăng ký màn hình hiện hữu. Ưu tiên tái sử dụng các trường đã có như `parentScreen`, `isMainEntry`, `navigationRelationship`, `contextContract` và các cấu trúc tương đương.

Mỗi quan hệ điều hướng cần xác định được:

- Screen nguồn.
- Screen đích.
- Loại quan hệ.
- Hành động kích hoạt.
- Presentation mode.
- Tham số đầu vào.
- Context cần truyền hoặc kế thừa.
- Chính sách bảo toàn trạng thái màn nguồn.
- Hành vi khi đóng hoặc quay lại.
- Quyền truy cập.
- Chính sách lưu, hủy và đồng bộ dữ liệu nếu có chỉnh sửa.

Các loại quan hệ phải hỗ trợ ít nhất:

- Màn danh sách → màn chi tiết.
- Màn danh sách → màn tạo mới.
- Màn chi tiết → màn chỉnh sửa.
- Màn cha → nhiều màn con.
- Màn con → màn cháu hoặc màn con của màn con.
- Màn hiện tại → một màn hình liên quan theo ngữ cảnh.
- Điều hướng chéo giữa các capability hoặc subsystem.
- Mở lại màn hình theo một context đã xác định.

Không giới hạn cấu trúc thành cây cha–con đơn giản. Một screen có thể được gọi từ nhiều nguồn; quan hệ điều hướng phải được mô hình hóa độc lập với danh tính màn hình.

Không tạo bản sao screen chỉ để đáp ứng những cách gọi khác nhau.

### 4. Chuẩn hóa Presentation Mode

Xây dựng một hợp đồng presentation thống nhất, tái sử dụng enum/type hiện có nếu dự án đã có.

Các mode tối thiểu:

- `page`: trang độc lập trong vùng nội dung chính.
- `modal`: hộp thoại phủ lên màn nguồn.
- `drawer`: panel trượt từ cạnh màn hình.
- `inline`: nội dung nhúng trong bố cục màn nguồn.

Có thể hỗ trợ thêm mode nếu có bằng chứng từ nghiệp vụ hoặc design system. Không thêm mode chỉ để xử lý tạm thời một lỗi.

Quy tắc lựa chọn:

- Xem hoặc sửa một bản ghi từ table: sử dụng modal hoặc drawer theo screen spec.
- Tạo mới: sử dụng mode được quy định cho luồng tạo mới.
- Xem chi tiết mở rộng hoặc phân tích nhiều vùng dữ liệu: theo screen spec và pattern nghiệp vụ.
- Chuyển sang một chức năng độc lập: sử dụng page.
- Nội dung nhúng thực sự thuộc bố cục màn nguồn: sử dụng inline.

Các ví dụ trên không được thay thế screen spec. Cần xác định mode theo nghiệp vụ và hợp đồng gọi màn hình.

**Nếu một hành động yêu cầu `modal`, hệ thống không được âm thầm render màn đích thành một `div` sibling trong normal document flow.** Nếu không thể thực hiện đúng mode, phải xử lý lỗi rõ ràng hoặc áp dụng fallback được khai báo minh bạch.

### 5. Shared Screen Orchestrator và Rendering Host

Kiểm tra kiến trúc hiện tại trước khi triển khai. Nếu đã có navigation dispatcher, screen registry, modal host hoặc renderer dùng chung, hãy mở rộng chúng thay vì tạo framework thứ hai.

Kiến trúc logic cần có các trách nhiệm tách biệt:

1. **Screen Registry:** cung cấp metadata và screen identity.
2. **Relationship Resolver:** xác định quan hệ gọi màn và hợp đồng đầu vào.
3. **Action Dispatcher:** chuyển hành động UI thành yêu cầu điều hướng có kiểu.
4. **Presentation Resolver:** xác định mode theo quy tắc và context.
5. **Screen Renderer:** render màn đích đúng mode.
6. **Overlay Host:** quản lý modal và drawer tập trung.
7. **Context Manager:** truyền tham số và bảo toàn context.
8. **Lifecycle Manager:** xử lý đóng, quay lại, xác nhận thay đổi và kết quả thao tác.
9. **Data Synchronization:** cập nhật hoặc invalidate dữ liệu khi thao tác thành công.
10. **Authorization Gate:** kiểm tra quyền truy cập tại đúng tầng.

Đây là phân chia trách nhiệm logic, không phải yêu cầu tạo mười module riêng biệt. Hãy giữ cấu trúc phù hợp với codebase, tránh overengineering.

Mọi cách mở màn hình cần đi qua cơ chế điều phối chung khi thuộc phạm vi điều hướng nội bộ. Không để từng component tự quyết định render screen đích bằng các phương pháp không thống nhất.

### 6. Quy tắc xử lý modal và drawer trên toàn hệ thống

Với mọi màn hình được mở bằng modal hoặc drawer:

- Render qua shared host tương ứng.
- Không làm thay đổi cấu trúc bố cục chính của màn nguồn.
- Bảo đảm stacking context, overlay, z-index và overflow chính xác.
- Truyền đúng record ID, query parameters và invocation context.
- Có hành vi đóng, quay lại và xử lý lỗi nhất quán.
- Giữ trạng thái màn nguồn khi đóng màn con.
- Hỗ trợ các cấp màn hình lồng nhau theo chính sách đã được định nghĩa.
- Quản lý focus và bàn phím phù hợp.
- Ngăn việc đóng ngoài ý muốn khi có dữ liệu chưa lưu.
- Không để modal cũ hiển thị dữ liệu của bản ghi mới do tái sử dụng component sai cách.
- Không để modal bị render hai lần do nhiều host hoặc nhiều luồng sự kiện.
- Không tự động chuyển sang inline hoặc page nếu mode yêu cầu là modal.

Đối với modal lồng nhau, phải có quy tắc stack, thứ tự đóng, focus và context. Không được chồng các modal tùy tiện.

### 7. Quy tắc bảo toàn trạng thái và dữ liệu

Khi mở màn B từ màn A, phải xác định rõ dữ liệu nào được truyền và trạng thái nào được giữ.

Ví dụ màn A là bảng giao dịch:

- Bộ lọc đang sử dụng.
- Từ khóa tìm kiếm.
- Trang hiện tại.
- Thứ tự sắp xếp.
- Vị trí cuộn.
- Bản ghi được chọn.
- Trạng thái bảng nếu có.

Khi đóng màn B, màn A phải được khôi phục theo context đã lưu, không tải lại hoặc reset vô điều kiện.

Nếu màn B chỉnh sửa dữ liệu:

- Xác định rõ trạng thái pristine/dirty.
- Lưu thành công phải trả về kết quả có cấu trúc.
- Màn A cập nhật dữ liệu bằng cơ chế hiện có.
- Hủy chỉnh sửa phải tuân thủ chính sách xác nhận.
- Không cập nhật giả vào table nếu thao tác lưu thất bại.
- Phân biệt rõ tạo mới, xem chi tiết và chỉnh sửa.

Context contract phải xác định tham số bắt buộc, tham số kế thừa và chính sách khôi phục. Không truyền một object toàn cục không kiểm soát cho mọi màn hình.

### 8. Tích hợp với Screen Spec và Design System

Rà soát screen spec, navigation metadata và design language hiện hữu.

Mỗi screen spec cần mô tả đủ những hành động mở màn hình quan trọng:

- Nguồn gọi.
- Trigger.
- Screen đích.
- Presentation mode.
- Input/context contract.
- Kết quả sau khi hoàn thành.
- Hành vi đóng và quay lại.

Không tạo một spec mới trùng lặp nếu cấu trúc hiện tại đã có vị trí phù hợp để bổ sung.

Các quy tắc về layout, modal, drawer, bảng, form, button và overlay phải được triển khai theo design system chung. Không để mỗi screen tự tạo một cách trình bày riêng.

Nếu screen spec và code mâu thuẫn, ghi nhận bằng chứng, xác định nguồn thẩm quyền theo quy tắc dự án và sửa đúng tầng. Không tự ý suy đoán nghiệp vụ.

### 9. Chiến lược triển khai

Thực hiện theo thứ tự:

**Bước 1 — Điều tra**

- Kiểm kê registry, dispatcher, renderer, modal host và navigation contract.
- Truy vết lỗi row click đã phát hiện.
- Tìm các luồng khác có nguy cơ render sai presentation mode.
- Xác định phạm vi ảnh hưởng và các thay đổi đang tồn tại.

**Bước 2 — Thiết kế và xác minh hợp đồng**

- Xác định cấu trúc dữ liệu và trách nhiệm của các thành phần.
- Tái sử dụng metadata hiện có.
- Kiểm tra tương thích ngược với page, modal, drawer, inline và điều hướng nhiều cấp.
- Chỉ thiết kế phần bổ sung thực sự cần thiết.

**Bước 3 — Triển khai nền tảng dùng chung**

- Sửa đúng tầng orchestrator hoặc renderer.
- Chuẩn hóa cách gọi screen.
- Hoàn thiện lifecycle, context và presentation host.
- Không viết các bản vá lặp lại cho từng screen.

**Bước 4 — Di chuyển và tích hợp**

- Di chuyển các luồng hiện hữu sang cơ chế dùng chung theo từng nhóm.
- Bắt đầu bằng các luồng table → detail/edit đang gặp lỗi.
- Mở rộng sang form, action button, nested screen và cross-screen navigation.
- Giữ nguyên hành vi hợp lệ hiện có.

**Bước 5 — Xác minh toàn hệ thống**

- Kiểm tra tất cả screen registry entries có khai báo quan hệ điều hướng.
- Kiểm tra các màn có action mở màn con nhưng thiếu presentation contract.
- Kiểm tra các luồng đang render trực tiếp component thay vì qua orchestrator.
- Phân loại ngoại lệ có chủ đích và lỗi cần sửa.
- Chạy test và xác minh bằng chứng trên các luồng đại diện.

Không yêu cầu sửa toàn bộ file hàng loạt trước khi chứng minh được hợp đồng dùng chung hoạt động đúng.

### 10. Kiểm thử kiến trúc bắt buộc

Xây dựng test phù hợp với hệ thống hiện tại cho các trường hợp:

1. Row click → modal detail.
2. Row action → modal edit.
3. Create action → create flow.
4. Screen A → B → C, trong đó C là màn con của B.
5. Một màn B được gọi từ nhiều màn nguồn khác nhau.
6. Điều hướng chéo giữa hai subsystem.
7. Đóng màn con và phục hồi trạng thái màn nguồn.
8. Lưu thành công, hủy và lỗi validation.
9. Modal lồng nhau theo chính sách.
10. Page độc lập không bị chuyển nhầm thành modal.
11. Drawer và inline vẫn render đúng hợp đồng.
12. Không có sibling panel xuất hiện ngoài ý muốn.
13. Không có lỗi runtime hoặc context thiếu bắt buộc.
14. Không mở trùng modal do click hoặc event propagation.
15. Quyền truy cập và tham số đầu vào được kiểm tra đúng.

Ưu tiên test tự động ở tầng resolver/dispatcher và component integration; bổ sung E2E cho những luồng quan trọng khi công cụ hiện có hỗ trợ.

### 11. Tiêu chí hoàn thành

Chỉ xác nhận hoàn thành khi:

- Có một cơ chế điều phối màn hình thống nhất.
- Quan hệ màn hình độc lập với presentation mode.
- Các screen sử dụng cùng hợp đồng mở màn hình.
- Không còn các luồng bắt buộc modal nhưng render thành sibling div.
- Context, lifecycle và trạng thái màn nguồn được bảo toàn đúng.
- Các mode page/modal/drawer/inline vẫn hoạt động đúng.
- Các quan hệ nhiều cấp và nhiều nguồn gọi được xử lý.
- Kiểm thử có bằng chứng thực tế.
- Không có lỗi hồi quy chưa được giải quyết hoặc che giấu.

Báo cáo bằng tiếng Việt, ngắn gọn và có bằng chứng. Nêu rõ kiến trúc cũ, nguyên nhân gốc, kiến trúc đã sửa, các luồng đã chuyển đổi, test thực tế và phần còn tồn đọng.

Không tuyên bố toàn hệ thống đã hoàn thành chỉ vì một vài màn đại diện đã PASS. Phải phân biệt rõ giữa nền tảng dùng chung đã hoàn thành và các screen chưa được tích hợp hoặc chưa được xác minh.

## Điểm kiến trúc cần phân biệt

Có ba lớp khác nhau cần được phân biệt:

1. Quan hệ màn hình: A mở B; B mở C; D cũng có thể mở B. Đây là quan hệ điều hướng và ngữ cảnh nghiệp vụ.
2. Cách hiển thị: B có thể là modal khi được gọi từ A, nhưng là page khi người dùng truy cập trực tiếp, nếu hợp đồng cho phép.
3. Vòng đời tương tác: Truyền bản ghi, tải dữ liệu, chỉnh sửa, lưu, hủy, đóng và khôi phục trạng thái màn nguồn.

Nếu chỉ chuẩn hóa modal mà bỏ qua hai lớp còn lại, Finora vẫn có thể gặp những lỗi tương tự: click button không mở gì, màn con mở sai vị trí, mất dữ liệu bảng sau khi đóng, hoặc màn C không biết nó được gọi từ B hay từ một màn khác.

Vì vậy, mục tiêu đúng không phải là “sửa lỗi modal”, mà là chuẩn hóa toàn bộ vòng đời điều hướng và hiển thị của màn hình trong Finora. Modal chỉ là một trường hợp cụ thể của cơ chế đó.
