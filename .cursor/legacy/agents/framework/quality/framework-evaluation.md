# Đánh giá Screen Agent Framework vs codebase thực tế

> Rà soát 2026 — so sánh `.claude/skills/agents/` với `uks.fe` + `uks.be/financial-app`.  
> Mục tiêu: ý tưởng quy trình agent **đã tốt chưa**, còn thiếu gì.

---

## 1. Kết luận ngắn

| Khía cạnh | Đánh giá | Ghi chú |
|-----------|----------|---------|
| **Quy trình (gate → Phase 0→4)** | ✅ **Tốt** | Rõ ràng, chống nhảy cóc fix bug |
| **BA + GATE + surgical Coder** | ✅ **Tốt** | Phù hợp DDD monolith lớn |
| **risk-matrix + test-matrix (OP→TM)** | ✅ **Tốt** | BA/Coder cùng hướng — hiếm framework AI làm được |
| **workflow-coder-map (BE)** | ✅ **Tốt** trên {ScreenId} | Lưu đồ WS→Infra, 🔒 side-effect |
| **Khớp codebase thực tế** | ⚠️ **~70%** | Thiếu FE layer, port API, message/header contract |
| **Coverage màn hình** | ⚠️ **1 màn ready** | Chỉ {ScreenId}; QMD005 có code nhưng chưa agent |
| **Test automation** | ⚠️ **BE only** | Đúng hướng; FE/blob cần TM manual |

**Verdict:** Ý tưởng **đã tốt và đáng giữ** — vượt mức “chỉ prompt fix bug”. Cần bổ sung **lớp FE + quy ước API hệ thống** để agent không chỉ giỏi BE.

---

## 2. Điểm mạnh (giữ nguyên)

1. **`framework/README` gate G1–G5** — màn chưa `ready` không được fix; đúng pain thực tế (agent hay đoán code).
2. **standard-fix-process** — Phase 0→BA→GATE→Coder→Review→Test không rẽ nhánh.
3. **risk-matrix API domino** — {ScreenId} export chạm 3 module; matrix bắt regression đúng.
4. **test-matrix OP→TM** — dự đoán bug từ thao tác UI; map Case ID + Risk ID.
5. **{ScreenId} reference** — 7 API, 2-step export, path `file/` vs `ctx/pr` documented trong workflow.
6. **test{ScreenId} multi-module** — Gradle aggregate 6 modules — pattern đúng cho màn phức tạp.

---

## 3. Khoảng trống đã phát hiện (trước bổ sung)

| # | Gap | Hậu quả nếu không có |
|---|-----|------------------------|
| G1 | Không có **FE coder map** | Bug Vuex/header/blob — agent sửa BE vô ích |
| G2 | **Prefix path** thiếu trong rules | Nhầm `ctx/pr` vs `file/` vs `port/` |
| G3 | **PG header / notPg** không document | Regression export/save im lặng |
| G4 | **Response shape** (DTO vs Msg_15 vs Blob) | Coder đổi contract không qua BA |
| G5 | **Sync vs async** không phân biệt | Gộp nhầm pattern statement vs {ScreenId} |
| G6 | **POST = delete** không nêu | Agent tìm DELETE HTTP không thấy |
| G7 | **project-overview** nói `views/` | Code thực tế `templates/` |
| G8 | Phase 0 thiếu **API inventory table** | Bootstrap thiếu ENDPOINTS key ↔ WS |
| G9 | Chỉ 1 Gradle task | Rule G5 pass cho màn khác — chưa thực tế |
| G10 | **port API** (uk.com) tách khỏi Nuxt | Bug CPS001 — agent tra sai màn |

---

## 4. Đã bổ sung (lần rà soát này)

| File | Nội dung |
|------|----------|
| [uk-monorepo-api-conventions.md](./stack/uk-monorepo/uk-monorepo-api-conventions.md) | Prefix, FE↔BE stack, header, message, sync/async |
| [gradle-test-guide.md](./stack/uk-monorepo/gradle-test-guide.md) | Heuristic module + template task |
| [templates/api-inventory.template.md](./templates/api-inventory.template.md) | Bảng Phase 0 bắt buộc |
| [templates/workflow-fe-map.template.md](./templates/workflow-fe-map.template.md) | FE layer map |
| [screens/{screenId}/workflow-fe-map.md](./workflow-fe-map.md) | Mẫu FE {ScreenId} |
| `bareme` / bootstrap / G4 | Thêm `workflow-fe-map.md` vào barem |
| `project-overview` §9 | Sửa `templates/`, thêm api layout |

---

## 5. Việc nên làm tiếp (không bootstrap QMD005 trừ khi user yêu cầu)

| Ưu tiên | Việc |
|---------|------|
| P1 | Bootstrap màn tiếp theo khi có task thật (QMD005 = CRUD đơn giản — test 2 module) |
| P2 | Unit test map `TM-xx` trong `@DisplayName` — [agent-test-case-rule.md §3.1](./testing/agent-test-case-rule.md) |
| P3 | Statement / port API — agent folder riêng hoặc section trong workflow màn QMD017 |
| P4 | Script scaffold Phase 0 (copy templates + replace placeholder) — optional |

---

## 6. Ma trận “task bug → agent đọc gì”

| Bug triệu chứng | Đọc trước |
|-----------------|-----------|
| Tree/form init sai | workflow § API-02, coder-map, risk-matrix |
| Export file sai format | coder-map API-03/04, **fe-map** blob/BOM, test-matrix TM-04-* |
| Dialog message sai | uk-monorepo-api-conventions §4, business-analysis validation gap |
| uk.com CPS không map item | **port/** API, project-overview §8 — **không** {screenId} |
| Save không ghi DB | risk-matrix side-effect, coder-map 🔒 |
| FE chặn BE không chặn | test-matrix OP-14, business-analysis §3 |

---

*Đánh giá này cập nhật khi thêm màn `ready` hoặc đổi kiến trúc financial-app.*

**So sánh chuẩn quốc tế (code + test):** [global-standards-gap.md](./quality/global-standards-gap.md)
