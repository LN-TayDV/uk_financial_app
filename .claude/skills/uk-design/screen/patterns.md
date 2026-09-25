# Screen patterns — PATTERN-001…010

> Nguồn: `principles/patterns/*` (đã merge). Dùng sau khi đã chọn S-type + `SIMP-002`.
> Pattern là **mẫu đã được kiểm chứng**, không phải template bắt buộc cho mọi màn.

---

## PATTERN-001 — Decision Dashboard

**Mục đích:** Một domain quyết định, smallest viable set — **không** phải "nhiều chart".
**Khi:** S1 · Main SoI.
**Không khi:** blotter thuần · config · màn nhiều job (tách trước).
**Hierarchy:** L0 context → L1 status/KPI **chỉ khi biện minh được** (≤3) → L2 một viz ‖ drill → L3+ tab/modal/child.
**Quan hệ:** CONTEXT → KPI/signal → một viz ‖ drill → ACTION. Chart↔table cùng object (REL-007/008).
**Bắt đầu từ:** task + input + output + action (SIMP-002) — **không** lấp ô KPI.
**Density:** D1–D2 · **Complexity target C1–C2**.
**UK:** `app-page-layout` · meta-row · pair chart‖grid · `#actions` · set-modal.
**Anti:** mega-dashboard (AP-001) · KPI wall · chart wall · orphan relations (AP-022) · everything-above-fold.
**Gold:** `cf/002`.

---

## PATTERN-002 — Analytical Dashboard

**Mục đích:** Khám phá quan hệ (trend, driver, benchmark).
**Khi:** S2 · explore phụ trên Main qua mode switch.
**Không khi:** first viewport của Main decision (dùng PATTERN-001).
**Hierarchy:** Filters → câu hỏi trọng tâm → 1 chart → bằng chứng dạng bảng.
**Density:** D2.
**Anti:** chart wall · panel ngang trọng số.

---

## PATTERN-003 — Operational Screen

**Mục đích:** Chạy 1 việc vận hành hằng ngày (refresh, certify, review list).
**Khi:** S3 · GOV, DATA hub, review list.
**Không khi:** trộn với KPI công ty / forecast chart không liên quan.
**Hierarchy:** Context → work object chính (thường là bảng) → hành động chính.
**Bắt đầu từ:** SIMP-002 — không chart doanh thu/tiền mặt/lợi nhuận trang trí trừ khi nó đổi quyết định vận hành.
**Density:** D3 · **C1–C2**.
**UK:** criteria ‖ `#actions` primary · full-width grid.
**Anti:** PowerPoint KPI chrome · mega-screen · completeness dump.

---

## PATTERN-004 — Financial Table

**Mục đích:** Tìm / so sánh / kiểm chứng / audit dòng.
**Khi:** S4 / S3 table-first · danh sách giao dịch · catalog.
**Hierarchy:** Filters → toolbar → **bảng là L1** → summary.
**Density:** D4.
**UK:** `nts-t-grid` fill-width · chart bên cạnh (nếu có) phải **phụ**.
**Anti:** Excel-on-web nested scroll · bảng nhỏ dưới 6 KPI card.
Chi tiết: [`table.md`](./table.md).

---

## PATTERN-005 — Financial Detail

**Mục đích:** Một object đào sâu (tài khoản, công thức, covenant).
**Khi:** S6 · sau khi chọn từ list.
**Không khi:** detail mà không có quan hệ MASTER↔DETAIL rõ.
**Hierarchy:** Master list (PRIMARY) → detail (DETAIL) → bằng chứng.
**Quan hệ:** LIST/TABLE ↔ DETAIL (REL-006) · KPI tuỳ chọn là SUPPORTING của dòng đã chọn.
**Density:** D3–D4.
**UK:** `app-master-detail-layout` + row select (R-comp-03).
**Anti:** tab-per-entity (AP-FUI-008) · detail rỗng khổng lồ (AP-FUI-021) · master ngang trọng số với panel không liên quan.
**Gold fix:** `cf/001` (post 2026-08-07).

---

## PATTERN-006 — Comparison

**Mục đích:** So sánh phương án / kỳ / kịch bản cạnh nhau.
**Khi:** S7.
**UK:** `app-compare-layout` / pair panels · filter dùng chung.
**Anti:** lặp lại full dashboard cho mỗi phương án.

---

## PATTERN-007 — Scenario Analysis

**Mục đích:** What-if / giả định dự báo.
**Khi:** S8 · kịch bản CF-02, CFO what-if.
**Hierarchy:** Params (set-modal hoặc panel) → result KPIs → path viz → lock/save.
**Anti:** full settings Main · nhét toàn bộ mô phỏng vào modal (AP-FUI-009).

---

## PATTERN-008 — Drill Down

**Mục đích:** Progressive disclosure từ quyết định xuống bằng chứng.
**Flow:** Vị thế → Vì sao → Driver → Giao dịch.
**UK:** switch/tab cùng object · row click → detail — **không** tạo Main mới cho mỗi tầng.
**Anti:** nhiều Main song song cho mỗi tầng drill.

---

## PATTERN-009 — Workflow

**Mục đích:** Nhiều bước: certify / approve / import.
**Khi:** S9 · GOV wizard tab.
**UK:** wizard/tab trên cùng Main · footer actions.
**Anti:** modal application (AP-FUI-009).

---

## PATTERN-010 — Search and Selection

**Mục đích:** Chọn 1 trong nhiều bản ghi.
**Khi:** S12 · N entities.
**UK:** search + `nts-t-grid` `selectionMode:'row'` · ranking tuỳ chọn.
**Anti:** tab/chip ngang cho từng bản ghi (AP-FUI-008).

---

## Chọn pattern

```text
1. Đã có S-type chưa?  → chưa thì về screen/architecture.md
2. Đã chạy SIMP-002 chưa (smallest viable set)?  → chưa thì làm trước
3. Đã gán PRIMARY anchor chưa?  → chưa thì về spatial-relational.md
4. Pattern nào khớp S-type + job?
5. Pattern có vi phạm anti-pattern nào không?  → có thì tách / drill
```

**Cấm:** dùng pattern như template cứng cho mọi màn. Pattern là **bằng chứng đã kiểm chứng**, không phải chuẩn bắt buộc.
