# UC-DAT-010: Xác thực dữ liệu lịch sử

**Primary Actor:** QTV, KTT
**Stakeholders:**
- QTV (Quản trị dữ liệu): Chịu trách nhiệm chính về việc xác thực và xử lý lỗi dữ liệu
- KTT (Kế toán trưởng): Giám sát quá trình xác thực để đảm bảo tuân thủ quy định kế toán
- GD (Giám đốc): Xem tổng quan về chất lượng dữ liệuHistorical data

**Goal:** Xác thực và xử lý lỗi dữ liệu từ các kênh nạp để đảm bảo chất lượng dữ liệu trước khi dữ liệu được lưu vào kho dữ liệu lịch sử.

---

## Preconditions
- Có ít nhất một lượt nạp dữ liệu đã hoàn thành (LoadRun với status = COMPLETED)
- Có lỗi validation cần được xử lý (từ DAT-006 hoặc các màn hình nạp dữ liệu khác)
- Người dùng có vai trò QTV hoặc KTT

---

## Postconditions
- Tất cả lỗi đã được xử lý (đã được chap nhan, sua, bo qua hoặc ap dung quy tac)
- Các bản ghi dữ liệu liên quan đã được cập nhật trong kho dữ liệu lịch sử
- LoadRun liên tiếp được cập nhật với số lượng lỗi đã xử lý
- Metrics chất lượng dữ liệu trong DAT-001 đã được cập nhật

---

## Main Flow (UC-DAT-010)

1. **Bắt đầu quy trình xác thực**
   - Hệ thống tự động chuyển sang màn DAT-104-a sau khi nạp dữ liệu hoàn thành từ DAT-006
   - Hoặc người dùng chọn menu "Nguồn dữ liệu → Xác thực → Lịch sử dữ liệu"

2. **Hiển thị tóm tắt validation**
   - Hiển thị panel tóm tắt validation với:
     - Tổng số lỗi
     - Số lỗi nghiêm trọng (ERROR)
     - Số cảnh báo (WARNING)
     - Số thông tin (INFO)
     - Tổng số bản ghi được xử lý
     - Số bản ghi hợp lệ
     - Số bản ghi có lỗi

3. **Lọc và xem danh sách lỗi**
   - Người dùng có thể áp dụng bộ lọc để hiển thị chỉ ciertos loại lỗi:
     - Loại dữ liệu (TRANSACTION, POSITION, ORDER, etc.)
     - Hệ thống nguồn (BCTCInternal, BankFeed, etc.)
     - Mức độ严重性 (ERROR, WARNING, INFO)
     - Khoảng thời gian
   - Danh sách lỗi được hiển thị với các cột:
     - STT
     - Mã lỗi (validationRuleId)
     - Hệ thống nguồn (sourceSystem)
     - Loại dữ liệu (dataType)
     - Mô tả lỗi (errorDescription)
     - Hành động (combo box với các tùy chọn: Sua, Chap nhan, Tu choi, Ap dung quy tac)

4. **Xem chi tiết lỗi**
   - Khi người dùng click vào một hàng trong danh sách lỗi:
     - Hiển thị panel chi tiết lỗi với:
       - Mã lỗi: [validationRuleId]
       - Hệ thống nguồn: [sourceSystem]
       - Loại dữ liệu: [dataType]
       - Mã lỗi chung: [validation rule code như AMOUNT_NEGATIVE]
       - Mô tả: [errorDescription]
       - Giá trị gây ra lỗi: [invalidValue]
       - Dữ liệu bản ghi: [recordData dưới dạng JSON view]
       - Hành động xử lý:
         - [Chap nhan giá tri nay]
         - [Sua gia tri thanh ___] (ô nhập để sửa giá trị)
         - [Bo qua dong nay]
         - [Ap dung quy tac thay thế theo heuristics] (nếu có sẵn quy tắc)

