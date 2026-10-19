# FINORA MASTER MANDATE
# DOMAIN-DRIVEN FINANCIAL LAYOUT ARCHITECTURE
## Deep Financial Pattern Research → SPEC Redesign → Prototype Implementation → Evidence-Based Verification

---

# PHẦN I — MỆNH LỆNH TỔNG THỂ

## 1. Mục tiêu

Thực hiện tái cấu trúc toàn diện kiến trúc layout, bố cục nghiệp vụ và quy tắc trình bày màn hình trong phạm vi:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens`

Đây không phải nhiệm vụ làm đẹp giao diện, đổi màu sắc, chỉnh khoảng cách CSS hoặc áp dụng một template chung lên toàn bộ màn hình.

Đây là nhiệm vụ thiết kế lại kiến trúc trình bày của một hệ thống tài chính, dựa trên:

1. Domain-driven design.
2. Financial business use cases.
3. Financial UI patterns.
4. Design system và Screen Design Language hiện có.
5. Screen SPEC và quan hệ cha–con.
6. Entity, data, calculation và analytics dependencies.
7. Contextual navigation và interaction contracts.
8. Internationalization.
9. Khả năng kiểm chứng bằng prototype và test.

Mục tiêu cuối cùng là khiến toàn bộ hệ thống có **ngôn ngữ giao diện nhất quán nhưng bố cục được chuyên biệt hóa theo domain và financial pattern**.

Một màn hình quản lý giao dịch và một màn hình phân tích rủi ro có thể sử dụng chung typography, spacing, toolbar conventions, filter primitives, modal shell và data-table foundation. Tuy nhiên, hai màn hình không được buộc phải có cùng cấu trúc nội dung, cùng cách trình bày số liệu, cùng hệ thống điều khiển hoặc cùng kiểu biểu đồ nếu nghiệp vụ của chúng khác nhau.

### Nguyên tắc bắt buộc

- Thống nhất hệ thống, không đồng nhất mọi màn hình.
- Tái sử dụng pattern, không ép mọi nghiệp vụ vào một template.
- Thiết kế theo domain và use case, không thiết kế theo tên component.
- Nghiên cứu trước khi sửa SPEC.
- Sửa SPEC trước khi sửa prototype.
- Khi SPEC sai hoặc thiếu, được phép sửa SPEC và bổ sung màn hình.
- Khi prototype sai so với SPEC đúng, phải sửa prototype.
- Khi cả SPEC và prototype đều không đáp ứng nghiệp vụ, phải sửa cả hai.
- Không được đánh dấu PASS chỉ vì build thành công hoặc validator không báo lỗi.
- Không được kết thúc ở bước kiểm kê, đề xuất hoặc lập kế hoạch.

Agent phải thực thi trực tiếp, kiểm chứng và báo cáo bằng chứng.

---

# PHẦN II — PHẠM VI, NGUỒN CÓ THẨM QUYỀN VÀ BẢO TOÀN TÀI SẢN

## 2. Phạm vi sửa đổi

Phạm vi được giao:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens`

Agent phải xác định chính xác các nguồn layout, SPEC, prototype, registry và tài liệu liên quan đang tồn tại trong phạm vi này trước khi thay đổi.

Không được tự ý sửa file ngoài phạm vi trên.

Nếu một component, runtime, design token, registry hoặc nguồn kiến trúc bên ngoài phạm vi đang ngăn cản việc triển khai đúng, phải:
1. Xác định chính xác file hoặc dependency cần thay đổi.
2. Giải thích nguyên nhân kỹ thuật và tác động.
3. Nêu thay đổi tối thiểu cần thiết.
4. Ghi rõ trạng thái BLOCKED_EXTERNAL_SCOPE.
5. Xin quyền trước khi sửa.

Không được vì giới hạn phạm vi mà bỏ qua lỗi có thể giải quyết bên trong `.claude\screens`.

## 3. Thứ tự ưu tiên nguồn có thẩm quyền

Trước khi sửa layout, phải đọc và tuân thủ các nguồn hiện có theo thứ tự phù hợp:

1. Domain và architecture authority: định nghĩa nghiệp vụ, bounded context, entity, use case và ranh giới trách nhiệm.
2. Screen Design Language và design authority: quy tắc trình bày, token, component convention và accessibility.
3. Financial reference: các nguyên tắc tài chính, cách trình bày và diễn giải chỉ số.
4. Screen SPEC: hợp đồng thiết kế và hành vi của từng màn hình, sau khi được kiểm chứng với các nguồn trên.
5. Prototype: hiện trạng implementation cần được đánh giá, không phải nguồn chân lý tuyệt đối.

Tên thư mục hoặc thứ tự trên không cho phép tự tạo nguồn có thẩm quyền chưa tồn tại. Trước tiên phải tìm nguồn thực tế trong repo.

Nếu nguồn có mâu thuẫn, ghi rõ:
- Mâu thuẫn giữa những nguồn nào.
- Quy tắc nào đang bị vi phạm.
- Nguồn nào có thẩm quyền giải quyết.
- Cần cập nhật tài liệu nào để tránh mâu thuẫn tái diễn.

Không sửa tài liệu nghiên cứu domain chỉ để làm cho một layout hiện tại có vẻ hợp lý.

## 4. Bảo vệ tài sản đã hoàn thành nhưng không đóng băng thiết kế sai

Phải bảo toàn domain research, entity research và các tài liệu có giá trị hiện có.

Tuy nhiên, bảo toàn không đồng nghĩa với việc giữ nguyên mọi SPEC bất kể chất lượng.

Nếu SPEC có bằng chứng nghiệp vụ nhưng layout yếu, phải giữ nguyên ý nghĩa nghiệp vụ và thiết kế lại bố cục.

Nếu SPEC thiếu use case hoặc sử dụng sai financial pattern, phải sửa SPEC theo bằng chứng.

Nếu cần thêm SPEC, screen variant, màn con hoặc màn cháu để đáp ứng nghiệp vụ, được phép bổ sung trong phạm vi đã giao.

Không xóa hoặc viết lại hàng loạt chỉ để chuẩn hóa hình thức. Mọi thay đổi quan trọng phải có lý do và bằng chứng.

---

# PHẦN III — NGHIÊN CỨU TOÀN BỘ KIẾN TRÚC LAYOUT HIỆN CÓ

## 5. Kiểm kê thực tế

Trước khi chỉnh sửa, kiểm kê các tài sản hiện có:

- Screen SPEC.
- Prototype Vue.
- Screen Design Language.
- Design tokens và shared UI conventions.
- Financial layout patterns nếu đã có.
- Screen registry và parent-child relationships.
- Modal, drawer, dialog, tab và nested-tab contracts.
- Data table, filter bar, query toolbar, pagination và bulk-action patterns.
- Chart, KPI, metric cards và analytical visualization patterns.
- Form, validation, calculation workflow và approval patterns.
- i18n contracts.
- Các test và validator liên quan.

