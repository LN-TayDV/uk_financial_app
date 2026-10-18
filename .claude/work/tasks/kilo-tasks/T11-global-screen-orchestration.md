# FINORA T11 — MASTER SCREEN REDESIGN & IMPLEMENTATION MANDATE
## DOMAIN-FIRST → SPEC-DRIVEN LAYOUT REDESIGN → VUE IMPLEMENTATION → BEHAVIORAL VERIFICATION

**Mệnh lệnh thực thi bắt buộc. Không chỉ kiểm toán, không chỉ lập kế hoạch, không chỉ chạy validator/build.**

---

# PHẦN I — MỤC TIÊU VÀ PHẠM VI

## 1. Mục tiêu cuối cùng

Thực hiện chương trình nâng cấp toàn bộ hệ thống màn hình Finora bằng cách nghiên cứu nghiệp vụ, hoàn thiện SPEC khi cần thiết, redesign layout và trực tiếp triển khai Vue prototype.

Mục tiêu ưu tiên cao nhất là:

**Mỗi màn hình Vue phải thể hiện đúng cấu trúc nghiệp vụ, bố cục, phân cấp thông tin, vùng dữ liệu, hành động và tương tác được quy định trong Screen SPEC đã xác minh.**

Không lấy giao diện hiện tại làm chuẩn mặc định. Không tự thiết kế theo sở thích cá nhân rồi sửa SPEC để hợp thức hóa code. Không coi việc thêm CSS, component, card, KPI hoặc toolbar là một cuộc redesign thành công.

Kết quả phải là những màn hình được triển khai thực tế, phù hợp với nghiệp vụ và có bằng chứng xác minh.

## 2. Phạm vi repository

Repository:

`C:\Users\PC\Documents\AI_project\uk_financial_app`

Nguồn domain, SPEC và design authority:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens`

Phạm vi triển khai giao diện chính:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\prototype`

Các module dùng chung như router, navigation registry, presentation resolver, modal/drawer host, i18n hoặc design system chỉ được sửa khi thực sự cần thiết và nằm trong phạm vi được phép.

Trước khi bắt đầu, phải xác minh cấu trúc thư mục và đường dẫn thực tế. Không giả định cấu trúc từ báo cáo cũ nếu chưa đối chiếu.

## 3. Bảo toàn công việc đang thực hiện

Đây là nhiệm vụ tiếp nối công việc hiện tại, không phải lý do để khởi động lại toàn bộ dự án.

Bắt buộc:

- Kiểm tra Git status và diff trước khi sửa.
- Nhận diện thay đổi đã có, thay đổi đang thực hiện và file có nguy cơ xung đột.
- Không reset, rollback hoặc ghi đè mù quáng.
- Không xóa hoặc di chuyển hàng loạt file.
- Không khởi động nhiều build/test trùng nhau.
- Không tạo task, log, report hoặc thư mục mới nếu đã có cơ chế tương đương.
- Tái sử dụng Master TODO và tài liệu hiện hữu khi phù hợp.
- Không sửa tài liệu domain nguồn hoặc kiến trúc ngoài phạm vi được phép.

Nếu có nhiều agent đang hoạt động, tránh sửa đồng thời cùng một file. Tiếp tục xử lý các phần độc lập có thể thực hiện an toàn.

---

# PHẦN II — THỨ TỰ ƯU TIÊN TUYỆT ĐỐI

Mọi công việc phải tuân theo thứ tự:

1. Đọc domain và kiến trúc liên quan.
2. Đọc Screen SPEC có thẩm quyền.
3. Kiểm tra Vue prototype hiện tại.
4. Xác định sai lệch giữa nghiệp vụ, SPEC và giao diện.
5. Nghiên cứu giải pháp trình bày phù hợp nếu cần.
6. Quyết định layout và cập nhật SPEC nếu thiết kế hiện tại chưa đúng.
7. Xác minh SPEC đã cập nhật.
8. Trực tiếp sửa Vue, TypeScript, CSS và i18n liên quan.
9. Kiểm tra tương tác, điều hướng và dữ liệu hiển thị.
10. Chạy các test cần thiết và ghi nhận bằng chứng.
11. Cập nhật Master TODO.
12. Chuyển sang màn hình hoặc batch tiếp theo.

