# SPA Design Language Standard

**SSOT cho 46 màn.** Sửa UI phải tuân chuẩn này trước — không dịch ad-hoc từng màn.

| Tài liệu | Vai trò |
|----------|---------|
| [`UI-LANGUAGE-DICTIONARY.md`](./UI-LANGUAGE-DICTIONARY.md) | Internal → UI tiếng Việt |
| [`dictionary.json`](./dictionary.json) | Mapping máy đọc được (scan/apply) |
| [`COMPONENT-STANDARD.md`](./COMPONENT-STANDARD.md) | Tên component theo business concept |

## Mục tiêu sản phẩm

**Hệ thống hỗ trợ quyết định cho DN Việt Nam** (CFO · CBTD · Ủy ban · Ban điều hành).  
Không phải: AI model dashboard / research notebook.

## Quy tắc vàng

1. **User-facing = 100% tiếng Việt** (trừ ký hiệu tài chính bắt buộc: ROE, ROA, CIC, BCTC, VAT khi đã quen ngành — lần đầu có chú thích ngắn nếu cần).
2. **Business Meaning ≠ Model Mechanism** — không hiện FT, Belief, Delta, Gate, FEKM, Ontology, SSOT trên UI thường.
3. **Một dictionary** — mọi màn dùng cùng mapping; cấm tự dịch lệch.
4. **Demo phải nhận là Demo** — tên KH mẫu rõ ràng, không giả khách thật.
5. **Technical class/ID** được giữ trong source (pulse-grid, radar-grid…) nếu đổi gây rủi ro; **không** lộ ra text UI.
6. **Audit mode** (`?audit=1`) mới được hiện mã nội bộ.

## Cấu trúc màn chuẩn (IA)

Mọi màn nghiệp vụ **bắt buộc** hai lớp:

### A. Decision Summary Layer (chung — TruthStore)

Khối **Ngữ cảnh quyết định** (`.di-ctx` hoặc `#di-home-brief` / `#OBSERVE-00`):

1. Trạng thái DN  
2. Mức độ tin cậy  
3. So với đánh giá trước  
4. Bằng chứng  
5. Khuyến nghị  

Nguồn: `PresentationModel.toExecutiveView(TruthStore)` — màn **không** tự invent.

### B. Detail Analysis Layer (màn sâu)

Phân tích chi tiết · drill-down · số vận hành minh họa.  
Vai trò: **supporting** — không thay thế kết luận từ lớp A.

Thứ tự đọc:

1. Header / ngữ cảnh DN  
2. **Ngữ cảnh quyết định (A)**  
3. Cue phân tích hỗ trợ (banner cũ demote)  
4. Phân tích chi tiết (B)  
5. Hành động vận hành (nếu có)  

## Chế độ

| Mode | Ai dùng | Hiện gì |
|------|---------|---------|
| Business (mặc định) | CFO/CBTD | Dictionary UI terms only |
| Audit / Dev | Kỹ thuật | Có thể hiện FT, Belief, mã màn… |

## Khi thêm text mới

1. Tra `dictionary.json` — có sẵn thì dùng đúng UI term.  
2. Chưa có → bổ sung dictionary **trước**, rồi mới ghi vào màn.  
3. Không hard-code tiếng Anh research vào HTML.
