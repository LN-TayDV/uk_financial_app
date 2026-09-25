# MESSAGE / WARNING GRAMMAR

> Authority: `FINAL-UI-CONSTITUTION` · cards `UI-MSG-001` · `UI-MSG-002`  
> Implementation SoT: `NtsNotification.vue` (`.ui-notification.nts-ui-notification`)  
> Master chrome only: `#master-wrapper > #operation-info` via `UiMasterNotification` (`master-chrome`)

---

## Shared Component > Page CSS

**Page must not reshape shared Warning/Alert.**  
If a screen needs different behavior → intentional **variant** in component grammar — never page/global CSS overrides of structure.

Forbidden page overrides on Warning (non-exhaustive):  
`display` · `position` · `margin` · `padding` · `height` · `line-height` · `vertical-align` · `font-size` · `flex*` · `align-items` · `box-sizing` · `overflow` · `width` (except outer placement width of the *host*).

Do **not** paper over breakage with casual `!important`.

---

## Component grammar (default strip)

```text
Warning
┌──────────────────────────────────────────────────────────────┐
│  ⚠   Message…                                          ×    │
│      wraps within message region; layout stays one strip     │
└──────────────────────────────────────────────────────────────┘
```

| Region | Rule |
|--------|------|
| **icon** | Fixed flex slot; does not change message line-height |
| **message** | `flex: 1`; `min-width: 0`; wraps; height from content |
| **close** | Fixed flex slot; same row; never drops to next line from external CSS |
| **padding** | Owned by component |
| **height** | `auto` / content — never hard-coded clip height |

Master chrome (`#operation-info`) uses the **same** flex strip mixin — not the legacy absolute icon/close layout.

---

## Cascade rules (foundation, not screen polish)

1. In-page Warning must **not** use `id="operation-info"` (id reserved for master shell slot). Collision + L0 absolute layout = fleet breakage.  
2. Layout lives in **component scoped CSS** (+ shared mixin for master/demo).  
3. When Warning breaks: find the **overriding selector** first; remove/narrow it; do not fix one CF screen only.  
4. Test contexts (all must PASS): full-width page · table/detail · panel · beside other controls · long multi-line message. One-context-only = **FAIL**.

---

## Placement (with UI-MSG-001)

- Compact; bound to owning region (status / validation owner).  
- Not a hero KPI block; not flat-packed with metrics + export.  
- Reading order: after Function Area / Input when it is status of that work.

---

## Passport (COMPONENT-GRAMMAR)

```text
Warning / ui-notification
Purpose: Compact status / caution for current task region
Priority: STATUS (not PRIMARY RESULT)
Dependency: Owning screen/region message source
Spatial: Full width of owning column/panel; content height
Must NOT: Absolute icon/close from master chrome; page CSS reshape; fixed height clip
Alignment: flex row icon | message | close
Container: Self (nts-ui-notification)
Width: Flexible (host width)
Height: Content
Interaction: Optional dismiss (session key)
```
