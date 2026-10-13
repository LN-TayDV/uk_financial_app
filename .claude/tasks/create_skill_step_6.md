# MASTER PROMPT — RESEARCH & BUILD STEP-6 SKILL

## DAMODARAN KNOWLEDGE RECONSTRUCTION → FINANCIAL DOMAIN → HISTORICAL DATA → ANALYTICS INTEGRATION

**Dự án:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Phạm vi nghiên cứu:** Toàn bộ artifacts, tài liệu, dữ liệu và kết quả thực tế do Step-1 đến Step-5 tạo ra.

**Mục tiêu:** Nghiên cứu và tạo một skill mới mang tên `step-6`, kế thừa có kiểm chứng từ Step-1 đến Step-5, giúp chuyển dữ liệu Excel, công thức, chuỗi lịch sử và tri thức tài chính Damodaran thành một hệ thống domain có cấu trúc, có nguồn gốc, có thể xác minh và được tái sử dụng cho phân tích đầu tư trong Finora.

**Nguyên tắc thực thi:** Nghiên cứu trước, thiết kế sau, tạo skill mới dựa trên bằng chứng thực tế. Không viết lại Step-1 đến Step-5. Không tạo báo cáo đẹp nhưng thiếu cơ chế thực thi. Không coi kết quả cũ là đúng chỉ vì đã được một agent đánh dấu hoàn thành.

---

# I. MỤC TIÊU CỐT LÕI

Tôi đã có các skill Step-1 đến Step-5 và các artifacts do chúng tạo ra. Claude trước đây đã trích xuất, nghiên cứu workbook Excel của Aswath Damodaran, bao gồm các sheet, cell, công thức, dữ liệu và mối quan hệ giữa chúng.

Tuy nhiên, việc trích xuất chi tiết chưa đảm bảo rằng toàn bộ tri thức tài chính đã được hiểu đúng, các công thức đã được xác minh, dữ liệu lịch sử đã có domain phù hợp hoặc những kết quả đó có thể được sử dụng an toàn trong ứng dụng.

Vì vậy, nhiệm vụ của Step-6 không phải là tiếp tục trích xuất Excel một cách độc lập, mà là xây dựng một quy trình kế thừa và chuyển đổi có hệ thống:

**Step-1 → Step-2 → Step-3 → Step-4 → Step-5 → Step-6**

Trong đó, Step-6 phải nghiên cứu lại đầu ra thực tế của năm bước trước, xác định chúng đã cung cấp những gì, còn thiếu những gì và làm thế nào để kết hợp chúng thành một hệ thống có thể sử dụng được.

Step-6 phải giải quyết đồng thời sáu mục tiêu:

1. Tái sử dụng tri thức và artifacts đã được tạo trong Step-1 đến Step-5.
2. Kiểm chứng ngữ nghĩa tài chính, dữ liệu lịch sử và công thức quan trọng.
3. Xây dựng mô hình domain cho các chỉ tiêu tài chính, chuỗi lịch sử, phương pháp tính và nguồn dữ liệu.
4. Tạo khả năng truy xuất từ giao diện về dữ liệu nguồn, workbook, sheet, cell và công thức khi có bằng chứng.
5. Cung cấp dữ liệu lịch sử cho màn hình tra cứu, biểu đồ, bảng dữ liệu và các mô hình phân tích.
6. Tạo một skill Step-6 có hướng dẫn thực thi rõ ràng, đầu vào, đầu ra, quality gates, checkpoint và khả năng chạy lại.

**Kết quả mong muốn:** Khi Step-6 hoàn thành, Finora có nền tảng tri thức và dữ liệu tài chính có thể kiểm chứng, thay vì chỉ có một tập hợp file Excel đã được phân tích bằng văn bản.

# II. NGHIÊN CỨU STEP-1 ĐẾN STEP-5 TRƯỚC KHI THIẾT KẾ

## 2.1. Không giả định vị trí hoặc cấu trúc của các skill

Trước tiên, hãy nghiên cứu repository để xác định chính xác:

- Skill Step-1 nằm ở đâu.
- Skill Step-2 nằm ở đâu.
- Skill Step-3 nằm ở đâu.
- Skill Step-4 nằm ở đâu.
- Skill Step-5 nằm ở đâu.
- Cách các skill được gọi và thực thi.
- Các file hướng dẫn, scripts, templates, references và assets mà mỗi skill sử dụng.
- Các artifacts đầu ra của từng bước.
- Cách checkpoint và trạng thái hoàn thành được quản lý.
- Các quy ước về naming, cấu trúc thư mục, liên kết và cách tham chiếu nguồn.
- Các giới hạn và quy tắc mà những skill trước yêu cầu.

Không đoán đường dẫn từ tên Step. Tìm kiếm trong repository và xác minh vị trí thực tế.

Đọc các file skill gốc và những tài liệu tham chiếu quan trọng. Không chỉ đọc phần tóm tắt hoặc báo cáo kết quả của agent trước.

## 2.2. Lập bản đồ kế thừa

Tạo một bản đồ thể hiện đầu ra thực tế của từng bước.

| Bước   | Cần xác minh                                                   | Vai trò tiềm năng đối với Step-6     |
| ------ | -------------------------------------------------------------- | ------------------------------------ |
| Step-1 | Mục tiêu, nguồn, inventory và artifacts thực tế                | Cung cấp đầu vào nguồn               |
| Step-2 | Kết quả nghiên cứu và phân tích                                | Cung cấp ngữ nghĩa và bằng chứng     |
| Step-3 | Mô hình hóa, cấu trúc dữ liệu hoặc phân loại nếu thực tế có    | Cung cấp mô hình trung gian          |
| Step-4 | Quy trình xử lý, liên kết và chuẩn hóa nếu thực tế có          | Cung cấp dữ liệu đã xử lý            |
| Step-5 | Các kết quả, hợp đồng, kiểm chứng hoặc tích hợp nếu thực tế có | Cung cấp đầu vào gần nhất cho Step-6 |

Bảng trên chỉ định hướng nghiên cứu, không khẳng định nội dung thực tế của từng step. Phải đọc skill gốc để xác định vai trò chính xác.

Với mỗi artifact, ghi nhận:

