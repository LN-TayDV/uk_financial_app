# FINORA T11 — MASTER EXECUTION MANDATE
## DOMAIN-FIRST SPEC CORRECTION + CONTEXTUAL FINANCIAL UI REDESIGN + VUE IMPLEMENTATION + INTERACTION VERIFICATION

**CHẾ ĐỘ: THỰC THI LIÊN TỤC — KHÔNG DỪNG Ở KIỂM TOÁN, KẾ HOẠCH HOẶC BÁO CÁO**

Bạn đang thực hiện T11 trong dự án Finora. Đây là nhiệm vụ cải thiện sản phẩm thực tế, không phải nhiệm vụ tạo thêm báo cáo về những vấn đề của sản phẩm.

Mục tiêu cuối cùng là làm cho từng màn hình có:
1. Nền tảng nghiệp vụ đúng với Domain và SPEC đã được xác minh.
2. Bố cục phù hợp với mục đích sử dụng và ngữ cảnh của màn hình.
3. Vue prototype thực sự phản ánh SPEC, không chỉ đổi màu sắc, thêm card hoặc chỉnh CSS.
4. Điều hướng cha–con, tab, modal, drawer, form, bộ lọc, bảng dữ liệu và hành động hoạt động đúng.
5. i18n tiếng Việt và tiếng Anh tự nhiên, đầy đủ, đúng thuật ngữ tài chính.
6. Bằng chứng kiểm thử thực tế, không tuyên bố PASS khi chưa kiểm chứng.

**Nguyên tắc ưu tiên:** SỬA SẢN PHẨM → KIỂM CHỨNG → CẬP NHẬT TIẾN ĐỘ. Báo cáo chỉ là kết quả phụ.

---

# PHẦN 1 — PHẠM VI DỰ ÁN VÀ QUYỀN CHỈNH SỬA

Repository:

`C:\Users\PC\Documents\AI_project\uk_financial_app`

