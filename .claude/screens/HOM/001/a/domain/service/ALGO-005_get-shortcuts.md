# ALGO-005 — getShortcuts

**Service:** HomeDecisionService
**File:** domain/service/ALGO-005_get-shortcuts.md
**Screen:** HOM-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| (none) | — | Static navigation | — |

## Output

```typescript
interface ShortcutsResponse {
    shortcuts: Array<{
        id: string;
        label: string;
        icon: string;
        targetScreen: string;
    }>;
}
```

## Algorithm

```
FUNCTION getShortcuts(): ShortcutsResponse

1. DETERMINE user role from session:
   role = GET User.role FROM current session
   // Default role: CFO

2. LOAD screen registry:
   registry = GET ScreenRegistry.allScreens()

3. FILTER screens eligible for shortcuts:
   eligibleScreens = [s FOR s IN registry WHERE s.showInShortcuts = true]

4. MAP screen IDs to navigation items:
   shortcuts[] = FOR each screen IN eligibleScreens:
       {
         id = screen.id,
         label = screen.shortcutLabel,  // localized
         icon = screen.icon,            // SVG icon name
         targetScreen = screen.id       // navigation target
       }

5. DEFAULT shortcut set (CFO role):
   shortcuts = [
     { id: "CF-001", label: "Dòng tiền", icon: "cash-flow", targetScreen: "CF-001" },
     { id: "CF-002", label: "Dự báo CF", icon: "forecast", targetScreen: "CF-002" },
     { id: "CFO-001", label: "Chỉ số tài chính", icon: "ratio", targetScreen: "CFO-001" },
     { id: "CFO-002", label: "Covenant", icon: "covenant", targetScreen: "CFO-002" },
     { id: "PFL-001", label: "Danh mục đầu tư", icon: "portfolio", targetScreen: "PFL-001" },
     { id: "ANL-001", label: "Phân tích", icon: "analytics", targetScreen: "ANL-001" },
     { id: "ACC-001", label: "TT Tiền", icon: "account", targetScreen: "ACC-001" },
     { id: "APAR-001", label: "PT/PTTN", icon: "receivable", targetScreen: "APAR-001" },
   ]

6. ORDER shortcuts by priority (most used first):
   shortcuts = SortByPriority(shortcuts)

7. RETURN ShortcutsResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No shortcuts for role | Return empty shortcuts[] |
| Screen not found in registry | Skip, do not include in shortcuts |
| User has custom shortcut config | Merge custom shortcuts with default set |
| Role = ADMIN | Include all screens in shortcuts |
| Role = VIEWER | Include read-only screens only |

## Invariants

```
INV-001: shortcuts.length >= 0  (can be empty)
INV-002: Each shortcut.targetScreen exists in screen registry
INV-003: Shortcuts are ordered by priority (deterministic)
INV-004: No duplicate shortcut.id in response
```

## Data Lineage

```
Input:  User session → role
Source: Screen registry (navigation config)
Output: ShortcutsResponse → HOM-001 Shortcuts hub zone
```
