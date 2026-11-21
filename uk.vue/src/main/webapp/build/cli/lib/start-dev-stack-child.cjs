// @ts-check
/// <reference types="node" />
/**
 * Cầu nối giữa terminal Gradle và stack FE thật (start-with-be).
 * Ý nghĩa: Gradle chỉ "khởi động hộ" rồi thoát; process con tiếp tục phục vụ HMR + gateway.
 */
const fs = require('fs');
const path = require('path');
const { spawnHidden } = require('./spawn-hidden.cjs');
const { COMMON_ROOT, SCRIPTS_DIR, MONOREPO_ROOT } = require('./paths.cjs');
const { stopBackgroundDevStack, stopFeDevStack, rememberStackPids } = require('./kill-dev-stack.cjs');
const { isFeOnlyMode } = require('./dev-run-mode.cjs');

const FE_STACK_LOG = path.join(MONOREPO_ROOT, 'uk.vue/build/logs/fe-dev-stack.log');

/**
 * @param {NodeJS.ProcessEnv} [extraEnv]
 * @param {{ detached?: boolean }} [options]
 * @returns {import('child_process').ChildProcess}
 */
async function startDevStackChild(extraEnv = {}, options = {}) {
    const detached = options.detached === true;
    const skipSpring = isFeOnlyMode()
        || extraEnv.UK_SKIP_SPRING_START === '1'
        || process.env.UK_SKIP_SPRING_START === '1';

    // [1] Dọn stack cũ — runFe không đụng :8082; full stack (npm) dọn cả Spring.
    if (skipSpring) {
        const skipKill = process.env.UK_SKIP_KILL_PORTS === '1'
            || extraEnv.UK_SKIP_KILL_PORTS === '1';
        if (!skipKill) {
            await stopFeDevStack();
        }
    } else {
        await stopBackgroundDevStack();
    }

    /** @type {import('child_process').SpawnOptions} */
    const spawnOptions = {
        cwd: COMMON_ROOT,
        env: {
            ...process.env,
            UK_QUIET_STARTUP: '1',
            ...extraEnv,
        },
    };

    if (detached) {
        // [2] Chế độ Gradle runFe — log orchestrator vào file, không chiếm console IDE.
        fs.mkdirSync(path.dirname(FE_STACK_LOG), { recursive: true });
        const logFd = fs.openSync(FE_STACK_LOG, 'a');
        fs.writeSync(logFd, `\n--- ${new Date().toISOString()} FE dev stack ---\n`);
        Object.assign(spawnOptions, {
            detached: true,
            stdio: ['ignore', logFd, logFd],
            env: {
                ...spawnOptions.env,
                UK_FE_STACK_BACKGROUND: '1',
            },
        });
    } else {
        // [3] Chế độ npm / debug — output trực tiếp terminal để dev đọc lỗi ngay.
        Object.assign(spawnOptions, {
            detached: false,
            stdio: 'inherit',
        });
    }

    const child = spawnHidden(process.execPath, [path.join(SCRIPTS_DIR, 'start-with-be.cjs')], spawnOptions);

    if (detached) {
        // [4] Gỡ liên kết parent — Gradle được phép kết thúc mà stack vẫn chạy.
        if (child.pid) {
            rememberStackPids([child.pid]);
        }
        child.unref();
        console.log('[uk run] ▶ Vite + gateway nền (log: uk.vue/build/logs/fe-dev-stack.log)');
    } else {
        child.on('exit', (code, signal) => {
            if (code !== 0 && code !== null) {
                const sig = signal ? `, signal=${signal}` : '';
                console.error(`[runFe] stack exited (code=${code}${sig})`);
            }
        });
    }
    return child;
}

module.exports = { startDevStackChild, FE_STACK_LOG };