5. **Xử lý lỗi riêng lẻ**
   - Khi người dùng chọn một hành động:
     - **Chap nhan**: 
       - Đánh dấu lỗi là "Đã chap nhan"
       - Ghi nhận người dùng và thời gian xử lý
       - Cho phép bản ghi dữ liệu này tiếp tục vào kho dữ liệu lịch sử
     - **Sua gia tri**:
       - Xác nhận giá trị mới nhập vào
       - Kiểm tra giá trị mới với tất cả validation rules áp dụng
       - Nếu hợp lệ: đánh dấu lỗi là "Đã sua", lưu giá trị mới, ghi nhận người dùng và thời gian
       - Nếu không hợp lệ: hiển thị lỗi validation và không cho phép lưu
     - **Tu choi**:
       - Đánh dấu lỗi là "Đã bo qua"
       - Ghi nhận người dùng và thời gian xử lý
       - Loại bỏ bản ghi dữ liệu này khỏi quá trình nạp
     - **Ap dung quy tac**:
       - Áp dụng quy tắc sửa đổi được chọn
       - Kiểm tra kết quả với validation rules
       - Nếu hợp lệ: đánh dấu lỗi là "Đã ap dung quy tac", lưu giá trị mới, ghi nhận người dùng và thời gian
       - Nếu không hợp lệ: hiển thị lỗi validation và không cho phép lưu

6. **Thực hiện thao tác lumped**
   - Khi người dùng chọn một hoặc nhiều lỗi và chọn thao tác lumped:
     - **Chap nhat tat ca**: Đánh dấu tất cả lỗi được chọn là "Đã chap nhan"
     - **Sua tat ca**: Yêu cầu nhập giá trị chung, áp dụng cho tất cả lỗi được chọn (kiểm tra hợp lệ)
     - **Bo tat ca**: Đánh dấu tất cả lỗi được chọn là "Đã bo qua"
     - **Ap dung quy tac lumped**: Áp dụng cùng một quy tắc cho tất cả lỗi được chọn

7. **Hoàn thành quy trình**
   - Khi tất cả lỗi đã được xử lý:
     - Hiển thị thông báo thành công
     - Cập nhật trạng thái LoadRun liên tiếp
     - Tự động chuyển sang màn hình tiếp theo trong quy trình nạp dữ liệu (hoặc quay lại menu chính nếu đây là bước cuối)
     - Cập nhật metrics chất lượng dữ liệu trong DAT-001

---

## Alternative Flows

### A1. Không có lỗi validation
- Tại bước 2: Nếu không có lỗi validation nào
  - Hiển thị thông báo: "Khong co loi xac thuc trong lan nap nay."
  - Tự động chuyển sang màn hình tiếp theo trong quy trình nạp dữ liệu

### A2. Lỗi khi áp dụng giá trị sửa
- Tại bước 5.2: Nếu giá trị mới vi phạm validation rules
  - Hiển thị lỗi validation cụ thể (ví dụ: "Gia tri phai la so duong")
  - Không cho phép lưu, người dùng phải sửa lại giá trị hoặc chọn hành động khác

### A3. Hết thời gian phiên
- Nếu người dùng không thực hiện bất kỳ hành động nào trong thời gian quy định (mặc định: 30 phút)
  - Hiển thị thông báo: "Phien lam viec da het han do vo tinh."
  - Yêu cầu đăng nhập lại để tiếp tục

### A4. Lỗi hệ thống
- Nếu có lỗi khi truy cập dịch vụ validation
  - Hiển thị banner lỗi: "Khong the lay du lieu loi xac thuc."
  - Hiển thị nút "Thu lai" để thử lại kết nối

---

## Non-Functional Requirements

### Performance
- Danh sách lỗi phải được tải trong vòng 2 giây cho tới 10,000 bản ghi
- Phản hồi cho từng hành động xử lý lỗi phải trong vòng 500ms
- Tóm tắt validation phải được cập nhật trong vòng 1 giây sau mỗi hành động

### Usability
- Giao diện phải cho phép xử lý ít nhất 50 lỗi/phút bởi người dùng có kinh nghiệm
- Hướng dẫn sử dụng phải được cung cấp qua tooltips trên tất cả các nút hành động
- Phải hỗ trợ thao tác bàn phím cho các hành động thườngใช้ (Enter để chap nhan, Esc để huy)

### Security & Privacy
- Chỉ người dùng có vai trò QTV hoặc KTT mới có quyền truy cập
- Tất cả hành động phải được ghi lại trong audit trail với user ID và timestamp
- Dữ liệu bản ghi chỉ được hiển thị trong phạm vi cần thiết để xử lý lỗi

