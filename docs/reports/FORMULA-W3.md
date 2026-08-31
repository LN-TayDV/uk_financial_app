# FORMULA W2.5 + W3 — status

Wave: Vue evaluate + insight EVA. **No** kernel / façade / analyticsNpv / #63 redo. No commit unless asked.

Keep BA: WACC 11.15%, ROE 18.5%, CFO-003 NPV/IRR. `#17≠#99` `#19≠#100` Altman `#236≠#256≠#257≠#350`. Z″ UI/insight **not** `#257`.

## Done

| Area | What |
|------|------|
| W2.5 insight | `capitalCharge=#142`, `eva=#141`; `_waccInput()` fixture/`WACC_STUB=0.1115` as **input** (not #88). Z untouched. |
| `cfo/001` | #30 ROE; #88 WACC if ≈11.15 else freeze |
| `cfo/003` | #62 #63 #64 #65 #67 + local fallback; r default 11.1%; payback UI `raw−1` when CF0&lt;0 |
| `cfo/009` | Gordon #53; k=Re 12.825% |
| `cfo/101` | Hamada #89 #90 |
| `cfo/005` | SGR #146 (ROE×b); freeze 12.03 if miss |
| `cfo/008` | Dupont dự phóng #30; fallback PM×AT×EM |
| `cfo/006` | #88 WACC≈BA; synergy NPV **giữ BA** (TODO #238) |
| `cfo/004` | Tab1 #88+#25 current; Tab4 DFL #395 + DCL #93; charts/FCFE local residual |
| `cfo/002` | MertonPD #261; Z″ **BA** (no #256/#257/#260) |
| `cfo/007` | ROE #30; DSO **#17** (not #99); Z″ **BA** |
| `apar/001` | DSO series từng kỳ **#17** |
| `apar/002` | DPO series từng kỳ **#19** |
| `home/001` | ROE #30; API fail → 18.5 |
| `fov/001` `frp/002` | already evaluate — leave |

## Skip-Z-BA

- Z″ KPI / bảng / gauge / insight: **freeze BA** (cfo002 ~2.71 series; cfo007 2.71; coefficients 6.56/3.26). Never evaluate `#257` for screen numbers.
- Merton DD proxy ≠ catalog `#260` — do not force `#260`.

## Residual

| Item | Note |
|------|------|
| `WACC_STUB` | Default **input** khi không có fixture — không inline `nopat−ic×WACC`. Fixture `cfo-wacc-params.derived.waccPct` ưu tiên (W4-D). |
| `cfo/004` FCFE / chart grid | **won't fix (W4-B KEEP-LOCAL)** — `#166` ≠ WC slider; giữ `fallbackSimulateWc` |
| `cfo/004` PV thuế năm | **won't fix (W4-C KEEP-LOCAL)** — `#96` perpetual t·D ≠ shield năm; không evaluate `#96` |
| `cfo/006` synergy NPV | **won't fix (W4-A KEEP-LOCAL)** — `#238` đại số khớp nhưng **không** evaluate `#238`; giữ BA 27,2 tỷ local |
| Z″ / Merton DD | **won't fix** — không `#256/#257/#260` cho số màn |
| numpy/pandas native rewrite | out of wave |
| excel-analysis / CBM / JVM | out of wave |

See also: [`docs/reports/FORMULA-W4-ADR.md`](../../docs/reports/FORMULA-W4-ADR.md) (KEEP-LOCAL hết → no NEW-ID).

## Validate

```powershell
.\.venv\Scripts\python.exe -m pytest (Get-ChildItem uk.core\tests\test_formula_*.py) -q
```

No `npm run dev` / uk.vue rebuild.