Đối chiếu danh sách SPEC với prototype và registry. Không giả định số lượng từ báo cáo cũ là chính xác.

Phải phân biệt:
- SPEC tồn tại nhưng nội dung chưa đầy đủ.
- SPEC đầy đủ nhưng pattern chưa phù hợp.
- Prototype còn stub hoặc placeholder.
- Prototype không tuân thủ SPEC.
- Màn hình thiếu SPEC.
- Màn hình hoặc chức năng cần bổ sung.
- Các pattern đang bị trùng lặp hoặc mâu thuẫn.

Kiểm kê chỉ là bước đầu, không phải kết quả hoàn thành.

## 6. Phân loại theo domain, không phân loại chỉ theo prefix màn hình

Xây dựng bản đồ thể hiện mối quan hệ giữa:

`Business System → Domain → Capability → Entity/Use Case → Financial Pattern → Screen → Child Screens`

Sử dụng domain thực tế đã được xác lập trong dự án.

Đặc biệt, phải giữ riêng các hệ thống nghiệp vụ:
- Investment Portfolio Management.
- Corporate Financial Management.
- Shared Platform.

Không mặc định các màn hình dùng chung primitive thì thuộc cùng domain. Không mặc định các màn hình có cùng prefix thì phải có cùng layout.

Một capability có thể được nhiều domain sử dụng, nhưng mỗi màn hình phải trình bày đúng ngữ cảnh của domain gọi nó.

Ví dụ:
- Một calculation engine có thể được chia sẻ.
- Một form primitive có thể được chia sẻ.
- Một data table foundation có thể được chia sẻ.
- Nhưng quy trình giao dịch đầu tư, phân tích định giá doanh nghiệp và cấu hình hệ thống không tự động dùng chung business layout chỉ vì chúng cùng sử dụng bảng hoặc biểu mẫu.

Đầu ra của bước này phải giúp xác định được mỗi màn hình thuộc domain nào, giải quyết use case nào và cần pattern nào.

---

# PHẦN IV — NGHIÊN CỨU FINANCIAL UI PATTERNS CHUYÊN SÂU

## 7. Bắt buộc nghiên cứu pattern cho từng SPEC

Không được chỉ chọn một pattern từ tên màn hình hoặc từ layout hiện tại.

Với MỖI SPEC, phải thực hiện một quy trình nghiên cứu riêng:

1. Đọc toàn bộ SPEC và các section mô tả nghiệp vụ.
2. Xác định primary user task.
3. Xác định domain, entity, dữ liệu đầu vào và kết quả đầu ra.
4. Xác định các quyết định mà người dùng cần đưa ra.
5. Xác định mức độ phức tạp của dữ liệu và các mối quan hệ.
6. Xác định các hành động chính và trạng thái nghiệp vụ.
7. Nghiên cứu financial pattern phù hợp.
8. So sánh với các màn hình khác có cùng use case hoặc pattern.
9. Xác định layout hiện tại có vấn đề gì.
10. Đề xuất layout mới và giải thích lý do.
11. Cập nhật SPEC.
12. Triển khai prototype theo SPEC đã cập nhật.
13. Kiểm chứng implementation.

Không được ghi chung “dùng Financial Dashboard Pattern” cho nhiều màn hình mà không chứng minh sự phù hợp của pattern với từng use case.

Không được coi các màn hình tài chính là những CRUD screen thông thường chỉ vì chúng có bảng và form.

## 8. Financial pattern catalog

Trước tiên, kiểm tra pattern catalog hiện có. Giữ lại và cải thiện pattern tốt. Không tạo một catalog mới trùng lặp nếu đã có nguồn tương đương.

Nếu catalog chưa đủ, xây dựng hoặc mở rộng theo các nhóm dưới đây. Đây là danh sách hướng nghiên cứu, không phải danh sách áp dụng máy móc.

### 8.1. Portfolio Overview / Portfolio Dashboard

Nghiên cứu các màn hình tổng quan danh mục đầu tư.

Các vấn đề cần giải quyết:
- Tổng giá trị danh mục.
- Giá vốn.
- Lãi/lỗ đã thực hiện và chưa thực hiện.
- Tỷ suất sinh lời và benchmark nếu domain hỗ trợ.
- Phân bổ tài sản.
- Mức độ tập trung và các chỉ báo rủi ro.
- Khoảng thời gian phân tích.
- Khả năng drill-down đến vị thế, giao dịch hoặc phân tích liên quan.

Phải xác định:
- KPI nào cần nổi bật.
- KPI nào cần so sánh với kỳ trước.
- Biểu đồ nào hỗ trợ quyết định.
- Dữ liệu nào phải đặt trong bảng.
- Mức độ ưu tiên giữa tổng quan, cảnh báo và dữ liệu chi tiết.
- Khi nào cần mở màn hình con.

Không được biến dashboard thành tập hợp card trang trí không hỗ trợ quyết định nghiệp vụ.

### 8.2. Portfolio Master–Detail

Dùng để nghiên cứu các trường hợp danh sách danh mục kết hợp thông tin chi tiết.

Xem xét:
- Bảng danh mục.
- Search, filter và sort.
- Lựa chọn bản ghi.
- Tóm tắt bản ghi.
- Các action theo từng dòng.
- Chi tiết mở bằng modal, drawer hoặc page.
- Context được truyền sang màn hình con.
- Khả năng quay lại danh sách mà không mất trạng thái.

Phải giải thích vì sao chọn modal, drawer, inline master-detail hay page riêng.

Không được chuyển tất cả master-detail thành một loại presentation mode chỉ để đồng nhất.

### 8.3. Trading / Transaction Entry

Nghiên cứu màn hình nhập, sửa và quản lý giao dịch tài chính.

Phải xem xét:
- Instrument hoặc tài sản.
- Ngày giao dịch, ngày thanh toán nếu phù hợp.
- Số lượng, giá, phí và các thành phần tiền.
- Currency và precision.
- Tài khoản hoặc danh mục liên quan.
- Quy tắc validation.
- Tác động đến cash balance, position hoặc ledger nếu thuộc nghiệp vụ.
- Preview kết quả trước khi xác nhận.
- Save, cancel, validation error và trạng thái thành công.
- Các trường phụ thuộc lẫn nhau.

Không được thiết kế form theo thứ tự field ngẫu nhiên.

Các trường phải được nhóm theo logic nghiệp vụ và thứ tự thao tác thực tế.

Nếu use case phức tạp, đánh giá form một trang so với wizard nhiều bước hoặc màn hình riêng. Không tạo wizard nếu không có nhu cầu nghiệp vụ thực sự.

