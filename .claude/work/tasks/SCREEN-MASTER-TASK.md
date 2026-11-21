# FINORA — UNIFIED MASTER TASK
# CLAUDE SYSTEM RESTRUCTURING + DOMAIN-DRIVEN BUSINESS & SCREEN ARCHITECTURE RECONSTRUCTION

> **Unified document (2026-11-12):** Hợp nhất `master-audit-task.md` (UNIFIED CLAUDE SYSTEM RESTRUCTURING & FULL PROJECT EXECUTION MASTER PROMPT) vào file này. Toàn bộ nội dung meta (tái cấu trúc hệ thống Claude, Project State System, token economy, thứ tự ưu tiên xung đột, triển khai thực tế Backend/Frontend) nằm ở **PART 0**. File `master-audit-task.md` đã được thay bằng redirect stub trỏ về đây.
>
> **Execution sequence (thống nhất):** RESTRUCTURE CLAUDE SYSTEM → PROJECT EXECUTION FRAMEWORK → KNOWLEDGE RESEARCH → DDD & DOMAIN RESEARCH → SCREEN SPECIFICATION → DOMAIN ARCHITECTURE → FULL-STACK IMPLEMENTATION → INTEGRATION → VALIDATION → CONTINUOUS IMPROVEMENT.

**Task ID:** FINORA-DDD-SCREEN-MASTER-001 (unified)  
**Priority:** CRITICAL  
**Execution Agent:** Claude Code — Direct Repository Execution  
**Project:** Finora  
**Nature:** Full Domain, Business, Data, Calculation, Analytics, Information Architecture and Screen Reconstruction  
**Primary Scope:** Research, Audit, Domain Reconstruction, Business Architecture, Screen Architecture, Prototype Reconstruction, Interaction and Validation.

---

# PART I — MASTER MISSION

## 1. Mục tiêu tối thượng

Thực hiện tái kiến trúc toàn diện hệ thống nghiệp vụ và màn hình Finora.

Đây không phải nhiệm vụ làm đẹp giao diện, thay CSS, đổi component hoặc cải thiện prototype cũ.

Prototype hiện tại đã thất bại về cấu trúc và cách tổ chức trải nghiệm nghiệp vụ. Vì vậy, không được mặc định bất kỳ cấu trúc cũ nào là đúng chỉ vì nó đã tồn tại hoặc đã được triển khai.

Mục tiêu là xây dựng lại nền tảng kiến trúc có khả năng phát triển thành một hệ thống quản trị, phân tích và hỗ trợ ra quyết định tài chính chuyên nghiệp.

Toàn bộ công việc phải được xây dựng từ bản chất của nghiệp vụ tài chính và tuân thủ chuỗi kiến trúc:

**DOMAIN → SUBDOMAIN → BOUNDED CONTEXT → BUSINESS CAPABILITY → BUSINESS PROCESS → ENTITY & RELATIONSHIP → BUSINESS RULE → DATA → CALCULATION → ANALYTICS → SCREEN → INTERACTION → DECISION.**

Đây là chuỗi truy xuất bắt buộc.

Không được đảo ngược thứ tự này.

Không được thiết kế UI trước rồi tìm cách gắn nghiệp vụ vào sau.

Không được lấy component, route, database table hoặc cấu trúc prototype làm căn cứ duy nhất để xác định Domain.

Mọi màn hình, bảng, biểu đồ, chỉ số, biểu mẫu, setting, modal và thao tác đều phải có lý do nghiệp vụ rõ ràng.

## 2. Product vision

Finora phải hướng tới một hệ thống quản trị, phân tích và hỗ trợ ra quyết định tài chính, không phải một ứng dụng CRUD thông thường hoặc một tập hợp dashboard.

Các năng lực sản phẩm cần được nghiên cứu và xác minh gồm:

- Financial Asset and Wealth Management.
- Investment Policy and Planning.
- Portfolio Construction and Management.
- Asset Allocation.
- Investment Research.
- Security Analysis and Valuation.
- Performance Measurement and Attribution.
- Risk Management.
- Quantitative and Statistical Analysis.
- Financial Modeling.
- Scenario and Sensitivity Analysis.
- Capital Allocation and Optimization.
- Trading and Execution, nếu thuộc phạm vi sản phẩm.
- Financial Reporting and Governance.

Đây là danh mục định hướng nghiên cứu, không phải chỉ thị triển khai tất cả.

Claude phải xác định năng lực nào thực sự thuộc phạm vi Finora, năng lực nào đã có Domain và backend hỗ trợ, năng lực nào mới chỉ là định hướng, và năng lực nào chưa có căn cứ.

## 3. Nguyên tắc chất lượng tối cao

1. Domain correctness trước UI aesthetics.
2. Business correctness trước technical convenience.
3. Financial correctness trước visual simplicity.
4. Data provenance trước việc hiển thị số liệu.
5. End-to-end workflow trước việc tạo các màn hình độc lập.
6. Explicit ownership trước việc tái sử dụng tùy tiện.
7. Evidence-based decisions trước suy đoán.
8. Consistency trước việc mỗi màn hình tự định nghĩa logic.
9. Functional interaction trước prototype chỉ có hình thức.
10. Maintainability and extensibility trước giải pháp vá lỗi ngắn hạn.

---

# PART 0 — UNIFIED EXECUTION FRAMEWORK & CLAUDE SYSTEM RESTRUCTURING (PRE-PHASE)

> Nguồn: `master-audit-task.md` — UNIFIED CLAUDE SYSTEM RESTRUCTURING & FULL PROJECT EXECUTION MASTER PROMPT.
> Đây là **công việc đầu tiên và bắt buộc**, thực hiện TRƯỚC PART I–XX.
> Không được bắt đầu nghiên cứu/phát triển Finora theo quy trình mới khi hệ thống vận hành Claude còn chứa quy tắc xung đột nghiêm trọng. Nhưng cũng không được kéo dài thành audit vô hạn.

## 0.1 Mệnh lệnh tổng thể & thứ tự thực thi hợp nhất

Đây là **một nhiệm vụ thống nhất, một quy trình xuyên suốt**, không phải hai dự án độc lập. Trình tự bắt buộc:

**TÁI CẤU TRÚC HỆ THỐNG CLAUDE → PROJECT EXECUTION FRAMEWORK → KNOWLEDGE RESEARCH → DDD & DOMAIN RESEARCH → SCREEN SPECIFICATION → DOMAIN ARCHITECTURE → FULL-STACK IMPLEMENTATION → INTEGRATION → VALIDATION → CONTINUOUS IMPROVEMENT.**

Không được chỉ phân tích, kiểm kê hoặc đề xuất. Phải trực tiếp thực hiện những thay đổi cần thiết trong phạm vi được phép, tạo ra sản phẩm thực tế, chạy kiểm thử và cập nhật trạng thái dự án.

Mục tiêu cuối cùng không phải tạo ra bộ tài liệu đẹp, mà là xây dựng hệ thống làm việc đủ tốt để Claude có thể phát triển Finora một cách nhất quán, có kiểm soát, không lặp lại nghiên cứu, không xung đột quy tắc và không làm sai nghiệp vụ tài chính.

## 0.2 Cấu trúc repository & mục tiêu kiến trúc

| Thành phần | Vai trò |
|---|---|
| `.claude/` | Hệ thống vận hành Claude: rules, agents, skills, commands, workflows, knowledge và project state |
| `.claude/screens/` | Không gian nghiên cứu, phân tích nghiệp vụ, thiết kế và đặc tả màn hình |
| `.claude/screens/prototype/` | Môi trường prototype tham khảo thiết kế (không phải sản phẩm trung gian bắt buộc) |
| `uk.fn/` | Hệ thống ứng dụng Finora thực tế (Backend + Frontend) |
| `uk.fn/fn.web/` | Frontend thực tế của ứng dụng |
| `uk.vue/` | Hệ thống Vue / shared UI components |
| `uk.core/` | Core logic và các thành phần dùng chung |

Lưu ý bắt buộc:

- `uk.fn` đã có kiến trúc Context riêng; `uk.fn/fn.web` đã là một dự án Frontend có cấu trúc đáng kể.
- Không mặc định kiến trúc Context hiện tại sai hoặc cần viết lại. Phải nghiên cứu, xác định và sử dụng đúng kiến trúc hiện hữu trước khi quyết định thay đổi.
- Không chuyển nguyên trạng prototype sang `uk.fn`.
- Không tạo thêm Backend song song cho prototype.
- Không xây dựng thêm kiến trúc ứng dụng độc lập chỉ để phục vụ prototype.

**Mục tiêu kiến trúc:** phát triển Finora trực tiếp trên Backend `uk.fn`, Frontend `uk.fn/fn.web`, Shared UI `uk.vue`, Shared Core `uk.core`. Dùng `.claude/screens` để nghiên cứu nghiệp vụ, xác định Domain, thiết kế trải nghiệm, lập SPEC và kiểm chứng logic; sau đó triển khai lại đúng cách trong kiến trúc ứng dụng thực tế.

## 0.3 Nguyên tắc bảo vệ hệ thống

- Không tự ý sửa global Claude settings.
- Không ảnh hưởng đến các dự án khác.
- Không xóa sách, tài liệu nguồn, dữ liệu nghiên cứu gốc hoặc tài sản của người dùng.
- Không xóa source code sản phẩm chỉ vì cho rằng nó không còn cần thiết.
- Trước khi xóa file cấu hình hoặc workflow, phải kiểm tra references, dependencies và khả năng đang được sử dụng.
- Những thay đổi có rủi ro phải có Git checkpoint hoặc bản sao phục hồi phù hợp.
- Không ghi đè các thay đổi chưa commit của người dùng.
- Không tùy tiện thay đổi database, production data hoặc môi trường triển khai.
- Được phép chủ động tái cấu trúc, hợp nhất và xóa những thành phần vận hành Claude thực sự lỗi thời, trùng lặp hoặc không còn được sử dụng — sau khi xác minh.

> Evidence taxonomy: xem §8. Architecture chain (Domain → … → Screen): xem §1. Production governance: xem §6 — chỉ promotion khi người dùng đưa ra chính xác chỉ thị `OK PROMOTE TO PRODUCTION`.

## 0.4 PHASE 0 — Tái cấu trúc toàn bộ hệ thống Claude

Đây là công việc đầu tiên và bắt buộc, thực hiện trước mọi thứ khác.

### A1. Kiểm kê toàn bộ hệ thống

Kiểm tra các thành phần hiện có trong `.claude/`, bao gồm nhưng không giới hạn: Rules · Knowledge · Concepts · References · Agents · Skills · Commands · Hooks · Workflows · Tasks · Project prompts · Launch configuration · các file chỉ dẫn Claude ở các cấp độ liên quan · các hệ thống trạng thái và checkpoint hiện có.

Đồng thời kiểm tra các file chỉ dẫn tại repository root và khu vực liên quan: `CLAUDE.md` · `AGENTS.md` · `LAW.md` · các file governance · Domain documentation · Architecture documentation · các tài liệu quy định phạm vi và quy trình phát triển.

Không được chỉ nhìn tên file để kết luận chức năng. Phải đọc nội dung và xác định vai trò thực tế.

### A2. Xây dựng bản đồ phụ thuộc

Xác định: (1) file nào được Claude tự động nạp; (2) file nào được tham chiếu bởi file khác; (3) agent nào sử dụng skill nào; (4) command nào kích hoạt workflow nào; (5) workflow nào phụ thuộc task nào; (6) knowledge nào là nguồn nghiệp vụ; (7) rule nào có hiệu lực cao hơn; (8) có bao nhiêu nguồn trạng thái dự án; (9) có các workflow cùng làm một công việc không; (10) có những prompt cũ nào tiếp tục kích hoạt quy trình đã lỗi thời.

