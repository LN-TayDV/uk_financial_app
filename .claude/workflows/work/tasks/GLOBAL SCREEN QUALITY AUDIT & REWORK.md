# KILO TASK — GLOBAL SCREEN QUALITY AUDIT & REWORK

## Rà soát, tái thiết kế, sửa lỗi và xác minh toàn bộ màn hình

**Dự án:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Đối tượng thực thi:** Kilo Code Agent đang hoạt động trong repository.

**Phạm vi:** Toàn bộ màn hình được quản lý trong `MATRIX.md`, bao gồm mọi trạng thái hiện hành như `PASS`, `DONE`, `IN_PROGRESS`, `TODO` và các trạng thái tương đương.

**Quy trình bắt buộc:**

`DISCOVER → REVIEW → DOMAIN GAP ANALYSIS → REDESIGN → IMPLEMENT → TEST → VERIFY → UPDATE STATUS → NEXT SCREEN`

---

# 1. MỤC TIÊU

Thực hiện trực tiếp một đợt audit và rework toàn bộ màn hình của dự án.

Không dừng lại ở việc lập kế hoạch, tạo báo cáo, sửa riêng Wireframe hoặc cập nhật trạng thái. Phải sửa trực tiếp các artifact và implementation cần thiết, sau đó kiểm tra kết quả bằng bằng chứng thực tế.

Các mục tiêu:

* Đối chiếu từng màn hình với domain, use case và business rules.
* Tái thiết kế Wireframe theo nghiệp vụ thực tế, không dùng template chung một cách máy móc.
* Bảo đảm toàn bộ giao diện tiếng Việt có dấu, đúng thuật ngữ và đúng ngữ cảnh.
* Bảo đảm các locale được hỗ trợ, tối thiểu `vi` và `en` nếu đó là quy ước hiện hành, có nội dung chính xác và tương thích.
* Xác minh tab, nút, bộ lọc, form, biểu đồ, modal, điều hướng và dữ liệu thực sự hoạt động.
* Phát hiện và sửa lỗi kiến trúc, component dùng chung, routing, state management, i18n và các lỗi có ảnh hưởng nhiều màn hình.
* Duy trì tính nhất quán giữa domain, specification, Wireframe, i18n, frontend, backend và test.
* Không công nhận `PASS` khi chưa có đủ bằng chứng nghiệm thu.

**Kết quả cần đạt là sản phẩm thực sự tốt hơn, không phải số lượng file được sửa hoặc số lượng màn hình được đánh dấu hoàn thành.**

# 2. QUY TẮC VẬN HÀNH RIÊNG CHO KILO CODE

## 2.1. Khảo sát cách dự án sử dụng Kilo trước khi thực thi

Trước tiên, xác định các quy ước thực tế của repository:

1. Đọc hướng dẫn dự án như `AGENTS.md`, `README.md` và các file hướng dẫn liên quan nếu tồn tại.
2. Xác định cấu hình Kilo Code và các quy tắc agent hiện hành nếu có.
3. Tìm và đọc skill STEP-3 thực tế được cài đặt hoặc được dự án tham chiếu.
4. Xác định cách kích hoạt skill, mode, workflow và công cụ phù hợp trong môi trường Kilo đang chạy.
5. Đọc `MATRIX.md`, `SCREEN_DESIGN_LANGUAGE.md` và các nguồn chuẩn cần thiết.
6. Xác minh vị trí thật của từng artifact trước khi sử dụng.

Không giả định đường dẫn, tên skill, tên mode hoặc khả năng của công cụ nếu chưa xác minh.

Nếu dự án có quy trình hoặc skill chuẩn, phải tuân thủ và kế thừa. Không tạo workflow thay thế chỉ vì agent chưa đọc hết tài liệu.

## 2.2. Chỉ thực hiện một luồng tuần tự

* Không khởi chạy nhiều agent để chia nhau audit.
* Không xử lý nhiều màn hình song song.
* Mỗi thời điểm chỉ có một màn hình đang được xử lý.
* Hoàn thành hoặc ghi nhận `BLOCKED` có bằng chứng cho màn hình hiện tại trước khi chuyển sang màn hình kế tiếp.
* Không dùng vòng lặp lập kế hoạch, audit lại hoặc tạo báo cáo mà không tạo ra tiến triển thực tế.
* Không bỏ qua màn hình đã `PASS` hoặc `DONE`.
* Không chạy lại toàn bộ quy trình chỉ vì phiên làm việc hoặc context được tiếp tục.

