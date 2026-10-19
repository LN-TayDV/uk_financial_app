# T11 ADDENDUM — IMPLEMENTATION-FIRST EXECUTION LOCK
## Ưu tiên sửa SPEC và Vue thực tế; giới hạn kiểm toán và báo cáo

Phụ lục này bổ sung và làm rõ T11 Master Screen Redesign & Implementation Mandate. Nếu có cách diễn giải khiến agent tiếp tục lập kế hoạch, kiểm kê hoặc báo cáo thay vì triển khai, phải áp dụng phụ lục này.

---

## 1. MỤC TIÊU ĐẦU RA BẮT BUỘC

T11 không phải dự án viết báo cáo kiểm toán. T11 là chương trình sửa trực tiếp sản phẩm.

Đầu ra chính của mỗi implementation slice phải gồm:

1. `SPEC.md` được sửa thực tế khi SPEC thiếu, sai hoặc không phản ánh đúng domain/layout đã xác minh.
2. Vue prototype được sửa thực tế để khớp SPEC đã xác minh.
3. TypeScript, CSS và i18n liên quan được sửa khi cần.
4. Các tương tác quan trọng được kết nối và kiểm tra.
5. Test liên quan được chạy, lỗi được xử lý trong phạm vi.
6. Master TODO hiện hữu được cập nhật ngắn gọn với trạng thái và bằng chứng.

**Nếu chỉ có báo cáo, TODO, kế hoạch, wireframe mô tả hoặc validator PASS mà không có thay đổi sản phẩm cần thiết, implementation slice chưa hoàn thành.**

Ngoại lệ duy nhất: không có thay đổi cần thiết sau khi đã kiểm tra code và SPEC, hoặc bị chặn bởi thiếu domain evidence, quyền hạn, môi trường hay dependency. Trong trường hợp đó phải đưa ra bằng chứng cụ thể; không được dùng lý do chung chung.

## 2. GIỚI HẠN THỜI GIAN PHÂN TÍCH

Không kiểm kê lại toàn bộ dự án ở mỗi lượt.

Chỉ đọc các file cần thiết để giải quyết implementation slice đang thực hiện:

- SPEC của màn hình liên quan.
- Domain/entity/business rules cần thiết.
- Navigation/presentation contract.
- Vue, view-model, styles, i18n và tests liên quan.
- Shared component chỉ khi có dấu hiệu lỗi nằm ở tầng dùng chung.

Tận dụng Master TODO và kết quả kiểm tra trước đó nếu chúng vẫn phù hợp với repository hiện tại.

Trước khi sửa, chỉ cần xác minh tối thiểu:

- Git status và diff của các file sắp tác động.
- Đường dẫn SPEC và prototype thực tế.
- Contract có ảnh hưởng trực tiếp đến màn hình.

Không lặp lại kiểm kê toàn hệ thống, không tạo báo cáo khảo sát mới, không đọc toàn bộ domain repository nếu một số tài liệu liên quan đã đủ để quyết định.

Nếu có mâu thuẫn, truy nguyên đúng phần mâu thuẫn rồi tiếp tục.

## 3. QUY TẮC TRIỂN KHAI THEO LÁT CÔNG VIỆC

Mỗi lượt phải xử lý một lát công việc hoàn chỉnh, có phạm vi hữu hạn.

Một lát có thể gồm:

- Một màn hình độc lập.
- Một màn hình chính cùng modal/drawer trực tiếp phụ thuộc.
- Một lỗi layout dùng chung và các màn hình chịu ảnh hưởng trực tiếp.
- Một nhóm màn hình thuộc cùng bounded context khi có chung nguyên nhân và việc sửa chung an toàn.

Không mở rộng thành đại tu toàn bộ dự án chỉ vì phát hiện thêm vấn đề.

Không yêu cầu phê duyệt cho những quyết định triển khai thông thường đã được domain, SPEC và design authority quy định.

Không dừng sau khi phân tích hoặc đề xuất layout. Khi đã có đủ bằng chứng để quyết định, phải sửa SPEC/Vue trong cùng lượt.

Nếu phát hiện một vấn đề ngoài phạm vi có thể gây lỗi nghiêm trọng, ghi lại ngắn gọn và chỉ xử lý ngay nếu nó là dependency bắt buộc của lát hiện tại.

## 4. THỨ TỰ BẮT BUỘC CHO MỖI LÁT

Thực hiện tuần tự:

### Bước A — Đối chiếu có mục tiêu

Đọc SPEC, domain evidence và Vue hiện tại. Xác định sai lệch cụ thể, không viết báo cáo kiểm toán dài.

Phân loại từng sai lệch:

- `DOMAIN_SPEC_CONFLICT`
- `SPEC_LAYOUT_GAP`
- `VUE_LAYOUT_MISMATCH`
- `INTERACTION_BROKEN`
- `NAVIGATION_CONTEXT_BROKEN`
- `I18N_GAP`
- `TEST_GAP`
- `NO_CHANGE_REQUIRED`

