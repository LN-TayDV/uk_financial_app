// @ts-check
/**
 * Phase timing — UK_BUILD_VERBOSE=1 のときのみ詳細ログ
 */

const { isVerbose, detail } = require('./build-log.cjs');

/**
 * @param {string} prefix e.g. build-common
 */
function createPhaseTimer(prefix) {
    const originMs = Date.now();
    /** @type {{ name: string, elapsedMs: number }[]} */
    const entries = [];

    /**
     * @param {number} ms
     */
    function formatMs(ms) {
        if (ms < 1000) {
            return `${ms}ms`;
        }
        const sec = ms / 1000;
        if (sec < 60) {
            return `${sec.toFixed(1)}s`;
        }
        const min = Math.floor(sec / 60);
        const rem = sec - min * 60;
        return `${min}m ${rem.toFixed(1)}s`;
    }

    function sinceOrigin(now = Date.now()) {
        return formatMs(now - originMs);
    }

    return {
        startTotal() {
            detail(`${prefix} start`);
        },
        /**
         * @param {string} name
         * @param {() => void} fn
         */
        run(name, fn) {
            const startMs = Date.now();
            detail(`${prefix} ${name} (+${sinceOrigin(startMs)})`);
            try {
                fn();
            } finally {
                const endMs = Date.now();
                const elapsed = endMs - startMs;
                entries.push({ name, elapsedMs: elapsed });
                detail(`${prefix} ${name} ${formatMs(elapsed)}`);
            }
        },
        /**
         * @param {string} name
         * @returns {() => void} call to end phase
         */
        begin(name) {
            const startMs = Date.now();
            detail(`${prefix} ${name} (+${sinceOrigin(startMs)})`);
            return () => {
                const endMs = Date.now();
                const elapsed = endMs - startMs;
                entries.push({ name, elapsedMs: elapsed });
                detail(`${prefix} ${name} ${formatMs(elapsed)}`);
            };
        },
        summary() {
            if (!isVerbose()) {
                return;
            }
            const totalMs = Date.now() - originMs;
            detail(`${prefix} total ${formatMs(totalMs)}`);
            for (const entry of entries) {
                detail(`${prefix}   ${entry.name} ${formatMs(entry.elapsedMs)}`);
            }
        },
        formatMs,
    };
}

module.exports = { createPhaseTimer };
