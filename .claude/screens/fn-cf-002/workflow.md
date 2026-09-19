# fn-cf-002 — Workflow (tổng quan → chi tiết)

> Barem: [bareme.md](../../../framework/process/bareme.md) | Coder map: [workflow-coder-map.md](./workflow-coder-map.md)
> SPEC nguồn (SPA mock): [`fn-screen/spa/MAIN-CF-02/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-02/SPEC.md)

---

# Phần 1 — Tổng quan màn hình

## 1.2 Màn hình là gì

| Mục | Giá trị |
|-----|---------|
| Screen ID | `fn-cf-002` |
| Tên | Dự báo Dòng tiền |
| View path (dự kiến) | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/002/a/` |
| ScreenModel (VM, dự kiến) | `cf002.a.vm.ts` |

**Nghiệp vụ tóm tắt:** Dự phóng tiền vào/ra 13 tuần + đối chiếu Actual 12 tháng; CFO chạy dự báo,
lưu/khóa phiên bản để HOME (module khác) nhận đúng một cảnh báo thiếu hụt thanh khoản (cơ chế E2).
Có so sánh 2 phiên bản, feed giả định từ AR/AP (APAR-02), và "? Explain" lineage cho closing balance.

## 1.3 Bố cục UI

```
┌─ Kỳ dự báo | Kịch bản | [Chạy] [Lưu] [Khóa → đẩy HOME] [Xuất] ─────────────────┐
│ ⚠ Cảnh báo ngày chạm ngưỡng (nếu có)                                          │
│ 📡 Feed APAR badge     HOME: ● đang phát / ○ nháp                             │
├─ Chart closing balance + đường ngưỡng an toàn ────────────────────────────────┤
├─ Tóm tắt ──┬─ Bảng 13 tuần ──┬─ Bảng Actual 12 tháng ──────────────────────────┤
└────────────┴──────────────────┴──────────────────────────────────────────────┘
```

→ ScreenModel state (Phase 2): `kyDuBao`, `kichBan`, `summary{soDuDauKy, tongThuDuKien, tongChiDuKien, soDuCuoiKyDuKien}`, `nganNguong{ngayChamNguong, tienThieuHutToiDa}`, `versionInfo{scenarioRunId, version, lockStatus}`, `feedFromApAr`, `weeklyRows[]` (13W), `actualRows[]` (12M), `cfarNinetyFive`.

## 1.4 Luồng nghiệp vụ tổng quan (Phase 0 — mock, chưa API thật)

```
[Load màn] → mock data hard-code trong cf002.a.vm.ts (kịch bản Cơ sở mặc định)
[Chạy dự báo] → tính lại mock (client-side, công thức đơn giản dựa trên hệ số kịch bản)
[Lưu phiên bản] → mock: push snapshot vào mảng version list (client state, không persist thật)
[Khóa phiên bản] → mock: set lockStatus='LOCKED'; publishToHome=true nếu có breach — KHÔNG gọi API HOME thật
[Mở khóa] → mock: set lockStatus='UNLOCKED'
[So sánh 2 phiên bản] → overlay 2 line từ mock version list
[? Explain] → mở panel lineage tĩnh (mock breakdown AR/AP)
```

## 1.5 Bản đồ API (DỰ KIẾN — chưa tồn tại, KHÔNG được tạo ở Coder Phase 2 tới)

| ID | Method | Path | Nghiệp vụ | Trạng thái |
|----|--------|------|-----------|------------|
| 01 | POST | `/cf/forecast/run` | Chạy dự báo 13W | Chưa tồn tại — new-logic |
| 02 | POST | `/cf/forecast/versions` | Lưu phiên bản (snapshot immutable) | Chưa tồn tại — new-logic |
| 03 | POST | `/cf/forecast/versions/{id}/lock` | Khóa phiên bản + publish HOME nếu breach | Chưa tồn tại — new-logic |
| 04 | POST | `/cf/forecast/versions/{id}/unlock` | Mở khóa, ngắt alert HOME | Chưa tồn tại — new-logic |
| 05 | GET | `/cf/forecast/home-alert?periodId=` | HOME đọc alert E2 | Chưa tồn tại — new-logic, thuộc phạm vi module HOME/GOV khác |
| 06 | GET | `/cf/forecast/compare?a=&b=` | So sánh 2 phiên bản | Chưa tồn tại — new-logic |

## 1.6 Bản đồ Domain ↔ Entity tổng quan

**N/A — chưa có backend.** Màn dùng mock/simulated data phía FE (giống pattern `fov001.a.vm.ts`
hiện có tại `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/fov/001/a/`), API thật sẽ nối sau khi
user duyệt thiết kế BE riêng (new-logic, ngoài phạm vi Phase 0 này). Cơ chế E2 publish sang HOME
đặc biệt nhạy cảm — KHÔNG mock giả một side-effect xuyên module (chỉ hiện badge/preview local trong
chính màn CF-02, không viết code giả lập ghi sang state HOME thật).

## 1.7 Thao tác UI → API

| Thao tác | ScreenModel method (dự kiến) | API |
|----------|-------------------------------|-----|
| Chạy dự báo | `runForecast()` | Tính lại mock client-side |
| Lưu phiên bản | `saveVersion()` | Push snapshot vào mock version list |
| Khóa phiên bản | `lockVersion()` | Set mock `lockStatus='LOCKED'` + `publishToHome` (chỉ hiển thị badge trong màn, không gọi HOME thật) |
| Mở khóa | `unlockVersion()` | Set mock `lockStatus='UNLOCKED'` |
| So sánh 2 phiên bản | `compareVersions(a,b)` | Overlay từ mock version list |
| Xuất báo cáo | `exportReport()` | Sinh file client-side |
| ? Explain | `openExplain()` | Mở panel lineage tĩnh mock |

## 1.8 Phạm vi code

| Layer | Path |
|-------|------|
| FE | `view/cf/002/a/index.vue`, `view/cf/002/a/cf002.a.vm.ts` (Phase 2, chưa tạo) |
| BE | **Không có phạm vi — cấm tạo mới** |

## 1.9 Quy tắc trước merge

```bash
# Chưa có task Gradle riêng — Phase 4: kiểm tra render theo test-matrix.md
```

## 1.10 Nguyên tắc Coder

- Chỉ tạo `index.vue` + `*.vm.ts` với mock data — không tạo API/entity mới.
- Cơ chế E2 (publish HOME) chỉ mock **trong phạm vi chính màn này** — không viết code side-effect
  giả sang module HOME/GOV thật (tránh tạo ảo giác đã tích hợp cross-module).
- Không đăng ký `ProgramsManager` (Phase 2 riêng, cần xác nhận thêm).

---

# Phần 2 — Chi tiết từng API (dự kiến)

## API-01: POST /cf/forecast/run

### 1.1 Tổng quan API

| Mục | Giá trị |
|-----|---------|
| Nghiệp vụ | Tính lại dự báo 13 tuần theo kịch bản đã chọn |
| Trạng thái | Chưa tồn tại — Phase 0 dùng mock (công thức đơn giản hệ số × baseline) |

*(API-02…06 tương tự — xem §1.5. Chi tiết đầy đủ chỉ điền khi có thiết kế BE thật.)*

---

# Phần 3 — Test tổng hợp (FE-only, Phase 0)

## 3.2 Ma trận sửa code → test

| Sửa file | Phải pass |
|----------|-----------|
| `cf002.a.vm.ts` (mock forecast) | TM-01-*, TM-02-* (test-matrix.md) |

## 3.3 Checklist E2E

- [ ] Load màn — hiển thị kịch bản mặc định + bảng 13W + Actual 12M
- [ ] Chạy dự báo — số liệu tính lại đúng công thức mock
- [ ] Khóa phiên bản — badge/lockStatus đổi đúng, KHÔNG gọi side-effect module khác
- [ ] Test PASS (FE-only)

---

# Phần 4 — Quy trình skill

```
Discovery (done) → BA → ⛔ user OK → Coder (coder-map) → Review → Test PASS (FE-only)
```