### 8.4. Position / Holdings Analysis

Nghiên cứu màn hình vị thế hoặc tài sản đang nắm giữ.

Xem xét:
- Số lượng nắm giữ.
- Giá vốn và giá trị thị trường.
- Unrealized gain/loss.
- Tỷ trọng danh mục.
- Giá hiện tại và thời điểm dữ liệu.
- Lịch sử vị thế hoặc giao dịch liên quan.
- Corporate actions hoặc dữ liệu điều chỉnh nếu có.
- Drill-down từ danh mục xuống từng vị thế.

Chỉ trình bày metric mà domain và data contract hỗ trợ. Không tự tạo số liệu, công thức hoặc trạng thái tài chính.

### 8.5. Security / Instrument Detail

Nghiên cứu màn hình chi tiết tài sản hoặc công cụ tài chính.

Đánh giá:
- Identity và thông tin nhận dạng.
- Giá thị trường và chất lượng dữ liệu.
- Market statistics.
- Historical price chart.
- Fundamentals hoặc valuation nếu có dữ liệu phù hợp.
- Vị thế và giao dịch liên quan.
- Corporate actions hoặc events.
- Cross-links đến phân tích khác.

Không nhồi tất cả thông tin vào một trang dài. Phân chia section, tab hoặc màn con theo nhiệm vụ và quan hệ dữ liệu.

### 8.6. Portfolio Performance / Returns Analytics

Nghiên cứu pattern phân tích hiệu quả đầu tư.

Xem xét:
- TWR, MWR/XIRR, CAGR hoặc metric khác khi domain hỗ trợ.
- Khoảng thời gian và frequency.
- Benchmark.
- Cash flows.
- Performance attribution nếu có.
- Drawdown.
- Các yếu tố làm thay đổi kết quả.
- So sánh giữa kỳ, tài sản hoặc danh mục.

Phải nghiên cứu sự khác biệt giữa các phương pháp trước khi quyết định bố cục.

Không trình bày các metric khác nhau như thể chúng có cùng ý nghĩa.

Phải hiển thị rõ đơn vị, kỳ phân tích, phương pháp, trạng thái dữ liệu và nguồn nếu hợp đồng yêu cầu.

### 8.7. Risk Analytics

Nghiên cứu màn hình phân tích rủi ro.

Các pattern có thể liên quan:
- Volatility.
- Beta.
- Sharpe ratio.
- Drawdown.
- VaR/Expected Shortfall.
- Concentration.
- Correlation và covariance.
- Scenario analysis hoặc stress testing.

Không áp dụng tất cả các metric cho mọi màn hình. Chỉ dùng metric có căn cứ domain, công thức và dữ liệu.

Layout phải hỗ trợ người dùng hiểu:
- Mức rủi ro.
- Khoảng thời gian.
- Giả định và phương pháp.
- Phân bổ đóng góp vào rủi ro nếu có.
- Tác động của thay đổi tham số.
- Các thành phần cần drill-down.

### 8.8. Financial Statement Analysis

Nghiên cứu pattern phân tích báo cáo tài chính doanh nghiệp.

Xem xét:
- Income statement.
- Balance sheet.
- Cash flow statement.
- Actual versus prior period.
- YoY/QoQ/TTM/CAGR khi phù hợp.
- Common-size analysis.
- Ratio analysis.
- Nguồn, đơn vị và kỳ báo cáo.
- Truy nguyên metric về dòng dữ liệu gốc.

Ưu tiên khả năng so sánh theo kỳ và đọc mối quan hệ giữa các chỉ tiêu.

Không sử dụng bố cục dashboard danh mục đầu tư cho màn hình phân tích báo cáo doanh nghiệp chỉ vì cả hai có KPI và biểu đồ.

### 8.9. Valuation / Corporate Finance Analysis

Nghiên cứu pattern định giá và phân tích tài chính doanh nghiệp.

Có thể liên quan:
- DCF.
- FCFF/FCFE.
- WACC.
- Terminal value.
- Scenario và sensitivity analysis.
- Enterprise value và equity value.
- Assumptions.
- Model outputs.
- Formula provenance.

Chỉ triển khai các thành phần mà domain, data và calculation contracts thực sự hỗ trợ.

Layout cần tách bạch:
- Giả định đầu vào.
- Dữ liệu quan sát.
- Tham số người dùng có thể chỉnh.
- Công thức hoặc phương pháp.
- Kết quả.
- Độ nhạy và kịch bản.
- Cảnh báo hoặc hạn chế của mô hình.

Không để input assumptions, outputs và chart trộn lẫn không có thứ bậc.

### 8.10. Financial Reporting / Comparison

Nghiên cứu các màn hình báo cáo, so sánh và đối chiếu.

Xem xét:
- Report scope.
- Kỳ và đơn vị.
- Bộ lọc.
- Dimension hoặc grouping.
- So sánh hai hay nhiều đối tượng.
- Sai lệch tuyệt đối và tương đối.
- Export/print nếu có yêu cầu.
- Drill-down từ aggregate về dữ liệu chi tiết.

Bảng báo cáo cần có cấu trúc phù hợp cho việc so sánh, không chỉ là bảng CRUD.

### 8.11. Cash Management / Reconciliation

Nếu domain có các use case này, nghiên cứu:
- Cash balances.
- Inflows/outflows.
- Reconciliation status.
- Matched/unmatched items.
- Exceptions.
- Settlement hoặc accounting context.
- Action giải quyết sai lệch.

Không trộn quy trình đối soát với quy trình tạo giao dịch nếu chúng có trạng thái và quyền xử lý khác nhau.

### 8.12. Reference Data / Data Quality / Data Pipeline

Nghiên cứu pattern quản lý dữ liệu tài chính.

Xem xét:
- Dataset hoặc source.
- Coverage.
- Freshness và as-of date.
- Missing data.
- Validation failures.
- Reconciliation.
- Import/refresh status.
- Provenance và data lineage.
- Error details.
- Recovery actions.

Đây không phải màn hình cấu hình thông thường nếu người dùng cần kiểm tra chất lượng, độ bao phủ và nguồn gốc dữ liệu.

### 8.13. Formula Registry / Calculation Workbench

Nghiên cứu pattern cho các màn hình công thức và phép tính.

Phải phân biệt:
- Danh mục công thức.
- Chi tiết công thức.
- Input definitions.
- Parameters.
- Formula logic.
- Dependencies.
- Data lineage.
- Execution history.
- Result inspection.
- Validation và error diagnostics.

Không nhồi registry, formula editor, calculation run và result analysis vào cùng một layout nếu các tác vụ cần cấu trúc riêng.

### 8.14. Admin / Configuration / Security

Nghiên cứu pattern cấu hình hệ thống và quản trị.

