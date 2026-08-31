// @ts-check
/// <reference types="node" />
/**
 * Giải phóng và chờ cổng dev — nền tảng cho killFePorts / start-with-be.
 * Ý nghĩa: port bị chiếm = Vite/proxy không bind được; mọi kill qua spawnSyncHidden (Win không flash cmd).
 */
const net = require('net');
const http = require('http');
const { spawnSyncHidden } = require('./spawn-hidden.cjs');
const { DEV_PROXY_PORT, SPRING_PORT, IS_WIN, DEV_HOST, loopbackHttpOptions } = require('./paths.cjs');
const { uniqueSpringPorts, activeProfile } = require('../../config/webapp-ports.cjs');

/** Port hệ thống — không kill khi dọn Vite range (5432 = PostgreSQL) */
const RESERVED_LISTEN_PORTS = new Set([5432]);

/** @param {number} ms */
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * @param {number} port
 * @returns {string[]}
 */
function findListeningPids(port) {
    /** @type {string[]} */
    const pids = [];
    if (IS_WIN) {
        const out = spawnSyncHidden('netstat', ['-ano'], { encoding: 'utf8' });
        const portPattern = new RegExp(`:${port}\\s`);
        for (const line of (out.stdout || '').split('\n')) {
            if (!line.includes('LISTENING') || !portPattern.test(line)) {
                continue;
            }
            const pid = line.trim().split(/\s+/).pop();
            if (pid && pid !== '0' && !pids.includes(pid)) {
                pids.push(pid);
            }
        }
        return pids;
    }
    const out = spawnSyncHidden('sh', ['-c', `lsof -ti:${port} 2>/dev/null || true`], { encoding: 'utf8' });
    for (const pid of (out.stdout || '').split('\n')) {
        const trimmed = pid.trim();
        if (trimmed) {
            pids.push(trimmed);
        }
    }
    return pids;
}

/**
 * [Kill] Gỡ process tree — Windows dùng taskkill /T; dùng trước killPort khi có PID file.
 */
function killPid(pid) {
    if (IS_WIN) {
        spawnSyncHidden('taskkill', ['/F', '/T', '/PID', pid], { stdio: 'ignore' });
        return;
    }
    spawnSyncHidden('kill', ['-9', pid], { stdio: 'ignore' });
}

/**
 * @param {number} port
 * @param {{ log?: boolean }} [options]
 * @returns {number} số PID đã kill
 */
function killPort(port, options = {}) {
    const pids = findListeningPids(port);
    for (const pid of pids) {
        killPid(pid);
        if (options.log !== false) {
            console.log(`[ports] freed :${port} (PID ${pid})`);
        }
    }
    return pids.length;
}

/** [Kill] Quét dải Vite 5200–5999 — bắt process sót sau crash hoặc kill không đúng PID. */
function killVitePortRange(minPort = 5200, maxPort = 5999) {
    if (IS_WIN) {
        const out = spawnSyncHidden('netstat', ['-ano'], { encoding: 'utf8' });
        /** @type {Set<string>} */
        const pids = new Set();
        /** @type {number[]} */
        const ports = [];
        for (const line of (out.stdout || '').split('\n')) {
            if (!line.includes('LISTENING')) {
                continue;
            }
            const portMatch = line.match(/:(\d+)\s/);
            if (!portMatch) {
                continue;
            }
            const port = Number(portMatch[1]);
            if (port < minPort || port > maxPort || RESERVED_LISTEN_PORTS.has(port)) {
                continue;
            }
            const pid = line.trim().split(/\s+/).pop();
            if (pid && pid !== '0') {
                pids.add(pid);
                ports.push(port);
            }
        }
        for (const pid of pids) {
            killPid(pid);
        }
        if (pids.size > 0) {
            const uniquePorts = [...new Set(ports)].sort((a, b) => a - b);
            console.log(`[ports] freed vite range ${minPort}-${maxPort} — ${pids.size} PID(s), ports: ${uniquePorts.join(', ')}`);
        }
        return pids.size;
    }
    spawnSyncHidden(
        'sh',
        [
            '-c',
            `for p in $(seq ${minPort} ${maxPort}); do `
            + `[ "$p" = "5432" ] && continue; fuser -k $p/tcp 2>/dev/null; done; true`,
        ],
        { stdio: 'ignore' },
    );
    return 0;
}

/**
 * @param {number} port
 * @param {number} [timeoutMs]
 */
function isPortListening(port, timeoutMs = 500) {
    return new Promise((resolve) => {
        const socket = net.connect({ port, host: DEV_HOST, family: 4 });
        const timer = setTimeout(() => {
            socket.destroy();
            resolve(false);
        }, timeoutMs);
        socket.on('connect', () => {
            clearTimeout(timer);
            socket.end();
            resolve(true);
        });
        socket.on('error', () => {
            clearTimeout(timer);
            resolve(false);
        });
    });
}

/**
 * @param {number[]} ports
 * @param {number} [retries]
 */
async function waitPortsReleased(ports, retries = 8) {
    for (let attempt = 0; attempt < retries; attempt++) {
        const busy = [];
        for (const port of ports) {
            if (await isPortListening(port)) {
                busy.push(port);
            }
        }
        if (busy.length === 0) {
            return;
        }
        if (attempt === 0) {
            console.log(`[ports] waiting for release: ${busy.join(', ')}`);
        }
        for (const port of busy) {
            killPort(port, { log: false });
        }
        await sleep(400);
    }
}

/**
 * @param {{ vitePort: number }[]} routes
 * @param {{ includeViteRange?: boolean, log?: boolean }} [options]
 */
