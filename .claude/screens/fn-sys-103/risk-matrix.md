# fn-sys-103 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (MERGE stub, không phải CRUD)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-SYS103-01 | Scope creep — Coder dựng lại CRUD tài khoản đầy đủ (trùng `fn-cf-101`) | Vi phạm quyết định MERGE đã xác nhận SPEC §12 mục 1 |
| R-SYS103-02 | Link "Mở cấu hình chi tiết" sai route hoặc không phản hồi | Bug đã từng gặp dạng "nút chết" ở SPA gốc các màn khác |
| R-SYS103-03 | Cho chọn TK mặc định không có trong mock list | Dữ liệu không hợp lệ |
| R-SYS103-04 | Coder tự gộp 2 mục menu SYS/CF (gap IA SPEC §12 mục 2) | Ngoài phạm vi task này — cần quyết định IA riêng |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md SET-SYS-03] --> BA[business-analysis.md]
  BA --> VM[sys103.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "mock độc lập, KHÔNG share state" .-> CF101[fn-cf-101 — mock CRUD riêng]
  UI -->|Mở cấu hình chi tiết — route thật| CF101
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi mock account options | Dropdown sai đồng bộ | TM-01-* |
| Đổi link cấu hình chi tiết | Navigate sai/lỗi | TM-02-01 |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — dựng lại CRUD | Ghi rõ "chỉ 1 dropdown + 1 link" | Chỉ `index.vue` + `*.vm.ts`, 2 method chính |
| X-02 | Link chết | Yêu cầu rõ navigate thật | UAT-SETSYS03-02 |
| X-03 | Chọn TK không hợp lệ | Ghi rõ validate trong BA §2 | Chặn tại `selectDefaultAccount` |

---

## 3. Ma trận theo method (VM)

### Method-01 — Chọn TK mặc định + link (mock)

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | selectDefaultAccount | 1 | Chọn TK không tồn tại | — | ✅ |
| R01-02 | saveBankDefault | 2 | Không lưu đúng | UAT-SETSYS03-01 | ✅ |
| R01-03 | openCf101 | 4 | Navigate sai/lỗi | UAT-SETSYS03-02 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-SYS103-01…04
- API regression: N/A
- I/O contract: giữ đúng SPEC §5 (chỉ 2 field: Link + Dropdown)
- 🔒 không đụng: BE mới, CRUD tài khoản (thuộc `fn-cf-101`)

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Không dựng lại CRUD tài khoản
- [ ] Link cấu hình chi tiết navigate đúng route thật
- [ ] Test FE-only PASS
