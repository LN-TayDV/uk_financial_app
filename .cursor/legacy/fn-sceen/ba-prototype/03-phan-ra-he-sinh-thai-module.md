# 03 — Phân rã hệ sinh thái Module (MAIN screen → Screen Ecosystem)

> **Rule cố định** (user 19/07/2026). Khi thiết kế/rà soát một **MAIN screen**, không dừng ở
> chính màn đó — phải đánh giá xem cả module quanh nó (tab, workspace, drill-down, popup, report,
> setting, wizard, history, audit, export...) đã đủ chưa, và đề xuất màn con còn thiếu.
>
> **Khác chỉ thị gốc của user ở một điểm:** áp dụng **có Scope Gate** — chỉ tách/thêm màn nếu lọt
> qua [`product/10-product-scope-boundary.md`](./product/10-product-scope-boundary.md). Lý do: đây
> là sản phẩm **CFO Decision Analytics** định vị hẹp có chủ đích (không phải ERP đầy đủ), đã từng
> chủ động **Merge/Thin/Defer** nhiều màn để tránh sprawl (`TS-03`, `SET-SYS-03`... merge vào màn
> cha; `EXP`/`ACC` đã xóa hẳn) — nếu phân rã vô hạn theo mọi pattern SAP/Oracle sẽ phá chính quyết
> định đó. User đã xác nhận hướng "phân rã trong khung scope hiện có" khi được hỏi lại
> (2026-07-19).

---

## 0. Khi nào chạy khung này

Task nêu tên/khu vực một **MAIN screen** (`MAIN-CFO-01`, `HOME-00`, `MAIN-CF-02`...) — dù user chỉ
gõ tên màn không kèm chi tiết. Chạy **sau** khung 1-màn ở
[`02-khung-thiet-ke-man-hinh-erp.md`](./02-khung-thiet-ke-man-hinh-erp.md) (khung 02 lo nội dung
*bên trong* 1 màn; khung này lo *xung quanh* màn — cả module).

---

## 1. Đọc nghiệp vụ trước — không suy diễn

Đọc `financial-screens/{PHAN-HE}/README.md` của module đó + `SPEC.md` của màn + catalog công thức
liên quan **trước khi** đề xuất màn mới. Ưu tiên Skill/SSOT hơn UI hiện tại (UI hiện tại có thể sai
hoặc thiếu — không phải nguồn sự thật). Catalog công thức = kết quả Formula Coverage Check đã chạy
ở khung 02 §5c ([`catalog/formulas-map.md §12`](./catalog/formulas-map.md)) — dùng danh sách `#CT`
"áp dụng nhưng chưa hiển thị" ở đó làm 1 tín hiệu để đánh giá "Decision Pack"/"Report" ở §3 dưới có
đủ lớn để tách hạng mục riêng không; tương tự, dùng kết quả Time-series evaluation record (khung 02
§6b, [`00-quy-tac-bang-time-series-da-ky.md §3.2`](../financial-screens/00-quy-tac-bang-time-series-da-ky.md))
để đánh giá hạng mục "Compare"/"Timeline"/"Forecast" ở §3.

---

## 2. Đánh giá MAIN screen đã đủ layout chưa

Dùng khung 02 (§3 layout, §4 component, §5 KPI...) để chấm màn hiện tại. Nếu thiếu — bổ sung ngay
trong màn (không tự động tách thành màn mới nếu vẫn gọn trong 1 màn).

---

## 3. Rà soát hạng mục — cái gì đủ lớn để tách thành màn riêng

Với mỗi MAIN screen, tự hỏi cho từng hạng mục sau — **nếu đủ lớn/đủ phức tạp để không còn vừa 1
màn** thì đề xuất tách:

| Hạng mục | Khi nào đáng tách thành màn riêng |
|---|---|
| Tab | Tab có filter/business rule/drill-down riêng biệt, không chỉ đổi view 1 bảng |
| KPI | Nhóm KPI cần phân tích sâu riêng (xu hướng, driver, benchmark) không vừa 1 card |
| Chart | Chart cần tương tác sâu (zoom, so kịch bản, overlay nhiều nguồn) vượt quá 1 khối trong màn cha |
| Filter | Bộ lọc phức tạp cần lưu preset/lịch sử → có thể thành 1 panel/màn cấu hình riêng |
| Explain | Đã có pattern `UI-EXPLAIN` (KPI → công thức → dòng BCTC nguồn) — tái dùng, không tự vẽ mới |
| Decision Pack | Tổ hợp nhiều KPI/insight phục vụ 1 quyết định cụ thể (vd huy động vốn) — có thể là 1 tab riêng trong CFO, xem `MAIN-CFO-05/06` |
| Report | Xuất/tổng hợp nhiều kỳ/nhiều phân hệ thành 1 bộ — cân nhắc export chuẩn hoá, không phải màn mới nếu chỉ là nút "Xuất Excel" |
| Compare | So sánh ≥2 kỳ/kịch bản với logic riêng (không chỉ cột Δ trong bảng) |
| Forecast | Chỉ thêm nếu **đã có trong SPEC.md** (vd CF-02 dự báo 13 tuần) — dự báo là `new-logic`, không tự thêm |
| Simulation | What-if/scenario — kiểm tra đã thuộc Core (CFO-04) chưa trước khi tạo thêm |
| Drill Down | Có ≥2 tầng phân rã thật (KPI → thành phần → dòng nguồn) → vẽ chuỗi, xem §10 khung 02 |
| Benchmark | So ngành/peer — chỉ nếu `SET-MKT/IND` xác nhận scope, không tự thêm multi-entity |
| Tree | Cấu trúc phân cấp thật (BCTC line hierarchy, cây tổ chức) — không ép cấu trúc phẳng thành tree |
| Table | Bảng đa kỳ luôn là SSOT (rule vàng) — không phải ứng viên tách, trừ khi cần workspace riêng kiểu TS Hub |
| Timeline | Chuỗi sự kiện/audit theo thời gian — cân nhắc màn Audit riêng nếu dữ liệu lớn |
| Formula | Đã có `MAIN-FORM-01` làm màn công thức trung tâm — không tạo thêm màn công thức cục bộ |
| Component | Trước khi tạo mới → tra `Skill(vue-ui-components)`, gần như luôn có sẵn |

**AI Insight** cố tình bỏ khỏi bảng trên — theo `02-khung-thiet-ke-man-hinh-erp.md §9`, AI-generated
insight **không phải scope đã duyệt** của sản phẩm này. Không tự đề xuất màn/khối AI trừ khi user
xác nhận đây là tính năng thật sắp làm.

---

## 4. Thang phân rã (nếu §3 xác nhận cần tách)

```
MAIN → Tab → Workspace → Analysis → Detail → Popup → Explain → Report
     → Setting → Wizard → History → Audit → Export
     → Drill Down → Drill Through → Transaction → Source
```

Đây là **thang tối đa** — không phải checklist bắt buộc đủ hết cho mọi module. Một module Core nhỏ
(vd `APAR`) có thể dừng ở `MAIN → Tab → Drill Down` là đã đầy đủ; ép đủ 16 tầng cho mọi module là
sprawl, vi phạm chính nguyên tắc "Defer UI sprawl" đã ghi ở `product/10 §9`.

Mỗi màn mới đề xuất ở bất kỳ tầng nào **phải qua Scope Gate ở §5** trước khi ghi vào catalog.

---

## 5. Scope Gate — điều kiện bắt buộc để giữ một màn đề xuất

Đối chiếu [`product/10-product-scope-boundary.md`](./product/10-product-scope-boundary.md):

| Kết quả đối chiếu | Xử lý |
|---|---|
| Thuộc **Core** (§3.1) hoặc **Signal — DATA** (§3.2) | Giữ — thêm vào catalog `financial-screens/{PHAN-HE}/README.md` |
| Thuộc **Thin ops** hoặc trùng nhóm đã **Merge/Defer** (§9) | Loại — ghi 1 dòng "đã cân nhắc, gộp vào màn cha X" để không đề xuất lại lần sau |
| Thuộc **Out** (§7: sổ sách, PO/kho/TSCĐ/CRM, core banking, HRIS, HĐĐT OCR...) | Loại hẳn — không đưa vào catalog dù SAP/Oracle có màn tương ứng |
| Cần dữ liệu/entity ngoài scope (multi-entity, IFRS, consolidation) chưa xác nhận ở §6 Phase 2 | Loại ở Phase 1 — ghi vào backlog Phase 2 nếu hợp lý, không tự code |