Phân biệt:
- Danh sách cấu hình.
- Chỉnh sửa cấu hình.
- Quyền và phạm vi tác động.
- Preview thay đổi.
- Save/cancel.
- Confirmation.
- Audit trail.
- Error recovery.

Không dùng layout financial analytics cho các màn hình cấu hình chỉ vì chúng cùng thuộc một ứng dụng.

### 8.15. Pattern khác phát hiện trong quá trình nghiên cứu

Nếu một SPEC không phù hợp với catalog, agent phải nghiên cứu và đề xuất pattern bổ sung.

Mỗi pattern mới phải:
- Có định nghĩa.
- Nêu rõ use case phù hợp.
- Nêu rõ trường hợp không nên dùng.
- Có layout anatomy.
- Có interaction rules.
- Có data presentation rules.
- Có trạng thái chuẩn.
- Có accessibility và responsive considerations.
- Có ví dụ từ màn hình thực tế trong dự án.
- Không trùng lặp vô ích với pattern đã tồn tại.

Không bắt buộc sử dụng hết catalog trên. Bắt buộc xem xét những pattern thực sự liên quan đến từng SPEC.

---

# PHẦN V — KIẾN TRÚC LAYOUT NHIỀU TẦNG

## 9. Tầng 1: Design System

Design System quyết định các quy tắc thị giác và primitive dùng chung.

Phải kiểm tra và chuẩn hóa các yếu tố đang tồn tại:
- Typography scale.
- Spacing scale.
- Color semantics.
- Surface và border.
- Radius và elevation.
- Iconography.
- Button hierarchy.
- Input conventions.
- Focus, hover, disabled và loading states.
- Accessibility.
- Responsive behavior.
- Data density.
- Numeric alignment.
- Currency, percentage, date và number formatting conventions.

Không tạo token mới nếu token hiện có đã đáp ứng. Không hardcode một hệ token khác vào từng màn hình.

Nếu cần token mới, phải nêu lý do và xác định phạm vi áp dụng.

Design System phải tạo ra sự thống nhất ở cấp sản phẩm nhưng không ép mọi pattern dùng chung một bố cục.

## 10. Tầng 2: Financial Layout Primitives

Chuẩn hóa các primitive có thể dùng xuyên domain khi phù hợp, chẳng hạn:
- Page header.
- Breadcrumb/context navigation.
- Title và action area.
- Filter/query toolbar.
- Search.
- Data table.
- Pagination.
- Bulk actions.
- KPI/metric display.
- Chart container.
- Form field groups.
- Validation summary.
- Modal shell.
- Drawer shell.
- Tabs.
- Empty/loading/error states.
- Data freshness/provenance indicators.
- Confirmation dialog.

Đây là các khối hạ tầng trình bày, không phải business layout hoàn chỉnh.

Mỗi primitive phải có contract và quy tắc sử dụng rõ ràng.

Không được tạo một component khổng lồ có hàng chục boolean props để cố phục vụ mọi trường hợp.

Không được đặt domain-specific logic vào shared visual primitive.

## 11. Tầng 3: Financial Business Patterns

Pattern định nghĩa cách tổ chức các primitive thành cấu trúc tương tác cho một nhóm use case.

Ví dụ:
- Master–Detail.
- Transaction Entry.
- Portfolio Overview.
- Analytical Workspace.
- Statement Comparison.
- Valuation Workbench.
- Data Quality Console.
- Formula Workbench.
- Reconciliation Workspace.
- Configuration Workspace.

Mỗi pattern phải mô tả:
1. Mục tiêu nghiệp vụ.
2. Cấu trúc layout.
3. Thứ tự ưu tiên thông tin.
4. Vùng hành động.
5. Vùng dữ liệu.
6. Bộ lọc và điều khiển.
7. Trạng thái và phản hồi.
8. Navigation và drill-down.
9. Khi nào sử dụng.
10. Khi nào không sử dụng.
11. Những phần có thể tùy biến theo domain.
12. Những invariant phải giữ nhất quán.

Không biến tất cả pattern thành một `FinancialPageLayout` với các slot tùy chọn. Chỉ chia sẻ layout engine nếu abstraction đó không làm mất ngữ nghĩa nghiệp vụ và không gây ra hàng loạt conditional phức tạp.

## 12. Tầng 4: Domain-Specific Screen Layout

Mỗi domain phải có bố cục dựa trên use case và entity của chính domain đó.

Ví dụ:
- Investment Portfolio: danh mục, vị thế, giao dịch, performance và risk.
- Corporate Finance: báo cáo tài chính, định giá, dòng tiền, vốn và các quy trình tài chính doanh nghiệp.
- Shared Platform: dữ liệu, cấu hình, quyền, localization và quản trị hệ thống.

Đây là ví dụ phân nhóm, không phải danh sách đóng.

Domain được phép định nghĩa biến thể pattern phù hợp với quy tắc nghiệp vụ riêng, nhưng phải sử dụng Design System chung.

## 13. Tầng 5: Screen-Specific Composition

SPEC của từng màn hình quyết định:
- Header và action hierarchy.
- Bố cục vùng nội dung.
- Section order.
- Bảng và cột.
- KPI và biểu đồ.
- Filter.
- Tab và nested tab.
- Modal/drawer.
- Các trạng thái.
- Cross-links.
- Responsive behavior.
- Data binding và context.

Không ép mọi màn hình trong cùng domain có cùng layout nếu use case khác nhau.

Không cho phép từng màn hình tự tạo ngôn ngữ thị giác riêng nếu không có lý do.

Mọi khác biệt phải có lý do nghiệp vụ hoặc lý do usability rõ ràng.

---

# PHẦN VI — QUY TRÌNH NGHIÊN CỨU VÀ SỬA TỪNG SPEC

## 14. Bắt buộc tạo kết quả nghiên cứu cho từng SPEC

Với mỗi SPEC, phải thực hiện nghiên cứu và cập nhật trực tiếp vào SPEC theo cấu trúc phù hợp với chuẩn hiện có.

Nếu SPEC đã có section tương ứng, cập nhật section đó. Không tạo thêm một báo cáo rời cho mỗi màn hình nếu không thực sự cần thiết.

Nội dung nghiên cứu phải bao gồm:

### A. Business Context
- Screen ID và tên nghiệp vụ.
- Domain/bounded context.
- Primary use case.
- Secondary use cases.
- User decision cần hỗ trợ.
- Parent/child relationships.
- Entity và data dependencies.

### B. Current Layout Diagnosis
- Mô tả bố cục hiện tại.
- Vùng nội dung và hành động hiện có.
- Những gì đang bị trộn lẫn.
- Những vùng thừa, thiếu hoặc đặt sai vị trí.
- Thông tin nào khó so sánh hoặc khó đọc.
- Các thao tác nào bị che giấu.
- Những điểm không phù hợp với financial workflow.
- Bằng chứng từ SPEC và prototype.

