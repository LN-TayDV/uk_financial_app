# Quy tắc — Luôn đánh giá lại BA sau mỗi lần sửa

> **Bắt buộc.** Mọi thay đổi đặc tả màn / product BA / catalog / schema mock phải kèm **đánh giá lại** trong cùng phiên làm việc (không để “đánh giá sau”).

**SSOT điểm số:** [`99-danh-gia-san-sang.md`](./99-danh-gia-san-sang.md)  
**Review ERP (khi đụng phạm vi/kiến trúc):** [`99-review-erp-world-models.md`](./99-review-erp-world-models.md)

---

## 1. Khi nào phải chạy lại đánh giá

| Sự kiện | Bắt buộc cập nhật |
|---------|-------------------|
| Thêm / sửa / xóa màn trong `financial-screens/` | `99-danh-gia-san-sang.md` (+ README version nếu đổi phạm vi) |
| Sửa `product/10–17` (scope, domain, API, NFR…) | `99` + đồng bộ scorecard liên quan |
| Sửa schema / sample `mock/` | `99` mục DATA + G2 readiness |
| Sửa catalog charts / formulas / params | `99` mục Multi-period / Formula |
| Cắt hoặc mở lại In/Out (EXP, ACC, Budget…) | `99` **và** `99-review-erp-world-models.md` |
| Chỉ sửa typo / link gãy | Không bắt buộc tăng version; vẫn ghi 1 dòng Nhật ký nếu đổi nghĩa |

---

## 2. Checklist đánh giá lại (copy vào cuối phiên)

```text
[ ] 1. Diff phạm vi: In / Signal / Out còn khớp product/10 không?
[ ] 2. Màn mới đã vào README + nguyên tắc menu chưa?
[ ] 3. API / domain / UAT có lỗ so với màn mới không? (liệt kê gap)
[ ] 4. Chấm lại scorecard thấu kính B (Decision) — bảng số trong 99
[ ] 5. Cập nhật Gates G0–G3 + “Còn lại”
[ ] 6. Tăng version nhỏ 99 (vd 1.6 → 1.7) + 1 đoạn “Thay đổi so với bản trước”
[ ] 7. Nếu đụng SoR/SoI hoặc ERP map → cập nhật 99-review
```

---

## 3. Thang điểm (không đổi cách chấm giữa các lần)

| Thấu kính | Dùng để | Không dùng để |
|-----------|---------|----------------|
| **A. Full ERP FI-CO** | Liệt kê Out tường minh | Ra quyết định roadmap insight |
| **B. Decision Analytics / SoI** | Verdict kickoff | — |
| DATA foundation | Chất lượng intake | Thay cho B |
| Multi-period / Table·TS | UX phân tích đa kỳ | Thay cho governance P0 |

Thang **/5**. Verdict kickoff: thấu kính **B ≥ 4,5** và G0 Done + G1 Scope signed (hoặc waiver ghi rõ).

---

## 4. Format bắt buộc trong `99-danh-gia-san-sang.md`

1. Version + ngày + “sau thay đổi gì”  
2. Verdict nhanh (bảng điểm)  
3. Thay đổi so với bản trước  
4. Scorecard chi tiết (nhóm năng lực)  
5. Đồng bộ tài liệu — **gap tìm thấy khi đánh giá** (đóng ngay hoặc xếp backlog)  
6. Gates G0–G3  
7. Khuyến nghị bước tiếp  

---

## 5. Agent / BA human

Khi sửa BA docs trong chat hoặc PR:

1. Sửa xong → **chạy checklist §2**  
2. Ghi kết quả vào `99` (không chỉ nói miệng)  
3. Không tuyên bố “ready” nếu chưa cập nhật `99` trong cùng thay đổi  

---

*Rule này là một phần DNA vận hành BA pack — song song rule Table·TS·Đa kỳ trên financial-screens.*
