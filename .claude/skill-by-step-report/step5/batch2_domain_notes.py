# -*- coding: utf-8 -*-
import os

# ===== SYS-101: Company & BCTC Settings =====
with open('.claude/screens/SYS/101/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.4 Slot Sheet')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Company name | Company.companyName | Legal entity name |
| Ma so thue | Company.taxId | Tax identification number |
| Dia chi | Company.address | Registered address (Street, Ward, District, City) |
| Nganh nghe | Company.industry | Industry classification |
| Loai hinh DN | LoaiHinhDN enum | 8 types: TNHH, CTCPH, Co phieu, Trai phieu, Nha nuoc, FDI, Cong ty, Ca nhan |
| Che do ke toan | CheDoKeToan enum | TT 99/2025 (default), TT 200/2014, TT 133/2016 |
| Migration confirmation modal | BR-SYS101-02 | Shown when CheDoKeToan changes; requires user confirmation |
| DIRTY/SAVED/ERROR states | UI state | DIRTY when form modified, SAVED after save, ERROR on failure |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Company name | companyName | Company.companyName |
| Ma so thue | taxId | Company.taxId |
| Dia chi | address | Company.address |
| Loai hinh DN | loaiHinhDN | LoaiHinhDN enum |
| Che do ke toan | cheDoKeToan | CheDoKeToan enum |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/SYS/101/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("SYS-101 domain notes DONE")

# ===== SYS-102: Tax Model Settings =====
with open('.claude/screens/SYS/102/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.4 Slot Sheet')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Ty le thue TNDN | TaxRateVO.rate | Tax rate 0-50%; downstream: CFN-001 WACC tab (1-T factor) |
| afterTaxFactorHint = (1 - rate/100) | ALGO-SYS102-003 | LIVE computed hint -- not static; shows current after-tax factor |
| Default = 20% if no saved value | TaxRateVO default | If no TaxRate saved, default to 20% |
| VAT method | VatMethodVO | Inclusion / Exclusion |
| VAT reporting period | VatPeriodVO | Monthly / Quarterly |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Ty le thue TNDN | TaxRateVO.rate | TaxRateVO |
| afterTaxFactorHint | (1 - rate/100) | ALGO-SYS102-003 |
| VAT method | VatMethodVO | VatMethodVO |
| VAT reporting period | VatPeriodVO | VatPeriodVO |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/SYS/102/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("SYS-102 domain notes DONE")

# ===== SYS-103: Bank Default Settings =====
with open('.claude/screens/SYS/103/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.4 Slot Sheet')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Bank account dropdown | BankDefaultVO.bankAccountId | Select default from SET-CF-01 bank account list |
| Default badge | defaultMatrix = true | Indicates which bank account is the system default |
| Save/cancel | BankDefaultService | Save or revert changes |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Bank dropdown | bankAccountId | BankDefaultVO.bankAccountId |
| Default badge | defaultMatrix | BankDefaultVO.defaultMatrix |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/SYS/103/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("SYS-103 domain notes DONE")

# ===== SYS-104: Permission Matrix =====
with open('.claude/screens/SYS/104/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.4 Slot Sheet')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Matrix: Role x Screen | PermissionMatrixVO | 4 roles (KTT/CFO/GD/QTV) x 7 screen groups |
| Permission levels | PermissionLevelVO | NONE / VIEW / EDIT per cell |
| QTV always EDIT (locked) | BR-SYS104 invariant | QTV role always has EDIT on all screens; shown with lock icon |
| Restore default button | BR-SYS104 | Resets matrix to system defaults; shows session invalidation warning |
| Session invalidation | BR-SYS104 | Changing own permissions invalidates current session |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Matrix rows | roleId | RoleVO |
| Matrix cols | screenId | ScreenVO |
| Cell value | permissionLevel | PermissionLevelVO (NONE/VIEW/EDIT) |
| Lock icon | QTV invariant | BR-SYS104 |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/SYS/104/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("SYS-104 domain notes DONE")

# ===== SYS-105: Current Period Settings =====
with open('.claude/screens/SYS/105/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.4 Slot Sheet')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Period selector | CurrentPeriodSettingsVO.currentPeriodId | Global period; options from DAT period spine (TSX-102) |
| Data readiness badge | DataReadinessVO.status | READY / INCOMPLETE / STALE per domain §4 |
| Annual deadline | CurrentPeriodSettingsVO.annualDeadline | Optional year-end cutoff date |
| Broadcast indicator | GlobalPeriodChanged event | Change broadcasts to all screens (HOME, CFO-*, FORM, CF, APAR, DATA) |
| Period not on spine error | BR-SYS105 | Error if selected period is not on DAT period spine |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Period selector | currentPeriodId | CurrentPeriodSettingsVO.currentPeriodId |
| Readiness badge | dataReadiness.status | DataReadinessVO.status |
| Annual deadline | annualDeadline | CurrentPeriodSettingsVO.annualDeadline |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/SYS/105/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("SYS-105 domain notes DONE")

# ===== SYS-107: Language & Formatting (MVP) =====
with open('.claude/screens/SYS/107/a/SPEC.md', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.index('### 4.4 Slot Sheet')
notes = """
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Language [vi-VN locked] | LanguageVO | MVP locked to vi-VN; shown with lock icon |
| Date format [dd/MM/yyyy locked] | DateFormatVO | MVP locked; shown with lock icon |
| Currency format [#.### ₫ locked] | CurrencyFormatVO | MVP locked; shown with lock icon |
| defaultCurrency selector | CurrencyVO | VND (default) / USD -- only editable field in MVP |
| Global broadcast | domain §9 | Currency change broadcasts to all screens |
| PDF export impact | domain §9 | Currency format affects PDF export rendering |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Language | languageId | LanguageVO (MVP locked) |
| Date format | dateFormat | DateFormatVO (MVP locked) |
| Currency format | currencyFormat | CurrencyFormatVO (MVP locked) |
| defaultCurrency | defaultCurrency | CurrencyVO (editable) |

"""
content = content[:idx] + notes + content[idx:]
with open('.claude/screens/SYS/107/a/SPEC.md', 'w', encoding='utf-8') as f:
    f.write(content)
print("SYS-107 domain notes DONE")

print("All SYS domain notes DONE")