Không chấp nhận các nhận xét mơ hồ như “layout chưa đẹp” hoặc “cần tối ưu UX”.

### C. Financial Pattern Research
- Pattern được lựa chọn.
- Pattern thay thế đã xem xét.
- Lý do chọn.
- Lý do loại bỏ các phương án khác.
- Các invariant của pattern.
- Các biến thể theo domain.
- Các màn hình cùng pattern có thể dùng làm đối chiếu.
- Khoảng trống của catalog hiện tại.

### D. Layout Anatomy
Mô tả rõ các vùng và thứ tự của chúng:
- Navigation/context.
- Page header.
- Primary actions.
- Filters/query controls.
- Main data region.
- Summary/KPI region.
- Analytical visualizations.
- Detail region.
- Secondary actions.
- Supporting information.
- Error/empty/loading states.

Không bắt buộc màn nào cũng có tất cả vùng trên. Chỉ giữ những vùng có giá trị cho use case.

Giải thích vì sao mỗi vùng tồn tại và vì sao nằm ở vị trí đó.

### E. Interaction Contract
- Row click.
- Primary action.
- Secondary actions.
- Tab switching.
- Open/close modal.
- Child navigation.
- Context propagation.
- Save/cancel.
- Validation.
- Loading/error/success.
- Return/restore behavior.

### F. Data Presentation Contract
- Data nào phải hiển thị.
- Data nào là primary/secondary.
- Units và precision.
- Currency/date/percentage conventions.
- Sorting/filtering.
- Source và as-of date khi phù hợp.
- Missing/stale/unverified states.
- Metric definitions nếu cần.
- Formula provenance khi cần.

### G. Proposed Changes
- Các phần giữ nguyên.
- Các phần cần tái cấu trúc.
- Các phần cần loại bỏ.
- Các thành phần cần thêm.
- Pattern hoặc primitive cần dùng.
- SPEC section cần cập nhật.
- Prototype files dự kiến sửa.
- Test cases cần bổ sung.

### H. Evidence and Status
- Nguồn căn cứ.
- Phần đã xác minh.
- Phần suy luận.
- Phần còn thiếu domain evidence.
- Trạng thái trước và sau.
- Những vấn đề chưa giải quyết.

Nếu chưa có bằng chứng cho một quyết định tài chính, phải đánh dấu DERIVED, FINANCIAL_REFERENCE, UNKNOWN hoặc DOMAIN_GAP theo hệ thống trạng thái của dự án. Không biến giả định thành sự thật.

## 15. Bắt buộc có ASCII Wireframe

Mỗi SPEC phải có wireframe thể hiện layout sau khi thiết kế lại theo đúng convention của dự án, bao gồm §4.3 `ASCII Wireframe (SDL glyphs)` nếu đó là chuẩn hiện hành.

Wireframe phải phản ánh bố cục thật, không chỉ ghi tên component.

Phải thể hiện rõ:
- Header và action area.
- Filter/query area.
- Các vùng nội dung.
- Bảng và nhóm cột chính.
- KPI hoặc chart nếu có.
- Tabs và nested tabs.
- Modal/drawer/dialog nếu có.
- Child-screen links.
- Loading/empty/error state khi có ý nghĩa.
- Sự khác nhau giữa primary và secondary actions.

Wireframe phải được domain-reviewed theo đúng quy trình dự án.

Không được sao chép cùng một wireframe sang nhiều SPEC rồi chỉ đổi tiêu đề.

Không được để wireframe mô tả một layout trong khi prototype triển khai layout khác.

Nếu màn hình cần bổ sung, tạo SPEC mới theo quy chuẩn hiện hành và cung cấp wireframe đầy đủ.

## 16. Không thay đổi SPEC theo kiểu chỉ thêm văn bản

Việc cập nhật SPEC phải tạo ra thay đổi thiết kế cụ thể.

Ví dụ không đạt:
- Thêm một đoạn mô tả “sử dụng financial layout thống nhất”.
- Ghi “dùng dashboard pattern”.
- Ghi “dùng shared table”.
- Đổi trạng thái SPEC sang PASS.

Ví dụ đạt:
- Xác định rõ vùng summary, filter và analytical table.
- Định nghĩa thứ tự các section.
- Xác định action hierarchy.
- Xác định khi nào mở modal và khi nào điều hướng sang màn con.
- Cập nhật wireframe.
- Chỉ rõ data bindings và states.
- Giải thích lý do chọn pattern.
- Kiểm tra prototype có tuân thủ bố cục mới không.

---

# PHẦN VII — CÁC QUY TẮC LAYOUT BẮT BUỘC

## 17. Page Header

Header phải giúp người dùng hiểu:
- Đang ở màn hình nào.
- Đang làm việc với entity hoặc context nào.
- Có những hành động chính nào.
- Có cần điều hướng trở về màn cha không.

Không lặp technical Screen ID vào tiêu đề nghiệp vụ hiển thị cho người dùng nếu không có yêu cầu rõ ràng.

Không đưa tất cả action buttons vào một vùng duy nhất không có thứ bậc.

Phân biệt:
- Primary action.
- Secondary action.
- Contextual action.
- Destructive action.

Không để action phụ lấn át nhiệm vụ chính của màn hình.

## 18. Query, Filter và Action Separation

Đối với các màn hình quản lý dữ liệu:
- Query/filter controls phải được nhóm theo mục đích.
- Nút thực thi truy vấn phải có vị trí và trạng thái nhất quán nếu pattern cần nút đó.
- Reset/clear phải phân biệt với submit/apply.
- Bulk actions phải tách khỏi row actions.
- Row actions phải được gắn với đúng bản ghi.
- Các hành động nguy hiểm phải có confirmation theo quy tắc nghiệp vụ.

Không đặt lẫn lộn bộ lọc, nút CRUD và các chỉ số tổng quan mà không có phân cấp.

Không bắt buộc mọi màn hình phải có filter toolbar nếu không có use case tìm kiếm hoặc lọc tương ứng.

## 19. Data Tables

Mọi bảng tài chính phải được nghiên cứu theo loại dữ liệu.

Xem xét:
- Column hierarchy.
- Column order.
- Numeric alignment.
- Precision.
- Units.
- Currency.
- Totals và subtotals.
- Grouping.
- Sorting.
- Filtering.
- Pagination.
- Row selection.
- Row click.
- Per-row actions.
- Empty/loading/error states.
- Data freshness và provenance nếu phù hợp.

Không dùng một bộ cột chung cho tất cả bảng.

Không để số tiền, tỷ lệ phần trăm, ngày và text căn chỉnh tùy ý.

Không để row click và action button xung đột.

