# UK Viewport Review — fn-cfo-001 (Dupont / ROIC)

> **Status:** READY  
> **FN path:** `view/cfo/001/a/`  
> **UK twin:** Không có màn ROE — map **archetype E-MAIN** (`16` §6): switch Tổng quan‖Bảng như desk UK  
> **Archetype:** E-MAIN · **GOLD MAIN** · Priority P0  
> **Skill:** `Skill(uk-viewport-upgrade)`

## 0. Twin mapping

| | UK desk grammar | FN cfo/001 |
|--|-----------------|------------|
| Storytelling | 1 viewport; mode switch thay vùng | `nts-switch-button` overview\|table + tabs Dupont/ROIC |
| KPI | Meta compact / không 6 card Stripe | `.app-fin-meta-row` |
| Chart | 1 chart trong overview | `nts-chart` |
| Table | tGrid full work panel | `nts-t-grid` dupont/roic |
| Explain | Dialog SoT | `app-shell-dialog` |

## 1. Anatomy

```
[pg-name]
[#actions: giải thích / deep-link nếu có — trong Area]
[switch: Tổng quan | Bảng]  + optional checkbox mở rộng
[tab: Dupont | ROIC]
  overview → meta-row + 1 chart + hint
  table    → work panel + nts-t-grid fill
```

## 2. Rules

- R-MAIN-01 Cấm metric-card lớn + chart + grid cùng lúc.  
- R-MAIN-02 Switch/tab **thay** nội dung, không trang trí thêm section.  
- R-MAIN-03 Panel phẳng; work head hairline.  
- R-grid fillParent/stretch trên bảng.

## 3. Gap audit

| # | UK grammar | FN | Sev | Fix |
|---|------------|----|-----|-----|
| G1 | Một work surface | Tab+switch OK | P1 | Siết CSS work panel = UK flat |
| G2 | tGrid đầy pane | createTGridOptions | ~~P0~~ VERIFIED 2026-09-03 (T-029) | Root cause thật: `width:'100%'` bị `parseSizePx()` parse literal thành 100px (không phải %), khung grid chỉ ~112px — không phải do `fillParent:false` (prop này không có consumer trong engine, xác nhận qua grep). Sửa: bật `autoFitWindow:true` (thay `effectiveGridWidth`/`effectiveGridHeight` cho width/height tĩnh lỗi), `minRows:10/maxRows:15` hằng số (trước đó bị watcher gán động `maxRows=n` luôn ≤ minRows, vô hiệu hoá floor). Verify qua MCP: outerWidth 112→1001px, header "Nhân tố"/"Chỉ tiêu" không còn cắt chữ, floor-to-10-rows đo chính xác qua DOM (bodyPaneHeight=319px=10×30+19, khớp `calcAutoBodyHeight()`). Xem `docs/research/system_audit/T029_TGRID_FLEET_AUDIT.md`. |
| G3 | Không soft-card | Kiểm tra `.cfo001-a-work` | P1 | Bỏ radius/shadow còn sót |
| G4 | Area actions | Deep-link trong Area? | P1 | Audit orphan buttons |

## 5. Checklist PASS

- [ ] Overview‖Bảng đúng 1 vùng  
- [ ] Meta compact  
- [ ] tGrid fill  
- [ ] Không Kinjiro header  
- [ ] Screenshot

## CHANGELOG

- 2026-08-07 — READY GOLD MAIN.