Khi phát hiện lỗi dùng chung, có thể sửa component hoặc artifact dùng chung ngay trong quá trình xử lý màn hình hiện tại. Sau đó kiểm tra ảnh hưởng, xác minh lại màn hình hiện tại và tiếp tục tuần tự.

## 2.3. Sử dụng công cụ Kilo theo khả năng thực tế

Sử dụng các công cụ đọc file, tìm kiếm, chỉnh sửa, terminal, kiểm thử và browser/UI mà phiên Kilo thực sự cung cấp.

* Đọc file trước khi sửa.
* Dùng công cụ chỉnh sửa phù hợp với định dạng và phạm vi thay đổi.
* Chạy lệnh kiểm tra trong terminal của repository.
* Dùng browser hoặc công cụ kiểm tra giao diện nếu môi trường thực sự hỗ trợ.
* Không giả định một công cụ đã tồn tại nếu chưa xác minh.
* Không tuyên bố build, test, browser verification hoặc thao tác UI đã thành công nếu chưa thực hiện.
* Không yêu cầu người dùng phê duyệt từng thay đổi nhỏ nếu task và quyền hiện hành đã cho phép thực hiện.

Nếu công cụ hoặc môi trường không hỗ trợ một bước, tiếp tục những bước khả thi và ghi nhận giới hạn chính xác. Chỉ chuyển sang `BLOCKED` khi phần việc thực sự không thể tiếp tục theo governance hiện hành.

# 3. XÁC ĐỊNH NGUỒN SỰ THẬT

Đọc và kế thừa các nguồn hiện hành, bao gồm:

* `MATRIX.md`: danh sách màn hình, trạng thái và thứ tự.
* `SCREEN_DESIGN_LANGUAGE.md`: tiêu chuẩn thiết kế.
* Skill STEP-3 và checklist 14 phần nếu được quy định.
* Domain model, bounded context, entity, value object, aggregate và business rules.
* Use case, domain service, domain event và calculation liên quan.
* Screen specification, Wireframe, i18n và implementation.
* Frontend/backend conventions, routing, state management và shared components.
* Test, validator và các bằng chứng nghiệm thu hiện có.
* Glossary và nguồn nghiệp vụ có thẩm quyền.

Phân biệt rõ:

* Nguồn chuẩn có thẩm quyền.
* Tài liệu tham khảo.
* Artifact triển khai.
* Bằng chứng kiểm thử.
* Nội dung chưa xác minh.
* Mâu thuẫn hoặc domain gap chưa giải quyết.

Không tự tạo nguồn chuẩn thay thế. Không ghi đè quyết định đã được phê duyệt chỉ để làm cho màn hình dễ triển khai hơn.

Không đọc lại toàn bộ repository sau mỗi màn hình. Chỉ đọc những phần liên quan trực tiếp hoặc những file đã thay đổi.

# 4. THỰC HIỆN TUẦN TỰ TỪNG MÀN HÌNH

Mỗi màn hình phải đi qua toàn bộ quy trình dưới đây trước khi chuyển sang màn hình tiếp theo.

## Bước 1 — Xác minh màn hình

* Xác nhận mã màn hình trong `MATRIX.md`.
* Xác định trạng thái hiện hành.
* Tìm đúng specification, Wireframe, i18n, code và test.
* Ghi nhận các artifact có liên quan.
* Không tạo mã màn hình hoặc đường dẫn thay thế nếu nguồn chuẩn đã xác định.

## Bước 2 — Audit domain

Xác minh:

* Mục tiêu nghiệp vụ và trách nhiệm màn hình.
* Bounded Context và các quan hệ domain.
* Entity, Value Object, Aggregate khi phù hợp.
* Actor, use case, business rules và điều kiện chuyển trạng thái.
* Input, output, nguồn dữ liệu và hợp đồng backend.
* Permission, validation, ngoại lệ và trường hợp biên.
* Công thức tài chính, đơn vị, quy ước dấu, kỳ tính và ngày hiệu lực.
* Dữ liệu thiếu, dữ liệu không hợp lệ, cách tổng hợp và làm tròn.

Nếu phát hiện domain gap:

1. Xác định chính xác phần thiếu.
2. Kiểm tra nguồn có thẩm quyền.
3. Bổ sung domain artifact tại đúng vị trí nếu có đủ bằng chứng và được phép.
4. Kiểm tra ảnh hưởng đến các use case hoặc màn hình phụ thuộc.
5. Nếu chưa đủ căn cứ, ghi nhận gap theo governance hiện hành.