Không sử dụng một vùng CRUD được bung bên dưới bảng nếu hợp đồng của màn hình yêu cầu modal/drawer hoặc màn con khác.

## 20. KPI và Metric Cards

Chỉ sử dụng KPI card khi giúp người dùng hiểu trạng thái hoặc đưa ra quyết định.

Mỗi metric cần được trình bày phù hợp với ý nghĩa:
- Giá trị.
- Đơn vị.
- Kỳ hoặc thời điểm.
- So sánh nếu có ý nghĩa.
- Định nghĩa hoặc tooltip khi cần.
- Trạng thái chất lượng dữ liệu khi cần.

Không biến mọi số liệu thành card.

Không làm mất ngữ cảnh bằng cách trình bày metric mà không có đơn vị hoặc kỳ tính.

Không sử dụng màu xanh/đỏ thay cho diễn giải đầy đủ về trạng thái tài chính.

## 21. Charts và Analytical Workspaces

Biểu đồ phải trả lời một câu hỏi nghiệp vụ.

Với mỗi chart, SPEC cần xác định:
- Câu hỏi phân tích.
- Loại dữ liệu.
- Trục và đơn vị.
- Khoảng thời gian.
- Legend.
- Khả năng so sánh.
- Tương tác cần thiết.
- Drill-down nếu có.
- Empty/error state.
- Mối liên hệ với bảng hoặc metric khác.

Không thêm chart chỉ để lấp khoảng trống.

Không dùng một dashboard layout giống nhau cho tất cả các loại phân tích.

## 22. Forms và Calculation Workspaces

Form phải được nhóm theo trình tự nghiệp vụ và phụ thuộc dữ liệu.

Phân biệt:
- Input.
- Derived values.
- Read-only reference data.
- Parameters.
- Results.
- Warnings.
- Validation errors.

Với calculation workflow, đánh giá rõ cách trình bày input, assumptions, formula/method, output và sensitivity.

Không để kết quả tính toán bị trộn lẫn với trường nhập liệu.

Không hiển thị số liệu MOCK như dữ liệu tài chính thật.

## 23. Modal, Drawer và Child Screens

Việc chọn presentation mode phải dựa trên:
- Mức độ phức tạp của use case.
- Lượng thông tin cần trình bày.
- Nhu cầu so sánh với màn cha.
- Số bước thao tác.
- Khả năng quay lại.
- Ngữ cảnh và dữ liệu cần truyền.
- Khả năng điều hướng tiếp đến màn con.

Modal phù hợp với một tác vụ tập trung, có phạm vi rõ.

Drawer phù hợp với một số tác vụ cần giữ ngữ cảnh màn nền.

Page riêng phù hợp với quy trình hoặc workspace có mức độ phức tạp và nhu cầu điều hướng cao.

Đây là nguyên tắc định hướng, không phải quy tắc tuyệt đối. SPEC phải giải thích lựa chọn cuối cùng.

Agent được phép bổ sung màn hình nếu cần. Không ép một quy trình phức tạp vào modal chỉ để giảm số lượng screen.

Không tạo modal CRUD chung cho tất cả domain.

---

# PHẦN VIII — I18N, ACCESSIBILITY VÀ RESPONSIVE DESIGN

## 24. Internationalization

Tất cả nội dung UI phải tuân theo hệ thống i18n của dự án.

Bắt buộc kiểm tra:
- Page title.
- Section headings.
- Tabs và nested tabs.
- Column headers.
- Filter labels.
- Buttons.
- Tooltips.
- Modal titles.
- Confirmation text.
- Validation messages.
- Empty/loading/error states.
- Toast và success messages.
- Chart labels.
- Metric descriptions.
- Accessibility labels.

Tiếng Việt phải tự nhiên, đúng thuật ngữ tài chính và nhất quán.

Tiếng Anh phải tự nhiên, không dịch máy theo từng từ.

Không hardcode text trực tiếp trong Vue hoặc CSS-generated content.

Không tạo key trùng lặp hoặc semantic keys nếu quy ước hiện hành yêu cầu sequence keys như `GOV002_1`.

Tuân thủ naming convention thực tế của dự án; không tự ý đổi toàn bộ convention.

## 25. Accessibility

Đảm bảo:
- Keyboard navigation.
- Focus management.
- Modal focus trap và restore focus nếu shared shell hỗ trợ.
- Accessible names.
- Không chỉ dùng màu để thể hiện trạng thái.
- Các chart và bảng có nhãn phù hợp.
- Disabled/loading states rõ ràng.

Không đánh đổi accessibility để làm layout gọn hơn.

## 26. Responsive và Data Density

Nghiên cứu layout ở các kích thước màn hình phù hợp với mục tiêu sản phẩm.

Không giải quyết responsive bằng cách chỉ thu nhỏ mọi thành phần.

Phải quyết định:
- Thành phần nào co giãn.
- Cột nào được ưu tiên.
- Khi nào cần horizontal scroll.
- Khi nào chuyển sang dạng card hoặc detail view.
- Toolbar có thể wrap như thế nào.
- Modal có giới hạn kích thước và scroll behavior ra sao.
- Các chart và bảng có duy trì khả năng đọc không.

Không được tự ý thay đổi cấu trúc nghiệp vụ trên mobile nếu chưa đánh giá use case.

---

# PHẦN IX — TÁI CẤU TRÚC SPEC VÀ TRIỂN KHAI PROTOTYPE

## 27. Thứ tự thực hiện bắt buộc

Thực hiện theo trình tự:

### Giai đoạn A — Discovery
1. Kiểm kê nguồn và cấu trúc hiện có.
2. Đọc design authority.
3. Đọc domain authority.
4. Phân loại màn hình theo domain và use case.
5. Xác định pattern catalog.
6. Phát hiện mâu thuẫn, thiếu pattern và khoảng trống màn hình.

### Giai đoạn B — Pattern Architecture
1. Định nghĩa hoặc cập nhật pattern catalog.
2. Phân biệt shared primitives và business patterns.
3. Xác định quy tắc tái sử dụng.
4. Xác định những trường hợp cần domain-specific layout.
5. Xác định quy tắc modal/drawer/page và navigation.

### Giai đoạn C — SPEC Redesign
Với từng SPEC:
1. Nghiên cứu nghiệp vụ.
2. Chẩn đoán layout.
3. Chọn pattern và giải thích.
4. Thiết kế layout mới.
5. Cập nhật wireframe.
6. Cập nhật interaction contract.
7. Cập nhật data presentation contract.
8. Cập nhật i18n requirements.
9. Cập nhật context và child-screen relationships.
10. Xác định test cases.
11. Xác minh tính nhất quán với các SPEC liên quan.

Không chuyển sang sửa prototype của một màn hình trước khi SPEC mục tiêu đã được cập nhật hoặc được xác minh là đã đủ chính xác.

