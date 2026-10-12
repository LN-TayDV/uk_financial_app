# GLOBAL SCREEN QUALITY AUDIT & REWORK
## Rà soát, tái thiết kế, sửa lỗi và xác minh chất lượng toàn bộ màn hình

**Dự án:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Phạm vi:** Toàn bộ màn hình được quản lý trong `MATRIX.md`, bao gồm `PASS`, `DONE`, `IN_PROGRESS`, `TODO` và mọi trạng thái tương đương đang được dự án sử dụng.

**Phương pháp:** `GLOBAL REVIEW → DOMAIN GAP ANALYSIS → REDESIGN → FIX → VERIFY`

**Nguyên tắc:** Tuần tự, dựa trên bằng chứng, sửa trực tiếp, nghiệm thu thực tế.

---

# 1. MỤC TIÊU

Thực hiện một đợt kiểm định và cải thiện chất lượng trên toàn bộ màn hình của dự án.

Không mặc định màn hình đã `PASS` hoặc `DONE` là đạt yêu cầu. Mọi màn hình phải được đánh giá lại dựa trên domain, tài liệu thiết kế, i18n, implementation và hành vi thực tế.

Các vấn đề cần đặc biệt phát hiện và xử lý:

- Domain và giao diện không phản ánh đúng nghiệp vụ.
- Wireframe sơ sài, dùng template chung hoặc thiếu các luồng nghiệp vụ quan trọng.
- Nhãn tiếng Việt không dấu, sai thuật ngữ, dịch máy móc hoặc còn tiếng Anh chưa được phê duyệt.
- Tab, nút, bộ lọc, biểu đồ hoặc form chỉ thay đổi hình thức mà không thực hiện hành vi tương ứng.
- KPI, công thức, dữ liệu hoặc trạng thái nghiệp vụ không có nguồn gốc rõ ràng.
- Đặc tả, Wireframe, i18n và implementation mâu thuẫn.
- Các trạng thái loading, empty, error, validation và permission chưa được xử lý đầy đủ.
- Các chức năng được trình bày như thật nhưng thực tế chỉ là mock hoặc chưa triển khai.
- Các lỗi dùng chung ở kiến trúc, routing, state management, component và i18n.

**Đây là nhiệm vụ cải thiện chất lượng sản phẩm, không phải nhiệm vụ làm đẹp giao diện, tạo thêm báo cáo hoặc hợp thức hóa trạng thái PASS.**

Mục tiêu cuối cùng là bảo đảm từng màn hình đạt chất lượng nghiệp vụ, thiết kế, ngôn ngữ và tương tác có thể kiểm chứng.

# 2. QUY TẮC THỰC THI BẮT BUỘC

## 2.1. Chỉ sử dụng một luồng tuần tự

- Chỉ chạy một luồng thực thi.
- Không xử lý song song nhiều màn hình.
- Không khởi tạo nhiều agent để chia nhau thực hiện màn hình.
- Mỗi lần chỉ xử lý một màn hình từ đầu đến cuối.
- Chỉ chuyển sang màn hình tiếp theo khi màn hình hiện tại đã được nghiệm thu hoặc đã ghi nhận chính xác trạng thái `BLOCKED` cùng nguyên nhân và bằng chứng.
- Không chạy vòng lặp chỉ để lập kế hoạch, đọc lại tài liệu hoặc tạo báo cáo.
- Không bỏ qua màn hình đã `PASS`.
- Không xóa bằng chứng đã xác minh hoặc tạo lại artifact khi không cần thiết.

## 2.2. Một màn hình phải được xử lý trọn vẹn

Với từng màn hình, thực hiện theo thứ tự:

