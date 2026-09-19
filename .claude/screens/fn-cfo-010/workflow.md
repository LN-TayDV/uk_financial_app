# fn-cfo-010 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> Nguồn: không có SPEC.md mock SPA — xem `docs/excel-analysis/06-aggregate-roots.md`/`10-ui-gap-analysis.md`

| Tài liệu | Vai trò |
|----------|---------|
| **File này** | Tổng quan, API (dự kiến — chưa tồn tại), Domain↔Entity |
| **workflow-coder-map.md** | Coder: lưu đồ, I/O, ý nghĩa code |
| **business-analysis.md** | Rủi ro, case tiềm ẩn, 4 điểm mơ hồ §9, cách tách Gross/Hao mòn §1.3 |

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cfo-010` |
| Tên | CAPEX & Tài sản cố định |
| View path | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/010/a/` |
| ScreenModel (VM) | `cfo010.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Roll-forward Nguyên giá → Hao mòn lũy kế → Net PP&E, 8 quý (2 kỳ thật + 6 minh
hoạ), kết nối CAPEX (CF đầu tư) — Khấu hao (IS) — Net PP&E (BS).

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock roll-forward 8 quý hard-code trong cfo010.a.vm.ts, 2 kỳ thật khớp data002.a.vm.ts
[Thao tác chính] → Xuất Excel / ? Khấu hao explain (client-side, theo business-analysis.md §2.4)
[Điều hướng liên màn] → router.push sang DATA-02 (thật) / CFO-04 Tab3 (thật, 1 chiều)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| Method | Resource | Nghiệp vụ | Trạng thái |
|--------|----------|-----------|------------|
| GET | /cfo/capex/register?asOf= | (xem business-analysis.md §2.5) | Chưa tồn tại — new-logic |
| GET | /analytics/series?series_id=cfo.capex-to-depreciation&from=&to= | (xem business-analysis.md §2.5) | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (tái dùng số liệu thật của
`fn-data-002` sau khi thêm 4 field phẳng + 2 dòng memo — xem business-analysis.md §1.3), API thật sẽ
nối sau khi user duyệt thiết kế BE riêng (new-logic).

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE — file mới | `view/cfo/010/a/index.vue`, `view/cfo/010/a/cfo010.a.vm.ts`, `view/cfo/010/a/cfo010.a.style.css` |
| FE — file sửa (ngoại lệ đã duyệt) | `view/data/002/a/data002.a.vm.ts`, `view/data/102/a/data102.a.vm.ts` |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.10 Nguyên tắc Coder

> Chi tiết: [workflow-coder-map.md](./workflow-coder-map.md)

- Tạo `index.vue` + `*.vm.ts` + `*.style.css` cho màn mới, mock data — không tạo API/entity mới.
- Sửa 2 file hiện có theo đúng phạm vi business-analysis.md §1.3 — không mở rộng thêm.
- Net PP&E/CAPEX 2 kỳ thật khớp `data002.a.vm.ts`; verify công thức roll-forward đúng cho cả 8 dòng.
- KHÔNG sửa `cfo004.a.vm.ts` — chỉ thêm nút điều hướng 1 chiều.
- Tái dùng component `nts-*`/layout `app-*` theo catalog vue-ui-components — không tạo component mới.
- Không đăng ký `ProgramsManager` (ngoài phạm vi task hiện tại).
- Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`; theo golden pattern `view/apar/003/a/`.

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.3 Checklist E2E

- [ ] Load màn — hiển thị đủ field/KPI theo business-analysis.md §2.1
- [ ] Bảng 8 quý — roll-forward khớp công thức, 2 kỳ thật khớp `data002`, 6 kỳ minh hoạ có nhãn rõ
- [ ] `data002`/`data102` render đúng sau khi thêm field (regression test ngoài màn này)
- [ ] Test PASS (FE-only, không phải test nghiệp vụ thật)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA (done, chờ GATE) → ⛔ user OK → Coder (coder-map, sửa 3 file) → Review → Test PASS (FE-only)
```