Không có ngoại lệ "nhưng SAP có" — benchmark ở §6 dưới đây chỉ dùng để **mượn pattern UI**, không
phải để mở rộng phạm vi tính năng.

---

## 6. Benchmark ERP — mượn pattern, không mượn phạm vi

Khi 1 màn đã qua Scope Gate và cần tham khảo cách trình bày, so **1–2 hệ thống liên quan nhất**
(không cần cả 8 mỗi lần — tránh loãng, theo đúng tinh thần đã rút gọn ở `02 §13`):

| Hệ thống | Pattern hay mượn |
|---|---|
| SAP S/4HANA Fiori | Analytical List Page, Overview Page KPI tile cụm |
| Oracle ERP Cloud / FCCS | Insight card diễn giải bằng lời, scenario/version compare |
| MS Dynamics 365 Finance | Workspace (action tối đa 3–4 nút chính) |
| Workday Adaptive Planning | Driver-based what-if layout |
| IBM Cognos / Anaplan | Scenario/version selector, variance waterfall |
| Tableau / Power BI | Filter chip, drill-down từ chart, tooltip chuẩn |

Nếu hệ thống tham chiếu có 1 màn/tính năng mà module chưa có → chạy qua Scope Gate §5 trước, **không**
tự thêm chỉ vì "hãng khác có".

---

## 7. Output

Không tạo file `.md` rời mỗi lần chạy khung này. Ghi kết quả vào đúng chỗ đã có:

- Màn/tab mới được **giữ** → thêm dòng vào `financial-screens/{PHAN-HE}/README.md` (danh sách màn)
  và cập nhật số đếm ở `financial-screens/README.md` §Danh mục file.
- Đề xuất bị **loại** (Thin/Out) → 1 dòng trong `financial-screens/screens/_GAP-REVIEW.md` mục "đã
  cân nhắc, không làm" kèm lý do — để tránh đề xuất lại vòng sau.
- Sau khi đổi danh mục màn → chạy lại
  [`00-quy-tac-danh-gia-lai-ba.md`](./00-quy-tac-danh-gia-lai-ba.md) và cập nhật
  [`99-danh-gia-san-sang.md`](./99-danh-gia-san-sang.md), đúng rule đã có.

---

## 8. Điều kiện dừng

Dừng phân rã một module khi **không còn hạng mục nào ở §3 vừa (a) đủ lớn để tách vừa (b) lọt Scope
Gate §5**. Đây **không** phải "hết mọi màn ERP tổng quát có thể tưởng tượng" — sản phẩm này định vị
hẹp có chủ đích, dừng đúng biên `product/10` là đúng, không phải bỏ dở.

Trước khi báo module hoàn chỉnh, tự hỏi (rút gọn từ checklist gốc của user, đã lọc theo scope):

- Câu hỏi CFO nào (khung 02 §2) chưa có màn/tab trả lời được?
- Có Tab nào đang gộp lười (nội dung thật bị nhét vào 1 dòng phụ) nên tách?
- Có Popup nào đủ phức tạp nên thành Workspace riêng?
- Có Drill Down nào đang cụt (chưa tới dòng BCTC nguồn) nên nối tiếp?
- Có Setting nào đang lẫn trong màn chính nên tách `SET-*` riêng?

Nếu còn ≥1 câu "có" **và** đề xuất đó qua được Scope Gate → tiếp tục thiết kế. Nếu câu trả lời là
"có nhưng thuộc Thin/Out" → ghi nhận đã cân nhắc rồi dừng, không tự code.

---

## Liên kết

- Khung thiết kế 1 màn: [`02-khung-thiet-ke-man-hinh-erp.md`](./02-khung-thiet-ke-man-hinh-erp.md)
- Phạm vi sản phẩm (SSOT Scope Gate): [`product/10-product-scope-boundary.md`](./product/10-product-scope-boundary.md)
- Định vị Decision Analytics (vì sao không phải ERP đầy đủ): [`product/17-dinh-vi-decision-analytics.md`](./product/17-dinh-vi-decision-analytics.md)
- Gap đã cân nhắc: [`../financial-screens/screens/_GAP-REVIEW.md`](../financial-screens/screens/_GAP-REVIEW.md)
- Đánh giá lại sau sửa: [`00-quy-tac-danh-gia-lai-ba.md`](./00-quy-tac-danh-gia-lai-ba.md)