Phải xác định được luồng hoạt động thực tế, không chỉ lập danh sách file.

### A3. Phân loại và xử lý

Mỗi thành phần được phân loại:

| Classification | Cách xử lý |
|---|---|
| CORE_RULE | Giữ và chuẩn hóa |
| PROJECT_RULE | Giữ nếu còn phù hợp |
| WORKFLOW_RULE | Hợp nhất và chuẩn hóa |
| SKILL_GUIDANCE | Giữ nếu có chức năng rõ ràng |
| DUPLICATE | Hợp nhất hoặc xóa |
| CONFLICTED | Giải quyết xung đột |
| OBSOLETE | Xóa sau khi xác minh |
| UNUSED | Xác minh trước khi xóa |
| HISTORICAL | Chỉ giữ nếu cần truy xuất lịch sử |
| UNKNOWN | Điều tra trước khi quyết định |

Không được giữ mọi thứ chỉ vì sợ xóa nhầm. Cũng không được xóa hàng loạt chỉ vì muốn làm gọn thư mục. Nguyên tắc: **Preserve valuable knowledge, eliminate redundant instructions, consolidate operational logic.**

### A4. Thiết kế lại hệ thống rules

Mục tiêu là chỉ có một nguồn quy tắc có thẩm quyền cho mỗi vấn đề. Phải giải quyết: nhiều file cùng định nghĩa một quy tắc; rules xung đột; rules cũ không còn phù hợp kiến trúc; rules chỉ mô tả ý tưởng nhưng không có cách thực thi; rules buộc Claude phải audit lại cùng một vấn đề trong mọi phiên; rules khiến Claude phải đọc lại toàn bộ tài liệu không cần thiết; rules tạo ra những vòng lặp kiểm tra và báo cáo.

Mỗi rule phải có: Mục đích · Phạm vi · Mức độ ưu tiên · Nguồn thẩm quyền · Điều kiện áp dụng · Cách xác minh · Quan hệ với các rule khác.

Không tạo rule mới nếu đã có rule tương đương.

### A5. Thiết kế lại Agents, Skills, Commands và Workflows

Mỗi thành phần phải có chức năng riêng biệt.

- **Agents:** chỉ tạo agent khi có một trách nhiệm chuyên môn độc lập, có đầu vào, đầu ra và giới hạn rõ ràng. Không tạo nhiều agent cùng nghiên cứu Domain, cùng kiểm tra SPEC hoặc cùng đánh giá một vấn đề.
- **Skills:** skill phải chứa năng lực chuyên môn hoặc quy trình tái sử dụng được. Không dùng skill để nhân bản nội dung của rules hoặc knowledge.
- **Commands:** command phải kích hoạt một hành động cụ thể. Không tạo command chỉ để mở một tài liệu hoặc chạy một vòng audit không cần thiết.
- **Workflows:** workflow phải mô tả luồng công việc thực sự. Phải loại bỏ những workflow trùng nhau; lặp lại cùng một bước; tạo tài liệu nhưng không tạo kết quả thực tế; bắt đầu lại toàn bộ quá trình khi chỉ một phần nhỏ thay đổi; không có điều kiện kết thúc; không có đầu ra kiểm chứng được.

### A6. Thiết lập Project State System

Xây dựng một hệ thống trạng thái thống nhất để Claude có thể tiếp tục công việc giữa nhiều phiên mà không phải nghiên cứu lại từ đầu. Kiểm tra và tái sử dụng các thành phần hiện có trước khi tạo mới. Nếu thiếu, xây dựng cấu trúc tương đương với:

- `CURRENT.md` — trạng thái hiện tại.
- `TASKS.json` — danh sách công việc và dependencies.
- `DECISIONS.md` — quyết định đã được xác nhận.
- `SCREEN_REGISTRY.json` — danh mục màn hình.
- `DOMAIN_INDEX.json` — chỉ mục Domain.
- `QUALITY_EVIDENCE.json` — bằng chứng chất lượng.
- `KNOWLEDGE_INDEX.json` — chỉ mục tri thức.
- `CHANGELOG.md` — lịch sử thay đổi quan trọng.

Không bắt buộc phải dùng đúng tên file trên nếu cấu trúc hiện tại đã có giải pháp tốt hơn (ví dụ `.claude/work/STATUS.md` + `CHECKPOINT.md` + `evidence/` đang là SoT của dự án này).

Project State System phải cho phép Claude biết: dự án đang ở đâu; công việc nào đã hoàn thành / đang thực hiện / bị chặn; vì sao bị chặn; những quyết định nào không được tự ý thay đổi; những nguồn nào đã được nghiên cứu; những kết luận nào đã có bằng chứng; công việc tiếp theo là gì.

Không được tạo nhiều nguồn trạng thái cạnh tranh nhau.

### A7. Thiết kế cơ chế chống lặp và chống audit loop

Đây là yêu cầu đặc biệt quan trọng. Claude không được dành phần lớn thời gian để liên tục kiểm tra, lập báo cáo và đề xuất mà không thực hiện thay đổi. Áp dụng quy trình:

1. Kiểm tra trạng thái hiện tại.
2. Xác định chính xác công việc còn thiếu.
3. Chỉ đọc những nguồn cần thiết.
4. Thực hiện thay đổi.
5. Kiểm thử.
6. Cập nhật trạng thái và bằng chứng.
7. Chuyển sang công việc tiếp theo.

Chỉ được quay lại bước nghiên cứu khi có thông tin mới, lỗi mới hoặc dependency mới làm thay đổi quyết định. Không được lặp lại một audit nếu không có lý do kỹ thuật cụ thể.

Mỗi task phải có: Objective · Input · Dependency · Expected output · Acceptance criteria · Verification method · Current status.

Không được đánh dấu hoàn thành chỉ vì đã tạo tài liệu.

### A8. Thực hiện tái cấu trúc

Sau khi đã xác định được phạm vi và dependency: hợp nhất rules · sửa nội dung xung đột · xóa các thành phần lỗi thời đã xác minh · hợp nhất workflows · loại bỏ task và prompt trùng lặp · tổ chức lại knowledge · chuẩn hóa agents, skills và commands · xây dựng hoặc sửa Project State System · cập nhật các file chỉ dẫn gốc · cập nhật các liên kết và references sau khi di chuyển hoặc xóa file.

Phải trực tiếp chỉnh sửa các file. Không được chỉ đưa ra danh sách những việc người dùng cần tự làm.

### A9. Kiểm thử hệ thống Claude sau tái cấu trúc

Kiểm tra: không còn references hỏng · không còn workflow gọi đến file đã xóa · không còn rule xung đột chưa giải quyết · không có nhiều nguồn trạng thái cùng quyền quyết định · không có prompt cũ kích hoạt quy trình lỗi thời · các workflow chính có thể được thực hiện · Claude có thể khôi phục trạng thái công việc từ Project State System · không phải đọc lại toàn bộ kho tài liệu trong mỗi phiên.

Tạo báo cáo thay đổi ngắn gọn, tập trung vào kết quả thực tế.

**Kết thúc Phase 0 bằng một hệ thống Claude đã được sửa đổi và kiểm chứng, không phải một bản audit.**

## 0.5 Tiết kiệm token & duy trì tri thức

Claude phải hoạt động như một hệ thống phát triển phần mềm có bộ nhớ dự án, không phải một phiên hội thoại bắt đầu lại từ đầu. Bắt buộc:

1. Đọc Project State trước khi bắt đầu task.
2. Chỉ đọc tài liệu liên quan đến task.
3. Không đọc lại toàn bộ sách đã được nghiên cứu.
4. Không tạo lại tài liệu đã tồn tại và còn chính xác.
5. Không audit lại nội dung đã được xác minh nếu không có thay đổi.
6. Lưu kết quả nghiên cứu có thể tái sử dụng.
7. Duy trì liên kết giữa nguồn và kết luận.
8. Duy trì lịch sử quyết định.
9. Ghi lại lý do một task bị chặn.
10. Khi tiếp tục phiên mới, khôi phục trạng thái từ Project State.

Mọi kết luận quan trọng phải truy xuất được nguồn gốc. Không được để việc nghiên cứu trở thành quá trình đọc sách lặp lại, tiêu tốn token nhưng không tích lũy tri thức.

## 0.6 Thứ tự ưu tiên khi có xung đột

Khi phát hiện các tài liệu hoặc quy tắc không thống nhất, xử lý theo thứ tự:

1. Chỉ thị trực tiếp mới nhất của người dùng.
2. Các giới hạn an toàn và governance đã được người dùng xác lập.
3. Source code và hành vi thực tế đã xác minh.
4. Tài liệu Domain và Architecture có thẩm quyền.
5. Các quyết định kiến trúc đã được xác nhận.
6. Project SPEC đã được phê duyệt.
7. Knowledge và nghiên cứu chuyên ngành.
8. Prototype và tài liệu tham khảo.
9. Các giả định hoặc đề xuất chưa xác minh.

Không được lấy một tài liệu cũ làm căn cứ phủ định source code mới đã được xác minh. Không được lấy prototype làm căn cứ phủ định nghiệp vụ. Không được lấy sách tham khảo làm căn cứ tự tạo business rule. Nếu xung đột không thể giải quyết bằng bằng chứng, ghi nhận thành decision/blocker thay vì tự chọn một phương án.

## 0.7 Cách làm việc — Action over Audit

Claude **không được**: chỉ đọc rồi báo cáo; chỉ đề xuất rồi chờ; lặp lại audit; tạo nhiều bản kế hoạch giống nhau; tạo tài liệu không có tác dụng thực tế; chỉ hoàn thành một phần mang tính hình thức; dừng sau khi tái cấu trúc `.claude`; dừng sau khi nghiên cứu sách; dừng sau khi tạo SPEC; dừng sau khi hoàn thành prototype; tuyên bố hoàn thành khi Backend và Frontend chưa tích hợp.

Với mỗi vấn đề: (1) xác định vấn đề → (2) tìm bằng chứng → (3) quyết định phương án → (4) thực hiện → (5) kiểm thử → (6) ghi nhận → (7) tiếp tục. Nếu có thể giải quyết trực tiếp, hãy giải quyết trực tiếp. Nếu có nhiều phương án, chọn phương án ít rủi ro nhất, phù hợp kiến trúc hiện tại và có thể kiểm chứng. Chỉ yêu cầu người dùng quyết định khi đó là vấn đề nghiệp vụ, sản phẩm hoặc governance mà không thể suy ra một cách có trách nhiệm.

**Quản lý thay đổi:** trước khi sửa đổi lớn — kiểm tra Git status, xác định thay đổi chưa commit, không ghi đè công việc người dùng, tạo checkpoint phù hợp, giới hạn phạm vi sửa đổi, kiểm tra references sau khi di chuyển/xóa. Sau khi sửa — chạy kiểm tra phù hợp, kiểm tra diff, ghi nhận file thay đổi, cập nhật Project State. Không được tạo một đợt thay đổi quá lớn mà không có checkpoint.

## 0.8 Bản đồ Giai đoạn (master-audit A–G) ↔ Phase (SCREEN-MASTER P1–P15)

