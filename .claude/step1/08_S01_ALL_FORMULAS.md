# S01 — ALL FORMULA EXTRACTION

> ⚠️ CORRECTED 2026-10-06 — Previous claim: 11,412 formulas (xlrd cached values ≠ formulas).
> **v2 EXTRACTION (2026-10-06):** Label-Aware semantic resolution. 37 .xlsx files, 223 sheets, 8,235 formulas, 7,185 semantic (87.3%).

> **Methodology:** Label-Aware Extraction — trace each formula cell to its row/column labels, NOT raw cell references.
> Example: `=B37/B38` → B37="Revenues", B38="EBIT" → `=[Revenues]/[EBIT]` → Domain: FCFF margin ratio
>
> Tool: openpyxl (formula mode) + index-scan semantic resolver.
> Output: `.claude/archive/docs/excel/extracted_v2/` (JSON per workbook)
> Catalog: `.claude/step1/semantic_formula_catalog.md`

> Generated: 2026-10-05
> v2 Corrected: 2026-10-06


## FORMULA SUMMARY v2

### LABEL-AWARE EXTRACTION (2026-10-06)

| Domain | Workbooks | Formulas | Semantic | Label Rate |
|---|---|---|---|---|
| D-07 Risk & Return | 2 | 2,346 | — | — |
| D-03 FCFE Valuation | 5 | 1,198 | — | — |
| D-02 EVA Valuation | 2 | 724 | — | — |
| D-02 FCFF Valuation | 6 | 715 | — | — |
| D-04 Real Options (LBO) | 1 | 533 | — | — |
| D-05 Capital Structure | 1 | 518 | — | — |
| D-01 Cost of Capital / WACC | 4 | 323 | — | — |
| D-08 Dividends | 1 | 320 | — | — |
| D-06 Capital Budgeting | 1 | 213 | — | — |
| D-02 DDM Valuation | 3 | 164 | — | — |
| D-11 Synergy Valuation | 1 | 36 | — | — |
| D-04 Real Options (other) | 8 | 33 | — | — |
| D-04 Real Options (FlexVal) | 1 | 27 | — | — |
| D-09 Equity Multiples | 2 | 23 | — | — |
| D-04 Real Options (Merton/NR/Project) | 3 | 12 | — | — |
| **TOTAL** | **37** | **8,235** | **7,185** | **87.3%** |

### PREVIOUS vs CORRECTED

| Metric | Previous Claim | v2 Extraction |
|---|---|---|
| Files | 40 workbooks | 37 .xlsx (converted from .xls) |
| Formula count | 11,412 (xlrd values) | 8,235 (actual formula text) |
| Semantic (label-traced) | 0 | 7,185 (87.3%) |
| xlrd limitation | Not understood | Documented: xlrd reads cached VALUES, not formula text |

| Workbook | Domain | Claimed | Method | Actual |
|---|---|---|---|---|
| abandon | Real Options | 12 | xlrd | 0 (value) |
| capbudg | Capital Budgeting | 214 | xlrd | 0 (value) |
| capstruo | Capital Structure | 533 | xlrd | 0 (value) |
| (35 other .xls) | various | 8,663 | xlrd | 0 (value) |
| **SUBTOTAL .xls** | | **9,287** | xlrd | **0** |
| **TOTAL claimed** | | **11,412** | mixed | **2,125** |

|---|---|---|---|

| abandon | Real Options | 12 | OK |

| capbudg | Capital Budgeting | 214 | OK |

| capstruo | Capital Structure | 533 | OK |

| ddm2st | DDM Valuation | 100 | OK |

| ddm3st | DDM Valuation | 143 | OK |

| ddmst | DDM Valuation | 26 | OK |

| delay | Real Options | 12 | OK |

| dividends | Dividends | 340 | OK |

| eqmult | Equity Multiples | 38 | OK |

| equity | Real Options / Merton | 17 | OK |

| evavaln | EVA Valuation | 383 | OK |

| expand | Real Options | 12 | OK |

| fcfe2st | FCFE Valuation | 106 | OK |

| fcfe3st | FCFE Valuation | 218 | OK |

| fcfeginzu | FCFE Valuation | 600 | OK |

| fcff2st | FCFF Valuation | 107 | OK |

| fcff3st | FCFF Valuation | 240 | OK |

| fcffeva | FCFF Valuation | 383 | OK |

| fcffgen | FCFF Valuation | 344 | OK |

| fcffginzulambda | FCFE Valuation | 511 | OK |

| fcffneg | FCFF Valuation | 444 | OK |

| fcffst | FCFF Valuation | 27 | OK |

| firmmult | Firm Multiples | 35 | OK |

| flexval | Financial Flexibility | 38 | OK |

| implprem | Implied Premium | 27 | OK |

| lboval | LBO Valuation | 535 | OK |

| levbeta | Leveraged Beta | 36 | OK |

| macrodur | Risk Analytics / Duration | 1925 | OK |

| natres | Real Options | 11 | OK |

| optlt | Real Options | 6 | OK |

| optst | Real Options | 16 | OK |

| project | Real Options | 11 | OK |

| ratings | Credit Rating | 33 | OK |

| risk | Risk & Return | 432 | OK |

| synergyvaluation | Synergy Valuation | 36 | OK |

| wacccalc | Cost of Capital | 268 | OK |

| warrant | Real Options / Dilution | 16 | OK |

| capstru | Capital Structure | 1052 | OK |

| fcffginzu | FCFF Valuation | 894 | OK |

| fcffsimpleginzu | FCFF Valuation | 1231 | OK |


**TOTAL: 2,125 formulas with text across 3 .xlsx files (openpyxl)**
*(37 .xls files: xlrd extracts cached VALUES, not formula text)*


## UNIQUE FUNCTIONS


**15 unique functions**: AVERAGE, EXP, HLOOKUP, IF, INT, IRR, LN, MAX, MIN, NORMSDIST, ROUND, SLOPE, STDEV, SUM, VLOOKUP


| Category | Functions |
|---|---|

| Math & Aggregate | AVERAGE, EXP, INT, LN, MAX, MIN, ROUND, SUM |

| Lookup | HLOOKUP, VLOOKUP |

| Logic | IF |

| Financial | IRR |

| Statistical | SLOPE, STDEV |

| Other | NORMSDIST |


---

## FORMULA DETAILS (top 15 per workbook)


### abandon — *Real Options*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| F5 | `=0.09^0.5` |  | - |

| C14 | `=F4` |  | - |

| G14 | `=F11` |  | - |

| C15 | `=F7` |  | - |

| G15 | `=F5^2` |  | - |

| C16 | `=F8` |  | - |

| G16 | `=1/F6` |  | - |

| C19 | `=(LN(C14/C15)+(G14-G16+(G15/2))*C16)/(((G15)^(0.5))*(C16^0.5))` | LN | - |

| C20 | `=NORMSDIST(C19)` | NORMSDIST | - |

