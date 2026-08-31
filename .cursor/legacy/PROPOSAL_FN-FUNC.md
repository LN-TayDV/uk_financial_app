# PROPOSAL — `fn-func` registry entry

> Theo yêu cầu: **không sửa ngay** — chỉ phân tích + đưa Proposal, chờ phê duyệt trước khi làm bất
> kỳ thay đổi nào (kể cả tạo `screens/fn-func/` hay đổi registry).

---

## 1. Phân tích

### Vai trò ban đầu — đã xác nhận, KHÔNG phải screen bị mất folder

Điều tra bằng git log + grep toàn repo (không chỉ `.claude/`) cho kết quả khác hẳn giả thuyết ban
đầu ở `SKILL_AUDIT.md` v1 ("có thể ai đó xoá nhầm folder"):

| Bằng chứng | Kết quả |
|---|---|
| `git log --all --grep="fn-func"` | 0 commit — chưa từng có lịch sử riêng cho "fn-func" như 1 tên |
| Code thật tại `uk.fn/fn.ctx/func/` | **Có thật, đầy đủ** — 92 file Java, đủ 6 module Gradle (`dom/app/infra/ws/pub/pubimp`), có build output đã compile |
| WS layer | `func.ws.formula.FormulaWebService` — endpoint thật (NPV, APV debt scenario, EBIT stress, Miller-Orr...) |
| Người tiêu thụ | `uk.com/.../demo/001/a/pages/finance-formulas/*` (Finance Formula Calculator của `com-demo-001`) gọi trực tiếp qua `finance-formula-api.ts` |

**Kết luận vai trò:** `fn-func` **không phải 1 màn UI** — là **module backend thuần** (formula
engine, SSOT công thức #1–510), package Java `func.*`. Registry ghi đúng: "Corporate
finance formulas (RWJ/BKM/BMA/Hull, SSOT #1–510) · `uk.fn/fn.ctx/func/` · DOM+WS+Finance scenario
#491–510 · golden benchmarks". Đây là entry hợp lệ, không phải lỗi dữ liệu.

### Có còn cần thiết không

**Có — đang được dùng thật.** `com-demo-001` (chính màn `ready` còn lại trong registry) phụ thuộc
trực tiếp vào endpoint này để chạy Finance Formula Calculator. Xoá entry này khỏi registry sẽ làm
mất dấu vết rằng `com-demo-001` phụ thuộc 1 module BE khác — không nên xoá.

### Có đang được Skill nào sử dụng không

- `registry.md` liệt kê trực tiếp (bảng Screens).
- Không có `screens/fn-func/` nên không Skill nào (`screen-ba`, `screen-coder`...) có thể chạy đủ
  quy trình BA/Coder/Review/Test **cho chính module này** — nếu có bug trong `FormulaWebService`,
  agent sẽ không có `workflow.md`/`risk-matrix.md`/`test-matrix.md` để theo, phải tự suy diễn.
- Gián tiếp: mọi Skill làm việc với `com-demo-001` (đặc biệt phần Finance Formula Calculator) đang
  *ngầm* phụ thuộc `fn-func` mà không có tài liệu nào nói rõ quan hệ 2 chiều này.

### Có thể hợp nhất vào Skill khác không

Không cần **Skill mới** — nhưng cần quyết định **loại entry registry** cho nó. 2 phương án:

| Phương án | Mô tả | Ưu điểm | Nhược điểm |
|---|---|---|---|
| **A — Coi là "screen ảo"** | Tạo đủ `screens/fn-func/` (AGENT.md, workflow.md, risk-matrix.md...) như 1 màn bình thường dù không có UI | Nhất quán barem, Gate G3/G4 áp được | Ép khuôn "screen" cho 1 thứ không phải screen — nhiều mục (workflow-fe-map.md, ProgramsManager...) sẽ ghi "không áp dụng", tạo file rỗng hình thức |
| **B — Thêm loại registry mới "Backend Module"** | `registry.md` có 2 bảng: "Screens" (hiện có) + "Backend Modules" (mới) — `fn-func` chuyển sang bảng mới, có barem riêng nhẹ hơn (không cần workflow-fe-map/ProgramsManager, có cần API contract doc + test) | Đúng bản chất, không ép khuôn | Đổi cấu trúc `registry.md` + có thể cần barem mới cho loại này — đúng loại thay đổi **"Đổi kiến trúc thư mục"/"Thay đổi Knowledge Structure"** cần Proposal |

**Khuyến nghị: Phương án B** — vì đúng nguyên tắc Architecture Consistency (không ép 1 khái niệm
vào khuôn sai chỉ để khớp form có sẵn), nhưng **đây chính là loại thay đổi cần phê duyệt trước**
theo đúng luật đã đặt ra (Đổi kiến trúc thư mục / Knowledge Structure).

### Nếu loại bỏ (xoá khỏi registry) thì ảnh hưởng gì

**Không khuyến nghị loại bỏ** — sẽ làm mất:
- Dấu vết `com-demo-001` phụ thuộc 1 module BE thật đang chạy.
- Điểm neo duy nhất hiện có để tra "công thức #1-510 nằm ở đâu trong code thật" (nếu không có dòng
  này trong registry, người mới phải tự tìm `uk.fn/fn.ctx/func/` bằng cách khác).

---

## 2. Đề xuất (chờ phê duyệt — CHƯA thực hiện)

1. **Không đổi trạng thái `ready`** — đúng, có bằng chứng thật.
2. **Không tạo `screens/fn-func/` theo khuôn screen thông thường** (Phương án A) — sai bản chất.
3. **Đề xuất Phương án B**: thêm 1 bảng "Backend Modules" riêng trong `registry.md`, tách khỏi bảng
   "Screens" — cần Migration Plan riêng (bảng mới, barem tối giản cho loại module này, cập nhật
   `bareme.md`/`framework/README.md` Gate để công nhận loại entry thứ 2). Đây là thay đổi cấu trúc
   thật, đúng loại cần chờ phê duyệt.
4. Trong lúc chờ quyết định Phương án B: giữ nguyên hiện trạng, chỉ thêm 1 dòng chú thích ngắn ở
   `registry.md` (loại thay đổi "Documentation inconsistency" — an toàn) làm rõ đây là module BE,
   không phải screen thiếu folder — **đã áp dụng trong Batch 1** (xem `CHANGELOG.md`), tách biệt
   khỏi quyết định kiến trúc lớn hơn ở mục 3.

## 3. Impact nếu KHÔNG làm gì thêm (giữ nguyên ngoài chú thích đã thêm)

Thấp — `fn-func` vẫn hoạt động đúng, chỉ là chưa có barem riêng cho loại "backend module". Rủi ro
duy nhất: nếu có bug thật trong `FormulaWebService`, Screen Agent workflow hiện tại không có tài
liệu chuyên biệt để theo — nhưng đây là rủi ro đã tồn tại từ đầu, không phải rủi ro mới phát sinh
từ quyết định "chưa làm gì thêm" hôm nay.