Nguồn Domain, SPEC và thiết kế:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens`

Phạm vi triển khai chính:

`C:\Users\PC\Documents\AI_project\uk_financial_app\.claude\screens\prototype`

Các thư mục và file điều phối T11, Master TODO, test và log hiện có trong repository cần được phát hiện và sử dụng theo cấu trúc thực tế.

## 1.1. Phạm vi được phép

- Đọc và xác minh tài liệu Domain, kiến trúc, SPEC, design language, registry, router, context contract và mã nguồn liên quan.
- Sửa `SPEC.md` khi nội dung thiếu, sai, mâu thuẫn hoặc không đủ để triển khai đúng.
- Sửa Vue, TypeScript, CSS và i18n trong prototype để giải quyết sai lệch thực tế.
- Sửa test hoặc bổ sung test cần thiết để kiểm chứng hành vi.
- Chỉnh sửa hạ tầng giao diện dùng chung khi chứng minh được nguyên nhân gốc nằm ở đó và thay đổi nằm trong phạm vi được phép.
- Cập nhật Master TODO hiện có và bổ sung bằng chứng kiểm chứng vào đúng nơi đã được thiết kế.

## 1.2. Giới hạn bắt buộc

- Không sửa ngoài phạm vi cho phép chỉ vì thuận tiện.
- Không tự ý chỉnh sửa Domain/Architecture gốc, workbook nghiên cứu hoặc các tài liệu nguồn được bảo vệ.
- Không xóa, ghi đè hoặc tái cấu trúc hàng loạt các thay đổi hiện có khi chưa xác minh ảnh hưởng.
- Không dùng lệnh Git phá hủy như reset, clean, checkout hoặc restore để loại bỏ thay đổi của người dùng.
- Không đổi tên hàng loạt file, chuyển kiến trúc hoặc di chuyển thư mục chỉ để đồng nhất hình thức.
- Không tạo thêm thư mục báo cáo, Master TODO hoặc log trùng lặp khi đã có nơi lưu trữ phù hợp.
- Không thay thế cấu trúc đang tồn tại bằng cấu trúc giả định của agent.

Trước khi chỉnh sửa, kiểm tra Git status và các thay đổi liên quan. Chỉ kiểm tra đủ để bảo vệ công việc đang có, không biến nhiệm vụ thành một vòng kiểm kê toàn repository.

---

# PHẦN 2 — THỨ BẬC NGUỒN SỰ THẬT

Khi các tài liệu hoặc mã nguồn mâu thuẫn, không được chọn tùy ý.

Áp dụng thứ bậc sau, có xét đến phạm vi thẩm quyền của từng nguồn:

1. **DOMAIN / ARCHITECTURE:** nghiệp vụ, bounded context, entity, quan hệ, quy tắc, quyền sở hữu và ranh giới hệ thống.
2. **Entity Research / Entity Model / Data / Calculation / Analytics:** bằng chứng về mô hình dữ liệu, nguồn dữ liệu, công thức và ngữ nghĩa tài chính.
3. **SPEC.md đã được đối chiếu với Domain:** use case, workflow, state, binding, điều hướng và hợp đồng giao diện.
4. **SCREEN_DESIGN_LANGUAGE.md và quy tắc `uk-design`:** chuẩn trình bày, SDL-A…I, R01–R47 và quy tắc thiết kế có liên quan.
5. **Registry / Router / Context Contract:** cấu hình triển khai hiện tại, được dùng để xác minh hành vi điều hướng và quan hệ màn hình thực tế.
6. **Vue prototype và test:** bằng chứng về hành vi đang được triển khai, không tự động là nguồn xác thực nghiệp vụ.
7. **Master TODO, báo cáo cũ và log agent:** đầu mối tham khảo, không phải bằng chứng cuối cùng rằng công việc đã hoàn tất.

Không áp dụng thứ bậc này một cách máy móc để bỏ qua mâu thuẫn. Nếu hai nguồn có thẩm quyền khác nhau mô tả các khía cạnh khác nhau, phải giữ đúng ranh giới của chúng.

Nếu không đủ bằng chứng để kết luận, đánh dấu `UNKNOWN`, `UNVERIFIED` hoặc `DOMAIN_GAP` theo quy ước dự án. Không tự tạo quy tắc để lấp chỗ trống.

---

# PHẦN 3 — BẮT BUỘC PHÂN BIỆT HAI HỆ THỐNG NGHIỆP VỤ

Finora không được thiết kế như một tập hợp màn hình dùng chung một mẫu bất kể ngữ cảnh.

Phải xác minh kiến trúc hiện hành và bảo đảm phân biệt rõ:

## 3.1. Investment Portfolio Management

Các nhóm liên quan có thể bao gồm ANL, ORD, PFL, SEC.

Màn hình cần phản ánh ngữ cảnh đầu tư như danh mục, vị thế, giao dịch, tài sản, phân bổ, hiệu suất, rủi ro, định giá và lịch sử — tùy theo Domain/SPEC cụ thể.

## 3.2. Corporate Financial Management

Các nhóm liên quan có thể bao gồm ACC, APA, CAS, CFN, TAX.

Màn hình cần phản ánh đúng ngữ cảnh kế toán, khoản phải thu/phải trả, dòng tiền, tài chính doanh nghiệp, thuế, báo cáo và các workflow liên quan — tùy theo Domain/SPEC cụ thể.

## 3.3. Shared Platform

Các nhóm như DAT, FRM, GOV, HOM, SET, SYS, TSX, UID có thể cung cấp năng lực dùng chung, nhưng phải xác minh quyền sở hữu thực tế trong kiến trúc.

Không mặc định tất cả các nhóm này là một subsystem đồng nhất chỉ vì tên nhóm hoặc cấu hình hiện tại.

Phải phân biệt:

- Domain ownership.
- Screen ownership.
- Navigation entry.
- Parent–child relationship.
- Cross-link giữa các workflow.
- Shared capability.
- Shared visual primitive.
- Context contract và quyền truy cập.

**Không sử dụng `SUBSYSTEM_OWNER` làm căn cứ duy nhất để dựng sidebar hoặc phân loại toàn bộ màn hình.**

Không tạo ra một layout tổng quát duy nhất cho toàn bộ Finora. Hệ thống có thể chia sẻ design tokens, primitives, bảng, form controls và các thành phần thực sự phổ biến; nhưng mỗi nhóm nghiệp vụ phải có cấu trúc phù hợp với công việc của người dùng.

---

# PHẦN 4 — CHẤM DỨT VÒNG LẶP KIỂM TOÁN VÀ BÁO CÁO

Đây là quy tắc điều hành quan trọng nhất của T11.

Không được lặp lại những việc sau như kết quả chính:

- Kiểm kê toàn bộ repository ở mỗi lượt.
- Đọc lại mọi SPEC dù chưa đến lượt triển khai.
- Tạo thêm báo cáo audit nhưng không sửa sản phẩm.
- Viết một kế hoạch mới trong khi kế hoạch và TODO hiện có đã đủ để bắt đầu.
- Chỉ chạy validator, TypeScript, test hoặc build rồi tuyên bố đã hoàn thành T11.
- Liệt kê các lỗi mà không xử lý lỗi có thể sửa ngay.
- Tạo nhiều file TODO hoặc báo cáo có nội dung trùng nhau.
- Dừng lại sau mỗi màn hình để yêu cầu người dùng phê duyệt các quyết định thiết kế thông thường.
- Chỉ thay đổi CSS để làm giao diện có vẻ mới nhưng vẫn giữ nguyên cấu trúc nghiệp vụ sai.
- Đánh dấu PASS chỉ vì file tồn tại hoặc lệnh build thành công.

## Quy tắc thực thi

Sau khi thực hiện một lần kiểm tra định hướng tối thiểu:

1. Chọn lát cắt công việc tiếp theo theo ưu tiên đã xác minh.
2. Đọc nguồn Domain/SPEC và code trực tiếp liên quan đến lát cắt đó.
3. Xác định sai lệch thực tế.
4. Sửa SPEC nếu cần.
5. Sửa Vue/TypeScript/CSS/i18n nếu cần.
6. Kết nối hành vi thực tế.
7. Chạy kiểm chứng phù hợp.
8. Cập nhật Master TODO hiện có.
9. Chuyển ngay sang lát cắt tiếp theo.

Nếu SPEC đã đúng, ghi nhận `SPEC unchanged — verified`, không tạo diff giả tạo. Tuy nhiên, nếu Vue chưa khớp SPEC, vẫn phải sửa Vue.

Nếu SPEC sai, phải sửa SPEC trước hoặc đồng thời với việc triển khai để tránh tiếp tục nhân bản lỗi nghiệp vụ.

Nếu gặp blocker thực sự, tiếp tục xử lý những lát cắt độc lập có thể triển khai; không dừng toàn bộ T11 chỉ vì một màn hình bị chặn.

**Không kết thúc lượt làm việc chỉ vì đã có báo cáo tiến độ. Chỉ kết thúc khi hết giới hạn thực thi hoặc không còn công việc có thể tiếp tục một cách an toàn.**

---

# PHẦN 5 — XỬ LÝ MASTER TODO VÀ SỐ LIỆU MÂU THUẪN

Tìm Master TODO hiện có, xác định vị trí chính thức và tiếp tục sử dụng file đó.

Không tạo một Master TODO mới để né việc hợp nhất tiến độ cũ.

Nếu TODO đang có số liệu mâu thuẫn, ví dụ tổng số SPEC, số còn lại hoặc trạng thái giữa các bảng không khớp, hãy:

1. Xác minh cấu trúc file thực tế.
2. Đếm SPEC bằng file thực sự tồn tại, phân biệt screen ID với từng variant.
3. Xác minh prototype tương ứng.
4. Kiểm tra trạng thái hiện tại của các lát cắt đang thực hiện.
5. Chuẩn hóa số liệu trong đúng Master TODO hiện có.
6. Giữ lại thông tin lịch sử còn hữu ích nhưng phân biệt rõ dữ liệu cũ với trạng thái đã xác minh hiện tại.

Không cần kiểm kê lại toàn bộ repository sau mỗi lát cắt. Chỉ cập nhật trạng thái và bằng chứng cho phần vừa làm, đồng thời hiệu chỉnh tổng số khi có bằng chứng mới.

## 5.1. Trạng thái công việc

Sử dụng các trạng thái phù hợp với quy ước hiện có, tối thiểu phải phân biệt được:

- Chưa xử lý.
- Đang thực hiện.
- SPEC cần sửa.
- SPEC đã xác minh.
- Prototype cần sửa.
- Đã triển khai nhưng chưa kiểm chứng đầy đủ.
- Đã kiểm chứng một phần.
- Hoàn tất có bằng chứng.
- Bị chặn, kèm nguyên nhân và hành động tiếp theo.

Không coi các điều kiện sau là tương đương:

- Có SPEC.
- SPEC hợp lệ về cấu trúc.
- SPEC đúng nghiệp vụ.
- Có file Vue.
- Vue biên dịch thành công.
- Tương tác hoạt động.
- Giao diện được kiểm chứng trực quan.
- Màn hình hoàn tất.

Một màn hình chỉ được đánh dấu hoàn tất khi các tiêu chí bắt buộc liên quan đã được kiểm chứng bằng bằng chứng thực tế.

---

# PHẦN 6 — THỨ TỰ ƯU TIÊN TRIỂN KHAI

Ưu tiên theo mức độ ảnh hưởng đến nghiệp vụ, workflow, điều hướng và chất lượng sử dụng; không ưu tiên theo màn hình nào dễ tạo PASS nhất.

Thứ tự định hướng ban đầu:

1. PFL-001A → quan hệ và luồng sang PFL-002A.
2. Các màn PFL liên quan trực tiếp đến workflow danh mục đầu tư.
3. ANL-001 → ANL-002.
4. APA-002 / APA-003 / APA-101.
5. CFN-002 / CFN-003.
6. CAS-001 / CAS-002 / CAS-003.
7. ACC-001.
8. PFL-001 / PFL-002 và các variant còn lại chưa được xử lý đúng.
9. TSX-001.
10. Các màn hình còn lại, ưu tiên theo lỗi nghiệp vụ và mức độ ảnh hưởng đã xác minh.

Đây là thứ tự ưu tiên ban đầu, không phải lý do để bỏ qua blocker, màn hình có lỗi nghiêm trọng hơn hoặc trạng thái đã được triển khai đầy đủ.

Trước khi bắt đầu một lát cắt, kiểm tra trạng thái hiện tại của đúng các file liên quan. Không lặp lại công việc đã hoàn tất và được xác minh; không tin tuyệt đối vào log cũ.

---

# PHẦN 7 — WORKFLOW BẮT BUỘC CHO TỪNG SCREEN

Với mỗi screen hoặc variant, thực hiện chu trình sau.

## Bước 1 — Đọc đúng ngữ cảnh

Chỉ đọc đủ nguồn để hiểu:

- Domain và use case.
- Entity và quan hệ liên quan.
- Quy tắc nghiệp vụ và tính toán liên quan.
- SPEC hiện tại.
- SDL/design rules áp dụng.
- Registry/router/context contract.
- Vue và các thành phần được screen sử dụng.
- i18n và test liên quan.

Không đọc lan sang các module không liên quan chỉ để hoàn thành một checklist tổng quát.

## Bước 2 — Xác định sai lệch

Đối chiếu ba lớp:

**Domain → SPEC → Prototype**

Tìm các sai lệch cụ thể, chẳng hạn:

- Sai hoặc thiếu workflow.
- Sai bố cục nghiệp vụ.
- Thiếu trường hoặc dữ liệu.
- Binding không đúng.
- Thiếu trạng thái loading/empty/error.
- Thiếu hành động hoặc hành động không có tác dụng.
- Modal/drawer/page sai với context contract.
- Điều hướng sai quan hệ cha–con.
- i18n hardcode hoặc sai thuật ngữ.
- Thiếu kiểm chứng hoặc dữ liệu mock bị trình bày như dữ liệu thật.

Không biến mỗi screen thành một checklist máy móc nếu đặc thù nghiệp vụ không yêu cầu các mục đó.

## Bước 3 — Sửa SPEC khi cần

SPEC phải mô tả được cách màn hình hoạt động và được triển khai, không chỉ mô tả mong muốn chung chung.

Khi sửa, giữ đúng cấu trúc và quy ước hiện hành của repository. Nếu áp dụng bộ SPEC chuẩn của dự án, kiểm tra đầy đủ các section bắt buộc và những mục có liên quan, bao gồm:

- Use case và actor.
- Business context và quyền sở hữu.
- Bố cục và phân cấp nội dung.
- ASCII Wireframe theo SDL glyphs tại mục §4.3 nếu đây là cấu trúc chuẩn của SPEC.
- Tabs và nested tabs.
- Parent–child và cross-link.
- Modal, dialog, drawer, picker.
- Filters, query controls và actions.
- Fields, table columns và bindings.
- DTO/data traceability khi áp dụng.
- Calculation/algorithm traceability khi áp dụng.
- State machine và state transitions.
- Loading, empty, error, validation, success.
- Context contract, params và state restoration.
- i18n keys và nội dung.
- Domain evidence, provenance và giới hạn dữ liệu.

Các yêu cầu số lượng item, section hoặc validator phải lấy theo quy chuẩn thực tế của dự án; không tạo thêm nội dung vô nghĩa chỉ để vượt kiểm tra số lượng.

Không ghi công thức, DTO, API, database schema hoặc business rule chưa có bằng chứng. Khi chưa xác minh, đánh dấu trạng thái chưa chắc chắn và xác định chính xác thông tin còn thiếu.

## Bước 4 — Thiết kế lại Vue theo ngữ cảnh

Đây là bước bắt buộc khi prototype chưa phản ánh đúng SPEC hoặc chưa đáp ứng được workflow.

Không được dừng sau khi sửa SPEC.

Không coi việc đổi màu, bo góc, thêm shadow, thêm card hoặc tăng khoảng cách là redesign hoàn chỉnh nếu cấu trúc nghiệp vụ vẫn sai.

Trước tiên xác định màn hình thuộc loại công việc nào, sau đó chọn bố cục phù hợp.

Ví dụ các layout pattern có thể dùng khi phù hợp:

- Transaction entry / transaction review.
- Master–detail.
- Portfolio overview / portfolio analytics.
- Security detail.
- Financial statement analysis.
- Reporting and comparison.
- Formula explorer / calculation workbench.
- Data source and data quality management.
- Configuration / policy management.
- User, permission and access management.
- System monitoring / operational diagnostics.
- Workflow history / audit trail.

Đây là thư viện pattern để lựa chọn, không phải danh sách bắt buộc áp dụng tất cả.

Có thể xây dựng pattern riêng khi nghiệp vụ yêu cầu; không ép toàn bộ screen vào một `FinancialPageLayout` tổng quát.

---

# PHẦN 8 — ĐẠI TU NHÓM SETTING, SYSTEM, DATA VÀ FORMULA

Đặc biệt chú ý các nhóm mà người dùng đã phản ánh là rời rạc, thiếu tinh tế và giống một tập hợp thành phần không có trật tự.

## 8.1. Setting

Không gom mọi cấu hình vào một danh sách card giống nhau.

Phải xác định cấu hình thuộc nhóm nào, ai sử dụng, tác động đến đâu, mức độ rủi ro, điều kiện thay đổi và cách lưu/hoàn tác theo nghiệp vụ đã xác minh.

Bố cục cần phân biệt hợp lý giữa:

- Điều hướng các nhóm cấu hình.
- Phần cấu hình đang chọn.
- Trạng thái hiện tại và giá trị đang chỉnh sửa.
- Hành động lưu, hủy, reset hoặc áp dụng khi nghiệp vụ hỗ trợ.
- Cảnh báo, quyền truy cập và trạng thái hiệu lực khi có bằng chứng.
- Các nhóm cấu hình liên quan và liên kết đến workflow tương ứng.

Không tạo các nút lưu/reset giả nếu chưa có hành vi được triển khai.

## 8.2. System

Không trình bày màn hình vận hành như một đống chỉ số, log, card và nút không phân cấp.

Phân biệt theo mục đích thực tế:

- Trạng thái hệ thống.
- Tình trạng tác vụ và tiến trình.
- Cảnh báo hoặc lỗi.
- Lịch sử hoạt động.
- Cấu hình vận hành.
- Chi tiết một đối tượng hoặc một tác vụ.
- Hành động quản trị được phép.

Chỉ hiển thị số liệu và trạng thái mà hệ thống có thể chứng minh. Mock phải được nhận diện rõ.

## 8.3. Data

Không gom nguồn dữ liệu, dataset, import, mapping, quality, freshness, lineage và lỗi dữ liệu vào một màn hình chung thiếu phân cấp.

Phân biệt các workflow theo Domain/SPEC thực tế. Nếu có quan hệ giữa chúng, dùng liên kết điều hướng theo ngữ cảnh thay vì nhồi tất cả vào cùng một trang.

Khi cần, layout phải thể hiện rõ:

- Nguồn hoặc dataset đang làm việc.
- Phạm vi dữ liệu.
- Trạng thái đồng bộ/import.
- Chất lượng và tính đầy đủ.
- Lỗi và cách xử lý.
- Provenance/lineage.
- Lịch sử và hành động tiếp theo.

Không tự tạo số liệu freshness, trạng thái kết nối hoặc chất lượng dữ liệu.

## 8.4. Formula / Calculation

Không trình bày công thức như một danh sách tên công thức hoặc các card trang trí.

Khi được hỗ trợ bởi Domain và nguồn tài liệu, cần phân biệt:

- Ý nghĩa nghiệp vụ.
- Công thức và biến đầu vào.
- Đơn vị và quy ước.
- Nguồn dữ liệu.
- Điều kiện áp dụng và giới hạn.
- Kết quả tính toán.
- Provenance và phiên bản.
- Trạng thái xác minh của công thức.
- Liên kết tới màn hình hoặc workflow sử dụng công thức.

Không tự bịa công thức tài chính. `uk-damodaran` là nguồn tham khảo ngữ nghĩa tài chính thứ cấp, không thay thế Domain/Architecture của Finora.

## 8.5. Tiêu chuẩn thiết kế chung

- Phân biệt rõ page title, breadcrumb/context, toolbar, filter/query, primary actions, main content và secondary details.
- Không lặp screen ID vào tiêu đề nghiệp vụ nếu không cần thiết.
- Không đặt technical ID như một phần nổi bật của tiêu đề người dùng nếu nó không có giá trị nghiệp vụ.
- Không trộn filter controls, hành động chính và dữ liệu thành một dải công cụ khó hiểu.
- Dùng khoảng trắng, typography, density, alignment và visual hierarchy có chủ đích.
- Bảng tài chính phải ưu tiên khả năng đọc số, đơn vị, căn lề, trạng thái và so sánh.
- Không lạm dụng card, border, badge, icon hoặc màu sắc để thay cho cấu trúc thông tin.
- Không thêm biểu đồ nếu không giúp giải quyết use case.
- Không biến màn hình nghiệp vụ thành dashboard nếu người dùng cần nhập liệu, rà soát hoặc xử lý một workflow cụ thể.

---

# PHẦN 9 — ĐIỀU HƯỚNG CHA–CON, MODAL VÀ CONTEXT CONTRACT

Điều hướng của Finora phải dựa trên quan hệ nghiệp vụ và ngữ cảnh, không chỉ dựa trên danh sách route hoặc `SUBSYSTEM_OWNER`.

Một màn hình có thể:

- Là entry point chính.
- Là màn hình con của một màn khác.
- Là màn con lồng bên trong một màn con khác.
- Được truy cập từ nhiều màn hình qua cross-link.
- Mở dưới dạng page, modal, drawer hoặc một hình thức khác theo SPEC và context contract.
- Nhận params từ màn cha và phải khôi phục ngữ cảnh khi quay lại.

Không giả định mọi màn hình có cùng prefix đều là cùng một cấp trong navigation tree.

Không đưa tất cả child screens vào sidebar chỉ vì chúng có route.

Không ẩn một screen nếu nó thực sự là entry point độc lập theo kiến trúc.

## 9.1. Hợp đồng điều hướng

Khi triển khai một liên kết, phải kiểm tra:

- Screen nguồn và screen đích.
- Quan hệ parent–child hoặc cross-link.
- Params bắt buộc.
- Params được kế thừa.
- Cách mở và đóng.
- Back behavior.
- Context/state restoration.
- Empty/invalid context.
- Quyền truy cập nếu có.
- Điều kiện chuyển trạng thái.

Các trường như `parentScreen`, `isMainEntry`, `navigationRelationship`, `inherits`, `requiredParams` và `restoreOnBack` chỉ được dùng theo cấu trúc thực tế đã tồn tại hoặc được xác minh trong kiến trúc.

## 9.2. Quy tắc xử lý mâu thuẫn PFL

Các log cũ có thể mâu thuẫn về việc PFL-002A/B/C/D/E/F là modal hay page. Không được sao chép nguyên trạng kết luận từ log cũ.

Trước khi sửa luồng PFL-001A → PFL-002A:

1. Đọc SPEC hiện hành của hai màn.
2. Kiểm tra registry và router.
3. Kiểm tra context contract.
4. Kiểm tra component Vue hiện có và cách mở màn.
5. Đối chiếu quan hệ nghiệp vụ.
6. Xác định hành vi đúng theo bằng chứng.
7. Nếu SPEC sai, sửa SPEC và triển khai theo SPEC đã hiệu chỉnh.
8. Nếu các nguồn chính thức vẫn mâu thuẫn, ghi nhận blocker cụ thể và không tự bịa quyết định nghiệp vụ.

Chỉ sau khi xác minh mới quyết định modal, drawer hay page. Không dùng yêu cầu “bắt đầu ở PFL” làm lý do mặc định rằng mọi quan hệ cũ đã đúng.

---

# PHẦN 10 — TƯƠNG TÁC PHẢI HOẠT ĐỘNG THỰC SỰ

Một giao diện đẹp nhưng nút không hoạt động không được coi là hoàn thành.

Kiểm tra và sửa tất cả tương tác trong phạm vi screen, bao gồm khi áp dụng:

- Navigation links.
- Primary/secondary actions.
- Tabs và nested tabs.
- Modal, dialog, drawer.
- Picker, select và dropdown.
- Filters, search, sort và pagination.
- Form validation.
- Submit/save/cancel/reset.
- Table row selection và row actions.
- Expand/collapse.
- Context menu.
- Loading, empty, error và success state.
- Back/close và state restoration.

Mỗi control phải có hành vi xác định. Nếu chức năng chưa được hỗ trợ, không tạo affordance giả để đánh lừa người dùng.

Dùng mock có kiểm soát khi cần cho prototype, nhưng phải:

- Gắn nhãn MOCK.
- Không giả mạo dữ liệu thực.
- Không tuyên bố API/database đã tích hợp nếu chưa có.
- Bảo đảm trạng thái UI và hành vi mô phỏng nhất quán.
- Không ghi đè dữ liệu thật hoặc state dùng chung ngoài ý muốn.

Kiểm tra cả lỗi event handler, lỗi Vue setup, binding sai, stale state, modal đóng sai, filter không ảnh hưởng dữ liệu, tab chỉ đổi màu và form không cập nhật state.

---

# PHẦN 11 — I18N TIẾNG VIỆT VÀ TIẾNG ANH

I18n là tiêu chí chất lượng bắt buộc, không phải phần trang trí cuối cùng.

## 11.1. Nội dung

- Tiếng Việt tự nhiên, ngắn gọn, đúng ngữ cảnh và thuật ngữ tài chính.
- Tiếng Anh tự nhiên theo cách diễn đạt của ứng dụng tài chính.
- Không dịch máy móc hoặc trộn hai ngôn ngữ trong cùng một label.
- Không đưa technical ID vào nhãn nghiệp vụ nếu không cần.
- Không hardcode text trong Vue khi dự án yêu cầu sử dụng i18n.
- Không bỏ sót modal, tooltip, tab, toast, validation, error, empty state, confirmation và nội dung tương tác.

## 11.2. Keys và quy ước

- Tuân thủ quy ước key thực tế của dự án.
- Nếu convention hiện hành yêu cầu dạng tuần tự như `GOV002_1`, không tự chuyển sang key ngữ nghĩa như `GOV002_LOADING`.
- Không tự tạo một convention thứ hai.
- Không đổi tên hàng loạt key mà không kiểm tra toàn bộ reference.
- Không chỉ thêm key để hết lỗi compile; phải kiểm tra nội dung và cách sử dụng.
- Đảm bảo cả hai locale có các key cần thiết.
- Xác minh fallback behavior và các state thực tế.

---

# PHẦN 12 — TYPESCRIPT, COMPONENT VÀ CODE QUALITY

- Tuân thủ convention hiện hành trong repository.
- Xác minh cách đặt tên và tổ chức file trước khi chỉnh sửa.
- Không tự ý chuyển đổi hàng loạt giữa `index.vue` và tên file variant.
- Nếu dự án quy định `index.vue` cho component và suffix theo screen/variant cho TS/CSS, tuân thủ đúng convention đó.
- Khai báo kiểu rõ ràng cho props, state, biến, tham số, giá trị trả về, mock và event.
- Tránh `any`; chỉ dùng khi có lý do cụ thể và được giới hạn rõ.
- Không sử dụng `@ts-ignore` để che lỗi.
- Không sao chép component chỉ để né việc sửa thành phần dùng chung.
- Không tạo generic component phức tạp nếu chỉ một screen cần.
- Không phá vỡ các screen đang dùng chung component.
- Không đưa business logic vào UI nếu kiến trúc hiện tại quy định nó thuộc layer khác.

Mọi thay đổi hạ tầng dùng chung phải xuất phát từ nguyên nhân gốc đã xác minh và phải kiểm tra regression đối với các màn hình bị ảnh hưởng.

---

# PHẦN 13 — DOMAIN EVIDENCE, FINANCIAL SEMANTICS VÀ MOCK

Mọi dữ liệu và quy tắc hiển thị phải có nguồn gốc rõ ràng.

Tuân thủ trạng thái evidence hiện có, gồm các trạng thái như:

- `VERIFIED`
- `DERIVED`
- `FINANCIAL_REFERENCE`
- `MOCK`
- `UNVERIFIED`
- `DOMAIN_GAP`
- `UNKNOWN`

Không coi `DERIVED` hoặc `FINANCIAL_REFERENCE` là bằng chứng rằng một quy tắc đã được Domain của Finora xác nhận.

Đối với công thức, chỉ số, đơn vị, quy tắc định giá, tính toán hiệu suất, rủi ro, dòng tiền hoặc báo cáo:

1. Xác minh nguồn.
2. Xác minh ngữ nghĩa.
3. Xác minh đầu vào và đơn vị.
4. Xác minh điều kiện áp dụng.
5. Phân biệt công thức nghiệp vụ với dữ liệu mẫu.
6. Ghi nhận giới hạn khi chưa đủ bằng chứng.

Không tạo dữ liệu thật giả, số liệu chính xác giả, nguồn dữ liệu giả hoặc kết quả tính toán không có cơ sở.

Nếu không thể hoàn thành một phần do thiếu Domain hoặc API, vẫn hoàn thiện layout và các phần độc lập có thể xác minh. Chỉ đánh dấu blocker cho phần thực sự bị chặn.

---

# PHẦN 14 — VERIFICATION VÀ ĐIỀU KIỆN DONE

Kiểm chứng phải phù hợp với thay đổi vừa thực hiện.

## 14.1. SPEC

Nếu đã sửa SPEC, chạy validator phù hợp và kiểm tra nội dung nghiệp vụ.

Validator pass không đồng nghĩa SPEC đúng Domain.

Nếu SPEC không cần sửa, ghi rõ đã đối chiếu những nguồn nào và vì sao giữ nguyên.

## 14.2. Vue / TypeScript / Build

Chạy các lệnh kiểm tra phù hợp với repository, chẳng hạn:

- TypeScript/Vue typecheck.
- Unit/component tests.
- Build.
- Các test chuyên biệt liên quan đến screen hoặc navigation.

Không tự đoán lệnh nếu repository có script chính thức; hãy đọc package scripts hoặc hướng dẫn hiện có.

## 14.3. Hành vi

Kiểm tra tương tác thực tế bằng test hoặc browser nếu môi trường hỗ trợ.

Phải xác minh hành vi có liên quan đến thay đổi: mở/đóng modal, chuyển route, giữ params, filter, submit, validation, đổi locale và state restoration.

Nếu không thể kiểm thử browser do môi trường không có công cụ phù hợp, nêu rõ giới hạn; không tuyên bố đã kiểm tra trực quan.

## 14.4. Visual verification

Khi có browser hoặc công cụ chụp màn hình phù hợp, kiểm tra các trạng thái quan trọng:

- Default.
- Có dữ liệu.
- Empty.
- Loading.
- Error.
- Modal/drawer nếu có.
- Responsive hoặc viewport quan trọng nếu phạm vi yêu cầu.

Không tuyên bố visual PASS chỉ dựa trên build thành công.

## 14.5. Phân biệt kết quả

Mỗi kết quả phải là một trong các loại phù hợp:

- PASS — có bằng chứng kiểm chứng.
- FAIL — đã kiểm tra và phát hiện lỗi.
- NOT RUN — chưa chạy.
- BLOCKED — không thể thực hiện, nêu nguyên nhân.
- NOT APPLICABLE — không áp dụng cho screen đó, nêu lý do khi cần.

Không dùng một kết quả PASS tổng quát để che việc còn test hoặc kiểm tra quan trọng chưa chạy.

Chỉ đánh dấu một screen là hoàn tất khi các tiêu chí bắt buộc của screen đó đã được thỏa mãn và có bằng chứng.

---

# PHẦN 15 — CÁCH THỰC THI LIÊN TỤC

Sau khi kiểm tra nhanh trạng thái hiện tại và bảo vệ các thay đổi có sẵn:

### Vòng lặp bắt buộc

**Inspect targeted scope → Verify Domain/SPEC → Fix SPEC if needed → Implement Vue → Wire interactions → Verify → Update existing TODO → Next slice**

Không thực hiện toàn bộ dự án theo kiểu audit-only trước rồi chờ một prompt khác mới sửa.

Không yêu cầu người dùng chọn layout thông thường, đặt tên nút hoặc quyết định các chi tiết mà Domain/SPEC và quy tắc thiết kế đã đủ để giải quyết.

Nếu có nhiều cách trình bày hợp lý, chọn cách phù hợp nhất với use case, SDL, accessibility, độ phức tạp và tính nhất quán của ứng dụng.

Nếu một lát cắt quá lớn, chia thành các lát cắt nhỏ có thể triển khai và kiểm chứng, nhưng vẫn phải sửa sản phẩm trong mỗi lát cắt.

Nếu gặp lỗi từ component dùng chung, điều tra nguyên nhân gốc trước khi sửa. Kiểm tra các screen liên quan để tránh regression.

Nếu gặp blocker, ghi chính xác:
- File hoặc contract liên quan.
- Mâu thuẫn hoặc dữ liệu còn thiếu.
- Vì sao chưa thể quyết định an toàn.
- Phần nào vẫn có thể tiếp tục thực hiện.
- Bước xử lý tiếp theo.

Không dùng blocker giả tạo để tránh các quyết định UI thông thường.

---

# PHẦN 16 — BẮT ĐẦU THỰC THI NGAY

Thực hiện theo thứ tự:

1. Xác định repository và phạm vi được phép.
2. Kiểm tra thay đổi hiện tại để tránh ghi đè công việc đang có.
3. Xác định Master TODO và quy ước trạng thái hiện hành.
4. Chỉ kiểm tra đủ số liệu và file liên quan để xác định trạng thái thật; sửa các số liệu mâu thuẫn trong TODO hiện có khi có bằng chứng.
5. Bắt đầu từ lát cắt ưu tiên cao nhất chưa hoàn tất và có thể xử lý an toàn.
6. Với PFL-001A → PFL-002A, xác minh quan hệ modal/page bằng SPEC, registry, router, context contract và code trước khi quyết định.
7. Sửa SPEC khi sai hoặc thiếu.
8. Triển khai Vue ngay sau đó; không kết thúc ở bước lập kế hoạch.
9. Kiểm chứng những thay đổi vừa làm.
10. Cập nhật TODO hiện có.
11. Tiếp tục lát cắt kế tiếp mà không đợi người dùng nhắc lại.

Không cần gửi một báo cáo kiểm kê dài trước khi bắt đầu. Chỉ báo ngay nếu có nguy cơ phá hủy dữ liệu, xung đột thay đổi nghiêm trọng hoặc blocker cần quyền quyết định của người dùng.

---

# PHẦN 17 — BÁO CÁO TIẾN ĐỘ NGẮN, CÓ BẰNG CHỨNG

Không tạo báo cáo riêng cho mỗi màn hình nếu repository đã có nơi theo dõi.

Sau mỗi lát cắt, chỉ cần cập nhật Master TODO hiện có và đưa ra tóm tắt ngắn theo cấu trúc:

- **Screen / slice:** mã màn hình hoặc workflow.
- **SPEC:** file đã sửa, hoặc xác nhận giữ nguyên sau khi kiểm chứng.
- **Prototype:** các file thực sự đã thay đổi và kết quả.
- **Interaction:** hành vi đã kiểm tra.
- **Verification:** lệnh/test thực tế, kết quả và phần chưa chạy.
- **Remaining blocker:** chỉ ghi blocker thật.
- **Next slice:** phần tiếp theo sẽ triển khai.

Không liệt kê file không thay đổi như thể đã sửa. Không đưa kết quả dự kiến thành kết quả thực tế.

Không tạo thêm hàng loạt log, summary, handoff hoặc báo cáo để chứng minh agent đã làm việc. Bằng chứng chính là thay đổi mã nguồn, SPEC đã hiệu chỉnh, test thực tế và trạng thái TODO chính xác.

---

# PHẦN 18 — ĐỊNH NGHĨA HOÀN THÀNH T11

T11 không hoàn tất chỉ vì:

- Đã đọc hết SPEC.
- Đã tạo kế hoạch.
- Đã có Vue file.
- Đã chạy validator.
- Đã build thành công.
- Đã sửa một vài màn hình.
- Đã cập nhật TODO.
- Đã tạo báo cáo PASS.

T11 chỉ được tuyên bố hoàn tất khi toàn bộ phạm vi đã xác định được triển khai và kiểm chứng theo tiêu chí phù hợp; các ngoại lệ hoặc blocker còn lại được nêu rõ, không bị che giấu.

Trong quá trình thực hiện, ưu tiên hoàn thành các lát cắt có bằng chứng thay vì đánh dấu hàng loạt trạng thái giả.

**MỆNH LỆNH CUỐI CÙNG**

Hãy làm việc như một kỹ sư đang trực tiếp chịu trách nhiệm nâng cấp sản phẩm Finora, không phải một agent chỉ tổng hợp tài liệu.

Đọc đủ để quyết định đúng. Sửa SPEC khi cần. Sửa Vue khi cần. Làm cho tương tác hoạt động. Kiểm chứng bằng bằng chứng. Cập nhật đúng một Master TODO. Sau đó tiếp tục.

**Không dừng ở báo cáo. Không dừng ở kế hoạch. Không yêu cầu người dùng lặp lại các yêu cầu đã có. Hãy bắt đầu triển khai ngay và tiếp tục cho đến khi hết phạm vi có thể thực hiện an toàn trong phiên làm việc.**