| C22 | `=C19-((G15^0.5)*(C16^(0.5)))` |  | - |

| C23 | `=NORMSDIST(C22)` | NORMSDIST | - |

| D25 | `=(EXP((0-G16)*C16))*C14*C20-C15*(EXP((0-G14)*C16))*C23-(EXP((0-G16)*C16))*C14+C1` | EXP | - |

### capbudg — *Capital Budgeting*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| K11 | `=IF(K4=1,K5,(K7+K6*K8)*(1-K9)+K10*(1-G7)*K9)` | IF | Conditional logic |

| D20 | `=D19` |  | - |

| E20 | `=E19` |  | - |

| F20 | `=F19` |  | - |

| G20 | `=G19` |  | - |

| H20 | `=H19` |  | - |

| I20 | `=I19` |  | - |

| J20 | `=J19` |  | - |

| K20 | `=K19` |  | - |

| L20 | `=L19` |  | - |

| B25 | `=C4` |  | - |

| B26 | `=C4*C9` |  | - |

| B27 | `=B25-B26` |  | - |

| B28 | `=C13` |  | - |

| B29 | `=C5` |  | - |


*... and 199 more formulas*

### capstruo — *Capital Structure*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| B4 | `=466+209+(3573/(3573+3190))*1001` |  | - |

| B7 | `=(3573/(3573+3190))*1001` |  | - |

| C2 | `=Inputs!B26` |  | - |

| F3 | `=Inputs!B4-Inputs!B5` |  | - |

| F4 | `=Inputs!B7` |  | - |

| F5 | `=Inputs!B22` |  | - |

| D7 | `=F3/F4` |  | - |

| D8 | `=IF(C2=1,VLOOKUP(D7,A15:D29,3),(IF(C2=2,VLOOKUP(D7,A34:D48,3),VLOOKUP(D7,#REF!,3` | IF, VLOOKUP | Table lookup |

| D9 | `=IF(C2=1,VLOOKUP(D7,A15:D29,4),(IF(C2=2,VLOOKUP(D7,A34:D48,4),VLOOKUP(D7,#REF!,4` | IF, VLOOKUP | Table lookup |

| D10 | `=F5+D9` |  | - |

| A1 | `=Inputs!B2` |  | - |

| C3 | `=Inputs!B12*Inputs!B13` |  | - |

| F3 | `=Inputs!B14` |  | - |

| I3 | `=IF(Inputs!B20="Yes",#REF!+Inputs!B5,Inputs!B4)` | IF | Conditional logic |

| C4 | `=IF(Inputs!B16="Yes",Inputs!B17,IF(Inputs!B18="Yes",Inputs!B7*(1-(1+Inputs!B10)^` | IF | Conditional logic |


*... and 518 more formulas*

### ddm2st — *DDM Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| D22 | `=0.42*5.49` |  | - |

| C45 | `=D41/E42` |  | - |

| C46 | `=1-D22/D21` |  | - |

| C49 | `=C45` |  | - |

| C50 | `=C46` |  | - |

| C53 | `=C49` |  | - |

| E59 | `=1-E57-E58` |  | - |

| E63 | `=1-E61/C53` |  | - |

| B72 | `=IF(D21<0,"You have entered a negative current EPS. This model will not work"," ` | IF | Conditional logic |

| B73 | `=IF(E34<0,"Historical Growth Rate cannot be calculated with negative EPS. Weight` | IF | Conditional logic |

| B74 | `=IF(C49<E61,"The ROC for the high growth period is very low. You will get a very` | IF | Conditional logic |

| B75 | `=IF(C53>E61," ","The ROC for the stable period is less (or =) than the stable gr` | IF | Conditional logic |

| B76 | `=IF(E57+E58+E59=1," ","Your weights on the growth rates do not add up to one")` | IF | Conditional logic |

| B77 | `=IF(E61>10%,"This is a high growth rate for a stable period"," ")` | IF | Conditional logic |

| D80 | `=IF(E26="Yes",E27,D30+D29*D31)` | IF | Conditional logic |


*... and 85 more formulas*

### ddm3st — *DDM Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C47 | `=IF(E44>0,D43/E44,"NA")` | IF | Conditional logic |

| C48 | `=1-D23/D22` |  | - |

| C51 | `=C47` |  | - |

| C52 | `=C48` |  | - |

| E75 | `=1-E73/C55` |  | - |

| D84 | `=IF(E25="Yes",E26,D29+D28*D30)` | IF | Conditional logic |

| D85 | `=D22` |  | - |

| D89 | `=(D22/E36)^(0.2)-1` |  | - |

| E89 | `=E59` |  | - |

| D90 | `=E39` |  | - |

| E90 | `=E60` |  | - |

| D91 | `=IF(G49="No",IF(C47="NA",0,C48*C47),C52*C51)` | IF | Conditional logic |

| E91 | `=E61` |  | - |

| D92 | `=D89*E89+D90*E90+D91*E91` |  | - |

| E94 | `=1-C52` |  | - |


*... and 128 more formulas*

### ddmst — *DDM Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C33 | `=IF(D28>10%,"This is high for a stable growth rate","")` | IF | Conditional logic |

| C34 | `=IF(D24>1.5,"This Beta is high for a stable firm"," ")` | IF | Conditional logic |

| C35 | `=IF(D19<0.2,"Payout ratio is low for a stable firm"," ")` | IF | Conditional logic |

| D39 | `=D18*D19` |  | - |

| D41 | `=IF(F21="Yes",D22,D25+D24*D26)` | IF | Conditional logic |

| D42 | `=D28` |  | - |

| E42 | `=IF(D42>0.1,"This is high for an infinite growth rate. Check it"," ")` | IF | Conditional logic |

| F44 | `=D39*(1+D42)/(D41-D42)` |  | - |

| B48 | `=D42+2%` |  | - |

| C48 | `=$D$39*(1+B48)/($D$41-B48)` |  | - |

| B49 | `=D42+1%` |  | - |

| C49 | `=$D$39*(1+B49)/($D$41-B49)` |  | - |

| B50 | `=D42` |  | - |

| C50 | `=$D$39*(1+B50)/($D$41-B50)` |  | - |

| B51 | `=D42-1%` |  | - |


*... and 11 more formulas*

### delay — *Real Options*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| F6 | `=0.05^0.5` |  | - |

| C14 | `=F5` |  | - |

| G14 | `=F11` |  | - |

| C15 | `=F7` |  | - |

| G15 | `=F6^2` |  | - |

| C16 | `=F8` |  | - |

| G16 | `=1/F8` |  | - |

| C19 | `=(LN(C14/C15)+(G14-G16+(G15/2))*C16)/(((G15)^(0.5))*(C16^0.5))` | LN | - |

| C20 | `=NORMSDIST(C19)` | NORMSDIST | - |

| C22 | `=C19-((G15^0.5)*(C16^(0.5)))` |  | - |

| C23 | `=NORMSDIST(C22)` | NORMSDIST | - |

