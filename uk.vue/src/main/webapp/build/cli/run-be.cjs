// @ts-check
/// <reference types="node" />
/**
 * [T1] runBe — Django :8082 hosted in uk.core/ (lib + composition).
 * Java/Spring retired. UK_BE_BACKEND=java|spring → hard error.
 * Log: uk.vue/build/logs/django-platform.log
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const { spawn } = require('child_process');
const { MONOREPO_ROOT, DEV_HOST, IS_WIN, loopbackHttpOptions } = require('./lib/paths.cjs');
const { isPortListening, killPort, waitForSpringOnPort, sleep } = require('./lib/ports.cjs');
const { BE_PORT } = require('./lib/dev-run-mode.cjs');
const { endPhase, startPhase } = require('./lib/dev-timer.cjs');
const { hasFlag } = require('./lib/uk-cli-args.cjs');
const { trackSpringDevProcess, resetSpringDevProcessStatus } = require('./lib/spring-dev-status.cjs');

const BACKEND_DIR = path.join(MONOREPO_ROOT, 'uk.core');
const DJANGO_LOG = path.join(MONOREPO_ROOT, 'uk.vue/build/logs/django-platform.log');

/**
 * Product BE is Django only. Reject legacy Java/Spring switch.
 * @param {string} [backend]
 */
function assertPythonBackend(backend) {
    const raw = (backend || process.env.UK_BE_BACKEND || 'python').toString().trim().toLowerCase();
    if (raw === 'java' || raw === 'spring') {
        throw new Error(
            'UK_BE_BACKEND=java|spring retired (Mandate B3). '
                + 'Use Django in uk.core/: unset UK_BE_BACKEND or UK_BE_BACKEND=python. '
                + 'Sprint: cd uk.core → pip install -r requirements.txt → migrate → pytest → runserver.',
        );
    }
    if (raw && raw !== 'python' && raw !== 'django') {
        throw new Error(`Unknown UK_BE_BACKEND=${raw}. Supported: python (default).`);
    }
}

/**
 * @param {number} port
 * @param {string} healthPath
 */
function isHealthy(port, healthPath) {
    return new Promise((resolve) => {
        const req = http.get(
            loopbackHttpOptions(port, healthPath, { timeout: 3000 }),
            (res) => {
                res.resume();
                resolve(!!(res.statusCode && res.statusCode < 500));
            },
        );
        req.on('error', () => resolve(false));
        req.on('timeout', () => {
            req.destroy();
            resolve(false);
        });
    });
}

/** @returns {{ cmd: string, args: string[] }} */
function resolveDjangoCommand() {
    const venvPython = path.join(
        BACKEND_DIR,
        '.venv',
        IS_WIN ? 'Scripts/python.exe' : 'bin/python',
    );
    if (fs.existsSync(venvPython)) {
        return {
            cmd: venvPython,
            args: ['manage.py', 'runserver', `${DEV_HOST}:8082`],
        };
    }
    const py = IS_WIN ? 'python' : 'python3';
    return {
        cmd: py,
        args: ['-m', 'uvicorn', 'config.asgi:application', '--host', DEV_HOST, '--port', '8082'],
    };
}

/**
 * @param {number} port
 */
async function startDjango(port) {
    if (!fs.existsSync(path.join(BACKEND_DIR, 'manage.py'))) {
        throw new Error(`Missing Django backend at ${BACKEND_DIR}`);
    }

    const logDir = path.dirname(DJANGO_LOG);
    fs.mkdirSync(logDir, { recursive: true });
    const logFd = fs.openSync(DJANGO_LOG, 'a');
    const { cmd, args } = resolveDjangoCommand();

    resetSpringDevProcessStatus();
    startPhase('django-platform', `Django backend :${port}`, { port });

    const child = spawn(cmd, args, {
        cwd: BACKEND_DIR,
        detached: true,
        stdio: ['ignore', logFd, logFd],
        env: {
            ...process.env,
            DJANGO_SETTINGS_MODULE: process.env.DJANGO_SETTINGS_MODULE || 'config.settings',
            PYTHONUNBUFFERED: '1',
        },
        windowsHide: true,
    });
    trackSpringDevProcess(child);
    child.unref();
    fs.closeSync(logFd);

    await waitForSpringOnPort(port, 90_000, {
        externalSpring: true,
        healthPath: '/healthz',
        label: 'Django',
    });
    endPhase('django-platform', 'BE sẵn sàng');
    console.log(
        `[uk run] BE ready :${port} (Django) — process chạy nền (log: uk.vue/build/logs/django-platform.log)`,
    );
}

(async () => {
    assertPythonBackend();
    const port = BE_PORT;
    const healthPath = '/healthz';

    if ((await isPortListening(port)) && (await isHealthy(port, healthPath))) {
        console.log(`[uk run] BE đã chạy :${port} (python)`);
        return;
    }

    if (!hasFlag(process.argv, '--reuse')) {
        killPort(port);
    }

    await startDjango(port);
})().catch((err) => {
    console.error('[run-be]', err instanceof Error ? err.message : err);
    process.exit(1);
});