| Giai đoạn | Nội dung | Phase tương ứng |
|---|---|---|
| **A** | Tái cấu trúc hệ thống Claude | **Phase 0** (PART 0) |
| **B** | Knowledge research + DDD foundation + Domain/Entity research | P1–P2 (Forensic Audit → Domain/DDD Reconstruction) |
| **C** | Re-research & design toàn bộ screens + chuẩn hóa SPEC | P6–P9 (Screen Architecture → Screen Specifications) |
| **D** | Domain architecture & Context Map | P2–P5 (Domain → Business → Data/Calc → Analytics) |
| **E** | Triển khai thực tế Backend/Frontend | P11–P13 + §0.9 (post-prototype) |
| **F** | Xử lý prototype | P11 (Prototype Reconstruction) |
| **G** | Kiểm thử & xác minh | P14 (Validation & Testing) |

Chi tiết từng Phase: xem §52.

## 0.9 Triển khai thực tế Backend/Frontend (post-prototype — Giai đoạn E)

Sau khi prototype và kiến trúc được xác minh (PART XIII), chuyển sang triển khai thực tế trên `uk.fn` / `uk.fn/fn.web` / `uk.vue` / `uk.core`. Đây là giai đoạn tạo ra sản phẩm. Không được dừng ở SPEC, prototype hoặc tài liệu kiến trúc.

**E1. Nguyên tắc triển khai.** Mỗi màn hình phải được triển khai theo vertical slice: **Domain Logic → Backend → Data → API / Application Layer → Frontend → Integration → Tests.** Không chỉ hoàn thiện Frontend rồi giả định Backend bổ sung sau. Không tạo API stub chỉ để giao diện chạy. Không dùng dữ liệu MOCK để tuyên bố đã hoàn thiện chức năng production.

**E2. Backend.** Kiểm tra Backend hiện có trong `uk.fn`, xác định: Context architecture · Domain model · Application services · Infrastructure · Persistence · Repositories · API · Authentication · Authorization · Validation · Error handling · Transactions · Events · Background processing (nếu có). Triển khai theo kiến trúc thực tế của dự án. Không tự tạo thêm Backend song song. Không tự giả định schema hoặc API. Nếu cần thay đổi database: (1) xác định lý do → (2) xác định ảnh hưởng → (3) tạo migration phù hợp → (4) kiểm tra tương thích → (5) kiểm thử migration → (6) không làm mất dữ liệu hiện có.

**E3. Frontend.** Triển khai trực tiếp trong `uk.fn/fn.web`, sử dụng kiến trúc Frontend thực tế hiện có. Kiểm tra: Context integration · Routing · Navigation · State management · API integration · Shared components · Form architecture · Data tables · Validation · Error handling · Loading and empty states · Localization · Responsive behavior. Không chuyển nguyên prototype thành mã production. Chỉ sử dụng prototype như tài liệu tham khảo cho những phần còn giá trị.

**E4. Shared UI và Core.** Sử dụng `uk.vue` cho các thành phần UI dùng chung, `uk.core` cho logic hoặc abstraction dùng chung phù hợp. Không đưa nghiệp vụ đặc thù của một Domain vào shared layer chỉ vì muốn tái sử dụng. Không tạo abstraction quá sớm. Chỉ chia sẻ khi có sự tương đồng thực chất về trách nhiệm và ngữ nghĩa.

**E5. Triển khai theo dependency graph.** Không nhất thiết triển khai theo thứ tự màn hình. Phải ưu tiên theo dependency graph: Core Domain → Entities → Data dependencies → Calculation dependencies → Application services → API → Screens → Analytics → Integrations. Một thành phần dùng chung phải được kiểm chứng trước khi nhiều màn hình phụ thuộc vào nó. Mỗi vertical slice phải hoàn thiện đến mức có thể kiểm thử thực tế.

## 0.10 Kết quả cuối cùng phải đạt

- **Claude Operating System:** một hệ thống gọn, thống nhất, có khả năng nạp đúng rules, chọn đúng agent và skill, thực hiện đúng workflow, không lặp lại công việc, không tạo nhiều nguồn quy tắc cạnh tranh, khôi phục trạng thái dự án, quản lý task theo dependency, tích lũy tri thức qua nhiều phiên, thực hiện công việc thay vì chỉ lập báo cáo.
- **Finora Knowledge & Domain Foundation:** kho sách và tài liệu có chỉ mục; kiến thức tài chính có nguồn gốc; DDD Foundation; Domain Map; Entity Model; Context Map; Data/Calculation/Analytics ownership; knowledge gaps được quản lý.
- **Finora Screen System:** Screen Registry chính xác; SPEC có nghiệp vụ thực tế; Domain/Entity/Data/Calculation/Analytics mapping; UI states; acceptance criteria; liên kết rõ ràng với Backend và Frontend.
- **Finora Application:** triển khai trực tiếp trên `uk.fn` / `uk.fn/fn.web` / `uk.vue` / `uk.core`, các chức năng hoàn chỉnh theo vertical slice, có Backend, Frontend, business logic, data integration và kiểm thử. Không lấy số lượng màn hình đã tạo làm thước đo duy nhất — chất lượng nghiệp vụ, tính đúng đắn của dữ liệu, tính đúng đắn của phép tính và khả năng hoạt động thực tế mới là tiêu chí quyết định.

---

# PART II — PROJECT GOVERNANCE & HARD CONSTRAINTS

## 4. Repository scope

Các khu vực dự án cần nhận diện và tuân thủ:

- `.claude/screens`: khu vực nghiên cứu, SPEC, kiến trúc và prototype được phép làm việc theo phạm vi được phê duyệt.
- `.claude/screens/prototype`: prototype hiện tại cần kiểm toán.
- `uk.vue`: shared UI components.
- `uk.core`: core.
- `uk.fn`: production target.

Claude phải kiểm tra repository thực tế trước khi đưa ra kết luận về cấu trúc, trạng thái hoặc quyền chỉnh sửa.

## 5. Source of truth

Trước khi làm bất cứ thay đổi nào, đọc và tuân thủ các nguồn chuẩn hiện hành:

- `LAW.md`.
- `AGENTS.md` và toàn bộ instruction files có hiệu lực.
- DOMAIN documentation.
- ARCHITECTURE documentation.
- `uk-damodaran` semantics.
- `uk-design`.
- SDL-A đến SDL-I.
- R01 đến R47.
- Các SPEC hiện hành.
- Entity, Data, Calculation và Analytics definitions.
- Các quyết định kiến trúc đã được phê duyệt.
- Các quy định về testing, localization, security và governance.

Không được tạo một hệ thống quy tắc mới mâu thuẫn với nguồn chuẩn.

Nếu tài liệu xung đột:

1. Xác định chính xác nội dung xung đột.
2. Xác định nguồn, thời điểm, phạm vi và mức độ hiệu lực.
3. Kiểm tra thứ tự ưu tiên theo `LAW.md` và governance.
4. Đánh giá ảnh hưởng đến Domain, Entity, Data, Calculation, Workflow và Screen.
5. Lập phương án giải quyết.
6. Không tự ý xóa hoặc ghi đè quy tắc có hiệu lực.

Không được coi một rule đang có trong code là đúng chỉ vì nó đã được triển khai.

Không được coi một tài liệu cũ là đúng chỉ vì nó có tên chính thức.

Phải phân biệt source of truth, implementation, historical decision, proposal và reference.

## 6. Hard restrictions

Các quy tắc sau là bắt buộc:

- Giai đoạn đầu chỉ thực hiện Phase A — Forensic Audit.
- Không code UI mới trong Phase A.
- Không sửa prototype trong Phase A.
- Không xóa file trong Phase A.
- Không chỉnh sửa `uk.fn`.
- Không triển khai production.
- Không promote prototype thành production.
- Không thay đổi `uk.core` hoặc `uk.vue` khi chưa có change plan và quyền phù hợp.
- Không thực hiện destructive operations trước khi có inventory, dependency analysis, backup và change plan.
- Không xóa nguồn chuẩn hoặc lịch sử kiến trúc.
- Không tạo API, schema, Entity, business rule, financial formula hoặc backend contract bằng suy đoán.

Chỉ được promotion khi người dùng nói chính xác:

**OK PROMOTE TO PRODUCTION**

## 7. Execution mode

Claude Code phải trực tiếp thực hiện công việc trong repository.

Không chuyển nhiệm vụ thành hướng dẫn để người dùng tự làm.

Không bàn giao cho Kilo.

Không chỉ viết kế hoạch rồi tuyên bố hoàn thành.

Phải làm theo từng Phase, có deliverables, evidence, checkpoint và báo cáo.

Không tự động chuyển Phase khi chưa đạt Gate hoặc chưa có phê duyệt cần thiết.

---

# PART III — EVIDENCE, RESEARCH & KNOWLEDGE GOVERNANCE

## 8. Evidence taxonomy

Mọi phát hiện, định nghĩa, quy tắc, công thức và đề xuất phải sử dụng đúng phân loại:

| Status | Ý nghĩa |
|---|---|
| VERIFIED | Được xác minh bằng nguồn chuẩn hoặc bằng chứng đáng tin cậy |
| DERIVED | Suy luận có căn cứ, có thể truy xuất các tiền đề |
| FINANCIAL_REFERENCE | Tham khảo từ lý thuyết, sách hoặc chuẩn tài chính bên ngoài |
| MOCK | Dữ liệu hoặc hành vi mô phỏng |
| UNVERIFIED | Có thông tin nhưng chưa kiểm chứng |
| DOMAIN_GAP | Thiếu định nghĩa hoặc mô hình nghiệp vụ |
| UNKNOWN | Chưa xác định được |

Không được nâng cấp trạng thái evidence chỉ để làm đẹp báo cáo.

Không được trộn Financial Reference với Finora Business Rule.

Không được dùng tài liệu tham khảo bên ngoài để tự động thay thế Domain definitions của dự án.

## 9. External financial research

Khi cần nghiên cứu nghiệp vụ và chuẩn chuyên ngành, ưu tiên:

- Sách và tài liệu chuyên ngành đầu tư, tài chính, portfolio management, valuation, risk và quantitative finance.
- CFA Institute materials.
- GIPS Standards, khi phạm vi đo lường hiệu suất yêu cầu.
- Tài liệu chính thức của các tổ chức và nhà cung cấp dữ liệu.
- Bloomberg, FactSet, Morningstar Direct, MSCI và các hệ thống chuyên nghiệp tương đương.
- Các tài liệu học thuật và nghiên cứu có thể kiểm chứng.

Phải phân biệt rõ:

1. Financial Theory.
2. Industry Practice.
3. External Standard.
4. Product-specific behavior.
5. Finora Business Requirement.
6. Existing Finora Implementation.

Mỗi đề xuất nghiên cứu phải ghi nguồn, nội dung tham khảo, phạm vi áp dụng, giả định và giới hạn.

Không sao chép giao diện sản phẩm khác một cách máy móc.

Không biến một thông lệ phổ biến thành business rule của Finora nếu chưa được xác nhận.

---

# PART IV — DOMAIN-DRIVEN DESIGN RECONSTRUCTION

## 10. DDD là nền tảng kiến trúc bắt buộc

Không sử dụng DDD như một nhãn gọi tên.

Claude phải áp dụng cả Strategic DDD và Tactical DDD ở mức phù hợp với tài liệu, kiến trúc và độ phức tạp thực tế.

Không ép hệ thống vào một mô hình DDD hình thức nếu không có căn cứ. Nhưng cũng không được bỏ qua các khái niệm cốt lõi khi chúng cần thiết để giải quyết vấn đề ownership, boundary, consistency và business complexity.

## 11. Strategic DDD

### 11.1. Domain and Subdomain

Xác định:

- Core Domain.
- Supporting Subdomains.
- Generic Subdomains.
- Domain boundaries.
- Business capabilities.
- Domain dependencies.
- Strategic importance.
- Business complexity.
- Ownership.

Phải giải thích vì sao một capability thuộc Domain hoặc Subdomain tương ứng.