| D25 | `=(EXP((0-G16)*C16))*C14*C20-C15*(EXP((0-G14)*C16))*C23` | EXP | - |

### dividends — *Dividends*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| A9 | `=IF($E$2<1,0,1)` | IF | Conditional logic |

| F9 | `=3931-2050` |  | - |

| A10 | `=IF($E$2<2,0,2)` | IF | Conditional logic |

| F10 | `=3779+467` |  | - |

| A11 | `=IF($E$2<3,0,3)` | IF | Conditional logic |

| F11 | `=2350+393` |  | - |

| A12 | `=IF($E$2<4,0,4)` | IF | Conditional logic |

| A13 | `=IF($E$2<5,0,5)` | IF | Conditional logic |

| F13 | `=1750-1985` |  | - |

| A14 | `=IF($E$2<6,0,6)` | IF | Conditional logic |

| F14 | `=1706-701` |  | - |

| A15 | `=IF($E$2<7,0,7)` | IF | Conditional logic |

| F15 | `=3143+1847` |  | - |

| A16 | `=IF($E$2<8,0,8)` | IF | Conditional logic |

| F16 | `=2806+85` |  | - |


*... and 325 more formulas*

### eqmult — *Equity Multiples*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| D8 | `=C8` |  | - |

| C13 | `=1` |  | - |

| C14 | `=C13/G19` |  | - |

| C15 | `=C13/C10` |  | - |

| D18 | `=C4` |  | - |

| D19 | `=C5` |  | - |

| G19 | `=D19/(1-D20)` |  | - |

| D20 | `=C6` |  | - |

| G20 | `=G19/C10` |  | - |

| D21 | `=C7+C9*C8` |  | - |

| D23 | `=D5` |  | - |

| D24 | `=D6` |  | - |

| G24 | `=D23/(1-D24)` |  | - |

| D25 | `=D7+D9*D8` |  | - |

| G25 | `=G24/D10` |  | - |


*... and 23 more formulas*

### equity — *Real Options / Merton*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| E25 | `=(((1-F24)^2)*(F21^2)+F24^2*F22^2+2*F24*(1-F24)*F21*F22*F23)^(0.5)` |  | - |

| F28 | `=VLOOKUP(F27,'Industry average standard dev'!A2:D95,4)` | VLOOKUP | Table lookup |

| E33 | `=F32/F15` |  | - |

| C45 | `=F15` |  | - |

| G45 | `=F42` |  | - |

| C46 | `=E38` |  | - |

| G46 | `=IF(F18="Industry",F28^2,IF(F18="Firm inputs",E25^2,F30^2))` | IF | Conditional logic |

| C47 | `=E39` |  | - |

| G47 | `=IF(F34="yes",F35,E33)` | IF | Conditional logic |

| C50 | `=(LN(C45/C46)+(G45-G47+(G46/2))*C47)/(((G46)^(0.5))*(C47^0.5))` | LN | - |

| C51 | `=NORMSDIST(C50)` | NORMSDIST | - |

| C53 | `=C50-((G46^0.5)*(C47^(0.5)))` |  | - |

| C54 | `=NORMSDIST(C53)` | NORMSDIST | - |

| D56 | `=(EXP((0-G47)*C47))*C45*C51-C46*(EXP((0-G45)*C47))*C54` | EXP | - |

| D57 | `=C45-D56` |  | - |


*... and 2 more formulas*

### evavaln — *EVA Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| E15 | `=E12` |  | - |

| F23 | `=IF(E23>7%,"This is high for a long term growth rate."," ")` | IF | Conditional logic |

| C31 | `=E12` |  | - |

| D31 | `=E12` |  | - |

| E31 | `=E12` |  | - |

| F31 | `=E12` |  | - |

| G31 | `=E12` |  | - |

| H31 | `=$E$23+(($E$12-$E$23)/5)*($L$30-H30)` |  | - |

| I31 | `=$E$23+(($E$12-$E$23)/5)*($L$30-I30)` |  | - |

| J31 | `=$E$23+(($E$12-$E$23)/5)*($L$30-J30)` |  | - |

| K31 | `=$E$23+(($E$12-$E$23)/5)*($L$30-K30)` |  | - |

| L31 | `=$E$23+(($E$12-$E$23)/5)*($L$30-L30)` |  | - |

| C32 | `=$E$15` |  | - |

| D32 | `=$E$15` |  | - |

| E32 | `=$E$15` |  | - |


*... and 368 more formulas*

### expand — *Real Options*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| G7 | `=0.1^0.5` |  | - |

| C15 | `=G6` |  | - |

| G15 | `=F12` |  | - |

| C16 | `=G8` |  | - |

| G16 | `=G7^2` |  | - |

| C17 | `=G9` |  | - |

| G17 | `=G10` |  | - |

| C20 | `=(LN(C15/C16)+(G15-G17+(G16/2))*C17)/(((G16)^(0.5))*(C17^0.5))` | LN | - |

| C21 | `=NORMSDIST(C20)` | NORMSDIST | - |

| C23 | `=C20-((G16^0.5)*(C17^(0.5)))` |  | - |

| C24 | `=NORMSDIST(C23)` | NORMSDIST | - |

| D26 | `=(EXP((0-G17)*C17))*C15*C21-C16*(EXP((0-G15)*C17))*C24` | EXP | - |

### fcfe2st — *FCFE Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| D26 | `=0.4*D25` |  | - |

| C53 | `=(D47+D48*(1-D51))/(E49+E50)` |  | - |

| E53 | `=D49/D50` |  | - |

| C54 | `=1-D22/D21` |  | - |

| E54 | `=D48/D49` |  | - |

| C57 | `=C53` |  | - |

| E57 | `=E53` |  | - |

| C58 | `=C54` |  | - |

| E58 | `=E54` |  | - |

| E63 | `=1-E61-E62` |  | - |

| D93 | `=IF(E31="Yes",E32,D35+D34*D36)` | IF | Conditional logic |

| E95 | `=IF(F81="Yes",E57/(1+E57),E83)` | IF | Conditional logic |

| E96 | `=IF(F81="Yes",E57/(1+E57),E84)` | IF | Conditional logic |

| E98 | `=D21` |  | - |

| E99 | `=(D23-D24)*(1-E95)` |  | - |


*... and 91 more formulas*

### fcfe3st — *FCFE Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| D28 | `=5` |  | - |

| C56 | `=(D50+D51*(1-D54))/(E52+E53)` |  | - |

| E56 | `=D52/D53` |  | - |

| C57 | `=1-D24/D23` |  | - |

| E57 | `=IF(D52=0,0,D51/D52)` | IF | Conditional logic |

| E60 | `=E56` |  | - |

| C61 | `=C57` |  | - |

| E61 | `=E57` |  | - |

| E64 | `=E60` |  | - |

| D108 | `=IF(E31="Yes",E32,D35+D34*D36)` | IF | Conditional logic |

| D109 | `=D23` |  | - |