Có thể thực hiện theo từng batch để tránh sửa hàng loạt gây lỗi. Tuy nhiên, trước khi triển khai mỗi batch, phải xác định pattern architecture và quy tắc dùng chung liên quan.

### Giai đoạn D — Prototype Implementation
1. Triển khai đúng wireframe và layout contract.
2. Sử dụng shared primitives khi phù hợp.
3. Giữ business logic đúng domain.
4. Triển khai đầy đủ event handlers.
5. Kiểm tra data binding.
6. Triển khai trạng thái.
7. Triển khai modal/drawer/page.
8. Bổ sung hoặc cập nhật i18n.
9. Bổ sung kiểm thử.

### Giai đoạn E — Verification
1. Kiểm tra SPEC–prototype consistency.
2. Chạy validator.
3. Chạy type-check phù hợp.
4. Chạy unit/component tests hiện có.
5. Kiểm tra các tương tác quan trọng.
6. Kiểm tra parent-child context.
7. Kiểm tra i18n.
8. Kiểm tra các regression liên quan.
9. Ghi nhận lỗi chưa giải quyết.

Nếu môi trường cho phép chạy prototype, phải kiểm tra trực quan và tương tác thực tế. Nếu không thể chạy, ghi rõ phần nào mới được xác minh bằng code hoặc test tĩnh.

---

# PHẦN X — TÁI CẤU TRÚC VÀ QUY TẮC PHÁT TRIỂN PATTERN

## 28. Không tạo generic layout quá mức

Không được tạo một component duy nhất kiểu:

`FinancialPageLayout`

rồi dùng hàng loạt props, slots, boolean flags hoặc conditional branches để ép dashboard, transaction entry, valuation, report và admin configuration vào cùng một bố cục.

Một layout abstraction chỉ được chấp nhận khi:
- Có các invariant thực sự dùng chung.
- Có ít nhất một số use case thật sự phù hợp.
- Không chứa business logic của nhiều domain.
- Không làm mất cấu trúc đặc thù của pattern.
- Không khiến SPEC khó diễn đạt hơn.
- Không tạo ra coupling giữa các màn hình không liên quan.

Được phép có shared page primitives hoặc layout shell. Không được đánh đồng primitive với business pattern.

## 29. Không nhân bản CSS và layout tùy tiện

Nếu nhiều màn hình có cấu trúc thực sự giống nhau, tìm cơ hội chia sẻ pattern hoặc primitive.

Nếu khác nhau về nghiệp vụ, giữ composition riêng.

Không sao chép CSS lớn giữa nhiều screen rồi chỉ thay tên class.

Không tạo framework quá phức tạp cho vài màn hình nếu chưa có bằng chứng tái sử dụng.

Mỗi abstraction mới phải giải quyết vấn đề thực tế, không chỉ làm giảm số dòng code.

## 30. Quy tắc TypeScript và Vue

Tuân thủ convention hiện có trong prototype:
- `index.vue` là component entry theo quy ước dự án.
- TypeScript/CSS dùng tên file và variant theo naming convention hiện hành.
- Screen ID và variant phải được giữ nhất quán.
- Explicit types cho props, state, event handlers, mocks và return values.
- Không sử dụng `any` tùy tiện.
- Không dùng `@ts-ignore` để che lỗi.
- Không để component chết hoặc export không được sử dụng mà không có lý do.
- Không tạo event handler chỉ để làm nút trông có vẻ hoạt động.
- Không để tabs chỉ đổi màu nhưng nội dung không đổi.
- Không để modal mở nhưng không thực hiện use case được mô tả.

---

# PHẦN XI — NGHIỆM THU BẰNG BẰNG CHỨNG

## 31. Không dùng số lượng SPEC PASS làm thước đo duy nhất

Một SPEC có thể PASS validator nhưng layout vẫn yếu hoặc prototype vẫn sai.

Một layout có thể đẹp nhưng thiếu nghiệp vụ.

Một prototype có thể chạy nhưng không tuân thủ pattern architecture.

Vì vậy, phải đánh giá theo nhiều lớp:

1. Domain correctness.
2. Financial pattern suitability.
3. Layout hierarchy.
4. SPEC completeness.
5. SPEC–prototype consistency.
6. Interaction correctness.
7. Data presentation correctness.
8. I18n correctness.
9. Accessibility và responsive behavior.
10. Regression safety.

Validator PASS chỉ là một nguồn bằng chứng trong các lớp trên.

## 32. Test matrix bắt buộc

Tạo test matrix phù hợp với pattern thực tế, tối thiểu bao gồm:

- Màn hình danh sách và thao tác dòng.
- Màn hình master-detail.
- Modal/drawer open, close và restore context.
- Form validation và submit.
- Tab/nested tab.
- Chart/table/filter interaction.
- Calculation input/output nếu có.
- Empty/loading/error/success states.
- Parent → child → grandchild navigation.
- i18n cho các thành phần mới.
- Responsive behavior phù hợp.
- Regression của các màn hình sử dụng chung primitive hoặc pattern.

Không bắt buộc mỗi màn hình có tất cả các loại test trên. Chỉ áp dụng những gì có liên quan, nhưng phải giải thích nếu bỏ qua một hạng mục quan trọng.

## 33. Tiêu chuẩn bằng chứng

Với mỗi SPEC được sửa, phải có:
- Lý do nghiệp vụ.
- Pattern được chọn.
- Mô tả layout trước và sau.
- File SPEC được sửa.
- Prototype tương ứng.
- Kiểm thử liên quan.
- Trạng thái xác minh.

Phân biệt rõ:
- `VERIFIED`
- `IMPLEMENTED_NOT_VERIFIED`
- `FAILED`
- `BLOCKED_EXTERNAL_SCOPE`
- `DOMAIN_GAP`
- `NOT_STARTED`

Không ghi VERIFIED chỉ vì file tồn tại, SPEC đủ tiêu đề hoặc build thành công.

## 34. Quy tắc quản lý công việc

Cập nhật MASTER_TODO.md hoặc nguồn tracking thực tế hiện có nếu phù hợp với convention dự án.

Không tạo một bộ tracking mới song song nếu đã có nguồn chuẩn.

Mỗi mục công việc phải phản ánh đúng trạng thái:
- Chưa nghiên cứu.
- Đang nghiên cứu pattern.
- SPEC đã cập nhật.
- Prototype đã triển khai.
- Đã kiểm thử.
- Đã xác minh.
- Bị chặn.
- Còn khoảng trống domain.

Không chuyển FAIL sang PASS chỉ vì validator hiện tại không bắt được vấn đề.

Không xóa dấu vết lỗi cũ mà không có bằng chứng sửa và kiểm tra lại.

---

# PHẦN XII — CHIẾN LƯỢC TRIỂN KHAI