Không xác định Domain chỉ dựa trên tên module, tên folder, route hoặc `SUBSYSTEM_OWNER`.

### 11.2. Bounded Context

Với mỗi Bounded Context, phải xác định:

- Context ID.
- Context name.
- Business purpose.
- Domain ownership.
- Responsibility.
- Ubiquitous Language.
- Entities.
- Value Objects.
- Aggregates.
- Domain Services.
- Domain Events.
- Commands and Queries.
- Invariants.
- Data ownership.
- External dependencies.
- Upstream and downstream contexts.
- Integration contracts.
- Screens and workflows served.

Một Bounded Context phải có ranh giới trách nhiệm rõ ràng.

Không để một Context vừa sở hữu một khái niệm nghiệp vụ, vừa bị nhiều Context khác tự ý định nghĩa lại.

### 11.3. Context Map

Lập Context Map thể hiện:

- Các Bounded Context.
- Mối quan hệ giữa chúng.
- Upstream/Downstream.
- Shared Kernel, nếu có căn cứ.
- Customer/Supplier, nếu phù hợp.
- Conformist, nếu phù hợp.
- Anti-Corruption Layer, khi cần bảo vệ Domain khỏi mô hình bên ngoài.
- Published Language hoặc integration contract, nếu thực tế có.

Không tạo quan hệ chỉ để hoàn thiện sơ đồ.

Mọi dependency phải có lý do nghiệp vụ và kỹ thuật.

### 11.4. Ubiquitous Language

Xây dựng ngôn ngữ thống nhất cho từng Bounded Context.

Mỗi thuật ngữ cần có:

- Term ID.
- Canonical name.
- Definition.
- Domain.
- Context.
- Synonyms.
- Terms to avoid.
- Related concepts.
- Source.
- Evidence status.

Phải phát hiện các trường hợp cùng một thuật ngữ nhưng có nghĩa khác nhau giữa các Context.

Cũng phải phát hiện trường hợp một khái niệm nghiệp vụ có nhiều tên gọi khác nhau.

Không đồng nhất những khái niệm tài chính chỉ vì tên gọi gần giống nhau.

### 11.5. Domain ownership

Mỗi Entity, Business Rule, Data Definition, Calculation, Analytics capability và workflow phải có owner được xác định.

Nếu một đối tượng liên quan đến nhiều Domain, phải phân biệt:

- Domain sở hữu định nghĩa gốc.
- Domain sử dụng.
- Domain cung cấp dữ liệu.
- Domain thực hiện phép tính.
- Domain chịu trách nhiệm thay đổi trạng thái.

Không dùng một trường `SUBSYSTEM_OWNER` để thay thế toàn bộ mô hình ownership.

## 12. Tactical DDD

### 12.1. Entity

Mỗi Entity cần xác định:

- Entity ID.
- Identity.
- Business meaning.
- Owning Bounded Context.
- Lifecycle.
- Attributes.
- Relationships.
- Invariants.
- State transitions.
- Creation and modification rules.
- Persistence ownership.
- Related events.
- Evidence status.

Không biến mọi database table thành Entity.

Không tạo Entity mới chỉ để phục vụ một màn hình.

### 12.2. Value Object

Xác định những khái niệm được nhận diện bởi giá trị thay vì identity, nếu nghiệp vụ yêu cầu.

Phải định nghĩa:

- Meaning.
- Attributes.
- Equality semantics.
- Validation.
- Constraints.
- Unit and currency semantics.
- Immutability expectations.

Đặc biệt chú ý các khái niệm tài chính có đơn vị, tiền tệ, kỳ hạn, tỷ lệ, độ chính xác và quy ước dấu.

### 12.3. Aggregate and Aggregate Root

Với mỗi Aggregate cần xác định:

- Aggregate ID.
- Root Entity.
- Owned Entities and Value Objects.
- Consistency boundary.
- Invariants.
- Transaction boundary.
- Allowed commands.
- State transitions.
- Domain events.
- External references.

Không tạo Aggregate quá lớn.

Không tạo Aggregate chỉ theo cấu trúc database.

Không cho phép các màn hình hoặc module tự ý thay đổi dữ liệu bên trong Aggregate mà bỏ qua invariants.

### 12.4. Domain Services

Chỉ sử dụng Domain Service khi logic thực sự thuộc Domain nhưng không tự nhiên thuộc về một Entity hoặc Value Object.

Phải xác định responsibility, inputs, outputs, dependencies và owner.

Không dùng Service như một nơi chứa mọi business logic.

### 12.5. Domain Events

Xác định các sự kiện nghiệp vụ có ý nghĩa thực sự.

Mỗi Event phải có:

- Event ID.
- Event name.
- Business meaning.
- Trigger.
- Source Context.
- Related Aggregate.
- Payload definition, nếu đã được xác minh.
- Consumers.
- State impact.
- Audit implications.

Không nhầm Domain Event với UI click hoặc technical log.

### 12.6. Commands, Queries and Policies

Phân biệt:

- Command: yêu cầu thay đổi trạng thái.
- Query: yêu cầu đọc thông tin.
- Policy: quy tắc quyết định hoặc điều phối hành vi.
- Domain invariant: điều kiện luôn phải được bảo vệ.

Không để một Query vô tình tạo side effect.

Không để một Command được trình bày thành công nếu business operation hoặc persistence chưa thành công.

### 12.7. Repository and persistence boundaries

Kiểm tra cách truy xuất và lưu trữ dữ liệu hiện tại.

Xác định ownership và boundary theo Domain.

Không tự tạo repository, schema hoặc persistence contract mới khi chưa có căn cứ kiến trúc.

### 12.8. Anti-Corruption Layer

Khi tích hợp dữ liệu hoặc mô hình từ nguồn bên ngoài, phải đánh giá sự cần thiết của lớp chuyển đổi và bảo vệ Domain.

Không để thuật ngữ, schema hoặc quy tắc của bên ngoài xâm nhập trực tiếp vào Domain Model mà không có kiểm soát.

## 13. DDD validation

Phải lập:

- DOMAIN_CATALOG.
- SUBDOMAIN_CATALOG.
- BOUNDED_CONTEXT_CATALOG.
- CONTEXT_MAP.
- UBIQUITOUS_LANGUAGE_GLOSSARY.
- ENTITY_CATALOG.
- VALUE_OBJECT_CATALOG.
- AGGREGATE_CATALOG.
- DOMAIN_SERVICE_CATALOG.
- DOMAIN_EVENT_CATALOG.
- DOMAIN_OWNERSHIP_MATRIX.
- DOMAIN_DEPENDENCY_MATRIX.
- DOMAIN_CONFLICT_REGISTER.

Nếu tài liệu hiện có đã chứa các nội dung tương đương, ưu tiên đối chiếu và cập nhật thay vì tạo bản sao.

---

# PART V — FINANCIAL BUSINESS ARCHITECTURE

## 14. Business capability analysis

Với mỗi capability, phải xác định:

- Capability ID.
- Business name.
- Domain.
- Subdomain.
- Bounded Context.
- Business purpose.
- Actors.
- Business objects.
- Processes.
- Rules.
- Inputs.
- Outputs.
- Data dependencies.
- Calculations.
- Analytics.
- Screens.
- Dependencies.
- Evidence status.
- Implementation status.

Lập Business Capability Map.

Không phân nhóm capability chỉ theo menu hoặc chức năng UI hiện tại.

## 15. Business process reconstruction

Mỗi quy trình phải được mô hình hóa theo chuỗi:

**Trigger → Actor → Preconditions → Input → Validation → Business Processing → State Transition → Output → Postconditions → Audit Trail.**

Phải xác định:

- Điều kiện bắt đầu.
- Vai trò và quyền hạn.
- Điều kiện được phép thực hiện.
- Điều kiện không được phép thực hiện.
- Business rules áp dụng.
- Dữ liệu đầu vào.
- Entity chịu tác động.
- Trạng thái trước và sau.
- Kết quả.
- Trường hợp ngoại lệ.
- Cơ chế thất bại và khôi phục.
- Tác động đến báo cáo, tính toán và phân tích.
- Audit requirements.

Phải tìm và xử lý:

- Quy trình trùng lặp.
- Quy trình không có owner.
- Quy trình không có điểm kết thúc.
- Vòng lặp vô nghĩa.
- State transition không hợp lệ.
- Bước không tạo ra kết quả nghiệp vụ.
- Rule được thực thi ở nhiều nơi nhưng khác nhau.
- Quy trình chỉ tồn tại trong UI nhưng không có cơ sở Domain.

Không xóa business rule đang có hiệu lực chỉ vì nó làm quy trình phức tạp.

Phải xác minh trước khi đề xuất loại bỏ.

## 16. Financial business capability research

Nghiên cứu các nhóm nghiệp vụ sau khi chúng có liên quan đến phạm vi thực tế của Finora:

### Investment Policy
- Investment objectives.
- Constraints.
- Risk tolerance.
- Benchmark policy.
- Investment horizon.
- Liquidity requirements.

### Portfolio Construction
- Asset universe.
- Portfolio objectives.
- Asset allocation.
- Portfolio weights.
- Optimization.
- Constraints.
- Rebalancing policy.

### Portfolio Management
- Holdings.
- Positions.
- Cash.
- Transactions.
- Contributions and withdrawals.
- Corporate actions, nếu thuộc phạm vi.
- Portfolio lifecycle.

### Performance Measurement
- Return measurement.
- Benchmark comparison.
- Performance attribution.
- Fees and costs.
- Income and cash flows.
- Period analysis.

### Risk Management
- Risk exposure.
- Concentration.
- Volatility.
- Drawdown.
- Sensitivity.
- Scenario and stress analysis.
- Risk attribution.

### Security Analysis and Valuation
- Asset characteristics.
- Financial statements.
- Valuation models.
- Market data.
- Fundamental assumptions.
- Valuation history.

### Investment Research
- Investment thesis.
- Research evidence.
- Assumptions.
- Recommendations, nếu có.
- Decision history.
- Monitoring and review.

### Trading and Execution
- Orders.
- Execution.
- Fills.
- Transaction costs.
- Trading status.
- Reconciliation.

### Reporting and Governance
- Reports.
- Audit trail.
- Approvals.
- Access control.
- Data lineage.
- Historical records.

Không mặc định mọi nhóm trên đều đã tồn tại trong Finora.

---

# PART VI — BUSINESS RULES, CALCULATIONS & FINANCIAL CORRECTNESS

## 17. Business Rule Registry

Mỗi Business Rule phải có hồ sơ:

- `rule_id`
- `rule_name`
- `domain_id`
- `bounded_context_id`
- `business_purpose`
- `rule_definition`
- `input_conditions`
- `decision_logic`
- `expected_output`
- `exceptions`
- `dependencies`
- `source_reference`
- `evidence_status`
- `affected_entities`
- `affected_workflows`
- `affected_calculations`
- `affected_screens`
- `test_cases`
- `rule_status`
- `supersedes_or_conflicts_with`

Phân biệt:

- Verified rule.
- Derived rule.
- External reference.
- Unverified legacy rule.
- Duplicate rule.
- Conflicting rule.
- Deprecated rule.
- Domain gap.

Phải tìm các rule trùng, rule lỗi thời, rule mâu thuẫn và rule được triển khai ở sai tầng.

Không được xóa rule chỉ vì trùng tên. Phải so sánh semantics, scope, conditions và effects.

## 18. Calculation Registry

Mọi calculation phải được quản lý như một thành phần nghiệp vụ có định danh.

Mỗi calculation cần:

- Calculation ID.
- Name.
- Business meaning.
- Domain owner.
- Bounded Context.
- Formula.
- Formula source.
- Input variables.
- Output.
- Unit.
- Currency.
- Precision.
- Sign convention.
- Time basis.
- Aggregation method.
- Assumptions.
- Dependencies.
- Data source.
- Missing data behavior.
- Validation method.
- Limitations.
- Evidence status.
- Related metrics.
- Related screens.
- Test cases.

Không tự tạo công thức vì thấy đó là công thức phổ biến.

Không nhúng calculation logic vào Vue component hoặc presentation layer.

Không để các màn hình tự tính cùng một metric bằng các cách khác nhau.

## 19. Financial correctness

Phải kiểm tra đặc biệt:

- Currency consistency.
- Unit consistency.
- Period consistency.
- Date semantics.
- Time zones, khi liên quan.
- Trading date vs settlement date.
- Valuation date.
- Gross vs Net.
- Nominal vs Real.
- Actual vs Forecast.
- Historical vs Simulated.
- Return methodology.
- Benchmark methodology.
- Risk methodology.
- Missing vs Zero.
- Estimated vs Verified.
- Precision and rounding.
- Sign convention.
- Data freshness.

Mọi giả định phải được công khai.

Mọi phép tính chưa được xác minh phải được đánh dấu đúng trạng thái.

## 20. Cross-screen business consistency

Lập Cross-Screen Business Consistency Matrix.

Đặc biệt kiểm tra:

- Portfolio Value.
- Holdings.
- Cash Balance.
- Returns.
- Benchmark.
- Reporting Currency.
- Valuation Date.
- Performance.
- Risk Metrics.
- Asset Allocation.
- Transaction Status.
- Scenario.
- Forecast.
- Historical Results.

Một chỉ tiêu có thể xuất hiện ở nhiều màn hình nhưng phải có một định nghĩa thống nhất hoặc có sự khác biệt được giải thích rõ.

---

# PART VII — DATA, ANALYTICS & TRACEABILITY

## 21. Data ownership and lineage

Mỗi dữ liệu cần xác định:

- Data ID.
- Business meaning.
- Entity owner.
- Domain owner.
- Source.
- Origin.
- Transformation.
- Unit.
- Currency.
- Timestamp.
- Freshness.
- Quality constraints.
- Missing behavior.
- Consumer.
- Evidence status.

Phải truy xuất được nguồn gốc dữ liệu và các bước biến đổi.

Không tạo dữ liệu giả để lấp khoảng trống.

## 22. Analytics architecture

Mỗi Analytics capability phải có:

- Analytics ID.
- Business question.
- Domain owner.
- Input data.
- Calculation dependencies.
- Methodology.
- Output.
- Interpretation.
- Limitations.
- Time dimension.
- Benchmark or comparison context.
- Related decisions.
- Related screens.

Phân biệt descriptive, diagnostic, predictive và prescriptive analytics nếu phù hợp.

Không trình bày một chart chỉ vì nó đẹp.

Mọi chart phải trả lời một câu hỏi nghiệp vụ.

## 23. End-to-end traceability

Phải xây dựng cả hai chiều.

Chiều xuôi:

**Domain → Capability → Process → Rule → Entity → Data → Calculation → Analytics → Screen → Interaction → Decision.**

Chiều ngược:

**Decision → Interaction → Screen → Analytics → Calculation → Data → Entity → Rule → Process → Capability → Domain.**

Mọi thành phần chưa truy xuất được phải được đưa vào Knowledge Gap Register.

---

# PART VIII — SCREEN ARCHITECTURE & FINANCIAL UX

## 24. Screen architecture phải xuất phát từ Domain

Không lấy prototype cũ làm nền tảng bắt buộc.

Screen inventory phải được tái xây dựng từ:

- Domain.
- Bounded Context.
- Business Capability.
- Business Process.
- Entity ownership.
- Data and calculation dependencies.
- Analytics.
- User decisions.

Mỗi Screen phải có một trách nhiệm nghiệp vụ xác định.

Không tạo Screen chỉ để lấp menu.

Không tạo nhiều Screen cùng chịu trách nhiệm cho một nghiệp vụ nếu không có lý do rõ ràng.

Không biến Screen thành nơi sở hữu business logic.

## 25. Screen specification

Mỗi Screen phải có:

### A. Identity and ownership
- Screen ID.
- Name.
- Domain.
- Subdomain.
- Bounded Context.
- Business Capability.
- Business Process.
- Owner.

### B. Business definition
- Business objective.
- Primary actor.
- User questions.
- Decision supported.
- Scope.
- Out of scope.
- Preconditions.
- Related workflows.

### C. Data
- Entities.
- Relationships.
- Fields.
- Data sources.
- Data ownership.
- Freshness.
- Currency and units.
- Historical dimensions.
- Data provenance.

### D. Calculation
- Calculation IDs.
- Inputs.
- Outputs.
- Formula source.
- Dependencies.
- Assumptions.
- Validation.
- Limitations.

### E. Analytics
- Metrics.
- Charts.
- Matrices.
- Comparisons.
- Time dimensions.
- Interpretations.
- Drill-down.

### F. Information architecture
- Page hierarchy.
- Sections.
- Tabs.
- Filters.
- Sorting.
- Grouping.
- Search.
- Drill-down.
- Cross-screen navigation.

### G. Interaction
- Primary actions.
- Secondary actions.
- Inputs.
- Validation.
- State transitions.
- Confirmation.
- Result.
- Error recovery.
- Audit.

### H. UI states
- Initial.
- Loading.
- Empty.
- Partial data.
- Error.
- Success.
- Read-only.
- Disabled.
- Permission denied.
- Stale data.

### I. Quality
- Accessibility.
- Responsive behavior.
- Keyboard interaction.
- Localization.
- Performance.
- Acceptance criteria.

## 26. Financial UX principles

Finora không được thiết kế như generic SaaS dashboard.

Ưu tiên các hình thức trình bày phù hợp bản chất tài chính:

- Financial statements.
- Ledgers.
- Holdings tables.
- Transaction tables.
- Period matrices.
- Allocation matrices.
- Performance attribution.
- Risk decomposition.
- Scenario analysis.
- Sensitivity analysis.
- Correlation matrices.
- Cash flow analysis.
- Forecast vs Actual.
- Benchmark comparison.
- Reconciliation.
- Financial bridges.
- Waterfall analysis.
- Historical comparison.

Không áp đặt một layout cho tất cả Domain.

Không card hóa dữ liệu tài chính quá mức.

Không đánh đổi chiều sâu phân tích để lấy sự tối giản hình thức.

Phải phân cấp:

- Primary information.
- Supporting information.
- Analytical details.
- Contextual information.
- Actions.

Sử dụng progressive disclosure khi cần.

## 27. Decision-first design

Mỗi Screen phải giúp người dùng hiểu:

1. Đang xem vấn đề gì?
2. Tình trạng hiện tại thế nào?
3. Những yếu tố nào tạo ra kết quả?
4. Điều gì đang thay đổi?
5. Rủi ro hoặc bất thường nằm ở đâu?
6. Có thể phân tích sâu đến mức nào?
7. Có thể thực hiện hành động gì?
8. Hành động ảnh hưởng đến Entity, dữ liệu hoặc quy trình nào?

Không phải Screen nào cũng cần trả lời tất cả câu hỏi. Phải lựa chọn phù hợp với business responsibility.

## 28. Navigation architecture

Navigation phải được xây dựng từ:

- Domain ownership.
- Business capabilities.
- User workflows.
- Entity relationships.
- Frequency of use.
- Decision hierarchy.

Phân biệt:

- Domain Navigation.
- Workflow Navigation.
- Entity Navigation.
- Analytical Navigation.
- System Configuration.

Phải có:

- Navigation tree.
- Route map.
- Screen-to-navigation mapping.
- Navigation ownership matrix.
- Cross-screen relationship map.

Không dùng tên kỹ thuật, database table hoặc API làm tên menu.

Không để chức năng xuất hiện nhiều nơi nếu không có lý do nghiệp vụ.

Không có dead links.

Không dẫn đến Screen chưa tồn tại mà không thể hiện rõ trạng thái chưa triển khai.

---

# PART IX — COMPLETE UI, INTERACTION & DATA TRACEABILITY

## 29. Universal UI inventory

Không chỉ kiểm kê Screen chính.

Phải kiểm kê toàn bộ:

- Dashboard.
- Domain screens.
- Analytical screens.
- Entity detail screens.
- Workflow screens.
- Reports.
- History screens.
- Tables.
- Matrices.
- Financial statements.
- Ledgers.
- Charts.
- Graphs.
- KPIs.
- Metrics.
- Data grids.
- Drill-down views.
- Comparison views.
- Period-based views.
- Registration forms.
- Login forms.
- Profile forms.
- Financial input forms.
- Investment forms.
- Transaction forms.
- Search and filter forms.
- Configuration forms.
- Main settings.
- Domain settings.
- User preferences.
- Financial preferences.
- Display preferences.
- Permissions.
- Notifications.
- System configuration.
- Modals.
- Secondary modals.
- Nested modals, nếu thực sự cần.
- Drawers.
- Popovers.
- Tooltips.
- Dropdowns.
- Context menus.
- Confirmation dialogs.
- Detail panels.
- Inline editors.
- Expandable sections.
- Tabs.
- Contextual actions.
- Sidebar items.
- Breadcrumbs.
- Links.
- Buttons.
- Clickable metrics.
- Row and cell actions.
- Hover and keyboard interactions.
- Empty and error states.

Không bỏ qua thành phần chỉ vì nó nhỏ hoặc nằm trong modal, drawer hay popover.

## 30. Universal Interaction Contract

Mọi UI element có biểu hiện tương tác phải có contract.

Bao gồm:

- Element ID.
- Parent Screen ID.
- Element Type.
- Domain owner.
- Business Purpose.
- Trigger.
- Preconditions.
- Input Parameters.
- Data Dependencies.
- Business Rule Dependencies.
- Action Handler.
- Expected Result.
- Destination or Presentation Target.
- State Transitions.
- Loading Behavior.
- Empty Behavior.
- Error Behavior.
- Permission Behavior.
- Audit Requirements.
- Acceptance Test.

Không có contract thì interaction chưa được coi là hoàn chỉnh.

Không có action handler thì không được tạo affordance khiến người dùng nghĩ rằng element có thể click.

## 31. Financial Metric Definition

Mọi financial metric phải có định nghĩa độc lập:

- Metric ID.
- Metric Name.
- Business Meaning.
- Domain Owner.
- Bounded Context.
- Entity Dependencies.
- Source Data.
- Formula.
- Input Variables.
- Unit.
- Currency.
- Precision.
- Sign Convention.
- Time Period.
- Aggregation Method.
- Filter Context.
- Calculation Dependencies.
- Data Freshness.
- Evidence Status.
- Validation Method.
- Related Screens.

Người dùng phải có khả năng truy xuất từ metric đến:

1. Định nghĩa.
2. Phương pháp tính.
3. Biến đầu vào.
4. Dữ liệu nguồn.
5. Thời điểm dữ liệu.
6. Điều kiện và giả định.
7. Thành phần cấu thành.
8. Giới hạn của phép tính.

Ví dụ traceability:

Portfolio Market Value → Holdings → Asset Detail → Position Quantity → Price Source → Valuation Timestamp.

Portfolio Return → Return Methodology → Inputs → Cash Flows → Fees and Income → Calculation Period.

Risk Metric → Methodology → Input Returns → Lookback Window → Model Assumptions → Component Contributions.

Đây chỉ là ví dụ về khả năng truy xuất. Không phải công thức mặc định.

Nếu metric chưa có căn cứ, phải đánh dấu gap, không tự tính.

## 32. Table and matrix integrity