| E111 | `=IF(F95="Yes",E56/(1+E56),E97)` | IF | Conditional logic |

| E112 | `=IF(F95="Yes",E56/(1+E56),E98)` | IF | Conditional logic |

| E114 | `=D23` |  | - |

| E115 | `=(D25-D26)*(1-E111)` |  | - |


*... and 203 more formulas*

### fcfeginzu — *FCFE Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| B7 | `=(429.6+70.6)*0.04` |  | - |

| C10 | `=429.6+70.6` |  | - |

| B14 | `=165.3+90.2` |  | - |

| B15 | `=((2673.6-398.8)-(1787.5-245.5))-((2872.9-70.6-429.6)-(1981.6-235.7))` |  | - |

| B16 | `=(1009.4+245.5)-(984.5+235.7)` |  | - |

| B20 | `=IF('Normalized Earnings'!B2=1,'Normalized Earnings'!G5,'Normalized Earnings'!B8` | IF | Conditional logic |

| B21 | `=IF('Normalized Reinvestment'!B2=0,Inputs!B13-Inputs!B14,IF('Normalized Reinvest` | IF | Conditional logic |

| B22 | `=IF('Normalized Reinvestment'!B12=0,Inputs!B15,IF('Normalized Reinvestment'!B12=` | IF | Conditional logic |

| B23 | `=IF('Normalized Reinvestment'!B22=0,Inputs!B16,IF('Normalized Reinvestment'!B22=` | IF | Conditional logic |

| B28 | `='ERP calculator'!E29` |  | - |

| B36 | `=IF(B17="Yes",IF(B8="Yes",B20+'R&D converter'!D39,Inputs!B20),IF(Inputs!B8="Yes"` | IF | Conditional logic |

| B37 | `=B36/(C9-C10)` |  | - |

| B38 | `=IF(B18="Yes",(B21+B22-B23)/(B6-B7),(Inputs!B13-Inputs!B14+Inputs!B15-B16)/(B36-` | IF | Conditional logic |

| B42 | `=B38` |  | - |

| B52 | `=B50/B45` |  | - |


*... and 585 more formulas*

### fcff2st — *FCFF Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C67 | `=(D20*(1-D24))/(E30+E31)` |  | - |

| C68 | `=(D22-D23+D27)/(D20*(1-D24))` |  | - |

| E77 | `=1-E75-E76` |  | - |

| E93 | `=E79` |  | - |

| D106 | `=IF(E49="Yes",E50,D53+D52*D54)` | IF | Conditional logic |

| D107 | `=IF(F34="Yes",F36*F37/(F38+F36*F37),IF(F40="Yes",D31/(D30+D31),1-F41))` | IF | Conditional logic |

| D108 | `=E56*(1-D24)` |  | - |

| D109 | `=1-D107` |  | - |

| D110 | `=D106*D107+D108*D109` |  | - |

| E113 | `=D20*(1-D24)` |  | - |

| E114 | `=(D22-D23)` |  | - |

| E115 | `=D27` |  | - |

| E116 | `=E113-E114-E115` |  | - |

| D120 | `=(D20/E60)^(0.2)-1` |  | - |

| E120 | `=E75` |  | - |


*... and 92 more formulas*

### fcff3st — *FCFF Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| E15 | `=D4/D3` |  | - |

| E18 | `=E14` |  | - |

| F26 | `=IF(E26>7%,"This is high for a long term growth rate."," ")` | IF | Conditional logic |

| C36 | `=E14` |  | - |

| D36 | `=E14` |  | - |

| E36 | `=E14` |  | - |

| F36 | `=E14` |  | - |

| G36 | `=E14` |  | - |

| H36 | `=$E$26+(($E$14-$E$26)/5)*($L$35-H35)` |  | - |

| I36 | `=$E$26+(($E$14-$E$26)/5)*($L$35-I35)` |  | - |

| J36 | `=$E$26+(($E$14-$E$26)/5)*($L$35-J35)` |  | - |

| K36 | `=$E$26+(($E$14-$E$26)/5)*($L$35-K35)` |  | - |

| L36 | `=$E$26+(($E$14-$E$26)/5)*($L$35-L35)` |  | - |

| C37 | `=$E$18` |  | - |

| D37 | `=$E$18` |  | - |


*... and 225 more formulas*

### fcffeva — *FCFF Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| E15 | `=E12` |  | - |

| F23 | `=IF(E23>7%,"This is high for a long term growth rate."," ")` | IF | Conditional logic |

| C31 | `=E12` |  | - |

| D31 | `=E12` |  | - |

| E31 | `=E12` |  | - |

| F31 | `=E12` |  | - |

| G31 | `=E12` |  | - |

| H31 | `=$E$23+(($E$12-$E$23)/5)*($L$30-H30)` |  | - |

| I31 | `=$E$23+(($E$12-$E$23)/5)*($L$30-I30)` |  | - |

| J31 | `=$E$23+(($E$12-$E$23)/5)*($L$30-J30)` |  | - |

| K31 | `=$E$23+(($E$12-$E$23)/5)*($L$30-K30)` |  | - |

| L31 | `=$E$23+(($E$12-$E$23)/5)*($L$30-L30)` |  | - |

| C32 | `=$E$15` |  | - |

| D32 | `=$E$15` |  | - |

| E32 | `=$E$15` |  | - |


*... and 368 more formulas*

### fcffgen — *FCFF Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| B2 | `='The Valuation of Amazon'!C106` |  | - |

| D2 | `='The Valuation of Amazon'!C107` |  | - |

| B3 | `='The Valuation of Amazon'!D106` |  | - |

| D3 | `='The Valuation of Amazon'!D107` |  | - |

| B4 | `='The Valuation of Amazon'!E106` |  | - |

| D4 | `='The Valuation of Amazon'!E107` |  | - |

| B5 | `='The Valuation of Amazon'!F106` |  | - |

| D5 | `='The Valuation of Amazon'!F107` |  | - |

| B6 | `='The Valuation of Amazon'!G106` |  | - |

| D6 | `='The Valuation of Amazon'!G107` |  | - |

| B7 | `='The Valuation of Amazon'!H106` |  | - |

| D7 | `='The Valuation of Amazon'!H107` |  | - |

| B8 | `='The Valuation of Amazon'!I106` |  | - |

| D8 | `='The Valuation of Amazon'!I107` |  | - |

| B9 | `='The Valuation of Amazon'!J106` |  | - |


*... and 329 more formulas*

### fcffginzulambda — *FCFE Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| B17 | `=(2740+1119+1028-1495-9205)` |  | - |

| B19 | `=187+1` |  | - |

| B22 | `=954+2658` |  | - |

| C22 | `=820+456` |  | - |

| B23 | `='Cross Holdings Valuation'!D11` |  | - |

| I23 | `=10%+0.88*(4%)+0.27*(3.66%)` |  | - |

| I25 | `=14.51%*(0.7884)+11.7%*(1-0.34)*(0.2116)` |  | - |

