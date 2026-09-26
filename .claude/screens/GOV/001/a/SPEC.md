# GOV-001 — Chốt số kỳ phân tích

|                   |                                                                                    |
|-------------------|------------------------------------------------------------------------------------|
| **Loại**          | Main                                                                               |
| **Phân hệ**       | GOV                                                                                |
| **Parent**        | [08-quan-tri-so-lieu-va-giai-thich.md](../../08-quan-tri-so-lieu-va-giai-thich.md) |
| **Menu**          | Quản trị số liệu → Chốt số kỳ                                                      |
| **Persona chính** | KTT, QTV                                                                           |
| **Priority MVP**  | P0                                                                                 |
| **Độ chín**       | A                                                                                  |

---

## 1. Mục đích (1–2 câu)

Chứng nhận (certify) bộ số **một kỳ** hoặc **dải nhiều kỳ** (wizard G5) — đóng băng KPI snapshot và gắn mã CERT để
CFO/GD tin số trên HOME/board.

## 2. User story

> Là **KTT**, tôi muốn **chốt một kỳ hoặc chốt hàng loạt 8 quý sau khi kiểm tra đủ nguồn**, để **CFO/GD tin tưởng số
trên HOME và báo cáo board**.

## 3. Điều kiện vào / Deep-link

| Từ           | Điều kiện                           | Đến tiếp              |
|--------------|-------------------------------------|-----------------------|
| MAIN-DATA-01 | Pack bắt buộc Đủ                    | Chốt số kỳ            |
| MAIN-DATA-06 | Bulk lịch sử sẵn                    | Wizard dải kỳ         |
| HOME-00      | Nút Chốt số kỳ                      | GOV-001               |
| Deep-link    | `?periodId=` / `?bulkFrom=&bulkTo=` | Single hoặc mở wizard |

## 4. Bố cục (wire)

### 4.1 Tab mặc định — Chốt một kỳ

