# TASK — FINAL VERIFICATION AND CLOSEOUT: TROUBLED-LEAF WORKTREE

Tiếp tục trực tiếp trên worktree `troubled-leaf`, dựa trên các thay đổi hiện có. Không viết lại những phần đã hoạt động và không mở rộng phạm vi không cần thiết.

## 1. Xác minh trạng thái hiện tại

Kiểm tra Git diff và xác nhận:

- Frontend `vue-tsc --noEmit` và build thành công.
- 32 backend tests đã chạy thành công: 22 ingestion, 7 database safety và 3 end-to-end.
- Danh sách file thực sự thay đổi khớp với Git diff.
- Không giả định có `stores/course.ts` hoặc 21 file Vue khi cấu trúc repo thực tế không có các file đó.

Không sửa file chỉ để làm cho số lượng file khớp với mô tả nhiệm vụ cũ.

## 2. Kiểm tra hồi quy theo từng thay đổi

Xác minh hành vi thực tế của các thay đổi sau:

1. **Division by zero:** các trường hợp mẫu số bằng 0, dữ liệu rỗng và giá trị không hợp lệ được xử lý an toàn; không trả về kết quả tài chính sai hoặc gây lỗi giao diện.
2. **Baseline comparison:** giá trị cơ sở và giá trị hiện tại được so sánh nhất quán; trường hợp không có baseline được hiển thị rõ.
3. **Modal flow:** mở, đóng, lưu hoặc hủy modal hoạt động đúng; trạng thái và dữ liệu không bị mất ngoài ý muốn.
4. **API adapter:** xử lý đúng cả response thông thường và response được bọc trong envelope; không âm thầm che giấu lỗi hoặc làm sai kiểu dữ liệu.
5. **Router:** truy cập đường dẫn cũ và điều hướng tới `/knowledge` hoạt động đúng; không tạo vòng lặp redirect hoặc làm hỏng deep links hợp lệ.
6. **KnowledgeDetailModal:** bỏ qua yêu cầu lấy merge history khi không cần, nhưng vẫn tải đầy đủ dữ liệu bắt buộc và xử lý lỗi đúng.

## 3. Kiểm tra frontend thực tế

Nếu môi trường có trình duyệt tự động, chạy các luồng quan trọng trên giao diện thật:

- Điều hướng tới `/knowledge`.
- Mở và đóng Knowledge Detail Modal.
- Xác minh dữ liệu sau khi API trả response có envelope.
- Kiểm tra baseline comparison.
- Kiểm tra trường hợp chia cho 0.
- Xác nhận không phát sinh lỗi console hoặc request không cần thiết.

Nếu không thể chạy trình duyệt, ghi rõ phần nào chỉ được xác minh qua build, type-check hoặc unit tests. Không tuyên bố đã kiểm thử UI end-to-end nếu chưa thực hiện.

## 4. Chạy kiểm thử cuối

- Chạy lại frontend type-check và build.
- Chạy các backend tests liên quan.
- Kiểm tra Git diff để phát hiện thay đổi ngoài ý muốn.
- Kiểm tra không có file debug, artifact hoặc thay đổi không liên quan.
- Không xóa hoặc ghi đè các thay đổi có sẵn của người dùng.

## 5. Báo cáo đóng việc

Trả lời ngắn gọn bằng tiếng Anh, nêu:

- Các kiểm tra đã chạy và kết quả thực tế.
- Các luồng đã kiểm chứng.
- Những gì chưa kiểm thử.
- Danh sách file thay đổi theo Git diff.
- Có lỗi còn tồn tại hay không.

Chỉ kết luận hoàn tất trong phạm vi đã được xác minh. Không tạo báo cáo mới nếu có thể ghi nhận vào checkpoint hoặc tài liệu công việc hiện có.