| B31 | `=B11*(1-(1+B46)^-F27)/B46+B19/(1+B46)^F27` |  | - |

| B62 | `=IF(B27="Yes",IF(B5="Yes",1-(B29*B30+'Valuation Model'!F72)/(B31+B29*B30+'Valuat` | IF | Conditional logic |

| B63 | `=7%` |  | - |

| B65 | `=B17/B16` |  | - |

| B70 | `=IF('Master Inputs Start here'!B4="Yes",('Valuation Model'!D4*(1-'Valuation Mode` | IF | Conditional logic |

| B71 | `=IF('Master Inputs Start here'!B4="Yes",('Valuation Model'!D6-'Valuation Model'!` | IF | Conditional logic |

| B79 | `=B37` |  | - |

| B84 | `=B15` |  | - |


*... and 496 more formulas*

### fcffneg — *FCFF Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| D29 | `=29.5+21-113-48` |  | - |

| F41 | `=D32` |  | - |

| B62 | `=IF($E$46>0,1,0)` | IF | Conditional logic |

| B63 | `=IF($E$46>1,2,0)` | IF | Conditional logic |

| G63 | `=G62` |  | - |

| B64 | `=IF($E$46>2,3,0)` | IF | Conditional logic |

| G64 | `=G63` |  | - |

| B65 | `=IF($E$46>3,4,0)` | IF | Conditional logic |

| G65 | `=G64` |  | - |

| B66 | `=IF($E$46>4,5,0)` | IF | Conditional logic |

| G66 | `=G65` |  | - |

| B67 | `=IF($E$46>5,6,0)` | IF | Conditional logic |

| D67 | `=$D$66-((($D$66-$D$71)/5)*(B67-$B$66))` |  | - |

| G67 | `=G66` |  | - |

| B68 | `=IF($E$46>6,7,0)` | IF | Conditional logic |


*... and 429 more formulas*

### fcffst — *FCFF Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C45 | `=IF(D40>10%,"This is high for a stable growth rate","")` | IF | Conditional logic |

| C46 | `=IF(D34>1.5,"This Beta is high for a stable firm"," ")` | IF | Conditional logic |

| C47 | `=IF(D24>1.5*D25,"Capital Spending seems high relative to depreciation"," ")` | IF | Conditional logic |

| F51 | `=D21*(1-D22)` |  | - |

| F52 | `=IF(F27="Yes",(F28-1)*D25,D24-D25)` | IF | Conditional logic |

| F53 | `=D26` |  | - |

| F54 | `=F51-F52-F53` |  | - |

| D56 | `=IF(F31="Yes",D32,D35+D34*D36)` | IF | Conditional logic |

| D57 | `=D38*(1-D22)` |  | - |

| D58 | `=D56*(1-D29)+D57*D29` |  | - |

| D59 | `=D40` |  | - |

| E59 | `=IF(D59>0.1,"This is high for an infinite growth rate. Check it"," ")` | IF | Conditional logic |

| F61 | `=F54*(1+D59)/(D58-D59)` |  | - |

| B65 | `=D59+2%` |  | - |

| C65 | `=$F$54*(1+B65)/($D$58-B65)` |  | - |


*... and 12 more formulas*

### firmmult — *Firm Multiples*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C12 | `=1` |  | - |

| C13 | `=C12/F19` |  | - |

| C14 | `=C12/C8` |  | - |

| C18 | `=C4` |  | - |

| C19 | `=C5` |  | - |

| F19 | `=C19/C6` |  | - |

| C20 | `=C8` |  | - |

| F20 | `=F19/C20` |  | - |

| C21 | `=C6` |  | - |

| C22 | `=C7` |  | - |

| C24 | `=D5` |  | - |

| C25 | `=D8` |  | - |

| C26 | `=D6` |  | - |

| F26 | `=C24/C26` |  | - |

| C27 | `=D7` |  | - |


*... and 20 more formulas*

### flexval — *Financial Flexibility*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| D2 | `=B2/C2` |  | - |

| E2 | `=IF(B2>0,LN(D2),0)` | IF, LN | Conditional logic |

| D3 | `=B3/C3` |  | - |

| E3 | `=IF(B3>0,LN(D3),0)` | IF, LN | Conditional logic |

| D4 | `=B4/C4` |  | - |

| E4 | `=IF(B4>0,LN(D4),0)` | IF, LN | Conditional logic |

| D5 | `=B5/C5` |  | - |

| E5 | `=IF(B5>0,LN(D5),0)` | IF, LN | Conditional logic |

| D6 | `=B6/C6` |  | - |

| E6 | `=IF(B6>0,LN(D6),0)` | IF, LN | Conditional logic |

| D7 | `=B7/C7` |  | - |

| E7 | `=IF(B7>0,LN(D7),0)` | IF, LN | Conditional logic |

| D8 | `=B8/C8` |  | - |

| E8 | `=IF(B8>0,LN(D8),0)` | IF, LN | Conditional logic |

| D9 | `=B9/C9` |  | - |


*... and 23 more formulas*

### implprem — *Implied Premium*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C3 | `=0.0375*1418.3/C2` |  | - |

| C7 | `=C5` |  | - |

| B11 | `=$C$3*$C$2*(1+$C$4)^B10` |  | - |

| C11 | `=$C$3*$C$2*(1+$C$4)^C10` |  | - |

| D11 | `=$C$3*$C$2*(1+$C$4)^D10` |  | - |

| E11 | `=$C$3*$C$2*(1+$C$4)^E10` |  | - |

| F11 | `=$C$3*$C$2*(1+$C$4)^F10` |  | - |

| F12 | `=F11*(1+C7)/(C5+C6-C7)` |  | - |

| B13 | `=B11/(1+$C$5+$C$6)^B10` |  | - |

| C13 | `=C11/(1+$C$5+$C$6)^C10` |  | - |

| D13 | `=D11/(1+$C$5+$C$6)^D10` |  | - |

| E13 | `=E11/(1+$C$5+$C$6)^E10` |  | - |

| F13 | `=(F11+F12)/(1+$C$5+$C$6)^F10` |  | - |

| B14 | `=SUM(B13:F13)` | SUM | Sum aggregation |

| B19 | `=$C$3*$C$2*(1+$C$4)^B18` |  | - |


*... and 12 more formulas*

### lboval — *LBO Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C5 | `=C3*C4+H3+H4` |  | - |

| C22 | `=C21` |  | - |

| D22 | `=D21` |  | - |

| E22 | `=E21` |  | - |

| F22 | `=F21` |  | - |

| G22 | `=G21` |  | - |

| H22 | `=H21` |  | - |

| I22 | `=I21` |  | - |

| J22 | `=J21` |  | - |

| K22 | `=K21` |  | - |

| L22 | `=L21` |  | - |

| M22 | `=M21` |  | - |

| C23 | `=C21` |  | - |

| D23 | `=D21` |  | - |

| E23 | `=E21` |  | - |