### Bước B — Sửa SPEC thực tế

Nếu SPEC sai hoặc thiếu:

- Sửa trực tiếp `SPEC.md` hiện hữu.
- Giữ đúng cấu trúc và convention của dự án.
- Cập nhật wireframe và layout contract để có thể triển khai trực tiếp.
- Xác định rõ thứ tự section, vùng hành động, vùng lọc, vùng dữ liệu, vùng chi tiết và các presentation modes thực sự cần thiết.
- Làm rõ các tương tác, state transitions, empty/error states và context contracts liên quan.
- Chỉ bổ sung nội dung có căn cứ từ domain và design authority.

Không chỉ viết nhận xét rằng SPEC cần sửa. Không tạo một bản SPEC thứ hai. Không lấp các section bằng nội dung chung chung để qua validator.

Sau khi sửa, chạy validator phù hợp và kiểm tra ngữ nghĩa. Nếu validator có giới hạn đã xác minh, ghi rõ giới hạn đó, không chỉnh sửa công cụ ngoài phạm vi được phép chỉ để tạo PASS.

Nếu SPEC hiện tại đã đúng và đủ chi tiết, giữ nguyên và chuyển thẳng sang implementation Vue. Không sửa tài liệu chỉ để tạo diff.

### Bước C — Sửa Vue thực tế

Chỉnh sửa trực tiếp component và dependency liên quan.

Ưu tiên xử lý theo thứ tự:

1. Cấu trúc thông tin và layout tổng thể.
2. Phân cấp business title, context, actions và navigation.
3. Phân tách toolbar, filters, query controls và vùng dữ liệu.
4. Bố cục bảng, biểu đồ, form, matrix hoặc master-detail phù hợp với use case.
5. Tabs, nested tabs, modal, drawer và detail page.
6. Empty/loading/error/unavailable/success states.
7. I18n, thuật ngữ tài chính, responsive behavior.
8. TypeScript và test.

Không chỉ đổi màu, radius, spacing hoặc thêm card để gọi là redesign.

Không áp dụng một layout tổng quát cho mọi màn hình. Layout phải phục vụ đúng công việc nghiệp vụ.

Không thêm KPI, chart, filter, action, cảnh báo hoặc dữ liệu nếu không có căn cứ.

### Bước D — Kết nối hành vi

Kiểm tra và sửa các handler có liên quan đến lát hiện tại:

- Open/close/cancel/submit.
- Filter/search/tab.
- Row actions và entity detail.
- Modal/drawer/page navigation.
- Context parameters và state restoration.
- Validation và feedback.
- i18n cho các trạng thái.

Không chấp nhận nút chỉ đổi giao diện, không có handler hoặc chỉ đóng modal mà bỏ qua use case.

Nếu backend chưa tồn tại, chỉ triển khai hành vi prototype được phép; phân biệt mock với thao tác đã lưu thật.

### Bước E — Xác minh

Sau khi sửa:

- Đọc lại diff.
- Chạy test liên quan.
- Chạy typecheck/build khi cần thiết và phù hợp.
- Sửa lỗi do thay đổi của mình gây ra.
- Kiểm tra runtime/browser khi môi trường hỗ trợ.
- Đối chiếu lại Vue với SPEC.

Không chạy lặp lại cùng một lệnh nếu không có thay đổi cần kiểm chứng mới.

Nếu không thể kiểm tra browser, nói rõ chưa có visual verification. Không được thay thế bằng tuyên bố rằng component mount thành công.

### Bước F — Cập nhật TODO và chuyển tiếp

Cập nhật Master TODO hiện hữu, chỉ ghi:

- Màn hình/lát đã xử lý.
- SPEC có thay đổi hay không.
- File sản phẩm thực tế đã thay đổi.
- Tương tác đã sửa.
- Test thực sự đã chạy và kết quả.
- Lỗi còn lại/blocker.
- Trạng thái mới.

Sau đó chuyển sang lát công việc kế tiếp theo dependency và mức độ ảnh hưởng, không tạo một vòng lập kế hoạch mới.

## 5. CHỐNG BÁO CÁO THAY CHO CÔNG VIỆC

Cấm các kiểu kết thúc sau:

- “Đã kiểm tra, dưới đây là kế hoạch.”
- “Đã tạo Master TODO, chờ phê duyệt.”
- “Validator PASS, có thể bắt đầu triển khai.”
- “Đã phân tích các vấn đề và đề xuất hướng redesign.”
- “Đã xác định danh sách file cần sửa.”
- “Đã hoàn thành kiểm toán toàn hệ thống” nhưng không triển khai lát đang được giao.
- Báo cáo dài liệt kê mọi file đã đọc nhưng không nêu thay đổi sản phẩm.

Nếu lát công việc đã đủ thông tin và không bị chặn, phải tiếp tục đến bước sửa SPEC/Vue và xác minh.

