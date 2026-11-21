# PFL_SOURCE_COVERAGE

> Full-chain revalidation — Phase A (source inventory). **Independent verification; not based on prior completion claims.**
> Scope inspected: `.claude/knowledge/` inventory (`KNOWLEDGE_INDEX.md`, `kb/KB_DOMAIN_KNOWLEDGE.md`, `kb/BOOK_STRUCTURE_INDEX.md`, `kb/KB_SCREEN_MAPPING.md`), file listings for `books/`, `references/legal`, `references/ui/old`. **PDF book contents were not fully read in this pass** (binary/large; no automated extraction executed here) — chapter relevance is mapped from KNOWLEDGE_INDEX/KB_DOMAIN_KNOWLEDGE where marked VERIFIED/UNVERIFIED. Legal references inventoried as present; PFL-specific legal applicability **UNKNOWN/UNVERIFIED** unless explicitly cited by PFL domain artifacts.

## Inspection scope
| Scope | Status | Note |
|---|---|---|
| `knowledge/KNOWLEDGE_INDEX.md` | VERIFIED | Read (structure/metadata). |
| `knowledge/kb/KB_DOMAIN_KNOWLEDGE.md` | VERIFIED | Read relevant sections (portfolio/valuation/risk/microstructure/time series). |
| `knowledge/kb/BOOK_STRUCTURE_INDEX.md` | VERIFIED | Read TOC/index coverage statements. |
| `knowledge/kb/KB_SCREEN_MAPPING.md` | VERIFIED | Read PFL/SEC/ANL mapping sections. |
| `knowledge/books/*.pdf` (16 files) | PARTIAL (metadata/inventory) | Files present per listing; **full text not re-read**. Bodie VN 190MB untracked/local large file — not committed. |
| `knowledge/references/legal/*` | PARTIAL (inventory) | 50+ files present (VN decrees/circulars/parsed/OCR). PFL direct relevance not established in this pass → default `UNVERIFIED` relevance. |
| `knowledge/references/ui/old/*` | PARTIAL | UI reference exists; PFL-specific use not revalidated. |
| `PFL domain/spec artifacts` (`screens/PFL/*`, prototype `views/pfl/*`) | VERIFIED | Read key PFL-001/002a-f SPEC/domain/entity and prototype 002a/c/d + routes/tests. |

## Source inventory (PFL-relevant or potentially relevant)

