# CF — layout relationship pass (not UK skin)

## Principle applied

Ask: *UK solves this information relationship with which layout?*  
Not: *which UK widget looks similar?*

## Reading order enforced

```text
Header → Function Area → Control → Warning → Key Info → View Switch → Result → Supporting
```

## Structural changes

| Screen | Change |
|--------|--------|
| cf002 | Full rebuild: no pill/border frames; `dl` keyinfo content-width; explain/compare as supporting links; max-width 1100; table `stretch:content` |
| cf001 | Split Input vs View Switch; same region grammar; MD without outer card; max-width 1100 |
| cf004 | Same order; remove workspace title chrome; keyinfo + content grid |

## Removed (anti-skin)

- Decorative `border-left` control separators  
- Pill badges as competing UI  
- Background “compare panel”  
- Mixing NAV into INPUT row  
- Vanity `max-width: 2400` stretch  

## Acceptance (self-audit)

1. 3s: job clear via title + control + result  
2. No place-by-empty-space  
3. No default card wrappers  
4. MD direct (cf001 accounts)  
5. Actions in `#functions-area` only (page mutations)  
6. Control = one band  
7. `ui-notification` standard component (fleet CSS for close align)  
8. Columns content-sized  
9. Content-width keyinfo / grids  
10. Full-screen restructure, not red-box-only  

Grammar docs: `SEMANTIC-REGION-GRAMMAR.md` + `/fn-ui` skill updated.
