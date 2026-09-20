# 📋 SCREEN REGISTRY — Financial App

## Overview

| Context | Screens | Status |
|---------|---------|--------|
| **HOM** (Home) | HOM-001 | ✅ Complete |
| **PFL** (Portfolio) | PFL-001, PFL-002b | ✅ Complete |
| **SEC** (Securities) | SEC-001 | ✅ Complete |
| **ORD** (Orders) | ORD-001 | ✅ Complete |
| **TAX** (Tax) | TAX-001 | ✅ Complete |
| **ACC** (Accounts) | ACC-001 | ✅ Complete |
| **ANL** (Analytics) | ANL-001 | ✅ Complete |
| **SET** (Settings) | SET-001 | ✅ Complete |

---

## Screen Details

### HOM (Home)
| Screen | Type | Path | Status |
|--------|-------|------|--------|
| HOM-001 | Main | `HOM/001/a/` | ✅ |

### PFL (Portfolio)
| Screen | Type | Path | Status |
|--------|-------|------|--------|
| PFL-001 | Main | `PFL/001/a/` | ✅ |
| PFL-002b | Modal | `PFL/002/b/` | ✅ |

### SEC (Securities)
| Screen | Type | Path | Status |
|--------|-------|------|--------|
| SEC-001 | Main | `SEC/001/a/` | ✅ |

### ORD (Orders)
| Screen | Type | Path | Status |
|--------|-------|------|--------|
| ORD-001 | Main | `ORD/001/a/` | ✅ |

### TAX (Tax)
| Screen | Type | Path | Status |
|--------|-------|------|--------|
| TAX-001 | Main | `TAX/001/a/` | ✅ |

### ACC (Accounts)
| Screen | Type | Path | Status |
|--------|-------|------|--------|
| ACC-001 | Main | `ACC/001/a/` | ✅ |

### ANL (Analytics)
| Screen | Type | Path | Status |
|--------|-------|------|--------|
| ANL-001 | Main | `ANL/001/a/` | ✅ |

### SET (Settings)
| Screen | Type | Path | Status |
|--------|-------|------|--------|
| SET-001 | Main | `SET/001/a/` | ✅ |

---

## Screen Structure Convention

```
.claude/screens/{CONTEXT}/{NUMBER}/{SECTION}/

Example:
.claude/screens/HOM/001/a/
├── SPEC.md
├── hom-001.html
├── domain/
│   └── design.md
├── entity/
│   └── design.md
└── i18n/
    ├── vi.json
    └── en.json
```

## CSS Variables (SSOT)

```css
--primary: #2563eb;
--primary-dark: #1d4ed8;
--success: #16a34a;
--danger: #dc2626;
--warning: #d97706;
--bg: #f8fafc;
--card-bg: #ffffff;
--border: #e2e8f0;
--text: #1e293b;
--text-light: #64748b;
```

---

## Last Updated
2026-09-20