async function ensurePortsFree(routes, options = {}) {
    const includeViteRange = options.includeViteRange !== false;
    /** @type {Set<number>} */
    const portSet = new Set();
    portSet.add(DEV_PROXY_PORT);
    portSet.add(SPRING_PORT);
    for (const entry of uniqueSpringPorts(activeProfile())) {
        portSet.add(entry.springPort);
    }
    for (const route of routes) {
        portSet.add(route.vitePort);
    }

    const portList = [...portSet];
    let killed = 0;
    for (const port of portList) {
        killed += killPort(port, { log: options.log !== false });
    }
    if (includeViteRange) {
        killed += killVitePortRange();
    }
    await waitPortsReleased(portList);
    await sleep(300);
    // [Kill] Pass 2 — process sót sau khi parent đã chết (giải phóng lock node_modules)
    if (includeViteRange) {
        killed += killVitePortRange();
    }
    await waitPortsReleased(portList, 4);
    return killed;
}

/**
 * Chỉ gateway + Vite — runFe / killFePorts.
 * Cam kết: không đụng Spring :8082 (BE terminal T1).
 */
async function ensureFePortsFree(routes, options = {}) {
    const includeViteRange = options.includeViteRange !== false;
    /** @type {Set<number>} */
    const portSet = new Set([DEV_PROXY_PORT]);
    for (const route of routes) {
        portSet.add(route.vitePort);
    }
    const portList = [...portSet];
    let killed = 0;
    for (const port of portList) {
        killed += killPort(port, { log: options.log !== false });
    }
    if (includeViteRange) {
        killed += killVitePortRange();
    }
    await waitPortsReleased(portList);
    await sleep(300);
    if (includeViteRange) {
        killed += killVitePortRange();
    }
    await waitPortsReleased(portList, 4);
    return killed;
}

/**
 * @param {{ vitePort: number }[]} routes
 */
function freeDevPorts(routes) {
    /** @type {number[]} */
    const ports = [];
    killPort(DEV_PROXY_PORT);
    killPort(SPRING_PORT);
    ports.push(DEV_PROXY_PORT, SPRING_PORT);
    for (const entry of uniqueSpringPorts(activeProfile())) {
        killPort(entry.springPort);
        ports.push(entry.springPort);
    }
    for (const route of routes) {
        killPort(route.vitePort);
        ports.push(route.vitePort);
    }
    killVitePortRange();
    spawnSyncHidden(process.execPath, ['-e', `setTimeout(()=>{}, ${400})`], { stdio: 'ignore' });
}

/**
 * @param {number} port
 * @param {number} [timeoutMs]
 */
function waitForPort(port, timeoutMs = 60_000) {
    const deadline = Date.now() + timeoutMs;
    return new Promise((resolve, reject) => {
        const check = () => {
            const req = http.get(loopbackHttpOptions(port, '/', { timeout: 2000 }), (res) => {
                res.resume();
                resolve(true);
            });
            req.on('error', () => {
                if (Date.now() > deadline) {
                    reject(new Error(`Port ${port} not ready`));
                    return;
                }
                setTimeout(check, 500);
            });
            req.on('timeout', () => {
                req.destroy();
                if (Date.now() > deadline) {
                    reject(new Error(`Port ${port} not ready`));
                    return;
                }
                setTimeout(check, 500);
            });
        };
        check();
    });
}

/**
 * @param {number} [timeoutMs]
 */
function waitForSpring(timeoutMs = 120_000) {
    const springs = uniqueSpringPorts(activeProfile());
    return Promise.all(
        springs.map((s) => waitForSpringOnPort(s.springPort, timeoutMs)),
    ).then(() => true);
}

function waitForSpringOnPort(port, timeoutMs = 120_000, options = {}) {
    const externalSpring = options.externalSpring === true;
    const deadline = Date.now() + timeoutMs;
    const healthPath = typeof options.healthPath === 'string' ? options.healthPath : '/healthz';
    const label = typeof options.label === 'string' ? options.label : 'BE';
    const started = Date.now();
    return new Promise((resolve, reject) => {
        const check = () => {
            if (!externalSpring) {
                const { isSpringDevProcessDead } = require('./spring-dev-status.cjs');
                if (isSpringDevProcessDead()) {
                    reject(new Error(
                        `${label} exited before :${port} was ready — xem uk.vue/build/logs/`,
                    ));
                    return;
                }
            }
            const elapsed = Date.now() - started;
            if (elapsed > 0 && elapsed % 10000 < 1200) {
                const hint = externalSpring ? ' (uk.core runserver)' : '';
                console.log(`[uk.dev] … chờ ${label} :${port} (${Math.round(elapsed / 1000)}s)${hint}`);
            }
            const req = http.get(
                loopbackHttpOptions(port, healthPath, { timeout: 3000 }),
                (res) => {
                    res.resume();
                    if (res.statusCode && res.statusCode < 500) {
                        resolve(true);
                        return;
                    }
                    retry();
                },
            );
            req.on('error', retry);
            req.on('timeout', () => {
                req.destroy();
                retry();
            });

            function retry() {
                if (Date.now() > deadline) {
                    const msg = externalSpring
                        ? `${label} :${port} chưa chạy — terminal khác: uk.core python manage.py runserver`
                        : `${label} not ready on :${port} (${Math.round(timeoutMs / 1000)}s)`;
                    reject(new Error(msg));
                    return;
                }
                setTimeout(check, 800);
            }
        };
        check();
    });
}

module.exports = {
    sleep,
    killPid,
    killProcessTree: killPid,
    killPort,
    killVitePortRange,
    ensurePortsFree,
    ensureFePortsFree,
    freeDevPorts,
    waitForPort,
    waitForSpring,
    waitForSpringOnPort,
    isPortListening,
    waitPortsReleased,
    RESERVED_LISTEN_PORTS,
};
