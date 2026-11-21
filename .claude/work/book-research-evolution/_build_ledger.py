import json, os
from pathlib import Path

base = Path(r'.claude')
evo = base/'work'/'book-research-evolution'
br = base/'work'/'bookresearch'
evreg = base/'work'/'evidence'/'book-research'

# load chapter_map
cm_path = br/'chapter_map.json'
cm = json.loads(cm_path.read_text(encoding='utf-8', errors='ignore')) if cm_path.exists() else {}

# map mission books to extract keys/files where known
mission = [
 ("Active Portfolio Management.pdf","Active Portfolio Management.txt","APM.txt","Active Portfolio Management"),
 ("MODERN_PORTFOLIO.pdf","MODERN_PORTFOLIO.txt","ELTON9.txt","Modern Portfolio Theory and Investment Analysis"),
 ("portfolio-optimization-book.pdf","portfolio-optimization-book.txt","PALOMAR.txt","Portfolio Optimization (Palomar)"),
 ("Investments-Textbook-12th.pdf",None,None,"Investments 12th (Bodie/Kane/Marcus)"),
 ("Advances in Financial Machine Learning.pdf","Advances in Financial Machine Learning.txt","AFML.txt","Advances in Financial Machine Learning"),
 ("Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf","Algorithmic Trading Winning Strategies and their rationale ernest chan.txt","CHAN.txt","Algorithmic Trading (Chan)"),
 ("analysis-of-financial-time-series-copy-2ffgm3v.pdf","analysis-of-financial-time-series-copy-2ffgm3v.txt","TSAY638.txt","Analysis of Financial Time Series (Tsay copy/638p extract basis)"),
 ("wiley-series-in-probability-and-statistics-ruey-s.-tsay-analysis-of-financial-time-series_-financial-econometrics-wiley-sons-2002.pdf","wiley-series-in-probability-and-statistics-ruey-s.-tsay-analysis-of-financial-time-series_-financial-econometrics-wiley-sons-2002.txt","TSAY2002.txt","Analysis of Financial Time Series (Tsay Wiley 2002)"),
 ("Corporate Finance-13th.pdf",None,"CF_ROSS13.txt","Corporate Finance 13th (Ross et al.)"),
 ("CORPORATE-FINANCE-AND-INVESTMENT.pdf",None,"CFINV.txt","Corporate Finance and Investment"),
 ("Prentice Hall Spreadsheet Modeling in Corporate Finance (1).pdf","Prentice Hall Spreadsheet Modeling in Corporate Finance (1).txt","HOLDEN.txt","Spreadsheet Modeling in Corporate Finance (Holden)"),
 ("Theory_and_Practice_06_01.pdf","Theory_and_Practice_06_01.txt","TP2006.txt","Theory and Practice 06_01"),
 ("Financial-Modeling-Textbook5th-Ed.pdf","Financial-Modeling-Textbook5th-Ed.txt","BENNINGA5.txt","Financial Modeling 5th Ed (Benninga)"),
 ("Financial-Modeling.pdf","Financial-Modeling.txt","BENNINGA.txt","Financial Modeling 4th Ed (Benninga)"),
 ("Excel-eBook.pdf","Excel-eBook.txt","CHENG.txt","Excel eBook (Cheng)"),
 ("Financial Analysis with Microsoft Excel ( PDFDrive ).pdf","Financial Analysis with Microsoft Excel ( PDFDrive ).txt","EXCELANALYSIS.txt","Financial Analysis with Microsoft Excel (Mayes/Shank)"),
 ("Trading-Exchanges-Market-Microstructure-Practitioners Draft Copy.pdf","Trading-Exchanges-Market-Microstructure-Practitioners Draft Copy.txt","HARRIS.txt","Trading and Exchanges / Market Microstructure (Harris draft)"),
 ("Domain-Driven-Design.pdf","Domain-Driven-Design.txt","DDD.txt","Domain-Driven Design (Learning DDD/Khononov - verify title)"),
]

out = []
out.append('# BOOK CHAPTER LEDGER (Living) — Batch 2')
out.append('')
out.append('> Scope: all 17 mission-required books + 1 additional discovered (DDD).')
out.append('> Status codes: RESEARCHED | PARTIAL | INVENTORIED | EXTRACTED_NOT_RESEARCHED | PDF_ONLY_NEEDS_EXTRACTION | NOT_STARTED | NEEDS_VERIFICATION')
out.append('')
out.append('## Summary')
out.append('')
out.append('| # | Book (PDF) | Short title | TXT pair in books/ | Extract in bookresearch/extract | Chapters in chapter_map | Research status (current) | Priority next | Notes |')
out.append('|---:|---|---|---|---|---:|---|---|---|')

