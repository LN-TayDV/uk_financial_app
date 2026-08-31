# 05 — Hướng dẫn dựng Prototype mẫu (Playbook)

> **SSOT thao tác.** Mọi sprint prototype làm theo file này + module phân hệ tương ứng.

---

## 1. Công cụ gợi ý

| Mục đích | Công cụ | Ghi chú |
|----------|---------|---------|
| Wire tương tác nhanh | Figma / Penpot | Component VN: tiền, ngày, badge |
| Prototype FE trong monorepo | Vue demo / Story / HTML static | Có thể gắn sau vào `com-demo` |
| Chart | ECharts / Chart.js / Figma chart | Loại chart theo catalog |
| Mock data | JSON trong `/mock` hoặc fixture | Giữ `series_id` |

Prototype **không** cần Spring/API — trừ sprint FORM muốn gọi evaluate thật.

---

## 2. Template 1 sprint (1–3 ngày)

### Ngày 0.5 — Chuẩn bị

1. Chọn **1 phân hệ** trong [`../financial-screens/`](../financial-screens/) (HOME/CF/APAR/DATA/CFO/FORM/SYS/GOV — mỗi README có mục "Ghi chú BA prototype / demo")  
2. Copy bảng **Mock JSON schema** trong module → tạo file mock  
3. Liệt kê màn Main + Setting stub sẽ có trong sprint  
4. Đọc wireframe field: link `financial-screens` trong module  

### Ngày 1 — Layout + table

1. Shell app: sidebar VN theo nguyên tắc chung  
2. KPI row (4 card)  
3. Filter bar (`Từ ngày` / `Đến ngày` / dropdown)  
4. Grid chính đủ cột bắt buộc  

### Ngày 1.5–2 — Chart + series

1. Gắn **đúng loại chart** catalog  
2. Bind mock `series[]`  
3. Legend tiếng Việt  
4. Trạng thái rỗng + loading skeleton  

### Ngày 2–3 — Setting stub + exception + AC

1. Drawer/modal Setting ảnh hưởng KPI  
2. 1 exception (vượt hạn mức / kỳ khóa / Z nguy hiểm)  
3. Chạy checklist §4  
4. Ghi **BA Notes** 5–10 dòng trên prototype (trang About hoặc comment Figma)  

---

## 3. Chuẩn Mock data

### 3.1 Điểm time-series

```json
{
  "series_id": "cash.balance",
  "period_start": "2026-07-01",
  "period_end": "2026-07-01",
  "grain": "D",
  "currency": "VND",
  "scenario": "Actual",
  "value": 154230000000,
  "source": "Bank",
  "version": 1,
  "quality_flag": "Confirmed"
}
```

| Field | Giá trị cho phép |
|-------|------------------|
| `grain` | `D` \| `W` \| `M` \| `Q` \| `Y` |
| `scenario` | `Actual` \| `Base` \| `Optimistic` \| `Pessimistic` \| `Simulation` |
| `source` | `Bank` \| `GL` \| `Manual` \| `Calc` \| `Market` |
| `quality_flag` | `Confirmed` \| `Estimated` \| `Overdue` |

### 3.2 KPI gắn công thức

```json
{
  "kpi_code": "DSO",
  "label_vi": "Kỳ thu tiền bình quân",
  "formula_ref": "#17",
  "value": 42,
  "unit": "day",
  "as_of": "2026-06-30",
  "delta_vs_prev": -2.1
}
```

### 3.3 Format hiển thị (client)

| Loại | Rule |
|------|------|
| Tiền | `154.230.000.000 ₫` |
| % | `12,5%` |
| Ngày | `11/07/2026` |

---

## 4. Checklist hoàn thành prototype (bắt buộc)

