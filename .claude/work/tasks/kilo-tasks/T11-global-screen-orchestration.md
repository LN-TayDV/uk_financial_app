# T11 — FINORA GLOBAL SCREEN ORCHESTRATION
## Root-Cause Fix + Shared Runtime Implementation + System-Wide Integration

## I. MỆNH LỆNH THỰC THI

Đây là nhiệm vụ triển khai kiến trúc điều phối màn hình dùng chung cho Finora, áp dụng trên toàn bộ hệ thống.

**Mục tiêu là sửa code runtime để mọi màn hình được mở, hiển thị, truyền context, xử lý lifecycle và quay lại đúng hợp đồng nghiệp vụ. Không phải chỉ audit, viết tài liệu hoặc chạy build.**

Tiếp tục công việc và phối hợp với các agent đang hoạt động. Không hủy, khởi động lại, ghi đè hoặc hoàn tác thay đổi của agent khác.

Ưu tiên theo thứ tự:

1. Xác định trạng thái code và các thay đổi đang diễn ra.
2. Truy vết nguyên nhân gốc của lỗi điều hướng/render hiện có.
3. Sửa cơ chế điều phối dùng chung.
4. Kiểm thử thay đổi.
5. Tích hợp các luồng màn hình hiện hữu.
6. Kiểm chứng độ bao phủ toàn hệ thống.

Không dừng sau bước kiểm kê hoặc thiết kế. Khi đã có đủ bằng chứng để xác định nguyên nhân, phải chuyển sang implementation ngay.

---

## II. QUY TẮC CHỐNG LẶP BUILD/TEST

Đây là điều kiện thực thi bắt buộc.

### 2.1. Không chạy build để thay thế việc triển khai

`npm run build` chỉ xác minh quá trình build, không chứng minh hành vi điều phối màn hình đúng.

Không chạy build lặp đi lặp lại khi source không đổi.

Quy trình bắt buộc:

`Kiểm tra trạng thái → Xác định nguyên nhân → Sửa code → Test liên quan → Build xác nhận`

Quy tắc:

- Tái sử dụng kết quả build gần nhất nếu kết quả đó phù hợp với trạng thái source hiện tại.
- Nếu chưa có baseline đáng tin cậy, chạy build một lần để ghi nhận trạng thái ban đầu.
- Sau đó truy vết code và sửa nguyên nhân.
- Chạy test mục tiêu sau khi sửa.
- Chỉ chạy lại build khi có thay đổi source cần xác minh hoặc lý do kỹ thuật cụ thể.
- Nếu test/build thất bại, đọc lỗi và sửa trước khi chạy lại.
- Không chạy cùng một lệnh nhiều lần mà không có thay đổi source, lỗi mới hoặc giả thuyết cần kiểm chứng mới.
- Không ghi log thủ công để giả lập kết quả thực thi.
- Không dùng việc tạo task, đọc file, thống kê hoặc viết báo cáo làm bằng chứng thay thế implementation.

Nếu không thể sửa tiếp, phải nêu blocker cụ thể cùng file, hàm và bằng chứng liên quan. Không tiếp tục lặp build để tạo hoạt động giả.

### 2.2. Điều kiện chuyển giai đoạn

Trong vòng implementation đầu tiên sau khi xác định nguyên nhân, phải có ít nhất một kết quả có thể kiểm tra:

- Code runtime đã được sửa tại đúng tầng dùng chung; hoặc
- Một test tái hiện lỗi đã được tạo, kèm bằng chứng xác định blocker thực sự ngăn việc sửa.

Ưu tiên sửa code ngay khi nguyên nhân đã rõ.

Không được kết thúc vòng làm việc chỉ bằng một báo cáo audit hoặc một build PASS.

---

## III. PHẠM VI VÀ BẢO VỆ THAY ĐỔI

Phạm vi là kiến trúc screen registry, navigation dispatcher, presentation resolver, screen renderer, modal/drawer host, context, lifecycle, đồng bộ dữ liệu và các luồng gọi màn hình liên quan.

Trước khi sửa:

