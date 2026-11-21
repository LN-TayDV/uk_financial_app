# ALGO-003 — getCCC

**Service:** ReceivablesService
**File:** domain/service/ALGO-003_get-ccc.md
**Screen:** APA-001
**Source:** fn-formula.md #99 (BC-4: CCC = DSO + DIO - DPO), BR-HOM-004

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Screen navigation / URL param | required, UUID format |
| periodId | string | Period selector | required |

## Output

```typescript
interface CCCResponse {
    ccc: number | null;            // ngày, null if cannot compute
    dso: number | null;            // ngày (from getDSO)
    dio: number | null;            // ngày (from Inventory domain)
    dpo: number | null;            // ngày (from AP domain)
    components: {
        dsoValue: number | null;
        dsoSource: 'computed' | 'unavailable';
        dioValue: number | null;
        dioSource: 'inventory_domain' | 'unavailable';
        dpoValue: number | null;
        dpoSource: 'ap_domain' | 'unavailable';
    };
    status: CCCSignalType;
}

type CCCSignalType = 'OK' | 'WARN' | 'DANGER' | 'N/A';
```

## Algorithm

```
FUNCTION getCCC(input: CCCRequest): CCCResponse

1. COMPUTE dso via getDSO:
   1a. Call ReceivablesService.getDSO(companyId, periodId)
   1b. dso = result.dso
   1c. IF result.dso is null THEN components.dsoSource = 'unavailable'
       ELSE components.dsoSource = 'computed'
   1d. components.dsoValue = dso

2. FETCH DIO from Inventory domain:
   2a. Call InventoryService.getDIO(companyId, periodId)
   2b. dio = result.dio
   2c. IF result.dio is null THEN components.dioSource = 'unavailable'
       ELSE components.dioSource = 'inventory_domain'
   2d. components.dioValue = dio

3. FETCH DPO from AP domain:
   3a. Call PayablesService.getDPO(companyId, periodId)
   3b. dpo = result.dpo
   3c. IF result.dpo is null THEN components.dpoSource = 'unavailable'
       ELSE components.dpoSource = 'ap_domain'
   3d. components.dpoValue = dpo

4. COMPUTE CCC (BR-009):
   4a. IF dso IS NOT NULL AND dio IS NOT NULL AND dpo IS NOT NULL
         ccc = dso + dio - dpo
       ELSE IF dso IS NOT NULL AND dio IS NOT NULL AND dpo IS NULL
         ccc = dso + dio   (DPO unavailable, cannot subtract)
       ELSE IF dso IS NOT NULL
         ccc = dso         (DIO and DPO unavailable, CCC = DSO only)
       ELSE ccc = null     (DSO is null, cannot compute)

5. DETERMINE status per BR-HOM-004:
   5a. IF ccc IS NULL THEN status = 'N/A'
   5b. ELSE IF ccc <= 45 THEN status = 'OK'
   5c. ELSE IF ccc <= 60 THEN status = 'WARN'
   5d. ELSE status = 'DANGER'

6. RETURN CCCResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Missing DIO (Inventory domain) | ccc = dso (cannot add), components.dioSource = 'unavailable' |
| Missing DPO (AP domain) | ccc = dso + dio (cannot subtract), components.dpoSource = 'unavailable' |
| Missing both DIO and DPO | ccc = dso, components.dioSource = components.dpoSource = 'unavailable' |
| Missing DSO | ccc = null, status = 'N/A' |
| Negative CCC (DPO > DSO+DIO) | ccc displayed as-is (negative is valid — company collects faster than it pays) |
| DSO, DIO, DPO all available | Full CCC = dso + dio - dpo |
| DIO or DPO returns 0 | ccc = dso + dio - 0 (no inventory days or no payable days) |
| DIO or DPO negative | Treat as 0 for CCC computation (flag as anomaly) |

## Invariants

```
INV-001: ccc = dso + dio - dpo  (when all components available)
INV-002: status = 'OK' implies ccc <= 45
INV-003: status = 'WARN' implies 45 < ccc <= 60
INV-004: status = 'DANGER' implies ccc > 60
INV-005: ccc >= -(dpo)  (lower bound when dso=0 and dio=0)
INV-006: If any component is null, ccc is computed from available components
INV-007: components.dsoSource + components.dioSource + components.dpoSource
         determines which components contributed to ccc
```

## Data Lineage

```
Input:  Screen → companyId, periodId
Source: ReceivablesService.getDSO() → dso
        Inventory domain → dio
        AP domain → dpo
Output: CCCResponse → APA-001 CCC KPI card
```