for i,(pdf,txt,extract_key,short) in enumerate(mission,1):
    txt_ok = 'Yes' if txt else 'No'
    ex_path = br/'extract'/extract_key if extract_key else None
    ex_ok = 'Yes' if ex_path and ex_path.exists() else ('No' if extract_key else 'No extract key')
    ch_count = 0
    if extract_key and extract_key in cm:
        chs = cm[extract_key].get('chapters') or []
        ch_count = len(chs)
    # rough status heuristic
    status = 'EXTRACTED_NOT_RESEARCHED'
    if not (ex_path and ex_path.exists()) and not txt:
        status = 'PDF_ONLY_NEEDS_EXTRACTION'
    if extract_key in ('CF_ROSS13.txt','CFINV.txt') and ex_path and ex_path.exists():
        status = 'EXTRACTED_NOT_RESEARCHED'
    if pdf.startswith('Investments-Textbook-12th'):
        status = 'PDF_ONLY_NEEDS_EXTRACTION'
    if extract_key in ('BENNINGA.txt','BENNINGA5.txt','CHAN.txt','AFML.txt','APM.txt','ELTON9.txt','PALOMAR.txt','TSAY638.txt','TSAY2002.txt','EXCELANALYSIS.txt','DDD.txt','HARRIS.txt','HOLDEN.txt','TP2006.txt','CHENG.txt'):
        status = 'PARTIAL/EXTRACTED_NOT_RESEARCHED' if ch_count>=0 else status
    note=''
    if 'copy-2ffgm3v' in pdf or 'wiley-series' in pdf:
        note += 'Tsay edition verification required vs pair. '
    if pdf in ('Financial-Modeling.pdf','Financial-Modeling-Textbook5th-Ed.pdf'):
        note += 'Different Benninga editions - keep separate. '
    if pdf=='Domain-Driven-Design.pdf':
        note += 'Verify actual title/author (Khononov vs Evans). '
    if pdf=='Investments-Textbook-12th.pdf':
        note += 'No TXT pair; no dedicated extract found; full extraction+chapter map required. '
    if pdf=='Corporate Finance-13th.pdf':
        note += 'No TXT pair in books/; CF_ROSS13.txt extract exists - needs chapter-level research. '
    if pdf=='CORPORATE-FINANCE-AND-INVESTMENT.pdf':
        note += 'No TXT pair in books/; CFINV.txt extract exists - metadata/content verification needed. '
    out.append(f"| {i} | {pdf} | {short} | {txt_ok} | {ex_ok} ({extract_key or '-'}) | {ch_count} | {status} | {'P0' if i in (4,9,10) else 'P1'} | {note.strip()} |")

out.append('')
out.append('## Per-book chapter details (from chapter_map where available)')
out.append('')
for pdf,txt,extract_key,short in mission:
    out.append(f"### {short} — {pdf}")
    if not extract_key:
        out.append('- Extract key: none. **BLOCKED for chapter ledger until extraction created.**')
        out.append('')
        continue
    ex_path = br/'extract'/extract_key
    out.append(f"- Extract: {extract_key} exists={ex_path.exists()} size={ex_path.stat().st_size if ex_path.exists() else 'n/a'}")
    if extract_key in cm:
        info = cm[extract_key]
        chs = info.get('chapters') or []
        out.append(f"- chapter_map title: {info.get('title','?')}")
        out.append(f"- chapter_map entries: {len(chs)} (heuristic headings; must be validated against PDF TOC)")
        out.append('')
        out.append('| idx | no | title | line | research_status | evidence_ids | disposition | notes |')
        out.append('|---:|---|---|---:|---|---|---|---|')
        for j,c in enumerate(chs[:80],1):
            title=(c.get('title') or '').replace('|','/').strip()
            no=str(c.get('no','')).replace('|','/')
            line=c.get('line','')
            out.append(f"| {j} | {no} | {title[:120]} | {line} | NOT_STARTED | - | - | needs validation |")
        if len(chs)>80:
            out.append(f"| ... | | ({len(chs)-80} more entries omitted in batch ledger) | | | | | |")
    else:
        out.append('- Not present in chapter_map.json. Needs TOC extraction and chapter mapping.')
    out.append('')

out.append('## Known extraction gaps requiring action')
out.append('')
out.append('- Investments-Textbook-12th.pdf: missing TXT in books/ and no dedicated extract in work/bookresearch/extract/ by that name. Requires PDF text extraction/chapter mapping (large file ~75MB).')
out.append('- Corporate Finance-13th.pdf: missing TXT in books/ but extract/CF_ROSS13.txt exists (3.26MB). Requires chapter map validation and full chapter research.')
out.append('- CORPORATE-FINANCE-AND-INVESTMENT.pdf: missing TXT in books/ but extract/CFINV.txt exists (3.90MB). Requires metadata/title/author verification and chapter research.')
out.append('- Many chapter_map entries are heuristic (line-based headings) and may include non-chapter lines; each chapter used for research must be PDF/TOC-validated.')
out.append('')
out.append('## Evidence baseline (existing)')
out.append('')
out.append('- Existing BR evidence registry: .claude/work/evidence/book-research/evidence-registry.md (substantial seeds: Benninga WACC/portfolio/varcov/efficient, Chan backtest/risk, partial Tsay/Excel/Palomar/Elton/valuation traces; many gaps and NO_EVIDENCE items recorded).')
out.append('- These must be converted into knowledge items with dispositions in Batch 3 (no abandonment).')

(evo/'BOOK_CHAPTER_LEDGER.md').write_text('\n'.join(out), encoding='utf-8')
print('wrote ledger', len(out))