```
┌─ Tab: [Chốt một kỳ] [Wizard chốt dải kỳ · G5] ───────────────────────────────────┐
│ Kỳ: [2026-Q2 ▼]  Trạng thái: ○ Nháp  ● Đã chốt  ○ Mở lại                        │
│ Nguồn: BCTC v3 · AR v2 · AP v2 · NH v1     [Mở DATA-01]                          │
│ Checklist bắt buộc:                                                              │
│ ☑ BCTC đủ Dupont/Z   ☑ AR/AP   ☑ NH cân tổng   ☑ WACC params OK                  │
├─ KPI đóng băng (preview) ────────────────────────────────────────────────────────┤
│ ROE #30 · Z #236 · DSO #17 · DPO #19 · Current #11 · WACC #88 · CCC #97         │
├─ [Chốt số kỳ] [Mở lại — lý do*] [Xuất biên bản PDF] ─────────────────────────────┤
└─ Audit … ────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Tab G5 — Wizard chốt dải kỳ (3 bước)

```
┌─ Bước 1/3 · Chọn dải ────────────────────────────────────────────────────────────┐
│ Grain: [Quý ▼]  Từ kỳ: [2024-Q3] → Đến kỳ: [2026-Q2]   (= 8 kỳ)                 │
│ Preset: [8Q] [12Q] [4Q gần nhất] [Theo DATA-06 spine]                            │
│ [Tiếp]                                                                           │
├─ Bước 2/3 · Ma trận sẵn sàng ────────────────────────────────────────────────────┤
│ Kỳ      | BCTC | AR/AP | NH | WACC | Pack | Action                              │
│ 2026-Q2 | ✓    | ✓     | ✓  | ✓    | Đủ   | [Sẽ chốt]                           │
│ 2026-Q1 | ✓    | ✓     | ⚠  | ✓    | Warn | [Sẽ chốt — confirm stale]           │
│ 2025-Q4 | ✓    | ✗     | ✓  | ✓    | Thiếu| [Bỏ qua] · link DATA                │
│ …                                                                                │
│ Tóm tắt: 6 sẵn sàng · 1 warn · 1 bỏ qua                                          │
│ [Quay lại] [Tiếp — chỉ kỳ Đủ/Warn đã chọn]                                       │
├─ Bước 3/3 · Xác nhận & chạy ─────────────────────────────────────────────────────┤
│ KPI pack đóng băng: (cùng single) + optional CCC #97                             │
│ ☐ Chấp nhận stale trên kỳ Warn                                                   │
│ [Chốt hàng loạt] → progress · kết quả CERT-… từng kỳ                             │
│ Lỗi từng dòng: không rollback kỳ đã OK (partial success OK)                      │
└─ [Xuất biên bản dải PDF] [Mở lại dải — lý do*] ──────────────────────────────────┘
```

## 5. Trường & control

| Mã                           | Nhãn VN         | Kiểu     | BB | Nguồn / Ghi chú         |
|------------------------------|-----------------|----------|:--:|-------------------------|
| `KyChot`                     | Kỳ chốt         | Dropdown | ✓* | *Single mode            |
| `BulkFrom` / `BulkTo`        | Dải kỳ          | Period   | ✓* | *Wizard                 |
| `Grain`                      | Grain wizard    | Q/M      | ✓  | Mặc định Q              |
| `TrangThaiChot`              | Trạng thái      | Badge    |    | Nháp / Đã chốt / Mở lại |
| `CertificationId`            | Mã CERT         | Text     |    | Auto / kỳ               |
| `BulkJobId`                  | Mã job dải      | Text     |    | CERT-BULK-…             |
| `PeriodMatrix[]`             | Hàng kỳ         | Grid     |    | readiness per period    |
| `SkipPeriodIds`              | Kỳ bỏ qua       | Multi    |    | User uncheck            |
| `AcceptStale`                | Chấp nhận stale | Bool     |    | Bước 3                  |
| `NguoiChot` / `ThoiDiemChot` | Audit           | Label    |    |                         |
| `DanhSachNguonVersion`       | Version nguồn   | List     |    | Per kỳ                  |
| `LyDoMoLai`                  | Lý do mở lại    | Textarea | ✓* | Reopen                  |
| `KpiFreezeList`              | KPI đóng băng   | Multi    |    | Decision pack           |
| `ChecklistPack`              | Checklist       | Checkbox | ✓  | DATA-01                 |

## 6. Table · Chart · Đa kỳ

|          | Giá trị                                      |
|----------|----------------------------------------------|
| Single   | 1 kỳ — preview KPI                           |
| Wizard   | Ma trận kỳ × readiness; grain Q mặc định 8Q  |
| Chart    | N/A                                          |
| TC-01…05 | N/A trên GOV; sau chốt dải → TS/CFO chỉ CERT |

## 7. Hành động

| Nút                   | Kết quả           | Quyền         |
|-----------------------|-------------------|---------------|
| **Chốt số kỳ**        | CERT 1 kỳ         | KTT, QTV      |
| **Chốt hàng loạt**    | CERT N kỳ đã chọn | KTT, QTV      |
| **Mở lại kỳ / dải**   | Reopen + lý do    | KTT, QTV      |
| **Xuất biên bản PDF** | 1 kỳ hoặc dải     | KTT, CFO, QTV |
| **Mở DATA-01 / 06**   | Sửa thiếu         | KTT           |

## 8. Quy tắc & validation

1. Chỉ KTT hoặc QTV được **Chốt** / **Chốt hàng loạt**.
2. Không chốt kỳ Lỗi hoặc thiếu V-BCTC-02 (강제 bỏ qua hoặc block).
3. Kỳ **Warn (stale)**: chỉ vào job nếu `AcceptStale=true`.
4. Partial success: kỳ OK giữ CERT; kỳ fail liệt kê — không tự rollback.
5. Đã chốt: HOME/CFO mặc định snapshot; nháp = badge vàng.
6. Đổi import sau chốt → phải Mở lại + chốt lại.
7. WACC `paramHash` tại thời điểm từng kỳ (bulk: hash theo từng period).
8. **Không** tạo màn MAIN-GOV-02 — wizard = tab trên GOV-01 (Portfolio M10).

## 9. API / dữ liệu

| Method | Resource                                                                              |
|--------|---------------------------------------------------------------------------------------|
| GET    | `/governance/certification/{periodId}`                                                |
| POST   | `/governance/certification/{periodId}/certify`                                        |
| POST   | `/governance/certification/{periodId}/reopen`                                         |
| GET    | `/governance/certification/{periodId}/preview-kpis`                                   |
| GET    | `/data/readiness/pack-checklist?periodId=`                                            |
| GET    | `/governance/certification/bulk/preview?from=&to=&grain=`                             |
| POST   | `/governance/certification/bulk/certify` body `{ periodIds[], acceptStale, kpiPack }` |
| POST   | `/governance/certification/bulk/reopen`                                               |
| GET    | `/governance/certification/bulk/{jobId}`                                              |

## 10. Empty / Error / Stale

| State             | Copy VN                                               |
|-------------------|-------------------------------------------------------|
| Pack thiếu (1 kỳ) | *"Chưa đủ dữ liệu để chốt. [Xem ma trận]"*            |
| Dải không kỳ Đủ   | *"Không có kỳ nào sẵn sàng — [DATA-06] nạp lịch sử."* |
| Stale             | Modal / bước 3: *"Một số nguồn đã cũ. Vẫn chốt?"*     |
| Bulk partial      | *"{n} kỳ đã chốt · {m} lỗi — xem chi tiết."*          |
| Đã CERT           | *"Kỳ này đã chốt — CERT-{id}"*                        |

## 11. UAT tối thiểu

| ID         | Given                       | When                           | Then                      |
|------------|-----------------------------|--------------------------------|---------------------------|
| UAT-GOV-01 | Pack Dupont đủ, Nháp        | Chốt 1 kỳ                      | CERT; HOME badge Đã chốt  |
| UAT-GOV-02 | Thiếu BCTC                  | Chốt                           | Disable + tooltip         |
| UAT-GOV-03 | Đã chốt                     | Mở lại + lý do                 | Mở lại; KPI nháp          |
| UAT-GOV-04 | Import sau chốt             | Xem CFO                        | KPI chốt không đổi        |
| UAT-GOV-05 | 8Q, 6 Đủ + 1 Warn + 1 Thiếu | Wizard → bỏ Thiếu, AcceptStale | 7 CERT tạo; 1 skip        |
| UAT-GOV-06 | Bulk job 1 kỳ fail mid      | Chạy                           | Partial OK; job report    |
| UAT-GOV-07 | Deep-link `bulkFrom&bulkTo` | Mở                             | Tab wizard bước 1 prefill |

## 12. Cần bổ sung? (review)

| # | Thiếu                             | Mức | Đề xuất     |
|---|-----------------------------------|:---:|-------------|
| 1 | PDF biên bản dải (template)       | P1  | Audit legal |
| 2 | Async job UI polling dài (>50 kỳ) | P2  | Queue       |

**Đã đóng G5:** Wizard chốt dải trên GOV-01 (không GOV-02).

## 13. Liên kết

- Parent: [08-quan-tri…](../../08-quan-tri-so-lieu-va-giai-thich.md)
- DATA: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) · [MAIN-DATA-06](../MAIN-DATA-06/)
- Portfolio: [_GAP-REVIEW](../_GAP-REVIEW.md)
- UAT: [product/16](../../ba-prototype/product/16-data-lineage-and-uat.md)