1. Đọc các nguồn sự thật và artifact liên quan.
2. Kiểm tra domain, use case và implementation hiện tại.
3. Xác định lỗi cụ thể và nguyên nhân gốc.
4. Bổ sung domain artifact nếu có domain gap.
5. Thiết kế lại Wireframe theo nghiệp vụ.
6. Sửa i18n, layout, dữ liệu, tương tác và code liên quan.
7. Chạy các kiểm tra phù hợp.
8. Đọc lại các file đã sửa.
9. Xác minh kết quả thực tế.
10. Cập nhật trạng thái và bằng chứng.
11. Chuyển sang màn hình tiếp theo.

Không được chỉ sửa đặc tả trong khi implementation vẫn sai. Không được chỉ sửa code trong khi domain hoặc Wireframe vẫn mâu thuẫn.

## 2.3. Không PASS hình thức

Chỉ đánh dấu `PASS` khi tất cả tiêu chí nghiệm thu bắt buộc đều đạt và có bằng chứng tương ứng.

Nếu chưa đạt, sử dụng trạng thái phù hợp theo governance hiện hành. Không tự tạo trạng thái mới nếu dự án đã có quy ước.

Không tuyên bố đã kiểm thử, xác minh giao diện, kiểm tra locale hoặc chạy build khi chưa thực sự thực hiện.

# 3. KHẢO SÁT NGUỒN SỰ THẬT

Trước khi sửa, xác định vị trí thực tế của các tài liệu. Không tự giả định đường dẫn và không kết luận một file không tồn tại chỉ vì lần tìm kiếm đầu tiên không tìm thấy.

Đọc và kế thừa tối thiểu các nguồn sau:

- `MATRIX.md`: danh sách màn hình, trạng thái và tiến độ.
- `SCREEN_DESIGN_LANGUAGE.md`: tiêu chuẩn thiết kế giao diện.
- Skill STEP-3 hiện hành và checklist 14 phần, nếu được quy định.
- Domain design và các artifact liên quan đến từng màn hình.
- Bounded Context, Entity, Value Object, Aggregate, Business Rule, Domain Service, Domain Event, Use Case và Calculation.
- Screen specification, Wireframe, i18n và implementation hiện có.
- Frontend/backend conventions, routing, state management, component dùng chung và các quy trình kiểm thử.
- Các nguồn chuẩn về thuật ngữ tài chính, công thức và quy tắc nghiệp vụ.

Xác định rõ vai trò của từng nguồn:

- Nguồn chuẩn có thẩm quyền.
- Tài liệu tham khảo.
- Artifact triển khai.
- Bằng chứng kiểm thử.
- Tài liệu chưa xác minh hoặc có mâu thuẫn.

Nếu thiếu nguồn chuẩn hoặc phát hiện mâu thuẫn, xử lý theo governance hiện hành. Không tự tạo nguồn chuẩn thay thế, không ghi đè tài liệu có thẩm quyền chỉ để làm cho quy trình hoàn chỉnh.

Đọc nguồn theo nhu cầu. Không quét lại toàn bộ repository sau mỗi màn hình và không đọc lại file đã xác minh nếu nội dung không thay đổi.

# 4. GLOBAL REVIEW — CÁC NHÓM KIỂM ĐỊNH

## 4.1. Domain và nghiệp vụ

Với từng màn hình, xác minh:

- Mục tiêu nghiệp vụ và trách nhiệm của màn hình.
- Bounded Context và ranh giới nghiệp vụ.
- Entity, Value Object, Aggregate và các quan hệ liên quan.
- Actor, Use Case, Business Rule và điều kiện chuyển trạng thái.
- Dữ liệu đầu vào, đầu ra, nguồn dữ liệu và quan hệ backend.
- Quyền truy cập, validation, ngoại lệ và các trường hợp biên.
- Công thức tài chính, đơn vị đo, quy ước dấu, kỳ tính và ngày hiệu lực.
- Quy tắc tổng hợp, làm tròn, dữ liệu thiếu và dữ liệu không hợp lệ.
- Các thành phần giao diện không có căn cứ domain.
- Các nghiệp vụ cần có nhưng domain chưa mô tả.

Nếu phát hiện domain gap:

1. Xác định chính xác nội dung còn thiếu.
2. Tìm bằng chứng từ nguồn nghiệp vụ có thẩm quyền.
3. Bổ sung hoặc sửa domain artifact tại đúng vị trí.
4. Kiểm tra ảnh hưởng đến các use case và màn hình phụ thuộc.
5. Chỉ hoàn thiện Wireframe sau khi domain đã đủ căn cứ hoặc gap được ghi nhận đúng trạng thái.

Không tự suy diễn nghiệp vụ thành sự thật.

Tuân thủ các trạng thái bằng chứng hiện hành, bao gồm:

- `VERIFIED`
- `DERIVED`
- `FINANCIAL_REFERENCE`
- `MOCK`
- `UNVERIFIED`
- `DOMAIN_GAP`

Không trình bày `MOCK`, `UNVERIFIED` hoặc `DOMAIN_GAP` như chức năng đã được xác minh.

## 4.2. Layout và Wireframe

Đánh giá lại toàn bộ bố cục theo domain và use case. Không giới hạn ở màu sắc, khoảng cách hoặc căn chỉnh.

Kiểm tra:

- Thứ bậc thông tin có phản ánh mục tiêu nghiệp vụ.
- KPI có cần thiết, có định nghĩa và có dữ liệu tính toán hợp lệ.
- Bộ lọc có tác động đến dữ liệu tương ứng.
- Bảng có đủ cột, kiểu dữ liệu, đơn vị, định dạng, sắp xếp và tổng hợp.
- Biểu đồ có đúng loại, trục, đơn vị, kỳ và ý nghĩa tài chính.
- Tab, modal, drawer, dialog và menu phục vụ use case thực tế.
- Luồng thao tác hợp lý và nhất quán với các màn hình liên quan.
- Không trùng lặp thông tin hoặc thiếu ngữ cảnh.
- Trạng thái loading, empty, error, validation, permission-denied và dữ liệu không đầy đủ.
- Layout khả thi trên các kích thước màn hình được dự án hỗ trợ.
- Thành phần giao diện có khả năng triển khai với kiến trúc hiện tại.

Mỗi màn hình phải có thiết kế riêng dựa trên domain. Không sao chép template chung rồi chỉ thay tiêu đề, KPI hoặc tên bảng.

Wireframe phải mô tả đủ các trạng thái và luồng quan trọng để implementation có thể dựa vào đó triển khai chính xác.

## 4.3. I18N — ĐÚNG NGAY TỪ ĐẦU

I18N là một phần của thiết kế và nghiệm thu, không phải công việc dịch bổ sung sau khi hoàn thành giao diện.

**Không tạo giao diện trước rồi mới dịch. Không chấp nhận lỗi i18n đã xác định nhưng chưa sửa.**

### A. Rà soát toàn bộ nội dung

Bao gồm tất cả nội dung có thể hiển thị:

- Page title, section title và description.
- Nút, tab, bộ lọc, placeholder và helper text.
- Tên cột, tiêu đề bảng, biểu đồ, tooltip và chú giải.
- Modal, drawer, dialog, menu và dropdown.
- Loading, empty, error, success và permission-denied.
- Validation, thông báo nghiệp vụ và kết quả thao tác.
- Nội dung động, chuỗi nội suy và thông báo có tham số.
- Nội dung chỉ xuất hiện sau khi chuyển tab, mở modal hoặc thực hiện thao tác.

Không chỉ rà soát các chuỗi xuất hiện ở trạng thái mặc định.

### B. Locale tiếng Việt (`vi`)

Bắt buộc:

- Sử dụng tiếng Việt có dấu, đúng chính tả, ngữ pháp và tự nhiên.
- Dùng đúng thuật ngữ tài chính, kế toán, đầu tư và quản trị.
- Không có tiếng Việt không dấu.
- Không giữ nguyên tiếng Anh chỉ vì thuận tiện lập trình.
- Không dùng bản dịch máy móc hoặc diễn đạt không phù hợp ngữ cảnh.
- Không để sót các nhãn như `Search`, `Submit`, `Cancel`, `Loading`, `Error`, `Select date` hoặc `Explanation of DPO` nếu chúng cần được Việt hóa.
- Giữ nguyên tên riêng, mã chứng khoán, ký hiệu và thuật ngữ chuyên ngành chỉ khi có căn cứ từ glossary hoặc quy ước đã xác nhận.

Ví dụ:

| Không đạt | Đạt |
|---|---|
| `Tim kiem chung khoan` | `Tìm kiếm chứng khoán` |
| `Nhap ma hoac ten chung khoan...` | `Nhập mã hoặc tên chứng khoán...` |
| `Search` | `Tìm kiếm` |
| `Cancel` | `Hủy` |
| `Explanation of DPO` | `Giải thích DPO` |
| `Select date` | `Chọn ngày` |

Đây là ví dụ minh họa, không phải danh sách đầy đủ. Phải rà soát toàn bộ nội dung thực tế.

### C. Locale tiếng Anh (`en`)

- Sử dụng tiếng Anh tự nhiên, đúng ngữ cảnh nghiệp vụ.
- Không trộn tiếng Việt vào nội dung giao diện, ngoại trừ ngoại lệ được quy định.
- Dùng thuật ngữ tài chính chính xác.
- Không tạo bản dịch tiếng Anh bằng cách sao chép nội dung tiếng Việt.
- Giữ nhất quán thuật ngữ với glossary và các màn hình cùng Bounded Context.

Phải kiểm tra riêng từng locale. Không suy luận rằng locale này đúng chỉ vì locale còn lại đã đúng.

### D. Quy tắc key và cấu trúc dữ liệu

- Tuân thủ cấu trúc i18n hiện hành.
- Nếu dự án dùng key dạng `SEC001_1`, phải giữ đúng quy ước cho đến khi có quyết định thay đổi được phê duyệt.
- Không tự ý đổi namespace, cấu trúc JSON, cơ chế import hoặc cách tải locale.
- Không đổi key đã được tham chiếu nếu chưa cập nhật và xác minh toàn bộ nơi sử dụng.
- Không tạo key trùng nghĩa hoặc tái sử dụng một key cho các ngữ cảnh nghiệp vụ khác nhau một cách tùy tiện.
- Không tạo key chỉ để làm validator hết báo lỗi.
- Không để thiếu key, key rỗng, key không được tham chiếu đúng, `undefined`, `null` hoặc key hiển thị trực tiếp trên giao diện.
- Bảo toàn placeholder và cú pháp nội suy hiện hành.
- Các locale phải có placeholder và tham số tương thích.
- Không hardcode chuỗi giao diện ngoài những trường hợp kiến trúc cho phép rõ ràng.

### E. Quy trình tạo và xác minh i18n

Với mỗi màn hình:

1. Đọc domain, glossary và use case.
2. Liệt kê toàn bộ nội dung giao diện.
3. Xác định ý nghĩa nghiệp vụ của từng nội dung.
4. Đặt hoặc tái sử dụng key đúng quy ước.
5. Viết nội dung tiếng Việt chuẩn.
6. Viết bản dịch cho tất cả locale được hỗ trợ.
7. Đối chiếu tập key, placeholder và tham số.
8. Kiểm tra các key được gọi trong implementation.
9. Chạy validator và test i18n hiện có.
10. Kiểm tra trực tiếp giao diện ở cả `vi` và `en`, nếu môi trường cho phép.
11. Đọc lại nội dung sau sửa.
12. Chỉ xác nhận `I18N PASS` khi tất cả tiêu chí đều đạt.

Một validator thành công không thay thế việc review ngữ nghĩa.

Nếu phát hiện lỗi, phải sửa tại nguồn dữ liệu hoặc nơi sử dụng sai, kiểm tra các màn hình dùng chung key và chạy lại các kiểm tra bị ảnh hưởng trước khi tiếp tục.

