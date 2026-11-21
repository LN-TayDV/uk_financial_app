# BR-06 — Master Matrix Linkage & Acceptance Gate

## 1. Identity
- **ID**: BR-06
- **Tên**: Master Matrix Linkage & Acceptance Gate
- **Nhóm**: 3 — Artifact & khả năng tiếp tục nghiên cứu + Acceptance criteria
- **Mục tiêu**: Cập nhật ma trận `Master Prompt → Task → Book Evidence → Domain Impact → Test` trong hệ thống artifact hiện có hoặc mở rộng artifact phù hợp; liên kết tối thiểu tất cả artifact (inventory, chapter evidence, evidence records, concept/formula records, domain impact trace, change records, test evidence, checkpoint); thực hiện acceptance gate tất cả 10 tiêu chí nghiệm thu.
- **Trạng thái**: **TODO**
- **Depends on**: BR-05 (cần test evidence trước khi đóng gate)

## 2. Business Rationale
Task system phải xác định nơi lưu và cách liên kết tối thiểu các artifact, sử dụng vị trí thực tế của repository (không tạo hệ thống thứ hai nếu đã có nguồn chuẩn). Mỗi evidence record phải có ID ổn định; nguồn sách, phiên bản, chapter, số trang, nội dung được hỗ trợ, trạng thái xác minh, liên kết domain/use case/test. Sau khi hoàn thành, cập nhật ma trận Master Prompt → Task → Book Evidence → Domain Impact → Test.

## 3. Dependencies
- **Tiên quyết**: BR-05 = DONE (có test evidence)
- **Có thể chạy song secure**: Không (đóng gate sau tất cả BR-01…BR-05)
- **Điều kiện mở khóa**: BR-05 = DONE

## 4. Scope
- **Được phép sửa**: `.claude/work/evidence/book-research/BR-06-master-matrix.md`, `.claude/work/evidence/book-research/evidence-registry.md` (hoàn thiện), `.claude/work/ROADMAP.md` (§Book References — cập nhật trạng thái thực tế đã xác minh), `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md`
- **Loại trừ**: KHÔNG tạo hệ thống artifact song song ngoài `.claude/work/evidence/` và `.claude/knowledge/` (nguồn chuẩn hiện có), KHÔNG sửa code production, KHÔNG tự kết luận "đã nghiệm thu" nếu bất kỳ tiêu chí nào chưa đạt

## 5. Sources of Truth
- Tất cả artifact BR-01…BR-05 (`.claude/work/evidence/book-research/`)
- `.claude/work/ROADMAP.md` §Book References (cập nhật trạng thái xác thực)
- `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md`

## 6. Current State
- ROADMAP §Book References có bảng 3 cuốn nhưng **chưa được xác minh từ file PDF thực tế** (BR-01 sẽ cung cấp trạng thái thực tế). BR-06 phải cập nhật ROADMAP §Book References với kết quả xác minh BR-01.
- Chưa có ma trận Master Prompt → Task → Book Evidence → Domain Impact → Test.

## 7. Execution Steps
1. Tổng hợp tất cả artifact BR-01…BR-05 vào ma trận duy nhất: mỗi dòng = 1 task/change record, cột: Master Prompt (yêu cầu nghiệp vụ), Task (BR-01…BR-06), Book Evidence (sách, phiên bản, chapter, trang, evidence_id), Domain Impact (entity/data/calc/analytics/screen affected), Test (test ID, kết quả PASS/FAIL/NOT RUN).
2. Kiểm tra liên kết nhất quán: mỗi evidence_id trong registry phải có source_file, book/chapter/page, verification_status, linked_domain_usecase, linked_test (hoặc `none-yet` rõ ràng).
3. Cập nhật `.claude/work/ROADMAP.md` §Book References: ghi trạng thái tồn tại/truy xuất đã xác minh hoặc BLOCKED cho mỗi cuốn (từ BR-01), thay thế thông tin tham khảo chưa xác minh.
4. Chốt acceptance criteria #1–#10 (xem §9): đánh dấu mỗi tiêu chí PASS/FAIL/NOT RUN; bất kỳ FAIL nào → gate không được chius, ghi rõ lý do.
5. Cập nhật STATUS.md + CHECKPOINT.md (BR-06 = DONE hoặc BLOCKED lý do).
6. Ghi checkpoint cuối: trạng thái ma trận, kết quả gate, điểm còn chưa xác minh.

## 8. Deliverables
- `.claude/work/evidence/book-research/BR-06-master-matrix.md` — ma trận `Master Prompt → Task → Book Evidence → Domain Impact → Test`, kèm bảng acceptance criteria #1–#10 với trạng thái PASS/FAIL/NOT RUN.
- Cập nhật `.claude/work/ROADMAP.md` §Book References (trạng thái xác thực 3 cuốn).
- `STATUS.md` + `CHECKPOINT.md` cập nhật.

