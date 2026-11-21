# `references/` — Nguồn tham chiếu (luật + UI cũ)

> Cập nhật: 2026-11-04. READ-ONLY (nguồn tài liệu). Trích dẫn phải có bằng chứng
> (trang/điều khoản), không tự sinh rule tài chính từ đây.

## `legal/` — Pháp luật Việt Nam (thuế, chứng khoán, VAS)

### Văn bản gốc (PDF/HTML)

| Nhóm | File | |
|------|------|---|
| **TNDN (NNT doanh nghiệp)** | `91-nd.signed_01.pdf` (NĐ 91/2014) · `TNDN_ND91_2014.txt` · `2014_935 + 936-91_2014_NĐ-CP.pdf` (NĐ 935,936) | Soát TNDN |
| **TNCN (cá nhân)** | `luat_38_2019_qh14.{pdf,html}` (Luật TNCN 2019) · `TNCN_ChungKhoan_TT111_2013.txt` · `tt-111.pdf` (TT 111/2013 — thuế CK) | Soát TNCN |
| **Thông tư BTC** | `133_2016_tt-btc_1_284997.pdf` + `tt-133_2016_TT-BTC_full.pdf` (TT133/2016) · `149-2001-qd-btc-48964.pdf` · `2014_975 + 976-151_2014_TT-BTC.pdf` (TT151) · `2020_707 + 708_65-2020-TT-BTC.pdf` (TT 707,708/65) · `2025_1563 + 1564_99-2025-TT-BTC.pdf` (TT 1563,1564/99) | |
| **QĐ TTg** | `Quyết-định-22-2018-QĐ-TTg.pdf` (22/2018) · `Quyết-định-75-2009-QĐ-TTg.pdf` (75/2009) · `congbao_2018-07-16_qd27_2018_vsicp2018.pdf` · `2018-07-16-1-.signed.pdf` | |
| **VBHN / khác** | `2015_29 + 30-14_VBHN-VPQH.pdf` · `67signed.pdf` · `qd_75_ocr_input.pdf` | |
| **Portal nguồn** | `chinhphu_197312.html` · `congbao_197312.html` · `gdt_homepage.html` · `mof_homepage.html` · `TT91_thuvienpl.html` · `TT91_vbpl.html` · `vbpl_207000.html` · `vbpl_search.html` · `test_luatvietnam.html` | Lưu trang bắt khi research |

### Text đã parse / OCR (sẵn sàng trích dẫn)

`parsed_tt-133_2016` · `parsed_149_2001` · `parsed_151_2014` · `parsed_2014_935_936` ·
`parsed_67signed_ocr` · `parsed_91_nd_ocr` · `parsed_VBHN_2015` · `parsed_tt-99_2025` ·
`ocr_qd75` · `TNCN_ChungKhoan_TT111_2013` · `TNDN_ND91_2014` · `preview_151_first300` ·
`search_111_rate` · `search_151_ck` · `search_151_tncn` · `docid_analysis` · `hit_cơ_quan_thuế`

> File parse do `extract_cit.py` / `debug_extract.py` tạo (script để lại cùng thư mục);
> `_ocr_log.txt` = log OCR. Đây là **raw extracted text**, chưa phải rule chuẩn — trích
> kèm điều khoản + nguồn VB gốc.

### `legal/extracted/` — TNDN điều khoản (NĐ 91)

`TNDN_Dieu10.txt` (+ `TNDN_Dieu10_CitRate`) · `TNDN_Dieu11.txt` (+ `TNDN_Dieu11_TaxMethod`) ·
`TNDN_Dieu13.txt` (+ `TNDN_Dieu13_Incentives`) · `debug.txt` · `status.txt`

## `ui/old/` — UI design language (BẢN CŨ)

| File | Trạng thái |
|------|-----------|
| `SCREEN_DESIGN_LANGUAGE.md` | Đánh dấu **old** — đã thay bằng bộ catalog s7 (`s7-screen-design/12–16`) |
| `Screen Design Language — Authoritative UI Design Rules.md` | Đánh dấu **old** |

> Khi cần rule UI hiện hành → đọc `governance/LAW.md` + s7 catalog (13–16), **không** đọc
> nhánh `ui/old/` làm SoT.
