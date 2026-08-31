// @ts-check
/**
 * uk.vue CLI — Vite (module/HMR) + npm / uk.core python
 *
 * Full stack:  T1 uk.core runserver · T2 npm run dev
 * FE build:     npm run uk -- build
 * Module dev:   npm run uk -- dev ffr/001
 */
const { spawnSync } = require('child_process');
const path = require('path');
const { TOOLS_DIR, COMMON_ROOT } = require('./lib/paths.cjs');
const { syncCodegen } = require('./lib/sync-codegen.cjs');
const { line } = require('./lib/build-log.cjs');
const { runRetiredBuildTool } = require('./lib/retired-build-tool.cjs');

/** @param {string} name @param {string[]} args */
function runTool(name, args = []) {
    const r = spawnSync(process.execPath, [path.join(TOOLS_DIR, name), ...args], {
        stdio: 'inherit',
        cwd: COMMON_ROOT,
        env: process.env,
    });
    if (r.status !== 0) {
        process.exit(r.status ?? 1);
    }
}

/** @param {string} name @param {string[]} args */
function runWithProjectNode(name, args = []) {
    const entryRoot = name.startsWith('node_modules') ? COMMON_ROOT : TOOLS_DIR;
    const r = spawnSync(
        process.execPath,
        [path.join(TOOLS_DIR, 'run-with-project-node.cjs'), path.join(entryRoot, name), ...args],
        { stdio: 'inherit', cwd: COMMON_ROOT, env: process.env },
    );
    if (r.status !== 0) {
        process.exit(r.status ?? 1);
    }
}

function syncTypes() {
    const result = syncCodegen();
    if (result.skipped) {
        line('codegen — skip (stamp fresh)');
        return;
    }
    line(`codegen — ${result.types.written} types, ${result.manifest.written} screens`);
}

const { hasFlag, positional, stripWebAppArg } = require('./lib/uk-cli-args.cjs');

function printHelp() {
    console.log(`
uk.vue CLI

  Full stack (Python BE T1 + Vite T2 — không giết :8082):
    cd uk.core && .\\.venv\\Scripts\\python manage.py runserver 127.0.0.1:8082
    cd uk.vue/src/main/webapp && npm run uk -- run --no-open
    Browser: http://127.0.0.1:8085/nts.uk.fn.web/view/home/001/a/
    (tránh http://localhost — Windows IPv6 hang)

  FE build (khi đổi vue-ui / runtime — không chạy mỗi npm run dev):
    npm run uk -- build [module] [--force]

  Module Vite dev (HMR):
    npm run uk -- dev ffr/001

Commands:
  build [module]     Vite build — module | all (build-layers.cjs)
  dev [module]       module → Vite HMR | no arg → run-screen (skip rebuild)
  run                FE stack — mặc định skip-build, không kill BE
                     --build / --force  rebuild layers
                     --skip-kill-ports  giữ FE cũ
  demo               Vite dev demo/001 only
  sync               Hub IDE + product view tsconfig
  platform           In cơ chế platform (SSOT manifest → codegen → URL)
  verify-dev         Smoke gateway + API (stack đang chạy)
  kill-ports         Free gateway / API / Vite ports
  module             retired (WAR lifecycle removed)
  list               Discovered modules
  scaffold <p> <id>  New screen folder
  check              architecture + typecheck
  test               unit tests
`);
}

