// @ts-check
/// <reference types="node" />
/**
 * Gateway :8085 → Vite (FE) + Django BE (uk.core :8082) — đa webapp fn / com / at
 * /webapi/** → Python only (no JVM/Gradle).
 */
const http = require('http');
const httpProxy = require('http-proxy');
const {
    DEV_PROXY_PORT: DEFAULT_PROXY_PORT,
    SPRING_PORT: DEFAULT_SPRING_PORT,
    DEV_HOST,
} = require('./lib/paths.cjs');
const { springPortForPath, gatewayPort, activeProfile } = require('../config/webapp-ports.cjs');
const { WEB_APP_NAME } = require('../paths/app-config.cjs');
const {
    findRouteForPath,
    resolveVitePortForModulePath,
} = require('../routing/module-view-routing.cjs');
const { isBackendSpringApiPath } = require('./lib/dev-proxy-routing.cjs');

const PROXY_PORT = Number(process.env.DEV_PROXY_PORT ?? DEFAULT_PROXY_PORT);
const PROFILE = /** @type {'local'|'dev'|'prod'} */ (process.env.UK_PROFILE || 'dev');
const DEFAULT_SPRING = Number(process.env.SPRING_DEV_PORT ?? DEFAULT_SPRING_PORT);
const WAR_STACK = process.env.UK_WAR_STACK === '1';

/** @type {{ modulePath: string, webAppId?: string, vitePort: number, viewBase: string }[]} */
const routes = JSON.parse(process.env.SCREEN_DEV_ROUTES ?? '[]');

if (routes.length === 0 && !WAR_STACK) {
    console.error('[dev-proxy] SCREEN_DEV_ROUTES is empty');
    process.exit(1);
}

const sortedRoutes = [...routes].sort((a, b) => b.viewBase.length - a.viewBase.length);
const DEFAULT_VITE_PORT = sortedRoutes[0]?.vitePort ?? 3000;

const VITE_PORT_COOKIE = 'uk_vite_port';

/** @type {Map<string, number>} */
const recentViteByClient = new Map();

/** @param {import('http').IncomingMessage} req */
function clientAddress(req) {
    return req.socket?.remoteAddress ?? '';
}

/** @param {import('http').IncomingMessage} req @param {number} vitePort */
function rememberViteClient(req, vitePort) {
    const addr = clientAddress(req);
    if (addr && vitePort) {
        recentViteByClient.set(addr, vitePort);
    }
}

/** @param {import('http').IncomingMessage} req */
function vitePortFromCookie(req) {
    const cookie = req.headers.cookie ?? '';
    if (typeof cookie !== 'string') {
        return null;
    }
    const match = cookie.match(new RegExp(`(?:^|;\\s*)${VITE_PORT_COOKIE}=(\\d+)`));
    return match ? Number(match[1]) : null;
}

/** @param {import('http').IncomingMessage} req @param {number} vitePort */
function vitePortCookieHeader(vitePort) {
    return `${VITE_PORT_COOKIE}=${vitePort}; Path=/; Max-Age=86400; SameSite=Lax`;
}

/** @param {import('http').IncomingMessage} req */
function isVitePing(req) {
    const accept = req.headers['accept'];
    return typeof accept === 'string' && accept.includes('text/x-vite-ping');
}

/** @param {import('http').IncomingMessage} req */
function resolveVitePortFromReferer(req) {
    const referer = req.headers['referer'] ?? req.headers['referrer'] ?? '';
    if (typeof referer !== 'string') {
        return null;
    }
    try {
        const pathOnly = new URL(referer).pathname;
        return resolveVitePortForModulePath(pathOnly, sortedRoutes)
            ?? resolveVitePortFromRefererPath(pathOnly);
    } catch {
        return null;
    }
}

/** @param {string} pathOnly */
function resolveVitePortFromRefererPath(pathOnly) {
    for (const route of sortedRoutes) {
        if (pathOnly.includes(route.viewBase)) {
            return route.vitePort;
        }
    }
    return null;
}

/** @param {import('http').IncomingMessage} req */
function resolveVitePortForAsset(pathOnly, req) {
    return resolveVitePortForModulePath(pathOnly, sortedRoutes)
        ?? (req ? resolveVitePortFromReferer(req) : null)
        ?? (req ? vitePortFromCookie(req) : null)
        ?? (req ? recentViteByClient.get(clientAddress(req)) : null)
        ?? DEFAULT_VITE_PORT;
}

