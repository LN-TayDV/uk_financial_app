# Phân hệ 0 — Trung tâm Ra quyết định Tài chính (HOME-00)

> **File:** `00-home.md`  
> **Vai trò:** Hub insight sau đăng nhập — **không** phải inbox việc KT/NV  
> **Đọc trước:** [00-nguyen-tac-chung.md](./00-nguyen-tac-chung.md)

---

## 1. Tổng quan

| Hạng mục | Nội dung |
|----------|----------|
| **Tên** | Trung tâm Ra quyết định Tài chính |
| **Mã** | `HOME-00` |
| **Người dùng** | CFO, GD (đầy đủ); KTT (xem + trạng thái dữ liệu) |

### Setting liên quan

| Mã | Ảnh hưởng |
|----|-----------|
| SET-SYS-01/07 | Tên DN, định dạng |
| SET-SYS-05 | Kỳ phân tích hiện tại |
| SET-CFO-02 | Covenant alerts |
| MAIN-DATA-01 | Badge stale dữ liệu |

---

## 2. Luồng

```mermaid
flowchart LR
  Login[Đăng nhập] --> HOME[HOME-00]
  HOME --> CFO
  HOME --> FORM
  HOME --> CF
  HOME --> APAR
  HOME --> DATA[Nguồn dữ liệu]
  HOME --> TS[Phân tích đa kỳ]
  HOME --> SYS
```

---

## 3. Bố cục

```
┌ Header: Logo + Tên DN + Kỳ/Dải + CERT + user ───────────────────────────────────┐
├ ★ CTA quyết định (1 nút) — thiếu hụt CF / covenant / DATA / GOV / Dupont ────────┤
├ KPI màu OK|WARN|DANGER: Tiền | PT QH | AP 7N | Current | CCC | Headroom ─────────┤
├ BẢNG mini 12M ──┬─ Cảnh báo (CF khóa trước · covenant · data) ───────────────────┤
├ CHART ──────────┤                                                                │
├ Lối tắt phụ (không cạnh tranh CTA) ──────────────────────────────────────────────┤
└──────────────────────────────────────────────────────────────────────────────────┘
```

**Rule:** HOME cũng Table + time-series — [00-quy-tac…](./00-quy-tac-bang-time-series-da-ky.md).  
**E1/E2:** SSOT [`screens/HOME-00/SPEC.md`](./screens/HOME-00/SPEC.md).

---

## 4. KPI & trường

| Mã | Nhãn | Nguồn |
|----|------|-------|
| `TienMatKhaDung` | Tiền mặt khả dụng | CF-01 / import NH |
| `PhaiThuQuaHan` | Phải thu quá hạn | APAR-01 |
| `PhaiTraTuanNay` | Phải trả 7 ngày | APAR-02 |
| `HeSoThanhToan` | Hệ số thanh toán hiện hành | BCTC · `#11` |
| `CanhBaoCovenant` | Số covenant cảnh báo | SET-CFO-02 |
| `TrangThaiDuLieu` | BCTC/NH stale? | DATA-01 |

**Đã bỏ (ops):** Ngân sách EXP, đề xuất chờ duyệt, đối chiếu NH, tạo đề xuất chi.

### Explain & chứng nhận

- Mỗi KPI có nút **?** → panel [UI-EXPLAIN](./08-quan-tri-so-lieu-va-giai-thich.md).  
- Badge kỳ: `Đã chốt CERT-…` hoặc `Nháp` (từ MAIN-GOV-01).  
- Alert lấy scenario CF **Đã khóa** khi cảnh báo thiếu hụt.

---

## 5. Hành động

| Nút | Chuyển tới |
|-----|------------|
| **Làm mới** | Reload KPI |
| **Xem dự báo tiền** | MAIN-CF-02 |
| **Phân tích Dupont** | MAIN-CFO-01 |
| **Nguồn dữ liệu** | MAIN-DATA-01 |
| **Chốt số kỳ** | MAIN-GOV-01 |
| **Cài đặt** | SET-SYS-01 |

---

## 6. Phân quyền

| Widget | KTT | CFO | GD | QTV |
|--------|:---:|:---:|:--:|:---:|
| KPI + chart | ✓ | ✓ | ✓ | ✓ |
| Covenant | ✓ | ✓ | ✓ | ✓ |
| Cảnh báo stale DATA | ✓ | ✓ | ✓ | ✓ |
| Cài đặt | ✓ | — | — | ✓ |

---

## 7. Quy tắc

1. Click KPI → màn insight tương ứng (không mở sổ KT).  
2. Nếu BCTC stale → banner vàng trên header.  
3. Màu KPI: xanh / vàng / đỏ theo ngưỡng SET-CFO / APAR.

---

## 8. Liên kết

| Từ | Sang |
|----|------|
| Tiền mặt / chart | [01-phan-he-dong-tien.md](./01-phan-he-dong-tien.md) |
| Quá hạn / AP | [03-phan-he-cong-no.md](./03-phan-he-cong-no.md) |
| Covenant / Dupont | [05-phan-he-phan-tich-cfo.md](./05-phan-he-phan-tich-cfo.md) |
| Stale dữ liệu | [04-nguon-du-lieu.md](./04-nguon-du-lieu.md) |

**Tiếp theo (Decision-first):** [05-phan-he-phan-tich-cfo.md](./05-phan-he-phan-tich-cfo.md)