| Source ID | Tên tài liệu/sách | Chủ đề (đối chiếu PFL) | Trang/chương (evidence) | Nội dung trích xuất (từ KB/index, chưa đọc lại full PDF) | PFL concept | Evidence status |
|---|---|---|---|---|---|---|
| SRC-BK-01 | `MODERN_PORTFOLIO.pdf` — Elton/Gruber/Brown/Goetzmann, 9th ed., 754p | Portfolio management, mean-variance, risk, bonds | KB: Ch4-5 VERIFIED read excerpt; Ch6-9/21-22 TOC VERIFIED, content UNVERIFIED in KB | MVP/efficient frontier/beta/risk decomposition/bond duration concepts | Positions/valuation context, allocation/risk (PFL-002e/f/ANL links) | VERIFIED (inventory+KB partial) / UNVERIFIED (full content re-read) |
| SRC-BK-02 | `portfolio-optimization-book.pdf` — Palomar, 608p | Portfolio optimization, risk parity, drawdown, backtesting, index tracking | KB A3/A4: TOC VERIFIED, content UNVERIFIED | Risk parity, drawdown, alternative risk, backtest | PFL-002f optimization; FRM/ANL links | VERIFIED inventory / UNVERIFIED content |
| SRC-BK-03 | `Active Portfolio Management.pdf` — Grinold & Kahn notes, 31p | Active return, IR, alpha/beta context | KB B4: Ch3 VERIFIED excerpt; short notes | IR, alpha/risk decomposition framing | Performance metrics (PFL-002a performance tab) | VERIFIED inventory+KB partial / UNVERIFIED full |
| SRC-BK-04 | `Theory_and_Practice_06_01.pdf` — 103p | VaR/systematic-unsystematic risk | KB B1: p.15 VERIFIED concept | Risk decomposition, VaR | FRM/PFL risk exposure context | VERIFIED inventory+KB partial / UNVERIFIED full |
| SRC-BK-05 | `Đầu Tư Tài Chính` — Bodie/Kane/Marcus (VN), 190MB | Investments/portfolio/performance/valuation | Knowledge index notes scan PDF; KB marks TOC/auto-extract UNVERIFIED | Portfolio theory, valuation, performance (conventional) — **not re-extracted** | Portfolio overview/positions/transactions/performance concepts | PARTIAL inventory / **UNVERIFIED** (not read in pass; large untracked) |
| SRC-BK-06 | `Financial-Modeling.pdf` — Benninga 4th, 1143p | TVM/NPV/IRR/WACC/DCF/bonds/options context | KB E1-E5: TOC VERIFIED, detailed content UNVERIFIED | Valuation/cash flow methods | Indirect to PFL valuation; more direct CFN/ANL | VERIFIED inventory / UNVERIFIED PFL-specific extraction |
| SRC-BK-07 | `Financial-Modeling-Textbook5th-Ed.pdf` — Benninga 5th, 1056p | Newer edition of modeling | KB/index: inventory; not inventoried in BR-01 addendum | Similar to 4th, bonds/options sections noted | Indirect PFL | VERIFIED inventory / UNVERIFIED |
| SRC-BK-08 | `Trading-Exchanges-Market-Microstructure-Practitioners Draft Copy.pdf` — Harris, 113p | Market microstructure, transaction costs, liquidity, order types | KB D3: TOC VERIFIED, content UNVERIFIED | Bid/ask, transaction cost, order flow | Transactions/cost basis context (PFL-002d) | VERIFIED inventory / UNVERIFIED |
| SRC-BK-09 | `Algorithmic Trading...ernest chan.pdf` — 225p | Trading strategies, risk management | KB/index TOC VERIFIED | Risk/strategy context | Indirect PFL | VERIFIED inventory / UNVERIFIED PFL relevance |
| SRC-BK-10 | `analysis-of-financial-time-series-copy-2ffgm3v.pdf` — Tsay 638p | Time series, GARCH/volatility | KB D1/C3: TOC VERIFIED, content UNVERIFIED | Volatility/returns modeling | Performance/volatility metrics context | VERIFIED inventory / UNVERIFIED |
| SRC-BK-11 | `wiley-series...analysis-of-financial-time-series...2002.pdf` — Tsay 458p | TS (different edition) | Index notes both kept | Same domain, separate edition | Indirect PFL | VERIFIED inventory / UNVERIFIED |
| SRC-BK-12 | `Advances in Financial Machine Learning.pdf` — López de Prado 393p | ML labeling/backtesting/data structures | BR-01 inventoried in index; KB A4 references backtest | Backtest/overfitting | PFL-002f/FRM analytics context | VERIFIED inventory / UNVERIFIED PFL-specific extraction |
| SRC-BK-13 | `Financial Analysis with Microsoft Excel...7th.pdf` — 546p | Excel financial analysis | Inventory | Spreadsheet patterns | Low direct PFL | VERIFIED inventory / UNVERIFIED relevance |
| SRC-BK-14 | `Prentice Hall Spreadsheet Modeling in Corporate Finance (1).pdf` — Holden 168p | Corporate finance spreadsheets | Inventory | Corporate finance calc patterns | Low direct PFL | VERIFIED inventory / UNVERIFIED |
| SRC-BK-15 | `Excel-eBook.pdf` — 206p | Excel modeling | Inventory/KB F1 | Implementation patterns | Low direct PFL | VERIFIED inventory / UNVERIFIED |
| SRC-BK-16 | `Domain-Driven-Design.pdf` — Khononov (Learning DDD), 340p | DDD bounded context/aggregates | KB G1: TOC VERIFIED; index notes not Evans | Portfolio/Position aggregate modeling, ubiquitous language | PFL bounded context/entity design | VERIFIED inventory+KB partial |
| SRC-REF-UI-01 | `references/ui/old/SCREEN_DESIGN_LANGUAGE.md` + rules | UI design rules (old) | File present | Not re-applied line-by-line to PFL in this pass | PFL layout/CSS consistency | PARTIAL |
| SRC-REF-LEGAL-* | `references/legal/*` (VN accounting/tax/circulars/ND/QD) | Accounting/tax/legal context | Files present; parsed/OCR subsets | PFL portfolio/investment tax/legal mapping **not traced** | TAX/ACC links; direct PFL portfolio semantics UNKNOWN | PARTIAL inventory / **UNVERIFIED relevance** |
| SRC-KB-01 | `kb/KB_DOMAIN_KNOWLEDGE.md`, `KB_SCREEN_MAPPING.md`, `BOOK_STRUCTURE_INDEX.md` | Internal synthesized knowledge | Read in pass | Portfolio patterns, formulas, BC mappings (some UNVERIFIED content flags inside) | PFL-001/002a-f pattern/domain alignment | VERIFIED (read) / contains DERIVED+UNVERIFIED claims |

## Exclusions (explicit, reasoned)
| Source | Reason |
|---|---|
| DDD Evans full text `archive/docs/ddd/book_full_text.md` (if referenced by ARCH) | Not under `knowledge/` scope listed; `knowledge/books/Domain-Driven-Design.pdf` is Khononov — treated separately. |
| Books unrelated to portfolio/positions/transactions/valuation/performance/risk/microstructure in practical PFL scope | Kept in inventory as low relevance (`UNVERIFIED relevance`) rather than silently omitted. |

## Gaps (Phase A)
- **GAP-SRC-01 (HIGH):** No line-level extraction from PDFs for PFL formulas (cost basis, realized/unrealized P&L, allocation weight, NAV with cash, corporate actions, FX, fees/taxes timing) in this pass. **UNVERIFIED**.
- **GAP-SRC-02 (MEDIUM):** Bodie VN PDF not text-extracted/re-read — **UNVERIFIED**.
- **GAP-SRC-03 (MEDIUM):** Legal references present but no PFL legal traceability (securities/tax/accounting rules affecting positions/transactions) — **UNKNOWN/UNVERIFIED**.
- **GAP-SRC-04 (LOW):** 6 books added 2026-11-04 not BR-01 inventoried per KNOWLEDGE_INDEX — **DOMAIN_GAP in KB process**, not fabricated.
