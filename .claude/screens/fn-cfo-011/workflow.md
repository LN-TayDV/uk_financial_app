# fn-cfo-011 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)

| Tài liệu | Vai trò |
|----------|---------|
| **File này** | Tổng quan, API (dự kiến — chưa tồn tại), Domain↔Entity |
| **workflow-coder-map.md** | Coder: lưu đồ, I/O, ý nghĩa code |
| **business-analysis.md** | Rủi ro, §1.2 khung diễn giải, §9 3 điểm mơ hồ |

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cfo-011` |
| Tên | Lịch sử Gọi vốn & Cơ cấu Sở hữu |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/011/a/` |
| ScreenModel (VM) | `cfo011.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Bảng lịch sử 4 vòng gọi vốn (Founder×2, Investor×2) + kịch bản Exit giả định,
100% số liệu thật từ Excel (`FIN-VALUE_CWS`), khung "lịch sử sáng lập" (xem BA §1.2).

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock 4 vòng gọi vốn hard-code trong cfo011.a.vm.ts, copy nguyên từ Excel cached values
[Thao tác chính] → Xuất Excel / ? Phương pháp Build-up (client-side, theo business-analysis.md §2.6)
[Điều hướng liên màn] → router.push sang CFO-09 (thật, 1 chiều)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| Method | Resource | Trạng thái |
|--------|----------|------------|
| GET | /cfo/cap-table/history | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Toàn bộ mock FE, KHÔNG đọc/ghi bất kỳ VM màn nào khác (khác `fn-apar-003`/
`fn-cfo-010` — màn này không cross-screen).

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/cfo/011/a/index.vue`, `view/cfo/011/a/cfo011.a.vm.ts`, `view/cfo/011/a/cfo011.a.style.css` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.10 Nguyên tắc Coder

- Chỉ tạo 3 file mới, mock data copy CHÍNH XÁC từ business-analysis.md §2.2/§2.3 — không tính lại.
- KHÔNG sửa bất kỳ file nào khác.
- Ghi chú USD/giả định phải xuất hiện đúng vị trí theo BA §1.2/§2.5 quy tắc 3-4.
- Tái dùng component `nts-*`/layout `app-*` theo catalog — không tạo component mới.
- Không đăng ký `ProgramsManager`.
- Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`; golden pattern `view/apar/003/a/`/`view/cfo/010/a/`.

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.3 Checklist E2E

- [ ] Load màn — hiển thị đủ field/KPI theo business-analysis.md §2.1
- [ ] Bảng lịch sử gọi vốn + Exit scenario khớp Excel 100%
- [ ] Ghi chú USD/giả định xuất hiện đầy đủ
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA (done, chờ GATE) → ⛔ user OK → Coder (coder-map, 3 file mới, không cross-screen) → Review → Test PASS (FE-only)
```
