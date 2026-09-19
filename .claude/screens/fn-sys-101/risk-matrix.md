# fn-sys-101 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + màn form Setting)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-SYS101-01 | Scope creep — Coder tự viết BE thật | Vi phạm luật cứng new-logic |
| R-SYS101-02 | Modal remap navigate tới `SET-DATA-02` thật (chưa bootstrap) | Tạo link chết/gây lỗi vì màn chưa tồn tại |
| R-SYS101-03 | `NamTaiChinhBatDau` dùng text tự do thay vì `<input type="number">` | Regression so với cải tiến đã ghi nhận SPEC §12 mục 1 |
| R-SYS101-04 | Field bắt buộc (BB) không được validate trước khi Lưu | Dữ liệu rác vào mock state |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md SET-SYS-01] --> BA[business-analysis.md]
  BA --> VM[sys101.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "modal text tĩnh, không link thật" .-> DATA02[SET-DATA-02 — chưa bootstrap]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi form 7 field | Form sai đồng bộ | TM-01-* |
| Đổi modal remap | Không cảnh báo user | TM-02-01 |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Modal navigate thật | Ghi rõ "text tĩnh only" | Không thêm router-link |
| X-03 | NamTaiChinhBatDau sai kiểu input | Ghi rõ trong BA §2 | `type="number" min="1" max="12"` |

---

## 3. Ma trận theo method (VM)

### Method-01 — Form DN & BCTC (mock)

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | onChangeCheDoKeToan | 1 | Không hiện modal cảnh báo | UAT-SETSYS01-02 | ✅ |
| R01-02 | saveCompanyInfo | 2 | Không validate BB, lưu sai | UAT-SETSYS01-01 | ✅ |
| R01-03 | cancelEdit | 3 | Không reset đúng form ban đầu | — | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-SYS101-01…04
- API regression: N/A
- I/O contract: giữ field form đúng SPEC §5
- 🔒 không đụng: BE mới, navigate thật tới màn chưa bootstrap

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Modal remap chỉ text tĩnh, không navigate thật
- [ ] `NamTaiChinhBatDau` type number 1–12
- [ ] Test FE-only PASS
