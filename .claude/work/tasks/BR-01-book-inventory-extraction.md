# BR-01 — Book Inventory & Extraction Verification (3 Financial Books)

## 1. Identity
- **ID**: BR-01
- **Tên**: Book Inventory & Extraction Verification
- **Nhóm**: A — Book inventory và extraction
- **Mục tiêu**: Xác minh chính xác 3 cuốn sách tài chính (tác giả, phiên bản, số trang, mục lục, khả năng trích xuất), tạo inventory theo từng cuốn, đánh dấu trang cần OCR/công thức/biểu đồ/bản bảng, thiết lập trạng thái xử lý có thể tiếp tục.
- **Trạng thái**: **TODO**
- **Nguồn sách**: `.claude/knowledge/books/` (mỗi cuốn chỉ đọc, KHÔNG sửa sách)

## 2. Business Rationale
Không được suy đoán nội dung sách từ tên file hay kiến thức có sẵn. Trước khi nghiên cứu chương nào, phải xác minh rõ file tồn tại, toàn vẹn, ai viết, phiên bản nào, bao nhiêu trang, mục lục như vậy, trích xuất được văn bản hay chỉ hình ảnh (cần OCR). Inventory này là nền tảng cho toàn bộ chuỗi BR-02…BR-06 và là bằng chứng cho acceptance criterion #1 (mỗi cuốn có trạng thái tồn tại/truy xuất xác minh hoặc rõ ràng BLOCKED).

## 3. Dependencies
- **Tiên quyết**: Không (có thể chạy ngay, độc lập P1–P12)
- **Có thể chạy song song**: P1–P8, BR-02 (sau khi xong inventory)
- **Điều kiện mở khóa**: Không
- **Giai đoạn unlock**: BR-01 = DONE → mở khóa BR-02

## 4. Scope
- **Được phép sửa**: `.claude/work/evidence/BR-01-book-inventory.md`, `.claude/work/evidence/book-research/evidence-registry.md`, `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md`
- **Loại trừ**: KHÔNG sửa file sách (`.claude/knowledge/books/*.pdf` read-only), KHÔNG sửa code `uk.fn`/`uk.vue`/`uk.core`, KHÔNG tạo domain/entity/công thức từ sách, KHÔNG sao chép toàn bộ nội dung sách vào task/evidence

## 5. Sources of Truth
- `.claude/knowledge/books/Advances in Financial Machine Learning.pdf`
- `.claude/knowledge/books/Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf`
- `.claude/knowledge/books/Financial-Modeling.pdf`
- `pdfinfo` / `pdftotext` (công cụ trích xuất có sẵn trên máy)
- `.claude/work/ROADMAP.md` §Book References — **chỉ dùng làm tham chiếu tham nghịch, phải xác minh lại từ file PDF thực tế, không được coi là sự thật**

## 6. Current State (Verified by this task)
| # | File | Tác giả (pdfinfo) | Phiên bản/NXB | Trang (pdfinfo) | ISBN | Trích xuất văn bản |
|---|------|-------------------|---------------|-----------------|------|-------------------|
| 1 | Advances in Financial Machine Learning.pdf | López de Prado, Marcos | Wiley, 2018 | 393 | 978-1-119-48208-6 | OK (văn bản, không mã hóa) |
| 2 | Algorithmic Trading ... ernest chan.pdf | Ernie Chan | Wiley, 2013 | 225 | 978-1-118-46014-6 | OK (văn bản, không mã hóa) |
| 3 | Financial-Modeling.pdf | Simon Benninga (+ VBA bởi Benjamin Czaczkes) | MIT Press, 2014, Fourth Edition | 1143 | 978-0-262-02728-1 | OK (văn bản, không mã hóa) |

- Tác giả/phiên bản/số trang đã xác minh trực tiếp từ metadata PDF (pdfinfo), **không** suy đoán.
- Mục lục mục quan trọng đã trích xuất được (xem §7). Văn bản trích xuất được → không cần OCR cho phần đã kiểm tra; vẫn cần xác minh từng chương có công thức/biểu đồ/bản bảng bị mất khi trích xuất văn bản thuần.

