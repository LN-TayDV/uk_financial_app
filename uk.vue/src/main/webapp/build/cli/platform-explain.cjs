// @ts-check
/// <reference types="node" />
/**
 * In cơ chế platform — webapps.manifest (webapp) + ProgramsManager (màn hình).
 */
const { COMMON_ROOT } = require('./lib/paths.cjs');
const {
    listWebapps,
    moduleRoot,
    screenModulesFor,
    getProgramsRegistry,
} = require('../config/webapps.cjs');
const { PORTS } = require('../config/webapp-ports.cjs');
const { demoScreenUrl } = require('./lib/demo-urls.cjs');

function explainPlatform() {
    const dev = PORTS.environments.dev;
    const registry = getProgramsRegistry(COMMON_ROOT);
    console.log(`
UK Platform — cơ chế thống nhất

  SSOT          │ Bạn chỉnh                    │ Tool sinh ra
  ──────────────┼──────────────────────────────┼──────────────────────────────────
  webapp        │ webapps.manifest.json        │ ts-config-modules/{id}.json
  màn hình      │ ProgramsManager.java (COM)   │ routing-graph.generated.ts
  path alias    │ ts-config.base.json          │ @view/*, @common/screen
  IDE product   │ (không sửa tsconfig module)  │ extends hub 1 dòng

Quy ước URL:
  /{appName}/view/{module}/{screen}/     → màn hình Vue
  /{appName}/webapi/...                  → API Spring

Dev:
  Browser  → http://localhost:${dev.gatewayPort}
  Spring   → http://localhost:${dev.springPort}  (một JVM, fn+com+at)

ProgramsManager registry: ${registry.module}
`);

    for (const w of listWebapps(COMMON_ROOT)) {
        const modules = screenModulesFor(COMMON_ROOT, w.id);
        const demo = modules[0];
        const url = demo
            ? demoScreenUrl({ webAppId: w.id, modulePath: demo, screenId: 'a' }, dev.gatewayPort)
            : '(chưa đăng ký Program)';
        console.log(`  [${w.id}] ${w.appName}`);
        console.log(`       view     : ${moduleRoot(COMMON_ROOT, w.id)}/src/main/webapp/view`);
        console.log(`       modules  : ${modules.length ? modules.join(', ') : '(none)'}`);
        console.log(`       demo     : ${url}`);
        console.log('');
    }

    console.log(`Thêm màn mới:
  1. Đăng ký Program trong view/_registry/programs.json (WebAppId + programId + /view/...)
  2. Tạo screen trong view/ của module tương ứng
  3. npm run uk -- sync
  4. Không liệt kê tên màn hình trong webapps.manifest.json

Lệnh:
  npm run uk -- platform
  npm run uk -- sync
  cd uk.core && python manage.py runserver 8082
  cd uk.vue/src/main/webapp && npm run dev
`);
}

if (require.main === module) {
    explainPlatform();
}

module.exports = { explainPlatform };