---

## Data Requirements

### Input Data
- ValidationErrorDTO[] từ dịch vụ validation
- Thông tin LoadRun związ với batch validation hiện tại
- Danh sách validation rules適用 để hiển thị gợi ý sửa đổi

### Output Data
- Cập nhật trạng thái của mỗi ValidationErrorDTO (PENDING → ACCEPTED/CORRECTED/SKIPPED/RULE_APPLIED)
- Dữ liệu lịch sử đã sửa (nếu có)
- Audit trail entries cho mỗi hành động xử lý lỗi
- Updated LoadRun statistics

---

## Interface Requirements

### Inputs
- Nut "Loc" để áp dụng bộ lọc
- Nut "Xuat Excel" để xuất danh sách lỗi ra file Excel
- Nut "Chon tat ca" để chọn tất cả hàng trong danh sách hiện thị
- Nut "Bo loc chon" để hủy chọn đã làm
- Nut "Sua" ở mỗi hàng để mở xem chi tiết lỗi
- Nut "Chap nhan", "Sua gia tri", "Tu choi", "Ap dung quy tac" ở mỗi hàng
- Nut "Chap nhat tat ca", "Sua tat ca", "Bo tat ca" ở thanh công cụ

### Outputs
- Panel tóm tắt validation hiển thị metrics chất lượng dữ liệu
- Danh sách lỗi với khả năng sắp xếp theo bất kỳ cột nào
- Panel chi tiết lỗi khi người dùng chọn một hàng
- Thông báo thành công khi hoàn thành xử lý tất cả lỗi
- Banner lỗi khi có vấn đề kết nối hoặc validation

---

## Business Rules

### BR-DAT-010-01: Validation Error Identity
```
Mỗi validation error phải duy trì cùng một ID trong suốt vòng đời của nó,
từ lúc được phát hiện cho tới khi được xử lý hoặc bo qua.
```

### BR-DAT-010-02: Data Integrity on Correction
```
Khi sửa giá trị trong một validation error, giá trị mới phải tuân thủ
tất cả validation rules áp dụng cho loại dữ liệu và hệ thống nguồn cụ thể.
```

### BR-DAT-010-03: Irreversibility of Skip Action
```
Sau khi đánh dấu một validation error là "Bo qua", hành động này
không thể hoàn tác. Bản ghi dữ liệu sẽ bị loại bỏ vĩnh viễn khỏi batch nạp hiện tại.
```

### BR-DAT-010-04: Audit Trail Requirement
```
Mọi hành động xử lý validation error phải được ghi lại trong audit trail
kèm theo: user ID, timestamp, action type, và (nếu thích hợp) giá trị gốc và giá trị mới.
```

### BR-DAT-010-05: Completion Criteria
```
Quy trình xác thực chỉ được coi là hoàn thành khi tất cả validation errors
trong batch hiện tại đã được đưa vào một trong bốn trạng thái:
ACCEPTED, CORRECTED, SKIPPED, hoặc RULE_APPLIED.
```

---

## Terms and Glossary

| Term | Definition |
|------|------------|
| Validation Error | Một lỗi phát hiện trong quá trình nạp dữ liệu lịch sử, chỉ ra rằng một giá trị hoặc bản ghi không tuân thủ một hoặc nhiều validation rules |
| LoadRun | Một lần thực hiện quy trình nạp dữ liệu từ nguồn bên vào vào hệ thống, bao gồm việc đọc dữ liệu, validation, và chuẩn bị để lưu vào kho dữ liệu lịch sử |
| Historical Data Poit | Một bản ghi dữ liệu lịch sử đơn lẻ trong kho dữ liệu, chẳng hạn như một giao dịch tài chính, một snapshot vị danh mục, hoặc một lệnh mua/bán chứng khoán |
| Validation Rule | Một điều kiện cụ thể được sử dụng để kiểm tra tính hợp lệ của dữ liệu, ví dụ: "giá trị phải là số dương" hoặc "ngày phải nằm trong phạm vi cho phép" |
| Audit Trail | Bản ghi thời gian liên tục của tất cả các thay đổi đối với dữ liệu, bao gồm ai đã thay đổi gì và khi nào |