Sử dụng các trạng thái bằng chứng hiện có, bao gồm `VERIFIED`, `DERIVED`, `FINANCIAL_REFERENCE`, `MOCK`, `UNVERIFIED` và `DOMAIN_GAP` khi phù hợp.

Không trình bày dữ liệu mock hoặc quy tắc chưa xác minh như sự thật nghiệp vụ.

## Bước 3 — Audit và tái thiết kế Wireframe

Wireframe phải xuất phát từ domain và use case, không phải từ template giao diện có sẵn.

Kiểm tra và sửa:

* Thứ bậc thông tin.
* KPI và định nghĩa nghiệp vụ.
* Bảng, cột, đơn vị, định dạng và tổng hợp.
* Bộ lọc, tìm kiếm, phân trang và sắp xếp.
* Biểu đồ, trục, đơn vị, kỳ và ý nghĩa tài chính.
* Tab, modal, drawer, dialog và menu.
* Luồng thao tác chính và ngoại lệ.
* Loading, empty, error, validation, permission-denied và dữ liệu không đầy đủ.
* Khả năng sử dụng trên các kích thước màn hình được hỗ trợ.
* Tính khả thi với kiến trúc hiện tại.

Mỗi màn hình phải có bố cục và hành vi đặc thù phù hợp nghiệp vụ.

Không chỉ đổi tiêu đề, KPI hoặc tên cột của một template chung rồi coi là thiết kế xong.

## Bước 4 — Hoàn thiện i18n trước và trong quá trình triển khai UI

I18n là điều kiện bắt buộc ngay từ bước thiết kế.

### Locale `vi`

* Tiếng Việt phải có dấu, đúng chính tả, tự nhiên và đúng thuật ngữ.
* Không để tiếng Việt không dấu.
* Không để sót tiếng Anh chưa được phê duyệt.
* Không dịch máy móc hoặc dịch sai ngữ cảnh.
* Thống nhất thuật ngữ với glossary và các màn hình cùng Bounded Context.

Ví dụ:

* `Search` → `Tìm kiếm`
* `Cancel` → `Hủy`
* `Select date` → `Chọn ngày`
* `Explanation of DPO` → `Giải thích DPO`
* `Tim kiem chung khoan` → `Tìm kiếm chứng khoán`

Chỉ giữ tên riêng, mã, ký hiệu hoặc thuật ngữ tiếng Anh khi có căn cứ từ glossary hoặc quy ước đã được xác nhận.

### Locale `en`

* Sử dụng tiếng Anh tự nhiên và chính xác về nghiệp vụ.
* Không trộn tiếng Việt vào nội dung giao diện, trừ ngoại lệ được phê duyệt.
* Không sao chép nguyên văn tiếng Việt sang locale tiếng Anh.
* Dùng thuật ngữ tài chính nhất quán.

### Key và placeholder

* Tuân thủ cấu trúc i18n hiện hành.
* Giữ nguyên quy ước key như `SEC001_1` nếu đó là chuẩn của dự án.
* Không tự đổi namespace hoặc cơ chế tải locale.
* Không xóa hoặc đổi key khi chưa xác minh toàn bộ nơi sử dụng.
* Không tạo key trùng nghĩa hoặc gán sai ngữ cảnh.
* Không để thiếu key, key rỗng, `undefined`, `null` hoặc key hiển thị trực tiếp.
* Bảo toàn placeholder, tham số nội suy và cú pháp hiện hành.
* Đảm bảo các locale có cấu trúc placeholder tương thích.
* Không hardcode chuỗi giao diện trái quy định.

### Quy trình i18n

1. Đọc domain và glossary.
2. Liệt kê toàn bộ nội dung có thể hiển thị.
3. Xác định ý nghĩa nghiệp vụ.
4. Tạo hoặc tái sử dụng key theo quy ước.
5. Viết bản dịch chuẩn cho từng locale.
6. Đối chiếu key và placeholder.
7. Kiểm tra nơi gọi key trong code.
8. Chạy validator và test hiện có.
9. Kiểm tra các trạng thái động như modal, tab, validation và error.
10. Xác minh giao diện riêng cho từng locale nếu môi trường hỗ trợ.
11. Đọc lại file sau sửa.

