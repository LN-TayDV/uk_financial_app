# Wireframe — D3 Transmission Traverser (Approach B)

- Decision: D3 / DG-C  
- Seed: `d3-seed/seed-bundle.json` (`pe-ct01-nhnn-2025`)  
- UI host later: DATA-01 tab or thin `POL` viewport — **only after RKE PASS**

## Layout (desktop)

```
┌─────────────────────────────────────────────────────────────┐
│ HEADER: PolicyEvent title · tier ChiThi · hard · 2025-01-20 │
│ Sources: [TVPL] [VNBA] · humanConfirmed ✓ · SoI not SoR     │
├──────────────┬──────────────────────────────┬───────────────┤
│ CHANNELS     │ CHAIN (story 6 steps)        │ BECAUSE / XAI │
│ [A redirect] │ 1 PolicyEvent                │ quote + lag   │
│ [B ease]     │ 2 VIA_CHANNEL A,B            │ evidenceIds   │
│              │ 3 AFFECTS C25 / L68          │ certainty     │
│              │ 4 EXPOSES 3 DN               │               │
│ INDUSTRIES   │ 5 PATCHES assumptions        │ ACTIONS       │
│ C25 support  │ 6 Deep-link CF/CFO           │ [Forbid draw] │
│ L68 control  │                              │ [Open CF-02]  │
│              │ ENTERPRISE TABLE             │ [CFO-05]      │
│              │ ABC | XYZ | LandCo           │ [CFO-04]      │
└──────────────┴──────────────────────────────┴───────────────┘
```

## Mobile

1. Event header  
2. One-sentence impact  
3. Enterprise cards (swipe)  
4. Patches + CTA  
5. Because collapsed  

## Interaction rules

| Action | Result |
|--------|--------|
| Click industry | Filter enterprise table + show lag prior |
| Click enterprise | Highlight patches + radar chips |
| Click patch | Deep-link target screen with query `?from=pe-ct01` |
| Unmapped industry | Banner: human classify — no peer invent |

## Cut list

- Free VB full-text dump without map  
- Single policy risk score 0–100  
- Chat panel without evidenceIds  
- Sankey decoration  

## A/B note

- **Chosen:** graph/chain-first (matches Decision Graph).  
- **Alt:** timeline-first inbox — keep as DATA-01 entry only.
