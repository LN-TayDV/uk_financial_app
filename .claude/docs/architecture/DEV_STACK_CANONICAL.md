# DEV_STACK_CANONICAL — Part I Baseline (proven)

> **Gate rule:** Any UI recovery work (shell, layout, screen edits) must **not** break this stack. Verify `healthz`, HOME, and navigation tree after every `vue-ui` / `screen-runtime` change.

## Topology

| Layer | Role | Address |
|-------|------|---------|
| **BE** | `uk.core` Django | `127.0.0.1:8082` |
| **FE gateway** | Vite dev-proxy (single browser port) | `127.0.0.1:8085` |
| **FE modules** | Per-webapp Vite (internal; not browser-facing) | routed via gateway |

Proxy: gateway `:8085` forwards **FN + COM** `webapi/*` → Django `:8082`.

## Run commands

**Terminal A — backend**

```powershell
cd uk.core
.\.venv\Scripts\python manage.py runserver 127.0.0.1:8082
```

**Terminal B — frontend**

```powershell
cd uk.vue\src\main\webapp
npm run uk -- kill-ports
npm run uk -- run --build
```

Alternate (no full screen rebuild on start):

```powershell
npm run uk -- run --no-open
```

> **Do not** use legacy `npm run dev` while BE is running — older scripts could kill `:8082`.

## Verification URLs (use IPv4, not `localhost`)

| Check | URL / call |
|-------|------------|
| BE health | `http://127.0.0.1:8082/healthz` |
| HOME screen | `http://127.0.0.1:8085/nts.uk.fn.web/view/home/001/a/` |
| Nav tree (FN) | `POST http://127.0.0.1:8085/nts.uk.fn.web/webapi/navigation/tree` |
| Nav tree (COM fallback) | `POST http://127.0.0.1:8085/nts.uk.com.web/webapi/navigation/tree` |

Navigation client: `screen-runtime/src/navigation/fetch-navigation-tree.ts` — tries FN first, then COM; empty tree → `HeaderNavigationMenu` hidden (`v-if="tree && tree.masters.length"`).

## Rebuild after `vue-ui` / `screen-runtime` change

```powershell
cd uk.vue\src\main\webapp
npm run vite:common
```

Full force rebuild (all screens — slow):

```powershell
npm run uk -- build --force
```

Bundle-only (layers, no per-screen HTML regen):

```powershell
npm run uk -- build --bundle
```

## Known fix — blank `#app` / `[ntsModal] is a main screen`

**Symptom:** Gateway `:8085` returns 200 HTML but page stays blank; console:
`[ntsModal] "home/001/a" is a main screen (registerOnly: false)`.

**Cause:** `common.bundle` is built with `import.meta.env.DEV=false`. Auto-bootstrap called `loadScreenVm` → **prod** path → rejects main screens. Vite hub (`register-vite-dev-screen-loader.ts` / `__UK_VITE_SCREEN_HUB__`) was never consulted.

**Fix:** `loadScreenVm` + soft-nav use `isViteScreenHub()` → injected SFC loader. Rebuild: `npm run vite:common`, hard-refresh.

## Known fix — `Failed to resolve module specifier "vue"`

**Symptom:** Console `Uncaught TypeError: Failed to resolve module specifier "vue"`.

**Causes (both fixed):**

1. Vite prod overwrote hub `.generated/.../index.html` without importmap → use `.prod-entry/` staging.
2. **`link rel=modulepreload` appeared BEFORE `<script type="importmap">`.** Spec: preload starts the module graph and disables further import maps → bare `"vue"` fails (often attributed to `a/:1`).

**Hardening:**

- Shared `build/cli/lib/screen-importmap.cjs` — importmap is always the first head script after charset.
- Gate checks both presence of `"vue"` **and** importmap-before-modulepreload.
- After build / on `uk run`: restore + assert.

Hard-refresh after pull (`Ctrl+Shift+R`) on `http://127.0.0.1:8085/...`.

## Known fix (Part I root cause)

**Symptom:** `staticUrl(undefined).replace` crash in `ensureEcharts` / `NtsChart`.

**Cause:** `STATIC_REL.ECHARTS_JS` missing from `vue-ui/src/vue/static-path.ts`.

**Fix applied:** Added `ECHARTS_JS: 'generic/echarts/echarts.min.js'`; asset at `vue-ui/public/lib/generic/echarts/echarts.min.js`.

Any chart work must keep this static path registered.

## UI work guardrails

1. Do not change gateway port, proxy targets, or BE port without updating `build/cli/DEV-STACK.md` and re-smoking HOME + nav.
2. After editing `screen-runtime` or `vue-ui`, run `npm run vite:common` before browser test.
3. Screen `.vue` / `.vm.ts` edits require Vite screen rebuild (or `uk -- build --force`) — not covered by `vite:common` alone if HTML entry changed.
4. Prefer `127.0.0.1` over `localhost` on Windows (IPv6 DNS hang).

## Source references

- `uk.vue/src/main/webapp/build/cli/DEV-STACK.md`
- `uk.vue/src/main/webapp/build/cli/start-with-be.cjs`
- `uk.vue/src/main/webapp/screen-runtime/src/navigation/fetch-navigation-tree.ts`
