// @ts-check
/**
 * Build log — mặc định gọn, chuyên nghiệp. Chi tiết: UK_BUILD_VERBOSE=1
 */
const PREFIX = '[uk.build]';

function isVerbose() {
    const v = process.env.UK_BUILD_VERBOSE;
    return v === '1' || v === 'true';
}

function isSubprocess() {
    return process.env.UK_BUILD_SUBPROCESS === '1';
}

/** Machine-readable — build-layers đọc và in summary */
function reportLayer(name, status, ms, meta = {}) {
    if (isSubprocess()) {
        const msPart = ms != null ? ` ${Math.round(ms)}` : '';
        const built = meta.built != null ? ` built=${meta.built}` : '';
        const skip = meta.skip != null ? ` skip=${meta.skip}` : '';
        process.stdout.write(`__UK_LAYER__ ${name} ${status}${msPart}${built}${skip}\n`);
        return;
    }
    if (status === 'skip') {
        detail(`${name} skip`);
        return;
    }
    const metaPart = meta.built != null
        ? ` (${meta.built} built${meta.skip ? `, ${meta.skip} cached` : ''})`
        : '';
    const timePart = ms != null ? ` ${formatSec(ms)}` : '';
    line(`${name}${status === 'ok' ? '' : ` ${status}`}${timePart}${metaPart}`);
}

/** Kết quả / lỗi — luôn hiển thị (trừ subprocess skip) */
function line(msg) {
    if (isSubprocess() && !msg.includes('fail') && !msg.includes('error')) {
        detail(msg);
        return;
    }
    console.log(`${PREFIX} ${msg}`);
}

function detail(msg) {
    if (isVerbose()) {
        console.log(`${PREFIX} ${msg}`);
    }
}

function warn(msg) {
    console.warn(`${PREFIX} ${msg}`);
}

/**
 * @param {string} msg
 * @param {unknown} [err]
 */
function fail(msg, err) {
    if (err !== undefined) {
        console.error(`${PREFIX} ${msg}`, err);
    } else {
        console.error(`${PREFIX} ${msg}`);
    }
}

/**
 * @param {number} ms
 */
function formatSec(ms) {
    return `${(ms / 1000).toFixed(1)}s`;
}

/** Vite CLI --logLevel */
function viteLogLevel() {
    if (isVerbose()) {
        return 'info';
    }
    return 'error';
}

/** @param {string} stdout */
function parseLayerReports(stdout) {
    /** @type {Array<{ name: string, status: string, ms?: number, built?: number, skip?: number }>} */
    const rows = [];
    for (const raw of stdout.split('\n')) {
        const line = raw.trim();
        if (!line.startsWith('__UK_LAYER__')) {
            continue;
        }
        const parts = line.split(/\s+/);
        const name = parts[1];
        const status = parts[2];
        const ms = parts[3] != null && /^\d+$/.test(parts[3]) ? Number(parts[3]) : undefined;
        let built;
        let skip;
        for (const token of parts.slice(3)) {
            if (token.startsWith('built=')) {
                built = Number(token.slice(6));
            }
            if (token.startsWith('skip=')) {
                skip = Number(token.slice(5));
            }
        }
        rows.push({ name, status, ms, built, skip });
    }
    return rows;
}

/**
 * @param {Array<{ name: string, status: string, ms?: number, built?: number, skip?: number }>} layers
 * @param {number} totalMs
 */
function printBuildSummary(layers, totalMs) {
    /** @type {Map<string, { name: string, status: string, ms?: number, built?: number, skip?: number }>} */
    const byName = new Map();
    for (const row of layers) {
        byName.set(row.name, row);
    }
    const unique = [...byName.values()];
    const parts = unique.map((l) => {
        if (l.status === 'skip') {
            return `${l.name} skip`;
        }
        const time = l.ms != null ? formatSec(l.ms) : '—';
        if (l.built != null) {
            const cached = l.skip != null && l.skip > 0 ? `, ${l.skip} cached` : '';
            return `${l.name} ${time} (${l.built} built${cached})`;
        }
        return `${l.name} ${time}`;
    });
    line(`done ${formatSec(totalMs)} — ${parts.join(' · ')}`);
}

module.exports = {
    PREFIX,
    isVerbose,
    isSubprocess,
    reportLayer,
    line,
    detail,
    warn,
    fail,
    formatSec,
    viteLogLevel,
    parseLayerReports,
    printBuildSummary,
};