/** @param {string} cmd @param {string[]} args */
function dispatch(cmd, args) {
    args = stripWebAppArg(args);
    switch (cmd) {
        case 'build': {
            syncTypes();
            if (hasFlag(args, '--layer')) {
                const layerIdx = args.indexOf('--layer');
                const layerName = args[layerIdx + 1];
                /** @type {string[]} */
                const layerArgs = ['--layer', layerName || 'all'];
                if (hasFlag(args, '--force')) {
                    layerArgs.push('--force');
                }
                runTool('build-layers.cjs', layerArgs);
                return;
            }
            if (hasFlag(args, '--bundle')) {
                const libArgs = hasFlag(args, '--force') ? ['--force'] : [];
                runTool('layers/layer-02-runtime.cjs', libArgs);
                return;
            }
            if (hasFlag(args, '--demo')) {
                runTool('run-vite.cjs', ['demo/001', 'build']);
                return;
            }
            const mod = positional(args)[0];
            if (mod) {
                const viteArgs = [mod, 'build'];
                if (hasFlag(args, '--force')) {
                    viteArgs.push('--force');
                }
                runTool('run-vite.cjs', viteArgs);
                return;
            }
            runTool('build-layers.cjs', hasFlag(args, '--force') ? ['--force'] : []);
            return;
        }
        case 'dev': {
            const mod = positional(args)[0];
            if (mod) {
                runTool('run-vite.cjs', [mod]);
                return;
            }
            // Full FE stack (Vite + gateway :8085) — was incorrectly wired to retired Gradle.
            runTool('run-screen.cjs', args);
            return;
        }
        case 'demo':
            runTool('run-vite.cjs', ['demo/001']);
            return;
        case 'start-demo':
        case 'run':
            runTool('run-screen.cjs', args);
            return;
        case 'open-demo':
        case 'wait-dev':
            runTool('wait-dev-stack.cjs', args);
            return;
        case 'sync':
            syncTypes();
            return;
        case 'platform':
            runTool('platform-explain.cjs', args);
            return;
        case 'verify-dev':
            runTool('verify-dev-stack.cjs', args);
            return;
        case 'kill-ports':
            runTool('kill-dev-ports.cjs', args);
            return;
        case 'list': {
            const { discoverAllModuleRefs } = require('../screen-discovery/discover-screen-modules.cjs');
            const refs = discoverAllModuleRefs(COMMON_ROOT, {
                webAppId: process.env.UK_WEBAPP || 'all',
            });
            if (refs.length === 0) {
                line('modules: (none)');
                return;
            }
            line('modules:');
            for (const ref of refs) {
                console.log(`  [${ref.webAppId}] ${ref.modulePath}`);
            }
            return;
        }
        case 'scaffold': {
            const pos = positional(args);
            if (pos.length < 2) {
                console.error('Usage: npm run uk -- scaffold <modulePath> <screenId>');
                process.exit(1);
            }
            runTool('scaffold-screen.cjs', pos);
            return;
        }
        case 'check': {
            runTool('verify-architecture.cjs');
            if (hasFlag(args, '--style')) {
                runTool('verify-style-stack.cjs');
            }
            if (hasFlag(args, '--platform')) {
                runTool('verify-platform.cjs');
            }
            const tsc = (p) =>
                runWithProjectNode('node_modules/vue-tsc/bin/vue-tsc.js', ['-p', p, '--noEmit']);
            const tscPlain = (p) =>
                runWithProjectNode('node_modules/typescript/bin/tsc', ['-p', p, '--noEmit']);
            tsc('build/typescript/ts-config-typecheck.json');
            tsc('build/typescript/ts-config-screen-package.json');
            tsc('build/typescript/ts-config-view.json');
            tscPlain('build/typescript/ts-config-node.json');
            tscPlain('build/typescript/ts-config-tools.json');
            return;
        }
        case 'test': {
            if (hasFlag(args, '--build')) {
                runTool('run-build-tests.cjs');
                return;
            }
            if (hasFlag(args, '--ui')) {
                runTool('run-ui-tests.cjs');
                return;
            }
            if (hasFlag(args, '--runtime')) {
                runTool('run-runtime-tests.cjs');
                return;
            }
            if (hasFlag(args, '--component')) {
                runTool('run-component-tests.cjs');
                return;
            }
            if (hasFlag(args, '--tgrid')) {
                runTool('run-tgrid-tests.cjs');
                return;
            }
            runTool('run-build-tests.cjs');
            runTool('run-ui-tests.cjs');
            runTool('run-runtime-tests.cjs');
            runTool('run-component-tests.cjs');
            runTool('run-tgrid-tests.cjs');
            return;
        }
        case 'legacy': {
            const sub = positional(args)[0];
            if (sub === 's6') {
                runTool('build-s6.cjs');
                return;
            }
            if (sub === 'base-lite') {
                runTool('build-base-lite.cjs');
                return;
            }
            if (sub === 'verify-s6') {
                runTool('verify-s6-lite.cjs');
                return;
            }
            console.error('legacy: s6 | base-lite | verify-s6');
            process.exit(1);
        }
        case 'setup':
            runTool('install-bundled-node.cjs');
            runTool('verify-platform.cjs');
            return;
        case 'unlink-fe':
            runTool('unlink-fe.cjs');
            return;
        case 'module':
            runTool('uk-module.cjs', args);
            return;
        case 'link-fe':
            console.error('[uk.vue] link-fe removed — product webapp = view/ only.');
            console.error('  IDE/typecheck: uk.vue hub (npm run uk -- sync)');
            process.exit(1);
        default:
            printHelp();
            process.exit(cmd ? 1 : 0);
    }
}

const argv = process.argv.slice(2);
const lifecycle = process.env.npm_lifecycle_event;

const NPM_DISPATCH = {
    build: 'build',
    dev: 'dev',
    demo: 'demo',
    check: 'check',
    test: 'test',
};

if (argv[0] === '-h' || argv[0] === '--help') {
    printHelp();
    process.exit(0);
}

if (lifecycle === 'uk' && argv[0]) {
    dispatch(argv[0], argv.slice(1));
} else if (lifecycle && NPM_DISPATCH[lifecycle]) {
    dispatch(NPM_DISPATCH[lifecycle], argv);
} else if (argv[0]) {
    dispatch(argv[0], argv.slice(1));
} else {
    printHelp();
    process.exit(0);
}