Không PASS nếu còn lỗi i18n đã xác định mà chưa xử lý.

Nếu không thể xác minh giao diện do hạn chế môi trường, phải ghi rõ phần chưa kiểm tra; không tuyên bố đã xác minh trực tiếp.

## Bước 5 — Sửa implementation

Đối chiếu code với domain, specification và Wireframe.

Kiểm tra và sửa:

* Routing và điều hướng.
* State management.
* Component và event handler.
* API, dữ liệu và hợp đồng frontend/backend.
* Tab và nội dung thực tế của từng tab.
* Bộ lọc và dữ liệu sau lọc.
* Tìm kiếm, sắp xếp và phân trang.
* Form, validation và kết quả thao tác.
* Biểu đồ và dữ liệu đầu vào.
* Modal, drawer và dialog.
* Loading, empty, error và permission.
* Định dạng số, tiền tệ, ngày tháng và đơn vị.

Không chỉ sửa trạng thái active hoặc thêm event handler để tạo cảm giác chức năng hoạt động.

Không giả lập thành công cho thao tác chưa được thực hiện. Không dùng mock thay dữ liệu thật mà không khai báo rõ.

Phân biệt:

* Đã triển khai và xác minh được.
* Đã triển khai nhưng chưa đủ bằng chứng.
* Mock có khai báo.
* Chưa triển khai.
* Bị chặn bởi backend, API, quyền hoặc môi trường.

## Bước 6 — Kiểm tra lỗi dùng chung

Phân loại lỗi thành:

* `SYSTEMIC`
* `DOMAIN`
* `SCREEN-SPECIFIC`
* `IMPLEMENTATION`
* `VERIFICATION`

Nếu lỗi thuộc `SYSTEMIC`:

1. Xác định nguồn lỗi chung.
2. Sửa tại đúng vị trí.
3. Chạy kiểm tra phù hợp.
4. Xác định màn hình và component bị ảnh hưởng.
5. Xác minh lại màn hình hiện tại.
6. Ghi nhận phạm vi ảnh hưởng để các màn hình tiếp theo không lặp lại cùng công việc.

Không tạo một bản sửa riêng cho từng màn hình khi nguyên nhân thực sự nằm trong shared component hoặc framework.

Không sửa một màn hình theo cách làm hỏng màn hình khác.

## Bước 7 — Kiểm thử

Ưu tiên sử dụng các script, test và validator hiện có.

Chạy các kiểm tra phù hợp với phạm vi thay đổi:

* Kiểm tra specification và Wireframe.
* Validator i18n.
* Test component hoặc unit test.
* Test tích hợp.
* Kiểm tra routing và state.
* Build hoặc type-check khi phù hợp.
* Kiểm tra giao diện thực tế nếu môi trường hỗ trợ.
* Kiểm tra ảnh hưởng đến các màn hình sử dụng chung.

Đối với i18n, kiểm tra riêng `vi` và `en`.

Đối với tương tác, xác minh kết quả hành vi thay vì chỉ xác nhận code có event handler.

Đối với công thức tài chính, kiểm tra công thức, dữ liệu đầu vào, đơn vị, quy ước dấu, kỳ tính và kết quả.

Không tự tạo script kiểm tra trùng lặp nếu dự án đã có công cụ phù hợp. Chỉ tạo hoặc sửa test khi cần thiết và đúng vị trí.

## Bước 8 — Đọc lại và xác minh

Sau khi sửa:

* Đọc lại các file đã thay đổi.
* Kiểm tra nội dung, key, import, tham chiếu và hợp đồng liên quan.
* Xác nhận test thực sự chạy và ghi nhận kết quả.
* Kiểm tra lỗi mới phát sinh.
* Xác minh UI nếu có môi trường phù hợp.
* Phân biệt rõ bằng chứng trực tiếp và suy luận từ code.

Không được coi việc ghi file thành công là bằng chứng rằng chức năng hoạt động đúng.

## Bước 9 — Cập nhật trạng thái

Cập nhật trạng thái trong đúng artifact quản lý theo governance hiện hành.

Chỉ đánh dấu `PASS` khi mọi tiêu chí bắt buộc đạt và có bằng chứng.

Nếu còn lỗi hoặc thiếu bằng chứng, sử dụng trạng thái phù hợp đã tồn tại.

Không tự tạo trạng thái mới nếu chưa được governance cho phép.

Không nâng trạng thái trước khi hoàn tất kiểm tra.

