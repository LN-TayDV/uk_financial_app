# UI Language Dictionary

**Machine SSOT (code):** [`dictionary.json`](./dictionary.json)  
**Human business UI terms (product):** [`../../../../../05-experience/VIETNAMESE-BUSINESS-DICTIONARY.md`](../../../../../05-experience/VIETNAMESE-BUSINESS-DICTIONARY.md)  
**Law:** `skills/01-constitution/FINAL-CONSTITUTION.md` §6 · `skills/RULES.md`

File này = bản đọc mapping **internal/RI → UI VI** (và danh sách cấm trên Business UI).  
Không thay dictionary nghiệp vụ ở `05-experience/`.

## Cấm trên Business UI

| Internal / EN | |
|---------------|--|
| Risk Intelligence | |
| SPA / SSOT | |
| Pulse | |
| Radar (như tên product) | |
| Belief | |
| Decision Delta / Delta (trừ tên KH) | |
| Gate / Gate RED | |
| FEKM / FKC / FKVF / FOE / SRE | |
| FT-VN-01 / FT-* | |
| Observatory (như brand kỹ thuật) | |
| Truth Layer / Hybrid SPA | |
| Demo Projection / Decision Truth | |
| Primary Evidence (để nguyên EN) | |
| Mental Model / Corpus (research) | |

## Mapping bắt buộc

| Internal Term | UI Term (VI) |
|---------------|--------------|
| Belief | Mức độ đánh giá / Mức độ tin cậy |
| Belief L / VL / M / H | Thấp / Rất thấp / Trung bình / Cao (+ câu giải thích trong presentation-model) |
| Decision Delta | Thay đổi so với đánh giá trước |
| Delta = None | Không thay đổi so với đánh giá trước |
| Evidence / Primary Evidence | Bằng chứng / Bằng chứng gốc |
| Gate | Trạng thái xử lý / Trạng thái kiểm soát |
| Gate RED | Chưa đủ dữ liệu xác nhận |
| Risk Radar | Tổng quan rủi ro / Ưu tiên rủi ro |
| Pulse | Cập nhật tình hình / Tình hình DN |
| Operating Pulse | Nhịp vận hành |
| Risk Intelligence | Phân tích rủi ro doanh nghiệp |
| FEKM / FT-* | *(ẩn — chỉ audit)* |
| Verification status: demo | Dữ liệu minh họa |
| Waiting for Primary | Đang chờ bằng chứng gốc từ hồ sơ thực tế |
| Approve / Reject (nếu hiện EN) | Phê duyệt / Từ chối |
| What-if | Thử kịch bản |
| Drill | Đào sâu |
| Board | Bảng tình hình |
| Ready | Sẵn sàng |
| Stale | Lỗi thời / chưa cập nhật |

## Mã màn (CF-01, R1…)

- Được giữ dạng mã nhỏ phụ (nav) vì là định vị vận hành.  
- Không dùng làm tiêu đề chính.  
- Tiêu đề chính = tên nghiệp vụ tiếng Việt.

## Demo entities

| Cũ (dễ nhầm thật) | Mới |
|-------------------|-----|
| Delta Logistics | Công ty Demo Vận tải A |
| Old Debt Co / Old Debt Co. | Công ty Demo Công nợ B |
| Green Build Ltd | Công ty Demo Xây dựng C |
| ABC Trading | Công ty Demo Thương mại D |
| (entity shell) Demo ABC | Công ty TNHH Demo ABC *(giữ — đã rõ Demo)* |
