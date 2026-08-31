// @ts-check
/// <reference types="node" />
/** Giải phóng mọi port dev (gateway / Spring / Vite) — CHỈ full reset thủ công, KHÔNG gọi từ runFe */
const { resolveDevStackModuleRefs } = require('./lib/modules.cjs');
const { buildDevRoutesFromRefs } = require('./lib/dev-routes.cjs');
const { ensurePortsFree } = require('./lib/ports.cjs');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const { stopBackgroundDevStack } = require('./lib/kill-dev-stack.cjs');

(async () => {
    const pidKilled = await stopBackgroundDevStack();
    const moduleRefs = resolveDevStackModuleRefs(COMMON_ROOT, process.argv.slice(2));
    const routes = buildDevRoutesFromRefs(moduleRefs);
    if (routes.length === 0) {
        console.error('[kill-ports] Không có module dev stack');
        process.exit(1);
    }
    const killed = await ensurePortsFree(routes);
    console.log(
        `[kill-ports] done — ${pidKilled} PID tree(s), ${killed} listener(s) freed, ${routes.length} Vite route(s)`,
    );
})().catch((err) => {
    console.error('[kill-ports]', err instanceof Error ? err.message : err);
    process.exit(1);
});
