# 10 — Navigation

## NAV-001 (P0)
Nav = user mental model, not DB schema  

## NAV-SCALE-001 (P0)
**MUST NOT** use one tab/chip per entity when N can grow (accounts, products, counterparties)  
**MUST** use searchable list / master-detail / combo (R-comp-03)  

## NAV-002 (P1)
Tabs only if: same conceptual object AND frequent switch AND mutually exclusive views  

## NAV-003 (P0)
8+ tabs → IA review (group, separate screens, workflow, disclosure)  

## NAV-004 (P1)
Settings = set-modal from Main (`SCREEN-ROLE-MAP`) — not menu-first for every SET  