- Đường dẫn thực tế.
- Artifact được tạo bởi bước nào.
- Mục đích.
- Schema hoặc cấu trúc.
- Các artifact phụ thuộc.
- Mức độ hoàn chỉnh.
- Bằng chứng về tính chính xác.
- Khả năng tái sử dụng.
- Những phần thiếu hoặc mâu thuẫn.
- Cách Step-6 sẽ sử dụng.

## 2.3. Phân biệt kết quả có sẵn với kết quả đã được xác minh

Mọi artifact phải được đánh giá theo trạng thái bằng chứng thực tế.

Có thể dùng các trạng thái:

- `DISCOVERED`: đã tìm thấy.
- `READ`: đã đọc và hiểu cấu trúc.
- `REUSABLE`: phù hợp để tái sử dụng cho mục tiêu cụ thể.
- `VERIFIED`: đã có bằng chứng xác minh theo tiêu chí phù hợp.
- `PARTIALLY_VERIFIED`: chỉ một phần được xác minh.
- `CONFLICT`: mâu thuẫn với nguồn khác.
- `GAP`: thiếu thông tin cần thiết.
- `UNREADABLE`: không thể đọc hoặc phân tích đầy đủ.

Không suy ra `VERIFIED` từ `DISCOVERED`, `READ` hoặc `REUSABLE`.

Không chạy lại toàn bộ Step-1 đến Step-5 nếu artifacts hiện hữu vẫn đủ tốt. Chỉ thực hiện bổ sung hoặc tái kiểm chứng khi có gap ảnh hưởng đến chất lượng Step-6.

## 2.4. Nghiên cứu cơ chế gọi skill

Phải xác minh cách skill được hệ thống hiện tại phát hiện, tải và gọi.

Đọc các skill lân cận, cơ chế đăng ký, convention tên, metadata và các quy tắc của nền tảng đang sử dụng.

Không tự tạo một định dạng skill mới nếu hệ thống đã có quy ước.

Không giả định chỉ cần tạo một file `SKILL.md` là skill tự động hoạt động. Phải xác minh cấu trúc tối thiểu và cơ chế discovery thực tế.

# III. XÁC ĐỊNH PHẠM VI NGHIỆP VỤ CỦA STEP-6

Step-6 tập trung vào việc biến tri thức Damodaran thành nền tảng dữ liệu và mô hình phục vụ phân tích đầu tư trong Finora.

Không biến Step-6 thành một dự án nghiên cứu Excel tổng quát không có đầu ra nghiệp vụ.

Phải phân loại artifacts và chỉ tiêu vào các nhóm phù hợp với mục đích sử dụng thực tế, chẳng hạn:

- Dữ liệu thị trường và dữ liệu tham chiếu.
- Dữ liệu tài chính lịch sử.
- Chỉ tiêu định giá.
- Chi phí vốn và các tham số liên quan.
- Lợi suất, rủi ro và các chỉ tiêu phân tích đầu tư.
- Dữ liệu theo quốc gia, ngành hoặc nhóm doanh nghiệp nếu nguồn hỗ trợ.
- Các mô hình định giá doanh nghiệp có thể hỗ trợ quyết định đầu tư.
- Các phương pháp tính và các tham số đầu vào của mô hình.

Đây là các nhóm cần khảo sát, không phải danh sách domain bắt buộc. Chỉ tạo domain khi có căn cứ từ dữ liệu, phương pháp và mục đích sử dụng.

Không mặc định tất cả workbook của Damodaran đều phù hợp với Finora. Phải phân loại theo công dụng, giá trị và mức độ tin cậy.

Không loại bỏ một chỉ tiêu chỉ vì nó thuộc tài chính doanh nghiệp: các dữ liệu và mô hình như dòng tiền, WACC hoặc lợi nhuận hoạt động có thể cần thiết cho định giá chứng khoán. Ngược lại, không đưa một workbook vào lõi sản phẩm chỉ vì nó có nhiều công thức.

# IV. THIẾT KẾ PIPELINE CỦA STEP-6

Step-6 phải triển khai một pipeline rõ ràng. Tên các phase có thể được điều chỉnh theo kiến trúc đã có, nhưng phải giữ đầy đủ các chức năng sau.

## Phase 6.1 — Source and Artifact Reconciliation

Mục tiêu: xác định Step-6 thực sự có thể kế thừa những gì.

Thực hiện:

1. Kiểm kê các workbook và artifacts liên quan.
2. Xác định artifact nào là nguồn gốc, artifact nào là bản trích xuất hoặc kết quả phân tích.
3. Liên kết báo cáo với workbook, sheet và vùng dữ liệu tương ứng khi có bằng chứng.
4. Phát hiện artifacts trùng lặp, thiếu phiên bản hoặc tham chiếu bị hỏng.
5. Đối chiếu inventory giữa Step-1 đến Step-5.
6. Tạo danh sách những gì có thể tái sử dụng ngay.
7. Tạo danh sách gap và thứ tự giải quyết.

Không ghi đè workbook gốc.

Không coi bản Markdown tóm tắt là nguồn thay thế cho Excel gốc khi cần xác minh công thức hoặc giá trị.

## Phase 6.2 — Financial Metric Registry

Mục tiêu: tạo danh mục chỉ tiêu tài chính thống nhất.

Với mỗi chỉ tiêu, xác định những thuộc tính áp dụng:

- ID ổn định.
- Tên chuẩn.
- Tên thay thế hoặc tên gọi trong workbook.
- Định nghĩa tài chính.
- Đơn vị.
- Loại giá trị.
- Kỳ dữ liệu.
- Phạm vi địa lý hoặc ngành nếu có.
- Đối tượng được đo lường.
- Phương pháp tính.
- Nguồn tham chiếu.
- Trạng thái kiểm chứng.
- Các giới hạn sử dụng.
- Quan hệ với chỉ tiêu khác.

Không tạo một metric chỉ dựa trên nhãn cell.

Nếu hai chỉ tiêu có cùng tên nhưng khác định nghĩa, mẫu số, phạm vi hoặc cách tính, phải giữ chúng riêng biệt cho đến khi có đủ bằng chứng để hợp nhất.

Nếu hai tên khác nhau thực chất chỉ cùng một metric, chỉ hợp nhất khi có căn cứ.

Không tự tạo ID hoặc quy tắc đặt tên trái với convention hiện có.

## Phase 6.3 — Historical Data Domain

Mục tiêu: biến chuỗi dữ liệu lịch sử thành tài sản có thể truy xuất và tái sử dụng.