**Không được thay thế bước triển khai Vue bằng bất kỳ hoạt động nào khác.**

Build, typecheck, validator, inventory và báo cáo chỉ là công cụ hỗ trợ. Chúng không phải sản phẩm cuối cùng.

Nếu đã đủ thông tin để triển khai một màn hình, phải triển khai ngay trong cùng vòng công việc, không chờ khảo sát toàn bộ hệ thống mới bắt đầu sửa code.

---

# PHẦN III — KHẢO SÁT TOÀN BỘ VÀ MASTER TODO DUY NHẤT

## 4. Kiểm kê toàn bộ phạm vi

Thực hiện một lần việc kiểm kê có hệ thống các màn hình thuộc phạm vi `.claude\screens`, bao gồm:

- Screen ID và tên nghiệp vụ.
- SPEC tương ứng.
- Vue prototype tương ứng.
- Các biến thể và trạng thái của màn hình.
- Modal, dialog, drawer và nested tabs được mô tả trong SPEC.
- Quan hệ cha–con và liên kết điều hướng theo ngữ cảnh.
- Các component, composable, registry và service dùng chung.
- Những màn hình chưa có prototype hoặc chỉ là stub.
- Những màn hình có SPEC nhưng chưa có đủ bằng chứng nghiệp vụ.

Không suy ra số lượng màn hình chỉ từ số file Vue hoặc số SPEC. Xác định danh tính màn hình theo registry, ID, biến thể và cấu trúc thực tế.

Không coi mỗi modal là một màn hình độc lập nếu kiến trúc dự án quy định nó là presentation mode của màn hình khác. Đồng thời, không bỏ sót các luồng modal/drawer chỉ vì chúng không có file SPEC riêng.

## 5. Tạo hoặc cập nhật Master TODO

Chỉ sử dụng **một Master TODO duy nhất** trong vị trí quản lý công việc hiện hữu của dự án. Không tạo thêm bản sao nếu đã có file phù hợp.

Master TODO phải bao phủ toàn bộ màn hình đã kiểm kê.

Mỗi mục phải có:

- Screen ID và tên nghiệp vụ.
- Đường dẫn SPEC và prototype.
- Domain/bounded context.
- Use case chính.
- Các màn hình liên quan và quan hệ điều hướng.
- Sai lệch đã xác minh giữa Domain, SPEC và Vue.
- Vấn đề layout và tương tác.
- Nhu cầu cập nhật SPEC.
- Công việc triển khai Vue.
- Phụ thuộc và blocker.
- Mức độ ưu tiên cùng lý do.
- Trạng thái và bằng chứng nghiệm thu.

Dùng trạng thái phản ánh đúng công việc, ví dụ:

- `NOT_ASSESSED`
- `RESEARCHED`
- `SPEC_UPDATE_REQUIRED`
- `SPEC_VERIFIED`
- `IMPLEMENTING`
- `IMPLEMENTED`
- `VERIFYING`
- `DONE`
- `BLOCKED`

Điều chỉnh tên trạng thái theo convention hiện có nếu dự án đã có chuẩn.

Không đánh dấu `DONE` chỉ vì SPEC tồn tại, code biên dịch thành công hoặc component đã được import.

## 6. Ưu tiên thực hiện

Ưu tiên dựa trên:

1. Sai lệch nghiêm trọng giữa Domain và SPEC.
2. Layout hiện tại trái với SPEC.
3. Lỗi workflow hoặc hành vi khiến người dùng không thể hoàn thành nghiệp vụ.
4. Lỗi điều hướng, mất context hoặc sai presentation mode.
5. Lỗi dữ liệu và calculation có thể ảnh hưởng quyết định tài chính.
6. Màn hình quan trọng được nhiều workflow sử dụng.
7. Vấn đề i18n và tính nhất quán ảnh hưởng diện rộng.
8. Những cải tiến chất lượng khác.

Không chỉ chọn màn hình dễ sửa để tăng số lượng PASS.

Master TODO là công cụ điều phối. Sau khi hoàn thành kiểm kê cần thiết, tiếp tục implementation liên tục cho đến khi hết phạm vi khả thi.