- Kiểm tra Git status, diff và các file chưa được theo dõi.
- Xác định thay đổi nào có sẵn, thay đổi nào thuộc agent hiện tại và thay đổi nào có thể thuộc agent khác.
- Kiểm tra đúng repository, branch và worktree đang được sử dụng.
- Không reset, checkout, revert, xóa hoặc ghi đè thay đổi chưa được xác minh.
- Không chỉnh sửa ngoài phạm vi dự án hoặc các tài sản đã được bảo vệ.
- Không tạo framework điều hướng thứ hai nếu đã có cơ chế dùng chung.

Ưu tiên sửa tối thiểu nhưng đúng kiến trúc. Không tạo hàng loạt file, task, báo cáo hoặc thư mục mới nếu không cần thiết.

---

## IV. KIỂM TRA VÀ TRUY VẾT NGUYÊN NHÂN GỐC

Không giả định trước tên file hoặc nguyên nhân. Kiểm tra implementation thực tế để xác định:

- Screen registry và metadata.
- `parentScreen`, `isMainEntry`, `navigationRelationship`, `contextContract` hoặc cấu trúc tương đương.
- Navigation dispatcher và các hàm mở màn hình.
- Presentation mode resolver.
- Component renderer.
- Modal host và drawer host.
- Router và cơ chế giữ lại màn nguồn.
- Cơ chế truyền context, record ID và query parameters.
- Lifecycle của form, detail và màn chỉnh sửa.
- Các nơi mở component trực tiếp, bỏ qua orchestrator.
- Các nơi tự quyết định modal/page bằng điều kiện cục bộ.
- Các nơi gắn màn đích thành `div` hoặc sibling trong normal document flow.

Truy vết ít nhất một luồng lỗi hoàn chỉnh:

`UI Action → Dispatcher → Relationship Resolution → Context Validation → Presentation Resolution → Renderer/Overlay Host → Target Screen → Lifecycle → Close/Return → Source State Restoration`

Với từng bước, xác định dữ liệu đầu vào, kết quả và nơi quyết định bị mất hoặc bị ghi đè.

Không kết luận chỉ dựa trên tên biến, screen ID hoặc nội dung spec. Phải xác minh đường đi thực tế của lệnh gọi.

---

## V. MÔ HÌNH HỢP ĐỒNG SCREEN TOÀN HỆ THỐNG

Chuẩn hóa kiến trúc dựa trên code hiện hữu. Tái sử dụng các kiểu dữ liệu, registry và API đang có nếu phù hợp.

Phải phân biệt rõ bảy khái niệm:

1. **Screen identity:** định danh màn hình.
2. **Business ownership:** miền nghiệp vụ và capability sở hữu chức năng.
3. **Navigation relationship:** quan hệ gọi giữa các màn hình.
4. **Presentation mode:** cách hiển thị màn đích.
5. **Invocation context:** dữ liệu và nguồn gọi.
6. **Screen lifecycle:** mở, tải, chỉnh sửa, lưu, hủy, đóng và quay lại.
7. **Authorization:** quyền truy cập chức năng và dữ liệu.

Không suy ra presentation mode chỉ từ subsystem, screen ID, hậu tố A/B/C/D hoặc quan hệ cha–con.

Một screen có thể được gọi từ nhiều nguồn và có presentation mode khác nhau nếu hợp đồng nghiệp vụ cho phép. Không nhân bản screen chỉ để tạo nhiều cách hiển thị.

### 5.1. Navigation relationship

Mỗi quan hệ gọi màn hình cần xác định được, trực tiếp hoặc thông qua hợp đồng hiện hữu:

- Screen nguồn.
- Screen đích.
- Loại quan hệ.
- Action hoặc trigger.
- Presentation mode hoặc quy tắc phân giải mode.
- Tham số bắt buộc và tùy chọn.
- Invocation context.
- Chính sách giữ trạng thái màn nguồn.
- Hành vi đóng/quay lại.
- Quyền truy cập.
- Kết quả trả về và chính sách đồng bộ dữ liệu.
- Chính sách xử lý thay đổi chưa lưu nếu áp dụng.

Các quan hệ cần hỗ trợ:

- List → Detail.
- List → Create.
- Detail → Edit.
- Parent → nhiều child.
- Child → nested child.
- Screen liên quan theo context.
- Cross-navigation giữa capability/subsystem.
- Một screen được nhiều nguồn gọi.
- Mở lại screen với context đã xác định.

