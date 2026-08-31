# 99 — Đánh giá sẵn sàng BA (v1.18)

> **Ngày:** 21/07/2026
> **Thay đổi so với v1.17:** Chạy lại đánh giá theo `00-quy-tac-danh-gia-lai-ba.md` — 3 sự kiện bắt
> buộc tái đánh giá tích lũy chưa chấm: **CFO-07/08/09** (thêm 18/07/2026), **giải thể phân hệ TS**
> vào HOME-00 (19/07/2026), **module SIIF** thêm mock Hub thăm dò (20/07/2026).
> Gap: [`_GAP-REVIEW.md`](../financial-screens/screens/_GAP-REVIEW.md) **v1.8** (chấm CFO-07/08/09
> đã có trong v1.8 — không đổi; predate giải thể TS + SIIF, xem mục 5 "Đồng bộ tài liệu" bên dưới)

---

## Verdict

| Thấu kính | Điểm /5 | Ghi chú |
|-----------|:-------:|---------|
| A. ERP FI-CO | **2,2** | Out — không đổi |
| B. Decision / SoI | **4,97** | Không đổi — CFO-07/08/09 sâu hơn trong biên đã có, không mở biên mới; TS giải thể là tái tổ chức UI (năng lực giữ nguyên, đã xác nhận nhúng đủ vào HOME-00 + màn sở hữu chỉ tiêu), không trừ điểm |
| Per-screen deliverable | **4,94** | ↑ từ 4,92 — CFO-07 (benchmark ngành), CFO-08 (EFN/Pro forma/Dupont dự phóng), CFO-09 (cổ tức/mua lại/phát hành) đã qua review `_GAP-REVIEW.md` v1.8, đóng gap thật, giữ B-tier |
| Scope clarity | **4,9** | Không đổi |
| Formula leverage | **4,75** | ↑ từ 4,7 — CFO-08/09 bổ sung EFN/g*, Accretion-Dilution `#237`, cổ tức phần dư vào phạm vi công thức đã phủ |
| Integration (G11) | **4,6** | Không đổi — A BA xong; B–D mở |
| **SIIF (module thăm dò)** | **Không chấm trên thang B** | Ngoài `10-product-scope-boundary.md`, không tính vào 46 màn Catalog — xem mục riêng bên dưới |

**G1 Scope signed** vẫn Pending (đủ walkthrough).

---

## Checklist (theo `00-quy-tac-danh-gia-lai-ba.md` §2)