### F. Cổng chặn i18n

Không được nghiệm thu màn hình nếu còn:

- Tiếng Việt không dấu hoặc lỗi ngữ nghĩa đã xác định.
- Tiếng Anh chưa được phê duyệt trong locale `vi`.
- Tiếng Việt chưa được phê duyệt trong locale `en`.
- Thiếu key hoặc sai namespace.
- Placeholder không tương thích.
- Chuỗi giao diện hardcode trái quy định.
- Nội dung bị gán nhầm key.
- Lỗi validator chưa xử lý.
- Nội dung modal, tab hoặc trạng thái đặc biệt chưa được kiểm tra.

Nếu chưa thể xác minh vì hạn chế môi trường, ghi nhận `BLOCKED` hoặc trạng thái tương đương theo governance; không tuyên bố đã PASS.

## 4.4. Interaction và dữ liệu thực tế

Kiểm tra trực tiếp các thành phần tương tác:

- Tab phải thay đổi nội dung thực tế.
- Bộ lọc phải tác động đến dữ liệu tương ứng.
- Nút phải thực hiện đúng hành động nghiệp vụ.
- Form phải validate, xử lý kết quả và thông báo đúng.
- Tìm kiếm, sắp xếp, phân trang và lựa chọn phải hoạt động nếu được thiết kế.
- Biểu đồ phải nhận đúng dữ liệu và cập nhật theo điều kiện.
- Điều hướng phải dẫn đến đúng màn hình.
- Modal và drawer phải mở, đóng và trả kết quả đúng luồng.
- Trạng thái loading, empty và error phải phản ánh trạng thái thực tế.
- Hành động không được phép phải bị chặn theo quyền và quy tắc nghiệp vụ.

Với từng chức năng, phân loại rõ:

- Đã triển khai và có thể xác minh.
- Đã triển khai nhưng chưa đủ bằng chứng xác minh.
- Mock có khai báo.
- Chưa triển khai.
- Bị chặn do thiếu backend, API, quyền hoặc môi trường.

Không tạo dữ liệu giả rồi trình bày như dữ liệu thật. Không làm nút hoặc tab chỉ thay đổi trạng thái hình thức. Không giả lập thành công nếu thao tác nghiệp vụ chưa thực sự được thực hiện.

Nếu không thể chạy ứng dụng, vẫn phải kiểm tra code, test và wiring phù hợp, nhưng ghi rõ giới hạn xác minh giao diện.

## 4.5. Consistency và khả năng triển khai

Đối chiếu với các màn hình cùng Bounded Context và component dùng chung:

- Thuật ngữ cho cùng khái niệm nghiệp vụ phải nhất quán.
- Định dạng, đơn vị và quy ước dấu phải nhất quán.
- Trạng thái và hành động phải tương thích domain model.
- Frontend không được tự tạo quy tắc mâu thuẫn backend.
- Không tạo component trùng lặp khi đã có giải pháp dùng chung phù hợp.
- Không giả định API, dữ liệu hoặc trạng thái chưa được xác minh là đã tồn tại.
- Không thay đổi kiến trúc hoặc hợp đồng dữ liệu nếu chưa xác định ảnh hưởng.

# 5. PHÂN LOẠI LỖI VÀ XỬ LÝ NGUYÊN NHÂN GỐC

Mỗi lỗi được phân loại thành một trong các nhóm:

- `SYSTEMIC`: lỗi dùng chung trong i18n framework, routing, state management, shared components hoặc design rules.
- `DOMAIN`: lỗi domain model, business rule, use case hoặc dữ liệu nghiệp vụ.
- `SCREEN-SPECIFIC`: lỗi chỉ thuộc một màn hình.
- `IMPLEMENTATION`: lỗi code, wiring, API hoặc xử lý trạng thái.
- `VERIFICATION`: thiếu bằng chứng kiểm thử hoặc xác minh.

Quy tắc xử lý:

1. Xác định nguyên nhân gốc trước khi sửa.
2. Nếu là `SYSTEMIC`, sửa tại nguồn dùng chung.
3. Chạy kiểm tra phù hợp để xác minh bản sửa dùng chung.
4. Kiểm tra ảnh hưởng đến màn hình hiện tại và các màn hình liên quan.
5. Không lặp lại cùng một bản sửa ở từng màn hình nếu nguyên nhân đã được xử lý.
6. Không gộp các lỗi khác nguyên nhân thành một giải pháp chung thiếu chính xác.
7. Không sửa một màn hình bằng cách làm hỏng màn hình khác.

# 6. THỨ TỰ THỰC HIỆN

## Giai đoạn 1 — Xác định phạm vi

Đọc `MATRIX.md` tại vị trí thực tế và lấy danh sách đầy đủ các màn hình cùng trạng thái hiện hành.

Không tự giới hạn phạm vi theo phase, nhóm chức năng hoặc những màn hình đang được ưu tiên.

## Giai đoạn 2 — Kiểm định và sửa tuần tự

Bắt đầu bằng:

1. `ANL-001`
2. `ANL-002`

Mục tiêu là xác định cả lỗi riêng của từng màn hình và lỗi hệ thống có thể ảnh hưởng đến các màn hình khác.

Nếu phát hiện lỗi `SYSTEMIC`, sửa và xác minh nguyên nhân dùng chung trước khi tiếp tục. Sau đó xác minh lại màn hình hiện tại.

Tiếp theo, ưu tiên các màn hình nghiệp vụ phức tạp:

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

Sau nhóm ưu tiên, tiếp tục tất cả màn hình còn lại theo thứ tự xuất hiện trong `MATRIX.md`.

Nếu cách đánh số hoặc danh sách thực tế khác với dự kiến, sử dụng mã màn hình và trạng thái trong nguồn chuẩn, không tự tạo màn hình thay thế.

Không lấy việc sửa một màn hình mẫu làm bằng chứng cho toàn bộ dự án.

# 7. TIÊU CHÍ NGHIỆM THU MỖI MÀN HÌNH

Một màn hình chỉ được đánh dấu `PASS` khi có bằng chứng cho tất cả tiêu chí bắt buộc sau:

## Domain

- Đã đối chiếu domain và use case.
- Đã xác định Entity, Value Object, Aggregate, Business Rule và các quan hệ liên quan khi cần.
- Domain gap đã được xử lý hoặc được ghi nhận đúng governance.
- Công thức, đơn vị, dữ liệu và nguồn dữ liệu có căn cứ.

## Wireframe và layout

- Wireframe phản ánh đúng nghiệp vụ.
- Layout có thứ bậc thông tin hợp lý và đủ các luồng quan trọng.
- KPI, bảng, biểu đồ, bộ lọc và trạng thái có ý nghĩa rõ ràng.
- Thiết kế khả thi với kiến trúc và kích thước màn hình được hỗ trợ.

## I18N

- Đã kiểm tra toàn bộ nội dung giao diện.
- Locale `vi` đúng tiếng Việt có dấu và đúng ngữ nghĩa.
- Locale `en` đúng tiếng Anh và đúng ngữ nghĩa.
- Các locale bắt buộc có đầy đủ key và placeholder tương thích.
- Không còn lỗi i18n đã xác định.
- Không còn chuỗi hardcode trái quy định.
- Validator và các kiểm tra i18n phù hợp đã chạy thành công.

## Interaction và implementation

- Tab, nút, bộ lọc, form và điều hướng hoạt động theo thiết kế.
- Dữ liệu và công thức được sử dụng đúng.
- Các trạng thái loading, empty, error, validation và quyền truy cập phù hợp.
- Mock và chức năng chưa triển khai được phân biệt rõ.
- Không có lỗi nghiêm trọng đã xác định nhưng chưa xử lý.

## Verification và governance