*... and 520 more formulas*

### levbeta — *Leveraged Beta*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| E7 | `=75.38*675.1` |  | - |

| E10 | `=0.071*E8` |  | - |

| E12 | `=E10*(1-(1+E11)^(0-E9))/E11+E8/(1+E11)^E9` |  | - |

| E17 | `=E3/(1+(1-E4)*(E5))` |  | - |

| E18 | `=E17*(1+(1-E4)*((E12+E13)/E7))` |  | - |

| B21 | `=A21/(1-A21)` |  | - |

| C21 | `=$E$17*(1+(1-$E$4)*B21)` |  | - |

| D21 | `=C21-$E$17` |  | - |

| B22 | `=A22/(1-A22)` |  | - |

| C22 | `=$E$17*(1+(1-$E$4)*B22)` |  | - |

| D22 | `=C22-$E$17` |  | - |

| B23 | `=A23/(1-A23)` |  | - |

| C23 | `=$E$17*(1+(1-$E$4)*B23)` |  | - |

| D23 | `=C23-$E$17` |  | - |

| B24 | `=A24/(1-A24)` |  | - |


*... and 21 more formulas*

### macrodur — *Risk Analytics / Duration*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C4 | `=SLOPE(C12:C58,D12:D58)` | SLOPE | Regression slope |

| D4 | `=SLOPE(B12:B58,D12:D58)` | SLOPE | Regression slope |

| C5 | `=IF(SLOPE(C12:C58,D12:D58)>0,0,0-SLOPE(C12:C58,D12:D58))` | IF, SLOPE | Regression slope |

| D5 | `=IF(SLOPE(B12:B58,D12:D58)>0,0,0-SLOPE(B12:B58,D12:D58))` | IF, SLOPE | Regression slope |

| C6 | `=SLOPE(C12:C58,E12:E58)` | SLOPE | Regression slope |

| D6 | `=SLOPE(B12:B58,E12:E58)` | SLOPE | Regression slope |

| C7 | `=SLOPE(C12:C58,F12:F58)` | SLOPE | Regression slope |

| D7 | `=SLOPE(B12:B58,F12:F58)` | SLOPE | Regression slope |

| C8 | `=SLOPE(C12:C58,G12:G58)` | SLOPE | Regression slope |

| D8 | `=SLOPE(B12:B58,G12:G58)` | SLOPE | Regression slope |

| A12 | `=IF('Inputs for top down'!A6>0,'Inputs for top down'!A6," ")` | IF | Conditional logic |

| B12 | `=IF(A12<'Inputs for top down'!$E$2,('Inputs for top down'!B6-'Inputs for top dow` | IF | Conditional logic |

| C12 | `=IF(A12<'Inputs for top down'!$E$2,('Inputs for top down'!C6+'Inputs for top dow` | IF | Conditional logic |

| D12 | `='Annual Data'!C2` |  | - |

| E12 | `='Annual Data'!E2` |  | - |


*... and 1910 more formulas*

### natres — *Real Options*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C32 | `=F16*(F17-F18)` |  | - |

| G32 | `=F29` |  | - |

| C33 | `=F25` |  | - |

| G33 | `=F20^2` |  | - |

| C34 | `=E27` |  | - |

| G34 | `=F22/(F16*(F17-F18))` |  | - |

| C37 | `=(LN(C32/C33)+(G32-G34+(G33/2))*C34)/(((G33)^(0.5))*(C34^0.5))` | LN | - |

| C38 | `=NORMSDIST(C37)` | NORMSDIST | - |

| C40 | `=C37-((G33^0.5)*(C34^(0.5)))` |  | - |

| C41 | `=NORMSDIST(C40)` | NORMSDIST | - |

| E43 | `=(EXP((0-G34)*C34))*C32*C38-C33*(EXP((0-G32)*C34))*C41` | EXP | - |

### optlt — *Real Options*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C8 | `=(LN(C3/C4)+(G3-G5+(G4/2))*C5)/(((G4)^(0.5))*(C5^0.5))` | LN | - |

| C9 | `=NORMSDIST(C8)` | NORMSDIST | - |

| C11 | `=C8-((G4^0.5)*(C5^(0.5)))` |  | - |

| C12 | `=NORMSDIST(C11)` | NORMSDIST | - |

| C14 | `=(EXP((0-G5)*C5))*C3*C9-C4*(EXP((0-G3)*C5))*C12` | EXP | - |

| G14 | `=C14-C3*EXP((-G5)*C5)+C4*EXP((-G3)*(C5))` | EXP | - |

### optst — *Real Options*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| B29 | `=IF(G24>0,1,0)` | IF | Conditional logic |

| B30 | `=IF(G24>1,1,0)` | IF | Conditional logic |

| B31 | `=IF(G24>2,1,0)` | IF | Conditional logic |

| B32 | `=IF(G24>3,1,0)` | IF | Conditional logic |

| D42 | `=G19` |  | - |

| H42 | `=1-EXP(-G40)` | EXP | - |

| D43 | `=F35` |  | - |

| H43 | `=G21^2` |  | - |

| D44 | `=F37/365` |  | - |

| H44 | `=(C29/((1+G40)^(D29/365)))*B29+(C30/((1+G40)^(D30/365)))*B30+(C31/((1+G40)^(D31/` |  | - |

| C47 | `=(LN((D42-H44)/D43)+(H42+(H43/2))*D44)/(((H43)^(0.5))*(D44^0.5))` | LN | - |

| C48 | `=NORMSDIST(C47)` | NORMSDIST | - |

| C50 | `=C47-((H43^0.5)*(D44^(0.5)))` |  | - |

| C51 | `=NORMSDIST(C50)` | NORMSDIST | - |

| D53 | `=(D42-(H44/(1+H42)^D44))*C48-D43*(EXP((0-H42)*D44))*C51` | EXP | - |


*... and 1 more formulas*

### project — *Real Options*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C36 | `=F19` |  | - |

| G36 | `=F33` |  | - |

| C37 | `=F24` |  | - |

| G37 | `=F21^2` |  | - |

| C38 | `=E26` |  | - |

| G38 | `=IF(F30="No",(1/E26),F31)` | IF | Conditional logic |

| C41 | `=(LN(C36/C37)+(G36-G38+(G37/2))*C38)/(((G37)^(0.5))*(C38^0.5))` | LN | - |

| C42 | `=NORMSDIST(C41)` | NORMSDIST | - |

| C44 | `=C41-((G37^0.5)*(C38^(0.5)))` |  | - |

| C45 | `=NORMSDIST(C44)` | NORMSDIST | - |

| E47 | `=(EXP((0-G38)*C38))*C36*C42-C37*(EXP((0-G36)*C38))*C45` | EXP | - |

### ratings — *Credit Rating*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| D10 | `=IF(F5="Yes",'Operating Leases'!F32/('Start here Ratings sheet'!F7+'Operating Le` | IF | Conditional logic |