> Từ 19/07/2026, checklist này là **con của** chuẩn Interactive Prototype đầy đủ ở
> [`02-khung-thiet-ke-man-hinh-erp.md §11b`](./02-khung-thiet-ke-man-hinh-erp.md#11b-interactive-prototype-standard-user-19072026--mọi-thành-phần-phải-hoạt-động-thật)
> — dùng file này cho checklist nhanh khi dựng 1 sprint, dùng §11b khi cần đối chiếu đầy đủ
> (popup/dialog/table sort/filter…) hoặc audit lại 1 màn đã có.

### UI VN

- [ ] Sidebar / title / nút tiếng Việt  
- [ ] Tiền & ngày đúng format  
- [ ] Role giả lập (ít nhất KT vs CFO) đổi được widget  

### Nghiệp vụ

- [ ] Happy path mô tả được bằng 1 đoạn  
- [ ] 1 exception có UI (badge đỏ / toast / disable)  
- [ ] Setting stub đổi được ≥1 số trên Main (hoặc ghi “read-only phase 1”)  

### Dữ liệu & số

- [ ] Có `series_id` trong mock  
- [ ] KPI có `formula_ref` (#CT hoặc `UI:VAT`)  
- [ ] Chart không “fake random” mỗi refresh nếu đã seed  

### Truy vết

- [ ] Click KPI/chart → bảng chi tiết hoặc panel giải thích  
- [ ] Footer BA: link module md + màn `financial-screens`  

### Demo được

- [ ] Script demo 3 phút (mục §5) chạy trôi  

---

## 5. Script demo 3 phút (mẫu)

1. **30s** — Context: DN giả + kỳ Q2/2026 + chế độ TT  
2. **60s** — Main: KPI → chart → filter → 1 dòng bảng  
3. **45s** — Exception / cảnh báo  
4. **45s** — Setting đổi tham số → số đổi (hoặc giải thích sẽ đổi)  
5. **30s** — Nêu `#CT` / series / bước product tiếp theo  

In sẵn script trong Figma cover hoặc `PROTOTYPE.md` của nhánh.

---

## 6. Màu & trạng thái chuẩn

| Ý nghĩa | Màu UI |
|---------|--------|
| Thu / dương / an toàn | Xanh |
| Chi / âm | Đỏ hoặc xám đậm |
| Cảnh báo | Vàng |
| Nguy hiểm / quá hạn nặng | Đỏ |
| Forecast | Nét đứt / vùng mờ |
| Chờ duyệt | Vàng badge |
| Đã duyệt | Xanh badge |
| Từ chối | Đỏ badge |

Aging buckets: Current · 1–30 · 31–60 · 61–90 · 91–180 · >180.

---

## 7. Definition of Ready → Start code product

Prototype chỉ bàn giao sang Screen Agent / Coder khi:

1. User xem demo và **OK hướng UI**  
2. Module md đã tick checklist  
3. Không còn conflict field với `financial-screens` (hoặc đã ghi ADR sửa docs)  
4. Liệt kê API giả định (tên endpoint) — chưa cần implement  

---

## 8. Anti-patterns (cấm trên prototype mẫu)

| Cấm | Thay bằng |
|-----|-----------|
| Dashboard tím-glow generic | Chart đúng loại catalog, màu mục §6 |
| Card thống kê 12 cái trang đầu | Tối đa 4 KPI + 1 chart chính |
| Nhãn Save / Submit | Lưu / Gửi duyệt |
| Rf hard-code 3% không ghi nguồn | Panel thị trường VN |
| Một file JSON “all” không schema | Tách theo `series_id` / entity |

---

## 9. Bảng phân công gợi ý

| Vai trò | Việc |
|---------|------|
| BA | Chọn module, viết BA Notes, AC |
| Designer | Layout + component VN |
| FE | Bind mock + chart |
| SME (KTT) | Review thuật ngữ 30 phút |

---

## Tiếp theo

Mở đúng phân hệ trong [`../financial-screens/`](../financial-screens/) theo sprint P0–P10 ở [README](./README.md).