## 9. Acceptance Criteria (gate BR-06, tất cả 10 tiêu chí của yêu cầu)
- [ ] G1: Cả ba cuốn sách có trạng thái tồn tại và khả năng truy xuất được xác minh hoặc đánh dấu rõ BLOCKED. (BR-01)
- [ ] G2: Có task thực thi extraction, nghiên cứu theo chương, trích dẫn và xác minh bằng chứng. (BR-02, BR-03)
- [ ] G3: Có task truy vết kết quả nghiên cứu tới domain, entity, data, calculation, analytics, screen và test. (BR-04)
- [ ] G4: Có quy trình xử lý phát hiện domain sai/thiếu, phân biệt bằng chứng với suy luận. (BR-04)
- [ ] G5: Có cơ chế thực hiện thay đổi trong phạm vi được phép và chặn thay đổi vượt quyền. (BR-04, BR-05)
- [ ] G6: Có acceptance criteria, dependency và checkpoint cho từng đơn vị công việc. (BR-01…BR-06)
- [ ] G7: Có thể truy ngược từ một thay đổi domain tới bằng chứng và test liên quan. (evidence-registry evidence_id)
- [ ] G8: Không có tuyên bố đọc sách, xác minh công thức hoặc sửa domain nào mà không có bằng chứng. (mọi artifact có trich_dan_chinh_xac + trang)
- [ ] G9: Các task mới không trùng lặp trách nhiệm với task hiện hữu (P1–P12). (xem §15 từng task)
- [ ] G10: Các khoảng trống còn lại được ghi rõ, không bị che bởi trạng thái hoàn thành tổng thể. (checkpoint + diem_chua_xac_minh)

## 10. Tests
- Không lệnh test build. Kiểm tra: ma trận có đủ cột; mỗi evidence_id trong registry có source_file; mỗi task BR-01…BR-05 có checkpoint; acceptance criteria G1–G10 đều có trạng thái PASS/FAIL/NOT RUN.

## 11. Evidence
- `.claude/work/evidence/book-research/BR-06-master-matrix.md`
- `.claude/work/evidence/book-research/evidence-registry.md` (hoàn thiện, liên kết đầy đủ)
- `.claude/work/ROADMAP.md` (§Book References cập nhật)

## 12. Exit Conditions
- **PASS**: Ma trận tạo xong, G1–G10 đều có trạng thái (không bị bỏ trống), ROADMAP §Book References cập nhật trạng thái xác thực, STATUS/CHECKPOINT cập nhật.
- **FAIL**: Bất kỳ G nào = FAIL hoặc bị bỏ trống → gate không chius, ghi lý do, KHÔNG tự đánh dấu "đã nghiệm thu".
- **BLOCKED**: Nếu BR-01…BR-05 chưa DONE → BR-06 không thể chạy.

## 13. Checkpoint
- Ghi tại đây: trạng thái ma trận, kết quả gate G1–G10, điểm còn chưa xác minh, lần cập nhật cuối.
- Next unlockable: Hoàn thành chuỗi BR. Các change record từ BR-04 đã sẵn sàng nhập vào P5/P9/P11 khi đến phase.

## 14. Next Task
Hoàn thành chuỗi BR-01…BR-06. Sau khi BR-06 DONE:

**Luồng tiếp theo (không tự động, không qua BR):**
- Change records từ BR-04 (VERIFIED_ERROR / INFERRED_NEEDS_VERIFICATION) + test evidence từ BR-05 được chuyển vào các track thực hiện:
  - P5 (Formula Engine & Provenance): sửa công thức / FormulaCatalog trong `uk.fn/fn.ctx/fml/dom/formula/` + 1 test file `uk.core/tests/test_formula_*.py` (trong quyền P5).
  - P9 (Screen Implementation & Gap Closure): sửa domain entity, SPEC.md, prototype `index.vue` / `*.vm.ts` / `*.style.css`, thêm `*.test.ts` (trong quyền P9).
  - P2 (Domain & Design Audit): điều chỉnh domain entity / relationship / business rule nếu cần (s4-investment-architecture).
- **Mapping vào production (`uk.fn/fn.web/view/`)** là阶段 **P10 — Controlled Promotion**, chỉ thực hiện sau khi P9 DONE **và** user phê duyệt rõ ràng ("OK PROMOTE TO PRODUCTION"). BR chain **KHÔNG** tự mapping production, KHÔNG tự sửa `.claude/screens/` (READ-ONLY), KHÔNG tự sửa `uk.fn/fn.web/view/` (FORBIDDEN đến P10).

**Thứ tự cuối cùng:** BR-01…BR-06 (nghiên cứu + đề xuất) → P5/P9/P2 (thực hiện sửa domain/spec/prototype trong quyền) → P9 gap closure → P10 (mapping production, cần user approval) → P11 → P12.

## 15. Legacy Mapping
- Mới (không trùng P1–P12): BR-06 là responsibility chưa có.
- Integration point: ROADMAP §Book References là artifact hiện có được mở rộng (không tạo hệ thống thứ hai); change records BR-04/BR-05 feeds P5/P9/P2.