Mỗi bảng hoặc ma trận phải có:

- Table/Matrix ID.
- Business Purpose.
- Domain owner.
- Data Source.
- Column Definitions.
- Row Entity.
- Relationships.
- Aggregation.
- Sorting.
- Filtering.
- Grouping.
- Pagination or Virtualization.
- Selection Behavior.
- Row Expansion.
- Drill-down.
- Export, nếu được hỗ trợ.
- Empty State.
- Error State.
- Partial Data State.
- Permission State.

Mỗi row phải xác định được Entity tương ứng.

Khi chọn row:

- Mở đúng đối tượng.
- Truy xuất đúng dữ liệu.
- Giữ filter context khi cần.
- Không nhầm ID giữa các đối tượng.
- Có đường quay lại đúng trạng thái phân tích.

Với cell quan trọng, xem xét khả năng giải thích metric, nguồn dữ liệu và calculation.

Không bắt buộc mọi cell đều click.

Đối với matrix:

- Xác định ý nghĩa hàng và cột.
- Đơn vị đo phải nhất quán.
- Tổng hàng và tổng cột phải có định nghĩa.
- Missing data phải phân biệt với zero.
- Phương pháp tổng hợp phải rõ.
- Drill-down phải có ý nghĩa nghiệp vụ.

## 33. Modal, drawer and secondary UI

Mỗi modal phải có:

- Modal ID.
- Parent Screen.
- Trigger.
- Business Purpose.
- Data Requirements.
- Input and Output.
- Actions.
- Validation.
- State Management.
- Close Behavior.
- Cancel Behavior.
- Confirmation Behavior.
- Error Recovery.
- Accessibility.
- Acceptance Criteria.

Không được có modal trống.

Khi mở phải có trạng thái hợp lệ:

- Data loaded.
- Loading.
- Empty with explanation.
- Error with recovery.
- Access denied.
- Not applicable.

Nếu mở modal phụ:

- Giải thích vì sao cần thêm cấp.
- Giữ context ban đầu.
- Không làm mất state của modal chính.
- Đảm bảo đóng modal phụ quay lại đúng bước.
- Ngăn duplicate submission.
- Có lifecycle rõ ràng.

Nếu workflow phức tạp, ưu tiên dedicated screen hoặc drawer thay vì nested modal.

## 34. Forms and registration

Mỗi form phải có:

- Field ID.
- Field Type.
- Business Meaning.
- Domain owner.
- Required/Optional.
- Default Value Provenance.
- Validation Rules.
- Validation Timing.
- Error Messages.
- Cross-field Dependencies.
- Submission Behavior.
- Success Behavior.
- Failure Behavior.
- Cancel Behavior.
- Persistence Behavior.
- Duplicate Prevention, nếu phù hợp.

Không tạo field không có định nghĩa.

Không tự đặt validation rule.

Không tạo default financial parameters tùy tiện.

Không báo thành công khi dữ liệu chưa được lưu thành công.

## 35. Settings and configuration

Mỗi setting phải có:

- Setting ID.
- Owner Domain.
- Purpose.
- Data Type.
- Allowed Values.
- Default Value.
- Default Source.
- Scope.
- Persistence.
- Dependencies.
- Impact.
- Permissions.
- Reset Behavior.
- Validation.
- Localization.

Phải phân biệt:

- User Preference.
- Financial Configuration.
- Domain Configuration.
- Application Configuration.
- System Configuration.

Không gom các setting khác ownership và lifecycle vào một màn hình chung một cách tùy tiện.

Mỗi setting ảnh hưởng đến dữ liệu, tính toán hoặc hành vi phải giải thích:

- Thay đổi điều gì?
- Áp dụng phạm vi nào?
- Ảnh hưởng Screen nào?
- Có thay đổi calculation không?
- Có ảnh hưởng lịch sử không?
- Có cần confirmation không?
- Có thể khôi phục không?

Không được âm thầm thay đổi kết quả tính toán khi người dùng sửa financial configuration.

## 36. Context preservation

Khi điều hướng phải giữ các context cần thiết:

- Selected Portfolio.
- Selected Entity.
- Date Range.
- Reporting Currency.
- Active Scenario.
- Selected Benchmark.
- Filters.
- Sorting.
- Analysis Context.

Chỉ giữ những context phù hợp với nghiệp vụ.

Khi quay lại Screen trước, không tùy tiện làm mất trạng thái phân tích.

---

# PART X — DESIGN SYSTEM & TECHNICAL ARCHITECTURE

## 37. Design system reconstruction

Kiểm toán trước khi quyết định giữ, sửa hoặc xây dựng lại.

Chuẩn hóa:

- Typography.
- Spacing.
- Color semantics.
- Financial number formatting.
- Currency formatting.
- Percentage formatting.
- Ratio and basis point formatting.
- Date and period formatting.
- Tables.
- Matrices.
- Charts.
- Forms.
- Filters.
- Toolbars.
- Navigation.
- Dialogs.
- Drawers.
- Notifications.
- Status indicators.
- Empty and error states.

Phải phân biệt:

- Currency.
- Percentage.
- Ratio.
- Basis points.
- Quantity.
- Price.
- Return.
- Volatility.
- Negative values.
- Missing values.
- Zero values.
- Estimated values.

Không dùng cùng một quy tắc formatting cho mọi loại dữ liệu.

## 38. Component architecture

Shared components chỉ được tạo khi có cùng responsibility và semantics.

Ưu tiên:

- Domain-aware composition.
- Reusable primitives.
- Explicit contracts.
- Clear ownership.
- Consistent data requirements.
- Separation of concerns.

Không tạo một generic component quá lớn để phục vụ tất cả nghiệp vụ.

Không nhúng business logic vào presentation components.

Không tạo generic `FinancialPageLayout` làm kiến trúc mặc định cho mọi Screen.

Không thay đổi `uk.vue` khi chưa có change plan và quyền phù hợp.

## 39. Technical boundaries

Phải phân biệt:

- Domain layer.
- Application layer.
- Infrastructure layer.
- Presentation layer.

Screen và component không được sở hữu Domain invariants, business rules hoặc financial calculation.

Kiểm tra cách các View Models, services và shared components hiện tại được tổ chức.

Không tạo abstraction chỉ để làm code có vẻ theo DDD.

Không di chuyển logic hàng loạt nếu chưa có dependency analysis và test coverage.

---

# PART XI — INTERNATIONALIZATION, ACCESSIBILITY & USABILITY

## 40. Localization

Bắt buộc duy trì parity giữa tiếng Việt và tiếng Anh.

Kiểm tra:

- Screen titles.
- Navigation.
- Labels.
- Table columns.
- Metrics.
- Forms.
- Validation.
- Modals.
- Notifications.
- Empty states.
- Error states.
- Tooltips.
- Financial terminology.
- Date and currency formatting.

Không hardcode text tùy tiện trong component.

Không để bản dịch làm sai semantics nghiệp vụ.

## 41. Accessibility and usability

Kiểm tra:

- Keyboard navigation.
- Focus management.
- Semantic controls.
- Contrast.
- Screen reader labels.
- Table accessibility.
- Modal lifecycle.
- Responsive behavior.
- Information hierarchy.
- Interaction feedback.

Không hy sinh khả năng phân tích tài chính để đạt một giao diện quá tối giản.

---

# PART XII — UI ELEMENT REGISTRY & COMPLETENESS CONTROL

## 42. UI Element Registry

Tạo registry toàn diện:

| Field | Description |
|---|---|
| Element ID | Unique identifier |
| Parent Screen | Screen ownership |
| Element Type | Table, Metric, Modal, Form, Setting... |
| Domain | Business owner |
| Bounded Context | Context owner |
| Business Purpose | Why it exists |
| Data Dependencies | Required data |
| Calculation Dependencies | Required calculations |
| Business Rule Dependencies | Relevant rules |
| Interaction Contract | Expected behavior |
| Destination | Screen/modal/action |
| State Coverage | Supported states |
| Evidence Status | Evidence classification |
| Test ID | Validation reference |
| Implementation Status | Current state |

Registry phải bao phủ cả thành phần cấp một và cấp phụ.

## 43. UI completeness matrix

Phải kiểm tra các nhóm:

| UI Category | Inventory | Data Traceability | Interaction | State Coverage | Test |
|---|---|---|---|---|---|
| Primary Screens | Required | Required | Required | Required | Required |
| Tables | Required | Required | Required | Required | Required |
| Matrices | Required | Required | Required | Required | Required |
| Charts | Required | Required | Required | Required | Required |
| Metrics | Required | Required | Required | Required | Required |
| Forms | Required | Applicable | Required | Required | Required |
| Registration | Required | Applicable | Required | Required | Required |
| Settings | Required | Required | Required | Required | Required |
| Modals | Required | Required | Required | Required | Required |
| Secondary Modals | Required | Required | Required | Required | Required |
| Drawers | Required | Required | Required | Required | Required |
| Popovers | Required | Applicable | Required | Required | Required |
| Navigation | Required | Applicable | Required | Required | Required |
| Contextual Actions | Required | Applicable | Required | Required | Required |

Nếu một trường hợp không áp dụng, phải ghi rõ lý do.

---

# PART XIII — PROTOTYPE RECONSTRUCTION

## 44. Prototype strategy

Prototype mới phải được xây dựng từ kiến trúc đã được xác minh và phê duyệt.

Không kế thừa máy móc:

- Screen inventory cũ.
- Navigation cũ.
- Component structure cũ.
- Workflow cũ.
- Mock data cũ.
- Layout cũ.

Phải phân loại mọi thành phần cũ:

| Classification | Ý nghĩa |
|---|---|
| KEEP | Có giá trị và đúng nghiệp vụ |
| REWORK | Có giá trị nhưng thiết kế sai |
| MERGE | Trùng trách nhiệm, cần hợp nhất |
| SPLIT | Chứa nhiều trách nhiệm, cần phân tách |
| DELETE | Không có giá trị hoặc sai kiến trúc |
| UNKNOWN | Chưa đủ evidence |

Không xóa ngay chỉ vì đã được đề xuất `DELETE`.

Phải có dependency analysis, impact analysis, migration/change plan và approval phù hợp.

## 45. Prototype functional behavior

Prototype phải mô phỏng đúng hành vi nghiệp vụ trong phạm vi có căn cứ.

Không có:

- Dead buttons.
- Fake forms.
- Fake charts.
- Fake success.
- Modal rỗng.
- Link không có đích.
- Setting không có tác động.
- Metric không có giải thích.
- Dữ liệu giả được trình bày như dữ liệu thật.

Nếu backend chưa hỗ trợ:

- Đánh dấu rõ MOCK hoặc NOT IMPLEMENTED.
- Giải thích giới hạn.
- Không giả lập persistence.
- Không báo thành công giả.
- Không làm người dùng hiểu nhầm đây là chức năng production.

---

# PART XIV — TESTING & VALIDATION

## 46. Business and financial tests

Không chỉ kiểm tra component hoặc UI rendering.

Phải kiểm tra:

| Test Type | Objective |
|---|---|
| Business Rule Test | Rule có đúng không? |
| Calculation Test | Công thức và kết quả có đúng không? |
| State Transition Test | Chuyển trạng thái có hợp lệ không? |
| Workflow Test | Quy trình đầu-cuối có hoàn chỉnh không? |
| Permission Test | Đúng vai trò và quyền hạn không? |
| Data Integrity Test | Dữ liệu có nhất quán không? |
| Cross-Screen Test | Các Screen có dùng chung logic không? |
| Exception Test | Trường hợp bất thường được xử lý thế nào? |
| Regression Test | Thay đổi có phá vỡ logic hiện có không? |