/** WebSocket HMR — cookie/referer trước DEFAULT (tránh route sai Vite → reload vô hạn) */
function resolveVitePortForUpgrade(pathOnly, req) {
    return vitePortFromCookie(req)
        ?? (req ? resolveVitePortFromReferer(req) : null)
        ?? recentViteByClient.get(clientAddress(req))
        ?? resolveVitePortForModulePath(pathOnly, sortedRoutes)
        ?? DEFAULT_VITE_PORT;
}

/** @param {string} pathOnly */
function isViteDevAsset(pathOnly) {
    return pathOnly === '/'
        || pathOnly === '/favicon.ico'
        || pathOnly.startsWith('/@')
        || pathOnly.startsWith('/common/')
        || pathOnly.startsWith('/view/')
        || pathOnly.startsWith('/lib/')
        || pathOnly.startsWith('/node_modules/');
}

/** @param {import('http').IncomingMessage} req */
function backendPortFromReferer(req) {
    const referer = String(req.headers['referer'] ?? req.headers['referrer'] ?? '');
    try {
        const pathOnly = new URL(referer).pathname;
        return springPortForPath(pathOnly, PROFILE) || DEFAULT_SPRING;
    } catch {
        return springPortForPath('/nts.uk.fn.web/', PROFILE) || DEFAULT_SPRING;
    }
}

/** @param {string} pathOnly @param {import('http').IncomingMessage} [req] */
function resolveTarget(pathOnly, req) {
    if (WAR_STACK) {
        if (pathOnly.startsWith('/common/') || pathOnly.startsWith('/view/')) {
            const port = req ? backendPortFromReferer(req) : springPortForPath('/nts.uk.fn.web/', PROFILE) || DEFAULT_SPRING;
            return { host: DEV_HOST, port, vite: false };
        }
        for (const name of Object.values(WEB_APP_NAME)) {
            if (pathOnly.startsWith(`/${name}/`)) {
                return { host: DEV_HOST, port: springPortForPath(pathOnly, PROFILE) || DEFAULT_SPRING, vite: false };
            }
        }
        return { host: DEV_HOST, port: springPortForPath(pathOnly, PROFILE) || DEFAULT_SPRING, vite: false };
    }

    if (req && isVitePing(req)) {
        return { host: DEV_HOST, port: resolveVitePortForAsset(pathOnly, req), vite: true };
    }

    // webapi (gồm i18n/resources/screen) → Spring — không dùng /i18n/ chung (trùng catalog/i18n/*.ts)
    if (isBackendSpringApiPath(pathOnly)) {
        const port = springPortForPath(pathOnly, PROFILE) || DEFAULT_SPRING;
        return { host: DEV_HOST, port, vite: false };
    }

    const moduleMatch = findRouteForPath(pathOnly, sortedRoutes);
    if (moduleMatch) {
        const { route, parsed } = moduleMatch;
        const viewTail = pathOnly.startsWith(route.viewBase)
            ? pathOnly.slice(route.viewBase.length)
            : pathOnly.startsWith(parsed.viewBase)
                ? pathOnly.slice(parsed.viewBase.length)
                : '';
        const isSourceFile = viewTail.split('/').filter(Boolean).some((seg) => seg.includes('.'));
        const isScreenPage = parsed.screenId && !isSourceFile;
        if (isScreenPage || isSourceFile || pathOnly.startsWith(route.viewBase)) {
            return { host: DEV_HOST, port: route.vitePort, vite: true };
        }
    }

    for (const route of sortedRoutes) {
        if (pathOnly.startsWith(route.viewBase)) {
            return { host: DEV_HOST, port: route.vitePort, vite: true };
        }
    }

    // static view theo webapp prefix
    for (const [id, name] of Object.entries(WEB_APP_NAME)) {
        void id;
        if (pathOnly.startsWith(`/${name}/view/`)) {
            for (const route of sortedRoutes) {
                if (route.viewBase.startsWith(`/${name}/view/`)) {
                    return { host: DEV_HOST, port: route.vitePort, vite: true };
                }
            }
        }
    }

    if (isViteDevAsset(pathOnly)) {
        return { host: DEV_HOST, port: resolveVitePortForAsset(pathOnly, req), vite: true };
    }

    return { host: DEV_HOST, port: springPortForPath(pathOnly, PROFILE) || DEFAULT_SPRING, vite: false };
}

