# KNOWLEDGE_INDEX — `knowledge/`

> Source-of-truth (SoT) cho thư viện tài liệu: **sách học thuật** (`books/`) và
> **nguồn tham chiếu** (`references/`). Chỉ mô tả *tại đây có gì* — không suy nội dung
> tài chính. Chi tiết: `references/INDEX.md`.
> Cập nhật: 2026-11-04 (vòng 2: +6 sách bổ sung 2026-11-04, metadata bằng `pdfinfo`/trang 1).

## `books/` — 16 sách (PDF)

### Research track (BR-01…BR-07) — 3 cuốn đã INVENTORIED

| File | Tác giả (pdfinfo) | Trang | Ghi chú |
|------|-------------------|-------|---------|
| `Advances in Financial Machine Learning.pdf` | López de Prado | 393 | BR-01: 22 chương + Index (p353) |
| `Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf` | Ernie Chan | 225 | BR-01: Ch1–Ch8 đầy đủ |
| `Financial-Modeling.pdf` | Simon Benninga, 4th ed. MIT 2014 | 1143 | BR-01: 39 chương (đã sửa TOC 2026-10-25) |

### Thư viện tham khảo — 7 cuốn (trước 2026-11-04)

| File | Title (pdfinfo) | Trang | Ghi chú |
|------|-----------------|-------|---------|
| `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` | Đầu Tư Tài Chính (Bodie/Kane/Marcus, VN) | — | **190MB — untracked, không commit** |
| `Domain-Driven-Design.pdf` | Learning DDD — Vlad Khononov | 340 | (Lưu ý: file này là Khononov, **không phải** Evans 2003 — ARCH §DDD vẫn trỏ `archive/docs/ddd/book_full_text.md` cho Evans) |
| `Excel-eBook.pdf` | — (Colis Cheng) | 206 | Financial modelling Excel |
| `Financial Analysis with Microsoft Excel ( PDFDrive ).pdf` | Financial Analysis w/ Excel, 7th ed. | 546 | |
| `Prentice Hall Spreadsheet Modeling in Corporate Finance (1).pdf` | Spreadsheet Modeling in Corporate Finance — Craig Holden | 168 | |
| `Theory_and_Practice_06_01.pdf` | Revised Theory & Practice (2006) | 103 | |
| `portfolio-optimization-book.pdf` | Portfolio Optimization — Palomar | 608 | |

### Bổ sung 2026-11-04 — 6 cuốn (mới, chưa inventoried trong BR-01)

| File | Title/Author (đã verify p.1/pdfinfo) | Trang | Chủ đề |
|------|---------------------------------------|-------|--------|
| `Active Portfolio Management.pdf` | Grinold & Kahn (chú thích của Zhipeng Yan) | 31 | Fundamental Law, IR, active return — notes ngắn |
| `MODERN_PORTFOLIO.pdf` | Modern Portfolio Theory & Investment Analysis, 9th — Elton/Gruber/Brown/Goetzmann | 754 | Portfolio theory giáo trình |
| `Financial-Modeling-Textbook5th-Ed.pdf` | Financial Modeling, 5th ed. — Benninga | 1056 | Bản mới hơn `Financial-Modeling.pdf` (4th) |
| `Trading-Exchanges-Market-Microstructure-Practitioners Draft Copy.pdf` | Trading & Exchanges — Larry Harris (2002 draft, OUP) | 113 | Market microstructure |
| `analysis-of-financial-time-series-copy-2ffgm3v.pdf` | Analysis of Financial Time Series — Tsay, Ruey S. | 638 | GARCH/volatility modelling |
| `wiley-series-in-probability-and-statistics-ruey-s.-tsay-analysis-of-financial-time-series_-financial-econometrics-wiley-sons-2002.pdf` | Analysis of Financial Time Series (Wiley PS&S) — Tsay | 458 | Bản Wiley 2002 (khác bản 638p — hai ấn bản riêng, giữ cả hai) |

> **Quyết định cần BR-01 (chưa chạy):** 6 cuốn bổ sung **chưa** trích chương/trang, chưa có
> evidence-registry. Nếu Finora cần (WACC/Portfolio/TimeSeries/ML), mở BR-01 addendum —
> không tự chạy khi chưa có nhu cầu metric (rule BR-01: không tự động mở rộng scope).

### Bổ sung 2026-11-13 — 2 cuốn (cập nhật theo kiểm kê filesystem, chưa inventoried trong BR-01)

| File | Title/Author (tên file, cần verify pdfinfo) | Trang | Chủ đề |
|------|---------------------------------------------|-------|--------|
| `Corporate Finance-13th.pdf` | Corporate Finance, 13th ed. — Ross, Westerfield, Jaffe & Jordan (McGraw Hill 2022, ISBN 978-1-265-53319-9) — *verified pdfinfo/p.1 2026-11-14* | 1057 | Corporate financial management (CFM); text-based, TXT extract `extract/CF_ROSS13.txt` |
| `CORPORATE-FINANCE-AND-INVESTMENT.pdf` | Corporate Finance and Investment (tác giả chưa xác minh) | — | Corporate financial management (CFM) |

> **Quyết định cần BR-01 (chưa chạy):** 8 cuốn bổ sung (6 từ 2026-11-04 + 2 từ 2026-11-13) **chưa** trích chương/trang, chưa có evidence-registry. Nếu Finora cần (WACC/Portfolio/TimeSeries/ML/Corporate Finance), mở BR-01 addendum — không tự chạy khi chưa có nhu cầu metric (rule BR-01: không tự động mở rộng scope).
>
> **Sự khác biệt inventory vs filesystem:** KNOWLEDGE_INDEX ghi 16 PDF. Filesystem thực tế có 18 PDF (thêm 2 cuốn Corporate Finance trên). `Corporate Finance-13th.pdf` đã có TXT extract `extract/CF_ROSS13.txt` (3.2MB) + `CF_ROSS13_toc.txt` (verify CFM-GAP-002 2026-11-14). `CORPORATE-FINANCE-AND-INVESTMENT.pdf` chưa có TXT. Không tự ý xóa hay đổi tên; chỉ ghi nhận metadata và chờ BR-01 addendum xác định inventoried status.

## `references/` — 2 nhánh

| Nhánh | Nội dung | Số item |
|-------|----------|---------|
| `references/legal/` | Pháp luật VN: VB pháp luật (Nghị định/Thông tư/QĐ/TTg) + text đã parse/OCR + `extracted/` (TNDN Điều 10/11/13) | 50 file (gồm `extracted/` = 8) |
| `references/ui/old/` | `SCREEN_DESIGN_LANGUAGE.md` + "Authoritative UI Design Rules" (bản cũ, đã đánh dấu old) | 2 file |

Chi tiết từng nhánh: [`references/INDEX.md`](references/INDEX.md).

## Quy tắc

- **READ-ONLY**: không sửa nội dung tài liệu gốc (sách/PDF/luật). Trích dẫn có trang +
  `evidence_id` trong `work/evidence/book-research/`.
- Sách 190MB Bodie **không** đưa vào git (giữ trên disk, untracked).
- Khi thêm sách/nguồn mới → cập nhật bảng này + `references/INDEX.md`, không tạo index thứ hai.
