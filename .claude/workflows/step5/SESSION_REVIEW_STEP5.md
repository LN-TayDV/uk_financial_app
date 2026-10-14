# Session Review: Step-5 Full Redo — HTML Mockups

**Date:** 2026-01-14
**Session Duration:** ~30 minutes
**Scope:** 13 missing HTML stubs + quality audit of 62 existing

---

## §1. What Was Done

### 1.1 Created 13 Missing HTML Stubs

| # | Screen | File | Pattern | Quality |
|---|--------|------|---------|---------|
| 1 | ACC-003 | `acc-003.html` | SDL-G/T6 (Export Modal) | ✅ Tier 1 |
| 2 | ACC-101 | `acc-101.html` | SDL-A/T2 (Settings Form) | ✅ Tier 1 |
| 3 | ACC-102 | `acc-102.html` | SDL-A/T1 (Read-only Detail) | ✅ Tier 1 |
| 4 | APA-102 | `apa-102.html` | SDL-A/T2 (Settings Form) | ✅ Tier 1 |
| 5 | SYS-106 | `sys-106.html` | SDL-G/T3 (Settings) | ✅ Tier 1 |
| 6 | PFL-002b | `pfl-002b.html` | SDL-G (Create/Edit Modal) | ✅ Tier 1 |
| 7 | PFL-002c | `pfl-002c.html` | SDL-A/T1 (Positions Tab) | ✅ Tier 1 |
| 8 | PFL-002d | `pfl-002d.html` | SDL-A/T1 (Transactions Tab) | ✅ Tier 1 |
| 9 | SEC-002b | `sec-002b.html` | SDL-B/T2 (Chart Tab) | ✅ Tier 1 |
| 10 | SEC-003 | `sec-003.html` | SDL-A/T2 (Watchlist) | ✅ Tier 1 |
| 11 | TSX-001b | `tsx-001b.html` | SDL-A/T2 (Multi-Currency) | ✅ Tier 1 |
| 12 | TSX-001c | `tsx-001c.html` | SDL-A/T2 (Export Tab) | ✅ Tier 1 |
| 13 | TSX-002b | `tsx-002b.html` | SDL-A/T2 (Variance Heatmap) | ✅ Tier 1 |

### 1.2 Quality Audit of Existing 62 Files

| Tier | Count | CSS | i18n | State Machine | 5-Layer JS | Domain Trace |
|------|-------|-----|------|---------------|------------|-------------|
| **Tier 1** (canonical) | 4 | `--uk-app-*` | ✅ Full | ✅ | ✅ | ✅ |
| **Tier 2** (good CSS) | 9 | `--uk-app-*` | ❌ | ❌ | ❌ | ❌ |
| **Tier 3** (legacy) | 49 | `--primary`/etc | ❌ | ❌ | ❌ | ❌ |

---

## §2. Quality Standard (Tier 1 — Target)

Every new HTML stub must include:

### CSS Requirements
```css
:root {
    --uk-app-primary:        #2563eb;
    --uk-app-primary-hover:  #1d4ed8;
    --uk-app-success:        #16a34a;
    --uk-app-success-bg:     #dcfce7;
    --uk-app-danger:         #dc2626;
    --uk-app-danger-bg:      #fee2e2;
    --uk-app-warning:        #d97706;
    --uk-app-warning-bg:     #fef3c7;
    --uk-app-info:           #3b82f6;
    --uk-app-info-bg:        #dbeafe;
    --uk-app-canvas:         #f8fafc;
    --uk-app-surface:        #ffffff;
    --uk-app-surface-sunken: #f8fafc;
    --uk-app-border:         #e2e8f0;
    --uk-app-border-hover:   #cbd5e1;
    --uk-app-text:          #1e293b;
    --uk-app-text-muted:    #64748b;
    --uk-app-text-lv3:      #94a3b8;
    --uk-app-radius-lg:      10px;
    --uk-app-radius-sm:      6px;
    --uk-app-shadow-sm:      0 1px 3px rgba(0,0,0,0.1);
    --uk-app-gap-xs:         8px;
    --uk-app-gap-sm:        12px;
    --uk-app-gap:           15px;
    --uk-app-gap-lg:        24px;
    --uk-app-action-height:  36px;
    --uk-app-card-pad:       16px;
}
```