Nghiên cứu và xác định domain concepts phù hợp, có thể bao gồm:

- `FinancialMetricDefinition`
- `HistoricalSeries`
- `HistoricalObservation`
- `DataSourceArtifact`
- `SourceLocation`
- `MethodologyVersion`

Các tên trên là gợi ý. Không bắt buộc tạo tất cả hoặc biến mọi khái niệm thành entity.

Mỗi quan sát lịch sử cần giữ đủ ngữ cảnh để phân biệt:

- Chỉ tiêu nào.
- Giá trị nào.
- Kỳ hoặc ngày nào.
- Đơn vị nào.
- Phạm vi địa lý/ngành/đối tượng nào nếu có.
- Nguồn dữ liệu nào.
- Phiên bản nguồn nào nếu xác định được.
- Trạng thái chất lượng và kiểm chứng.
- Vị trí nguồn trong workbook nếu có thể truy vết.

Phải phân biệt dữ liệu lịch sử, giả định, dữ liệu tham chiếu, dữ liệu nhập của người dùng và kết quả tính toán.

Không ép tất cả vào một bảng hoặc một kiểu dữ liệu duy nhất khi ngữ nghĩa khác nhau.

Phải xem xét giá trị thiếu, đơn vị, currency, kỳ tài chính, kỳ lịch, dữ liệu cập nhật lại, quan sát trùng lặp và thay đổi định nghĩa qua thời gian.

Không tự giả định cách xử lý khi nguồn không cung cấp thông tin. Ghi `UNKNOWN` hoặc trạng thái tương đương.

## Phase 6.4 — Formula and Dependency Registry

Mục tiêu: giữ lại ngữ nghĩa và cấu trúc phụ thuộc của các mô hình Excel.

Với các công thức quan trọng, phải xác định:

- Vị trí công thức trong workbook.
- Biểu thức công thức gốc.
- Các đầu vào.
- Các tham chiếu cùng sheet và liên sheet.
- Các phụ thuộc ngoài workbook nếu có.
- Ý nghĩa tài chính.
- Đơn vị và quy tắc chuyển đổi.
- Điều kiện áp dụng.
- Cách xử lý giá trị thiếu hoặc lỗi.
- Kết quả tham chiếu trong workbook.
- Trạng thái kiểm chứng.
- Quan hệ với metric registry và calculation method.

Không chỉ lưu công thức Excel dưới dạng chuỗi rồi coi đó là mô hình đã được hiểu.

Không mặc định một công thức trong Excel có thể chuyển trực tiếp thành TypeScript hoặc Python mà không cần diễn giải.

Không loại bỏ các bước trung gian quan trọng.

Phải nhận diện các vấn đề như named ranges, hidden sheets, external links, dynamic formulas, circular references, lookup logic và các quy tắc được thực hiện ngầm qua cấu trúc workbook nếu chúng thực sự tồn tại.

Chỉ áp dụng những kiểm tra có liên quan đến workbook thực tế.

## Phase 6.5 — Calculation Verification

Mục tiêu: xác minh rằng cách diễn giải và triển khai lại công thức không làm thay đổi ý nghĩa tài chính.

Với từng mô hình được chọn để tái sử dụng:

1. Chọn bộ dữ liệu và đầu vào có thể truy xuất.
2. Xác định công thức và phiên bản tham chiếu.
3. Chạy lại phép tính độc lập.
4. Đối chiếu kết quả với Excel gốc.
5. Giải thích mọi sai lệch.
6. Xác định tolerance theo bản chất chỉ tiêu.
7. Kiểm tra đơn vị, làm tròn, giá trị thiếu và điều kiện biên.
8. Lưu bằng chứng.
9. Chỉ chuyển trạng thái khi đạt tiêu chí.

Không sử dụng một tolerance tùy tiện cho mọi chỉ tiêu.

Không sửa công thức chỉ để làm cho kết quả trùng với Excel.

Nếu workbook gốc có thể sai hoặc có sự khác biệt phương pháp, giữ cả kết quả tham chiếu lẫn kết quả tính lại, ghi nhận vấn đề và yêu cầu đánh giá.

Không tuyên bố đã xác minh tất cả công thức nếu chỉ kiểm tra một số mẫu.

Phải báo cáo rõ phạm vi bao phủ.

## Phase 6.6 — Data Access and Analytics Integration

Mục tiêu: định nghĩa cách các màn hình và dịch vụ phân tích sử dụng dữ liệu đã được chuẩn hóa.

Nghiên cứu các cơ chế hiện có trước khi quyết định triển khai:

- Data access layer.
- Repository hoặc query service.
- Metric lookup.
- Historical series retrieval.
- Calculation service.
- Data provenance.
- Versioning.
- Cache hoặc persistence nếu cần và có căn cứ.

Không tự phát minh API, database hoặc provider bên ngoài.

Nếu Step-6 hiện chỉ có thể tạo domain specification và prototype, hãy phân định rõ phần nào là specification, phần nào là implementation thật và phần nào chưa thể chạy.

Dữ liệu mock phải được đánh dấu rõ. Không trình bày mock như dữ liệu lịch sử thật.

Không giả định nguồn Damodaran cung cấp dữ liệu nắm giữ danh mục của từng người dùng hoặc lịch sử giao dịch cá nhân. Dữ liệu tham chiếu và dữ liệu danh mục người dùng phải có nguồn riêng.

## Phase 6.7 — Historical Data Explorer

Mục tiêu: tạo nền tảng cho các màn hình tra cứu và xem lịch sử.

Nghiên cứu SPEC, design system, navigation và domain hiện có trước khi xác định màn hình mới hoặc màn hình cần mở rộng.

Chức năng dự kiến cần xem xét:

- Duyệt nhóm dữ liệu và chỉ tiêu.
- Tìm kiếm metric.
- Xem định nghĩa và đơn vị.
- Lọc theo thời gian.
- Lọc theo quốc gia/ngành/phạm vi nếu nguồn hỗ trợ.
- Xem bảng dữ liệu lịch sử.
- Xem biểu đồ chuỗi thời gian.
- Xem nguồn và trạng thái xác minh.
- Truy ngược đến workbook, sheet, cell hoặc công thức.
- So sánh các chuỗi có ngữ nghĩa tương thích.
- Mở thông tin phương pháp tính.
- Điều hướng từ một quan sát sang phân tích có sử dụng quan sát đó.