Nếu bị chặn thực sự, chỉ báo cáo blocker cụ thể, bằng chứng và điều kiện cần để tháo gỡ. Không viết lại toàn bộ kế hoạch dự án.

## 6. KHÔNG DÙNG TODO ĐỂ TRÌ HOÃN IMPLEMENTATION

Master TODO là bảng điều phối, không phải deliverable thay thế code.

Không yêu cầu TODO phải hoàn hảo trước khi bắt đầu sửa màn hình đầu tiên.

Nếu catalog hiện tại đủ để xác định màn hình và dependency của lát đang làm, có thể cập nhật phần TODO liên quan sau khi triển khai.

Chỉ thực hiện kiểm kê bổ sung khi thiếu thông tin đó thực sự ngăn cản việc sửa đúng.

Không dành cả lượt chỉ để chuẩn hóa số liệu TODO nếu có thể sửa một màn hình đã đủ căn cứ.

## 7. THỨ TỰ THỰC THI LIÊN TỤC

Tiếp tục từ trạng thái repository hiện tại, không reset và không làm lại phần đã hoàn thành có bằng chứng.

Bắt đầu bằng lát T11 đang được chỉ định trong master mandate:

`PFL-001A → PFL-002A`

Tuy nhiên, trước khi áp dụng mô hình modal/page, phải xác minh SPEC, registry, router và context contract hiện hành. Không mặc định quyết định cũ là đúng nếu code hoặc SPEC đã thay đổi.

Sau khi hoàn thành lát này:

1. Cập nhật TODO.
2. Xác định dependency kế tiếp.
3. Tiếp tục lát tiếp theo nếu không có blocker nghiêm trọng.
4. Không dừng chỉ để hỏi có muốn tiếp tục hay không.
5. Không tự mở rộng sang một context không liên quan.

Nếu môi trường hoặc giới hạn lượt không cho phép hoàn tất toàn bộ chương trình trong một lần, phải hoàn thành lát đang làm đến trạng thái có thể kiểm chứng trước khi kết thúc.

## 8. ĐIỀU KIỆN NGHIỆM THU CỦA MỘT LÁT

Một lát chỉ được coi là hoàn tất khi:

- SPEC đã được xác minh; nếu cần sửa thì đã sửa file thực tế.
- Vue đã được đối chiếu và sửa thực tế khi cần thiết.
- Layout thực tế phản ánh SPEC đã xác minh.
- Các tương tác thuộc phạm vi đã được kết nối.
- I18n và thuật ngữ liên quan đã được kiểm tra.
- Test phù hợp đã chạy, hoặc giới hạn test được nêu rõ.
- Diff không chứa thay đổi ngoài ý muốn.
- Master TODO được cập nhật.
- Không tuyên bố `DONE` nếu còn tiêu chí bắt buộc chưa có bằng chứng.

Nếu chỉ một phần hoàn thành, dùng trạng thái tương ứng; không làm giả PASS.

## 9. GIỚI HẠN PHẠM VI VÀ AN TOÀN

Giữ nguyên các giới hạn bảo vệ của T11:

- Không sửa domain source ngoài phạm vi được phép.
- Không ghi đè thay đổi người dùng.
- Không thực hiện Git operation phá hủy.
- Không tạo TODO/report/log trùng lặp.
- Không sửa validator hoặc kiến trúc ngoài phạm vi nếu chưa được phép.
- Shared infrastructure chỉ được sửa khi là nguyên nhân gốc hoặc dependency cần thiết của lát hiện tại.
- Sau khi sửa shared infrastructure, chạy kiểm tra hồi quy cho các màn hình chịu ảnh hưởng trực tiếp.

## 10. BÁO CÁO SAU IMPLEMENTATION

Chỉ cần báo cáo ngắn:

**Lát đã xử lý:** Screen ID/context.

**SPEC:** file nào đã sửa, hoặc lý do không cần sửa.

**Vue:** file nào đã thay đổi và layout/hành vi nào đã được triển khai.

**Verification:** lệnh và kết quả thực tế.

**Còn lại:** blocker hoặc tiêu chí chưa xác minh.

**Tiếp theo:** lát dự kiến tiếp theo.

Không viết báo cáo kiểm toán dài. Không liệt kê toàn bộ những gì đã đọc. Không tuyên bố hoàn thành toàn chương trình nếu chưa hoàn tất.

### MỆNH LỆNH CUỐI

**Làm sản phẩm trước, báo cáo sau.**

Với mỗi lát đủ điều kiện, phải thực sự sửa SPEC và Vue khi cần, kiểm tra tương tác và xác minh kết quả. Không để việc lập kế hoạch, chuẩn hóa TODO, chạy validator hoặc tạo báo cáo chiếm chỗ của implementation.

Bắt đầu ngay với lát T11 được chỉ định, tiếp tục từ trạng thái hiện tại của repository, và chỉ kết thúc khi lát đó đã được triển khai, xác minh hoặc bị chặn bởi một nguyên nhân cụ thể có bằng chứng.
