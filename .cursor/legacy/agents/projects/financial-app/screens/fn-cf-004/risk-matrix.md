# fn-cf-004 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + ràng buộc pháp lý VB-17)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-CF004-01 | Scope creep — Coder tự viết BE cho `/cf/fx/*` | Vi phạm luật cứng new-logic |
| R-CF004-02 | Mock toàn bộ hợp đồng "Hợp lệ" — mất ý nghĩa cảnh báo VB-17 | UAT-CF04-01 không thể test |
| R-CF004-03 | Nới lỏng/diễn giải sai quy tắc VB-17 khi Vue hoá (vd tự cho phép TCTD ngoài danh sách "hợp lệ tạm thời") | Vi phạm SPEC §8 quy tắc 1, sai lệch nghiệp vụ pháp lý |
| R-CF004-04 | Đồng bộ ảo giữa `fn-cf-004` và `fn-cf-103` (tưởng 2 mock đã liên kết thật) | Mỗi màn chỉ có mock cục bộ riêng — Coder không được code giả lập "đã đồng bộ 2 chiều" |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md MAIN-CF-04] --> BA[business-analysis.md]
  BA --> VM[cf004.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "mock cục bộ, KHÔNG chia sẻ store thật" .-> SETCF103[fn-cf-103 — mock riêng]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi mock contracts/TCTD | Badge trạng thái sai | TM-01-*, TM-02-* |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Mock thiếu case cảnh báo | Yêu cầu ≥1 hợp đồng chưa xác minh trong mock | Đối chiếu UAT-CF04-01 |
| X-03 | Field sai SPEC §5 | Đối chiếu bảng field | Giữ đúng tên field |

---

## 3. Ma trận theo method (VM)

### Method-01 — đối chiếu TCTD mock

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | checkContractStatus | 2 | Badge sai trạng thái | UAT-CF04-01/03 | ✅ |
| R01-02 | KPI hedge ratio | 1 | Không đổi màu cảnh báo khi <60% | UAT-CF04-02 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-CF004-01…04
- API regression: N/A
- I/O contract: giữ field `TrangThaiTCTD` đúng logic đối chiếu SPEC §5/§8
- 🔒 không đụng: BE mới, không giả lập đồng bộ 2 chiều với fn-cf-103

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Mock có ≥1 hợp đồng TCTD chưa xác minh
- [ ] Không code giả lập đồng bộ thật giữa 2 màn CF-04/SET-CF-03
- [ ] Test FE-only PASS