Không tạo filter không có trường dữ liệu hỗ trợ.

Không so sánh hai chuỗi chỉ vì chúng có cùng đơn vị hoặc tên gần giống.

Không xây dựng một màn hình cho mỗi workbook nếu một màn hình khám phá dữ liệu dùng chung có thể đáp ứng tốt hơn.

Nếu giao diện nằm ngoài phạm vi được phép chỉnh sửa của dự án, tạo specification và ghi blocker thay vì tự ý sửa code ngoài phạm vi.

## Phase 6.8 — Analysis Integration

Mục tiêu: đưa dữ liệu đã xác minh vào các phép phân tích đầu tư phù hợp.

Với mỗi phép phân tích, phải xác định:

- Mục đích nghiệp vụ.
- Chỉ tiêu đầu vào.
- Nguồn và kỳ dữ liệu.
- Công thức.
- Các giả định.
- Điều kiện áp dụng.
- Đơn vị.
- Cách xử lý dữ liệu thiếu.
- Output.
- Các bước kiểm chứng.
- Quan hệ với màn hình phân tích.

Không kết nối mọi metric vào mọi mô hình.

Không tự tạo công thức tài chính dựa trên kiến thức tổng quát nếu workbook, domain hoặc nguồn phương pháp chưa xác nhận cách áp dụng cụ thể.

Nếu một mô hình chưa đủ bằng chứng, ghi `BLOCKED_SOURCE_GAP` hoặc trạng thái phù hợp.

# V. DATA PROVENANCE — PHẢI TRUY NGƯỢC ĐƯỢC NGUỒN

Mỗi dữ liệu hoặc kết quả quan trọng cần có khả năng truy ngược theo mức độ nguồn thực tế cho phép.

Mô hình truy vết mục tiêu:

`Analysis Result → Calculation Run → Calculation Method → Input Metrics → Historical Observations → Source Artifact → Workbook/Sheet/Cell`

Không bắt buộc mọi kết quả phải truy đến một cell nếu nó được tính từ một vùng hoặc dữ liệu nguồn khác. Phải lưu độ chi tiết phù hợp và ghi rõ giới hạn.

Step-6 phải định nghĩa:

- Cách nhận diện artifact nguồn.
- Cách nhận diện phiên bản.
- Cách xác định vị trí dữ liệu.
- Cách liên kết công thức với input.
- Cách lưu lại phương pháp tính.
- Cách lưu kết quả kiểm chứng.
- Cách xác định dữ liệu nào đã được sử dụng trong một lần chạy.
- Cách xử lý khi workbook được cập nhật.

Không ghi đè lịch sử nguồn mà không lưu dấu phiên bản.

Không tự gán ngày hiệu lực hoặc phiên bản khi không có bằng chứng.

Nếu thiếu nguồn hoặc đường truy vết, ghi rõ gap.

# VI. BẢO TOÀN TÍNH CHÍNH XÁC VÀ CHỐNG BỊA ĐẶT

Step-6 phải có quy tắc nghiêm ngặt:

1. Không suy diễn định nghĩa metric từ tên cell.
2. Không suy diễn đơn vị từ cách định dạng số.
3. Không nhầm phần trăm với số thập phân.
4. Không nhầm năm tài chính với năm lịch.
5. Không nhầm giá trị lịch sử với giả định dự phóng.
6. Không coi kết quả Excel là đúng tuyệt đối chỉ vì nó có trong workbook.
7. Không coi công thức đã trích xuất là công thức đã được xác minh.
8. Không thay thế nguồn gốc bằng báo cáo tóm tắt.
9. Không hợp nhất các metric có ý nghĩa khác nhau.
10. Không tạo API, provider, database hoặc dữ liệu đầu vào giả.
11. Không gắn nhãn `VERIFIED` khi thiếu bằng chứng.
12. Không bỏ qua các lỗi hoặc xung đột trong artifacts Step-1 đến Step-5.

Khi thông tin không đủ, sử dụng trạng thái phù hợp như:

- `UNKNOWN`
- `UNVERIFIED`
- `SOURCE_GAP`
- `SOURCE_CONFLICT`
- `DOMAIN_GAP`
- `BLOCKED_SOURCE_GAP`
- `BLOCKED_OUT_OF_SCOPE`

Có thể bổ sung trạng thái khác nếu cần, nhưng phải định nghĩa và sử dụng nhất quán.

# VII. THIẾT KẾ CHẤT LƯỢNG CỦA SKILL STEP-6

Skill mới phải có khả năng hướng dẫn agent thực hiện công việc thực tế, không chỉ mô tả ý tưởng.

Nghiên cứu convention của các skill hiện có rồi tạo cấu trúc tương thích.

Tối thiểu phải xem xét các thành phần sau; chỉ tạo những file cần thiết theo convention thật:

- File hướng dẫn chính của skill.
- Quy trình thực thi tuần tự.
- Quy tắc đọc và tái sử dụng artifacts Step-1 đến Step-5.
- Định nghĩa input/output.
- Metric registry và data provenance specification.
- Formula verification workflow.
- Domain modeling workflow.
- Quality gates.
- Checkpoint và trạng thái thực thi.
- Mẫu báo cáo kết quả.
- References hoặc templates dùng lại.
- Script hỗ trợ tự động hóa nếu cần và có căn cứ.

Không tạo hàng loạt file tài liệu dài nhưng trùng nội dung.

Không đặt toàn bộ hướng dẫn, mẫu dữ liệu và logic vào một file khổng lồ nếu convention của dự án cho phép tách tài liệu hợp lý.

Không tạo scripts chỉ để tạo cảm giác tự động hóa. Mỗi script phải có đầu vào, đầu ra, lỗi xử lý và cách xác minh.

Skill cần chỉ rõ:

- Khi nào phải đọc artifacts có sẵn.
- Khi nào được phép bỏ qua một bước đã hoàn tất.
- Khi nào cần tái xác minh.
- Khi nào phải dừng để ghi nhận gap.
- Khi nào được phép tiếp tục với dữ liệu chưa xác minh.
- Điều kiện chuyển phase.
- Điều kiện đánh dấu hoàn thành.
- Cách chạy lại mà không tạo file trùng lặp hoặc làm mất dữ liệu.

# VIII. CHECKPOINT, IDEMPOTENCY VÀ KHẢ NĂNG CHẠY LẠI