## 35. Thực hiện theo batch nhưng không bỏ sót màn hình

Không nhất thiết sửa toàn bộ màn hình trong một lần nếu điều đó làm tăng rủi ro regression.

Tuy nhiên:
- Phải có inventory tổng thể.
- Phải xác định pattern architecture trước khi triển khai rộng.
- Phải xác định danh sách SPEC cần xử lý.
- Phải có thứ tự ưu tiên theo rủi ro và giá trị nghiệp vụ.
- Phải có cách theo dõi để không bỏ quên màn hình.
- Mỗi batch phải hoàn tất đủ nghiên cứu → sửa SPEC → implementation → verification trước khi đánh dấu hoàn thành batch đó.

Ưu tiên sửa các pattern gốc đang gây ra sự không nhất quán trên nhiều màn hình.

Không được dành toàn bộ thời gian cho một vài màn hình mẫu rồi tuyên bố toàn hệ thống đã chuẩn hóa.

Nếu không thể hoàn thành toàn bộ phạm vi trong một lượt, phải tiếp tục thực thi theo batch và báo chính xác phạm vi đã hoàn tất cùng phần còn lại. Không tuyên bố hoàn tất toàn bộ khi vẫn còn SPEC chưa được xử lý.

## 36. Tiêu chuẩn chọn màn hình pilot

Chọn các màn hình đại diện cho những pattern khác nhau, dựa trên inventory thực tế.

Pilot nên bao gồm các trường hợp phù hợp trong:
- Danh sách/master-detail.
- Transaction entry.
- Portfolio overview.
- Analytical workspace.
- Financial statement/reporting.
- Data management.
- Formula/calculation.
- Configuration/admin.

Không bắt buộc mỗi nhóm phải có pilot nếu domain thực tế không có use case tương ứng.

Dùng kết quả pilot để hoàn thiện pattern architecture trước khi mở rộng sang các màn hình khác.

Không sao chép nguyên layout của pilot sang mọi màn hình.

## 37. Điều kiện mở rộng sau pilot

Chỉ mở rộng pattern sau khi đã xác minh:
- Pattern có thể được diễn đạt rõ trong SPEC.
- Layout đáp ứng use case.
- Shared primitives không chứa business logic sai chỗ.
- Prototype chạy đúng.
- Context và navigation đúng.
- i18n đúng.
- Tests đủ cho các tương tác quan trọng.
- Pattern có thể tái sử dụng mà không làm mất đặc thù domain.

Nếu pilot thất bại, điều chỉnh pattern trước khi nhân rộng.

---

# PHẦN XIII — ĐẦU RA VÀ ĐIỀU KIỆN HOÀN THÀNH

## 38. Đầu ra bắt buộc

Trong phạm vi đã giao, cập nhật các tài sản thực sự cần thiết, bao gồm khi phù hợp:

1. Financial pattern catalog.
2. Domain-to-pattern mapping.
3. Các SPEC đã được nghiên cứu và thiết kế lại.
4. ASCII wireframes theo chuẩn dự án.
5. Prototype Vue.
6. Các component/pattern primitives được tái sử dụng.
7. I18n keys và translations.
8. Tests và verification evidence.
9. Tracking status trong nguồn hiện có.

Không bắt buộc tạo mọi loại tài liệu nếu tài sản tương đương đã tồn tại. Ưu tiên cập nhật nguồn chuẩn hiện có.

Không tạo hàng loạt báo cáo trùng lặp hoặc folder phụ không cần thiết.

## 39. Báo cáo cuối

Báo cáo bằng tiếng Việt, ngắn gọn nhưng phải có bằng chứng.

Nêu:
- Số SPEC thực tế đã kiểm kê.
- Số SPEC đã nghiên cứu.
- Số SPEC đã sửa layout.
- Số SPEC đã cập nhật wireframe.
- Số prototype đã sửa.
- Số pattern đã giữ, cải thiện hoặc bổ sung.
- Các domain và pattern đã xử lý.
- Các màn hình mới được bổ sung cùng lý do.
- Các vấn đề được sửa từ nguyên nhân gốc.
- Các test đã chạy và kết quả.
- Các màn hình đã xác minh runtime.
- Các vấn đề còn tồn tại.
- Các dependency bị chặn bởi phạm vi.

Không chỉ đưa số lượng. Với các thay đổi quan trọng, chỉ rõ file và bằng chứng.

## 40. Điều kiện kết thúc

Chỉ đánh dấu một màn hình hoàn thành khi:
- Đã nghiên cứu domain và use case.
- Đã lựa chọn pattern có căn cứ.
- SPEC phản ánh layout mới.
- Wireframe phản ánh đúng layout.
- Prototype triển khai đúng SPEC.
- Tương tác chính hoạt động.
- I18n đầy đủ.
- Test phù hợp đã được chạy.
- Không còn lỗi đã biết nhưng bị che giấu bằng trạng thái PASS.

Chỉ đánh dấu một pattern hoàn thành khi:
- Có định nghĩa rõ.
- Có quy tắc sử dụng.
- Có ví dụ thực tế.
- Có ranh giới với các pattern khác.
- Có bằng chứng không làm mất đặc thù domain.

Chỉ đánh dấu kiến trúc layout hoàn thành khi toàn bộ inventory đã được xử lý hoặc mọi phần chưa hoàn thành được liệt kê rõ ràng, có lý do và trạng thái trung thực.

**Không được dừng ở việc chuẩn hóa CSS. Không được chỉ sửa SPEC. Không được chỉ sửa prototype. Phải đảm bảo domain, pattern, SPEC và implementation nhất quán với nhau.**

# MỆNH LỆNH CUỐI CÙNG

Hãy nghiên cứu toàn bộ nguồn hiện có trong phạm vi được giao, xác lập kiến trúc Financial Layout Patterns dựa trên nghiệp vụ, sau đó nghiên cứu và thiết kế lại từng SPEC theo pattern phù hợp, cập nhật wireframe, triển khai prototype và kiểm chứng.

Chủ động bổ sung pattern hoặc màn hình khi cần thiết và có căn cứ.

Giữ ngôn ngữ thiết kế nhất quán nhưng không ép các domain khác nhau vào một layout duy nhất.

Thực hiện công việc thực tế đến mức tối đa trong phạm vi được cấp quyền. Không chỉ lập kế hoạch, không chỉ đưa khuyến nghị, không chỉ viết báo cáo và không tuyên bố hoàn thành nếu hành vi hoặc layout chưa được xác minh.

**Thước đo thành công là một hệ thống tài chính có layout nhất quán, đúng nghiệp vụ, dễ đọc dữ liệu, hỗ trợ quyết định và có kiến trúc đủ rõ để tiếp tục mở rộng — không phải một bộ màn hình có CSS giống nhau.**
