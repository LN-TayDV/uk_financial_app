// @ts-check
/// <reference types="node" />
/** Chỉ Spring :8082 — dùng trước runBe restart. Không đụng gateway/Vite. */
const { killPort, waitPortsReleased } = require('./lib/ports.cjs');
const { killRememberedPids } = require('./lib/kill-dev-stack.cjs');
const { BE_PORT } = require('./lib/dev-run-mode.cjs');

(async () => {
    const pidKilled = killRememberedPids(['spring']);
    const portKilled = killPort(BE_PORT);
    await waitPortsReleased([BE_PORT], 6);
    console.log(
        `[kill-be-ports] done — ${pidKilled} PID tree(s), ${portKilled} listener(s) on :${BE_PORT}`,
    );
})().catch((err) => {
    console.error('[kill-be-ports]', err instanceof Error ? err.message : err);
    process.exit(1);
});
