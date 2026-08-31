# fn-cf-002 — Ma trận rủi ro BA & Coder

> Matching: [workflow.md](./workflow.md) · [workflow-coder-map.md](./workflow-coder-map.md) · [business-analysis.md](./business-analysis.md) · [test-matrix.md](./test-matrix.md)

---

## 0. Bối cảnh rủi ro đặc thù (chưa có backend + cơ chế E2 nhạy cảm)

| Risk ID | Rủi ro | Vì sao quan trọng |
|---------|--------|--------------------|
| R-CF002-01 | Scope creep — Coder tự viết BE cho `/cf/forecast/*` | Vi phạm luật cứng new-logic |
| R-CF002-02 | **Mock E2 "giả lập publish sang HOME"** viết code chạm state module HOME thật | Tạo ảo giác đã tích hợp cross-module trong khi chưa hề có — rủi ro cao nhất của màn này |
| R-CF002-03 | Nhầm giữa `RANGE`/kịch bản Fwd 13W và Actual 12M (SPEC §8 quy tắc 5: không trộn) | Sai lệch số liệu hiển thị, dễ hiểu nhầm là dự báo đã "thành thật" |
| R-CF002-04 | Copy sai bug số học đã từng xảy ra ở bản SPA gốc (SPEC §12 mục 2 — lệch 100 tỷ hàng trăm tỷ ở W34-W40) khi tạo mock mới cho Vue | Nếu copy số liệu từ HTML cũ mà không đối chiếu, có thể tái phát đúng bug đã được BA sửa |

---

## 1. Sơ đồ phụ thuộc

```mermaid
flowchart LR
  SPEC[SPEC.md MAIN-CF-02] --> BA[business-analysis.md]
  BA --> VM[cf002.a.vm.ts mock — Phase 2]
  VM --> UI[index.vue]
  VM -. "chỉ badge preview, KHÔNG side-effect thật" .-> HOME_PLACEHOLDER[Module HOME — ngoài phạm vi]
```

| Sửa | Ảnh hưởng domino | Test tối thiểu |
|-----|-------------------|-----------------|
| Đổi mock forecast | Bảng 13W/Actual 12M sai | TM-01-*, TM-02-* |
| Đổi lockVersion | Badge E2 sai trạng thái | TM-03-* |

---

## 2. Rủi ro chung (X-01 …)

| ID | Rủi ro | BA | Coder |
|----|--------|-----|-------|
| X-01 | Nhầm scope — code cả BE | Ghi rõ "chỉ FE mock" | Chỉ `index.vue` + `*.vm.ts` |
| X-02 | Side-effect giả sang HOME thật | Cấm rõ trong BA §5 | Chỉ badge local trong chính màn |
| X-03 | Field/số liệu sai SPEC §5, §8.2 (`HomeAlertPayload`) | Đối chiếu contract JSON mẫu | Giữ đúng field/kiểu |

---

## 3. Ma trận theo method (VM)

### Method-01 — `runForecast()` / `lockVersion()` / `unlockVersion()`

| Risk ID | Node | Coder # | Nếu sửa sai | BA xác nhận | Coder |
|---------|------|---------|-------------|-------------|-------|
| R01-01 | runForecast | 1 | Sai công thức kịch bản | Đối chiếu SPEC §5 hệ số | ✅ |
| R01-02 | saveVersion | 2 | Version list sai thứ tự/mất snapshot | UAT-CF02-03 | ✅ |
| R01-03 | lockVersion | 3 | **Side-effect chạm module khác** | Cấm — chỉ mock local | 🔒 nếu vượt phạm vi |
| R01-04 | compareVersions | 5 | Overlay sai 2 phiên bản | UAT-CF02-03 | ✅ |

---

## 4. Entity dùng chung

**N/A — chưa có entity thật.**

---

## 5. BA §9 template

- Risk ID: R-CF002-01…04
- API regression: N/A
- I/O contract: giữ field `HomeAlertPayload` (SPEC §8.2) đúng shape cho lúc nối BE thật, nhưng KHÔNG publish thật
- 🔒 không đụng: BE mới, state module HOME/GOV thật

---

## 6. Coder checklist

- [ ] Không tạo file BE nào
- [ ] Không viết code chạm state HOME/GOV thật — chỉ badge/preview local
- [ ] Số liệu mock 13W tự tính mới, không copy nguyên số liệu từng có bug ở SPA gốc
- [ ] Test FE-only PASS
