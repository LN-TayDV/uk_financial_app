# BR-01 ADDENDUM — Thư viện bổ sung 2026-11-04 (6 sách)

**Ngày thực hiện:** 2026-11-04 · **Thực hiện bởi:** Claude · **Nguồn:** `.claude/knowledge/books/` (READ-ONLY)
**Công cụ xác minh:** `pdfinfo` (metadata), `pdftotext` (extractability probe) — không suy từ tên file.
**Liên quan:** `BR-01-book-inventory.md` (3 sách research track) · `knowledge/KNOWLEDGE_INDEX.md`

> Scope: 6 cuốn mới user bổ sung (2026-11-04) + re-verify cuốn Bodie 190MB đã có sẵn.
> Đây là **inventory extension**, KHÔNG phải BR-02 extraction: chưa trích chương/trang,
> chưa có evidence-registry cho 6 cuốn này. Chỉ chạy BR-02 khi có nhu cầu metric cụ thể.

---

## 1. Inventory (pdfinfo + extractability probe)

| # | File | Title/Author (đã verify) | Trang | Kích thước | Trích text | Trạng thái |
|---|------|---------------------------|-------|-----------|-----------|-----------|
| 1 | `Active Portfolio Management.pdf` | Grinold & Kahn (chú thích Zhipeng Yan) | 31 | 386 KB | OK (1645 ký tự p.5) | **INVENTORIED-NEW** (notes ngắn, chưa TOC) |
| 2 | `MODERN_PORTFOLIO.pdf` | Modern Portfolio Theory & Investment Analysis, 9th — Elton/Gruber/Brown/Goetzmann (verify p.1) | 754 | 31 MB | OK (14774 ký tự p.40–45) | **INVENTORIED-NEW** |
| 3 | `Financial-Modeling-Textbook5th-Ed.pdf` | Financial Modeling, 5th ed. — Benninga (Internet Archive) | 1056 | 44 MB | OK (6511 ký tự p.40–45; p.5 gần rỗng = phần đầu bản scan) | **INVENTORIED-NEW** |
| 4 | `Trading-Exchanges-Market-Microstructure-Practitioners Draft Copy.pdf` | Trading & Exchanges — Larry Harris, draft 2002 (OUP, verify p.1) | 113 | 620 KB | OK (2148 ký tự p.5) | **INVENTORIED-NEW** (draft copy) |
| 5 | `analysis-of-financial-time-series-copy-2ffgm3v.pdf` | Analysis of Financial Time Series — Tsay, Ruey S. | 638 | 4.6 MB | OK (8912 ký tự p.40–45) | **INVENTORIED-NEW** |
| 6 | `wiley-series-in-probability-and-statistics-ruey-s.-tsay-…-2002.pdf` | Analysis of Financial Time Series — Tsay (Wiley PS&S, 2002) | 458 | 4.4 MB | OK (7897 ký tự p.40–45) | **INVENTORIED-NEW** |
| 7 | `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` | Giáo trình VN (Bodie/Kane/Marcus) | — (scan 190MB, pdfinfo chưa chạy trong addendum) | 190 MB | **KHÔNG** (0 ký tự p.40–45 — scan ảnh, cần OCR) | **UNTRACKED + OCR-NOT-RUN** |

**Nhãn:** #5 và #6 là **hai ấn bản khác nhau** của cùng tựa sách Tsay (638p bản "copy" vs 458p bản Wiley 2002) — giữ cả hai, không gộp.
#3 (Benninga 5th, 1056p) là bản mới hơn #Benninga research-track (4th, 1143p) — không thay thế, không đổi scope BR-01…BR-07.

## 2. Evidence records (schema `evidence-registry.md`)

| evidence_id | Subject | Scope | Evidence | Status | Notes |
|-------------|---------|-------|----------|--------|-------|
| `BR-01-APM-INV-001` | Active Portfolio Management (Grinold & Kahn, notes Yan) | inventory-wide | pdfinfo 31p; p.5 extractable | DIRECTLY_VERIFIED | notes tài liệu, chưa chạy |
| `BR-01-MPT9-INV-001` | MPT & Investment Analysis 9th (Elton/Gruber/Brown/Goetzmann) | inventory-wide | verify p.1 (title page); 754p; p.40–45 extractable | DIRECTLY_VERIFIED | |
| `BR-01-BENNINGA5-INV-001` | Financial Modeling 5th (Benninga) | inventory-wide | pdfinfo 1056p; p.40–45 extractable (6511 ký tự) | DIRECTLY_VERIFIED | bản mới hơn 4th đang dùng trong BR-02/03 |
| `BR-01-HARRIS-INV-001` | Trading & Exchanges — Harris 2002 draft | inventory-wide | verify p.1 (title + "Draft Copy"); 113p; p.5 extractable | DIRECTLY_VERIFIED | draft (trước OUP publish) |
| `BR-01-TSAY638-INV-001` | AFTS — Tsay (638p) | inventory-wide | pdfinfo 638p; p.40–45 extractable | DIRECTLY_VERIFIED | |
| `BR-01-TSAY-WILEY-INV-001` | AFTS — Tsay (Wiley PS&S 2002, 458p) | inventory-wide | pdfinfo 458p; p.40–45 extractable | DIRECTLY_VERIFIED | không trùng #5 |
| `BR-01-BODIE-INV-001` | Đầu Tư Tài Chính VN (Bodie/Kane/Marcus) | inventory-wide | 190MB scan; 0 ký tự text p.40–45; untracked (không commit) | **OCR-NEEDED** | KHÔNG tự OCR trong addendum này; cần quyết định (OCR cost cao) |

## 3. Gaps & quyết định mở

1. **Chưa chạy BR-02/03 cho 6 cuốn mới** — chưa có metric nào trong FormulaCatalog/P9 cần trích từ chúng. Mở BR-02 khi có nhu cầu (ví dụ: MPT9 cho portfolio optimization, Tsay cho volatility/GARCH).
2. **Bodie (OCR-NEEDED):** scan 190MB, text layer trống. Nếu cần dùng → chạy OCR (cost + thời gian), sau đó mới inventory TOC. Không tự làm.
3. **Trùng tựa Tsay (458p vs 638p):** giữ cả hai; khi BR-02 trích AFTS, ghi rõ ấn bản nào dùng.
4. **Benninga 4th vs 5th:** BR-02 hiện đang trích 4th (1143p) — không đổi sang 5th giữa chừng BR-02/03; 5th chỉ dùng khi mở BR-02 mới.

## 4. Bằng chứng extractability (raw)

```text
pdftotext -f 5  -l 5  <file> | tr -d '[:space:]' | wc -c   # probe đầu
pdftotext -f 40 -l 45 <file> | tr -d '[:space:]' | wc -c   # probe giữa (tránh cover/TOC)
APM=1645 · MPT9=14774(40–45) · BENNINGA5=6511(40–45) · HARRIS=2148 · TSAY638=8912(40–45) · TSAY-WILEY=7897(40–45) · BODIE=0(40–45)
```
