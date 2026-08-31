# FIRDE memo — Financial layout systems → UK library

> Binding: **Decision = chọn layout/archetype màn FN** (không phải page name).  
> Artifact SoT: [`../../vue-ui-components/13-financial-layout-systems-library.md`](../../vue-ui-components/13-financial-layout-systems-library.md) · chrome [`14-chrome-density-budget.md`](../../vue-ui-components/14-chrome-density-budget.md)  
> Date: 2026-08-01 · **Update 2026-08-02**

## Knowledge

Desk (Bloomberg Launchpad, FactSet Workstation, Refinitiv) tối ưu **context linking + density + saved views**.  
SaaS finance (Stripe, Fiori) tối ưu **job nav + metric strip + progressive disclosure + fixed actions** · Fiori Dynamic Page **collapse chrome**.  
OSS: OpenBB widgets/apps · Carbon **layout density cascade** (condensed padding 8 vs 16) · Primer stack/control density · GitLab Pajamas proximity · Spectrum density≠scale · AG Grid finance · APG/React Aria.

## Reasoning

UK đã có shell+content + atom `nts-*` + spacing Carbon-aligned (`11`).  
Thiếu sau seal 13: **chrome budget pixel** + **KPI pack** + **page density cascade** — không thiếu “thêm dashboard library”.

## Decision

1. Seal **13** = archetype R-fin-L-* + IX + P-fin.  
2. Seal **14** = R-chrome-01…08 · AP-chrome · matrix density · `app-page-layout density`.  
3. Conflict: 00/12 shell/IX · 11 spacing/L0 · **14 chrome** · 13 archetype.

## Workflow / Interaction / Visualization

Coder: 13 §2 → **14 density** → 09/10/11/12. Viz giữ [07](../../vue-ui-components/07-financial-dashboard-visual-patterns.md).  
Audit: `npm run audit:chrome-density`.

## Implementation

- Không port runtime ngoài.  
- `density="compact"` trên page + inquiry + strip (DATA/APAR/CF/CFO mains).  
- HOME Pulse = `default`.  
- Saved Launchpad View = ADR P2.

## Stop conditions

- [x] Knowledge synthesized với nguồn  
- [x] Map UK component/layout đủ dùng Coder  
- [x] Gap/ADR liệt kê  
- [x] Chrome budget sealed (14) + cascade runtime  
- [ ] spa.html — N/A (không thuộc prototype spa)
