// @ts-check
/// <reference types="node" />
/**
 * Gradle `killFePorts` / prep trước runFe.
 * Ý nghĩa: reset chỉ phần FE (gateway + Vite) — BE :8082 từ T1 vẫn giữ nguyên.
 */
const { resolveDevStackModuleRefs } = require('./lib/modules.cjs');
const { buildDevRoutesFromRefs } = require('./lib/dev-routes.cjs');
const { ensureFePortsFree } = require('./lib/ports.cjs');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const { stopFeDevStack } = require('./lib/kill-dev-stack.cjs');

(async () => {
    const pidKilled = await stopFeDevStack();
    const moduleRefs = resolveDevStackModuleRefs(COMMON_ROOT, process.argv.slice(2));
    const routes = buildDevRoutesFromRefs(moduleRefs);
    if (routes.length === 0) {
        console.error('[kill-fe-ports] Không có module dev stack');
        process.exit(1);
    }
    const killed = await ensureFePortsFree(routes);
    console.log(
        `[kill-fe-ports] done — ${pidKilled} PID tree(s), ${killed} listener(s) freed (Spring :8082 giữ nguyên)`,
    );
})().catch((err) => {
    console.error('[kill-fe-ports]', err instanceof Error ? err.message : err);
    process.exit(1);
});
