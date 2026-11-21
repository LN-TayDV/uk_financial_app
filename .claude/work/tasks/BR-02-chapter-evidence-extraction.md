# BR-02 — Chapter-by-Chapter Evidence Extraction

## 1. Identity
- **ID**: BR-02
- **Tên**: Chapter-by-Chapter Evidence Extraction
- **Nhóm**: B — Chapter-by-chapter evidence extraction
- **Mục tiêu**: Với mỗi chương/phạm vi nội dung phù hợp của 3 cuốn sách, tạo artifact nghiên cứu có thể kiểm chứng (khái niệm, công thức, biến, đơn vị, giả định, phương pháp, ví dụ, bảng/biản đồ, giới hạn, trích dẫn chính xác với số trang, trạng thái bằng chứng).
- **Trạng thái**: **TODO**
- **Depends on**: BR-01 (inventory phải xong trước)

## 2. Business Rationale
Không sao chép tràn lan cả cuốn sách. Chỉ trích dẫn trực tiếp vừa đủ để chứng minh luận điểm, phần còn lại diễn giải trung thực và dẫn nguồn. Không tự tạo số trang, công thức, trích dẫn hay kết quả nghiên cứu. Mỗi artifact phải gắn liền với số trang gốc để có thể truy ngược và tiếp tục ở phiên Claude mới.

## 3. Dependencies
- **Tiên quyết**: BR-01 = DONE (inventory có mục lục + số trang)
- **Có thể chạy song song**: BR-02 có thể chia nhỏ theo cuốn và chương; mỗi chương là một đơn vị độc lập, có thể chạy bất kỳ thứ tự nào (ưu tiên chương liên quan trực tiếp tới domain Finora hiện tại).
- **Điều kiện mở khóa**: BR-01 = DONE
- **Không bắt đầu nghiên cứu đại trà toàn bộ ba cuốn nếu chưa xác định nhu cầu** — nhưng phải giữ inventory đầy đủ và kế hoạch nghiên cứu có hệ thống (đã làm ở BR-01).

## 4. Scope
- **Được phép sửa**: `.claude/work/evidence/book-research/BR-02-<book>-ch<NN>.md` (một file/chương), `.claude/work/evidence/book-research/evidence-registry.md` (thêm bằng chứng), `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md`
- **Loại trừ**: KHÔNG sao chép toàn bộ sách, KHÔNG tự tạo số trang/công thức/trích dẫn, KHÔNG đánh dấu chương "đã đọc" nếu chỉ trích xuất một phần, KHÔNG sửa domain/entity/công thức (đó là BR-04/P5/P9)

## 5. Sources of Truth
- File PDF từng cuốn tại `.claude/knowledge/books/` (xem inventory BR-01)
- Số trang gốc từ pdfinfo / mục lục sách
- `.claude/work/evidence/book-research/evidence-registry.md` (schema bằng chứng)

## 6. Current State
- Chưa có artifact chương nào. BR-01 sẽ cung cấp mục lục + số trang bắt đầu mỗi chương (nền tảng cho BR-02).
- Chương đề xuất ưu tiên đầu tiên (liên quan trực tiếp domain Finora: danh mục đầu tư, WACC, backtesting, rủi ro):
  - Financial Modeling (Benninga): Ch3 WACC (p64), Ch8 Portfolio Models (p197), Ch9 Efficient Portfolios (p221), Ch10 Variance-Covariance (p251), Ch20 Duration (p517), Ch28 VaR (p723).
  - Algorithmic Trading (Chan): Ch1 Backtesting (p1), Ch8 Risk Management (p169).
  - Advances in Financial ML (López de Prado): Ch1 (p3), Ch2 Financial Data Structures (p23), Ch3 Labeling (p43).
- Mỗi chương trên chỉ là **kế hoạch ưu tiên**, chưa được đánh dấu "đã đọc".