Không mô hình hóa toàn bộ hệ thống thành cây cha–con đơn giản. Screen identity và navigation relationship phải độc lập.

### 5.2. Presentation mode

Chuẩn hóa ít nhất:

- `page`: màn độc lập trong vùng nội dung chính.
- `modal`: hộp thoại phủ lên màn nguồn.
- `drawer`: panel trượt từ cạnh màn hình.
- `inline`: nội dung nhúng thực sự trong bố cục màn nguồn.

Tái sử dụng enum/type hiện có nếu đã tồn tại.

Presentation resolver phải xét hợp đồng gọi màn hình, context và quy tắc nghiệp vụ đã được xác định. Không hardcode điều kiện riêng cho từng screen ID để che lỗi.

Nếu yêu cầu là `modal`, renderer phải tạo modal thực sự thông qua shared modal host. Không được âm thầm chuyển thành sibling `div`, inline panel hoặc page.

Nếu mode không hợp lệ hoặc không thể render, trả về lỗi có thể nhận biết hoặc sử dụng fallback được khai báo minh bạch trong hợp đồng. Không tự động thay đổi mode mà không có quy tắc.

---

## VI. SHARED ORCHESTRATOR VÀ RENDERING HOST

Kiểm tra cơ chế hiện có rồi hoàn thiện các trách nhiệm logic sau. Đây không phải yêu cầu tạo một module cho mỗi dòng.

### 6.1. Registry

Cung cấp screen identity, metadata, capability, route/component mapping và các contract liên quan.

Registry không tự quyết định mọi presentation mode chỉ dựa trên danh tính màn hình.

### 6.2. Relationship resolver

Xác định quan hệ gọi, tính hợp lệ của nguồn gọi, tham số bắt buộc và các quy tắc context.

Không mặc định screen chỉ có một parent duy nhất.

### 6.3. Action dispatcher

Nhận yêu cầu mở màn hình có kiểu từ button, table, form và các UI action khác.

Không để từng component tự dựng cơ chế render màn đích khác nhau.

### 6.4. Presentation resolver

Giải quyết mode theo navigation contract, context và quy tắc đã xác định.

Không suy diễn mode từ hậu tố screen ID hoặc quan hệ cha–con.

### 6.5. Screen renderer

Chịu trách nhiệm render màn đích theo mode đã phân giải. Không âm thầm bỏ qua mode được yêu cầu.

### 6.6. Overlay host

Quản lý modal và drawer tập trung, bao gồm stacking, close, focus, context và kết quả trả về.

Tái sử dụng host hiện có nếu đáp ứng được hợp đồng.

### 6.7. Context và lifecycle manager

Quản lý context có kiểu, tham số bắt buộc, dữ liệu nguồn gọi, kết quả thao tác, dirty state, đóng và khôi phục trạng thái màn nguồn.

Không truyền một object toàn cục không kiểm soát cho mọi screen.

### 6.8. Data synchronization và authorization

Sau khi thao tác thành công, trả về kết quả có cấu trúc để màn nguồn cập nhật hoặc invalidate dữ liệu bằng cơ chế hiện có.

Kiểm tra quyền tại tầng phù hợp. Không coi việc ẩn button ở frontend là cơ chế bảo vệ dữ liệu duy nhất nếu backend có authorization.

---

## VII. MODAL, DRAWER VÀ NESTED PRESENTATION

Mọi screen được mở bằng modal hoặc drawer phải sử dụng host tương ứng.

Bảo đảm:

- Màn nguồn không bị thay đổi cấu trúc bố cục ngoài ý muốn.
- Overlay, z-index, stacking context và overflow đúng.
- Truyền đúng record ID, tham số và invocation context.
- Không render trùng cùng một overlay.
- Không hiển thị dữ liệu của record cũ khi chuyển record.
- Không làm mất state màn nguồn.
- Có hành vi đóng, quay lại và xử lý lỗi nhất quán.
- Có xử lý bàn phím, focus và khả năng tiếp cận phù hợp.
- Không đóng ngoài ý muốn khi có thay đổi chưa lưu.
- Không tự chuyển sang mode khác nếu chưa có fallback được khai báo.

Đối với modal lồng nhau:

- Có quy tắc stack rõ ràng.
- Chỉ modal trên cùng nhận tương tác.
- Đóng modal con không tự động đóng modal cha.
- Context được liên kết đúng với từng invocation.
- Focus được trả về đúng phần tử gọi khi đóng.
- Không chồng modal bằng các luồng render độc lập không được quản lý.

Nếu design system hiện có chưa hỗ trợ một trường hợp, xác định cách mở rộng tối thiểu và tương thích ngược.

---

## VIII. CONTEXT VÀ BẢO TOÀN TRẠNG THÁI

Khi mở B từ A, phải xác định trạng thái nào được giữ và dữ liệu nào được truyền.

Đối với màn danh sách, có thể bao gồm:

- Filter.
- Search query.
- Page index.
- Sort state.
- Scroll position.
- Selected record.
- Table state khác đang được sử dụng.

Khi đóng B, khôi phục A theo chính sách đã khai báo. Không reset hoặc tải lại vô điều kiện.

Đối với luồng chỉnh sửa:

- Phân biệt create, view và edit.
- Xác định pristine/dirty state.
- Validation thất bại phải giữ lại dữ liệu người dùng nhập.
- Lưu thất bại không được cập nhật giả dữ liệu màn nguồn.
- Lưu thành công trả về kết quả có cấu trúc.
- Hủy phải tuân thủ chính sách xác nhận khi có thay đổi chưa lưu.
- Màn nguồn cập nhật theo cơ chế hiện hữu.
- Context bắt buộc bị thiếu phải tạo lỗi rõ ràng, không âm thầm dùng giá trị giả.

Ưu tiên dùng state management và data layer hiện có; không xây hệ thống persistence hoặc synchronization mới nếu chưa cần thiết.

---

## IX. SCREEN SPEC VÀ DESIGN SYSTEM

Rà soát các screen spec và metadata hiện hữu để xác định nguồn thẩm quyền theo quy tắc của dự án.

Các action quan trọng phải mô tả được:

- Nguồn gọi và trigger.
- Screen đích.
- Presentation mode.
- Input/context contract.
- Kết quả sau khi hoàn thành.
- Hành vi đóng/quay lại.
- Chính sách lưu, hủy và đồng bộ dữ liệu nếu áp dụng.

Bổ sung vào cấu trúc hiện có. Không tạo spec trùng lặp hoặc viết lại hàng loạt tài liệu không liên quan.

Nếu spec và runtime mâu thuẫn:

1. Xác định nội dung mâu thuẫn.
2. Kiểm tra nguồn thẩm quyền.
3. Xác định hành vi nghiệp vụ dự kiến.
4. Sửa đúng tầng.
5. Bổ sung test ngăn hồi quy.

Không tự suy đoán nghiệp vụ chỉ để làm cho test PASS.

---

## X. TRIỂN KHAI THEO VERTICAL SLICE

Không kiểm kê toàn bộ hệ thống xong mới bắt đầu code.

### Slice 1 — Chứng minh cơ chế dùng chung

Chọn một luồng table → detail/edit đang tồn tại và có thể tái hiện.

Thực hiện liên tục:

1. Xác định source action.
2. Truy vết dispatcher và renderer.
3. Tái hiện hoặc viết test cho lỗi.
4. Sửa tầng dùng chung.
5. Kiểm tra mode, context và lifecycle.
6. Chạy test mục tiêu.
7. Kiểm tra diff và hồi quy liên quan.

Chỉ chuyển sang slice tiếp theo sau khi slice đầu có bằng chứng đủ tin cậy.

### Slice 2 — Các luồng quan trọng

Mở rộng sang:

- Create flow.
- Detail → Edit.
- Nested screen A → B → C.
- Một screen được gọi từ nhiều nguồn.
- Cross-navigation giữa capability/subsystem.
- Drawer và inline.

Tích hợp theo nhóm luồng có cùng contract, không viết bản vá riêng cho từng screen.

### Slice 3 — Bao phủ toàn hệ thống

Quét registry và các điểm mở screen để tìm:

- Metadata thiếu hoặc không nhất quán.
- Action mở màn hình bỏ qua dispatcher.
- Mode bị ghi đè hoặc mất trên đường truyền.
- Component render trực tiếp không theo hợp đồng.
- Context bắt buộc chưa được truyền.
- Lifecycle và synchronization chưa hoàn thiện.

