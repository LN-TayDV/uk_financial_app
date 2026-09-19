# 13 — Reporting System Audit

**Status: RESEARCH — NO CODE CHANGED.** Source: the tables/charts/modals research agent, 2026-09-02
(`[CRUD-AGENT]` item 4).

## There is no report-generation subsystem in this application

No `jspdf`/`pdfmake`/`xlsx`/`exceljs` (or equivalent) dependency exists anywhere under `view/`. What
the UI labels "Xuất Excel" (Export Excel) or "Xuất biên bản" (Export minutes/PDF) is, in every
instance found, a client-side string assembled from the screen's own already-mock in-memory rows,
wrapped in a `Blob` and downloaded via a synthetic `<a>` click:

- **"Excel" exports are actually CSV**: `exportExcel()`-shaped functions build a header string +
  `.map()`'d rows, `new Blob([...], {type:'text/csv;...'})`. Found in
  `CFO001A,006A,007A,008A,009A,010A,011A`, `APAR001A,003A`, `CF001A,004A` (11 screens), several with
  an explicit `// TODO BE: thay bằng gọi API export Excel thật (blob response) khi có backend`
  comment right next to the function.
- **"PDF" exports are actually plain `.txt`**: `GOV001A/exportSinglePdf()` and `exportBulkPdf()` —
  comment: *"Xuất biên bản mock — TODO BE: thay bằng template PDF thật khi có backend"* — builds a
  hardcoded field-list string, calls `downloadTextFile('....txt', content)`.
- **"Sample template" downloads** (`DATA001A,002A,005A`) are the same static-string-in-a-Blob
  pattern, with matching `// TODO BE: thay bằng link tải mẫu thật` comments.
- **`CF003A`** is the most explicit about this gap in its own source:
  `// TODO BE: gọi API tạo/tải báo cáo B03 thật ... — hiện chỉ mock reload từ MOCK_ROWS` and
  `// TODO BE: render PDF thật theo mẫu B03 chuẩn TT200/99 — hiện chỉ mock text export`.

## Report ↔ Dashboard source-of-truth question — moot, both are the same mock

The directive's own checklist asks "report có dùng cùng source với dashboard không?" — for every
export found, the answer is trivially yes, because both the on-screen table and its "export" read
the exact same in-memory mock array; there is no separate report data path to diverge from the
dashboard. This means the report layer inherits, unchanged, whatever data-reality problem
`03_SCREEN_REGISTRY.md`/`17_FAKE_DATA_FORENSICS.md` already found for that screen — it neither adds
nor removes risk on its own.

## Conclusion

"Report" as a user-facing concept exists (buttons, labels, downloadable files are all real and
functional as *file downloads*) but the underlying artifact never matches its label (CSV presented
as Excel, plain text presented as PDF) and never represents anything beyond a snapshot of whatever
mock array the screen already had in memory. Building this into a real report subsystem is
out of scope for a "wire the existing mock to a real backend" remediation — it is a **new
capability** (§21's `NOT_IMPLEMENTED` category, not `PARTIALLY_IMPLEMENTED`), and should be
sequenced accordingly in `22_IMPLEMENTATION_PLAN.md` (after the underlying data itself is real, not
before — a real PDF template rendering fake numbers is not an improvement).