### HTML Requirements
- `data-i18n="SCREEN_N"` on ALL text elements
- `data-i18n-title`, `data-i18n-aria`, `data-i18n-placeholder` where applicable
- `aria-*` attributes on interactive elements
- `role` attributes on semantic sections
- `data-state` attribute on app div
- `<title data-i18n="SCREEN_1">`

### JS Architecture (5 layers)
```
Layer 1: i18nData { vi: {...}, en: {...} } + i18nGetText() + i18nApplyAll()
Layer 2: DomainDataSource (ALGO-aligned mock data)
Layer 3: DialogService (navigateTo, showToast, explain)
Layer 4: MockService (simulated async)
Layer 5: ComponentFactory (DOM building)
→ ScreenController (state machine: INITIAL/LOADING/LOADED/DIRTY/SAVING/SAVED/ERROR)
```

---

## §3. Issues Found in Existing Files

### Tier 2 → Tier 1 Migration Needed (9 files)
- SYS/101–107, SET/001b/c/d
- Fix: Add i18n bundle, state machine, 5-layer JS, domain trace

### Tier 3 → Tier 1 Full Rewrite Needed (49 files)
- ACC/002, ACC/005, APA/002/003/101, ANL/001/002, CAS/*, CFN/*, DAT/*, FRM/*, GOV/001, HOM/001, ORD/*, PFL/001, PFL/002a, SEC/001, SEC/002a, TAX/*, TSX/001a, TSX/002a, TSX/003/101/102, UID/*
- Fix: Complete Tier 1 transformation (CSS + i18n + JS)

---

## §4. i18n Naming Convention (ENFORCED)

All screen-specific i18n keys MUST follow format:
```
{SCREEN_CODE}_{N}
```

Examples:
- ACC-001 → `ACC001_1`, `ACC001_2`, ..., `ACC001_N`
- APA-003 → `APA003_1`, `APA003_2`, ..., `APA003_N`
- TSX-001b → `TSX001B_1`, `TSX001B_2`, ..., `TSX001B_N`

**Rule:** Sequential numeric suffix, NOT dot-namespaced. No exceptions.

---

## §5. HTML Mockup Purpose

> HTML stubs in `.claude/screens/` are **FAKE UI BLUEPRINTS** — not production code.

Purpose:
1. Visual validation of SPEC §4 wireframe
2. i18n key enumeration (all text strings captured)
3. State machine visualization
4. DTO field binding demonstration
5. CSS design token testing

Not for:
- Production frontend code
- API integration
- Database operations
- Authentication

---

## §6. Canonical Reference

**Gold Standard:** `.claude/screens/ACC/001/a/acc-001.html` (1979 lines)
- Full `--uk-app-*` design token system
- Complete i18n bundle (vi/en, 120+ keys)
- 5-layer JS architecture
- ECharts lazy loading
- Pagination
- State machine
- Domain trace header

**Secondary Reference:** `.claude/screens/APA/001/a/apa-001.html` (Tier 1)
- ComponentFactory pattern
- DSO chart with ECharts
- AR aging table

---

## §7. Next Steps

### High Priority
1. **Migrate Tier 2 → Tier 1**: Add i18n + state machine to 9 SYS/SET files
2. **Audit remaining 49 Tier 3 files**: Plan migration strategy

### Medium Priority
3. **Update MATRIX.md**: Add `uk-code` column tracking HTML stub status
4. **Create HTML_MOCKUP_STANDARDS.md**: Document canonical pattern for future screens

### Low Priority
5. **ECharts integration audit**: Verify chart types match SPEC §4
6. **Responsive design audit**: Verify 640px/1024px breakpoints

---

## §8. Files Created This Session

| File | Lines | Purpose |
|------|-------|---------|
| `.claude/screens/HTML_AUDIT_REPORT.md` | 180 | Quality audit findings |
| `.claude/screens/SESSION_REVIEW_STEP5.md` | (this file) | Session summary |

---

## §9. Session Metrics

| Metric | Value |
|--------|-------|
| New HTML stubs created | 13 |
| HTML stubs with Tier 1 quality | 13 |
| Existing stubs audited | 62 |
| Files needing Tier 1 migration | 58 |
| i18n keys standardized | 100% of new stubs |
| 5-layer JS architecture | 100% of new stubs |

---

*End of session review.*