- Đã chạy kiểm tra kỹ thuật phù hợp.
- Đã đọc lại các artifact đã sửa.
- Đã xác minh kết quả thực tế trong phạm vi môi trường cho phép.
- Đã cập nhật trạng thái và bằng chứng tại đúng artifact quản lý.
- Không tuyên bố những kiểm tra chưa thực hiện.

**Bất kỳ tiêu chí bắt buộc nào chưa đạt đều không được PASS toàn diện.**

# 8. QUẢN LÝ TIẾN ĐỘ VÀ CHECKPOINT

Sử dụng cơ chế quản lý hiện hành của dự án. Không tạo thêm hệ thống theo dõi song song nếu đã có nơi lưu trạng thái phù hợp.

Sau mỗi màn hình, chỉ ghi nhận ngắn gọn:

- Mã màn hình và trạng thái.
- Các lỗi chính đã sửa.
- Domain gap đã xử lý hoặc còn mở.
- Kiểm tra đã chạy và kết quả.
- Vấn đề còn tồn tại.

Khi cần checkpoint, chỉ ghi:

- Màn hình cuối cùng đã xác minh.
- Màn hình tiếp theo.
- Lỗi `SYSTEMIC` còn mở.
- Thay đổi dùng chung đã thực hiện.
- Các vấn đề chưa giải quyết và lý do.

Nếu context hoặc phiên sắp kết thúc:

1. Không bắt đầu màn hình mới nếu không đủ thời gian để hoàn thành và xác minh.
2. Hoàn thành đơn vị công việc hiện tại hoặc dừng tại ranh giới an toàn.
3. Cập nhật trạng thái và checkpoint.
4. Ghi chính xác phần đã hoàn thành và chưa hoàn thành.
5. Phiên tiếp theo tiếp tục từ checkpoint, không chạy lại toàn bộ từ đầu.

Không ghi lại toàn bộ lịch sử thao tác. Không sao chép nội dung tài liệu vào checkpoint khi không cần thiết.

# 9. QUẢN LÝ TOKEN VÀ KIỂM THỬ

## 9.1. Tối ưu token

- Ưu tiên sửa lỗi thực tế thay vì giải thích dài hoặc lập kế hoạch lặp lại.
- Chỉ đọc tài liệu liên quan trực tiếp đến màn hình đang xử lý.
- Tái sử dụng kết quả đã xác minh về domain mapping, glossary, checklist và component mapping.
- Không đọc lại file nếu nội dung không thay đổi.
- Không tìm kiếm lại thông tin đã có bằng chứng đầy đủ.
- Không tạo báo cáo trung gian ngoài quy trình.
- Không hiển thị suy luận dài; chỉ ghi nhận kết luận, bằng chứng, lỗi và hành động.
- Không giảm chất lượng kiểm tra để tiết kiệm token.

## 9.2. Kiểm thử theo phạm vi ảnh hưởng

Ưu tiên:

1. Validator và test hiện có.
2. Kiểm tra theo phạm vi thay đổi.
3. Kiểm tra tích hợp khi thay đổi component dùng chung, domain contract hoặc kiến trúc.
4. Kiểm tra giao diện trực tiếp khi môi trường hỗ trợ.
5. Kiểm tra toàn diện hơn khi có thay đổi ảnh hưởng rộng.

Với i18n, phải kiểm tra `vi` và `en`.

Với interaction, phải xác minh hành vi thực tế, không chỉ đọc trạng thái active hoặc sự tồn tại của event handler.

Với công thức tài chính, phải đối chiếu công thức, đơn vị, quy ước dấu, kỳ tính và dữ liệu đầu vào.

Nếu môi trường không cho phép kiểm thử trực tiếp, ghi rõ kiểm tra nào đã chạy, kiểm tra nào chưa chạy và lý do.

# 10. QUY ĐỊNH SỬA ARTIFACT