```text
[x] 1. Diff phạm vi: CFO-07/08/09 + TS→HOME-00 + SIIF đối chiếu product/10 — khớp,
       product/10 §3.1 đã tự cập nhật dòng TS trước phiên này
[x] 2. Màn mới (CFO-07/08/09) đã có trong README catalog (46 màn) + index.html — đúng
[x] 3. API/domain/UAT gap so màn mới — CFO-08/09 dùng lại `/cfo/*` sẵn có (không API mới cần BA
       thêm); SIIF chưa có API/domain (đúng — P-Explore, chưa Phase 0)
[x] 4. Chấm lại scorecard thấu kính B → không đổi 4,97; per-screen 4,94; formula leverage 4,75
[x] 5. Cập nhật Gates G0–G3 — không đổi trạng thái
[x] 6. 1.17 → 1.18
[x] 7. Không đụng SoR/SoI hoặc ERP map lần này (CFO-07/08/09 nằm trong biên Core CFO đã duyệt;
       TS dissolution là UI refactor, không đổi domain/SoR-SoI; SIIF là module riêng ngoài scope) —
       không bắt buộc cập nhật `99-review-erp-world-models.md` theo tiêu chí §1, nhưng xem gap dưới
```

---

## Thay đổi chính (3 sự kiện, theo thứ tự thời gian)

1. **CFO-07/08/09 (18/07/2026):** +3 màn Main CFO (benchmark ngành, hoạch định tăng trưởng/EFN,
   cổ tức-mua lại-phát hành) + `SET-CFO-04` + 2 tab mới `MAIN-CFO-03`. Đóng gap đã ghi nhận từ
   `99-review-erp-world-models.md` §7.2 (Budget/Plan — CFO-08 đóng một phần góc nhìn dự phóng tăng
   trưởng, **không** đóng gap Budget vs Actual đầy đủ, vẫn P1 mở) và gap "Benchmark ngành" (đóng
   trọn qua CFO-07). Đã qua review `_GAP-REVIEW.md` v1.8: CFO-07 sửa terminology + thêm Δ8Q;
   CFO-08 không cần sửa; CFO-09 sửa 1 bug thật (tham số `k` Gordon growth).
2. **Giải thể phân hệ TS (19/07/2026):** `MAIN-TS-01/02/03`, `SET-TS-01/02` (5 màn) xóa khỏi
   catalog active. Năng lực đa kỳ theo-từng-chỉ-tiêu nhúng vào màn sở hữu (CFO-01, APAR-01,
   SET-CFO-01…); 3 công cụ đa-chỉ-tiêu không chủ sở hữu tự nhiên (ma trận 6 gói, overlay đa chuỗi,
   so 2 kỳ) chuyển thành 3 section mới trong `HOME-00` (`#home00-matrix`, `#home00-multiseries`,
   `#home00-compare2`). Chi tiết: [`financial-screens/TS/README.md`](../financial-screens/TS/README.md)
   (giữ làm hồ sơ lịch sử, đã gắn banner deprecated). **Không trừ điểm B** — đây là tái tổ chức UI,
   không cắt năng lực; xác nhận qua `product/10-product-scope-boundary.md` §3.1 (dòng Multi-period
   workspace đã tự cập nhật trỏ về HOME-00 trước phiên đánh giá này).
3. **Module SIIF thêm mock Hub (20/07/2026):** 1 màn `MAIN-SIIF-00` (Hub — chọn hồ sơ quốc gia ×
   loại dự án × kỳ hạn, tổng quan 5 lớp rủi ro) dựng xong; 5 màn quyết định + 1 setting
   (`MAIN-SIIF-01…05`, `SET-SIIF-01`) **chưa dựng**. Domain reference đầy đủ ở
   [`siif-country-risk/README.md`](../siif-country-risk/README.md) (10 giai đoạn nghiên cứu + vòng
   tự phản biện, 3 lỗ hổng đã vá). **Xếp loại P-Explore** — module thăm dò tường minh **ngoài**
   `10-product-scope-boundary.md` và **không tính vào 46 màn Catalog MVP** (đã ghi rõ trong
   `financial-screens/screens/README.md` mục "SIIF — module thăm dò"). Chưa qua Discovery/Phase 0,
   chưa có screen key registry — **không đưa vào thang điểm Verdict B** (thang B đo mức sẵn sàng
   kickoff MVP Decision Analytics; SIIF là domain research + 1 mock thăm dò, chưa phải deliverable
   MVP). Đánh giá độ trưởng thành riêng theo thang của chính domain doc: 2/7 phân hệ rủi ro
   "trưởng thành cao" (Macro-EWS), phần lớn còn lại "trưởng thành trung bình" hoặc kịch bản định
   tính có chủ đích (Địa kinh tế) — **không có phân hệ nào 0% hoàn thành**, nhưng UI mới có 1/7 màn
   quy hoạch. Kết luận: **đúng vị trí P-Explore**, chưa đủ điều kiện thăng cấp P1/Core.

---

## Gaps còn lại

| ID | Mức | Việc |
|----|:---:|------|
| Gate Scope | — | Walkthrough + ký |
| G11-B | P1 | BankBalanceSnapshot |
| E4–E6, E8 | P1 | DATA/SET-CFO/**HOME-00 (đa kỳ)**/FORM *(đổi tên tham chiếu từ "TS" — module đã giải thể, năng lực nay nằm ở HOME-00, nội dung gap E4–E6/E8 không đổi)* |
| G8 | P1 | Tag `#n` |
| Budget/Plan vs Actual | P1 | Vẫn mở — CFO-08 (EFN/dự phóng) không thay thế được Budget vs Actual đầy đủ; xem `99-review-erp-world-models.md` §7.2 #1 |
| SIIF Phase 0 | P-Explore | Chưa qua Discovery/registry; 5 màn quyết định + 1 setting chưa dựng mock |