Step-6 phải có checkpoint giúp agent tiếp tục công việc mà không cần đọc lại toàn bộ repository trong mỗi lần chạy.

Checkpoint cần ghi nhận:

- Phiên bản skill.
- Phase hiện tại.
- Artifacts đã phát hiện.
- Artifacts đã đọc.
- Artifacts đã được xác minh.
- Các gap còn lại.
- Metric registry progress.
- Formula verification progress.
- Historical data coverage.
- Calculation models đã được kiểm tra.
- Các file đã tạo hoặc sửa.
- Các kiểm thử đã chạy.
- Kết quả thực tế.
- Blocker.
- Bước tiếp theo.

Phải có cơ chế tránh xử lý trùng lặp.

Nếu artifact nguồn không đổi và đã có bằng chứng xác minh còn hiệu lực, có thể tái sử dụng kết quả đó.

Nếu nguồn thay đổi, xác định những artifacts phụ thuộc bị ảnh hưởng và tái kiểm tra có mục tiêu.

Không chạy lại mọi thứ chỉ vì một workbook thay đổi.

Không dùng timestamp đơn lẻ làm bằng chứng chắc chắn về nội dung. Nếu môi trường hỗ trợ, xem xét hash hoặc cơ chế versioning tương đương.

Không xóa checkpoint hoặc lịch sử xác minh khi chạy lại.

# IX. TESTING VÀ QUALITY GATES

Trước khi tạo skill, phải xác định các tiêu chí kiểm thử phù hợp với convention hiện có.

Sau khi tạo, thực hiện những kiểm tra khả thi:

## 9.1. Skill structure

- Skill nằm đúng vị trí.
- Metadata và tên tuân thủ convention.
- Các đường dẫn tham chiếu hợp lệ.
- Các file hướng dẫn không trùng hoặc mâu thuẫn.
- Hệ thống hiện tại có thể phát hiện skill nếu có cơ chế kiểm tra phù hợp.

## 9.2. Artifact reuse

- Step-6 có thể tìm ra artifacts Step-1 đến Step-5.
- Có thể xác định nguồn gốc từng artifact.
- Không phụ thuộc vào một đường dẫn suy đoán.
- Không yêu cầu chạy lại toàn bộ các bước trước khi chưa có lý do.

## 9.3. Domain and metric quality

- Metric có định nghĩa và ngữ cảnh.
- Có phân biệt lịch sử, giả định và kết quả tính toán.
- Các metric trùng hoặc xung đột được phát hiện.
- Các gap không bị che giấu.

## 9.4. Formula verification

- Công thức có thể truy về nguồn.
- Input và dependency được nhận diện ở mức phù hợp.
- Có kết quả đối chiếu cho các mô hình được chọn.
- Phạm vi kiểm chứng được báo cáo rõ.

## 9.5. Historical data

- Có khả năng tra cứu chuỗi lịch sử từ metric registry.
- Có kỳ dữ liệu và đơn vị.
- Có thông tin nguồn.
- Có trạng thái kiểm chứng.
- Không sử dụng dữ liệu mock như dữ liệu thật.

## 9.6. Rerun safety

- Chạy lại không tạo bản sao vô ích.
- Không ghi đè nguồn gốc.
- Có checkpoint.
- Có thể tiếp tục từ phase bị gián đoạn.
- Khi nguồn thay đổi, có thể xác định phần cần kiểm tra lại.

Không tuyên bố kiểm thử thành công nếu chưa thực hiện.

Nếu không thể kiểm tra do thiếu runtime, dependency hoặc quyền truy cập, ghi rõ blocker.

# X. QUẢN LÝ PHẠM VI VÀ TÁC ĐỘNG

Trước khi sửa file, xác minh phạm vi được phép chỉnh sửa theo quy tắc dự án và yêu cầu hiện tại.

Được phép đọc các skill và artifacts Step-1 đến Step-5 để nghiên cứu và kế thừa.

Không sửa trực tiếp Step-1 đến Step-5 chỉ để làm cho Step-6 dễ triển khai hơn.

Không xóa, đổi tên hoặc di chuyển artifacts cũ.

Không sửa các nguồn domain có thẩm quyền nếu chưa được cho phép.

Nếu Step-6 cần một thay đổi ở skill trước, ghi rõ:

- File cần thay đổi.
- Lý do.
- Tác động.
- Phương án tương thích ngược.
- Vì sao Step-6 không thể tự giải quyết trong phạm vi của nó.

Chỉ sửa những gì được phép. Không âm thầm mở rộng phạm vi.

Nếu cần xác định vị trí tạo skill nhưng quy tắc phạm vi chưa rõ, hãy nghiên cứu convention và quyền hạn hiện có, sau đó chọn vị trí hợp lệ; nếu vẫn không xác định được, ghi blocker thay vì tạo ở vị trí tùy tiện.

# XI. PHƯƠNG THỨC THỰC THI

Thực hiện tuần tự theo các phase sau:

1. **Discovery:** xác minh skill Step-1 đến Step-5 và cơ chế skill hiện tại.
2. **Artifact Mapping:** lập bản đồ đầu vào, đầu ra, nguồn và phụ thuộc.
3. **Gap Analysis:** xác định các vấn đề cần Step-6 giải quyết.
4. **Architecture Design:** thiết kế domain, registry, provenance và pipeline.
5. **Skill Design:** xác định cấu trúc skill, input/output, quy trình và quality gates.
6. **Implementation:** tạo skill Step-6 và các tài liệu/script cần thiết.
7. **Validation:** kiểm tra cấu trúc, tham chiếu, tính tương thích và khả năng thực thi.
8. **Pilot Run:** nếu đủ nguồn, thực hiện thử trên một tập dữ liệu hoặc một mô hình đại diện có tính kiểm chứng.
9. **Checkpoint:** lưu tiến độ và bằng chứng.
10. **Final Report:** báo cáo kết quả thực tế và các giới hạn còn lại.

Không chạy nhiều agent song song. Một luồng thực thi duy nhất để tránh đọc trùng, xung đột chỉnh sửa và tiêu hao token.

Không dừng sau khi viết kế hoạch. Sau khi nghiên cứu đủ nguồn, phải tạo skill mới và kiểm chứng nó trong phạm vi cho phép.

# XII. BÁO CÁO CUỐI CÙNG

Báo cáo bằng tiếng Việt, ngắn gọn nhưng có bằng chứng, gồm:

1. Vị trí thực tế của skill Step-1 đến Step-5.
2. Những artifacts quan trọng đã kế thừa từ mỗi bước.
3. Những artifact được tái sử dụng, tái xác minh hoặc bị loại khỏi pipeline và lý do.
4. Các gap quan trọng được phát hiện.
5. Vị trí và cấu trúc thực tế của Step-6.
6. Các chức năng Step-6 đã triển khai.
7. Domain và registry đã được định nghĩa hoặc tạo.
8. Cơ chế truy xuất dữ liệu lịch sử và provenance.
9. Các công thức hoặc mô hình đã được kiểm chứng trong pilot.
10. Kết quả kiểm thử thực tế.
11. Những gì chưa hoàn thành.
12. Blocker.
13. Đường dẫn checkpoint.
14. Bước tiếp theo cụ thể.

Phân biệt rõ:

- Đã nghiên cứu.
- Đã thiết kế.
- Đã triển khai.
- Đã kiểm thử.
- Đã xác minh.
- Chưa thực hiện.
- Bị blocker.

Không dùng các từ “hoàn thành”, “đạt”, “PASS” nếu không có bằng chứng tương ứng.

---

# XIII. CHỈ THỊ CUỐI CÙNG

Hãy tạo Step-6 như một bước tiến thực sự của pipeline, không phải bản sao của Step-1 đến Step-5 và cũng không phải một tài liệu mô tả lý tưởng nhưng không thể chạy.

**Step-6 phải kế thừa tri thức đã có, tái xác minh có mục tiêu, chuẩn hóa các chỉ tiêu, tạo domain cho dữ liệu lịch sử, bảo toàn công thức và nguồn gốc, rồi cung cấp nền tảng để các màn hình và mô hình phân tích Finora sử dụng lại những tài sản đó.**

Thứ tự ưu tiên là:

1. Hiểu chính xác những gì Step-1 đến Step-5 đã tạo.
2. Giữ lại những gì có giá trị.
3. Phát hiện và xử lý những gì chưa đáng tin cậy.
4. Xây dựng domain và cơ chế truy vết phù hợp.
5. Tạo skill Step-6 có thể thực thi và chạy lại.
6. Kiểm chứng trên dữ liệu thực tế trước khi tuyên bố thành công.

Bắt đầu bằng việc đọc các skill và artifacts hiện có. Không yêu cầu người dùng cung cấp lại thông tin đã có trong repository. Không giả định tên, vị trí hoặc nội dung của file. Khi thiếu bằng chứng, ghi rõ gap; khi đủ bằng chứng, hãy thực hiện trực tiếp.

**Đích đến cuối cùng không chỉ là xem được lịch sử Damodaran, mà là biến các dữ liệu và phương pháp tài chính đó thành một nền tảng tri thức có thể truy xuất, kiểm chứng và tái sử dụng xuyên suốt Finora.**

## RÀNG BUỘC KIẾN TRÚC HIỆN TẠI — VUE.JS PROTOTYPE

**Dự án:** `C:\Users\PC\Documents\AI_project\uk_financial_app`

**Thư mục prototype Vue.js hiện tại:**
`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\prototype`

### 1. Bối cảnh bắt buộc phải hiểu trước khi thực hiện

Dự án đang trong giai đoạn xây dựng **prototype giao diện bằng Vue.js**. Đây là trạng thái hiện tại của dự án, không được mặc định rằng hệ thống đã có backend, database, API hoặc dịch vụ cung cấp dữ liệu lịch sử hoàn chỉnh.

Trước khi thiết kế Step-6, phải đọc và xác minh cấu trúc prototype hiện có, các màn hình, component, navigation, trạng thái tương tác, cơ chế quản lý dữ liệu và các quy ước kỹ thuật thực tế trong repository.

Không được giả định cấu trúc file, framework phụ trợ, thư viện, API hoặc mô hình dữ liệu nếu chưa tìm thấy bằng chứng trong dự án.

### 2. Mục tiêu của Step-6 trong giai đoạn prototype

Step-6 phải khai thác lại những gì đã được tạo trong Step-1 đến Step-5 để xây dựng một nền tảng tri thức tài chính có khả năng phục vụ prototype Vue.js hiện tại và hỗ trợ việc phát triển ứng dụng thật trong tương lai.

Step-6 phải phân biệt rõ ba lớp:

1. **Financial Knowledge & Domain:** định nghĩa chỉ tiêu tài chính, công thức, đơn vị, quy ước, chuỗi dữ liệu lịch sử, quan hệ phụ thuộc và nguồn gốc dữ liệu.
2. **Data & Calculation Prototype:** cách tổ chức dữ liệu mẫu, dữ liệu lịch sử đã trích xuất, kết quả tính toán và trạng thái kiểm chứng để prototype có thể sử dụng minh bạch.
3. **Vue.js Prototype Integration:** cách các màn hình hiện tại đọc, hiển thị, lọc, chọn và phân tích dữ liệu theo cấu trúc thực tế của dự án.

Không được gộp dữ liệu mẫu, dữ liệu lịch sử có nguồn, giả định của người dùng và kết quả tính toán vào cùng một loại dữ liệu mà không phân biệt nguồn gốc.

### 3. Quy tắc tích hợp vào Vue.js prototype

- Kiểm tra các màn hình hiện có trong `.claude\screens\prototype` và xác định màn hình nào thực sự liên quan đến dữ liệu lịch sử, chỉ tiêu tài chính, mô hình định giá và phân tích đầu tư.
- Ưu tiên tái sử dụng component, navigation, quy ước đặt tên, i18n, kiểu dữ liệu và cơ chế tương tác hiện có; chỉ đề xuất thay đổi khi có bằng chứng cho thấy cấu trúc hiện tại không đáp ứng yêu cầu.
- Không tự ý viết lại toàn bộ prototype, tạo một ứng dụng Vue.js song song hoặc thay đổi navigation hiện tại.
- Không tạo API giả rồi mô tả chúng như API thật; không mô tả dữ liệu mock là dữ liệu thị trường thực.
- Nếu prototype chưa có backend hoặc data provider phù hợp, sử dụng cơ chế dữ liệu mẫu hoặc fixture phù hợp với kiến trúc hiện tại và đánh dấu rõ `MOCK`, `UNVERIFIED` hoặc trạng thái tương ứng đã được dự án quy định.
- Nếu cần thêm kiểu dữ liệu, registry, fixture hoặc adapter, trước tiên phải kiểm tra các quy ước và cấu trúc hiện hữu, sau đó mới xác định vị trí triển khai.
- Không tự ý thay đổi các màn hình ngoài phạm vi Step-6. Nếu cần tích hợp vào màn hình hiện hữu, hãy xác định rõ file, lý do, thay đổi tối thiểu và cách kiểm chứng trước khi sửa.
- Tuân thủ quy ước TypeScript thực tế của dự án. Nếu sử dụng TypeScript, khai báo kiểu rõ ràng cho dữ liệu, tham số, giá trị trả về, props, state, event và dữ liệu mock theo quy ước đã thống nhất của dự án.
- Bảo đảm giao diện không trình bày số liệu chưa được xác minh như kết quả tài chính đáng tin cậy. Các trường hợp thiếu dữ liệu, dữ liệu lỗi, chưa kiểm chứng và chưa hỗ trợ phải được thể hiện phù hợp.