- Chỉ sửa hoặc tạo file trong đúng vị trí được skill, governance và cấu trúc dự án quy định.
- Không tự tạo nguồn chuẩn thay thế.
- Không tạo báo cáo thay cho việc sửa trực tiếp artifact cần sửa.
- Không xóa bằng chứng kiểm định đã xác minh.
- Không sửa nội dung ngoài phạm vi nếu không có quan hệ phụ thuộc rõ ràng.
- Sau khi sửa, phải đọc lại phần nội dung liên quan để xác nhận file thực sự đã thay đổi đúng.
- Nếu sửa component hoặc tài nguyên dùng chung, xác minh ảnh hưởng đến các màn hình phụ thuộc.
- Không cập nhật trạng thái hoàn thành trước khi kiểm tra kết quả.

# 11. BÁO CÁO TỔNG KẾT CUỐI ĐỢT

Chỉ tạo báo cáo tổng hợp cuối đợt tại vị trí được dự án quy định.

Báo cáo phải nêu:

- Tổng số màn hình trong phạm vi.
- Số màn hình đã `PASS`.
- Số màn hình `FAIL`.
- Số màn hình `BLOCKED` hoặc trạng thái tương đương.
- Số màn hình chưa xử lý.
- Các lỗi `SYSTEMIC` đã sửa và bằng chứng kiểm thử.
- Các domain gap còn mở.
- Các lỗi i18n còn tồn tại.
- Các chức năng hoặc màn hình chưa thể xác minh.
- Những kiểm tra đã chạy và giới hạn môi trường.
- Vị trí artifact quản lý trạng thái và checkpoint.

Không tuyên bố toàn bộ dự án đạt yêu cầu nếu vẫn còn màn hình chưa xử lý hoặc tiêu chí nghiệm thu bắt buộc chưa đạt.

# 12. LỆNH BẮT ĐẦU THỰC THI

**Bắt đầu ngay với `ANL-001`. Không chỉ lập kế hoạch và không dừng lại sau khi khảo sát.**

Thực hiện:

1. Xác định vị trí thực tế của `MATRIX.md`, `SCREEN_DESIGN_LANGUAGE.md`, skill STEP-3 và các nguồn domain liên quan.
2. Xác minh `ANL-001` trong danh sách màn hình chính thức.
3. Audit domain, Wireframe, i18n, implementation và hành vi hiện tại.
4. Kiểm tra trực tiếp lỗi chuyển tab và các tương tác liên quan.
5. Xác định nguyên nhân gốc.
6. Sửa trực tiếp các artifact cần thiết.
7. Kiểm tra riêng locale `vi` và `en`.
8. Chạy kiểm thử phù hợp, đọc lại file đã sửa và xác minh kết quả.
9. Cập nhật trạng thái theo governance hiện hành.
10. Tiếp tục `ANL-002`, sau đó xử lý lần lượt các màn hình còn lại theo thứ tự quy định.

Không kết thúc công việc chỉ vì đã sửa xong một màn hình. Không bỏ sót bất kỳ màn hình nào trong `MATRIX.md`.

Nếu gặp lỗi hệ thống, xử lý tại nguồn dùng chung, kiểm thử ảnh hưởng rồi tiếp tục tuần tự.

Nếu gặp trở ngại không thể xử lý, ghi nhận chính xác bằng chứng, nguyên nhân và trạng thái; tiếp tục các bước khả thi theo governance, không giả vờ hoàn thành.

---

## NGUYÊN TẮC CUỐI CÙNG

**Một màn hình chỉ được công nhận hoàn thành khi domain đúng, Wireframe đúng, i18n đúng, implementation đúng và kết quả đã được xác minh bằng bằng chứng thực tế.**

Không làm qua loa. Không PASS hình thức. Không dịch bổ sung qua loa sau khi thiết kế. Không chạy đa luồng. Không lặp lại thao tác vô ích. Không bỏ sót màn hình.

**Ưu tiên chất lượng có thể kiểm chứng, sửa đúng nguyên nhân gốc và hoàn thành tuần tự toàn bộ phạm vi.**