---

# PHẦN IV — DOMAIN VÀ SPEC LÀ NGUỒN QUYẾT ĐỊNH

## 7. Nghiên cứu đúng nguồn có thẩm quyền

Trước khi redesign mỗi màn hình, đọc những tài liệu thực sự liên quan:

- Domain và bounded context.
- Use case và workflow.
- Entity model, data contract và nguồn dữ liệu.
- Business rules và calculation specification.
- Screen SPEC.
- Screen Design Language.
- Financial layout patterns.
- Navigation và presentation contracts.
- Vue prototype cùng các dependency liên quan.

Chỉ truy xuất tài liệu cần thiết cho màn hình đang xử lý. Không đọc hàng loạt tài liệu không liên quan để tạo cảm giác đã nghiên cứu đầy đủ.

Khi có mâu thuẫn, ưu tiên theo authority được kiến trúc dự án quy định. Không mặc định Vue hiện tại là đúng và cũng không mặc định mọi SPEC đều đúng.

Nếu SPEC mâu thuẫn với domain hoặc business rules có thẩm quyền:

1. Xác định rõ mâu thuẫn.
2. Truy nguyên bằng chứng.
3. Cập nhật SPEC theo đúng quy trình được phép.
4. Xác minh lại SPEC.
5. Sau đó mới tiếp tục implementation.

Không tự sửa nguồn domain chỉ để phù hợp với code hoặc giao diện.

## 8. Xác định trách nhiệm nghiệp vụ của màn hình

Với mỗi màn hình, phải xác định:

- Người dùng đang cố gắng hoàn thành công việc gì?
- Màn hình cần hỗ trợ xem, nhập, so sánh, phân tích hay ra quyết định gì?
- Entity và dữ liệu nào cần xuất hiện?
- Các hành động chính và phụ là gì?
- Nội dung nào cần ưu tiên thị giác?
- Dữ liệu nào cần hiển thị đồng thời để người dùng so sánh?
- Hành động nào mở màn hình khác, modal hoặc drawer?
- Context nào phải truyền đi và khôi phục khi quay lại?
- Những trạng thái nghiệp vụ và trạng thái dữ liệu nào có thể xảy ra?

Không thêm nghiệp vụ, KPI, công thức, cảnh báo hoặc action chỉ vì các sản phẩm khác có chúng.

Nếu thiếu căn cứ, ghi nhận `UNVERIFIED` hoặc `DOMAIN_GAP` theo convention hiện hữu và chỉ triển khai phần có đủ cơ sở.

---

# PHẦN V — REDESIGN LAYOUT ĐÚNG SPEC

## 9. SPEC phải chuyển thành quyết định layout cụ thể

Với từng màn hình, chuyển yêu cầu của SPEC thành cấu trúc có thể kiểm tra trực tiếp trong Vue.

Xác định các yếu tố mà SPEC thực sự yêu cầu:

- Business title và context.
- Thứ tự section.
- Header và toolbar.
- Primary actions và secondary actions.
- Filter, search và query controls.
- Bảng dữ liệu, ma trận, biểu đồ và vùng phân tích.
- Form nhập liệu và validation.
- Detail panel hoặc master–detail.
- Tabs và nested tabs.
- Modal, drawer, dialog và presentation mode.
- Empty, loading, error, unavailable và success states.
- Đường điều hướng và hành vi quay lại.
- Responsive behavior.

Không bắt buộc mọi màn hình phải có tất cả các thành phần trên. Chỉ triển khai những thành phần có căn cứ từ nghiệp vụ và SPEC.

## 10. Wireframe và cấu trúc thông tin

Nếu SPEC có wireframe, dùng nó làm căn cứ đối chiếu trực tiếp.

Nếu SPEC thiếu wireframe hoặc wireframe không đủ rõ để triển khai:

1. Nghiên cứu workflow và yêu cầu nghiệp vụ.
2. Xác định layout phù hợp.
3. Cập nhật wireframe theo chuẩn hiện hữu của SPEC.
4. Kiểm tra các thành phần, trạng thái và tương tác.
5. Xác minh SPEC trước khi triển khai Vue.

