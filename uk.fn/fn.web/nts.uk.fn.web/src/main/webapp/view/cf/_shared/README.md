# CF group shared assets

## Spatial CSS

**Canonical source:** `cf-group.spatial.css` (this folder).

Vite PostCSS in this monorepo **cannot** resolve `@import "../_shared/..."` or `<style src="../_shared/...">` (wrong
root → ENOENT / 404).

**Usage:** keep this file as SoT for the grammar; screen `*.a.style.css` files **inline** a copy with `.PAGE` →
`.cfXXX-a-page`. **Cấm** bare `.cf-group-*` (leak cross-screen). When changing grammar, update here then re-inline into
`cf/001|002|003|004|101|102|103/*/ *.a.style.css`.

## Money display (`cf-money-display.ts`)

**Canonical source:** this folder. View transform **cannot** import `../_shared/*.ts` from `*.a.vm.ts` / `index.vue` (
HTTP 500 / Vite overlay).

**Preferred usage:** inline the small helpers into `*.a.vm.ts` (and tiny format helpers into `index.vue` if needed) —
zero secondary import, no HMR stale-path risk.

**Alt:** copy into the screen folder (`cf/004/a/cf-money-display.ts`) and import `./cf-money-display` only. Never
`../_shared/...`. Update SoT here then re-copy / re-inline.