## Bước 10 — Chuyển màn hình tiếp theo

Chỉ chuyển tiếp sau khi:

* Màn hình hiện tại đã được nghiệm thu; hoặc
* Màn hình hiện tại đã được ghi nhận `BLOCKED` chính xác, có bằng chứng và không còn bước khả thi nào có thể thực hiện trong phạm vi được phép.

Ghi nhận ngắn gọn kết quả rồi tiếp tục. Không dừng để tạo báo cáo dài sau từng màn hình.

# 5. THỨ TỰ THỰC HIỆN

Bắt đầu với:

1. `ANL-001`
2. `ANL-002`

Sau đó ưu tiên:

1. `APA-002`
2. `APA-003`
3. `APA-101`
4. `CFN-002`
5. `CFN-003`
6. `CAS-001`
7. `CAS-002`
8. `CAS-003`
9. `ACC-001`
10. `PFL-001`
11. `PFL-002`
12. `TSX-001`

Tiếp tục tất cả màn hình còn lại theo thứ tự xuất hiện trong `MATRIX.md`.

Danh sách ưu tiên không thay thế phạm vi chính thức. Nếu mã màn hình không tồn tại hoặc danh sách thực tế khác dự kiến, xác minh bằng `MATRIX.md` và tuân thủ nguồn chuẩn.

Không giới hạn phạm vi theo phase, trạng thái hoặc nhóm chức năng.

Không coi việc hoàn thành màn hình mẫu là bằng chứng cho các màn hình khác.

# 6. QUẢN LÝ CHECKPOINT VÀ CONTEXT

Sử dụng cơ chế checkpoint hiện có của dự án.

Trước khi tạo file mới, kiểm tra nơi lưu trạng thái và checkpoint đang được skill quy định. Không tạo thêm hệ thống theo dõi song song.

Sau mỗi màn hình, ghi nhận tối thiểu:

* Mã màn hình.
* Trạng thái hiện tại.
* Artifact đã sửa.
* Lỗi chính đã xử lý.
* Test đã chạy và kết quả.
* Domain gap hoặc blocker còn mở.
* Màn hình tiếp theo.

Khi phiên sắp hết context:

1. Không bắt đầu màn hình mới nếu không đủ khả năng hoàn thành và xác minh.
2. Hoàn thành công việc hiện tại hoặc dừng ở ranh giới an toàn.
3. Cập nhật checkpoint và trạng thái.
4. Ghi rõ phần đã hoàn thành, chưa hoàn thành và bằng chứng.
5. Bảo đảm phiên sau có thể tiếp tục từ checkpoint mà không cần audit lại từ đầu.

Không ghi lại toàn bộ lịch sử thao tác.

Không lặp lại các kiểm tra đã có kết quả còn hiệu lực nếu không có thay đổi ảnh hưởng.

# 7. TIÊU CHÍ PASS

Một màn hình chỉ được công nhận `PASS` khi đáp ứng đầy đủ các tiêu chí áp dụng.

### Domain

* Đã đối chiếu domain và use case.
* Business rules, dữ liệu và công thức có căn cứ.
* Domain gap được xử lý hoặc ghi nhận theo governance.
* Không trình bày dữ liệu hoặc quy tắc chưa xác minh như sự thật.

### Wireframe

* Thiết kế đúng nghiệp vụ.
* Đủ các luồng quan trọng và trạng thái cần thiết.
* KPI, bảng, biểu đồ, bộ lọc và thao tác có ý nghĩa rõ ràng.
* Khả thi với kiến trúc và kích thước màn hình được hỗ trợ.

### I18N

* Nội dung giao diện đã được rà soát đầy đủ.
* `vi` đúng tiếng Việt có dấu, đúng thuật ngữ.
* `en` đúng tiếng Anh, đúng ngữ cảnh.
* Key và placeholder tương thích.
* Không còn lỗi i18n đã xác định.
* Validator và test phù hợp đã chạy thành công.

### Implementation

* Hành vi tương ứng với thiết kế.
* Dữ liệu và công thức đúng.
* Các trạng thái loading, empty, error, validation và permission được xử lý.
* Mock và chức năng chưa triển khai được phân biệt rõ.
* Không có lỗi nghiêm trọng đã xác định mà chưa xử lý.

### Verification

* Đã chạy các kiểm tra kỹ thuật phù hợp.
* Đã đọc lại artifact đã sửa.
* Bằng chứng phản ánh đúng những gì thực sự được kiểm tra.
* Đã cập nhật trạng thái tại đúng nơi quản lý.