---

## Đồng bộ tài liệu — gap tìm thấy khi đánh giá

| Tài liệu | Tình trạng khi đối chiếu | Xử lý |
|----------|---------------------------|-------|
| `99-review-erp-world-models.md` | Vẫn ghi **v1.6 / 15/07/2026**, tự khai "đồng bộ điểm với 99 v1.7" — đã lệch 2 phiên bản (99 hiện là v1.18); nội dung Taxonomy/Verdict §1–§5 (ERP module scorecard, Decision/World models breakdown) chưa phản ánh CFO-07/08/09/TS/SIIF | **Không sửa trong phiên này** — ngoài yêu cầu task hiện tại (chỉ đối chiếu để không mâu thuẫn số Verdict cấp cao, không phải cập nhật bảng chi tiết). Verdict cấp cao (A 2,2 · B 4,7) vẫn tương thích số ở đây (2,2 · 4,97) trong sai số làm tròn hợp lý. **Xếp backlog:** cập nhật `99-review` lên v1.7 khi có phiên sửa BA tiếp theo đụng phạm vi/kiến trúc (theo bảng sự kiện ở `00-quy-tac-danh-gia-lai-ba.md` §1, dòng "Cắt hoặc mở lại In/Out" — CFO-07/08/09 không thuộc dòng này nên không bắt buộc, nhưng nên làm cho gọn) |
| `_GAP-REVIEW.md` | v1.8, 15/07/2026 — đã chấm CFO-07/08/09 (Done, xem dòng 176–178) nhưng **predate** giải thể TS (19/07) và SIIF (20/07); mục TS trong file vẫn mô tả 5 màn TS như đang active | **Không sửa trong phiên này** (ngoài scope task) — backlog: bump `_GAP-REVIEW.md` khi có sửa gap tiếp theo, đánh dấu mục TS là lịch sử |
| `financial-screens/TS/README.md` | Đã có banner deprecated đầy đủ (19/07/2026), trỏ đúng `MASTER.md` §5.1/§5.2 và `HOME-00/SPEC.md` | Không cần sửa — đã đúng chuẩn |
| `product/10-product-scope-boundary.md` | §3.1 dòng Multi-period workspace đã tự cập nhật trỏ HOME-00 trước phiên này | Không cần sửa — đã đúng |
| `siif-country-risk/README.md` | Cập nhật 20/07/2026, tự nhận trạng thái P-Explore rõ ràng | Không cần sửa — đã đúng, dùng làm căn cứ chấm ở mục 3 trên |

---

## Gates

```text
G0  Docs + mocks     [Done]
G1  Scope signed      [Pending — sẵn sàng ký sau walkthrough]
G2  Walkthrough HTML  [Ready: HOME→CF-02→GOV→CFO]
G3  Engineering       [After Scope]
```

---

## Khuyến nghị bước tiếp

1. **Ký Scope G1** sau walkthrough mock (bổ sung CFO-07/08/09 vào demo path nếu chưa có trong kịch bản walkthrough)
2. Engineering: dictionary MISA mẫu *hoặc* BA **G11-B** NH
3. Không mở SET-MKT folder trước E5 stub
4. Backlog tài liệu (không chặn kickoff): cập nhật `99-review-erp-world-models.md` → v1.7 và
   `_GAP-REVIEW.md` mục TS → lịch sử, trong lần sửa BA kế tiếp đụng phạm vi/kiến trúc
5. SIIF: giữ nguyên P-Explore — không bootstrap Phase 0/registry cho đến khi có yêu cầu khách hàng
   cụ thể hoặc quyết định roadmap đưa vào Phase 2

*v1.18 — Tái đánh giá theo quy tắc bắt buộc sau CFO-07/08/09 + giải thể TS + thêm SIIF; verdict
Decision/SoI giữ 4,97, per-screen và formula leverage tăng nhẹ, SIIF xếp P-Explore ngoài thang điểm.*
