# fn-sys-104 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + màn ma trận RBAC)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-SYS104-01 | Scope creep — Coder tự đụng cơ chế RBAC thật của `uk.core` | Vi phạm luật cứng new-logic + platform boundary |
| R-SYS104-02 | Cho thu hẹp quyền QTV | Vi phạm rule cứng SPEC §8 mục 1 |
| R-SYS104-03 | Thiếu dòng module (đặc biệt APAR — bổ sung SPEC §12 mục 2) | Regression so với gap đã fix trong SPA gốc |
| R-SYS104-04 | Nút "Khôi phục mặc định" không phản hồi hoặc reset sai | Mất khả năng factory reset |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md SET-SYS-04] --> BA[business-analysis.md]
  BA --> VM[sys104.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "mock độc lập, không đụng RBAC thật" .-> CORE[uk.core permission runtime]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi ma trận mock | Form/grid sai đồng bộ | TM-01-* |
| Đổi rule QTV | Cho lưu sai cấu hình bảo mật (mock) | TM-01-02 |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — đụng RBAC thật | Ghi rõ "chỉ FE mock" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Thu hẹp quyền QTV | Yêu cầu rõ validate chặn | UAT-SETSYS04-01 |
| X-03 | Thiếu dòng module | Ghi rõ đủ 8 dòng trong BA §2 | Mock đúng SPEC §5 + §12 mục 2 |

---

## 3. Ma trận theo method (VM)

### Method-01 — Ma trận phân quyền (mock)

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | updatePermission | 1 | Cho thu hẹp QTV | UAT-SETSYS04-01 | ✅ |
| R01-02 | savePermissionMatrix | 2 | Lưu sai ma trận | UAT-SETSYS04-02 | ✅ |
| R01-03 | restoreDefaultMatrix | 3 | Reset sai/không phản hồi | — | ✅ |
| R01-04 | cancelEdit | 4 | Không khôi phục đúng | — | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-SYS104-01…04
- API regression: N/A
- I/O contract: giữ đúng 8 dòng module × 4 vai trò theo SPEC §5 + §12 mục 2
- 🔒 không đụng: BE mới, RBAC runtime thật

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] QTV không thể bị thu hẹp
- [ ] Đủ 8 dòng module (gồm APAR)
- [ ] Test FE-only PASS
