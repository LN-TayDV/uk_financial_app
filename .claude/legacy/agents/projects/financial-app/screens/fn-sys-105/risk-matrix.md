# fn-sys-105 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + phụ thuộc module chưa build)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-SYS105-01 | Scope creep — Coder tự viết BE hoặc sửa `UI-PERIOD-BAR` topbar | Vi phạm new-logic + SPEC §12 mục 1 (gap xử lý ở lượt khác) |
| R-SYS105-02 | Badge gọi API DATA thật (module chưa bootstrap) | Lỗi runtime vì API không tồn tại |
| R-SYS105-03 | Cho chọn kỳ ngoài period spine mock | Dữ liệu không hợp lệ |
| R-SYS105-04 | Nhầm màn này với topbar period-switch toàn hệ thống | Coder tự ý mở rộng scope ngoài 1 màn Setting |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md SET-SYS-05] --> BA[business-analysis.md]
  BA --> VM[sys105.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "ảnh hưởng thiết kế, chưa nối thật" .-> HOMECFO[HOME/CFO — chưa bootstrap]
  VM -. "badge mock cố định" .-> DATA01[MAIN-DATA-01 — chưa bootstrap]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi mock kỳ/spine | Form sai đồng bộ | TM-01-* |
| Đổi badge | Hiển thị sai trạng thái | TM-01-02 |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE/topbar | Ghi rõ "chỉ FE mock, không đụng UI-PERIOD-BAR" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Badge gọi API thật | Ghi rõ mock cố định | Không thêm `useAjax` gọi DATA |
| X-03 | Chọn kỳ ngoài spine | Ghi rõ trong BA §2 | Validate tại `selectPeriod` |

---

## 3. Ma trận theo method (VM)

### Method-01 — Kỳ phân tích hiện tại (mock)

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | selectPeriod | 1 | Chọn kỳ ngoài spine | UAT-SETSYS05-01 | ✅ |
| R01-02 | updateDeadline | 2 | Validate ngày sai | — | ✅ |
| R01-03 | saveCurrentPeriod | 3 | Không lưu đúng | — | ✅ |
| R01-04 | cancelEdit | 4 | Không reset đúng | — | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-SYS105-01…04
- API regression: N/A
- I/O contract: giữ đúng field SPEC §5
- 🔒 không đụng: BE mới, `UI-PERIOD-BAR` topbar, API DATA thật

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Không đụng `UI-PERIOD-BAR`
- [ ] Badge chỉ mock cố định
- [ ] Test FE-only PASS