## 7. Execution Steps (lặp lại cho mỗi chương)
1. Mở chương tại số trang bắt đầu từ inventory BR-01.
2. Trích xuất: khái niệm và định nghĩa; công thức và ý nghĩa từng biến; đơn vị, quy ước dấu, giả định, điều kiện áp dụng; phương pháp/thuật toán/quy trình và ví dụ; bảng, biểu đồ, kết quả thí nghiệm liên quan.
3. Ghi nhận giới hạn, trường hợp không áp dụng, rủi ro diễn giải sai.
4. Ghi trích dẫn chính xác: tác giả, sách, phiên bản, chương/mục, số trang.
5. Gán trạng thái bằng chứng: `DIRECTLY_VERIFIED` (đã đọc trực tiếp từ trang đó) / `INFERRED` (diễn luận từ nội dung sách) / `NOT_VERIFIED` / `NOT_EXTRACTABLE` (công thức/bản bảng bị mất, cần OCR/xem ảnh).
6. Tạo artifact file `BR-02-<book>-ch<NN>.md` với schema §8.
7. Đăng ký mỗi bằng chứng vào evidence-registry với ID ổn định (§9).
8. Ghi checkpoint: cuốn, chương, mục, trang cuối cùng đã xử lý (để tiếp tục ở phiên mới).
9. Không đánh dấu chương "đã đọc" trừ khi toàn bộ mục nội dung của chương đã được xử lý.

## 8. Deliverables (per chapter)
- `.claude/work/evidence/book-research/BR-02-<book-slug>-ch<NN>.md` — artifact nghiên cứu chương, schema:
  - `book`, `tác giả`, `phiên bản`, `chương`, `mục`, `số trang bắt đầu–kết thúc`
  - `khach_quan_va_dinh_nghia`, `cong_thuc_va_bien`, `don_vi_quy_cong_dau`, `giai_thuat_va_vi_du`, `bang_bieu_do_ket_qua`, `gioi_han_va_rui_ro`, `trich_dan_chinh_xac`, `trang_thai_by_chung`
- `.claude/work/evidence/book-research/evidence-registry.md` — thêm bản ghi cho mỗi bằng chứng chương.

## 9. Evidence-registry schema (mỗi bằng chứng)
- `evidence_id`: BR-02-<book-slug>-ch<NN>-<sec>-<seq> (ví dụ BR-02-benninga-ch03-WACC-001)
- `book`, `chapter`, `section`, `page` (gốc)
- `content_supported`: nội dung được hỗ trợ
- `verification_status`: DIRECTLY_VERIFIED / INFERRED / NOT_VERIFIED / NOT_EXTRACTABLE
- `linked_domain_usecase`: domain/use case Finora liên quan (hoặc `none-yet`)
- `linked_test`: test liên quan (hoặc `none-yet`)
- `source_file`: file artifact evidence

## 10. Tests
- Không lệnh test build. Kiểm tra định dạng: mỗi artifact có `trich_dan_chinh_xac` kèm số trang và `trang_thai_by_chung` không rỗng.

## 11. Evidence
- `.claude/work/evidence/book-research/BR-02-*.md` (từng chương)
- `.claude/work/evidence/book-research/evidence-registry.md`

## 12. Exit Conditions
- **PASS**: Ít nhất một chương đã được trích xuất thành artifact có trích dẫn số trang + trạng thái bằng chứng + đăng ký evidence-registry; checkpoint ghi chương/trang dừng.
- **FAIL**: Trích xuất không giữ số trang gốc, hoặc tự tạo công thức/trích dẫn, hoặc đánh dấu chương "đã đọc" chưa xong.
- **BLOCKED**: Nếu chương cần OCR và không có công cụ OCR → đánh dấu `NOT_EXTRACTABLE`, ghi lý do, chuyển chương kế tiếp.

## 13. Checkpoint
- Ghi tại đây sau khi thực hiện: cuốn / chương / mục / trang cuối cùng đã xử lý.
- Next unlockable: BR-03 (depends on BR-02 có ít nhất một bằng chứng domaine liên quan)

## 14. Next Task
BR-03 (depends on BR-02)

## 15. Legacy Mapping
- Mới (không trùng P1–P12): BR-02 là responsibility chưa có.
- Integration point: BR-03 sử dụng bằng chứng BR-02 để validate lý thuyết phương pháp tài chính.