### 4. Kết quả cần chứng minh

Step-6 không được coi là hoàn thành chỉ vì đã tạo tài liệu hoặc skill mới. Phải chứng minh bằng một pilot phù hợp rằng:

1. Có thể truy xuất lại tài liệu và artifact thực tế từ Step-1 đến Step-5.
2. Có thể trích xuất hoặc tái sử dụng một tập dữ liệu tài chính lịch sử đại diện với nguồn gốc rõ ràng.
3. Có thể ánh xạ dữ liệu đó vào registry chỉ tiêu, công thức hoặc mô hình tài chính phù hợp với domain đầu tư của Finora.
4. Có thể xác minh một phép tính đại diện bằng dữ liệu đầu vào và công thức có bằng chứng.
5. Xác định được cách prototype Vue.js hiện tại có thể tiêu thụ dữ liệu đó mà không giả định backend hoặc API chưa tồn tại.
6. Nếu thực hiện thay đổi trong prototype, phải kiểm tra thay đổi thực tế, khả năng tương tác liên quan và lỗi phát sinh; không chỉ kiểm tra rằng file đã được tạo.
7. Nếu chưa đủ điều kiện thực hiện một bước, ghi rõ bằng chứng còn thiếu và trạng thái chưa hoàn thành, không tự đánh dấu `PASS` hoặc `VERIFIED`.

### 5. Giới hạn phạm vi

Trước khi chỉnh sửa, xác minh quy định phạm vi chỉnh sửa của repository và các chỉ dẫn hiện hành. Việc nghiên cứu prototype không đồng nghĩa với quyền sửa tất cả màn hình.

Ưu tiên xây dựng Step-6 thành một skill có thể tái sử dụng và chạy lại an toàn. Chỉ thay đổi prototype khi cần thiết để chứng minh khả năng tích hợp hoặc khi phạm vi đã cho phép rõ ràng.

**Nguyên tắc cuối cùng:** Step-6 phải làm cho dữ liệu và tri thức tài chính có thể được tái sử dụng trong prototype Vue.js hiện có, đồng thời giữ đường chuyển tiếp rõ ràng sang ứng dụng hoàn chỉnh sau này. Không xây dựng một hệ thống độc lập xa rời kiến trúc hiện tại.

# XIV. RÀNG BUỘC NGHIỆP VỤ CỐT LÕI — HAI HỆ THỐNG FINORA

## 14.1. Bối cảnh kiến trúc

Finora đang phát triển hai hệ thống nghiệp vụ riêng biệt:

1. **Investment Portfolio Management — Quản lý danh mục đầu tư.**
2. **Corporate Financial Management — Quản lý tài chính doanh nghiệp.**

Đây là hai hệ thống có mục đích nghiệp vụ, đối tượng quản lý, quy trình và yêu cầu phân tích khác nhau. Step-6 phải hỗ trợ cả hai nhưng không được mặc định rằng chúng thuộc cùng một domain nghiệp vụ hoặc có thể dùng chung toàn bộ mô hình dữ liệu.

Trước khi thiết kế, phải nghiên cứu domain artifacts, màn hình, SPEC, DTO, ALGO và các tài liệu kiến trúc thực tế để xác định ranh giới hiện có. Không suy diễn ranh giới domain chỉ từ tên màn hình hoặc tên workbook.

## 14.2. Domain A — Investment Portfolio Management

Nghiên cứu các nghiệp vụ thực tế liên quan đến quản lý và phân tích đầu tư, có thể bao gồm:

- Chứng khoán, tài sản đầu tư và dữ liệu thị trường.
- Danh mục đầu tư, vị thế nắm giữ và giao dịch.
- Giá mua, giá thị trường và giá trị danh mục.
- Lợi suất, hiệu quả đầu tư và benchmark.
- Rủi ro, biến động, tương quan và phân bổ tài sản.
- CAPM, beta và các mô hình phân tích lợi suất.
- Các phương pháp định giá và tham số tham chiếu phục vụ quyết định đầu tư.

Đây là phạm vi khảo sát, không phải danh sách domain bắt buộc. Chỉ triển khai các capability có căn cứ trong kiến trúc và mục tiêu sản phẩm.

Phải phân biệt dữ liệu thị trường, dữ liệu tham chiếu Damodaran, dữ liệu giao dịch của người dùng, vị thế danh mục và kết quả phân tích được tính toán.

Không được coi workbook Damodaran là nguồn dữ liệu về danh mục hoặc giao dịch cá nhân.

## 14.3. Domain B — Corporate Financial Management

Nghiên cứu các nghiệp vụ thực tế liên quan đến quản lý và phân tích tài chính doanh nghiệp, có thể bao gồm:

- Báo cáo tài chính và các chỉ tiêu kế toán.
- Doanh thu, chi phí, lợi nhuận và dòng tiền.
- Tài sản, nợ phải trả và vốn chủ sở hữu.
- Khả năng thanh toán, hiệu quả hoạt động và cấu trúc vốn.
- Vốn lưu động và các chỉ tiêu liên quan.
- Chi phí vốn, WACC và các tham số định giá.
- FCFF, FCFE, NOPAT, EVA và các phương pháp định giá phù hợp.
- Phân tích lịch sử, so sánh theo kỳ và dự báo khi có đủ cơ sở.

Phải xác minh các phương pháp, quy ước kế toán, đơn vị, kỳ báo cáo và nguồn dữ liệu trước khi đưa vào domain.