Giữ nguyên cấu trúc và các section bắt buộc của SPEC theo convention dự án.

Không viết wireframe mang tính hình thức mà không phản ánh được bố cục thực tế.

Không dùng mô tả chung chung như “có bảng dữ liệu”, “có các nút hành động” khi nghiệp vụ yêu cầu chỉ rõ vị trí, nội dung và quan hệ của chúng.

## 11. Lựa chọn presentation pattern theo nghiệp vụ

Có thể sử dụng các pattern như:

- Data Table / List.
- Master–Detail.
- Detail Page.
- Detail Drawer.
- Transaction Entry/Edit Form.
- Portfolio Analytics Workspace.
- Financial Statement Workspace.
- Reporting and Comparison Workspace.
- Configuration Workspace.

Đây là các lựa chọn, không phải checklist bắt buộc.

Không áp dụng một `FinancialPageLayout` chung cho toàn bộ màn hình. Shared components chỉ chuẩn hóa các thành phần dùng chung; không được làm mất cấu trúc nghiệp vụ riêng.

Không đưa Screen ID vào business title chính nếu SPEC không yêu cầu.

Không trộn tiêu đề, bộ lọc, thao tác và vùng dữ liệu thành một khối thiếu phân cấp.

Không thêm card, chart, tab, KPI hoặc toolbar chỉ để tạo cảm giác giao diện hiện đại.

## 12. Nghiên cứu thiết kế bên ngoài

Khi cần cải thiện layout, có thể nghiên cứu sản phẩm tài chính chuyên nghiệp, design systems và các tài liệu thiết kế có thể kiểm chứng.

Chỉ dùng nghiên cứu bên ngoài để cải thiện cách trình bày, khả năng đọc dữ liệu, mật độ thông tin, thao tác và trải nghiệm.

Không sao chép máy móc. Không sử dụng giao diện tham khảo để tự suy ra nghiệp vụ, công thức hoặc business rules của Finora.

Nếu layout hiện tại đã phù hợp với domain và SPEC, giữ nguyên sau khi đã kiểm chứng. Redesign có nghĩa là cải thiện dựa trên bằng chứng, không phải bắt buộc thay đổi mọi thứ.

---

# PHẦN VI — TRIỂN KHAI VUE TRỰC TIẾP

## 13. Phạm vi implementation