| D11 | `=IF(C4=1,VLOOKUP(D10,A19:D33,3),(IF(C4=2,VLOOKUP(D10,A38:D52,3),VLOOKUP(D10,F19:` | IF, VLOOKUP | Table lookup |

| D12 | `=IF(C4=1,VLOOKUP(D10,A19:D33,4),(IF(C4=2,VLOOKUP(D10,A38:D52,4),VLOOKUP(D10,F19:` | IF, VLOOKUP | Table lookup |

| D13 | `=F8+D12` |  | - |

| C12 | `='Start here Ratings sheet'!D13` |  | - |

| D15 | `='Start here Ratings sheet'!F6` |  | - |

| D17 | `='Start here Ratings sheet'!F7` |  | - |

| D19 | `=ROUND(B10/AVERAGE(B5:B9),0)` | ROUND, AVERAGE | Average calculation |

| A23 | `=A5` |  | - |

| B23 | `=B5` |  | - |

| C23 | `=B23/(1+$C$12)^A23` |  | - |

| A24 | `=A6` |  | - |

| B24 | `=B6` |  | - |

| C24 | `=B24/(1+$C$12)^A24` |  | - |

| A25 | `=A7` |  | - |


*... and 18 more formulas*

### risk — *Risk & Return*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| B4 | `=IF(A4>$C2,0,1)` | IF | Conditional logic |

| B5 | `=IF(A5>$C2,0,1)` | IF | Conditional logic |

| G5 | `=((C5*E5-C4+D5*E5)/C4)*B5` |  | - |

| H5 | `=((F5-F4)/F4)*B5` |  | - |

| I5 | `=(G5-AVERAGE(G5:G63))^2*B5` | AVERAGE | Average calculation |

| J5 | `=(H5-AVERAGE(H5:H63))^2*B5` | AVERAGE | Average calculation |

| K5 | `=(G5-AVERAGE(G5:G63))*(H5-AVERAGE(H5:H63))*B5` | AVERAGE | Average calculation |

| A6 | `=A5+1` |  | - |

| B6 | `=IF(A6>$C2,0,1)` | IF | Conditional logic |

| G6 | `=((C6*E6-C5+D6*E6)/C5)*B6` |  | - |

| H6 | `=((F6-F5)/F5)*B6` |  | - |

| I6 | `=(G6-AVERAGE(G5:G63))^2*B6` | AVERAGE | Average calculation |

| J6 | `=(H6-AVERAGE(H5:H63))^2*B6` | AVERAGE | Average calculation |

| K6 | `=(G6-AVERAGE(G5:G63))*(H6-AVERAGE(H5:H63))*B6` | AVERAGE | Average calculation |

| A7 | `=A6+1` |  | - |


*... and 417 more formulas*

### synergyvaluation — *Synergy Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| D7 | `=((B7/(1+(1-B9)*(B10/(1-B10))))*(B33/(B33+C33))+(C7/(1+(1-C9)*(C10/(1-C10))))*(C` |  | - |

| E7 | `=((B7/(1+(1-B9)*(B10/(1-B10))))*(B32/(B32+C32))+(C7/(1+(1-C9)*(C10/(1-C10))))*(C` |  | - |

| D12 | `=B12+C12` |  | - |

| B22 | `=B2+B7*B3` |  | - |

| C22 | `=B2+C7*B3` |  | - |

| D22 | `=B2+D7*B3` |  | - |

| E22 | `=B2+E7*B3` |  | - |

| B23 | `=B8*(1-B9)` |  | - |

| C23 | `=C8*(1-C9)` |  | - |

| D23 | `=D8*(1-D9)` |  | - |

| E23 | `=D23` |  | - |

| B24 | `=B22*(1-B10)+B23*B10` |  | - |

| C24 | `=C22*(1-C10)+C23*C10` |  | - |

| D24 | `=D22*(1-D10)+D23*D10` |  | - |

| E24 | `=E22*(1-D10)+E23*D10` |  | - |


*... and 21 more formulas*

### wacccalc — *Cost of Capital*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| J3 | `=IF(I3=0,0,VLOOKUP(H3,'Country risk and taxes'!$A$2:$E$162,3))` | IF, VLOOKUP | Country parameter lookup |

| K3 | `=IF(I3>0,I3/$I$22,0)` | IF | Conditional logic |

| L3 | `=IF(K3=0,0,J3*K3)` | IF | Conditional logic |

| J4 | `=IF(I4=0,0,VLOOKUP(H4,'Country risk and taxes'!$A$2:$E$162,3))` | IF, VLOOKUP | Country parameter lookup |

| K4 | `=IF(I4>0,I4/$I$22,0)` | IF | Conditional logic |

| L4 | `=IF(K4=0,0,J4*K4)` | IF | Conditional logic |

| J5 | `=IF(I5=0,0,VLOOKUP(H5,'Country risk and taxes'!$A$2:$E$162,3))` | IF, VLOOKUP | Country parameter lookup |

| K5 | `=IF(I5>0,I5/$I$22,0)` | IF | Conditional logic |

| L5 | `=IF(K5=0,0,J5*K5)` | IF | Conditional logic |

| J6 | `=IF(I6=0,0,VLOOKUP(H6,'Country risk and taxes'!$A$2:$E$162,3))` | IF, VLOOKUP | Country parameter lookup |

| K6 | `=IF(I6>0,I6/$I$22,0)` | IF | Conditional logic |

| L6 | `=IF(K6=0,0,J6*K6)` | IF | Conditional logic |

| J7 | `=IF(I7=0,0,VLOOKUP(H7,'Country risk and taxes'!$A$2:$E$162,3))` | IF, VLOOKUP | Country parameter lookup |

| K7 | `=IF(I7>0,I7/$I$22,0)` | IF | Conditional logic |

| L7 | `=IF(K7=0,0,J7*K7)` | IF | Conditional logic |


*... and 253 more formulas*

### warrant — *Real Options / Dilution*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| C19 | `=D8` |  | - |

| F19 | `=D14` |  | - |

| C20 | `=D9` |  | - |

| F20 | `=D15` |  | - |

| C21 | `=(C19*F20+C32*F19)/(F20+F19)` |  | - |

| F21 | `=D13` |  | - |

| C22 | `=C20` |  | - |

| F22 | `=D11^2` |  | - |

| C23 | `=D10` |  | - |

| F23 | `=D12` |  | - |

| F24 | `=F21-F23` |  | - |

| B26 | `=(LN(C21/C22)+(F24+(F22/2))*C23)/(((F22)^(0.5))*(C23^0.5))` | LN | - |

| B27 | `=NORMSDIST(B26)` | NORMSDIST | - |

| B29 | `=B26-((F22^0.5)*(C23^(0.5)))` |  | - |

| B30 | `=NORMSDIST(B29)` | NORMSDIST | - |


*... and 1 more formulas*

### capstru — *Capital Structure*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| B11 | `=6567+5200` |  | - |

| G12 | `='Optimal CS Worksheet'!E12` |  | - |

