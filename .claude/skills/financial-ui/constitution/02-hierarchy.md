# 02 — Hierarchy

## Decision levels (evidence stack)
```text
L0 Context (period, currency, filter)
L1 Primary decision / status
L2 Primary evidence (1 viz or primary table)
L3 Explanation (drivers, why)
L4 Supporting detail
L5 Raw data
```

## Task simplicity levels (Kinjirou — align visual weight)
```text
T1 Current task
T2 Required information
T3 Primary action
T4 Supporting information
T5 Optional detail
```
T4/T5 must not share visual weight with T1/T2 (same as HIER-002).

## HIER-001 (P0)
Visual weight L1/T1 > L2/T2 > L3/T3 > L4/T4 > L5/T5  

## HIER-002 (P0)
**MUST NOT** give L4/T4 same weight as L1/T1 (equal cards / equal charts)  

## HIER-003 (P1)
Zero-decoration / grayscale / squint tests: if only “card card card” visible → hierarchy failure  

## HIER-004 (P1) — MERGED with SIMP-004
Remove-one-thing / removal pass: if removing a block does not hurt the primary task → demote or delete  

## HIER-005 (P1)
Detail belongs to detail views: Overview = what · Analysis = why · Detail = which records · Action = what to do — split when simultaneous dump fails SIMP tests  

## HIER-006 (P0) — Relational roles
Composite screens classify blocks: PRIMARY · SUPPORTING · CONTEXTUAL · DETAIL · ACTION (`13-relational` REL-003/004).  
**MUST** have one primary visual anchor — equal competition = hierarchy failure.  