Ưu tiên sửa trực tiếp trong:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\prototype`

Tuân thủ naming convention hiện hữu. Ví dụ:

- Vue component: `index.vue`
- TypeScript: `gov001.a.ts`
- CSS: `gov001.a.css`

Các tên ví dụ chỉ minh họa convention đã được sử dụng trong dự án. Xác minh cấu trúc thực tế trước khi tạo hoặc đổi tên file.

Không tạo component hoặc file mới chỉ để né việc sửa component hiện hữu.

## 14. Quy trình implementation cho mỗi màn hình

Sau khi SPEC đã được xác minh:

1. Đọc Vue và dependency liên quan.
2. Đối chiếu cấu trúc hiện tại với SPEC.
3. Sửa template theo layout đã được xác định.
4. Tổ chức lại header, actions, filters, data và detail.
5. Sửa table, matrix, chart, form, tabs và overlays theo yêu cầu.
6. Kết nối handlers và navigation contracts.
7. Truyền đúng entity ID, required params và invocation context.
8. Bảo toàn state khi mở/đóng màn con và khi quay lại.
9. Hoàn thiện TypeScript types.
10. Hoàn thiện i18n.
11. Xử lý các trạng thái giao diện cần thiết.
12. Kiểm tra lại layout với SPEC.
13. Chạy kiểm thử phù hợp.
14. Cập nhật Master TODO.
15. Tiếp tục màn hình tiếp theo.

Không dừng sau bước đọc, thiết kế hoặc lập danh sách.

## 15. Tương tác phải hoạt động thực tế

Không chấp nhận các thành phần chỉ có vẻ tương tác.

- Button phải thực hiện đúng hành động được quy định.
- Tab phải đổi nội dung thực tế.
- Filter phải ảnh hưởng đến tập dữ liệu.
- Search phải có logic tìm kiếm phù hợp.
- Row click hoặc entity link phải mở đúng detail.
- Modal và drawer phải tuân thủ presentation contract.
- Submit phải validate và thực hiện đúng luồng đã hỗ trợ.
- Cancel và Close phải khôi phục trạng thái đúng quy định.
- Navigation phải truyền context chính xác.
- Toast hoặc success state chỉ xuất hiện khi hành động tương ứng thực sự thành công.

Nếu backend/API chưa tồn tại, không giả vờ đã lưu dữ liệu. Chỉ dùng mock có nguồn gốc rõ ràng khi được phép, giữ hợp đồng dữ liệu phù hợp và thể hiện đúng trạng thái chưa có backend.

Không tự tạo business rules hoặc workflow để làm nút có vẻ hoạt động.

## 16. Xử lý kiến trúc dùng chung

Nếu nhiều màn hình gặp cùng lỗi trong:

- Router.
- Screen registry.
- Navigation dispatcher.
- Presentation resolver.
- Modal/drawer host.
- Context contract.
- I18n infrastructure.
- Shared financial components.

Hãy truy nguyên nguyên nhân gốc và sửa đúng tầng kiến trúc trong phạm vi cho phép.

Sau khi sửa, kiểm tra các màn hình phụ thuộc bị ảnh hưởng.

Không tạo framework thứ hai hoặc viết điều kiện đặc biệt theo từng Screen ID để né lỗi kiến trúc chung.

Đồng thời, không dùng lý do “cần hoàn thiện kiến trúc toàn hệ thống” để trì hoãn những màn hình đã đủ điều kiện triển khai.

---

# PHẦN VII — ĐIỀU HƯỚNG VÀ QUAN HỆ MÀN HÌNH

## 17. Điều hướng dựa trên quan hệ nghiệp vụ

Không coi mọi màn hình là một entry ngang hàng trong sidebar.

Phải tuân thủ registry và navigation contract hiện có để phân biệt:

- Màn hình chính.
- Màn hình con.
- Màn hình được mở theo ngữ cảnh.
- Modal hoặc drawer.
- Màn hình có quan hệ lồng nhau.
- Màn hình có thể được mở từ nhiều nguồn.

Ví dụ, quan hệ `A → B/C/D` không có nghĩa B, C, D đều phải xuất hiện như entry độc lập trong sidebar.

Một màn hình có thể là con của màn hình khác theo ngữ cảnh. Nếu contract cho phép, C có thể được mở từ B ngay cả khi B và C cùng nằm trong một nhánh điều hướng lớn hơn.

Không hardcode quan hệ này chỉ dựa trên tên Screen ID. Đọc registry, SPEC và contract có thẩm quyền.

## 18. Truyền context và quản lý trạng thái

Khi mở màn hình con, modal hoặc drawer, kiểm tra:

- Entity ID.
- Required params.
- Invocation context.
- Presentation mode.
- State cần kế thừa.
- State cần khôi phục khi quay lại.
- Hành vi refresh hoặc đồng bộ dữ liệu.
- Hành vi khi thiếu context hoặc entity không tồn tại.

Không để nút mở màn hình chỉ đóng modal hoặc reset form mà không thực hiện use case thực sự.

Không tự tạo một navigation contract mới nếu dự án đã có cơ chế tương đương.

---

# PHẦN VIII — I18N VÀ THUẬT NGỮ TÀI CHÍNH

## 19. Chất lượng i18n

Kiểm tra các nội dung hiển thị trong phạm vi đã sửa:

- Business title.
- Labels và field names.
- Tabs.
- Buttons và action menus.
- Tooltips.
- Modal/drawer titles.
- Validation messages.
- Empty/loading/error states.
- Confirmation và toast messages.
- Các thuật ngữ tài chính.

Tiếng Việt phải tự nhiên, đúng ngữ nghĩa nghiệp vụ và thống nhất thuật ngữ tài chính. Tiếng Anh phải tự nhiên, không dịch máy móc theo từng từ.

Không hardcode text trực tiếp trong template nếu dự án yêu cầu i18n.

Tuân thủ convention về i18n key hiện hữu. Không tự tạo quy ước key khác hoặc dùng key theo trạng thái nếu convention yêu cầu sequence keys.

Không tuyên bố i18n hoàn chỉnh chỉ vì build thành công.

---

# PHẦN IX — DATA VÀ EVIDENCE

## 20. Không bịa dữ liệu hoặc nghiệp vụ

Mọi dữ liệu và thành phần nghiệp vụ quan trọng phải có nguồn hoặc trạng thái bằng chứng phù hợp.

Phân biệt các trạng thái theo convention hiện hữu, ví dụ:

- `VERIFIED`
- `DERIVED`
- `MOCK`
- `UNVERIFIED`
- `DOMAIN_GAP`

Không dùng dữ liệu giả để thể hiện như dữ liệu thật. Không bịa API, database schema, công thức, KPI, ngưỡng cảnh báo hoặc calculation results.

Nếu dùng mock data, phải xác định đó là mock và bảo đảm nó phản ánh đúng data contract của màn hình.

Nếu domain chưa cung cấp đủ dữ liệu, không tự điền các giá trị có vẻ hợp lý rồi dùng chúng làm bằng chứng giao diện hoạt động.

---

# PHẦN X — CHỐNG CHẠY BUILD THAY CHO TRIỂN KHAI

## 21. Build là verification, không phải kết quả công việc

Cấm các hành vi:

- Chạy build liên tục nhưng không sửa code.
- Chạy nhiều build/test trùng nhau.
- Dùng build PASS để kết luận layout đúng.
- Dùng số lượng file đã sửa làm đại diện cho số màn hình đã hoàn thành.
- Tạo log chỉ ghi PASS rồi dừng nhiệm vụ.
- Dừng sau khi tạo TODO hoặc SPEC.
- Chạy validator lặp lại để tạo cảm giác tiến độ.
- Tuyên bố đã kiểm tra giao diện nếu chưa thực sự render hoặc kiểm tra bằng công cụ phù hợp.

Quy trình verification:

1. Sửa code.
2. Đọc diff.
3. Chạy test liên quan.
4. Chạy typecheck/build khi cần.
5. Kiểm tra và sửa lỗi.
6. Chạy lại bài test bị ảnh hưởng.
7. Kiểm tra giao diện thực tế nếu môi trường hỗ trợ.
8. Ghi bằng chứng và tiếp tục batch kế tiếp.

Nếu chưa có thay đổi code mới, không chạy build chỉ để tạo hoạt động bề ngoài.

---

# PHẦN XI — T11 IMPLEMENTATION SLICES

## 22. Bắt đầu với PFL-001A → PFL-002A modal

Tiếp tục từ tiến trình hiện tại, không khởi động lại toàn bộ nhiệm vụ.

Đối với lát triển khai này:

1. Đọc SPEC của PFL-001A và PFL-002A.
2. Đọc domain, entity và navigation contract liên quan.
3. Xác định PFL-002A được mở bằng modal theo yêu cầu nào.
4. Kiểm tra layout hiện tại của cả hai màn hình.
5. Cập nhật SPEC nếu có sai lệch cần sửa và được phép sửa.
6. Redesign Vue theo SPEC đã xác minh.
7. Kết nối open, submit, cancel, close và state restoration theo contract.
8. Xác minh context và dữ liệu được truyền chính xác.
9. Chạy các test phù hợp và kiểm tra giao diện nếu có công cụ.
10. Cập nhật Master TODO với bằng chứng.
11. Tiếp tục các case T11 khác theo dependency và mức độ ảnh hưởng.

Không dừng ở việc đọc tài liệu hoặc sửa một button. Phải hoàn thành trọn một lát triển khai có thể kiểm chứng trước khi chuyển tiếp.

---

# PHẦN XII — KIỂM THỬ VÀ NGHIỆM THU

## 23. Phân biệt các loại bằng chứng

Với mỗi màn hình, ghi nhận riêng:

- SPEC/domain đã được đọc và đối chiếu.
- Vue code đã thay đổi.
- TypeScript đã kiểm tra.
- Unit test đã chạy.
- Integration test đã chạy.
- Build/typecheck đã chạy.
- Browser/E2E đã thực sự chạy.
- Các hành vi chưa được xác minh.

Không dùng một loại bằng chứng thay thế cho loại khác.

Ví dụ:

- Build PASS chỉ xác minh build thành công.
- Unit test PASS chỉ xác minh những trường hợp được test.
- SPEC validator PASS không chứng minh layout thực tế khớp SPEC.
- Component tồn tại không chứng minh workflow hoạt động.
- Screenshot chỉ chứng minh trạng thái được chụp, không chứng minh mọi tương tác đều đúng.

## 24. Điều kiện hoàn thành một màn hình

Một màn hình chỉ được đánh dấu `DONE` khi:

1. Đã kiểm tra domain và SPEC có thẩm quyền.
2. Đã đối chiếu layout hiện tại.
3. Layout Vue đã được hiện thực hóa đúng SPEC.
4. Các hành động và presentation modes quan trọng hoạt động theo contract.
5. Điều hướng và context đúng yêu cầu.
6. i18n và thuật ngữ đã được kiểm tra.
7. Các test phù hợp đã chạy.
8. Các lỗi còn lại được ghi nhận.
9. Master TODO chứa bằng chứng tương ứng.

Nếu một phần không thể kiểm chứng, trạng thái phải phản ánh đúng giới hạn đó.

## 25. Điều kiện hoàn thành toàn bộ

Chỉ tuyên bố hoàn thành toàn bộ khi:

- Toàn bộ phạm vi màn hình đã được kiểm kê.
- Master TODO bao phủ toàn bộ màn hình và phản ánh đúng trạng thái.
- Các màn hình đã hoàn thành có bằng chứng tương ứng.
- Những màn hình cần redesign đã được cập nhật SPEC trước khi triển khai.
- Các lỗi dùng chung đã được xử lý hoặc ghi rõ.
- Các màn hình chưa hoàn thành có blocker cụ thể.
- Không còn công việc khả thi nào bị bỏ qua chỉ vì ưu tiên các màn hình dễ sửa.

Nếu chưa hoàn thành tất cả, báo cáo chính xác phần đã làm và phần còn lại. Không tuyên bố hoàn tất chỉ để đóng task.

---

# PHẦN XIII — BÁO CÁO CUỐI

## 26. Báo cáo ngắn gọn, có bằng chứng

Chỉ báo cáo:

1. Tổng số màn hình đã kiểm kê.
2. Số màn hình đã được đánh giá Domain/SPEC.
3. Số SPEC đã cập nhật và xác minh.
4. Số màn hình đã thực sự redesign trong Vue.
5. Số workflow/modal/drawer/navigation đã được sửa và kiểm chứng.
6. Các thay đổi kiến trúc dùng chung.
7. Test, typecheck, build và browser verification thực tế.
8. Các lỗi còn tồn tại và màn hình bị chặn.
9. Vị trí Master TODO hiện hữu và trạng thái cuối.

Không tạo báo cáo dài thay cho implementation. Không báo cáo số lượng lệnh build như thành tích. Không ghi PASS nếu không có bằng chứng.

---

# MỆNH LỆNH THỰC THI CUỐI CÙNG

**Khảo sát toàn bộ một lần, lập hoặc cập nhật Master TODO duy nhất, rồi triển khai liên tục theo thứ tự ưu tiên.**

Với mỗi màn hình:

**Đọc Domain/SPEC → xác định sai lệch → cập nhật và xác minh SPEC nếu cần → redesign layout Vue → kết nối tương tác → kiểm tra kết quả → cập nhật TODO → chuyển sang màn hình tiếp theo.**

Ưu tiên cao nhất là làm cho **layout thực tế khớp với SPEC đã xác minh**, không phải tăng số lượng tài liệu, component, validator PASS hay lần build.

Bắt đầu bằng việc kiểm tra trạng thái công việc hiện tại và tiếp tục từ phần còn thiếu. Không reset công việc có sẵn. Không yêu cầu phê duyệt từng quyết định thiết kế thông thường. Không dừng ở kế hoạch. Không báo cáo hoàn thành khi chưa có bằng chứng.

**Kết quả cuối cùng phải là Finora prototype đã được redesign và triển khai theo nghiệp vụ, có SPEC nhất quán, layout đúng yêu cầu và hành vi đã được kiểm chứng trong phạm vi thực tế có thể xác minh.**