Không mặc định dữ liệu tài chính doanh nghiệp trong workbook Damodaran là báo cáo tài chính chi tiết của một doanh nghiệp cụ thể. Phải xác định dữ liệu đó là số liệu tổng hợp, số liệu ngành, tham số tham chiếu, dữ liệu doanh nghiệp hay một loại dữ liệu khác dựa trên bằng chứng nguồn.

## 14.4. Shared Financial Knowledge — Lớp tri thức tài chính dùng chung

Step-6 cần xác định những thành phần có thể tái sử dụng giữa hai hệ thống, chẳng hạn:

- Định nghĩa metric và quy tắc quản lý phiên bản.
- Đơn vị, currency, quy ước kỳ dữ liệu và metadata.
- Nguồn dữ liệu và data provenance.
- Phương pháp tính và bằng chứng kiểm chứng.
- Tham số tham chiếu thị trường, quốc gia hoặc ngành.
- Các phương pháp định giá và mô hình tài chính có thể áp dụng cho nhiều mục đích.
- Cơ chế truy xuất chuỗi lịch sử và kiểm tra chất lượng dữ liệu.

Chỉ chia sẻ những thành phần có cùng ngữ nghĩa và hợp đồng dữ liệu. Không hợp nhất hai khái niệm chỉ vì chúng có cùng tên, đơn vị hoặc công thức hình thức.

Mỗi metric hoặc calculation method dùng chung phải ghi nhận phạm vi áp dụng, điều kiện sử dụng và các khác biệt ngữ nghĩa có liên quan.

## 14.5. Quy tắc phân định domain và tái sử dụng

Với mỗi metric, historical series, formula hoặc calculation method được đưa vào Step-6, phải xác định:

- Domain sở hữu chính.
- Domain nào được phép sử dụng.
- Nó là khái niệm dùng chung hay khái niệm đặc thù.
- Nguồn và phương pháp xác định ngữ nghĩa.
- Các điều kiện và giới hạn áp dụng.
- Các quan hệ phụ thuộc giữa hai hệ thống.
- Trạng thái xác minh và các gap còn tồn tại.

Có thể sử dụng phân loại `INVESTMENT_PORTFOLIO`, `CORPORATE_FINANCE`, `SHARED_FINANCIAL_KNOWLEDGE` và `UNASSIGNED` làm nhãn nghiên cứu ban đầu nếu không xung đột với convention hiện có. Đây không phải yêu cầu tạo thêm bounded context hoặc thay đổi kiến trúc chỉ để phù hợp với tên nhãn.

Nếu chưa đủ bằng chứng xác định domain sở hữu, giữ trạng thái chưa phân định thay vì tự chọn một domain.

### Ví dụ về yêu cầu phân biệt ngữ nghĩa

WACC có thể được dùng trong mô hình định giá doanh nghiệp và các phân tích đầu tư. Tuy nhiên, việc tái sử dụng phải xét đến doanh nghiệp được định giá, cấu trúc vốn, thời điểm, currency, cơ sở thuế, cách xác định chi phí vốn và các giả định liên quan.

Tương tự, beta có thể là beta cổ phiếu, beta ngành đã unlever/relever hoặc tham số đầu vào của một mô hình cụ thể. Không hợp nhất chúng thành một metric chỉ vì đều mang tên beta.

Lợi nhuận doanh nghiệp, lợi suất chứng khoán và lợi suất danh mục cũng phải được phân biệt theo định nghĩa, đối tượng đo lường và phương pháp tính.

## 14.6. Yêu cầu tích hợp với Vue.js prototype

Trước khi tích hợp, phải kiểm kê các màn hình hiện có và ánh xạ chúng vào một trong hai hệ thống hoặc lớp tri thức dùng chung dựa trên bằng chứng thực tế.

Đối với từng màn hình có liên quan, xác định:

- Domain nghiệp vụ sở hữu.
- Các metric và chuỗi lịch sử cần sử dụng.
- Nguồn dữ liệu và trạng thái kiểm chứng.
- Calculation method liên quan.
- Các component, kiểu dữ liệu và cơ chế tương tác hiện có có thể tái sử dụng.
- Các thay đổi tối thiểu cần thiết để tích hợp.

Không tạo một màn hình lịch sử riêng cho mỗi workbook nếu một trải nghiệm khám phá dữ liệu dùng chung có thể phục vụ cả hai hệ thống mà vẫn giữ được ngữ nghĩa và quyền truy cập dữ liệu phù hợp.

Ngược lại, không ép hai hệ thống sử dụng cùng một màn hình hoặc cùng một mô hình tương tác nếu mục đích nghiệp vụ khác nhau.

Không tự ý viết lại navigation, thay đổi toàn bộ prototype hoặc tạo ứng dụng Vue.js thứ hai.

## 14.7. Quality gate bổ sung

Step-6 chỉ được đánh dấu đạt quality gate về phân định domain khi có bằng chứng cho thấy:

1. Hai hệ thống đã được nhận diện từ artifacts và kiến trúc thực tế.
2. Các metric và calculation method trong pilot có domain sở hữu hoặc trạng thái chưa phân định rõ ràng.
3. Các thành phần dùng chung được xác định theo ngữ nghĩa, không chỉ theo tên.
4. Dữ liệu tham chiếu Damodaran được phân biệt với dữ liệu danh mục và dữ liệu tài chính doanh nghiệp cụ thể.
5. Có ít nhất một luồng sử dụng dữ liệu đại diện được phân tích cho mỗi hệ thống, nếu nguồn hiện có đủ điều kiện.
6. Những gì chưa đủ bằng chứng được ghi nhận thành gap hoặc blocker.

Nếu chỉ có thể xác minh một hệ thống trong pilot, báo cáo rõ phạm vi đã xác minh và phạm vi chưa thực hiện. Không tuyên bố Step-6 đã chứng minh khả năng tích hợp cho cả hai hệ thống khi mới kiểm tra một hệ thống.

**Nguyên tắc kiến trúc:** Một nền tảng tri thức tài chính có thể dùng chung; hai hệ thống nghiệp vụ vẫn phải giữ ranh giới và ngữ nghĩa riêng. Step-6 có nhiệm vụ kết nối chúng bằng dữ liệu, metric và phương pháp đã được kiểm chứng, không làm mất đi sự phân biệt đó.