function isBenignSocketError(err) {
    const code = err && err.code;
    return code === 'ECONNABORTED' || code === 'ECONNRESET' || code === 'EPIPE';
}

function silenceSocket(socket) {
    if (!socket || typeof socket.on !== 'function') {
        return;
    }
    socket.on('error', (err) => {
        if (!isBenignSocketError(err)) {
            console.error('[dev-proxy] socket', err.message);
        }
    });
}

const proxy = httpProxy.createProxyServer({ ws: true, xfwd: true });

proxy.on('proxyRes', (proxyRes, req, res) => {
    const vitePort = req.__ukVitePort;
    if (!vitePort || res.headersSent) {
        return;
    }
    const existing = proxyRes.headers['set-cookie'];
    const cookie = vitePortCookieHeader(vitePort);
    if (Array.isArray(existing)) {
        proxyRes.headers['set-cookie'] = [...existing, cookie];
    } else if (typeof existing === 'string') {
        proxyRes.headers['set-cookie'] = [existing, cookie];
    } else {
        proxyRes.headers['set-cookie'] = cookie;
    }
});

proxy.on('error', (err, req, res) => {
    if (isBenignSocketError(err)) {
        return;
    }
    console.error('[dev-proxy]', req?.url ?? '', err.message);
    if (res && !res.headersSent && typeof res.writeHead === 'function') {
        res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Bad gateway — backend not ready.');
    }
});

/**
 * Vite root = product webapp/ — strip nts.uk.*.web chỉ với file source (giữ URL màn hình cho view-routing)
 * @param {import('http').IncomingMessage} req
 */
function rewriteUrlForVite(req) {
    if (!req.url) {
        return;
    }
    const raw = req.url;
    const pathOnly = raw.split('?')[0].split('#')[0];
    const suffix = raw.slice(pathOnly.length);
    for (const name of Object.values(WEB_APP_NAME)) {
        const prefix = `/${name}`;
        if (!pathOnly.startsWith(`${prefix}/`) && pathOnly !== prefix) {
            continue;
        }
        const rest = pathOnly.slice(prefix.length);
        if (rest.startsWith('/view/') || rest.startsWith('view/')) {
            const viewRest = rest.replace(/^\/?view\//, '');
            if (!viewRest.includes('.')) {
                return;
            }
        }
        const stripped = pathOnly.slice(prefix.length) || '/';
        req.url = stripped + suffix;
        return;
    }
}

function handleRequest(req, res) {
    silenceSocket(req.socket);
    silenceSocket(res.socket);
    const pathOnly = (req.url ?? '').split('?')[0].split('#')[0];
    const target = resolveTarget(pathOnly, req);
    if (target.vite) {
        rewriteUrlForVite(req);
        req.__ukVitePort = target.port;
        rememberViteClient(req, target.port);
    }
    proxy.web(req, res, { target: `http://${target.host}:${target.port}` });
}

const server = http.createServer(handleRequest);

server.on('upgrade', (req, socket, head) => {
    silenceSocket(socket);
    const pathOnly = (req.url ?? '').split('?')[0];
    const port = WAR_STACK || pathOnly.includes('/webapi/')
        ? springPortForPath(pathOnly, PROFILE) || DEFAULT_SPRING
        : resolveVitePortForUpgrade(pathOnly, req);
    proxy.ws(req, socket, head, { target: `http://${DEV_HOST}:${port}` });
});

server.listen(PROXY_PORT, DEV_HOST, () => {
    if (process.env.UK_QUIET_STARTUP !== '1') {
        console.log(`[dev-proxy] http://${DEV_HOST}:${PROXY_PORT}`);
    }
});

server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
        console.error(`[dev-proxy] Port ${PROXY_PORT} đang dùng — chạy: npm run uk -- kill-ports`);
        process.exit(1);
    }
    throw err;
});

process.on('uncaughtException', (err) => {
    if (isBenignSocketError(err)) {
        return;
    }
    throw err;
});