| H12 | `='Optimal CS Worksheet'!F12` |  | - |

| G13 | `=('Optimal CS Worksheet'!C5+'Optimal CS Worksheet'!C7)/'Optimal CS Worksheet'!I4` |  | - |

| H13 | `='Optimal CS Worksheet'!F13/Inputs!B11` |  | - |

| G14 | `=('Optimal CS Worksheet'!I4-'Optimal CS Worksheet'!I5)/'Optimal CS Worksheet'!I8` |  | - |

| H14 | `=HLOOKUP('Optimal CS Worksheet'!F12,'Optimal CS Worksheet'!B62:K63,2,FALSE)` | HLOOKUP | Horizontal lookup |

| B15 | `=VLOOKUP(B8,'Country ERP '!A5:F196,6,FALSE)` | VLOOKUP | ERP lookup |

| G15 | `='Optimal CS Worksheet'!E19` |  | - |

| H15 | `='Optimal CS Worksheet'!F19` |  | - |

| G16 | `='Optimal CS Worksheet'!J14` |  | - |

| H16 | `='Optimal CS Worksheet'!F21` |  | - |

| G17 | `='Optimal CS Worksheet'!E22` |  | - |

| H17 | `='Optimal CS Worksheet'!F22` |  | - |

| B19 | `=183230/B20` |  | - |


*... and 1037 more formulas*

### fcffginzu — *FCFF Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| B12 | `=6555+485` |  | - |

| B16 | `=1314.2/6554.6` |  | - |

| B19 | `=(25727-2819-109)-(27293-6905)` |  | - |

| B20 | `=B19-((18035-2067-145)-(17138-1501))` |  | - |

| B21 | `=18321+6905` |  | - |

| C21 | `=14738+1501` |  | - |

| B24 | `=2819+109` |  | - |

| C24 | `=2067+145` |  | - |

| B33 | `=B21` |  | - |

| B40 | `='Cost of capital worksheet'!B9` |  | - |

| B59 | `='Cost of capital worksheet'!C35` |  | - |

| B61 | `=IF(B29="Yes",IF(B7="Yes",1-(B31*B32+'Valuation Model'!F69)/(B33+B31*B32+'Valuat` | IF | Conditional logic |

| B62 | `=7%` |  | - |

| B64 | `=B19/B18` |  | - |

| B69 | `=IF('Master Inputs Start here'!B6="Yes",('Valuation Model'!D3*(1-'Valuation Mode` | IF | Conditional logic |


*... and 879 more formulas*

### fcffsimpleginzu — *FCFF Valuation*


| Cell | Formula | Functions | Financial Meaning |

|---|---|---|---|

| I25 | `=IF(C11>0,(B11/C11)^(1/D11)-1, "NA")` | IF | Conditional logic |

| J25 | `=VLOOKUP(B8,'Industry Averages(US)'!A2:S95,3)` | VLOOKUP | Table lookup |

| K25 | `=VLOOKUP(B9,'Industry Averages (Global)'!A2:N95,3)` | VLOOKUP | Table lookup |

| L25 | `=VLOOKUP($B$9,'Input Stat Distributioons'!$A$3:$T$96,3,FALSE)` | VLOOKUP | Table lookup |

| M25 | `=VLOOKUP($B$9,'Input Stat Distributioons'!$A$3:$T$96,4,FALSE)` | VLOOKUP | Table lookup |

| N25 | `=VLOOKUP($B$9,'Input Stat Distributioons'!$A$3:$T$96,5,FALSE)` | VLOOKUP | Table lookup |

| I26 | `='Valuation output'!B4` |  | - |

| J26 | `=VLOOKUP(B8,'Industry Averages(US)'!A2:AA95,4)` | VLOOKUP | Table lookup |

| K26 | `=VLOOKUP(B9,'Industry Averages (Global)'!A2:N95,4)` | VLOOKUP | Table lookup |

| L26 | `=VLOOKUP($B$9,'Input Stat Distributioons'!$A$3:$T$96,6,FALSE)` | VLOOKUP | Table lookup |

| M26 | `=VLOOKUP($B$9,'Input Stat Distributioons'!$A$3:$T$96,7,FALSE)` | VLOOKUP | Table lookup |

| N26 | `=VLOOKUP($B$9,'Input Stat Distributioons'!$A$3:$T$96,8,FALSE)` | VLOOKUP | Table lookup |

| B27 | `=I26` |  | - |

| I27 | `=B11/'Valuation output'!B39` |  | - |

| J27 | `=VLOOKUP(B8,'Industry Averages(US)'!A2:S95,14)` | VLOOKUP | Table lookup |


*... and 1216 more formulas*


---

## DOMAIN → FORMULA MATRIX


| Domain | Files | Formulas | Unique Functions | Sheets |

|---|---|---|---|---|

| Capital Budgeting | 1 | 214 | IF, IRR, SUM | 1 |

| Capital Structure | 2 | 1585 | AVERAGE, HLOOKUP, IF, MAX, MIN, ROUND, SUM, VLOOKUP | 9 |

| Cost of Capital | 1 | 268 | AVERAGE, IF, ROUND, SUM, VLOOKUP | 5 |

| Credit Rating | 1 | 33 | AVERAGE, IF, ROUND, SUM, VLOOKUP | 2 |

| DDM Valuation | 3 | 269 | IF, SUM | 3 |

| Dividends | 1 | 340 | AVERAGE, IF, SUM | 3 |

| EVA Valuation | 1 | 383 | IF, SUM | 2 |

| Equity Multiples | 1 | 38 | IF | 3 |

| FCFE Valuation | 4 | 1435 | AVERAGE, EXP, IF, INT, LN, MAX, NORMSDIST, SUM, VLOOKUP | 22 |

| FCFF Valuation | 8 | 3670 | AVERAGE, EXP, IF, LN, MAX, NORMSDIST, ROUND, SUM, VLOOKUP | 31 |

| Financial Flexibility | 1 | 38 | AVERAGE, EXP, IF, LN, NORMSDIST, STDEV | 2 |

| Firm Multiples | 1 | 35 | IF | 2 |

| Implied Premium | 1 | 27 | SUM | 1 |

| LBO Valuation | 1 | 535 | AVERAGE, IF, MAX, MIN, STDEV, SUM | 1 |

| Leveraged Beta | 1 | 36 | - | 1 |

| Real Options | 7 | 80 | EXP, IF, LN, NORMSDIST | 6 |

| Real Options / Dilution | 1 | 16 | EXP, LN, NORMSDIST | 1 |

| Real Options / Merton | 1 | 17 | EXP, IF, LN, NORMSDIST, VLOOKUP | 1 |

| Risk & Return | 1 | 432 | AVERAGE, IF, SUM | 1 |

| Risk Analytics / Duration | 1 | 1925 | IF, SLOPE, SUM, VLOOKUP | 4 |

| Synergy Valuation | 1 | 36 | - | 1 |
