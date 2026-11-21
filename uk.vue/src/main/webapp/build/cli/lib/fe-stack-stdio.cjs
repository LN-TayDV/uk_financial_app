// @ts-check
/// <reference types="node" />
/**
 * Quy tắc stdout/stderr cho stack FE chạy nền (Gradle runFe).
 * Ý nghĩa: process detached không được "mượn" console Gradle/IDE — log ghi file để debug sau.
 */
const fs = require('fs');
const path = require('path');
const { MONOREPO_ROOT } = require('./paths.cjs');

const LOG_DIR = path.join(MONOREPO_ROOT, 'uk.vue/build/logs');

/** Cờ do start-dev-stack-child bật — báo cho Vite/proxy biết đang chạy nền. */
function isFeStackBackground() {
    return process.env.UK_FE_STACK_BACKGROUND === '1';
}

/**
 * [1] Foreground (npm debug): log ra terminal dev đang nhìn.
 * [2] Background (runFe): mỗi thành phần một file fe-{vite-fn,proxy,...}.log.
 */
function resolveDevChildStdio(logSuffix) {
    if (!isFeStackBackground()) {
        return 'inherit';
    }
    fs.mkdirSync(LOG_DIR, { recursive: true });
    const safe = logSuffix.replace(/[^a-zA-Z0-9._-]+/g, '-');
    const logPath = path.join(LOG_DIR, `fe-${safe}.log`);
    const fd = fs.openSync(logPath, 'a');
    fs.writeSync(fd, `\n--- ${new Date().toISOString()} ${logSuffix} ---\n`);
    return ['ignore', fd, fd];
}

/** Gói spawn options chuẩn cho Vite và dev-proxy — không shell, tránh cmd.exe trên Win. */
function resolveDevChildSpawnOptions(logSuffix) {
    return {
        stdio: resolveDevChildStdio(logSuffix),
        shell: false,
    };
}

module.exports = {
    isFeStackBackground,
    resolveDevChildSpawnOptions,
};