## 7. Execution Steps
1. Xác minh file tồn tại, kích dung lượng, không hỏng (pdfinfo thành công) → ghi vào inventory.
2. Lấy metadata: tác giả, tiêu đề, nhà xuất bản, năm, ISBN, số trang, phiên bản PDF, mã hóa → ghi vào inventory.
3. Trích xuất mục lục (các trang đầu của mỗi cuốn) → ghi cấu trúc chương/mục và số trang bắt đầu.
4. Đánh dấu cho mỗi chương: có công thức toán học, bản bảng, biểu đồ, hình ảnh, nội dung có thể bị mất khi trích xuất văn bản thuần (cần OCR/xem ảnh).
5. Tạo inventory theo từng cuốn với trạng thái: `INVENTORIED` (xong bước 1–4) / `EXTRACTION_PENDING` / `EXTRACTION_PARTIAL` / `BLOCKED` (nếu không truy xuất được).
6. Ghi chú trang/chương cần xử lý ưu tiên (liên quan trực tiếp tới domain Finora hiện tại: tài doanh doanh, danh mục đầu tư, WACC, backtesting, rủi ro).
7. Tạo bản ghi trong evidence-registry với ID ổn định (xem §11).
8. Cập nhật STATUS.md + CHECKPOINT.md.
9. Không đánh dấu chương là "đã đọc" nếu chỉ mới inventory hoặc trích xuất một phần.

## 8. Deliverables
- `.claude/work/evidence/BR-01-book-inventory.md` — inventory 3 cuốn, trạng thái xử lý, trang cần OCR/công thức/bảng/biản đồ, liên kết số trang gốc.
- `.claude/work/evidence/book-research/evidence-registry.md` — sổ đăng ký bằng chứng (schema xem §11), bản ghi đầu tiên cho BR-01.
- `STATUS.md` updated (BR-01 state), `CHECKPOINT.md` updated (checkpoint BR-01).

## 9. Acceptance Criteria
- [ ] A1: Mỗi cuốn có bản ghi: file path, tên, tác giả, phiên bản, số trang, ISBN, trạng thái tồn tại/truy xuất xác minh hoặc rõ ràng BLOCKED.
- [ ] A2: Mục lục/chapter structure và số trang bắt đầu đã ghi kèm nguồn (số trang sách).
- [ ] A3: Đã xác định chương/trang có công thức, bảng, biểu đồ, hình ảnh, nội dung mất khi trích xuất (cần OCR).
- [ ] A4: Trạng thái xử lý mỗi cuốn rõ ràng (INVENTORIED / EXTRACTION_PENDING / PARTIAL / BLOCKED).
- [ ] A5: Nội dung trích xuất giữ liên kết với số trang gốc (không bịt mất trang).
- [ ] A6: Không có chương nào được đánh dấu "đã đọc" chỉ vì đã inventory.
- [ ] A7: Evidence-registry có bản ghi BR-01 với ID ổn định, nguồn, phiên bản, trạng thái xác minh.
- [ ] A8: STATUS.md + CHECKPOINT.md cập nhật.

## 10. Tests
- Không lệnh test hay build (chỉ xác minh file/pdfinfo/pdftotext).
- Kiểm tra: `pdfinfo <file>` thành công, `pdftotext <file> -` trả về văn bản không rỗng cho trang đầu.

## 11. Evidence
- `.claude/work/evidence/BR-01-book-inventory.md`
- `.claude/work/evidence/book-research/evidence-registry.md` — schema:
  - `evidence_id`: BR-01-<book>-<type>-<seq> (ví dụ BR-01-AML-INV-001)
  - `book`: tên file / tác giả / phiên bản
  - `chapter` / `section` / `page`: gốc (hoặc `inventory-wide` cho BR-01)
  - `content_supported`: nội dung được hỗ trợ
  - `verification_status`: DIRECTLY_VERIFIED / INFERRED / NOT_VERIFIED / NOT_EXTRACTABLE
  - `linked_domain_usecase`: domain/use case liên quan (hoặc `none-yet`)
  - `linked_test`: test liên quan (hoặc `none-yet`)
  - `source_file`: file bằng chứng (evidence md)

## 12. Exit Conditions
- **PASS**: Tất cả A1–A8, inventory file tạo xong, evidence-registry có bản ghi BR-01, STATUS/CHECKPOINT cập nhật.
- **FAIL**: Bất kỳ cuốn nào không truy xuất được và không được đánh dấu BLOCKED rõ ràng.
- **BLOCKED**: Nếu `pdfinfo`/`pdftotext` không chạy được hoặc file sách thiếu.

## 13. Checkpoint
- BR-01 = DONE → mở khóa BR-02
- Critical finding: sẽ ghi tại đây sau khi thực hiện (3 cuốn có sẵn, text extraction OK)
- Next unlockable: BR-02 (depends on BR-01)

## 14. Next Task
BR-02 (depends on BR-01)

## 15. Legacy Mapping
- Mới (không trùng P1–P12): BR-01 là responsibility chưa có trong task system hiện hữu.
- Integration point: BR-04 (domain impact) và P5 (formula provenance) sử dụng inventory này làm nguồn.