## 47. User journey tests

Phải kiểm thử các hành trình xuyên suốt phù hợp với Domain thực tế.

### Journey A — Financial Metric

Mở Screen → Chọn Metric → Xem định nghĩa → Xem calculation → Xem input → Truy xuất data source → Quay lại đúng context.

### Journey B — Table to Entity

Mở Table → Filter → Chọn Row → Mở Entity Detail → Xem Relationships → Quay lại Table và giữ trạng thái.

### Journey C — Registration

Mở Form → Nhập dữ liệu → Validation → Submit → Success/Failure → Kiểm tra trạng thái sau submit.

### Journey D — Settings

Mở Settings → Xem giá trị → Thay đổi → Xem tác động → Xác nhận → Lưu → Kiểm tra hiệu lực → Khôi phục nếu hỗ trợ.

### Journey E — Modal Workflow

Trigger Modal → Load Data → Action → Validation → Confirmation → Result → Close → Parent Screen phản ánh đúng trạng thái.

### Journey F — Financial Analysis

Chọn Portfolio → Chọn Period → Performance → Attribution → Risk → Component Breakdown → Quay lại đúng context.

Các journey phải được điều chỉnh theo nghiệp vụ thật. Không giả định mọi chức năng đều có backend.

## 48. Technical validation

Kiểm tra:

- Domain ownership.
- Bounded Context consistency.
- Business rule consistency.
- Entity relationships.
- Workflow completeness.
- Calculation provenance.
- Formula validation.
- Unit and currency consistency.
- Period consistency.
- Data traceability.
- Mock separation.
- Missing and stale data behavior.
- Navigation consistency.
- Component boundaries.
- Route consistency.
- Build.
- Unit tests.
- Component tests.
- Workflow tests.
- Integration tests, nếu được hỗ trợ.
- Localization parity.
- Accessibility.
- Regression.

Không dùng test pass để tuyên bố nghiệp vụ đúng nếu test chỉ kiểm tra cấu trúc kỹ thuật.

---

# PART XV — QUALITY GATES

## 49. Quality Gate definitions

### GATE A — Forensic Audit Complete

- Đã kiểm kê phạm vi.
- Đã xác định nguyên nhân thất bại.
- Đã phân loại Screen và component.
- Đã phát hiện Domain mismatch.
- Đã phát hiện business workflow overlap.
- Đã xác định rule conflict và duplication.
- Đã lập disposition.
- Chưa có destructive changes.

### GATE B — Domain and DDD Validated

- Domain/Subdomain được kiểm chứng.
- Bounded Context được xác định.
- Context Map được lập.
- Ubiquitous Language được chuẩn hóa.
- Entity và Value Object ownership rõ.
- Aggregate boundary và invariants được xác định khi cần.
- Domain dependencies được kiểm tra.
- Các gap được ghi nhận.

### GATE C — Business Validated

- Capability map hoàn chỉnh.
- Workflow được mô hình hóa.
- Business Rule được định danh.
- State transitions rõ ràng.
- Rule conflict được giải quyết hoặc ghi nhận.
- Không có business process vô chủ.

### GATE D — Data and Calculation Validated

- Data ownership rõ.
- Data lineage có thể truy xuất.
- Calculation registry có định nghĩa.
- Metric definitions nhất quán.
- Formula evidence được xác minh hoặc đánh dấu gap.
- Financial semantics nhất quán.

### GATE E — Screen Architecture Validated

- Screen inventory được tái xây dựng.
- Screen ownership rõ.
- Navigation phù hợp Domain và workflow.
- Không có duplication không cần thiết.
- Cross-screen relationships được xác định.

### GATE F — Specification Complete

- Screen specifications đầy đủ.
- Table/matrix contracts đầy đủ.
- Metric definitions đầy đủ hoặc gap rõ.
- Interaction contracts đầy đủ.
- Forms/settings/modals có lifecycle.
- UI element registry hoàn chỉnh.

### GATE G — Prototype Quality

- Prototype mới phản ánh kiến trúc đã duyệt.
- Financial UX đúng bản chất nghiệp vụ.
- Không có fake data giả làm dữ liệu thật.
- Các trạng thái được thể hiện đúng.

### GATE H — Interaction Quality

- Không có dead click.
- Không có dead link.
- Không có modal rỗng.
- Không có action không rõ kết quả.
- Không có form thiếu validation.
- Không có setting thiếu impact definition.
- Các user journeys hoạt động trong phạm vi prototype.

### GATE I — Technical Quality

- Build và tests đạt yêu cầu.
- Localization vi/en đồng bộ.
- Không có regression ngoài kiểm soát.
- Accessibility và responsive được kiểm tra.
- Technical architecture không vi phạm Domain boundaries.

### GATE J — Final Architecture Acceptance

- Toàn bộ hệ thống nhất quán từ Domain đến Decision.
- Evidence và traceability đầy đủ.
- Business và financial correctness được kiểm tra.
- UI completeness được kiểm tra.
- Tất cả gap và limitation được công khai.
- Có báo cáo cuối cùng.

Không được bỏ qua Gate.

Không được đánh dấu PASS chỉ vì có tài liệu hoặc hình ảnh giao diện.

## 50. ZERO BUSINESS AMBIGUITY

Chỉ thông qua khi:

- 100% Screen được liên kết với Domain và nghiệp vụ.
- 100% workflow được định danh, có input, output và state.
- 100% Business Rule được định danh và phân loại evidence.
- 100% financial metrics có định nghĩa hoặc gap rõ.
- 100% calculations có nguồn hoặc trạng thái chưa xác minh.
- Không còn rule conflict bị che giấu.
- Không còn action không xác định được tác động nghiệp vụ.
- Nghiệp vụ trọng yếu có test.

## 51. ZERO UNEXPLAINED INTERACTION

Chỉ thông qua khi:

- 100% interactive UI elements được kiểm kê.
- 100% clickable elements có Interaction Contract.
- 100% financial metrics có Metric Definition hoặc gap rõ.
- 100% tables/matrices có Data Contract.
- 100% forms có Field Definition và Validation Specification.
- 100% settings có Ownership và Impact Definition.
- 100% modals/drawers có lifecycle và state coverage.
- 100% navigation targets hợp lệ hoặc được đánh dấu chưa triển khai.
- 100% mock data được nhận diện.
- Các user journeys được kiểm thử trong phạm vi prototype.

**Lưu ý quan trọng:** 100% có nghĩa là mọi thành phần đều được kiểm kê, định nghĩa hoặc đánh dấu gap có trách nhiệm. Không có nghĩa Claude được phép sáng tạo nghiệp vụ, công thức hoặc dữ liệu giả để lấp đầy khoảng trống.

---

# PART XVI — PHASE EXECUTION PLAN

## 52. Phases

> **Phase 0 (Tiên quyết):** Tái cấu trúc hệ thống Claude — xem **PART 0 §0.4 (A1–A9)**. Hoàn thành và kiểm chứng Phase 0 trước khi vào P1. Bản đồ Giai đoạn (master-audit A–G) ↔ Phase (P1–P15): xem §0.8. Triển khai thực tế Backend/Frontend sau prototype: xem §0.9.

| Phase | Scope | Main Deliverables |
|---|---|---|
| P1 | Repository & Prototype Forensic Audit | Baseline, Inventory, Failure Register |
| P2 | Domain and DDD Reconstruction | Domain Catalog, Context Map, Entity Ownership |
| P3 | Business Architecture | Capability Map, Workflow Map, Rule Registry |
| P4 | Data and Calculation Architecture | Data Lineage, Calculation and Metric Registry |
| P5 | Analytics Architecture | Analytics Catalog, Decision Mapping |
| P6 | Screen Architecture | Screen Inventory, Screen-to-Domain Mapping |
| P7 | Navigation Reconstruction | Navigation Tree, Route Map |
| P8 | Financial UX Research | Research Report, Pattern Library |
| P9 | Screen Specifications | Complete Domain-based Screen Specs |
| P10 | Design System Reconstruction | Design Tokens, Component Architecture |
| P11 | Prototype Reconstruction | New Domain-driven Prototype |
| P12 | Interaction and Workflow Implementation | Functional Prototype |
| P13 | Cross-screen Integration | Consistent Product Experience |
| P14 | Validation and Testing | Test, Traceability, Regression Reports |
| P15 | Final Architecture Review | Final Acceptance Report |

Mỗi Phase phải có:

- Objective.
- Inputs.
- Scope.
- Tasks.
- Dependencies.
- Deliverables.
- Acceptance Criteria.
- Risks.
- Evidence.
- Checkpoint.
- Exit Conditions.

Không tự động chuyển Phase khi chưa đạt checkpoint.

## 53. Phase A / P1 execution lock

P1 là giai đoạn duy nhất được phép bắt đầu ngay.

Trong P1:

- Đọc instruction files.
- Kiểm tra repository.
- Ghi nhận Git status và commit.
- Kiểm tra build/test baseline.
- Kiểm kê prototype.
- Kiểm kê Screen specifications.
- Kiểm kê Vue files.
- Kiểm kê routes.
- Kiểm kê components.
- Kiểm kê navigation.
- Kiểm kê Domain mappings.
- Kiểm kê workflows.
- Kiểm kê mock data.
- Kiểm kê View Models.
- Kiểm kê localization.
- Kiểm kê tests.
- Kiểm kê design tokens.
- Kiểm tra dependencies.
- Phân tích nguyên nhân thất bại.

Không code UI mới.

Không sửa prototype.

Không xóa file.

Không sửa `uk.fn`.

Không tự động bắt đầu P2.

Kết thúc P1 bằng báo cáo và chờ người dùng phê duyệt.

## 54. Cleanup and reconstruction governance

Sau khi các Domain, Business Rules và kiến trúc được kiểm chứng, Claude phải xác định rõ:

- Rule nào còn hiệu lực.
- Rule nào trùng lặp.
- Rule nào mâu thuẫn.
- Rule nào lỗi thời.
- Rule nào sai ownership.
- Rule nào không còn cần thiết.
- Screen nào cần giữ, sửa, hợp nhất, tách hoặc loại bỏ.
- Component nào cần giữ, sửa hoặc thay thế.
- Workflow nào cần tái thiết kế.
- Tài liệu nào cần cập nhật.

Mục tiêu là loại bỏ triệt để sự chồng chéo và vòng lặp vô nghĩa, nhưng không phá hủy những quy tắc nghiệp vụ có giá trị.

Mọi cleanup phải có:

1. Evidence.
2. Dependency analysis.
3. Impact analysis.
4. Replacement strategy, nếu cần.
5. Migration/change plan.
6. Regression tests.
7. Backup hoặc recovery strategy.
8. Approval phù hợp.

Không giữ cấu trúc sai chỉ vì chi phí thay đổi.

Nhưng cũng không xóa một thành phần có giá trị chỉ vì nó gây khó khăn cho việc tái cấu trúc.

---

# PART XVII — DOCUMENTATION & PROJECT ARTIFACTS

## 55. Documentation structure

Tổ chức trong `.claude/screens/SCREEN_MASTER/` theo cấu trúc phù hợp với repository.

Đề xuất:

```text
SCREEN_MASTER/
├── README.md
├── MASTER_CHARTER.md
├── MASTER_ROADMAP.md
├── PROJECT_BASELINE.md
├── decisions/
│   ├── ARCHITECTURE_DECISIONS.md
│   └── CHANGE_DECISIONS.md
├── audit/
│   ├── PROTOTYPE_INVENTORY.md
│   ├── SCREEN_FAILURE_REGISTER.md
│   ├── DOMAIN_SCREEN_MISMATCH_REGISTER.md
│   ├── DUPLICATE_AND_OVERLAP_REGISTER.md
│   └── PROTOTYPE_DISPOSITION_MATRIX.md
├── domain/
│   ├── DOMAIN_CATALOG.md
│   ├── SUBDOMAIN_CATALOG.md
│   ├── BOUNDED_CONTEXT_CATALOG.md
│   ├── CONTEXT_MAP.md
│   ├── UBIQUITOUS_LANGUAGE.md
│   ├── ENTITY_CATALOG.md
│   ├── VALUE_OBJECT_CATALOG.md
│   ├── AGGREGATE_CATALOG.md
│   ├── DOMAIN_EVENT_CATALOG.md
│   └── DOMAIN_OWNERSHIP_MATRIX.md
├── business/
│   ├── BUSINESS_CAPABILITY_MAP.md
│   ├── BUSINESS_WORKFLOW_MAP.md
│   ├── BUSINESS_RULE_REGISTRY.md
│   ├── STATE_TRANSITION_MAP.md
│   └── BUSINESS_CONFLICT_REGISTER.md
├── data/
│   ├── DATA_OWNERSHIP.md
│   ├── DATA_LINEAGE.md
│   ├── CALCULATION_REGISTRY.md
│   └── METRIC_REGISTRY.md
├── analytics/
│   ├── ANALYTICS_CATALOG.md
│   └── DECISION_MAPPING.md
├── architecture/
│   ├── SCREEN_INVENTORY.md
│   ├── SCREEN_ARCHITECTURE.md
│   ├── NAVIGATION_ARCHITECTURE.md
│   ├── ROUTE_MAPPING.md
│   └── CROSS_SCREEN_RELATIONSHIPS.md
├── research/
│   ├── FINANCIAL_UX_RESEARCH.md
│   ├── FINANCIAL_VISUALIZATION_PATTERNS.md
│   └── REFERENCE_SOURCES.md
├── specs/
│   └── [Domain-based Screen Specifications]
├── interactions/
│   ├── UI_ELEMENT_REGISTRY.md
│   ├── INTERACTION_CONTRACTS.md
│   ├── FORM_SPECIFICATIONS.md
│   ├── SETTINGS_SPECIFICATIONS.md
│   └── MODAL_DRAWER_SPECIFICATIONS.md
├── design-system/
│   ├── DESIGN_SYSTEM_AUDIT.md
│   ├── DESIGN_TOKENS.md
│   ├── COMPONENT_ARCHITECTURE.md
│   └── FINANCIAL_FORMATTING_RULES.md
└── validation/
    ├── TRACEABILITY_REPORT.md
    ├── BUSINESS_VALIDATION_REPORT.md
    ├── FINANCIAL_VALIDATION_REPORT.md
    ├── TEST_REPORT.md
    ├── REGRESSION_REPORT.md
    └── QUALITY_GATE_REPORT.md
```

Đây là cấu trúc đề xuất, không phải yêu cầu tạo hàng loạt file rỗng.

Nếu repository đã có tài liệu tương đương, ưu tiên liên kết hoặc cập nhật.

Không tạo duplicate documentation.

Mỗi tài liệu phải có owner, purpose, source, evidence status và trạng thái cập nhật phù hợp.

---

# PART XVIII — REPORTING & EXECUTION DISCIPLINE

## 56. Baseline before each phase

Trước mỗi Phase, phải ghi nhận:

- Git status.
- Current commit.
- Existing test status.
- Existing build status.
- Existing known failures.
- Modified files.
- Scope boundaries.
- Relevant source documents.
- Dependencies.

Sau mỗi Phase, đối chiếu với baseline.

Không nhận lỗi có sẵn là regression do nhiệm vụ mới tạo ra.

Không che giấu regression.

## 57. Phase report

Mỗi Phase phải báo cáo:

1. Mục tiêu.
2. Phạm vi đã thực hiện.
3. Tài liệu đã kiểm tra.
4. Files đã tạo hoặc cập nhật.
5. Findings.
6. Evidence.
7. Decisions.
8. Domain/Business gaps.
9. Risks.
10. Tests and validation.
11. Gate status.
12. Remaining blockers.
13. Recommended next Phase.

Phải phân biệt rõ:

- Completed.
- Partially completed.
- Blocked.
- Not started.
- Not applicable.

Không báo PASS khi chưa có evidence.

## 58. No endless loops

Không chạy audit vô hạn.

Không đọc lại cùng một tài liệu nếu không có lý do.

Không lặp lại task đã hoàn thành.

Mỗi Phase phải có exit criteria.

Nếu một vấn đề đã được xác định là DOMAIN_GAP hoặc UNKNOWN, phải ghi vào register, chỉ quay lại khi có evidence mới hoặc có quyết định giải quyết.

Ưu tiên tái sử dụng kết quả nghiên cứu đã được xác minh.

---

# PART XIX — FINAL ACCEPTANCE

## 59. Screen acceptance

Một Screen chỉ được chấp nhận khi trả lời được các câu hỏi phù hợp với phạm vi:

1. Thuộc Domain nào?
2. Thuộc Bounded Context nào?
3. Phục vụ Business Capability nào?
4. Giải quyết vấn đề nghiệp vụ nào?
5. Phục vụ Actor nào?
6. Cần Entity nào?
7. Entity ownership thuộc đâu?
8. Dữ liệu đến từ đâu?
9. Calculation nào được sử dụng?
10. Analytics nào được cung cấp?
11. Hỗ trợ quyết định gì?
12. Có hành động nào?
13. Hành động có Business Rule nào chi phối?
14. Có quan hệ với Screen nào?
15. Có trùng trách nhiệm không?
16. Có đầy đủ states không?
17. Có thể truy xuất bằng evidence và tests không?

Screen không trả lời được những câu hỏi phù hợp với trách nhiệm của nó thì chưa được coi là hoàn thành.

## 60. System acceptance

Toàn hệ thống phải đạt:

- Domain ownership rõ ràng.
- Bounded Context boundaries hợp lý.
- Ubiquitous Language nhất quán.
- Entity and Aggregate ownership rõ.
- Business workflow nhất quán.
- Business Rules có nguồn và lifecycle.
- Không có rule conflict bị che giấu.
- Data lineage có thể truy xuất.
- Financial calculations có phương pháp.
- Analytics có ý nghĩa nghiệp vụ.
- Navigation không chồng chéo vô lý.
- Không có Screen duplication không cần thiết.
- Không có business logic phân tán trong UI.
- Không có mock data giả làm dữ liệu thật.
- Không có dead interactions.
- Không có financial metric không giải thích được.
- Không có modal/form/setting thiếu workflow.
- Không có regression ngoài kiểm soát.
- i18n vi/en đồng bộ.
- Screen-to-Domain traceability đầy đủ.
- Cross-screen consistency.
- Test evidence đầy đủ.
- Gap và limitation được công khai.

---

# PART XX — FIRST EXECUTION COMMAND

## 61. Bắt đầu ngay

Claude Code phải thực hiện theo thứ tự:

1. Đọc toàn bộ instruction files có hiệu lực.
2. Đọc các nguồn chuẩn Domain, Architecture và Governance.
3. Kiểm tra Git status và current commit.
4. Kiểm tra build/test baseline.
5. Xác định chính xác scope được phép.
6. Kiểm kê toàn bộ Screen, SPEC, Vue prototype, route, navigation, components và dependencies.
7. Kiểm tra các Domain mappings và business workflows hiện có.
8. Phân tích các nguyên nhân khiến prototype thất bại.
9. Phân loại KEEP / REWORK / MERGE / SPLIT / DELETE / UNKNOWN.
10. Ghi nhận các vấn đề Domain, business rules, data, calculation, analytics và screen.
11. Tạo báo cáo P1.
12. Kiểm tra lại rằng không có file ngoài phạm vi bị thay đổi.
13. Báo cáo kết quả và dừng tại Checkpoint A.

### Deliverables P1

- `PROJECT_BASELINE.md`
- `PROTOTYPE_INVENTORY.md`
- `SCREEN_FAILURE_REGISTER.md`
- `DOMAIN_SCREEN_MISMATCH_REGISTER.md`
- `DUPLICATE_AND_OVERLAP_REGISTER.md`
- `PROTOTYPE_DISPOSITION_MATRIX.md`
- `SCREEN_RECONSTRUCTION_ROADMAP.md`

Nếu tài liệu tương đương đã tồn tại, hãy cập nhật hoặc liên kết thay vì tạo bản sao.

### First response requirement

Sau khi kiểm tra repository, báo cáo:

1. Repository state.
2. Instruction files đã đọc.
3. Phạm vi được phép.
4. Các tài liệu chuẩn liên quan.
5. Prototype inventory ban đầu.
6. Domain và business issues phát hiện ban đầu.
7. Các rủi ro và xung đột.
8. Kế hoạch P1.
9. Files dự kiến tạo hoặc cập nhật.

Sau đó thực hiện P1 trong phạm vi được phép.

Không hỏi lại thông tin đã tồn tại trong repository.

Nếu thiếu quyền, thiếu nguồn hoặc có xung đột không thể giải quyết, nêu chính xác blocker.

**Không triển khai UI mới trong P1.**  
**Không xóa file trong P1.**  
**Không chỉnh sửa `uk.fn`.**  
**Không tự động chuyển sang P2.**

---

# FINAL DIRECTIVE

Claude Code phải hiểu đây là nhiệm vụ tái kiến trúc nền tảng của Finora, không phải nhiệm vụ cải thiện giao diện.

> **Thứ tự bắt buộc:** PART 0 (tái cấu trúc hệ thống Claude + execution framework) là **tiền đề bắt buộc** trước PART I–XX. Sau khi hệ thống Claude đã được tái cấu trúc và kiểm chứng, mới tiếp tục P1 → P15 theo PART XVI. Không dừng lại sau Phase 0 để yêu cầu giao nhiệm vụ lần nữa.

Không có nghĩa vụ bảo tồn prototype cũ.

Không lấy UI hiện tại làm chuẩn.

Không lấy số lượng màn hình làm mục tiêu.

Không lấy cấu trúc code hiện tại làm mô hình Domain mặc định.

Không sử dụng DDD một cách hình thức.

Không lấy technical implementation thay thế cho business correctness.

Không lấy tài liệu tham khảo thay thế cho nguồn chuẩn Domain.

Không tự tạo financial calculations, business rules hoặc dữ liệu để lấp khoảng trống.

Không giữ các quy trình trùng lặp, vòng lặp vô nghĩa hoặc rule lỗi thời sau khi chúng đã được xác minh và có phương án loại bỏ an toàn.

Không hy sinh chiều sâu phân tích tài chính để đổi lấy sự đơn giản hình thức.

**Hãy xây dựng Finora từ bản chất của nghiệp vụ tài chính: cách các Domain được phân chia, cách các Bounded Context sở hữu trách nhiệm, cách các Entity liên kết, cách các Business Rules vận hành, cách dữ liệu được hình thành, cách phép tính được thực hiện, cách hiệu suất và rủi ro được phân tích, và cuối cùng là cách con người sử dụng những thông tin đó để ra quyết định.**

Mục tiêu không phải tạo ra một prototype đẹp hơn.

Mục tiêu là xây dựng một hệ thống có kiến trúc Domain đúng, nghiệp vụ nhất quán, dữ liệu có nguồn gốc, phép tính có căn cứ, màn hình có trách nhiệm rõ ràng, tương tác hoàn chỉnh, khả năng mở rộng và đủ vững chắc để trở thành nền tảng cho sản phẩm thực tế.

**BẮT ĐẦU P1 — REPOSITORY & PROTOTYPE FORENSIC AUDIT.**