Phân loại mỗi phát hiện thành:
- Đã xử lý.
- Cần xử lý.
- Ngoại lệ có chủ đích.
- Chưa xác minh.

Không tuyên bố toàn hệ thống hoàn tất chỉ vì các slice đại diện đã PASS.

---

## XI. KIỂM THỬ KIẾN TRÚC

Sử dụng framework test đã có trong repository. Không cài thêm dependency lớn nếu chưa chứng minh cần thiết.

Kiểm thử các trường hợp:

1. Row click → modal detail.
2. Row action → modal edit.
3. Create action → đúng create flow.
4. A → B → C.
5. B được gọi từ nhiều nguồn khác nhau.
6. Điều hướng chéo giữa subsystem.
7. Đóng child → phục hồi source state.
8. Save success.
9. Cancel khi pristine.
10. Cancel khi dirty.
11. Validation/save failure.
12. Nested modal theo stack policy.
13. Page độc lập vẫn là page.
14. Drawer render đúng.
15. Inline render đúng.
16. Không có sibling panel khi yêu cầu modal.
17. Không có duplicate overlay.
18. Thiếu context bắt buộc được xử lý rõ ràng.
19. Không hiển thị nhầm record do component reuse.
20. Authorization được áp dụng tại các tầng phù hợp.

Ưu tiên unit test cho resolver/dispatcher và integration test cho renderer/host. Bổ sung E2E nếu hạ tầng hiện tại hỗ trợ.

Nếu không có môi trường chạy E2E, ghi rõ giới hạn và dùng test phù hợp khác. Không giả vờ đã kiểm tra giao diện trực tiếp.

---

## XII. TIÊU CHÍ HOÀN THÀNH

Chỉ xác nhận hoàn thành từng hạng mục khi có bằng chứng thực tế:

- Có cơ chế điều phối dùng chung được sử dụng bởi các luồng đã tích hợp.
- Navigation relationship độc lập với presentation mode.
- Page, modal, drawer và inline được render theo đúng contract.
- Context và lifecycle được truyền, xử lý và khôi phục đúng.
- Có hỗ trợ nested navigation và nhiều nguồn gọi.
- Dữ liệu màn nguồn chỉ được cập nhật theo kết quả thao tác hợp lệ.
- Các luồng đã di chuyển không còn bypass orchestrator ngoài ngoại lệ được ghi nhận.
- Test mục tiêu chứng minh hành vi mong đợi.
- Build xác nhận trạng thái source sau thay đổi.
- Phạm vi chưa tích hợp và lỗi còn tồn tại được nêu rõ.

Phải phân biệt:
- Shared orchestration foundation đã hoàn thành.
- Các screen đã tích hợp.
- Các screen đã được test.
- Các screen chưa tích hợp hoặc chưa xác minh.

Không dùng một kết quả build PASS để đại diện cho cả bốn trạng thái.

---

## XIII. QUY ĐỊNH BÁO CÁO

Báo cáo ngắn gọn bằng tiếng Việt, chỉ gồm:

1. Nguyên nhân gốc được xác minh.
2. Các file/hàm runtime đã thay đổi.
3. Hành vi trước và sau sửa.
4. Test thực sự đã chạy và kết quả.
5. Build thực sự đã chạy và lý do chạy.
6. Phạm vi screen đã tích hợp.
7. Những việc còn lại và blocker cụ thể.

Không báo cáo PASS dựa trên log tự ghi.
Không báo cáo triển khai nếu chỉ thay đổi tài liệu.
Không báo cáo đã kiểm thử nếu chỉ đọc code.
Không báo cáo toàn hệ thống hoàn thành khi còn screen chưa được tích hợp hoặc xác minh.

## XIV. LỆNH BẮT ĐẦU

Tiếp tục từ trạng thái repository hiện tại.

**Bước đầu tiên: kiểm tra Git status/diff, xác định worktree đang hoạt động và truy vết luồng render thực tế. Sau đó sửa nguyên nhân gốc tại tầng dùng chung, chạy test mục tiêu và tiếp tục tích hợp.**

Không lặp lại `npm run build` nếu source chưa thay đổi và không có lý do kỹ thuật.

Không dừng ở audit hoặc thiết kế.

**BẮT ĐẦU IMPLEMENTATION NGAY.**