**Nếu một tiêu chí bắt buộc chưa đạt, không được PASS toàn diện.**

Nếu chỉ có thể xác minh code mà không thể chạy UI, phải ghi rõ giới hạn. Không khẳng định đã xác minh hành vi trực tiếp.

# 8. QUY TẮC PHẠM VI THAY ĐỔI

* Sửa đúng file và đúng vị trí theo skill, governance và cấu trúc repository.
* Không tạo nguồn chuẩn thay thế.
* Không tạo báo cáo thay cho việc sửa artifact.
* Không xóa bằng chứng kiểm định đã xác minh.
* Không sửa ngoài phạm vi nếu không có quan hệ phụ thuộc rõ ràng.
* Không thực hiện refactor diện rộng nếu chưa xác định nguyên nhân và phạm vi ảnh hưởng.
* Không đổi kiến trúc, API contract, namespace hoặc cấu trúc dữ liệu một cách tùy tiện.
* Khi sửa tài nguyên dùng chung, xác minh ảnh hưởng đến các màn hình phụ thuộc.
* Không cập nhật trạng thái hoàn thành trước khi kiểm tra kết quả.

# 9. BÁO CÁO TỔNG KẾT

Chỉ lập báo cáo tổng kết khi toàn bộ phạm vi đã được xử lý hoặc không còn khả năng tiếp tục trong phiên.

Lưu báo cáo tại vị trí được dự án quy định. Nếu chưa xác định, tìm quy ước hiện hành trước khi tạo file mới.

Báo cáo phải nêu:

* Tổng số màn hình chính thức.
* Số màn hình `PASS`.
* Số màn hình `FAIL`.
* Số màn hình `BLOCKED` hoặc trạng thái tương đương.
* Số màn hình chưa xử lý.
* Các lỗi `SYSTEMIC` đã sửa và kết quả kiểm tra.
* Domain gap còn mở.
* Lỗi i18n còn tồn tại.
* Chức năng chưa triển khai hoặc chưa xác minh.
* Test đã chạy và kết quả.
* Giới hạn môi trường.
* Vị trí quản lý trạng thái và checkpoint.

Không tuyên bố toàn bộ dự án đã đạt nếu còn màn hình chưa xử lý hoặc tiêu chí nghiệm thu chưa đạt.

# 10. LỆNH BẮT ĐẦU

**Bắt đầu thực thi ngay. Không chỉ lập kế hoạch.**

1. Khảo sát cấu trúc repository và quy ước Kilo hiện hành.
2. Xác định đúng `MATRIX.md`, `SCREEN_DESIGN_LANGUAGE.md`, skill STEP-3 và domain artifact.
3. Xác minh `ANL-001` trong danh sách chính thức.
4. Audit domain, Wireframe, i18n, implementation và tương tác hiện tại.
5. Kiểm tra trực tiếp hành vi chuyển tab và các tương tác liên quan.
6. Xác định nguyên nhân gốc.
7. Sửa trực tiếp các artifact cần thiết.
8. Kiểm tra riêng `vi` và `en`.
9. Chạy test phù hợp, đọc lại file và xác minh kết quả.
10. Cập nhật trạng thái theo governance.
11. Tiếp tục `ANL-002`.
12. Tiếp tục lần lượt toàn bộ màn hình còn lại trong `MATRIX.md`.

Nếu phát hiện lỗi dùng chung, sửa tại nguồn, kiểm thử ảnh hưởng và xác minh lại màn hình hiện tại trước khi tiếp tục.

Nếu gặp blocker, xử lý các bước còn khả thi, ghi bằng chứng và trạng thái chính xác. Không giả vờ hoàn thành và không dừng chỉ để lập kế hoạch lại.

## NGUYÊN TẮC CUỐI CÙNG

**Domain đúng → Wireframe đúng → I18N đúng → Implementation đúng → Test đạt → Bằng chứng đầy đủ → Cập nhật trạng thái.**

Không chạy đa luồng. Không PASS hình thức. Không bỏ sót màn hình đã PASS. Không tạo báo cáo thay cho sửa lỗi. Không lặp lại thao tác vô ích.

**Ưu tiên sửa đúng nguyên nhân gốc, kiểm chứng bằng công cụ thực tế của Kilo và hoàn thành toàn bộ phạm vi theo trình tự.**
