var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};

// build/plugins/screen-bean-vm-transform.cjs
var require_screen_bean_vm_transform = __commonJS({
  "build/plugins/screen-bean-vm-transform.cjs"(exports, module) {
    "use strict";
    function transformScreenBeanVm2(code) {
      if (!/@Bean\s*\(/.test(code)) {
        return null;
      }
      if (code.includes("markScreenVmHtmlEntry")) {
        return null;
      }
      const lines = code.split("\n");
      let insertAt = 0;
      let lastImportLine = 0;
      for (let i = 0; i < lines.length; i++) {
        const trimmed = lines[i].trim();
        if (trimmed.startsWith("import ") || trimmed.startsWith("} from ")) {
          lastImportLine = i + 1;
        }
        if (trimmed.startsWith("@Bean") || /\bexport\s+(default\s+)?class\b/.test(trimmed)) {
          insertAt = lastImportLine;
          break;
        }
      }
      const injection = [
        "import { markScreenVmHtmlEntry } from '@common/screen';",
        "markScreenVmHtmlEntry(import.meta.url);",
        ""
      ];
      lines.splice(insertAt, 0, ...injection);
      return lines.join("\n");
    }
    module.exports = { transformScreenBeanVm: transformScreenBeanVm2 };
  }
});

// build/codegen/transform-screen-bean-vm.cjs
var require_transform_screen_bean_vm = __commonJS({
  "build/codegen/transform-screen-bean-vm.cjs"(exports, module) {
    "use strict";
    var { transformScreenBeanVm: transformScreenBeanVm2 } = require_screen_bean_vm_transform();
    module.exports = { transformScreenBeanVm: transformScreenBeanVm2 };
  }
});

// build/vite-config/screen-vite-base.ts
import fs5 from "node:fs";
import { createRequire as createRequire4 } from "node:module";
import { fileURLToPath as fileURLToPath5 } from "node:url";
import { resolve as resolve5, dirname as dirname3 } from "node:path";
import { defineConfig } from "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/node_modules/vite/dist/node/index.js";
import vue from "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/node_modules/@vitejs/plugin-vue/dist/index.mjs";

// build/screen-discovery/discover-screens.ts
import fs from "fs";
import path2 from "path";
import { createRequire } from "node:module";
import { fileURLToPath } from "url";

// build/screen-discovery/screen-naming.ts
import path from "path";
var WEBAPP_VIEW_DIR = "view";
function webappViewRoot(webappRoot) {
  return path.join(webappRoot, WEBAPP_VIEW_DIR);
}
function moduleSourceRoot(webappRoot, modulePath2) {
  const normalized = modulePath2.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  return path.join(webappViewRoot(webappRoot), normalized);
}
function moduleKeyFromPath(modulePath2) {
  return modulePath2.replace(/\\/g, "/").replace(/\//g, "");
}
function screenModelFile(modulePath2, screenId) {
  return `${moduleKeyFromPath(modulePath2)}.${screenId}.vm.ts`;
}
function screenMainFile(modulePath2, screenId) {
  return screenModelFile(modulePath2, screenId);
}

// vue-ui/src/request/query-string.ts
var QueryString = class _QueryString {
  constructor() {
    this.items = {};
  }
  static parseUrl(url) {
    const instance = new _QueryString();
    const queryString = url.split("?")[1];
    if (queryString) {
      for (const entry of queryString.split("&")) {
        const [k, v] = entry.split("=");
        if (k)
          instance.set(k, v ?? "");
      }
    }
    return instance;
  }
  static build(entriesObj) {
    const instance = new _QueryString();
    for (const key of Object.keys(entriesObj)) {
      instance.set(key, String(entriesObj[key] ?? ""));
    }
    return instance;
  }
  get(key) {
    return this.items[key];
  }
  set(key, value) {
    if (!key)
      return;
    this.items[key] = String(value ?? "");
  }
  remove(key) {
    delete this.items[key];
  }
  mergeFrom(other) {
    Object.assign(this.items, other.items);
  }
  count() {
    return Object.keys(this.items).length;
  }
  hasItems() {
    return this.count() !== 0;
  }
  serialize() {
    return Object.keys(this.items).map((key) => `${key}=${this.items[key]}`).join("&");
  }
};

// vue-ui/src/request/locator.ts
var WEB_APP_NAME = {
  comjs: "nts.uk.com.js.web",
  com: "nts.uk.com.web",
  pr: "nts.uk.pr.web",
  at: "nts.uk.at.web",
  hr: "nts.uk.hr.web",
  cloud: "nts.uk.cloud.web",
  in: "nts.uk.in.web",
  hc: "nts.uk.hc.web",
  lc: "nts.uk.lc.web",
  fn: "nts.uk.fn.web"
};
var IS_FROM_MENU = "nts.uk.ui.FROM_MENU";
var ajaxRootDir = "webapi/";
var Locator = class _Locator {
  constructor(url) {
    this.isFromMenu = false;
    this.rawUrl = url.split("?")[0];
    this.queryString = QueryString.parseUrl(url);
    try {
      if (localStorage.getItem(IS_FROM_MENU) === "true") {
        this.isFromMenu = true;
      }
      localStorage.setItem(IS_FROM_MENU, "false");
    } catch {
    }
  }
  serialize() {
    return this.queryString.hasItems() ? `${this.rawUrl}?${this.queryString.serialize()}` : this.rawUrl;
  }
  isTimeoutPage() {
    return this.rawUrl.indexOf("sessiontimeout") >= 0;
  }
  mergeRelativePath(relativePath) {
    const stack = this.rawUrl.split("/");
    const parts = relativePath.split("?")[0].split("/");
    const queryStringToAdd = QueryString.parseUrl(relativePath);
    stack.pop();
    if (parts[0] === "")
      parts.shift();
    for (const part of parts) {
      if (part === ".")
        continue;
      if (part === "..")
        stack.pop();
      else
        stack.push(part);
    }
    const qs = queryStringToAdd.hasItems() ? `?${queryStringToAdd.serialize()}` : "";
    return new _Locator(`${stack.join("/")}${qs}`);
  }
};
function detectAppIdFromPathname() {
  if (typeof window === "undefined") {
    return void 0;
  }
  const path4 = window.location.pathname;
  const ids = Object.keys(WEB_APP_NAME).sort(
    (a, b) => WEB_APP_NAME[b].length - WEB_APP_NAME[a].length
  );
  for (const id of ids) {
    const marker = `/${WEB_APP_NAME[id]}/`;
    if (path4.startsWith(marker)) {
      return id;
    }
  }
  return void 0;
}
function detectAppId(appRootUrl) {
  const parts = appRootUrl.split("/").filter(Boolean);
  const name = parts[parts.length - 1] ?? parts[parts.length - 2];
  for (const id of Object.keys(WEB_APP_NAME)) {
    if (name === WEB_APP_NAME[id])
      return id;
  }
  return void 0;
}
var location = {
  get current() {
    return new Locator(typeof window !== "undefined" ? window.location.href : "/");
  },
  get appRoot() {
    var _a3;
    const root = ((_a3 = window.__viewContext) == null ? void 0 : _a3.rootPath) ?? "/";
    return location.current.mergeRelativePath(root);
  },
  get siteRoot() {
    return location.appRoot.mergeRelativePath("../");
  },
  get currentAppId() {
    return detectAppIdFromPathname() ?? detectAppId(location.appRoot.serialize());
  },
  isHcWeb() {
    return location.currentAppId === "hc";
  }
};

// screen-runtime/src/url/app-config.ts
var DEFAULT_WEB_APP_ID = "fn";

// screen-runtime/src/url/view-routing.ts
function resolveWebAppId(appId) {
  if (appId) {
    return appId;
  }
  if (typeof globalThis !== "undefined" && "window" in globalThis) {
    return location.currentAppId ?? DEFAULT_WEB_APP_ID;
  }
  return DEFAULT_WEB_APP_ID;
}
function webAppName(appId) {
  return WEB_APP_NAME[resolveWebAppId(appId)];
}
function viewBaseFor(modulePath2, appId) {
  const normalized = modulePath2.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  return `/${webAppName(appId)}/view/${normalized}/`;
}
function webApiBaseFor(appId) {
  const root = ajaxRootDir.endsWith("/") ? ajaxRootDir.slice(0, -1) : ajaxRootDir;
  return `/${webAppName(appId)}/${root}`;
}

// build/screen-discovery/discover-screens.ts
var __vite_injected_original_import_meta_url = "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/build/screen-discovery/discover-screens.ts";
var require2 = createRequire(__vite_injected_original_import_meta_url);
var buildDir = path2.dirname(fileURLToPath(__vite_injected_original_import_meta_url));
var core = require2(path2.join(buildDir, "discover-screen-modules.cjs"));
function discoverScreens(moduleRoot, modulePath2) {
  return core.discoverScreens(moduleRoot, modulePath2);
}
function discoverHtmlScreens(moduleRoot, modulePath2) {
  return core.discoverHtmlScreens(moduleRoot, modulePath2);
}
function syncEntryHtml(modulePath2, screenIds, generatedRoot, options) {
  fs.mkdirSync(generatedRoot, { recursive: true });
  for (const screenId of screenIds) {
    const htmlDir = path2.join(generatedRoot, screenId);
    fs.mkdirSync(htmlDir, { recursive: true });
    const mainSrc = screenMainScriptSrc(
      modulePath2,
      screenId,
      screenMainFile(modulePath2, screenId),
      options
    );
    const htmlPath = path2.join(htmlDir, "index.html");
    const next = screenHtmlTemplate(mainSrc, (options == null ? void 0 : options.prodBuild) === true);
    if (!fs.existsSync(htmlPath) || fs.readFileSync(htmlPath, "utf8") !== next) {
      fs.writeFileSync(htmlPath, next, "utf8");
    }
  }
  pruneStaleGeneratedHtml(generatedRoot, screenIds);
}
function pruneStaleGeneratedHtml(generatedRoot, activeScreenIds) {
  if (!fs.existsSync(generatedRoot)) {
    return;
  }
  const active = new Set(activeScreenIds);
  for (const entry of fs.readdirSync(generatedRoot, { withFileTypes: true })) {
    if (!entry.isDirectory() || active.has(entry.name)) {
      continue;
    }
    fs.rmSync(path2.join(generatedRoot, entry.name), { recursive: true, force: true });
  }
}
function screenMainRelPath(modulePath2, screenId, mainFile) {
  const normalized = modulePath2.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  return `view/${normalized}/${screenId}/${mainFile}`;
}
function screenMainScriptSrc(modulePath2, screenId, mainFile, options) {
  const rel = screenMainRelPath(modulePath2, screenId, mainFile);
  if ((options == null ? void 0 : options.prodBuild) || !(options == null ? void 0 : options.webAppId)) {
    return `/${rel}`;
  }
  return `/${webAppName(options.webAppId)}/${rel}`;
}
function screenHtmlTemplate(mainScriptSrc, prodBuild = false) {
  const commonCss = prodBuild ? "" : '  <link rel="stylesheet" href="/common/screen-runtime/dist-runtime/common.bundle.css">\n';
  return `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="/favicon.ico">
${commonCss}  <title>UK Screen</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="${mainScriptSrc}"></script>
</body>
</html>
`;
}

// build/screen-discovery/discover-modules.ts
import { createRequire as createRequire2 } from "node:module";
import path3 from "path";
import { fileURLToPath as fileURLToPath2 } from "url";
var __vite_injected_original_import_meta_url2 = "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/build/screen-discovery/discover-modules.ts";
var require3 = createRequire2(__vite_injected_original_import_meta_url2);
var buildDir2 = path3.dirname(fileURLToPath2(__vite_injected_original_import_meta_url2));
var core2 = require3(path3.join(buildDir2, "discover-screen-modules.cjs"));
var {
  WEB_APP_NAME: WEB_APP_NAME2,
  DEFAULT_WEB_APP_ID: DEFAULT_WEB_APP_ID2,
  webAppName: webAppName2,
  discoverModules,
  isModuleRoot,
  normalizeModulePath,
  assertModuleExists,
  defaultDevPortFor,
  viewBaseFor: viewBaseFor2,
  webApiBaseFor: webApiBaseFor2,
  webappViewRoot: webappViewRoot2,
  moduleSourceRoot: moduleSourceRoot2,
  getWebappRoot,
  getWebappRootForModule,
  resolveWebAppIdForModule
} = core2;

// build/screen-discovery/screen-modules.ts
var MODULE_OVERRIDES = {};
function resolveModuleDef(modulePath2, webappRoot) {
  const normalized = assertModuleExists(webappRoot, modulePath2);
  const override = MODULE_OVERRIDES[normalized];
  return {
    modulePath: normalized,
    devPort: (override == null ? void 0 : override.devPort) ?? defaultDevPortFor(normalized)
  };
}
function resolveModuleRoot(modulePath2, webappRoot) {
  const normalized = assertModuleExists(webappRoot, modulePath2);
  return moduleSourceRoot(webappRoot, normalized);
}

// build/paths/common-paths.ts
import { dirname, resolve } from "node:path";
import { fileURLToPath as fileURLToPath3 } from "node:url";
var __vite_injected_original_import_meta_url3 = "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/build/paths/common-paths.ts";
var configDir = dirname(fileURLToPath3(__vite_injected_original_import_meta_url3));
var commonRoot = resolve(configDir, "../..");
var COMMON_PATHS = {
  commonRoot,
  buildDir: resolve(commonRoot, "build"),
  uiPackageRoot: resolve(commonRoot, "vue-ui"),
  uiSrcRoot: resolve(commonRoot, "vue-ui/src"),
  uiPublicDir: resolve(commonRoot, "vue-ui/public"),
  uiEntry: resolve(commonRoot, "vue-ui/src/index.ts"),
  uiDistJs: resolve(commonRoot, "vue-ui/dist/nts.uk.vue.web.js"),
  uiDistCss: resolve(commonRoot, "vue-ui/dist/style.css"),
  commonBundleJs: resolve(commonRoot, "screen-runtime/dist-runtime/common.bundle.js"),
  commonBundleCss: resolve(commonRoot, "screen-runtime/dist-runtime/common.bundle.css"),
  screenPackageRoot: resolve(commonRoot, "screen-runtime"),
  screenRuntimeDistDir: resolve(commonRoot, "screen-runtime/dist-runtime"),
  webappRoot: commonRoot,
  webappConfigDir: resolve(commonRoot, "config"),
  screenDistWebPrefix: "/common/screen-runtime/dist",
  vueRuntimePath: resolve(commonRoot, "node_modules/vue/dist/vue.runtime.esm-bundler.js"),
  vueRuntimeUrl: "/common/node_modules/vue/dist/vue.runtime.esm-bundler.js",
  vueNodeModulesUrl: "/common/node_modules",
  commonNodeModules: resolve(commonRoot, "node_modules"),
  viteCacheDir: resolve(commonRoot, "node_modules/.vite")
};
var VITE_RESOLVE_EXTENSIONS = [
  ".ts",
  ".tsx",
  ".mts",
  ".mjs",
  ".js",
  ".jsx",
  ".json"
];
function createScreenImportMapImports() {
  const { vueRuntimeUrl, vueNodeModulesUrl } = COMMON_PATHS;
  const vuePkg = `${vueNodeModulesUrl}/@vue`;
  return {
    "@common/screen": "/common/screen-runtime/dist-runtime/common.bundle.js",
    "nts.uk.vue.web": "/common/screen-runtime/dist-runtime/common.bundle.js",
    vue: vueRuntimeUrl,
    "@vue/runtime-dom": `${vuePkg}/runtime-dom/dist/runtime-dom.esm-bundler.js`,
    "@vue/runtime-core": `${vuePkg}/runtime-core/dist/runtime-core.esm-bundler.js`,
    "@vue/reactivity": `${vuePkg}/reactivity/dist/reactivity.esm-bundler.js`,
    "@vue/shared": `${vuePkg}/shared/dist/shared.esm-bundler.js`
  };
}
function viteCoreAliases(viewScreenAliases = []) {
  const { uiSrcRoot: uiSrcRoot2, vueRuntimePath, commonNodeModules: commonNodeModules2, screenPackageRoot: screenPackageRoot2 } = COMMON_PATHS;
  const katexRoot = resolve(commonNodeModules2, "katex");
  return [
    ...viewScreenAliases,
    { find: "@", replacement: `${uiSrcRoot2}/` },
    { find: "@screen", replacement: `${screenPackageRoot2}/src` },
    { find: /^vue$/, replacement: vueRuntimePath },
    { find: /^dayjs$/, replacement: resolve(commonNodeModules2, "dayjs") },
    { find: /^katex$/, replacement: resolve(katexRoot, "dist/katex.mjs") },
    { find: /^katex\/(.*)$/, replacement: `${katexRoot}/$1` }
  ];
}
function moduleDistDir(modulePath2) {
  return resolve(COMMON_PATHS.screenPackageRoot, "dist", modulePath2.replace(/\\/g, "/"));
}
function moduleGeneratedDir(modulePath2) {
  const key = modulePath2.replace(/\\/g, "/").replace(/\//g, "-");
  return resolve(COMMON_PATHS.screenPackageRoot, ".generated", key);
}
function generatedHtmlEntry(modulePath2, screenId) {
  return resolve(moduleGeneratedDir(modulePath2), screenId, "index.html");
}
function createViteAliasesForProdBuild(viewScreenAliases = []) {
  return viteCoreAliases(viewScreenAliases);
}
function createViteAliasesForDev(viewScreenAliases = []) {
  const { screenPackageRoot: screenPackageRoot2, uiEntry, commonBundleCss: commonBundleCss2 } = COMMON_PATHS;
  return [
    // CSS giữ prebuild — SCSS full qua bundle nhanh hơn khi dev
    { find: "nts.uk.vue.web/style.css", replacement: commonBundleCss2 },
    // JS trỏ source — registerComponents / component luôn mới (không stale bundle)
    { find: "nts.uk.vue.web", replacement: uiEntry },
    { find: "@common/screen", replacement: resolve(screenPackageRoot2, "index.ts") },
    ...viteCoreAliases(viewScreenAliases)
  ];
}

// build/plugins/screen-bean-vm-plugin.ts
var { transformScreenBeanVm } = require_transform_screen_bean_vm();
function createScreenBeanVmPlugin() {
  return {
    name: "screen-bean-vm-export",
    enforce: "pre",
    transform(code, id) {
      const cleanId = id.split("?")[0];
      if (!/\/view\/.+\.vm\.ts$/.test(cleanId.replace(/\\/g, "/"))) {
        return null;
      }
      const next = transformScreenBeanVm(code);
      if (!next || next === code) {
        return null;
      }
      return { code: next, map: null };
    }
  };
}

// build/plugins/screen-view-import-plugin.ts
import { createRequire as createRequire3 } from "node:module";
var __vite_injected_original_import_meta_url4 = "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/build/plugins/screen-view-import-plugin.ts";
var require4 = createRequire3(__vite_injected_original_import_meta_url4);
function createScreenViewImportPlugin() {
  return {
    name: "screen-view-import",
    enforce: "pre",
    transform(code, id) {
      const cleanId = id.split("?")[0];
      if (!/\/view\/.+\/index\.vue$/.test(cleanId.replace(/\\/g, "/"))) {
        return null;
      }
      const { injectScreenViewImports } = require4("./screen-view-import.cjs");
      const next = injectScreenViewImports(code, cleanId);
      if (next === code) {
        return null;
      }
      return { code: next, map: null };
    }
  };
}

// build/plugins/vm-i18n-template-plugin.ts
var SLOT_I18N_TEXT = />([^<]*?)i18n\(\s*(['"])([^'"]+)\2\s*\)([^<]*?)</g;
var ATTR_I18N_TEXT = /(\s)(:?)([\w-]+)="i18n\(\s*(['"])([^'"]+)\4\s*\)"/g;
function createVmI18nTemplatePlugin() {
  return {
    name: "vm-i18n-template",
    enforce: "pre",
    transform(code, id) {
      const isScreenView = /\/view\/.+\/index\.vue(\?|$)/.test(id) || /\.vm\.vue(\?|$)/.test(id);
      if (!isScreenView) {
        return null;
      }
      const replaced = code.replace(
        /(<template[^>]*>)([\s\S]*?)(<\/template>)/i,
        (_all, open, body, close) => {
          const nextBody = body.replace(
            SLOT_I18N_TEXT,
            (match, before, quote, key, after) => {
              if (before.includes("{{") || after.includes("}}")) {
                return match;
              }
              return `>${before}{{ i18n(${quote}${key}${quote}) }}${after}<`;
            }
          ).replace(
            ATTR_I18N_TEXT,
            (match, sp, bind, attr, quote, key) => {
              if (bind === ":") {
                return match;
              }
              return `${sp}:${attr}="i18n(${quote}${key}${quote})"`;
            }
          );
          return `${open}${nextBody}${close}`;
        }
      );
      if (replaced === code) {
        return null;
      }
      return { code: replaced, map: null };
    }
  };
}

// build/plugins/vue-missing-style-guard-plugin.ts
import fs2 from "node:fs";
import { dirname as dirname2, resolve as resolve2 } from "node:path";
import { fileURLToPath as fileURLToPath4 } from "node:url";
import { parse } from "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/node_modules/@vue/compiler-sfc/dist/compiler-sfc.cjs.js";
import { parseVueRequest } from "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/node_modules/@vitejs/plugin-vue/dist/index.mjs";
var __vite_injected_original_import_meta_url5 = "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/build/plugins/vue-missing-style-guard-plugin.ts";
var EMPTY_STYLE_PREFIX = "\0vue-empty-style:";
var COMMON_ROOT = resolve2(dirname2(fileURLToPath4(__vite_injected_original_import_meta_url5)), "../..");
var WEBAPP_ROOT = resolve2(COMMON_ROOT, "..");
function resolveVueFilePath(filename) {
  const norm = filename.replace(/\\/g, "/");
  const commonMarker = "/common/";
  const commonIdx = norm.indexOf(commonMarker);
  if (commonIdx !== -1) {
    return resolve2(COMMON_ROOT, norm.slice(commonIdx + commonMarker.length));
  }
  const commonRootNorm = COMMON_ROOT.replace(/\\/g, "/");
  if (norm === commonRootNorm || norm.startsWith(`${commonRootNorm}/`)) {
    return filename;
  }
  if (norm.startsWith("/common/")) {
    return resolve2(COMMON_ROOT, norm.slice("/common/".length));
  }
  if (norm.startsWith("/view/")) {
    return resolve2(WEBAPP_ROOT, norm.slice(1));
  }
  if (norm.startsWith("/")) {
    const underWebapp = resolve2(WEBAPP_ROOT, norm.slice(1));
    if (fs2.existsSync(underWebapp)) {
      return underWebapp;
    }
    const underCommon = resolve2(COMMON_ROOT, norm.slice(1));
    if (fs2.existsSync(underCommon)) {
      return underCommon;
    }
    return underWebapp;
  }
  const candidate = resolve2(COMMON_ROOT, norm);
  if (fs2.existsSync(candidate)) {
    return candidate;
  }
  const webappCandidate = resolve2(WEBAPP_ROOT, norm);
  if (fs2.existsSync(webappCandidate)) {
    return webappCandidate;
  }
  return filename;
}
function createVueMissingStyleGuardPlugin() {
  return {
    name: "vue-missing-style-guard",
    enforce: "pre",
    resolveId(id) {
      const { filename, query } = parseVueRequest(id);
      if (!query.vue || query.type !== "style") {
        return null;
      }
      const filePath = resolveVueFilePath(filename);
      if (!/\.vue$/i.test(filePath) || !fs2.existsSync(filePath)) {
        return null;
      }
      const source = fs2.readFileSync(filePath, "utf-8");
      const { descriptor } = parse(source, { filename: filePath });
      const index = Number(query.index ?? 0);
      if (descriptor.styles[index]) {
        return null;
      }
      return `${EMPTY_STYLE_PREFIX}${filePath}:${index}`;
    },
    load(id) {
      if (!id.startsWith(EMPTY_STYLE_PREFIX)) {
        return null;
      }
      return "";
    }
  };
}

// build/plugins/hub-common-dev-plugin.ts
import fs3 from "node:fs";
import { resolve as resolve3 } from "node:path";
var COMMON_PREFIX = "/common/";
var LIB_PREFIX = "/lib/";
function normalizePosix(p) {
  return p.replace(/\\/g, "/");
}
function toViteFsUrl(absPath) {
  return `/@fs/${normalizePosix(absPath)}`;
}
function createHubCommonDevPlugin(commonRoot3) {
  const commonRootNorm = normalizePosix(resolve3(commonRoot3));
  const publicLibRoot = normalizePosix(resolve3(commonRoot3, "vue-ui/public/lib"));
  return {
    name: "hub-common-dev",
    enforce: "pre",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const raw = req.url ?? "";
        const pathOnly = raw.split("?")[0].split("#")[0];
        let abs = null;
        if (pathOnly.startsWith(COMMON_PREFIX)) {
          const rel = pathOnly.slice(COMMON_PREFIX.length);
          const candidate = normalizePosix(resolve3(commonRoot3, rel));
          if (candidate.startsWith(commonRootNorm)) {
            abs = candidate;
          }
        } else if (pathOnly.startsWith(LIB_PREFIX)) {
          const rel = pathOnly.slice(LIB_PREFIX.length);
          const candidate = normalizePosix(resolve3(publicLibRoot, rel));
          if (candidate.startsWith(publicLibRoot)) {
            abs = candidate;
          }
        }
        if (!abs || !fs3.existsSync(abs)) {
          next();
          return;
        }
        const suffix = raw.slice(pathOnly.length);
        req.url = `${toViteFsUrl(abs)}${suffix}`;
        next();
      });
    }
  };
}

// build/plugins/hub-common-import-rewrite-plugin.ts
import fs4 from "node:fs";
import { resolve as resolve4 } from "node:path";
import { parse as parseSfc } from "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/node_modules/@vue/compiler-sfc/dist/compiler-sfc.cjs.js";
var RELATIVE_COMMON = /\.\.\/[^'"]*?common\/(vue-ui|screen-runtime)\//;
var QUOTED_RELATIVE_COMMON = new RegExp(
  String.raw`(['"])([^'"]*?\.\./[^'"]*?common\/(vue-ui|screen-runtime)\/([^'"]*?))\1`,
  "g"
);
function hubPathFromMatch(commonRoot3, pkg, rest) {
  return resolve4(commonRoot3, pkg, rest).replace(/\\/g, "/");
}
function rewriteRelativeCommonPaths(source, commonRoot3) {
  return source.replace(
    QUOTED_RELATIVE_COMMON,
    (_full, quote, _path, pkg, rest) => {
      const hubPath = hubPathFromMatch(commonRoot3, pkg, rest);
      return `${quote}${hubPath}${quote}`;
    }
  );
}
function sfcBlocksForRewrite(descriptor) {
  const scripts = [descriptor.script, descriptor.scriptSetup].filter(
    (block) => block != null
  );
  return [...descriptor.styles, ...scripts];
}
function rewriteVueSfc(source, filename, commonRoot3) {
  const { descriptor } = parseSfc(source, { filename });
  let changed = false;
  let result = source;
  for (const block of sfcBlocksForRewrite(descriptor)) {
    const next = rewriteRelativeCommonPaths(block.content, commonRoot3);
    if (next !== block.content) {
      changed = true;
      result = result.replace(block.content, next);
    }
  }
  return changed ? result : null;
}
function createHubCommonImportRewritePlugin(commonRoot3) {
  return {
    name: "hub-common-import-rewrite",
    enforce: "pre",
    transform(code, id) {
      if (id.includes("node_modules")) {
        return null;
      }
      const cleanId = id.split("?")[0];
      if (/\.vue$/i.test(cleanId)) {
        if (!RELATIVE_COMMON.test(code)) {
          return null;
        }
        const rewritten2 = rewriteVueSfc(code, cleanId, commonRoot3);
        return rewritten2 ? { code: rewritten2, map: null } : null;
      }
      if (!/\.(scss|sass|css|ts|tsx|js|jsx|mjs|cjs)$/i.test(cleanId)) {
        return null;
      }
      if (!RELATIVE_COMMON.test(code)) {
        return null;
      }
      const rewritten = rewriteRelativeCommonPaths(code, commonRoot3);
      return rewritten !== code ? { code: rewritten, map: null } : null;
    },
    resolveId(source, importer) {
      if (!importer || !RELATIVE_COMMON.test(source)) {
        return null;
      }
      const match = source.replace(/\\/g, "/").match(/common\/(vue-ui|screen-runtime)\/(.+)$/);
      if (!match) {
        return null;
      }
      const abs = resolve4(commonRoot3, match[1], match[2]);
      if (fs4.existsSync(abs) || source.includes("*")) {
        return abs;
      }
      return null;
    }
  };
}

// build/vite-config/screen-vite-base.ts
var __vite_injected_original_import_meta_url6 = "file:///C:/Users/tay.dv_3si/Documents/fnc-app/financial-app/uk.vue/src/main/webapp/build/vite-config/screen-vite-base.ts";
var requireCjs = createRequire4(__vite_injected_original_import_meta_url6);
var { generateScreenAssetManifest } = requireCjs(
  resolve5(dirname3(fileURLToPath5(__vite_injected_original_import_meta_url6)), "../codegen/generate-screen-asset-manifest.cjs")
);
var { createScreenHtmlHeadLines } = requireCjs(
  resolve5(dirname3(fileURLToPath5(__vite_injected_original_import_meta_url6)), "../paths/screen-html-head.cjs")
);
var { springPortFor } = requireCjs(
  resolve5(dirname3(fileURLToPath5(__vite_injected_original_import_meta_url6)), "../config/webapp-ports.cjs")
);
var { getWebAppDef, webappRootForApp, screenModulesFor } = requireCjs(
  resolve5(dirname3(fileURLToPath5(__vite_injected_original_import_meta_url6)), "../config/webapps.cjs")
);
var { defaultDevPortForWebApp } = requireCjs(
  resolve5(dirname3(fileURLToPath5(__vite_injected_original_import_meta_url6)), "../screen-discovery/discover-screen-modules.cjs")
);
var { uiPublicDir, commonRoot: commonRoot2, commonNodeModules, viteCacheDir } = COMMON_PATHS;
var SCREEN_BUILD_EXTERNALS = /* @__PURE__ */ new Set([
  "@common/screen",
  "nts.uk.vue.web",
  "nts.uk.vue.web/style.css",
  "vue"
]);
var { uiSrcRoot, screenPackageRoot, commonBundleJs, commonBundleCss } = COMMON_PATHS;
function viteDevLogLevel() {
  if (process.env.UK_BUILD_VERBOSE === "1") {
    return "info";
  }
  if (process.env.UK_QUIET_STARTUP === "1") {
    return "error";
  }
  return "warn";
}
function isScreenBuildExternal(id) {
  if (SCREEN_BUILD_EXTERNALS.has(id)) {
    return true;
  }
  const normalized = id.replace(/\\/g, "/");
  if (normalized.includes("/dist-runtime/common.bundle")) {
    return true;
  }
  if (normalized.includes("/vue-ui/")) {
    return true;
  }
  const uiRoot = uiSrcRoot.replace(/\\/g, "/");
  const screenRoot = screenPackageRoot.replace(/\\/g, "/");
  if (normalized === uiRoot || normalized.startsWith(`${uiRoot}/`)) {
    return true;
  }
  if (normalized.startsWith(`${screenRoot}/`)) {
    if (normalized.includes("/.generated/") || normalized.includes("/dist/")) {
      return false;
    }
    return true;
  }
  if (normalized === commonBundleJs.replace(/\\/g, "/") || normalized === commonBundleCss.replace(/\\/g, "/")) {
    return true;
  }
  return false;
}
function isScreenProdBuild() {
  const ev = process.env.npm_lifecycle_event;
  return process.argv.includes("build") || ev === "build" || ev === "screen:build" || ev === "screen:build:all" || ev === "demo:build";
}
function createScreenProdImportMapPlugin(webAppId2) {
  const importMap = {
    imports: createScreenImportMapImports()
  };
  const headInject = [
    ...createScreenHtmlHeadLines(webAppId2),
    `<script type="importmap">
${JSON.stringify(importMap, null, 2)}
</script>`
  ].join("\n  ");
  return {
    name: "screen-prod-importmap",
    apply: "build",
    transformIndexHtml(html) {
      return html.replace("<head>", `<head>
  ${headInject}`);
    }
  };
}
function createFlattenScreenDistPlugin(modulePath2, screenIds, distRoot) {
  const key = modulePath2.replace(/\\/g, "/").replace(/\//g, "-");
  const nestedCandidates = [
    resolve5(distRoot, "common/screen-runtime/.generated", key),
    resolve5(distRoot, "screen-runtime/.generated", key)
  ];
  return {
    name: "flatten-screen-dist",
    apply: "build",
    closeBundle() {
      for (const screenId of screenIds) {
        const destDir = resolve5(distRoot, screenId);
        const dest = resolve5(destDir, "index.html");
        if (fs5.existsSync(dest)) {
          continue;
        }
        for (const nestedBase of nestedCandidates) {
          const nestedSrc = resolve5(nestedBase, screenId, "index.html");
          if (!fs5.existsSync(nestedSrc)) {
            continue;
          }
          fs5.mkdirSync(destDir, { recursive: true });
          fs5.renameSync(nestedSrc, dest);
          break;
        }
      }
      for (const nestedName of ["common", "screen-runtime"]) {
        const nestedDir = resolve5(distRoot, nestedName);
        if (fs5.existsSync(nestedDir)) {
          fs5.rmSync(nestedDir, { recursive: true, force: true });
        }
      }
    }
  };
}
function createRegenerateManifestPlugin() {
  return {
    name: "regenerate-screen-asset-manifest",
    apply: "build",
    closeBundle() {
      if (process.env.UK_DEFER_MANIFEST !== "1") {
        generateScreenAssetManifest();
      }
    }
  };
}
function gatewayHmrConfig(proxyPort) {
  if (!proxyPort) {
    return {};
  }
  const origin = `http://localhost:${proxyPort}`;
  if (process.env.UK_DISABLE_GATEWAY_HMR === "1") {
    return { hmr: false, origin };
  }
  return {
    origin,
    hmr: {
      host: "localhost",
      clientPort: Number(proxyPort)
    }
  };
}
function createIgnoreCommonBundleHmrPlugin() {
  return {
    name: "ignore-common-bundle-hmr",
    handleHotUpdate({ file }) {
      const norm = file.replace(/\\/g, "/");
      if (norm.includes("dist-runtime/common.bundle") || norm.includes("/screen-runtime/dist-runtime/") || norm.includes("/vue-ui/dist/")) {
        return [];
      }
    }
  };
}
function createProductViewRootResolvePlugin(webappRoot) {
  return {
    name: "product-view-root-resolve",
    apply: "build",
    enforce: "pre",
    resolveId(source) {
      const norm = source.replace(/\\/g, "/");
      if (!norm.startsWith("/view/")) {
        return null;
      }
      return resolve5(webappRoot, norm.slice(1));
    }
  };
}
function createViewRoutingPlugin(viewBase, modulePath2, defaultScreenId) {
  const normalizedModule = modulePath2.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  const legacyViewBase = `/view/${normalizedModule}/`;
  function matchViewBase(pathOnly) {
    if (pathOnly.startsWith(viewBase)) {
      return viewBase;
    }
    if (pathOnly.startsWith(legacyViewBase)) {
      return legacyViewBase;
    }
    return null;
  }
  return {
    name: "view-routing",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.headers["accept"] === "text/x-vite-ping") {
          res.writeHead(204);
          res.end();
          return;
        }
        const raw = req.url ?? "";
        const pathOnly = raw.split("?")[0].split("#")[0];
        const suffix = raw.slice(pathOnly.length);
        const matchedBase = matchViewBase(pathOnly);
        if (!matchedBase) {
          next();
          return;
        }
        const remainder = pathOnly.slice(matchedBase.length).replace(/\/$/, "");
        if (remainder.startsWith("@") || remainder.startsWith("__vite") || remainder.startsWith("node_modules/")) {
          next();
          return;
        }
        if (!remainder) {
          if (defaultScreenId) {
            res.writeHead(302, { Location: `${matchedBase}${defaultScreenId}/${suffix}` });
            res.end();
            return;
          }
          next();
          return;
        }
        const screen = remainder.split("/")[0];
        if (pathOnly === `${matchedBase}${screen}`) {
          res.writeHead(302, { Location: `${matchedBase}${screen}/${suffix}` });
          res.end();
          return;
        }
        if (remainder.includes(".")) {
          next();
          return;
        }
        req.url = `${toViteFsUrl(generatedHtmlEntry(modulePath2, screen))}${suffix}`;
        next();
      });
    }
  };
}
function listWebAppModulePaths(webAppId2) {
  return screenModulesFor(commonRoot2, webAppId2);
}
function createWebAppViteConfig(webAppId2) {
  const webappRoot = webappRootForApp(commonRoot2, webAppId2);
  const webappConfigDir = resolve5(commonRoot2, "config");
  const modulePaths = listWebAppModulePaths(webAppId2);
  if (modulePaths.length === 0) {
    throw new Error(`No ProgramsManager modules for webApp: ${webAppId2} \u2014 npm run uk -- sync`);
  }
  const vitePort = Number(process.env.SCREEN_VITE_PORT ?? defaultDevPortForWebApp(webAppId2));
  const springPort = springPortFor(webAppId2, "dev");
  const moduleCacheDir = resolve5(viteCacheDir, "screens", `webapp-${webAppId2}`);
  const viewPlugins = [];
  let screenCount = 0;
  for (const modulePath2 of modulePaths) {
    const moduleDef = resolveModuleDef(modulePath2, webappRoot);
    const moduleRoot = resolveModuleRoot(moduleDef.modulePath, webappRoot);
    const screenIds = discoverScreens(moduleRoot, moduleDef.modulePath);
    const htmlScreenIds = discoverHtmlScreens(moduleRoot, moduleDef.modulePath);
    const generatedRoot = moduleGeneratedDir(moduleDef.modulePath);
    const viewBase = viewBaseFor(moduleDef.modulePath, webAppId2);
    if (screenIds.length === 0) {
      continue;
    }
    screenCount += screenIds.length;
    syncEntryHtml(moduleDef.modulePath, htmlScreenIds, generatedRoot, {
      webAppId: webAppId2
    });
    viewPlugins.push(createViewRoutingPlugin(viewBase, moduleDef.modulePath, screenIds[0]));
  }
  if (screenCount === 0) {
    throw new Error(`No screens for webApp ${webAppId2} (${modulePaths.join(", ")})`);
  }
  const proxyPort = process.env.DEV_PROXY_PORT;
  return defineConfig(({ command }) => {
    const isDev = command === "serve";
    if (!isDev) {
      throw new Error("createWebAppViteConfig is dev-only \u2014 prod build uses createScreenViteConfig per module");
    }
    return {
      logLevel: viteDevLogLevel(),
      clearScreen: false,
      plugins: [
        createHubCommonImportRewritePlugin(commonRoot2),
        createVueMissingStyleGuardPlugin(),
        vue(),
        createScreenViewImportPlugin(),
        createScreenBeanVmPlugin(),
        createVmI18nTemplatePlugin(),
        ...viewPlugins,
        createHubCommonDevPlugin(commonRoot2),
        createIgnoreCommonBundleHmrPlugin()
      ],
      base: "/",
      root: webappRoot,
      envDir: commonRoot2,
      cacheDir: moduleCacheDir,
      publicDir: uiPublicDir,
      resolve: {
        preserveSymlinks: true,
        extensions: [...VITE_RESOLVE_EXTENSIONS],
        alias: createViteAliasesForDev(
          requireCjs("../paths/view-import-paths.cjs").createViewScreenViteAliases(commonRoot2)
        ),
        dedupe: ["vue"],
        modules: [commonNodeModules, "node_modules"]
      },
      optimizeDeps: {
        include: ["vue", "dayjs", "katex"],
        exclude: ["nts.uk.vue.web", "@common/screen"]
      },
      css: {
        preprocessorOptions: {
          scss: {
            silenceDeprecations: ["legacy-js-api"],
            loadPaths: [commonRoot2]
          }
        }
      },
      server: {
        host: true,
        port: vitePort,
        strictPort: true,
        fs: {
          allow: [commonRoot2, webappRoot, webappConfigDir]
        },
        watch: {
          ignored: [
            "**/.generated/**",
            "**/screen-runtime/dist/**",
            "**/screen-runtime/dist-runtime/**",
            "**/vue-ui/dist/**",
            "**/build/vite-config/**"
          ]
        },
        ...proxyPort ? gatewayHmrConfig(proxyPort) : {},
        proxy: {
          [webApiBaseFor(webAppId2)]: {
            target: `http://localhost:${springPort}`,
            changeOrigin: true
          }
        }
      }
    };
  });
}
function createScreenViteConfig(modulePath2) {
  const webappRoot = getWebappRootForModule(commonRoot2, modulePath2);
  const webAppId2 = resolveWebAppIdForModule(commonRoot2, modulePath2);
  const webappConfigDir = resolve5(commonRoot2, "config");
  const moduleDef = resolveModuleDef(modulePath2, webappRoot);
  const moduleRoot = resolveModuleRoot(moduleDef.modulePath, webappRoot);
  const generatedRoot = moduleGeneratedDir(moduleDef.modulePath);
  const distRoot = moduleDistDir(moduleDef.modulePath);
  const viewBase = viewBaseFor(moduleDef.modulePath, webAppId2);
  const screenIds = discoverScreens(moduleRoot, moduleDef.modulePath);
  const htmlScreenIds = discoverHtmlScreens(moduleRoot, moduleDef.modulePath);
  const vitePort = Number(process.env.SCREEN_VITE_PORT ?? moduleDef.devPort);
  const springPort = springPortFor(webAppId2, "dev");
  const proxyPort = process.env.DEV_PROXY_PORT;
  const moduleCacheKey = moduleDef.modulePath.replace(/\\/g, "/").replace(/\//g, "-");
  const moduleCacheDir = resolve5(viteCacheDir, "screens", moduleCacheKey);
  if (screenIds.length === 0) {
    throw new Error(
      `No screens found in ${moduleRoot} (expected webapp/view/.../{screenId}/index.vue + *.vm.ts)`
    );
  }
  const prodBuild = isScreenProdBuild();
  syncEntryHtml(moduleDef.modulePath, htmlScreenIds, generatedRoot, {
    prodBuild,
    webAppId: prodBuild ? void 0 : webAppId2
  });
  const pageInputs = Object.fromEntries(
    htmlScreenIds.map((screenId) => [
      screenId,
      resolve5(generatedRoot, screenId, "index.html")
    ])
  );
  return defineConfig(({ command }) => {
    const isDev = command === "serve";
    return {
      logLevel: isDev ? viteDevLogLevel() : process.env.UK_BUILD_VERBOSE === "1" ? "info" : "warn",
      clearScreen: false,
      plugins: [
        createHubCommonImportRewritePlugin(commonRoot2),
        createVueMissingStyleGuardPlugin(),
        vue(),
        createScreenViewImportPlugin(),
        createScreenBeanVmPlugin(),
        createVmI18nTemplatePlugin(),
        ...isDev ? [
          createViewRoutingPlugin(viewBase, moduleDef.modulePath, screenIds[0]),
          createHubCommonDevPlugin(commonRoot2),
          createIgnoreCommonBundleHmrPlugin()
        ] : [
          createProductViewRootResolvePlugin(webappRoot),
          createScreenProdImportMapPlugin(webAppId2),
          createFlattenScreenDistPlugin(moduleDef.modulePath, htmlScreenIds, distRoot),
          createRegenerateManifestPlugin()
        ]
      ],
      base: isDev ? "/" : viewBase,
      root: isDev ? webappRoot : commonRoot2,
      // .env / optimizeDeps theo common (tránh lấy ~/.node_modules ở thư mục cha webapp)
      envDir: commonRoot2,
      cacheDir: moduleCacheDir,
      publicDir: uiPublicDir,
      resolve: {
        preserveSymlinks: true,
        extensions: [...VITE_RESOLVE_EXTENSIONS],
        alias: isDev ? createViteAliasesForDev(
          requireCjs("../paths/view-import-paths.cjs").createViewScreenViteAliases(commonRoot2)
        ) : createViteAliasesForProdBuild(
          requireCjs("../paths/view-import-paths.cjs").createViewScreenViteAliases(commonRoot2)
        ),
        dedupe: ["vue"],
        modules: [commonNodeModules, "node_modules"]
      },
      optimizeDeps: {
        include: ["vue", "dayjs", "katex"],
        exclude: isDev ? ["nts.uk.vue.web", "@common/screen"] : []
      },
      css: {
        preprocessorOptions: {
          scss: {
            silenceDeprecations: ["legacy-js-api"],
            loadPaths: [commonRoot2]
          }
        }
      },
      build: {
        outDir: distRoot,
        emptyOutDir: true,
        copyPublicDir: false,
        sourcemap: false,
        reportCompressedSize: false,
        cssMinify: true,
        modulePreload: false,
        rollupOptions: {
          input: pageInputs,
          ...isDev ? {} : {
            external: isScreenBuildExternal
          }
        }
      },
      server: {
        host: true,
        port: vitePort,
        strictPort: true,
        fs: {
          allow: [commonRoot2, webappRoot, webappConfigDir]
        },
        watch: {
          ignored: [
            "**/.generated/**",
            "**/screen-runtime/dist/**",
            "**/screen-runtime/dist-runtime/**",
            "**/vue-ui/dist/**",
            "**/build/vite-config/**"
          ]
        },
        ...proxyPort ? gatewayHmrConfig(proxyPort) : {},
        proxy: {
          [webApiBaseFor(webAppId2)]: {
            target: `http://localhost:${springPort}`,
            changeOrigin: true
          }
        }
      }
    };
  });
}

// build/vite-config/vite-screen-config.ts
var _a;
var webAppId = (_a = process.env.UK_WEBAPP) == null ? void 0 : _a.trim();
var _a2;
var modulePath = (_a2 = process.env.SCREEN_MODULE) == null ? void 0 : _a2.trim();
var viteConfig = process.env.UK_VITE_WEBAPP === "1" && webAppId ? createWebAppViteConfig(webAppId) : modulePath ? createScreenViteConfig(modulePath) : (() => {
  throw new Error(
    "SCREEN_MODULE (e.g. ffr/001) or UK_VITE_WEBAPP=1 + UK_WEBAPP (fn|com|at) is required"
  );
})();
var vite_screen_config_default = viteConfig;
export {
  vite_screen_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiYnVpbGQvcGx1Z2lucy9zY3JlZW4tYmVhbi12bS10cmFuc2Zvcm0uY2pzIiwgImJ1aWxkL2NvZGVnZW4vdHJhbnNmb3JtLXNjcmVlbi1iZWFuLXZtLmNqcyIsICJidWlsZC92aXRlLWNvbmZpZy9zY3JlZW4tdml0ZS1iYXNlLnRzIiwgImJ1aWxkL3NjcmVlbi1kaXNjb3ZlcnkvZGlzY292ZXItc2NyZWVucy50cyIsICJidWlsZC9zY3JlZW4tZGlzY292ZXJ5L3NjcmVlbi1uYW1pbmcudHMiLCAidnVlLXVpL3NyYy9yZXF1ZXN0L3F1ZXJ5LXN0cmluZy50cyIsICJ2dWUtdWkvc3JjL3JlcXVlc3QvbG9jYXRvci50cyIsICJzY3JlZW4tcnVudGltZS9zcmMvdXJsL2FwcC1jb25maWcudHMiLCAic2NyZWVuLXJ1bnRpbWUvc3JjL3VybC92aWV3LXJvdXRpbmcudHMiLCAiYnVpbGQvc2NyZWVuLWRpc2NvdmVyeS9kaXNjb3Zlci1tb2R1bGVzLnRzIiwgImJ1aWxkL3NjcmVlbi1kaXNjb3Zlcnkvc2NyZWVuLW1vZHVsZXMudHMiLCAiYnVpbGQvcGF0aHMvY29tbW9uLXBhdGhzLnRzIiwgImJ1aWxkL3BsdWdpbnMvc2NyZWVuLWJlYW4tdm0tcGx1Z2luLnRzIiwgImJ1aWxkL3BsdWdpbnMvc2NyZWVuLXZpZXctaW1wb3J0LXBsdWdpbi50cyIsICJidWlsZC9wbHVnaW5zL3ZtLWkxOG4tdGVtcGxhdGUtcGx1Z2luLnRzIiwgImJ1aWxkL3BsdWdpbnMvdnVlLW1pc3Npbmctc3R5bGUtZ3VhcmQtcGx1Z2luLnRzIiwgImJ1aWxkL3BsdWdpbnMvaHViLWNvbW1vbi1kZXYtcGx1Z2luLnRzIiwgImJ1aWxkL3BsdWdpbnMvaHViLWNvbW1vbi1pbXBvcnQtcmV3cml0ZS1wbHVnaW4udHMiLCAiYnVpbGQvdml0ZS1jb25maWcvdml0ZS1zY3JlZW4tY29uZmlnLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxccGx1Z2luc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxccGx1Z2luc1xcXFxzY3JlZW4tYmVhbi12bS10cmFuc2Zvcm0uY2pzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy90YXkuZHZfM3NpL0RvY3VtZW50cy9mbmMtYXBwL2ZpbmFuY2lhbC1hcHAvdWsudnVlL3NyYy9tYWluL3dlYmFwcC9idWlsZC9wbHVnaW5zL3NjcmVlbi1iZWFuLXZtLXRyYW5zZm9ybS5janNcIjsvLyBAdHMtY2hlY2tcbi8qKlxuICogKi52bS50cyBjXHUwMEYzIEBCZWFuIFx1MjAxNCBpbmplY3QgbWFya1NjcmVlblZtSHRtbEVudHJ5KGltcG9ydC5tZXRhLnVybCkgdHJcdTAxQjBcdTFFREJjIGNsYXNzXG4gKiBcdTAxMTFcdTFFQzMgYXV0by1ib290c3RyYXAgbmhcdTFFQURuIFx1MDExMVx1MDBGQW5nIGVudHJ5IEhUTUwgKGdldE1vZGVsIHNhdSBAQmVhbiBldmFsdWF0ZSkuXG4gKi9cblxuLyoqIEBwYXJhbSB7c3RyaW5nfSBjb2RlICovXG5mdW5jdGlvbiB0cmFuc2Zvcm1TY3JlZW5CZWFuVm0oY29kZSkge1xuICAgIGlmICghL0BCZWFuXFxzKlxcKC8udGVzdChjb2RlKSkge1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgaWYgKGNvZGUuaW5jbHVkZXMoJ21hcmtTY3JlZW5WbUh0bWxFbnRyeScpKSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIGNvbnN0IGxpbmVzID0gY29kZS5zcGxpdCgnXFxuJyk7XG4gICAgbGV0IGluc2VydEF0ID0gMDtcbiAgICBsZXQgbGFzdEltcG9ydExpbmUgPSAwO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsaW5lcy5sZW5ndGg7IGkrKykge1xuICAgICAgICBjb25zdCB0cmltbWVkID0gbGluZXNbaV0udHJpbSgpO1xuICAgICAgICBpZiAodHJpbW1lZC5zdGFydHNXaXRoKCdpbXBvcnQgJykgfHwgdHJpbW1lZC5zdGFydHNXaXRoKCd9IGZyb20gJykpIHtcbiAgICAgICAgICAgIGxhc3RJbXBvcnRMaW5lID0gaSArIDE7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHRyaW1tZWQuc3RhcnRzV2l0aCgnQEJlYW4nKSB8fCAvXFxiZXhwb3J0XFxzKyhkZWZhdWx0XFxzKyk/Y2xhc3NcXGIvLnRlc3QodHJpbW1lZCkpIHtcbiAgICAgICAgICAgIGluc2VydEF0ID0gbGFzdEltcG9ydExpbmU7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGluamVjdGlvbiA9IFtcbiAgICAgICAgXCJpbXBvcnQgeyBtYXJrU2NyZWVuVm1IdG1sRW50cnkgfSBmcm9tICdAY29tbW9uL3NjcmVlbic7XCIsXG4gICAgICAgICdtYXJrU2NyZWVuVm1IdG1sRW50cnkoaW1wb3J0Lm1ldGEudXJsKTsnLFxuICAgICAgICAnJyxcbiAgICBdO1xuXG4gICAgbGluZXMuc3BsaWNlKGluc2VydEF0LCAwLCAuLi5pbmplY3Rpb24pO1xuICAgIHJldHVybiBsaW5lcy5qb2luKCdcXG4nKTtcbn1cblxubW9kdWxlLmV4cG9ydHMgPSB7IHRyYW5zZm9ybVNjcmVlbkJlYW5WbSB9O1xuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx0YXkuZHZfM3NpXFxcXERvY3VtZW50c1xcXFxmbmMtYXBwXFxcXGZpbmFuY2lhbC1hcHBcXFxcdWsudnVlXFxcXHNyY1xcXFxtYWluXFxcXHdlYmFwcFxcXFxidWlsZFxcXFxjb2RlZ2VuXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx0YXkuZHZfM3NpXFxcXERvY3VtZW50c1xcXFxmbmMtYXBwXFxcXGZpbmFuY2lhbC1hcHBcXFxcdWsudnVlXFxcXHNyY1xcXFxtYWluXFxcXHdlYmFwcFxcXFxidWlsZFxcXFxjb2RlZ2VuXFxcXHRyYW5zZm9ybS1zY3JlZW4tYmVhbi12bS5janNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L1VzZXJzL3RheS5kdl8zc2kvRG9jdW1lbnRzL2ZuYy1hcHAvZmluYW5jaWFsLWFwcC91ay52dWUvc3JjL21haW4vd2ViYXBwL2J1aWxkL2NvZGVnZW4vdHJhbnNmb3JtLXNjcmVlbi1iZWFuLXZtLmNqc1wiOy8vIEB0cy1jaGVja1xuLyoqXG4gKiB1ay1idWlsZCBcdTIwMTQgdHJhbnNmb3JtIGNobyAqLnZtLnRzXG4gKiBUXHUxRUYxIGdcdTFFQUZuIGBleHBvcnQgY29uc3Qgdm1gIGNobyBTY3JlZW5Nb2RlbCBjXHUwMEYzIEBCZWFuIChraFx1MDBGNG5nIHZpXHUxRUJGdCB0cm9uZyBzb3VyY2UpXG4gKi9cbmNvbnN0IHsgdHJhbnNmb3JtU2NyZWVuQmVhblZtIH0gPSByZXF1aXJlKCcuLi9wbHVnaW5zL3NjcmVlbi1iZWFuLXZtLXRyYW5zZm9ybS5janMnKTtcblxubW9kdWxlLmV4cG9ydHMgPSB7IHRyYW5zZm9ybVNjcmVlbkJlYW5WbSB9O1xuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx0YXkuZHZfM3NpXFxcXERvY3VtZW50c1xcXFxmbmMtYXBwXFxcXGZpbmFuY2lhbC1hcHBcXFxcdWsudnVlXFxcXHNyY1xcXFxtYWluXFxcXHdlYmFwcFxcXFxidWlsZFxcXFx2aXRlLWNvbmZpZ1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxcdml0ZS1jb25maWdcXFxcc2NyZWVuLXZpdGUtYmFzZS50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvdGF5LmR2XzNzaS9Eb2N1bWVudHMvZm5jLWFwcC9maW5hbmNpYWwtYXBwL3VrLnZ1ZS9zcmMvbWFpbi93ZWJhcHAvYnVpbGQvdml0ZS1jb25maWcvc2NyZWVuLXZpdGUtYmFzZS50c1wiOy8vLyA8cmVmZXJlbmNlIHR5cGVzPVwibm9kZVwiIC8+XG4vKipcbiAqIFZpdGUgZGV2L2J1aWxkIFx1MjAxNCBxdXkgXHUwMUIwXHUxRURCYyBwYXRoIHhlbSBidWlsZC9wYXRocy9kZXYtdXJscy50cy5cbiAqXG4gKiBkZXY6ICBiYXNlPS8gIFx1MjE5MiBhc3NldHMgbFx1MDBFMCAvY29tbW9uLy4uLiwgL3ZpZXcvLi4uIChraFx1MDBGNG5nIGdcdTFFQUZuIHZpZXdCYXNlKVxuICogcHJvZDogYmFzZT12aWV3QmFzZSBcdTIxOTIgYnVpbGQgb3V0cHV0XG4gKi9cbmltcG9ydCBmcyBmcm9tICdub2RlOmZzJztcbmltcG9ydCB7IGNyZWF0ZVJlcXVpcmUgfSBmcm9tICdub2RlOm1vZHVsZSc7XG5pbXBvcnQgeyBmaWxlVVJMVG9QYXRoIH0gZnJvbSAnbm9kZTp1cmwnO1xuaW1wb3J0IHsgcmVzb2x2ZSwgZGlybmFtZSB9IGZyb20gJ25vZGU6cGF0aCc7XG5pbXBvcnQgdHlwZSB7IFBsdWdpbiwgVXNlckNvbmZpZ0V4cG9ydCB9IGZyb20gJ3ZpdGUnO1xuaW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSc7XG5pbXBvcnQgdnVlIGZyb20gJ0B2aXRlanMvcGx1Z2luLXZ1ZSc7XG5pbXBvcnQgeyBkaXNjb3ZlclNjcmVlbnMsIGRpc2NvdmVySHRtbFNjcmVlbnMsIHN5bmNFbnRyeUh0bWwgfSBmcm9tICcuLi9zY3JlZW4tZGlzY292ZXJ5L2Rpc2NvdmVyLXNjcmVlbnMnO1xuaW1wb3J0IHtcbiAgICBERUZBVUxUX1dFQl9BUFBfSUQsXG4gICAgdmlld0Jhc2VGb3IsXG4gICAgd2ViQXBpQmFzZUZvcixcbiAgICB0eXBlIFdlYkFwcElkLFxufSBmcm9tICcuLi8uLi9zY3JlZW4tcnVudGltZS9zcmMvdXJsL3ZpZXctcm91dGluZyc7XG5pbXBvcnQge1xuICAgIGdldFdlYmFwcFJvb3RGb3JNb2R1bGUsXG4gICAgcmVzb2x2ZVdlYkFwcElkRm9yTW9kdWxlLFxuICAgIHJlc29sdmVNb2R1bGVEZWYsXG4gICAgcmVzb2x2ZU1vZHVsZVJvb3QsXG59IGZyb20gJy4uL3NjcmVlbi1kaXNjb3Zlcnkvc2NyZWVuLW1vZHVsZXMnO1xuaW1wb3J0IHtcbiAgICBjcmVhdGVTY3JlZW5JbXBvcnRNYXBJbXBvcnRzLFxuICAgIGNyZWF0ZVZpdGVBbGlhc2VzRm9yRGV2LFxuICAgIGNyZWF0ZVZpdGVBbGlhc2VzRm9yUHJvZEJ1aWxkLFxuICAgIG1vZHVsZURpc3REaXIsXG4gICAgbW9kdWxlR2VuZXJhdGVkRGlyLFxuICAgIGdlbmVyYXRlZEh0bWxFbnRyeSxcbiAgICBDT01NT05fUEFUSFMsXG4gICAgVklURV9SRVNPTFZFX0VYVEVOU0lPTlMsXG59IGZyb20gJy4uL3BhdGhzL2NvbW1vbi1wYXRocyc7XG5pbXBvcnQgeyBjcmVhdGVTY3JlZW5CZWFuVm1QbHVnaW4gfSBmcm9tICcuLi9wbHVnaW5zL3NjcmVlbi1iZWFuLXZtLXBsdWdpbic7XG5pbXBvcnQgeyBjcmVhdGVTY3JlZW5WaWV3SW1wb3J0UGx1Z2luIH0gZnJvbSAnLi4vcGx1Z2lucy9zY3JlZW4tdmlldy1pbXBvcnQtcGx1Z2luJztcbmltcG9ydCB7IGNyZWF0ZVZtSTE4blRlbXBsYXRlUGx1Z2luIH0gZnJvbSAnLi4vcGx1Z2lucy92bS1pMThuLXRlbXBsYXRlLXBsdWdpbic7XG5pbXBvcnQgeyBjcmVhdGVWdWVNaXNzaW5nU3R5bGVHdWFyZFBsdWdpbiB9IGZyb20gJy4uL3BsdWdpbnMvdnVlLW1pc3Npbmctc3R5bGUtZ3VhcmQtcGx1Z2luJztcbmltcG9ydCB7IGNyZWF0ZUh1YkNvbW1vbkRldlBsdWdpbiwgdG9WaXRlRnNVcmwgfSBmcm9tICcuLi9wbHVnaW5zL2h1Yi1jb21tb24tZGV2LXBsdWdpbic7XG5pbXBvcnQgeyBjcmVhdGVIdWJDb21tb25JbXBvcnRSZXdyaXRlUGx1Z2luIH0gZnJvbSAnLi4vcGx1Z2lucy9odWItY29tbW9uLWltcG9ydC1yZXdyaXRlLXBsdWdpbic7XG5cbmNvbnN0IHJlcXVpcmVDanMgPSBjcmVhdGVSZXF1aXJlKGltcG9ydC5tZXRhLnVybCk7XG5jb25zdCB7IGdlbmVyYXRlU2NyZWVuQXNzZXRNYW5pZmVzdCB9ID0gcmVxdWlyZUNqcyhcbiAgICByZXNvbHZlKGRpcm5hbWUoZmlsZVVSTFRvUGF0aChpbXBvcnQubWV0YS51cmwpKSwgJy4uL2NvZGVnZW4vZ2VuZXJhdGUtc2NyZWVuLWFzc2V0LW1hbmlmZXN0LmNqcycpLFxuKSBhcyB7IGdlbmVyYXRlU2NyZWVuQXNzZXRNYW5pZmVzdDogKCkgPT4geyB3cml0dGVuOiBudW1iZXIgfSB9O1xuY29uc3QgeyBjcmVhdGVTY3JlZW5IdG1sSGVhZExpbmVzIH0gPSByZXF1aXJlQ2pzKFxuICAgIHJlc29sdmUoZGlybmFtZShmaWxlVVJMVG9QYXRoKGltcG9ydC5tZXRhLnVybCkpLCAnLi4vcGF0aHMvc2NyZWVuLWh0bWwtaGVhZC5janMnKSxcbikgYXMgeyBjcmVhdGVTY3JlZW5IdG1sSGVhZExpbmVzOiAoYXBwSWQ/OiBzdHJpbmcpID0+IHN0cmluZ1tdIH07XG5jb25zdCB7IHNwcmluZ1BvcnRGb3IgfSA9IHJlcXVpcmVDanMoXG4gICAgcmVzb2x2ZShkaXJuYW1lKGZpbGVVUkxUb1BhdGgoaW1wb3J0Lm1ldGEudXJsKSksICcuLi9jb25maWcvd2ViYXBwLXBvcnRzLmNqcycpLFxuKSBhcyB7IHNwcmluZ1BvcnRGb3I6ICh3ZWJBcHBJZDogc3RyaW5nLCBwcm9maWxlPzogc3RyaW5nKSA9PiBudW1iZXIgfTtcbmNvbnN0IHsgZ2V0V2ViQXBwRGVmLCB3ZWJhcHBSb290Rm9yQXBwLCBzY3JlZW5Nb2R1bGVzRm9yIH0gPSByZXF1aXJlQ2pzKFxuICAgIHJlc29sdmUoZGlybmFtZShmaWxlVVJMVG9QYXRoKGltcG9ydC5tZXRhLnVybCkpLCAnLi4vY29uZmlnL3dlYmFwcHMuY2pzJyksXG4pIGFzIHtcbiAgICBnZXRXZWJBcHBEZWY6IChjb21tb25Sb290OiBzdHJpbmcsIHdlYkFwcElkOiBzdHJpbmcpID0+IG9iamVjdDtcbiAgICB3ZWJhcHBSb290Rm9yQXBwOiAoY29tbW9uUm9vdDogc3RyaW5nLCB3ZWJBcHBJZDogc3RyaW5nKSA9PiBzdHJpbmc7XG4gICAgc2NyZWVuTW9kdWxlc0ZvcjogKGNvbW1vblJvb3Q6IHN0cmluZywgd2ViQXBwSWQ6IHN0cmluZykgPT4gc3RyaW5nW107XG59O1xuY29uc3QgeyBkZWZhdWx0RGV2UG9ydEZvcldlYkFwcCB9ID0gcmVxdWlyZUNqcyhcbiAgICByZXNvbHZlKGRpcm5hbWUoZmlsZVVSTFRvUGF0aChpbXBvcnQubWV0YS51cmwpKSwgJy4uL3NjcmVlbi1kaXNjb3ZlcnkvZGlzY292ZXItc2NyZWVuLW1vZHVsZXMuY2pzJyksXG4pIGFzIHsgZGVmYXVsdERldlBvcnRGb3JXZWJBcHA6ICh3ZWJBcHBJZDogc3RyaW5nKSA9PiBudW1iZXIgfTtcblxuY29uc3QgeyB1aVB1YmxpY0RpciwgY29tbW9uUm9vdCwgY29tbW9uTm9kZU1vZHVsZXMsIHZpdGVDYWNoZURpciB9ID0gQ09NTU9OX1BBVEhTO1xuXG5jb25zdCBTQ1JFRU5fQlVJTERfRVhURVJOQUxTID0gbmV3IFNldChbXG4gICAgJ0Bjb21tb24vc2NyZWVuJyxcbiAgICAnbnRzLnVrLnZ1ZS53ZWInLFxuICAgICdudHMudWsudnVlLndlYi9zdHlsZS5jc3MnLFxuICAgICd2dWUnLFxuXSk7XG5cbmNvbnN0IHsgdWlTcmNSb290LCBzY3JlZW5QYWNrYWdlUm9vdCwgY29tbW9uQnVuZGxlSnMsIGNvbW1vbkJ1bmRsZUNzcyB9ID0gQ09NTU9OX1BBVEhTO1xuXG5mdW5jdGlvbiB2aXRlRGV2TG9nTGV2ZWwoKTogJ2luZm8nIHwgJ3dhcm4nIHwgJ2Vycm9yJyB7XG4gICAgaWYgKHByb2Nlc3MuZW52LlVLX0JVSUxEX1ZFUkJPU0UgPT09ICcxJykge1xuICAgICAgICByZXR1cm4gJ2luZm8nO1xuICAgIH1cbiAgICBpZiAocHJvY2Vzcy5lbnYuVUtfUVVJRVRfU1RBUlRVUCA9PT0gJzEnKSB7XG4gICAgICAgIHJldHVybiAnZXJyb3InO1xuICAgIH1cbiAgICByZXR1cm4gJ3dhcm4nO1xufVxuXG4vKiogQnVpbGQgcHJvZCBtXHUwMEUwbiBoXHUwMEVDbmggXHUyMDE0IGNvbW1vbiAvIFVJIHF1YSBpbXBvcnQgbWFwLCBjaFx1MUVDOSBidW5kbGUgZFx1MDFCMFx1MUVEQmkgdmlldyAqL1xuZnVuY3Rpb24gaXNTY3JlZW5CdWlsZEV4dGVybmFsKGlkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAoU0NSRUVOX0JVSUxEX0VYVEVSTkFMUy5oYXMoaWQpKSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICBjb25zdCBub3JtYWxpemVkID0gaWQucmVwbGFjZSgvXFxcXC9nLCAnLycpO1xuICAgIGlmIChub3JtYWxpemVkLmluY2x1ZGVzKCcvZGlzdC1ydW50aW1lL2NvbW1vbi5idW5kbGUnKSkge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKG5vcm1hbGl6ZWQuaW5jbHVkZXMoJy92dWUtdWkvJykpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIGNvbnN0IHVpUm9vdCA9IHVpU3JjUm9vdC5yZXBsYWNlKC9cXFxcL2csICcvJyk7XG4gICAgY29uc3Qgc2NyZWVuUm9vdCA9IHNjcmVlblBhY2thZ2VSb290LnJlcGxhY2UoL1xcXFwvZywgJy8nKTtcbiAgICBpZiAobm9ybWFsaXplZCA9PT0gdWlSb290IHx8IG5vcm1hbGl6ZWQuc3RhcnRzV2l0aChgJHt1aVJvb3R9L2ApKSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICBpZiAobm9ybWFsaXplZC5zdGFydHNXaXRoKGAke3NjcmVlblJvb3R9L2ApKSB7XG4gICAgICAgIGlmIChub3JtYWxpemVkLmluY2x1ZGVzKCcvLmdlbmVyYXRlZC8nKSB8fCBub3JtYWxpemVkLmluY2x1ZGVzKCcvZGlzdC8nKSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICBpZiAobm9ybWFsaXplZCA9PT0gY29tbW9uQnVuZGxlSnMucmVwbGFjZSgvXFxcXC9nLCAnLycpIHx8IG5vcm1hbGl6ZWQgPT09IGNvbW1vbkJ1bmRsZUNzcy5yZXBsYWNlKC9cXFxcL2csICcvJykpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNTY3JlZW5Qcm9kQnVpbGQoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZXYgPSBwcm9jZXNzLmVudi5ucG1fbGlmZWN5Y2xlX2V2ZW50O1xuICAgIHJldHVybiBwcm9jZXNzLmFyZ3YuaW5jbHVkZXMoJ2J1aWxkJylcbiAgICAgICAgfHwgZXYgPT09ICdidWlsZCdcbiAgICAgICAgfHwgZXYgPT09ICdzY3JlZW46YnVpbGQnXG4gICAgICAgIHx8IGV2ID09PSAnc2NyZWVuOmJ1aWxkOmFsbCdcbiAgICAgICAgfHwgZXYgPT09ICdkZW1vOmJ1aWxkJztcbn1cblxuLyoqIEhUTUwgcHJvZCBcdTIwMTQgaW1wb3J0IG1hcCArIGNvbW1vbi5idW5kbGUuY3NzIChWaXRlIGJ1aWxkIGJcdTFFQ0YgbGluayBjaFx1MDFCMGEgeFx1MUVFRCBsXHUwMEZEIG5cdTAwRUFuIGluamVjdCB0XHUwMUIwXHUxRUREbmcgbWluaCkgKi9cbmZ1bmN0aW9uIGNyZWF0ZVNjcmVlblByb2RJbXBvcnRNYXBQbHVnaW4od2ViQXBwSWQ6IHN0cmluZyk6IFBsdWdpbiB7XG4gICAgY29uc3QgaW1wb3J0TWFwID0ge1xuICAgICAgICBpbXBvcnRzOiBjcmVhdGVTY3JlZW5JbXBvcnRNYXBJbXBvcnRzKCksXG4gICAgfTtcbiAgICBjb25zdCBoZWFkSW5qZWN0ID0gW1xuICAgICAgICAuLi5jcmVhdGVTY3JlZW5IdG1sSGVhZExpbmVzKHdlYkFwcElkKSxcbiAgICAgICAgYDxzY3JpcHQgdHlwZT1cImltcG9ydG1hcFwiPlxcbiR7SlNPTi5zdHJpbmdpZnkoaW1wb3J0TWFwLCBudWxsLCAyKX1cXG48L3NjcmlwdD5gLFxuICAgIF0uam9pbignXFxuICAnKTtcblxuICAgIHJldHVybiB7XG4gICAgICAgIG5hbWU6ICdzY3JlZW4tcHJvZC1pbXBvcnRtYXAnLFxuICAgICAgICBhcHBseTogJ2J1aWxkJyxcbiAgICAgICAgdHJhbnNmb3JtSW5kZXhIdG1sKGh0bWwpIHtcbiAgICAgICAgICAgIHJldHVybiBodG1sLnJlcGxhY2UoJzxoZWFkPicsIGA8aGVhZD5cXG4gICR7aGVhZEluamVjdH1gKTtcbiAgICAgICAgfSxcbiAgICB9O1xufVxuXG4vKipcbiAqIFNhdSBwcm9kIGJ1aWxkIFx1MjAxNCBcdTAxMTFcdTFFQTNtIGJcdTFFQTNvIEhUTUwgXHUxRURGIGRpc3Qve21vZHVsZX0ve3NjcmVlbklkfS9pbmRleC5odG1sLlxuICogRGV2IGVudHJ5IHRyXHUwMEVBbiBodWIgXHUyMTkyIFZpdGUgdGhcdTAxQjBcdTFFRERuZyBvdXRwdXQgcGhcdTFFQjNuZzsgbGVnYWN5IGp1bmN0aW9uIFx1MjE5MiBuZXN0ZWQgY29tbW9uL3NjcmVlbi1ydW50aW1lLy5nZW5lcmF0ZWQvLlxuICovXG5mdW5jdGlvbiBjcmVhdGVGbGF0dGVuU2NyZWVuRGlzdFBsdWdpbihcbiAgICBtb2R1bGVQYXRoOiBzdHJpbmcsXG4gICAgc2NyZWVuSWRzOiBzdHJpbmdbXSxcbiAgICBkaXN0Um9vdDogc3RyaW5nLFxuKTogUGx1Z2luIHtcbiAgICBjb25zdCBrZXkgPSBtb2R1bGVQYXRoLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5yZXBsYWNlKC9cXC8vZywgJy0nKTtcbiAgICBjb25zdCBuZXN0ZWRDYW5kaWRhdGVzID0gW1xuICAgICAgICByZXNvbHZlKGRpc3RSb290LCAnY29tbW9uL3NjcmVlbi1ydW50aW1lLy5nZW5lcmF0ZWQnLCBrZXkpLFxuICAgICAgICByZXNvbHZlKGRpc3RSb290LCAnc2NyZWVuLXJ1bnRpbWUvLmdlbmVyYXRlZCcsIGtleSksXG4gICAgXTtcblxuICAgIHJldHVybiB7XG4gICAgICAgIG5hbWU6ICdmbGF0dGVuLXNjcmVlbi1kaXN0JyxcbiAgICAgICAgYXBwbHk6ICdidWlsZCcsXG4gICAgICAgIGNsb3NlQnVuZGxlKCkge1xuICAgICAgICAgICAgZm9yIChjb25zdCBzY3JlZW5JZCBvZiBzY3JlZW5JZHMpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBkZXN0RGlyID0gcmVzb2x2ZShkaXN0Um9vdCwgc2NyZWVuSWQpO1xuICAgICAgICAgICAgICAgIGNvbnN0IGRlc3QgPSByZXNvbHZlKGRlc3REaXIsICdpbmRleC5odG1sJyk7XG4gICAgICAgICAgICAgICAgaWYgKGZzLmV4aXN0c1N5bmMoZGVzdCkpIHtcbiAgICAgICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGZvciAoY29uc3QgbmVzdGVkQmFzZSBvZiBuZXN0ZWRDYW5kaWRhdGVzKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG5lc3RlZFNyYyA9IHJlc29sdmUobmVzdGVkQmFzZSwgc2NyZWVuSWQsICdpbmRleC5odG1sJyk7XG4gICAgICAgICAgICAgICAgICAgIGlmICghZnMuZXhpc3RzU3luYyhuZXN0ZWRTcmMpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBmcy5ta2RpclN5bmMoZGVzdERpciwgeyByZWN1cnNpdmU6IHRydWUgfSk7XG4gICAgICAgICAgICAgICAgICAgIGZzLnJlbmFtZVN5bmMobmVzdGVkU3JjLCBkZXN0KTtcbiAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZm9yIChjb25zdCBuZXN0ZWROYW1lIG9mIFsnY29tbW9uJywgJ3NjcmVlbi1ydW50aW1lJ10gYXMgY29uc3QpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBuZXN0ZWREaXIgPSByZXNvbHZlKGRpc3RSb290LCBuZXN0ZWROYW1lKTtcbiAgICAgICAgICAgICAgICBpZiAoZnMuZXhpc3RzU3luYyhuZXN0ZWREaXIpKSB7XG4gICAgICAgICAgICAgICAgICAgIGZzLnJtU3luYyhuZXN0ZWREaXIsIHsgcmVjdXJzaXZlOiB0cnVlLCBmb3JjZTogdHJ1ZSB9KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgfTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlUmVnZW5lcmF0ZU1hbmlmZXN0UGx1Z2luKCk6IFBsdWdpbiB7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgbmFtZTogJ3JlZ2VuZXJhdGUtc2NyZWVuLWFzc2V0LW1hbmlmZXN0JyxcbiAgICAgICAgYXBwbHk6ICdidWlsZCcsXG4gICAgICAgIGNsb3NlQnVuZGxlKCkge1xuICAgICAgICAgICAgaWYgKHByb2Nlc3MuZW52LlVLX0RFRkVSX01BTklGRVNUICE9PSAnMScpIHtcbiAgICAgICAgICAgICAgICBnZW5lcmF0ZVNjcmVlbkFzc2V0TWFuaWZlc3QoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICB9O1xufVxuXG4vKiogR2F0ZXdheSA6ODA4NSBcdTIwMTQgSE1SIHF1YSBkZXYtcHJveHk7IGhvc3RuYW1lIHRoXHUxRUQxbmcgbmhcdTFFQTV0IGxvY2FsaG9zdCAqL1xuZnVuY3Rpb24gZ2F0ZXdheUhtckNvbmZpZyhwcm94eVBvcnQ6IHN0cmluZyB8IHVuZGVmaW5lZCk6IHtcbiAgICBobXI6IGZhbHNlIHwgeyBob3N0OiBzdHJpbmc7IGNsaWVudFBvcnQ6IG51bWJlciB9O1xuICAgIG9yaWdpbj86IHN0cmluZztcbn0gfCBSZWNvcmQ8c3RyaW5nLCBuZXZlcj4ge1xuICAgIGlmICghcHJveHlQb3J0KSB7XG4gICAgICAgIHJldHVybiB7fTtcbiAgICB9XG4gICAgY29uc3Qgb3JpZ2luID0gYGh0dHA6Ly9sb2NhbGhvc3Q6JHtwcm94eVBvcnR9YDtcbiAgICBpZiAocHJvY2Vzcy5lbnYuVUtfRElTQUJMRV9HQVRFV0FZX0hNUiA9PT0gJzEnKSB7XG4gICAgICAgIHJldHVybiB7IGhtcjogZmFsc2UsIG9yaWdpbiB9O1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgICBvcmlnaW4sXG4gICAgICAgIGhtcjoge1xuICAgICAgICAgICAgaG9zdDogJ2xvY2FsaG9zdCcsXG4gICAgICAgICAgICBjbGllbnRQb3J0OiBOdW1iZXIocHJveHlQb3J0KSxcbiAgICAgICAgfSxcbiAgICB9O1xufVxuLyoqIEtoXHUwMEY0bmcgZnVsbCByZWxvYWQga2hpIHByZWJ1aWx0IGNvbW1vbi5idW5kbGUgdGhheSBcdTAxMTFcdTFFRDVpICovXG5mdW5jdGlvbiBjcmVhdGVJZ25vcmVDb21tb25CdW5kbGVIbXJQbHVnaW4oKTogUGx1Z2luIHtcbiAgICByZXR1cm4ge1xuICAgICAgICBuYW1lOiAnaWdub3JlLWNvbW1vbi1idW5kbGUtaG1yJyxcbiAgICAgICAgaGFuZGxlSG90VXBkYXRlKHsgZmlsZSB9KSB7XG4gICAgICAgICAgICBjb25zdCBub3JtID0gZmlsZS5yZXBsYWNlKC9cXFxcL2csICcvJyk7XG4gICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgbm9ybS5pbmNsdWRlcygnZGlzdC1ydW50aW1lL2NvbW1vbi5idW5kbGUnKVxuICAgICAgICAgICAgICAgIHx8IG5vcm0uaW5jbHVkZXMoJy9zY3JlZW4tcnVudGltZS9kaXN0LXJ1bnRpbWUvJylcbiAgICAgICAgICAgICAgICB8fCBub3JtLmluY2x1ZGVzKCcvdnVlLXVpL2Rpc3QvJylcbiAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgIHJldHVybiBbXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICB9O1xufVxuXG4vKiogUHJvZCBidWlsZCByb290PWh1YiBcdTIwMTQgSFRNTCBlbnRyeSBzY3JpcHQgYC92aWV3Ly4uLmAgdHJcdTFFQ0Ygdlx1MUVDMSBwcm9kdWN0IHdlYmFwcC92aWV3ICovXG5mdW5jdGlvbiBjcmVhdGVQcm9kdWN0Vmlld1Jvb3RSZXNvbHZlUGx1Z2luKHdlYmFwcFJvb3Q6IHN0cmluZyk6IFBsdWdpbiB7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgbmFtZTogJ3Byb2R1Y3Qtdmlldy1yb290LXJlc29sdmUnLFxuICAgICAgICBhcHBseTogJ2J1aWxkJyxcbiAgICAgICAgZW5mb3JjZTogJ3ByZScsXG4gICAgICAgIHJlc29sdmVJZChzb3VyY2UpIHtcbiAgICAgICAgICAgIGNvbnN0IG5vcm0gPSBzb3VyY2UucmVwbGFjZSgvXFxcXC9nLCAnLycpO1xuICAgICAgICAgICAgaWYgKCFub3JtLnN0YXJ0c1dpdGgoJy92aWV3LycpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSh3ZWJhcHBSb290LCBub3JtLnNsaWNlKDEpKTtcbiAgICAgICAgfSxcbiAgICB9O1xufVxuXG4vKiogYnJvd3NlciBVUkwgXHUyMTkyIGh1YiBgLmdlbmVyYXRlZC8uLi4vaW5kZXguaHRtbGAgKGhcdTFFRDcgdHJcdTFFRTMgZnVsbCArIGxlZ2FjeSAvdmlldy8pICovXG5mdW5jdGlvbiBjcmVhdGVWaWV3Um91dGluZ1BsdWdpbihcbiAgICB2aWV3QmFzZTogc3RyaW5nLFxuICAgIG1vZHVsZVBhdGg6IHN0cmluZyxcbiAgICBkZWZhdWx0U2NyZWVuSWQ/OiBzdHJpbmcsXG4pOiBQbHVnaW4ge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWRNb2R1bGUgPSBtb2R1bGVQYXRoLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5yZXBsYWNlKC9eXFwvK3xcXC8rJC9nLCAnJyk7XG4gICAgY29uc3QgbGVnYWN5Vmlld0Jhc2UgPSBgL3ZpZXcvJHtub3JtYWxpemVkTW9kdWxlfS9gO1xuXG4gICAgZnVuY3Rpb24gbWF0Y2hWaWV3QmFzZShwYXRoT25seTogc3RyaW5nKTogc3RyaW5nIHwgbnVsbCB7XG4gICAgICAgIGlmIChwYXRoT25seS5zdGFydHNXaXRoKHZpZXdCYXNlKSkge1xuICAgICAgICAgICAgcmV0dXJuIHZpZXdCYXNlO1xuICAgICAgICB9XG4gICAgICAgIGlmIChwYXRoT25seS5zdGFydHNXaXRoKGxlZ2FjeVZpZXdCYXNlKSkge1xuICAgICAgICAgICAgcmV0dXJuIGxlZ2FjeVZpZXdCYXNlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICAgIG5hbWU6ICd2aWV3LXJvdXRpbmcnLFxuICAgICAgICBjb25maWd1cmVTZXJ2ZXIoc2VydmVyKSB7XG4gICAgICAgICAgICBzZXJ2ZXIubWlkZGxld2FyZXMudXNlKChyZXEsIHJlcywgbmV4dCkgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChyZXEuaGVhZGVyc1snYWNjZXB0J10gPT09ICd0ZXh0L3gtdml0ZS1waW5nJykge1xuICAgICAgICAgICAgICAgICAgICByZXMud3JpdGVIZWFkKDIwNCk7XG4gICAgICAgICAgICAgICAgICAgIHJlcy5lbmQoKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGNvbnN0IHJhdyA9IHJlcS51cmwgPz8gJyc7XG4gICAgICAgICAgICAgICAgY29uc3QgcGF0aE9ubHkgPSByYXcuc3BsaXQoJz8nKVswXS5zcGxpdCgnIycpWzBdO1xuICAgICAgICAgICAgICAgIGNvbnN0IHN1ZmZpeCA9IHJhdy5zbGljZShwYXRoT25seS5sZW5ndGgpO1xuICAgICAgICAgICAgICAgIGNvbnN0IG1hdGNoZWRCYXNlID0gbWF0Y2hWaWV3QmFzZShwYXRoT25seSk7XG5cbiAgICAgICAgICAgICAgICBpZiAoIW1hdGNoZWRCYXNlKSB7XG4gICAgICAgICAgICAgICAgICAgIG5leHQoKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGNvbnN0IHJlbWFpbmRlciA9IHBhdGhPbmx5LnNsaWNlKG1hdGNoZWRCYXNlLmxlbmd0aCkucmVwbGFjZSgvXFwvJC8sICcnKTtcblxuICAgICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAgICAgcmVtYWluZGVyLnN0YXJ0c1dpdGgoJ0AnKVxuICAgICAgICAgICAgICAgICAgICB8fCByZW1haW5kZXIuc3RhcnRzV2l0aCgnX192aXRlJylcbiAgICAgICAgICAgICAgICAgICAgfHwgcmVtYWluZGVyLnN0YXJ0c1dpdGgoJ25vZGVfbW9kdWxlcy8nKVxuICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICBuZXh0KCk7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoIXJlbWFpbmRlcikge1xuICAgICAgICAgICAgICAgICAgICBpZiAoZGVmYXVsdFNjcmVlbklkKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXMud3JpdGVIZWFkKDMwMiwgeyBMb2NhdGlvbjogYCR7bWF0Y2hlZEJhc2V9JHtkZWZhdWx0U2NyZWVuSWR9LyR7c3VmZml4fWAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXMuZW5kKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgbmV4dCgpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgY29uc3Qgc2NyZWVuID0gcmVtYWluZGVyLnNwbGl0KCcvJylbMF07XG5cbiAgICAgICAgICAgICAgICBpZiAocGF0aE9ubHkgPT09IGAke21hdGNoZWRCYXNlfSR7c2NyZWVufWApIHtcbiAgICAgICAgICAgICAgICAgICAgcmVzLndyaXRlSGVhZCgzMDIsIHsgTG9jYXRpb246IGAke21hdGNoZWRCYXNlfSR7c2NyZWVufS8ke3N1ZmZpeH1gIH0pO1xuICAgICAgICAgICAgICAgICAgICByZXMuZW5kKCk7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAocmVtYWluZGVyLmluY2x1ZGVzKCcuJykpIHtcbiAgICAgICAgICAgICAgICAgICAgbmV4dCgpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgcmVxLnVybCA9IGAke3RvVml0ZUZzVXJsKGdlbmVyYXRlZEh0bWxFbnRyeShtb2R1bGVQYXRoLCBzY3JlZW4pKX0ke3N1ZmZpeH1gO1xuICAgICAgICAgICAgICAgIG5leHQoKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9LFxuICAgIH07XG59XG5cbmZ1bmN0aW9uIGxpc3RXZWJBcHBNb2R1bGVQYXRocyh3ZWJBcHBJZDogc3RyaW5nKTogc3RyaW5nW10ge1xuICAgIHJldHVybiBzY3JlZW5Nb2R1bGVzRm9yKGNvbW1vblJvb3QsIHdlYkFwcElkKTtcbn1cblxuLyoqIERldiBzdGFjayBcdTIwMTQgbVx1MUVEOXQgVml0ZSAvIHdlYmFwcDsgbVx1MUVDRGkgc2NyZWVuTW9kdWxlcyBkXHUwMEY5bmcgY2h1bmcgcG9ydCAodmQgZm46IGZmci8wMDEgKyBmZnIvMDAzKSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVdlYkFwcFZpdGVDb25maWcod2ViQXBwSWQ6IHN0cmluZyk6IFVzZXJDb25maWdFeHBvcnQge1xuICAgIGNvbnN0IHdlYmFwcFJvb3QgPSB3ZWJhcHBSb290Rm9yQXBwKGNvbW1vblJvb3QsIHdlYkFwcElkKTtcbiAgICBjb25zdCB3ZWJhcHBDb25maWdEaXIgPSByZXNvbHZlKGNvbW1vblJvb3QsICdjb25maWcnKTtcbiAgICBjb25zdCBtb2R1bGVQYXRocyA9IGxpc3RXZWJBcHBNb2R1bGVQYXRocyh3ZWJBcHBJZCk7XG4gICAgaWYgKG1vZHVsZVBhdGhzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYE5vIFByb2dyYW1zTWFuYWdlciBtb2R1bGVzIGZvciB3ZWJBcHA6ICR7d2ViQXBwSWR9IFx1MjAxNCBucG0gcnVuIHVrIC0tIHN5bmNgKTtcbiAgICB9XG5cbiAgICBjb25zdCB2aXRlUG9ydCA9IE51bWJlcihwcm9jZXNzLmVudi5TQ1JFRU5fVklURV9QT1JUID8/IGRlZmF1bHREZXZQb3J0Rm9yV2ViQXBwKHdlYkFwcElkKSk7XG4gICAgY29uc3Qgc3ByaW5nUG9ydCA9IHNwcmluZ1BvcnRGb3Iod2ViQXBwSWQsICdkZXYnKTtcbiAgICBjb25zdCBtb2R1bGVDYWNoZURpciA9IHJlc29sdmUodml0ZUNhY2hlRGlyLCAnc2NyZWVucycsIGB3ZWJhcHAtJHt3ZWJBcHBJZH1gKTtcbiAgICBjb25zdCB2aWV3UGx1Z2luczogUGx1Z2luW10gPSBbXTtcbiAgICBsZXQgc2NyZWVuQ291bnQgPSAwO1xuXG4gICAgZm9yIChjb25zdCBtb2R1bGVQYXRoIG9mIG1vZHVsZVBhdGhzKSB7XG4gICAgICAgIGNvbnN0IG1vZHVsZURlZiA9IHJlc29sdmVNb2R1bGVEZWYobW9kdWxlUGF0aCwgd2ViYXBwUm9vdCk7XG4gICAgICAgIGNvbnN0IG1vZHVsZVJvb3QgPSByZXNvbHZlTW9kdWxlUm9vdChtb2R1bGVEZWYubW9kdWxlUGF0aCwgd2ViYXBwUm9vdCk7XG4gICAgICAgIGNvbnN0IHNjcmVlbklkcyA9IGRpc2NvdmVyU2NyZWVucyhtb2R1bGVSb290LCBtb2R1bGVEZWYubW9kdWxlUGF0aCk7XG4gICAgICAgIGNvbnN0IGh0bWxTY3JlZW5JZHMgPSBkaXNjb3Zlckh0bWxTY3JlZW5zKG1vZHVsZVJvb3QsIG1vZHVsZURlZi5tb2R1bGVQYXRoKTtcbiAgICAgICAgY29uc3QgZ2VuZXJhdGVkUm9vdCA9IG1vZHVsZUdlbmVyYXRlZERpcihtb2R1bGVEZWYubW9kdWxlUGF0aCk7XG4gICAgICAgIGNvbnN0IHZpZXdCYXNlID0gdmlld0Jhc2VGb3IobW9kdWxlRGVmLm1vZHVsZVBhdGgsIHdlYkFwcElkIGFzIFdlYkFwcElkKTtcblxuICAgICAgICBpZiAoc2NyZWVuSWRzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgc2NyZWVuQ291bnQgKz0gc2NyZWVuSWRzLmxlbmd0aDtcblxuICAgICAgICBzeW5jRW50cnlIdG1sKG1vZHVsZURlZi5tb2R1bGVQYXRoLCBodG1sU2NyZWVuSWRzLCBnZW5lcmF0ZWRSb290LCB7XG4gICAgICAgICAgICB3ZWJBcHBJZDogd2ViQXBwSWQgYXMgV2ViQXBwSWQsXG4gICAgICAgIH0pO1xuICAgICAgICB2aWV3UGx1Z2lucy5wdXNoKGNyZWF0ZVZpZXdSb3V0aW5nUGx1Z2luKHZpZXdCYXNlLCBtb2R1bGVEZWYubW9kdWxlUGF0aCwgc2NyZWVuSWRzWzBdKSk7XG4gICAgfVxuXG4gICAgaWYgKHNjcmVlbkNvdW50ID09PSAwKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgTm8gc2NyZWVucyBmb3Igd2ViQXBwICR7d2ViQXBwSWR9ICgke21vZHVsZVBhdGhzLmpvaW4oJywgJyl9KWApO1xuICAgIH1cblxuICAgIGNvbnN0IHByb3h5UG9ydCA9IHByb2Nlc3MuZW52LkRFVl9QUk9YWV9QT1JUO1xuXG4gICAgcmV0dXJuIGRlZmluZUNvbmZpZygoeyBjb21tYW5kIH0pID0+IHtcbiAgICAgICAgY29uc3QgaXNEZXYgPSBjb21tYW5kID09PSAnc2VydmUnO1xuICAgICAgICBpZiAoIWlzRGV2KSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ2NyZWF0ZVdlYkFwcFZpdGVDb25maWcgaXMgZGV2LW9ubHkgXHUyMDE0IHByb2QgYnVpbGQgdXNlcyBjcmVhdGVTY3JlZW5WaXRlQ29uZmlnIHBlciBtb2R1bGUnKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBsb2dMZXZlbDogdml0ZURldkxvZ0xldmVsKCksXG4gICAgICAgICAgICBjbGVhclNjcmVlbjogZmFsc2UsXG4gICAgICAgICAgICBwbHVnaW5zOiBbXG4gICAgICAgICAgICAgICAgY3JlYXRlSHViQ29tbW9uSW1wb3J0UmV3cml0ZVBsdWdpbihjb21tb25Sb290KSxcbiAgICAgICAgICAgICAgICBjcmVhdGVWdWVNaXNzaW5nU3R5bGVHdWFyZFBsdWdpbigpLFxuICAgICAgICAgICAgICAgIHZ1ZSgpLFxuICAgICAgICAgICAgICAgIGNyZWF0ZVNjcmVlblZpZXdJbXBvcnRQbHVnaW4oKSxcbiAgICAgICAgICAgICAgICBjcmVhdGVTY3JlZW5CZWFuVm1QbHVnaW4oKSxcbiAgICAgICAgICAgICAgICBjcmVhdGVWbUkxOG5UZW1wbGF0ZVBsdWdpbigpLFxuICAgICAgICAgICAgICAgIC4uLnZpZXdQbHVnaW5zLFxuICAgICAgICAgICAgICAgIGNyZWF0ZUh1YkNvbW1vbkRldlBsdWdpbihjb21tb25Sb290KSxcbiAgICAgICAgICAgICAgICBjcmVhdGVJZ25vcmVDb21tb25CdW5kbGVIbXJQbHVnaW4oKSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICBiYXNlOiAnLycsXG4gICAgICAgICAgICByb290OiB3ZWJhcHBSb290LFxuICAgICAgICAgICAgZW52RGlyOiBjb21tb25Sb290LFxuICAgICAgICAgICAgY2FjaGVEaXI6IG1vZHVsZUNhY2hlRGlyLFxuICAgICAgICAgICAgcHVibGljRGlyOiB1aVB1YmxpY0RpcixcbiAgICAgICAgICAgIHJlc29sdmU6IHtcbiAgICAgICAgICAgICAgICBwcmVzZXJ2ZVN5bWxpbmtzOiB0cnVlLFxuICAgICAgICAgICAgICAgIGV4dGVuc2lvbnM6IFsuLi5WSVRFX1JFU09MVkVfRVhURU5TSU9OU10sXG4gICAgICAgICAgICAgICAgYWxpYXM6IGNyZWF0ZVZpdGVBbGlhc2VzRm9yRGV2KFxuICAgICAgICAgICAgICAgICAgICByZXF1aXJlQ2pzKCcuLi9wYXRocy92aWV3LWltcG9ydC1wYXRocy5janMnKS5jcmVhdGVWaWV3U2NyZWVuVml0ZUFsaWFzZXMoY29tbW9uUm9vdCksXG4gICAgICAgICAgICAgICAgKSxcbiAgICAgICAgICAgICAgICBkZWR1cGU6IFsndnVlJ10sXG4gICAgICAgICAgICAgICAgbW9kdWxlczogW2NvbW1vbk5vZGVNb2R1bGVzLCAnbm9kZV9tb2R1bGVzJ10sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgb3B0aW1pemVEZXBzOiB7XG4gICAgICAgICAgICAgICAgaW5jbHVkZTogWyd2dWUnLCAnZGF5anMnLCAna2F0ZXgnXSxcbiAgICAgICAgICAgICAgICBleGNsdWRlOiBbJ250cy51ay52dWUud2ViJywgJ0Bjb21tb24vc2NyZWVuJ10sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgY3NzOiB7XG4gICAgICAgICAgICAgICAgcHJlcHJvY2Vzc29yT3B0aW9uczoge1xuICAgICAgICAgICAgICAgICAgICBzY3NzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBzaWxlbmNlRGVwcmVjYXRpb25zOiBbJ2xlZ2FjeS1qcy1hcGknXSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGxvYWRQYXRoczogW2NvbW1vblJvb3RdLFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgc2VydmVyOiB7XG4gICAgICAgICAgICAgICAgaG9zdDogdHJ1ZSxcbiAgICAgICAgICAgICAgICBwb3J0OiB2aXRlUG9ydCxcbiAgICAgICAgICAgICAgICBzdHJpY3RQb3J0OiB0cnVlLFxuICAgICAgICAgICAgICAgIGZzOiB7XG4gICAgICAgICAgICAgICAgICAgIGFsbG93OiBbY29tbW9uUm9vdCwgd2ViYXBwUm9vdCwgd2ViYXBwQ29uZmlnRGlyXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHdhdGNoOiB7XG4gICAgICAgICAgICAgICAgICAgIGlnbm9yZWQ6IFtcbiAgICAgICAgICAgICAgICAgICAgICAgICcqKi8uZ2VuZXJhdGVkLyoqJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICcqKi9zY3JlZW4tcnVudGltZS9kaXN0LyoqJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICcqKi9zY3JlZW4tcnVudGltZS9kaXN0LXJ1bnRpbWUvKionLFxuICAgICAgICAgICAgICAgICAgICAgICAgJyoqL3Z1ZS11aS9kaXN0LyoqJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICcqKi9idWlsZC92aXRlLWNvbmZpZy8qKicsXG4gICAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAuLi4ocHJveHlQb3J0ID8gZ2F0ZXdheUhtckNvbmZpZyhwcm94eVBvcnQpIDoge30pLFxuICAgICAgICAgICAgICAgIHByb3h5OiB7XG4gICAgICAgICAgICAgICAgICAgIFt3ZWJBcGlCYXNlRm9yKHdlYkFwcElkIGFzIFdlYkFwcElkKV06IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRhcmdldDogYGh0dHA6Ly9sb2NhbGhvc3Q6JHtzcHJpbmdQb3J0fWAsXG4gICAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2VPcmlnaW46IHRydWUsXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH07XG4gICAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVTY3JlZW5WaXRlQ29uZmlnKG1vZHVsZVBhdGg6IHN0cmluZyk6IFVzZXJDb25maWdFeHBvcnQge1xuICAgIGNvbnN0IHdlYmFwcFJvb3QgPSBnZXRXZWJhcHBSb290Rm9yTW9kdWxlKGNvbW1vblJvb3QsIG1vZHVsZVBhdGgpO1xuICAgIGNvbnN0IHdlYkFwcElkID0gcmVzb2x2ZVdlYkFwcElkRm9yTW9kdWxlKGNvbW1vblJvb3QsIG1vZHVsZVBhdGgpO1xuICAgIGNvbnN0IHdlYmFwcENvbmZpZ0RpciA9IHJlc29sdmUoY29tbW9uUm9vdCwgJ2NvbmZpZycpO1xuICAgIGNvbnN0IG1vZHVsZURlZiA9IHJlc29sdmVNb2R1bGVEZWYobW9kdWxlUGF0aCwgd2ViYXBwUm9vdCk7XG4gICAgY29uc3QgbW9kdWxlUm9vdCA9IHJlc29sdmVNb2R1bGVSb290KG1vZHVsZURlZi5tb2R1bGVQYXRoLCB3ZWJhcHBSb290KTtcbiAgICBjb25zdCBnZW5lcmF0ZWRSb290ID0gbW9kdWxlR2VuZXJhdGVkRGlyKG1vZHVsZURlZi5tb2R1bGVQYXRoKTtcbiAgICBjb25zdCBkaXN0Um9vdCA9IG1vZHVsZURpc3REaXIobW9kdWxlRGVmLm1vZHVsZVBhdGgpO1xuICAgIGNvbnN0IHZpZXdCYXNlID0gdmlld0Jhc2VGb3IobW9kdWxlRGVmLm1vZHVsZVBhdGgsIHdlYkFwcElkKTtcbiAgICBjb25zdCBzY3JlZW5JZHMgPSBkaXNjb3ZlclNjcmVlbnMobW9kdWxlUm9vdCwgbW9kdWxlRGVmLm1vZHVsZVBhdGgpO1xuICAgIGNvbnN0IGh0bWxTY3JlZW5JZHMgPSBkaXNjb3Zlckh0bWxTY3JlZW5zKG1vZHVsZVJvb3QsIG1vZHVsZURlZi5tb2R1bGVQYXRoKTtcbiAgICBjb25zdCB2aXRlUG9ydCA9IE51bWJlcihwcm9jZXNzLmVudi5TQ1JFRU5fVklURV9QT1JUID8/IG1vZHVsZURlZi5kZXZQb3J0KTtcbiAgICBjb25zdCBzcHJpbmdQb3J0ID0gc3ByaW5nUG9ydEZvcih3ZWJBcHBJZCwgJ2RldicpO1xuICAgIGNvbnN0IHByb3h5UG9ydCA9IHByb2Nlc3MuZW52LkRFVl9QUk9YWV9QT1JUO1xuICAgIGNvbnN0IG1vZHVsZUNhY2hlS2V5ID0gbW9kdWxlRGVmLm1vZHVsZVBhdGgucmVwbGFjZSgvXFxcXC9nLCAnLycpLnJlcGxhY2UoL1xcLy9nLCAnLScpO1xuICAgIGNvbnN0IG1vZHVsZUNhY2hlRGlyID0gcmVzb2x2ZSh2aXRlQ2FjaGVEaXIsICdzY3JlZW5zJywgbW9kdWxlQ2FjaGVLZXkpO1xuXG4gICAgaWYgKHNjcmVlbklkcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKFxuICAgICAgICAgICAgYE5vIHNjcmVlbnMgZm91bmQgaW4gJHttb2R1bGVSb290fSAoZXhwZWN0ZWQgd2ViYXBwL3ZpZXcvLi4uL3tzY3JlZW5JZH0vaW5kZXgudnVlICsgKi52bS50cylgLFxuICAgICAgICApO1xuICAgIH1cblxuICAgIGNvbnN0IHByb2RCdWlsZCA9IGlzU2NyZWVuUHJvZEJ1aWxkKCk7XG5cbiAgICBzeW5jRW50cnlIdG1sKG1vZHVsZURlZi5tb2R1bGVQYXRoLCBodG1sU2NyZWVuSWRzLCBnZW5lcmF0ZWRSb290LCB7XG4gICAgICAgIHByb2RCdWlsZCxcbiAgICAgICAgd2ViQXBwSWQ6IHByb2RCdWlsZCA/IHVuZGVmaW5lZCA6IHdlYkFwcElkLFxuICAgIH0pO1xuXG4gICAgY29uc3QgcGFnZUlucHV0cyA9IE9iamVjdC5mcm9tRW50cmllcyhcbiAgICAgICAgaHRtbFNjcmVlbklkcy5tYXAoKHNjcmVlbklkKSA9PiBbXG4gICAgICAgICAgICBzY3JlZW5JZCxcbiAgICAgICAgICAgIHJlc29sdmUoZ2VuZXJhdGVkUm9vdCwgc2NyZWVuSWQsICdpbmRleC5odG1sJyksXG4gICAgICAgIF0pLFxuICAgICk7XG5cbiAgICByZXR1cm4gZGVmaW5lQ29uZmlnKCh7IGNvbW1hbmQgfSkgPT4ge1xuICAgICAgICBjb25zdCBpc0RldiA9IGNvbW1hbmQgPT09ICdzZXJ2ZSc7XG5cbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIGxvZ0xldmVsOiBpc0RldiA/IHZpdGVEZXZMb2dMZXZlbCgpIDogKHByb2Nlc3MuZW52LlVLX0JVSUxEX1ZFUkJPU0UgPT09ICcxJyA/ICdpbmZvJyA6ICd3YXJuJyksXG4gICAgICAgICAgICBjbGVhclNjcmVlbjogZmFsc2UsXG4gICAgICAgICAgICBwbHVnaW5zOiBbXG4gICAgICAgICAgICAgICAgY3JlYXRlSHViQ29tbW9uSW1wb3J0UmV3cml0ZVBsdWdpbihjb21tb25Sb290KSxcbiAgICAgICAgICAgICAgICBjcmVhdGVWdWVNaXNzaW5nU3R5bGVHdWFyZFBsdWdpbigpLFxuICAgICAgICAgICAgICAgIHZ1ZSgpLFxuICAgICAgICAgICAgICAgIGNyZWF0ZVNjcmVlblZpZXdJbXBvcnRQbHVnaW4oKSxcbiAgICAgICAgICAgICAgICBjcmVhdGVTY3JlZW5CZWFuVm1QbHVnaW4oKSxcbiAgICAgICAgICAgICAgICBjcmVhdGVWbUkxOG5UZW1wbGF0ZVBsdWdpbigpLFxuICAgICAgICAgICAgICAgIC4uLihpc0RldlxuICAgICAgICAgICAgICAgICAgICA/IFtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNyZWF0ZVZpZXdSb3V0aW5nUGx1Z2luKHZpZXdCYXNlLCBtb2R1bGVEZWYubW9kdWxlUGF0aCwgc2NyZWVuSWRzWzBdKSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNyZWF0ZUh1YkNvbW1vbkRldlBsdWdpbihjb21tb25Sb290KSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNyZWF0ZUlnbm9yZUNvbW1vbkJ1bmRsZUhtclBsdWdpbigpLFxuICAgICAgICAgICAgICAgICAgICBdXG4gICAgICAgICAgICAgICAgICAgIDogW1xuICAgICAgICAgICAgICAgICAgICAgICAgY3JlYXRlUHJvZHVjdFZpZXdSb290UmVzb2x2ZVBsdWdpbih3ZWJhcHBSb290KSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNyZWF0ZVNjcmVlblByb2RJbXBvcnRNYXBQbHVnaW4od2ViQXBwSWQpLFxuICAgICAgICAgICAgICAgICAgICAgICAgY3JlYXRlRmxhdHRlblNjcmVlbkRpc3RQbHVnaW4obW9kdWxlRGVmLm1vZHVsZVBhdGgsIGh0bWxTY3JlZW5JZHMsIGRpc3RSb290KSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNyZWF0ZVJlZ2VuZXJhdGVNYW5pZmVzdFBsdWdpbigpLFxuICAgICAgICAgICAgICAgICAgICBdKSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICBiYXNlOiBpc0RldiA/ICcvJyA6IHZpZXdCYXNlLFxuICAgICAgICAgICAgcm9vdDogaXNEZXYgPyB3ZWJhcHBSb290IDogY29tbW9uUm9vdCxcbiAgICAgICAgICAgIC8vIC5lbnYgLyBvcHRpbWl6ZURlcHMgdGhlbyBjb21tb24gKHRyXHUwMEUxbmggbFx1MUVBNXkgfi8ubm9kZV9tb2R1bGVzIFx1MUVERiB0aFx1MDFCMCBtXHUxRUU1YyBjaGEgd2ViYXBwKVxuICAgICAgICAgICAgZW52RGlyOiBjb21tb25Sb290LFxuICAgICAgICAgICAgY2FjaGVEaXI6IG1vZHVsZUNhY2hlRGlyLFxuICAgICAgICAgICAgcHVibGljRGlyOiB1aVB1YmxpY0RpcixcbiAgICAgICAgICAgIHJlc29sdmU6IHtcbiAgICAgICAgICAgICAgICBwcmVzZXJ2ZVN5bWxpbmtzOiB0cnVlLFxuICAgICAgICAgICAgICAgIGV4dGVuc2lvbnM6IFsuLi5WSVRFX1JFU09MVkVfRVhURU5TSU9OU10sXG4gICAgICAgICAgICAgICAgYWxpYXM6IGlzRGV2XG4gICAgICAgICAgICAgICAgICAgID8gY3JlYXRlVml0ZUFsaWFzZXNGb3JEZXYoXG4gICAgICAgICAgICAgICAgICAgICAgICByZXF1aXJlQ2pzKCcuLi9wYXRocy92aWV3LWltcG9ydC1wYXRocy5janMnKS5jcmVhdGVWaWV3U2NyZWVuVml0ZUFsaWFzZXMoY29tbW9uUm9vdCksXG4gICAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAgICAgOiBjcmVhdGVWaXRlQWxpYXNlc0ZvclByb2RCdWlsZChcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlcXVpcmVDanMoJy4uL3BhdGhzL3ZpZXctaW1wb3J0LXBhdGhzLmNqcycpLmNyZWF0ZVZpZXdTY3JlZW5WaXRlQWxpYXNlcyhjb21tb25Sb290KSxcbiAgICAgICAgICAgICAgICAgICAgKSxcbiAgICAgICAgICAgICAgICBkZWR1cGU6IFsndnVlJ10sXG4gICAgICAgICAgICAgICAgbW9kdWxlczogW2NvbW1vbk5vZGVNb2R1bGVzLCAnbm9kZV9tb2R1bGVzJ10sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgb3B0aW1pemVEZXBzOiB7XG4gICAgICAgICAgICAgICAgaW5jbHVkZTogWyd2dWUnLCAnZGF5anMnLCAna2F0ZXgnXSxcbiAgICAgICAgICAgICAgICBleGNsdWRlOiBpc0RldiA/IFsnbnRzLnVrLnZ1ZS53ZWInLCAnQGNvbW1vbi9zY3JlZW4nXSA6IFtdLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGNzczoge1xuICAgICAgICAgICAgICAgIHByZXByb2Nlc3Nvck9wdGlvbnM6IHtcbiAgICAgICAgICAgICAgICAgICAgc2Nzczoge1xuICAgICAgICAgICAgICAgICAgICAgICAgc2lsZW5jZURlcHJlY2F0aW9uczogWydsZWdhY3ktanMtYXBpJ10sXG4gICAgICAgICAgICAgICAgICAgICAgICBsb2FkUGF0aHM6IFtjb21tb25Sb290XSxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGJ1aWxkOiB7XG4gICAgICAgICAgICAgICAgb3V0RGlyOiBkaXN0Um9vdCxcbiAgICAgICAgICAgICAgICBlbXB0eU91dERpcjogdHJ1ZSxcbiAgICAgICAgICAgICAgICBjb3B5UHVibGljRGlyOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBzb3VyY2VtYXA6IGZhbHNlLFxuICAgICAgICAgICAgICAgIHJlcG9ydENvbXByZXNzZWRTaXplOiBmYWxzZSxcbiAgICAgICAgICAgICAgICBjc3NNaW5pZnk6IHRydWUsXG4gICAgICAgICAgICAgICAgbW9kdWxlUHJlbG9hZDogZmFsc2UsXG4gICAgICAgICAgICAgICAgcm9sbHVwT3B0aW9uczoge1xuICAgICAgICAgICAgICAgICAgICBpbnB1dDogcGFnZUlucHV0cyxcbiAgICAgICAgICAgICAgICAgICAgLi4uKGlzRGV2XG4gICAgICAgICAgICAgICAgICAgICAgICA/IHt9XG4gICAgICAgICAgICAgICAgICAgICAgICA6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBleHRlcm5hbDogaXNTY3JlZW5CdWlsZEV4dGVybmFsLFxuICAgICAgICAgICAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBzZXJ2ZXI6IHtcbiAgICAgICAgICAgICAgICBob3N0OiB0cnVlLFxuICAgICAgICAgICAgICAgIHBvcnQ6IHZpdGVQb3J0LFxuICAgICAgICAgICAgICAgIHN0cmljdFBvcnQ6IHRydWUsXG4gICAgICAgICAgICAgICAgZnM6IHtcbiAgICAgICAgICAgICAgICAgICAgYWxsb3c6IFtjb21tb25Sb290LCB3ZWJhcHBSb290LCB3ZWJhcHBDb25maWdEaXJdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgd2F0Y2g6IHtcbiAgICAgICAgICAgICAgICAgICAgaWdub3JlZDogW1xuICAgICAgICAgICAgICAgICAgICAgICAgJyoqLy5nZW5lcmF0ZWQvKionLFxuICAgICAgICAgICAgICAgICAgICAgICAgJyoqL3NjcmVlbi1ydW50aW1lL2Rpc3QvKionLFxuICAgICAgICAgICAgICAgICAgICAgICAgJyoqL3NjcmVlbi1ydW50aW1lL2Rpc3QtcnVudGltZS8qKicsXG4gICAgICAgICAgICAgICAgICAgICAgICAnKiovdnVlLXVpL2Rpc3QvKionLFxuICAgICAgICAgICAgICAgICAgICAgICAgJyoqL2J1aWxkL3ZpdGUtY29uZmlnLyoqJyxcbiAgICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIC4uLihwcm94eVBvcnQgPyBnYXRld2F5SG1yQ29uZmlnKHByb3h5UG9ydCkgOiB7fSksXG4gICAgICAgICAgICAgICAgcHJveHk6IHtcbiAgICAgICAgICAgICAgICAgICAgW3dlYkFwaUJhc2VGb3Iod2ViQXBwSWQpXToge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGFyZ2V0OiBgaHR0cDovL2xvY2FsaG9zdDoke3NwcmluZ1BvcnR9YCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfTtcbiAgICB9KTtcbn1cblxuZXhwb3J0IHsgQ09NTU9OX1BBVEhTLCBnZXRXZWJhcHBSb290Rm9yTW9kdWxlLCByZXNvbHZlV2ViQXBwSWRGb3JNb2R1bGUgfTtcbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxcc2NyZWVuLWRpc2NvdmVyeVwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxcc2NyZWVuLWRpc2NvdmVyeVxcXFxkaXNjb3Zlci1zY3JlZW5zLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy90YXkuZHZfM3NpL0RvY3VtZW50cy9mbmMtYXBwL2ZpbmFuY2lhbC1hcHAvdWsudnVlL3NyYy9tYWluL3dlYmFwcC9idWlsZC9zY3JlZW4tZGlzY292ZXJ5L2Rpc2NvdmVyLXNjcmVlbnMudHNcIjsvLy8gPHJlZmVyZW5jZSB0eXBlcz1cIm5vZGVcIiAvPlxuaW1wb3J0IGZzIGZyb20gJ2ZzJztcbmltcG9ydCBwYXRoIGZyb20gJ3BhdGgnO1xuaW1wb3J0IHsgY3JlYXRlUmVxdWlyZSB9IGZyb20gJ25vZGU6bW9kdWxlJztcbmltcG9ydCB7IGZpbGVVUkxUb1BhdGggfSBmcm9tICd1cmwnO1xuaW1wb3J0IHsgc2NyZWVuTWFpbkZpbGUgfSBmcm9tICcuL3NjcmVlbi1uYW1pbmcnO1xuaW1wb3J0IHsgd2ViQXBwTmFtZSwgdHlwZSBXZWJBcHBJZCB9IGZyb20gJy4uLy4uL3NjcmVlbi1ydW50aW1lL3NyYy91cmwvdmlldy1yb3V0aW5nJztcblxuY29uc3QgcmVxdWlyZSA9IGNyZWF0ZVJlcXVpcmUoaW1wb3J0Lm1ldGEudXJsKTtcbmNvbnN0IGJ1aWxkRGlyID0gcGF0aC5kaXJuYW1lKGZpbGVVUkxUb1BhdGgoaW1wb3J0Lm1ldGEudXJsKSk7XG5jb25zdCBjb3JlID0gcmVxdWlyZShwYXRoLmpvaW4oYnVpbGREaXIsICdkaXNjb3Zlci1zY3JlZW4tbW9kdWxlcy5janMnKSkgYXMge1xuICAgIGRpc2NvdmVyU2NyZWVuczogKG1vZHVsZVJvb3Q6IHN0cmluZywgbW9kdWxlUGF0aDogc3RyaW5nKSA9PiBzdHJpbmdbXTtcbiAgICBkaXNjb3Zlckh0bWxTY3JlZW5zOiAobW9kdWxlUm9vdDogc3RyaW5nLCBtb2R1bGVQYXRoOiBzdHJpbmcpID0+IHN0cmluZ1tdO1xufTtcblxuLyoqIENobyBWaXRlIFx1MjAxNCBkYW5oIHNcdTAwRTFjaCBzY3JlZW4gaWQgZFx1MDFCMFx1MUVEQmkgbW9kdWxlIChhLCBiLCBcdTIwMjYpICovXG5leHBvcnQgZnVuY3Rpb24gZGlzY292ZXJTY3JlZW5zKG1vZHVsZVJvb3Q6IHN0cmluZywgbW9kdWxlUGF0aDogc3RyaW5nKTogc3RyaW5nW10ge1xuICAgIHJldHVybiBjb3JlLmRpc2NvdmVyU2NyZWVucyhtb2R1bGVSb290LCBtb2R1bGVQYXRoKTtcbn1cblxuLyoqIEhUTUwgZW50cnkgXHUyMDE0IGJcdTFFQ0YgcmVnaXN0ZXJPbmx5IChtb2RhbCkgKi9cbmV4cG9ydCBmdW5jdGlvbiBkaXNjb3Zlckh0bWxTY3JlZW5zKG1vZHVsZVJvb3Q6IHN0cmluZywgbW9kdWxlUGF0aDogc3RyaW5nKTogc3RyaW5nW10ge1xuICAgIHJldHVybiBjb3JlLmRpc2NvdmVySHRtbFNjcmVlbnMobW9kdWxlUm9vdCwgbW9kdWxlUGF0aCk7XG59XG5cbmV4cG9ydCB0eXBlIFN5bmNFbnRyeUh0bWxPcHRpb25zID0ge1xuICAgIC8qKlxuICAgICAqIHByb2QgVml0ZSBidWlsZCBcdTIwMTQgY29tbW9uLmJ1bmRsZS5jc3MgZG8gaW1wb3J0IG1hcCBwbHVnaW4gaW5qZWN0IG5cdTAwRUFuXG4gICAgICoga2hcdTAwRjRuZyBcdTAxMTFcdTAxQjBhIHZcdTAwRTBvIGVudHJ5IEhUTUwgKG5cdTFFQkZ1IGNcdTAwRjMgdGhcdTAwRUMgVml0ZSByZWJ1bmRsZSAxNzNLQiBtXHUxRUQ3aSBtXHUwMEUwbiBoXHUwMEVDbmgpXG4gICAgICovXG4gICAgcHJvZEJ1aWxkPzogYm9vbGVhbjtcbiAgICAvKiogRGV2IGdhdGV3YXkgXHUyMDE0IHNjcmlwdCBzcmMgY1x1MDBGMyBwcmVmaXggbnRzLnVrLioud2ViIChnaVx1MUVEMW5nIFVSTCB0clx1MDBFQ25oIGR1eVx1MUVDN3QpICovXG4gICAgd2ViQXBwSWQ/OiBXZWJBcHBJZDtcbn07XG5cbi8qKiBIVE1MIGRldiBcdTIwMTQgc2NyaXB0IHNyYzogL3t3ZWJBcHB9L3ZpZXcvLi4uLyoudm0udHMgKGdhdGV3YXkgOjgwODUpICovXG5leHBvcnQgZnVuY3Rpb24gc3luY0VudHJ5SHRtbChcbiAgICBtb2R1bGVQYXRoOiBzdHJpbmcsXG4gICAgc2NyZWVuSWRzOiBzdHJpbmdbXSxcbiAgICBnZW5lcmF0ZWRSb290OiBzdHJpbmcsXG4gICAgb3B0aW9ucz86IFN5bmNFbnRyeUh0bWxPcHRpb25zLFxuKTogdm9pZCB7XG4gICAgZnMubWtkaXJTeW5jKGdlbmVyYXRlZFJvb3QsIHsgcmVjdXJzaXZlOiB0cnVlIH0pO1xuXG4gICAgZm9yIChjb25zdCBzY3JlZW5JZCBvZiBzY3JlZW5JZHMpIHtcbiAgICAgICAgY29uc3QgaHRtbERpciA9IHBhdGguam9pbihnZW5lcmF0ZWRSb290LCBzY3JlZW5JZCk7XG4gICAgICAgIGZzLm1rZGlyU3luYyhodG1sRGlyLCB7IHJlY3Vyc2l2ZTogdHJ1ZSB9KTtcbiAgICAgICAgY29uc3QgbWFpblNyYyA9IHNjcmVlbk1haW5TY3JpcHRTcmMoXG4gICAgICAgICAgICBtb2R1bGVQYXRoLFxuICAgICAgICAgICAgc2NyZWVuSWQsXG4gICAgICAgICAgICBzY3JlZW5NYWluRmlsZShtb2R1bGVQYXRoLCBzY3JlZW5JZCksXG4gICAgICAgICAgICBvcHRpb25zLFxuICAgICAgICApO1xuICAgICAgICBjb25zdCBodG1sUGF0aCA9IHBhdGguam9pbihodG1sRGlyLCAnaW5kZXguaHRtbCcpO1xuICAgICAgICBjb25zdCBuZXh0ID0gc2NyZWVuSHRtbFRlbXBsYXRlKG1haW5TcmMsIG9wdGlvbnM/LnByb2RCdWlsZCA9PT0gdHJ1ZSk7XG4gICAgICAgIGlmICghZnMuZXhpc3RzU3luYyhodG1sUGF0aCkgfHwgZnMucmVhZEZpbGVTeW5jKGh0bWxQYXRoLCAndXRmOCcpICE9PSBuZXh0KSB7XG4gICAgICAgICAgICBmcy53cml0ZUZpbGVTeW5jKGh0bWxQYXRoLCBuZXh0LCAndXRmOCcpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJ1bmVTdGFsZUdlbmVyYXRlZEh0bWwoZ2VuZXJhdGVkUm9vdCwgc2NyZWVuSWRzKTtcbn1cblxuLyoqIFhcdTAwRjNhIEhUTUwgZGV2IGNcdTFFRTdhIG1cdTAwRTBuIFx1MDExMVx1MDBFMyBnXHUxRUUxIC8gXHUwMTExXHUxRUQ1aSB0XHUwMEVBbiAqL1xuZnVuY3Rpb24gcHJ1bmVTdGFsZUdlbmVyYXRlZEh0bWwoZ2VuZXJhdGVkUm9vdDogc3RyaW5nLCBhY3RpdmVTY3JlZW5JZHM6IHN0cmluZ1tdKTogdm9pZCB7XG4gICAgaWYgKCFmcy5leGlzdHNTeW5jKGdlbmVyYXRlZFJvb3QpKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgYWN0aXZlID0gbmV3IFNldChhY3RpdmVTY3JlZW5JZHMpO1xuICAgIGZvciAoY29uc3QgZW50cnkgb2YgZnMucmVhZGRpclN5bmMoZ2VuZXJhdGVkUm9vdCwgeyB3aXRoRmlsZVR5cGVzOiB0cnVlIH0pKSB7XG4gICAgICAgIGlmICghZW50cnkuaXNEaXJlY3RvcnkoKSB8fCBhY3RpdmUuaGFzKGVudHJ5Lm5hbWUpKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBmcy5ybVN5bmMocGF0aC5qb2luKGdlbmVyYXRlZFJvb3QsIGVudHJ5Lm5hbWUpLCB7IHJlY3Vyc2l2ZTogdHJ1ZSwgZm9yY2U6IHRydWUgfSk7XG4gICAgfVxufVxuXG5mdW5jdGlvbiBzY3JlZW5NYWluUmVsUGF0aChtb2R1bGVQYXRoOiBzdHJpbmcsIHNjcmVlbklkOiBzdHJpbmcsIG1haW5GaWxlOiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWQgPSBtb2R1bGVQYXRoLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5yZXBsYWNlKC9eXFwvK3xcXC8rJC9nLCAnJyk7XG4gICAgcmV0dXJuIGB2aWV3LyR7bm9ybWFsaXplZH0vJHtzY3JlZW5JZH0vJHttYWluRmlsZX1gO1xufVxuXG5mdW5jdGlvbiBzY3JlZW5NYWluU2NyaXB0U3JjKFxuICAgIG1vZHVsZVBhdGg6IHN0cmluZyxcbiAgICBzY3JlZW5JZDogc3RyaW5nLFxuICAgIG1haW5GaWxlOiBzdHJpbmcsXG4gICAgb3B0aW9ucz86IFN5bmNFbnRyeUh0bWxPcHRpb25zLFxuKTogc3RyaW5nIHtcbiAgICBjb25zdCByZWwgPSBzY3JlZW5NYWluUmVsUGF0aChtb2R1bGVQYXRoLCBzY3JlZW5JZCwgbWFpbkZpbGUpO1xuICAgIGlmIChvcHRpb25zPy5wcm9kQnVpbGQgfHwgIW9wdGlvbnM/LndlYkFwcElkKSB7XG4gICAgICAgIHJldHVybiBgLyR7cmVsfWA7XG4gICAgfVxuICAgIHJldHVybiBgLyR7d2ViQXBwTmFtZShvcHRpb25zLndlYkFwcElkKX0vJHtyZWx9YDtcbn1cblxuZnVuY3Rpb24gc2NyZWVuSHRtbFRlbXBsYXRlKG1haW5TY3JpcHRTcmM6IHN0cmluZywgcHJvZEJ1aWxkID0gZmFsc2UpOiBzdHJpbmcge1xuICAgIGNvbnN0IGNvbW1vbkNzcyA9IHByb2RCdWlsZFxuICAgICAgICA/ICcnXG4gICAgICAgIDogJyAgPGxpbmsgcmVsPVwic3R5bGVzaGVldFwiIGhyZWY9XCIvY29tbW9uL3NjcmVlbi1ydW50aW1lL2Rpc3QtcnVudGltZS9jb21tb24uYnVuZGxlLmNzc1wiPlxcbic7XG4gICAgcmV0dXJuIGA8IURPQ1RZUEUgaHRtbD5cbjxodG1sIGxhbmc9XCJqYVwiPlxuPGhlYWQ+XG4gIDxtZXRhIGNoYXJzZXQ9XCJVVEYtOFwiPlxuICA8bWV0YSBuYW1lPVwidmlld3BvcnRcIiBjb250ZW50PVwid2lkdGg9ZGV2aWNlLXdpZHRoLCBpbml0aWFsLXNjYWxlPTEuMFwiPlxuICA8bGluayByZWw9XCJpY29uXCIgaHJlZj1cIi9mYXZpY29uLmljb1wiPlxuJHtjb21tb25Dc3N9ICA8dGl0bGU+VUsgU2NyZWVuPC90aXRsZT5cbjwvaGVhZD5cbjxib2R5PlxuICA8ZGl2IGlkPVwiYXBwXCI+PC9kaXY+XG4gIDxzY3JpcHQgdHlwZT1cIm1vZHVsZVwiIHNyYz1cIiR7bWFpblNjcmlwdFNyY31cIj48L3NjcmlwdD5cbjwvYm9keT5cbjwvaHRtbD5cbmA7XG59XG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHNjcmVlbi1kaXNjb3ZlcnlcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHNjcmVlbi1kaXNjb3ZlcnlcXFxcc2NyZWVuLW5hbWluZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvdGF5LmR2XzNzaS9Eb2N1bWVudHMvZm5jLWFwcC9maW5hbmNpYWwtYXBwL3VrLnZ1ZS9zcmMvbWFpbi93ZWJhcHAvYnVpbGQvc2NyZWVuLWRpc2NvdmVyeS9zY3JlZW4tbmFtaW5nLnRzXCI7Ly8vIDxyZWZlcmVuY2UgdHlwZXM9XCJub2RlXCIgLz5cclxuLy8gd2ViYXBwL3ZpZXcvZmZyLzAwMS9hLyBcdTIwMTQgaW5kZXgudnVlICsgZmZyMDAxLmEudm0udHMgKFNjcmVlbk1vZGVsKVxyXG5cclxuaW1wb3J0IHBhdGggZnJvbSAncGF0aCc7XHJcblxyXG5leHBvcnQgY29uc3QgU0NSRUVOX1ZJRVdfRklMRSA9ICdpbmRleC52dWUnO1xyXG5cclxuZXhwb3J0IGNvbnN0IFdFQkFQUF9WSUVXX0RJUiA9ICd2aWV3JztcclxuXHJcbmV4cG9ydCBmdW5jdGlvbiB3ZWJhcHBWaWV3Um9vdCh3ZWJhcHBSb290OiBzdHJpbmcpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIHBhdGguam9pbih3ZWJhcHBSb290LCBXRUJBUFBfVklFV19ESVIpO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gbW9kdWxlU291cmNlUm9vdCh3ZWJhcHBSb290OiBzdHJpbmcsIG1vZHVsZVBhdGg6IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgICBjb25zdCBub3JtYWxpemVkID0gbW9kdWxlUGF0aC5yZXBsYWNlKC9cXFxcL2csICcvJykucmVwbGFjZSgvXlxcLyt8XFwvKyQvZywgJycpO1xyXG4gICAgcmV0dXJuIHBhdGguam9pbih3ZWJhcHBWaWV3Um9vdCh3ZWJhcHBSb290KSwgbm9ybWFsaXplZCk7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBzY3JlZW5EaXJQYXRoKG1vZHVsZVJvb3Q6IHN0cmluZywgc2NyZWVuSWQ6IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgICByZXR1cm4gcGF0aC5qb2luKG1vZHVsZVJvb3QsIHNjcmVlbklkKTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIG1vZHVsZUtleUZyb21QYXRoKG1vZHVsZVBhdGg6IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgICByZXR1cm4gbW9kdWxlUGF0aC5yZXBsYWNlKC9cXFxcL2csICcvJykucmVwbGFjZSgvXFwvL2csICcnKTtcclxufVxyXG5cclxuLyoqIFRlbXBsYXRlIG1cdTAwRTBuIGhcdTAwRUNuaCBcdTIwMTQgdFx1MDBFQW4gY1x1MUVEMSBcdTAxMTFcdTFFQ0JuaCAqL1xyXG5leHBvcnQgZnVuY3Rpb24gc2NyZWVuVmlld0ZpbGUoKTogc3RyaW5nIHtcclxuICAgIHJldHVybiBTQ1JFRU5fVklFV19GSUxFO1xyXG59XHJcblxyXG4vKiogU2NyZWVuTW9kZWwgKyBlbnRyeSBAQmVhbiBcdTIwMTQgbG9naWMgVHlwZVNjcmlwdCArIFZpZXcgYmluZGluZyAqL1xyXG5leHBvcnQgZnVuY3Rpb24gc2NyZWVuTW9kZWxGaWxlKG1vZHVsZVBhdGg6IHN0cmluZywgc2NyZWVuSWQ6IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgICByZXR1cm4gYCR7bW9kdWxlS2V5RnJvbVBhdGgobW9kdWxlUGF0aCl9LiR7c2NyZWVuSWR9LnZtLnRzYDtcclxufVxyXG5cclxuLyoqIEBkZXByZWNhdGVkICoubWFpbi50cyBiXHUxRUNGIFx1MjAxNCBnaVx1MUVEMW5nIHNjcmVlbk1vZGVsRmlsZSAqL1xyXG5leHBvcnQgZnVuY3Rpb24gc2NyZWVuTWFpbkZpbGUobW9kdWxlUGF0aDogc3RyaW5nLCBzY3JlZW5JZDogc3RyaW5nKTogc3RyaW5nIHtcclxuICAgIHJldHVybiBzY3JlZW5Nb2RlbEZpbGUobW9kdWxlUGF0aCwgc2NyZWVuSWQpO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gc2NyZWVuU3R5bGVGaWxlKG1vZHVsZVBhdGg6IHN0cmluZywgc2NyZWVuSWQ6IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgICByZXR1cm4gYCR7bW9kdWxlS2V5RnJvbVBhdGgobW9kdWxlUGF0aCl9LiR7c2NyZWVuSWR9LnN0eWxlLmNzc2A7XHJcbn1cclxuXHJcbi8qKiBAZGVwcmVjYXRlZCAqLnZtLnZ1ZSBjXHUwMTY5IFx1MjAxNCBkXHUwMEY5bmcga2hpIG1pZ3JhdGUgKi9cclxuZXhwb3J0IGZ1bmN0aW9uIHNjcmVlblZtRmlsZShtb2R1bGVQYXRoOiBzdHJpbmcsIHNjcmVlbklkOiBzdHJpbmcpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIGAke21vZHVsZUtleUZyb21QYXRoKG1vZHVsZVBhdGgpfS4ke3NjcmVlbklkfS52bS52dWVgO1xyXG59XHJcbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcdnVlLXVpXFxcXHNyY1xcXFxyZXF1ZXN0XCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx0YXkuZHZfM3NpXFxcXERvY3VtZW50c1xcXFxmbmMtYXBwXFxcXGZpbmFuY2lhbC1hcHBcXFxcdWsudnVlXFxcXHNyY1xcXFxtYWluXFxcXHdlYmFwcFxcXFx2dWUtdWlcXFxcc3JjXFxcXHJlcXVlc3RcXFxccXVlcnktc3RyaW5nLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy90YXkuZHZfM3NpL0RvY3VtZW50cy9mbmMtYXBwL2ZpbmFuY2lhbC1hcHAvdWsudnVlL3NyYy9tYWluL3dlYmFwcC92dWUtdWkvc3JjL3JlcXVlc3QvcXVlcnktc3RyaW5nLnRzXCI7XHVGRUZGLyoqIGJhc2Uud2ViIG50cy51ay5yZXF1ZXN0LlF1ZXJ5U3RyaW5nICovXHJcblxyXG5leHBvcnQgY2xhc3MgUXVlcnlTdHJpbmcge1xyXG4gICAgaXRlbXM6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7fTtcclxuXHJcbiAgICBzdGF0aWMgcGFyc2VVcmwodXJsOiBzdHJpbmcpOiBRdWVyeVN0cmluZyB7XHJcbiAgICAgICAgY29uc3QgaW5zdGFuY2UgPSBuZXcgUXVlcnlTdHJpbmcoKTtcclxuICAgICAgICBjb25zdCBxdWVyeVN0cmluZyA9IHVybC5zcGxpdCgnPycpWzFdO1xyXG4gICAgICAgIGlmIChxdWVyeVN0cmluZykge1xyXG4gICAgICAgICAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIHF1ZXJ5U3RyaW5nLnNwbGl0KCcmJykpIHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IFtrLCB2XSA9IGVudHJ5LnNwbGl0KCc9Jyk7XHJcbiAgICAgICAgICAgICAgICBpZiAoaykgaW5zdGFuY2Uuc2V0KGssIHYgPz8gJycpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHJldHVybiBpbnN0YW5jZTtcclxuICAgIH1cclxuXHJcbiAgICBzdGF0aWMgYnVpbGQoZW50cmllc09iajogUmVjb3JkPHN0cmluZywgYW55Pik6IFF1ZXJ5U3RyaW5nIHtcclxuICAgICAgICBjb25zdCBpbnN0YW5jZSA9IG5ldyBRdWVyeVN0cmluZygpO1xyXG4gICAgICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKGVudHJpZXNPYmopKSB7XHJcbiAgICAgICAgICAgIGluc3RhbmNlLnNldChrZXksIFN0cmluZyhlbnRyaWVzT2JqW2tleV0gPz8gJycpKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgcmV0dXJuIGluc3RhbmNlO1xyXG4gICAgfVxyXG5cclxuICAgIGdldChrZXk6IHN0cmluZyk6IHN0cmluZyB8IHVuZGVmaW5lZCB7XHJcbiAgICAgICAgcmV0dXJuIHRoaXMuaXRlbXNba2V5XTtcclxuICAgIH1cclxuXHJcbiAgICBzZXQoa2V5OiBzdHJpbmcsIHZhbHVlOiBhbnkpOiB2b2lkIHtcclxuICAgICAgICBpZiAoIWtleSkgcmV0dXJuO1xyXG4gICAgICAgIHRoaXMuaXRlbXNba2V5XSA9IFN0cmluZyh2YWx1ZSA/PyAnJyk7XHJcbiAgICB9XHJcblxyXG4gICAgcmVtb3ZlKGtleTogc3RyaW5nKTogdm9pZCB7XHJcbiAgICAgICAgZGVsZXRlIHRoaXMuaXRlbXNba2V5XTtcclxuICAgIH1cclxuXHJcbiAgICBtZXJnZUZyb20ob3RoZXI6IFF1ZXJ5U3RyaW5nKTogdm9pZCB7XHJcbiAgICAgICAgT2JqZWN0LmFzc2lnbih0aGlzLml0ZW1zLCBvdGhlci5pdGVtcyk7XHJcbiAgICB9XHJcblxyXG4gICAgY291bnQoKTogbnVtYmVyIHtcclxuICAgICAgICByZXR1cm4gT2JqZWN0LmtleXModGhpcy5pdGVtcykubGVuZ3RoO1xyXG4gICAgfVxyXG5cclxuICAgIGhhc0l0ZW1zKCk6IGJvb2xlYW4ge1xyXG4gICAgICAgIHJldHVybiB0aGlzLmNvdW50KCkgIT09IDA7XHJcbiAgICB9XHJcblxyXG4gICAgc2VyaWFsaXplKCk6IHN0cmluZyB7XHJcbiAgICAgICAgcmV0dXJuIE9iamVjdC5rZXlzKHRoaXMuaXRlbXMpXHJcbiAgICAgICAgICAgIC5tYXAoKGtleSkgPT4gYCR7a2V5fT0ke3RoaXMuaXRlbXNba2V5XX1gKVxyXG4gICAgICAgICAgICAuam9pbignJicpO1xyXG4gICAgfVxyXG59XG5cbi8qKiBCXHUxRUMxIG1cdTFFQjd0IGdsb2JhbCBjXHUwMEY0bmcga2hhaSAod2luZG93Lm50cy51ayBcdTIwMTQgXHUwMTExXHUwMUIwXHUxRUUzYyByZWdpc3Rlck50c1VrR2xvYmFscyB0aGFtIGNoaVx1MUVCRnUuIEtoXHUwMEY0bmcgXHUwMTExXHUwMUIwXHUxRUUzYyB4XHUwMEYzYSkgKi9cbmV4cG9ydCBjb25zdCBjb21tb25fcmVxdWVzdF9xdWVyeV9zdHJpbmcgPSB7XG4gICAgUXVlcnlTdHJpbmcsXG59IGFzIGNvbnN0O1xuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx0YXkuZHZfM3NpXFxcXERvY3VtZW50c1xcXFxmbmMtYXBwXFxcXGZpbmFuY2lhbC1hcHBcXFxcdWsudnVlXFxcXHNyY1xcXFxtYWluXFxcXHdlYmFwcFxcXFx2dWUtdWlcXFxcc3JjXFxcXHJlcXVlc3RcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXHZ1ZS11aVxcXFxzcmNcXFxccmVxdWVzdFxcXFxsb2NhdG9yLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy90YXkuZHZfM3NpL0RvY3VtZW50cy9mbmMtYXBwL2ZpbmFuY2lhbC1hcHAvdWsudnVlL3NyYy9tYWluL3dlYmFwcC92dWUtdWkvc3JjL3JlcXVlc3QvbG9jYXRvci50c1wiO2ltcG9ydCB7UXVlcnlTdHJpbmd9IGZyb20gJy4vcXVlcnktc3RyaW5nJztcblxuZXhwb3J0IHR5cGUgV2ViQXBwSWQgPSAnY29tanMnIHwgJ2NvbScgfCAncHInIHwgJ2F0JyB8ICdocicgfCAnY2xvdWQnIHwgJ2luJyB8ICdoYycgfCAnbGMnIHwgJ2ZuJztcblxuLyoqIEZhbGxiYWNrIGtoaSBVUkwgY2hcdTAxQjBhIGNcdTAwRjMgcHJlZml4IG50cy51ay4qLndlYiAoZGV2IFZpdGUgYmFzZT0vKSAqL1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfV0VCX0FQUF9JRDogV2ViQXBwSWQgPSAnZm4nO1xuXG5leHBvcnQgY29uc3QgV0VCX0FQUF9OQU1FOiBSZWNvcmQ8V2ViQXBwSWQsIHN0cmluZz4gPSB7XG4gICAgY29tanM6ICdudHMudWsuY29tLmpzLndlYicsXG4gICAgY29tOiAnbnRzLnVrLmNvbS53ZWInLFxuICAgIHByOiAnbnRzLnVrLnByLndlYicsXG4gICAgYXQ6ICdudHMudWsuYXQud2ViJyxcbiAgICBocjogJ250cy51ay5oci53ZWInLFxuICAgIGNsb3VkOiAnbnRzLnVrLmNsb3VkLndlYicsXG4gICAgaW46ICdudHMudWsuaW4ud2ViJyxcbiAgICBoYzogJ250cy51ay5oYy53ZWInLFxuICAgIGxjOiAnbnRzLnVrLmxjLndlYicsXG4gICAgZm46ICdudHMudWsuZm4ud2ViJyxcbn07XG5cbmV4cG9ydCBjb25zdCBJU19GUk9NX01FTlUgPSAnbnRzLnVrLnVpLkZST01fTUVOVSc7XG5leHBvcnQgY29uc3QgYWpheFJvb3REaXIgPSAnd2ViYXBpLyc7XG5cbi8qKlxuICogV2ViQVBJIFx1MzA2RVx1N0Q3Nlx1NUJGRSBVUkwgXHUyMDE0IG9yaWdpbiArIC97d2ViQXBwfS93ZWJhcGkve3BhdGh9XG4gKiBTUEEgXHUzMDZFXHU2REYxXHUzMDQ0IHZpZXcgXHUzMDY3XHUzMDgyIHNpdGVSb290IFx1MzA2RVx1NzZGOFx1NUJGRVx1ODlFM1x1NkM3QVx1MzA2Qlx1NEY5RFx1NUI1OFx1MzA1N1x1MzA2QVx1MzA0NFxuICovXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRXZWJBcGlVcmwocGF0aDogc3RyaW5nLCB3ZWJBcHBJZD86IFdlYkFwcElkKTogc3RyaW5nIHtcbiAgICBjb25zdCBpZDogV2ViQXBwSWQgPSB3ZWJBcHBJZCA/PyBsb2NhdGlvbi5jdXJyZW50QXBwSWQgPz8gREVGQVVMVF9XRUJfQVBQX0lEO1xuICAgIGNvbnN0IGFwcCA9IFdFQl9BUFBfTkFNRVtpZF07XG4gICAgY29uc3QgY2xlYW5QYXRoID0gcGF0aC5yZXBsYWNlKC9eXFwvKy8sICcnKTtcbiAgICBjb25zdCBhcGlSb290ID0gYWpheFJvb3REaXIucmVwbGFjZSgvXFwvKyQvLCAnJyk7XG4gICAgY29uc3QgcmVsYXRpdmUgPSBbYXBwLCBhcGlSb290LCBjbGVhblBhdGhdLmZpbHRlcihCb29sZWFuKS5qb2luKCcvJyk7XG5cbiAgICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgY29uc3Qgb3JpZ2luID0gd2luZG93LmxvY2F0aW9uLm9yaWdpbi5yZXBsYWNlKC9cXC8rJC8sICcnKTtcbiAgICAgICAgcmV0dXJuIGAke29yaWdpbn0vJHtyZWxhdGl2ZX1gO1xuICAgIH1cbiAgICByZXR1cm4gYC8ke3JlbGF0aXZlfWA7XG59XG5cbi8qKiBiYXNlLndlYiBMb2NhdG9yICovXG5leHBvcnQgY2xhc3MgTG9jYXRvciB7XG4gICAgcmF3VXJsOiBzdHJpbmc7XG4gICAgcXVlcnlTdHJpbmc6IFF1ZXJ5U3RyaW5nO1xuICAgIGlzRnJvbU1lbnUgPSBmYWxzZTtcblxuICAgIGNvbnN0cnVjdG9yKHVybDogc3RyaW5nKSB7XG4gICAgICAgIHRoaXMucmF3VXJsID0gdXJsLnNwbGl0KCc/JylbMF07XG4gICAgICAgIHRoaXMucXVlcnlTdHJpbmcgPSBRdWVyeVN0cmluZy5wYXJzZVVybCh1cmwpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgaWYgKGxvY2FsU3RvcmFnZS5nZXRJdGVtKElTX0ZST01fTUVOVSkgPT09ICd0cnVlJykge1xuICAgICAgICAgICAgICAgIHRoaXMuaXNGcm9tTWVudSA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShJU19GUk9NX01FTlUsICdmYWxzZScpO1xuICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgIC8qIHByaXZhdGUgbW9kZSAqL1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgc2VyaWFsaXplKCk6IHN0cmluZyB7XG4gICAgICAgIHJldHVybiB0aGlzLnF1ZXJ5U3RyaW5nLmhhc0l0ZW1zKClcbiAgICAgICAgICAgID8gYCR7dGhpcy5yYXdVcmx9PyR7dGhpcy5xdWVyeVN0cmluZy5zZXJpYWxpemUoKX1gXG4gICAgICAgICAgICA6IHRoaXMucmF3VXJsO1xuICAgIH1cblxuICAgIGlzVGltZW91dFBhZ2UoKTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiB0aGlzLnJhd1VybC5pbmRleE9mKCdzZXNzaW9udGltZW91dCcpID49IDA7XG4gICAgfVxuXG4gICAgbWVyZ2VSZWxhdGl2ZVBhdGgocmVsYXRpdmVQYXRoOiBzdHJpbmcpOiBMb2NhdG9yIHtcbiAgICAgICAgY29uc3Qgc3RhY2sgPSB0aGlzLnJhd1VybC5zcGxpdCgnLycpO1xuICAgICAgICBjb25zdCBwYXJ0cyA9IHJlbGF0aXZlUGF0aC5zcGxpdCgnPycpWzBdLnNwbGl0KCcvJyk7XG4gICAgICAgIGNvbnN0IHF1ZXJ5U3RyaW5nVG9BZGQgPSBRdWVyeVN0cmluZy5wYXJzZVVybChyZWxhdGl2ZVBhdGgpO1xuICAgICAgICBzdGFjay5wb3AoKTtcbiAgICAgICAgaWYgKHBhcnRzWzBdID09PSAnJykgcGFydHMuc2hpZnQoKTtcbiAgICAgICAgZm9yIChjb25zdCBwYXJ0IG9mIHBhcnRzKSB7XG4gICAgICAgICAgICBpZiAocGFydCA9PT0gJy4nKSBjb250aW51ZTtcbiAgICAgICAgICAgIGlmIChwYXJ0ID09PSAnLi4nKSBzdGFjay5wb3AoKTtcbiAgICAgICAgICAgIGVsc2Ugc3RhY2sucHVzaChwYXJ0KTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBxcyA9IHF1ZXJ5U3RyaW5nVG9BZGQuaGFzSXRlbXMoKSA/IGA/JHtxdWVyeVN0cmluZ1RvQWRkLnNlcmlhbGl6ZSgpfWAgOiAnJztcbiAgICAgICAgcmV0dXJuIG5ldyBMb2NhdG9yKGAke3N0YWNrLmpvaW4oJy8nKX0ke3FzfWApO1xuICAgIH1cbn1cblxuZnVuY3Rpb24gZGV0ZWN0QXBwSWRGcm9tUGF0aG5hbWUoKTogV2ViQXBwSWQgfCB1bmRlZmluZWQge1xuICAgIGlmICh0eXBlb2Ygd2luZG93ID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBjb25zdCBwYXRoID0gd2luZG93LmxvY2F0aW9uLnBhdGhuYW1lO1xuICAgIC8qKiBMb25nZXN0IHByZWZpeCBmaXJzdCBcdTIwMTQgdHJcdTAwRTFuaCBjb20ga2hcdTFFREJwIG5oXHUxRUE3bSB0clx1MDFCMFx1MUVEQmMgY29tanMgLyBmbiAqL1xuICAgIGNvbnN0IGlkcyA9IChPYmplY3Qua2V5cyhXRUJfQVBQX05BTUUpIGFzIFdlYkFwcElkW10pLnNvcnQoXG4gICAgICAgIChhLCBiKSA9PiBXRUJfQVBQX05BTUVbYl0ubGVuZ3RoIC0gV0VCX0FQUF9OQU1FW2FdLmxlbmd0aCxcbiAgICApO1xuICAgIGZvciAoY29uc3QgaWQgb2YgaWRzKSB7XG4gICAgICAgIGNvbnN0IG1hcmtlciA9IGAvJHtXRUJfQVBQX05BTUVbaWRdfS9gO1xuICAgICAgICBpZiAocGF0aC5zdGFydHNXaXRoKG1hcmtlcikpIHtcbiAgICAgICAgICAgIHJldHVybiBpZDtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5mdW5jdGlvbiBkZXRlY3RBcHBJZChhcHBSb290VXJsOiBzdHJpbmcpOiBXZWJBcHBJZCB8IHVuZGVmaW5lZCB7XG4gICAgY29uc3QgcGFydHMgPSBhcHBSb290VXJsLnNwbGl0KCcvJykuZmlsdGVyKEJvb2xlYW4pO1xuICAgIGNvbnN0IG5hbWUgPSBwYXJ0c1twYXJ0cy5sZW5ndGggLSAxXSA/PyBwYXJ0c1twYXJ0cy5sZW5ndGggLSAyXTtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIE9iamVjdC5rZXlzKFdFQl9BUFBfTkFNRSkgYXMgV2ViQXBwSWRbXSkge1xuICAgICAgICBpZiAobmFtZSA9PT0gV0VCX0FQUF9OQU1FW2lkXSkgcmV0dXJuIGlkO1xuICAgIH1cbiAgICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgY29uc3QgbG9jYXRpb246IGFueSA9IHtcbiAgICBnZXQgY3VycmVudCgpOiBMb2NhdG9yIHtcbiAgICAgICAgcmV0dXJuIG5ldyBMb2NhdG9yKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnID8gd2luZG93LmxvY2F0aW9uLmhyZWYgOiAnLycpO1xuICAgIH0sXG4gICAgZ2V0IGFwcFJvb3QoKTogTG9jYXRvciB7XG4gICAgICAgIGNvbnN0IHJvb3QgPSAod2luZG93IGFzIFdpbmRvdyAmIHsgX192aWV3Q29udGV4dD86IHsgcm9vdFBhdGg/OiBzdHJpbmcgfSB9KS5fX3ZpZXdDb250ZXh0XG4gICAgICAgICAgICA/LnJvb3RQYXRoID8/ICcvJztcbiAgICAgICAgcmV0dXJuIGxvY2F0aW9uLmN1cnJlbnQubWVyZ2VSZWxhdGl2ZVBhdGgocm9vdCk7XG4gICAgfSxcbiAgICBnZXQgc2l0ZVJvb3QoKTogTG9jYXRvciB7XG4gICAgICAgIHJldHVybiBsb2NhdGlvbi5hcHBSb290Lm1lcmdlUmVsYXRpdmVQYXRoKCcuLi8nKTtcbiAgICB9LFxuICAgIGdldCBjdXJyZW50QXBwSWQoKTogV2ViQXBwSWQgfCB1bmRlZmluZWQge1xuICAgICAgICByZXR1cm4gZGV0ZWN0QXBwSWRGcm9tUGF0aG5hbWUoKSA/PyBkZXRlY3RBcHBJZChsb2NhdGlvbi5hcHBSb290LnNlcmlhbGl6ZSgpKTtcbiAgICB9LFxuICAgIGlzSGNXZWIoKTogYm9vbGVhbiB7XG4gICAgICAgIHJldHVybiBsb2NhdGlvbi5jdXJyZW50QXBwSWQgPT09ICdoYyc7XG4gICAgfSxcbn07XG5cbi8qKiBCXHUxRUMxIG1cdTFFQjd0IGdsb2JhbCBjXHUwMEY0bmcga2hhaSAod2luZG93Lm50cy51ayBcdTIwMTQgXHUwMTExXHUwMUIwXHUxRUUzYyByZWdpc3Rlck50c1VrR2xvYmFscyB0aGFtIGNoaVx1MUVCRnUuIEtoXHUwMEY0bmcgXHUwMTExXHUwMUIwXHUxRUUzYyB4XHUwMEYzYSkgKi9cbmV4cG9ydCBjb25zdCBjb21tb25fcmVxdWVzdF9sb2NhdG9yID0ge1xuICAgIElTX0ZST01fTUVOVSxcbiAgICBMb2NhdG9yLFxuICAgIFdFQl9BUFBfTkFNRSxcbiAgICBhamF4Um9vdERpcixcbiAgICBidWlsZFdlYkFwaVVybCxcbiAgICBsb2NhdGlvbixcbn0gYXMgY29uc3Q7XG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXHNjcmVlbi1ydW50aW1lXFxcXHNyY1xcXFx1cmxcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXHNjcmVlbi1ydW50aW1lXFxcXHNyY1xcXFx1cmxcXFxcYXBwLWNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvdGF5LmR2XzNzaS9Eb2N1bWVudHMvZm5jLWFwcC9maW5hbmNpYWwtYXBwL3VrLnZ1ZS9zcmMvbWFpbi93ZWJhcHAvc2NyZWVuLXJ1bnRpbWUvc3JjL3VybC9hcHAtY29uZmlnLnRzXCI7aW1wb3J0IHR5cGUgeyBXZWJBcHBJZCB9IGZyb20gJy4uLy4uLy4uL3Z1ZS11aS9zcmMvcmVxdWVzdC9sb2NhdG9yJztcblxuLyoqIFdlYkFwcCBtXHUxRUI3YyBcdTAxMTFcdTFFQ0JuaCBjXHUxRUU3YSByZXBvIHVrLmZuIFx1MjAxNCBoXHUxRUM3IHRoXHUxRUQxbmcga2hcdTAwRTFjIHRoYW0gY2hpXHUxRUJGdSBsb2NhdG9yLldFQl9BUFBfTkFNRSAqL1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfV0VCX0FQUF9JRDogV2ViQXBwSWQgPSAnZm4nO1xuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx0YXkuZHZfM3NpXFxcXERvY3VtZW50c1xcXFxmbmMtYXBwXFxcXGZpbmFuY2lhbC1hcHBcXFxcdWsudnVlXFxcXHNyY1xcXFxtYWluXFxcXHdlYmFwcFxcXFxzY3JlZW4tcnVudGltZVxcXFxzcmNcXFxcdXJsXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx0YXkuZHZfM3NpXFxcXERvY3VtZW50c1xcXFxmbmMtYXBwXFxcXGZpbmFuY2lhbC1hcHBcXFxcdWsudnVlXFxcXHNyY1xcXFxtYWluXFxcXHdlYmFwcFxcXFxzY3JlZW4tcnVudGltZVxcXFxzcmNcXFxcdXJsXFxcXHZpZXctcm91dGluZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvdGF5LmR2XzNzaS9Eb2N1bWVudHMvZm5jLWFwcC9maW5hbmNpYWwtYXBwL3VrLnZ1ZS9zcmMvbWFpbi93ZWJhcHAvc2NyZWVuLXJ1bnRpbWUvc3JjL3VybC92aWV3LXJvdXRpbmcudHNcIjsvKipcbiAqIFZpZXcgLyBBUEkgVVJMIFx1MjAxNCB0dVx1MDBFMm4gdGhlbyBsb2NhdG9yLnRzIChXRUJfQVBQX05BTUUsIGxvY2F0aW9uKS5cbiAqIE1cdTFFQ0RpIFdlYkFwcCAoZm4sIGNvbSwgYXQsIFx1MjAyNikgZFx1MDBGOW5nIHJlc29sdmVXZWJBcHBJZCArIFdFQl9BUFBfTkFNRSBcdTIwMTQga2hcdTAwRjRuZyBoYXJkY29kZSBwYXRoLlxuICovXG5pbXBvcnQge1xuICAgIGFqYXhSb290RGlyLFxuICAgIGxvY2F0aW9uLFxuICAgIFdFQl9BUFBfTkFNRSxcbiAgICB0eXBlIFdlYkFwcElkLFxufSBmcm9tICcuLi8uLi8uLi92dWUtdWkvc3JjL3JlcXVlc3QvbG9jYXRvcic7XG5pbXBvcnQgeyBERUZBVUxUX1dFQl9BUFBfSUQgfSBmcm9tICcuL2FwcC1jb25maWcnO1xuXG5leHBvcnQgeyBERUZBVUxUX1dFQl9BUFBfSUQgfTtcbmV4cG9ydCB7IGFqYXhSb290RGlyLCBsb2NhdGlvbiwgV0VCX0FQUF9OQU1FLCB0eXBlIFdlYkFwcElkIH07XG5cbi8qKiBSdW50aW1lOiBsb2NhdGlvbi5jdXJyZW50QXBwSWQgXHUyMTkyIG5cdTFFQkZ1IGtoXHUwMEY0bmcgcGhcdTAwRTF0IGhpXHUxRUM3biB0aFx1MDBFQyBERUZBVUxUX1dFQl9BUFBfSUQgKi9cbmV4cG9ydCBmdW5jdGlvbiByZXNvbHZlV2ViQXBwSWQoYXBwSWQ/OiBXZWJBcHBJZCk6IFdlYkFwcElkIHtcbiAgICBpZiAoYXBwSWQpIHtcbiAgICAgICAgcmV0dXJuIGFwcElkO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIGdsb2JhbFRoaXMgIT09ICd1bmRlZmluZWQnICYmICd3aW5kb3cnIGluIGdsb2JhbFRoaXMpIHtcbiAgICAgICAgcmV0dXJuIGxvY2F0aW9uLmN1cnJlbnRBcHBJZCA/PyBERUZBVUxUX1dFQl9BUFBfSUQ7XG4gICAgfVxuICAgIHJldHVybiBERUZBVUxUX1dFQl9BUFBfSUQ7XG59XG5cbi8qKiBUXHUwMEVBbiBXZWJBcHAgXHUyMDE0IHZcdTAwRUQgZFx1MUVFNTogZm4gXHUyMTkyIG50cy51ay5mbi53ZWIgKi9cbmV4cG9ydCBmdW5jdGlvbiB3ZWJBcHBOYW1lKGFwcElkPzogV2ViQXBwSWQpOiBzdHJpbmcge1xuICAgIHJldHVybiBXRUJfQVBQX05BTUVbcmVzb2x2ZVdlYkFwcElkKGFwcElkKV07XG59XG5cbi8qKiBtb2R1bGVQYXRoIFx1MjE5MiB2aWV3IGJhc2UgXHUyMDE0IHZcdTAwRUQgZFx1MUVFNTogZmZyLzAwMSBcdTIxOTIgL250cy51ay5mbi53ZWIvdmlldy9mZnIvMDAxLyAqL1xuZXhwb3J0IGZ1bmN0aW9uIHZpZXdCYXNlRm9yKG1vZHVsZVBhdGg6IHN0cmluZywgYXBwSWQ/OiBXZWJBcHBJZCk6IHN0cmluZyB7XG4gICAgY29uc3Qgbm9ybWFsaXplZCA9IG1vZHVsZVBhdGgucmVwbGFjZSgvXFxcXC9nLCAnLycpLnJlcGxhY2UoL15cXC8rfFxcLyskL2csICcnKTtcbiAgICByZXR1cm4gYC8ke3dlYkFwcE5hbWUoYXBwSWQpfS92aWV3LyR7bm9ybWFsaXplZH0vYDtcbn1cblxuLyoqIFJFU1QgQVBJIHByZWZpeCBcdTIwMTQgZ2lcdTFFRDFuZyBhamF4LnRzOiB3ZWJhcGkvICovXG5leHBvcnQgZnVuY3Rpb24gd2ViQXBpQmFzZUZvcihhcHBJZD86IFdlYkFwcElkKTogc3RyaW5nIHtcbiAgICBjb25zdCByb290ID0gYWpheFJvb3REaXIuZW5kc1dpdGgoJy8nKSA/IGFqYXhSb290RGlyLnNsaWNlKDAsIC0xKSA6IGFqYXhSb290RGlyO1xuICAgIHJldHVybiBgLyR7d2ViQXBwTmFtZShhcHBJZCl9LyR7cm9vdH1gO1xufVxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx0YXkuZHZfM3NpXFxcXERvY3VtZW50c1xcXFxmbmMtYXBwXFxcXGZpbmFuY2lhbC1hcHBcXFxcdWsudnVlXFxcXHNyY1xcXFxtYWluXFxcXHdlYmFwcFxcXFxidWlsZFxcXFxzY3JlZW4tZGlzY292ZXJ5XCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx0YXkuZHZfM3NpXFxcXERvY3VtZW50c1xcXFxmbmMtYXBwXFxcXGZpbmFuY2lhbC1hcHBcXFxcdWsudnVlXFxcXHNyY1xcXFxtYWluXFxcXHdlYmFwcFxcXFxidWlsZFxcXFxzY3JlZW4tZGlzY292ZXJ5XFxcXGRpc2NvdmVyLW1vZHVsZXMudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L1VzZXJzL3RheS5kdl8zc2kvRG9jdW1lbnRzL2ZuYy1hcHAvZmluYW5jaWFsLWFwcC91ay52dWUvc3JjL21haW4vd2ViYXBwL2J1aWxkL3NjcmVlbi1kaXNjb3ZlcnkvZGlzY292ZXItbW9kdWxlcy50c1wiOy8vLyA8cmVmZXJlbmNlIHR5cGVzPVwibm9kZVwiIC8+XG4vKipcbiAqIERpc2NvdmVyeSByZS1leHBvcnQgXHUyMDE0IHNpbmdsZSBzb3VyY2U6IGRpc2NvdmVyLXNjcmVlbi1tb2R1bGVzLmNqc1xuICovXG5pbXBvcnQgeyBjcmVhdGVSZXF1aXJlIH0gZnJvbSAnbm9kZTptb2R1bGUnO1xuaW1wb3J0IHBhdGggZnJvbSAncGF0aCc7XG5pbXBvcnQgeyBmaWxlVVJMVG9QYXRoIH0gZnJvbSAndXJsJztcblxuY29uc3QgcmVxdWlyZSA9IGNyZWF0ZVJlcXVpcmUoaW1wb3J0Lm1ldGEudXJsKTtcbmNvbnN0IGJ1aWxkRGlyID0gcGF0aC5kaXJuYW1lKGZpbGVVUkxUb1BhdGgoaW1wb3J0Lm1ldGEudXJsKSk7XG5jb25zdCBjb3JlID0gcmVxdWlyZShwYXRoLmpvaW4oYnVpbGREaXIsICdkaXNjb3Zlci1zY3JlZW4tbW9kdWxlcy5janMnKSk7XG5cbmV4cG9ydCBjb25zdCB7XG4gICAgV0VCX0FQUF9OQU1FLFxuICAgIERFRkFVTFRfV0VCX0FQUF9JRCxcbiAgICB3ZWJBcHBOYW1lLFxuICAgIGRpc2NvdmVyTW9kdWxlcyxcbiAgICBpc01vZHVsZVJvb3QsXG4gICAgbm9ybWFsaXplTW9kdWxlUGF0aCxcbiAgICBhc3NlcnRNb2R1bGVFeGlzdHMsXG4gICAgZGVmYXVsdERldlBvcnRGb3IsXG4gICAgdmlld0Jhc2VGb3IsXG4gICAgd2ViQXBpQmFzZUZvcixcbiAgICB3ZWJhcHBWaWV3Um9vdCxcbiAgICBtb2R1bGVTb3VyY2VSb290LFxuICAgIGdldFdlYmFwcFJvb3QsXG4gICAgZ2V0V2ViYXBwUm9vdEZvck1vZHVsZSxcbiAgICByZXNvbHZlV2ViQXBwSWRGb3JNb2R1bGUsXG59ID0gY29yZTtcbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxcc2NyZWVuLWRpc2NvdmVyeVwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxcc2NyZWVuLWRpc2NvdmVyeVxcXFxzY3JlZW4tbW9kdWxlcy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvdGF5LmR2XzNzaS9Eb2N1bWVudHMvZm5jLWFwcC9maW5hbmNpYWwtYXBwL3VrLnZ1ZS9zcmMvbWFpbi93ZWJhcHAvYnVpbGQvc2NyZWVuLWRpc2NvdmVyeS9zY3JlZW4tbW9kdWxlcy50c1wiOy8vLyA8cmVmZXJlbmNlIHR5cGVzPVwibm9kZVwiIC8+XG4vKipcbiAqIENcdTFFQTV1IGhcdTAwRUNuaCBidWlsZC9kZXYgbW9kdWxlIG1cdTAwRTBuIGhcdTAwRUNuaCBcdTIwMTQgYnVpbGQvc2NyZWVuLWRpc2NvdmVyeSBsXHUwMEUwIHNpbmdsZS1zb3VyY2VcbiAqL1xuaW1wb3J0IHBhdGggZnJvbSAnbm9kZTpwYXRoJztcbmltcG9ydCB7XG4gICAgYXNzZXJ0TW9kdWxlRXhpc3RzLFxuICAgIGRlZmF1bHREZXZQb3J0Rm9yLFxuICAgIGRpc2NvdmVyTW9kdWxlcyxcbiAgICBub3JtYWxpemVNb2R1bGVQYXRoLFxufSBmcm9tICcuL2Rpc2NvdmVyLW1vZHVsZXMnO1xuaW1wb3J0IHsgbW9kdWxlU291cmNlUm9vdCB9IGZyb20gJy4vc2NyZWVuLW5hbWluZyc7XG5cbmV4cG9ydCB0eXBlIFNjcmVlbk1vZHVsZURlZiA9IHtcbiAgICAvKiogPz8/bmcgZD9uIGxvZ2ljICh2ZDogYGZmci8wMDFgKSA/IHNvdXJjZSB0P2kgYHdlYmFwcC92aWV3L2Zmci8wMDFgICovXG4gICAgbW9kdWxlUGF0aDogc3RyaW5nO1xuICAgIC8qKiBQb3J0IFZpdGUgZGV2IHNlcnZlciBjaG8gbW9kdWxlIG5heSAqL1xuICAgIGRldlBvcnQ6IG51bWJlcjtcbn07XG5cbmV4cG9ydCB7XG4gICAgREVGQVVMVF9XRUJfQVBQX0lELFxuICAgIHJlc29sdmVXZWJBcHBJZCxcbiAgICB2aWV3QmFzZUZvcixcbiAgICB3ZWJBcGlCYXNlRm9yLFxuICAgIHdlYkFwcE5hbWUsXG4gICAgV0VCX0FQUF9OQU1FLFxufSBmcm9tICcuLi8uLi9zY3JlZW4tcnVudGltZS9zcmMvdXJsL3ZpZXctcm91dGluZyc7XG5cbi8qKlxuICogR2hpID9lIHR1PyBjaD9uIHRoZW8gbW9kdWxlIChjaD8gcG9ydCwga2hvbmcgaGFyZGNvZGUgZGFuaCBzYWNoIG1vZHVsZSkuXG4gKiBLZXkgPSBgbW9kdWxlUGF0aGAgKHZkOiBgZmZyLzAwMWApLlxuICovXG5leHBvcnQgY29uc3QgTU9EVUxFX09WRVJSSURFUzogUGFydGlhbDxSZWNvcmQ8c3RyaW5nLCB7IGRldlBvcnQ/OiBudW1iZXIgfT4+ID0ge307XG5cbmV4cG9ydCB7XG4gICAgZ2V0V2ViYXBwUm9vdCxcbiAgICBnZXRXZWJhcHBSb290Rm9yTW9kdWxlLFxuICAgIHJlc29sdmVXZWJBcHBJZEZvck1vZHVsZSxcbn0gZnJvbSAnLi9kaXNjb3Zlci1tb2R1bGVzJztcblxuLyoqXG4gKiBMaT90IGtlIG1vZHVsZSBkPz9pIGB3ZWJhcHAvdmlldy9gIChxdWV0ID8/IHF1eSkuXG4gKlxuICogQHBhcmFtIHdlYmFwcFJvb3QgYWJzb2x1dGUgcGF0aCB0P2kgYHNyYy9tYWluL3dlYmFwcGBcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGxpc3RTY3JlZW5Nb2R1bGVzKHdlYmFwcFJvb3Q6IHN0cmluZyk6IHN0cmluZ1tdIHtcbiAgICByZXR1cm4gZGlzY292ZXJNb2R1bGVzKHdlYmFwcFJvb3QpO1xufVxuXG4vKipcbiAqIFJlc29sdmUgYz91IGhpbmggbW9kdWxlOiBjaHU/biBob2EgcGF0aCwga2k/bSB0cmEgdD9uIHQ/aSwgZ2FuIHBvcnQuXG4gKlxuICogQHBhcmFtIG1vZHVsZVBhdGggcGF0aCBuZz8/aSBkdW5nIHRydXk/biAodmQ6IGBmZnIvMDAxYClcbiAqIEBwYXJhbSB3ZWJhcHBSb290IGFic29sdXRlIHBhdGggdD9pIGB3ZWJhcHAvYFxuICogQHRocm93cyBuP3Uga2hvbmcgcGg/aSBtb2R1bGUgaD9wIGw/ICh0aGk/dSBge21vZHVsZUtleX0ue3NjcmVlbklkfS52bS52dWVgKVxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x2ZU1vZHVsZURlZihtb2R1bGVQYXRoOiBzdHJpbmcsIHdlYmFwcFJvb3Q6IHN0cmluZyk6IFNjcmVlbk1vZHVsZURlZiB7XG4gICAgY29uc3Qgbm9ybWFsaXplZCA9IGFzc2VydE1vZHVsZUV4aXN0cyh3ZWJhcHBSb290LCBtb2R1bGVQYXRoKTtcbiAgICBjb25zdCBvdmVycmlkZSA9IE1PRFVMRV9PVkVSUklERVNbbm9ybWFsaXplZF07XG4gICAgcmV0dXJuIHtcbiAgICAgICAgbW9kdWxlUGF0aDogbm9ybWFsaXplZCxcbiAgICAgICAgZGV2UG9ydDogb3ZlcnJpZGU/LmRldlBvcnQgPz8gZGVmYXVsdERldlBvcnRGb3Iobm9ybWFsaXplZCksXG4gICAgfTtcbn1cblxuLyoqXG4gKiBUcj8gdj8gYWJzb2x1dGUgcGF0aCB0P2kgcm9vdCBjP2EgbW9kdWxlIG1hbiBoaW5oLlxuICpcbiAqIEBwYXJhbSBtb2R1bGVQYXRoIHZkOiBgZmZyLzAwMWBcbiAqIEBwYXJhbSB3ZWJhcHBSb290IGFic29sdXRlIHBhdGggdD9pIGB3ZWJhcHAvYFxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x2ZU1vZHVsZVJvb3QobW9kdWxlUGF0aDogc3RyaW5nLCB3ZWJhcHBSb290OiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIGNvbnN0IG5vcm1hbGl6ZWQgPSBhc3NlcnRNb2R1bGVFeGlzdHMod2ViYXBwUm9vdCwgbW9kdWxlUGF0aCk7XG4gICAgcmV0dXJuIG1vZHVsZVNvdXJjZVJvb3Qod2ViYXBwUm9vdCwgbm9ybWFsaXplZCk7XG59XG5cbmV4cG9ydCB7IG5vcm1hbGl6ZU1vZHVsZVBhdGggfTtcbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxccGF0aHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHBhdGhzXFxcXGNvbW1vbi1wYXRocy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvdGF5LmR2XzNzaS9Eb2N1bWVudHMvZm5jLWFwcC9maW5hbmNpYWwtYXBwL3VrLnZ1ZS9zcmMvbWFpbi93ZWJhcHAvYnVpbGQvcGF0aHMvY29tbW9uLXBhdGhzLnRzXCI7Ly8vIDxyZWZlcmVuY2UgdHlwZXM9XCJub2RlXCIgLz5cbmltcG9ydCB7IGRpcm5hbWUsIHJlc29sdmUgfSBmcm9tICdub2RlOnBhdGgnO1xuaW1wb3J0IHsgZmlsZVVSTFRvUGF0aCB9IGZyb20gJ25vZGU6dXJsJztcbmltcG9ydCB0eXBlIHsgQWxpYXMgfSBmcm9tICd2aXRlJztcblxuLyoqXG4gKiA/P25oIG5naD9hID8/P25nIGQ/biB0P3AgdHJ1bmcgY2hvIG1vbm9yZXBvIGBjb21tb24vYC5cbiAqIFNpbmdsZSBzb3VyY2Ugb2YgdHJ1dGggY2hvIFZpdGUgYWxpYXNlcywgVHlwZVNjcmlwdCBwYXRocyB2XHVGRkZEIGJ1aWxkIG91dHB1dC5cbiAqL1xuY29uc3QgY29uZmlnRGlyID0gZGlybmFtZShmaWxlVVJMVG9QYXRoKGltcG9ydC5tZXRhLnVybCkpO1xuY29uc3QgY29tbW9uUm9vdCA9IHJlc29sdmUoY29uZmlnRGlyLCAnLi4vLi4nKTtcblxuLyoqXG4gKiBDP3UgdHJcdUZGRkRjIGBjb21tb24vYDpcbiAqIC0gdnVlLXVpID8gY29tcG9uZW50IFZ1ZSAoYG50cy51ay52dWUud2ViYClcbiAqIC0gc2NyZWVuLXJ1bnRpbWUgPyBydW50aW1lIG1cdUZGRkRuIGhcdUZGRkRuaCAoYEBjb21tb24vc2NyZWVuYClcbiAqIC0gYnVpbGQvID8gcGx1Z2lucywgYnVpbGQsIGVuZ2luZSwgdG9vbHNcbiAqL1xuZXhwb3J0IGNvbnN0IENPTU1PTl9QQVRIUyA9IHtcbiAgICBjb21tb25Sb290LFxuICAgIGJ1aWxkRGlyOiByZXNvbHZlKGNvbW1vblJvb3QsICdidWlsZCcpLFxuICAgIHVpUGFja2FnZVJvb3Q6IHJlc29sdmUoY29tbW9uUm9vdCwgJ3Z1ZS11aScpLFxuICAgIHVpU3JjUm9vdDogcmVzb2x2ZShjb21tb25Sb290LCAndnVlLXVpL3NyYycpLFxuICAgIHVpUHVibGljRGlyOiByZXNvbHZlKGNvbW1vblJvb3QsICd2dWUtdWkvcHVibGljJyksXG4gICAgdWlFbnRyeTogcmVzb2x2ZShjb21tb25Sb290LCAndnVlLXVpL3NyYy9pbmRleC50cycpLFxuICAgIHVpRGlzdEpzOiByZXNvbHZlKGNvbW1vblJvb3QsICd2dWUtdWkvZGlzdC9udHMudWsudnVlLndlYi5qcycpLFxuICAgIHVpRGlzdENzczogcmVzb2x2ZShjb21tb25Sb290LCAndnVlLXVpL2Rpc3Qvc3R5bGUuY3NzJyksXG4gICAgY29tbW9uQnVuZGxlSnM6IHJlc29sdmUoY29tbW9uUm9vdCwgJ3NjcmVlbi1ydW50aW1lL2Rpc3QtcnVudGltZS9jb21tb24uYnVuZGxlLmpzJyksXG4gICAgY29tbW9uQnVuZGxlQ3NzOiByZXNvbHZlKGNvbW1vblJvb3QsICdzY3JlZW4tcnVudGltZS9kaXN0LXJ1bnRpbWUvY29tbW9uLmJ1bmRsZS5jc3MnKSxcbiAgICBzY3JlZW5QYWNrYWdlUm9vdDogcmVzb2x2ZShjb21tb25Sb290LCAnc2NyZWVuLXJ1bnRpbWUnKSxcbiAgICBzY3JlZW5SdW50aW1lRGlzdERpcjogcmVzb2x2ZShjb21tb25Sb290LCAnc2NyZWVuLXJ1bnRpbWUvZGlzdC1ydW50aW1lJyksXG4gICAgd2ViYXBwUm9vdDogY29tbW9uUm9vdCxcbiAgICB3ZWJhcHBDb25maWdEaXI6IHJlc29sdmUoY29tbW9uUm9vdCwgJ2NvbmZpZycpLFxuICAgIHNjcmVlbkRpc3RXZWJQcmVmaXg6ICcvY29tbW9uL3NjcmVlbi1ydW50aW1lL2Rpc3QnLFxuICAgIHZ1ZVJ1bnRpbWVQYXRoOiByZXNvbHZlKGNvbW1vblJvb3QsICdub2RlX21vZHVsZXMvdnVlL2Rpc3QvdnVlLnJ1bnRpbWUuZXNtLWJ1bmRsZXIuanMnKSxcbiAgICB2dWVSdW50aW1lVXJsOiAnL2NvbW1vbi9ub2RlX21vZHVsZXMvdnVlL2Rpc3QvdnVlLnJ1bnRpbWUuZXNtLWJ1bmRsZXIuanMnLFxuICAgIHZ1ZU5vZGVNb2R1bGVzVXJsOiAnL2NvbW1vbi9ub2RlX21vZHVsZXMnLFxuICAgIGNvbW1vbk5vZGVNb2R1bGVzOiByZXNvbHZlKGNvbW1vblJvb3QsICdub2RlX21vZHVsZXMnKSxcbiAgICB2aXRlQ2FjaGVEaXI6IHJlc29sdmUoY29tbW9uUm9vdCwgJ25vZGVfbW9kdWxlcy8udml0ZScpLFxufSBhcyBjb25zdDtcblxuZXhwb3J0IHR5cGUgVml0ZUFsaWFzTWFwID0gUmVjb3JkPHN0cmluZywgc3RyaW5nPjtcblxuLyoqIFZpdGUgcmVzb2x2ZSBcdTIwMTQgXHUwMUIwdSB0aVx1MDBFQW4gLnRzIHRyXHUwMUIwXHUxRURCYyAuanMgKHRyXHUwMEUxbmggZmlsZSBDSlMgY1x1MDE2OSB0cm9uZyB2dWUtdWkvc3JjIGNoZSBzb3VyY2UgVFMpICovXG5leHBvcnQgY29uc3QgVklURV9SRVNPTFZFX0VYVEVOU0lPTlMgPSBbXG4gICAgJy50cycsXG4gICAgJy50c3gnLFxuICAgICcubXRzJyxcbiAgICAnLm1qcycsXG4gICAgJy5qcycsXG4gICAgJy5qc3gnLFxuICAgICcuanNvbicsXG5dIGFzIGNvbnN0O1xuXG4vKiogaW1wb3J0IG1hcCA/IGJhcmUgYEB2dWUvKmAgKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVTY3JlZW5JbXBvcnRNYXBJbXBvcnRzKCk6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4ge1xuICAgIGNvbnN0IHsgdnVlUnVudGltZVVybCwgdnVlTm9kZU1vZHVsZXNVcmwgfSA9IENPTU1PTl9QQVRIUztcbiAgICBjb25zdCB2dWVQa2cgPSBgJHt2dWVOb2RlTW9kdWxlc1VybH0vQHZ1ZWA7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgJ0Bjb21tb24vc2NyZWVuJzogJy9jb21tb24vc2NyZWVuLXJ1bnRpbWUvZGlzdC1ydW50aW1lL2NvbW1vbi5idW5kbGUuanMnLFxuICAgICAgICAnbnRzLnVrLnZ1ZS53ZWInOiAnL2NvbW1vbi9zY3JlZW4tcnVudGltZS9kaXN0LXJ1bnRpbWUvY29tbW9uLmJ1bmRsZS5qcycsXG4gICAgICAgIHZ1ZTogdnVlUnVudGltZVVybCxcbiAgICAgICAgJ0B2dWUvcnVudGltZS1kb20nOiBgJHt2dWVQa2d9L3J1bnRpbWUtZG9tL2Rpc3QvcnVudGltZS1kb20uZXNtLWJ1bmRsZXIuanNgLFxuICAgICAgICAnQHZ1ZS9ydW50aW1lLWNvcmUnOiBgJHt2dWVQa2d9L3J1bnRpbWUtY29yZS9kaXN0L3J1bnRpbWUtY29yZS5lc20tYnVuZGxlci5qc2AsXG4gICAgICAgICdAdnVlL3JlYWN0aXZpdHknOiBgJHt2dWVQa2d9L3JlYWN0aXZpdHkvZGlzdC9yZWFjdGl2aXR5LmVzbS1idW5kbGVyLmpzYCxcbiAgICAgICAgJ0B2dWUvc2hhcmVkJzogYCR7dnVlUGtnfS9zaGFyZWQvZGlzdC9zaGFyZWQuZXNtLWJ1bmRsZXIuanNgLFxuICAgIH07XG59XG5cbi8qKiBALyogKyB2dWUgKyBkYXlqcyArIGthdGV4ICsgQHZpZXcve3NjcmVlblBhdGh9IChwcm9kdWN0IHZpZXcgU1NPVCkgKi9cbmZ1bmN0aW9uIHZpdGVDb3JlQWxpYXNlcyh2aWV3U2NyZWVuQWxpYXNlczogQWxpYXNbXSA9IFtdKTogQWxpYXNbXSB7XG4gICAgY29uc3QgeyB1aVNyY1Jvb3QsIHZ1ZVJ1bnRpbWVQYXRoLCBjb21tb25Ob2RlTW9kdWxlcywgc2NyZWVuUGFja2FnZVJvb3QgfSA9IENPTU1PTl9QQVRIUztcbiAgICBjb25zdCBrYXRleFJvb3QgPSByZXNvbHZlKGNvbW1vbk5vZGVNb2R1bGVzLCAna2F0ZXgnKTtcbiAgICByZXR1cm4gW1xuICAgICAgICAuLi52aWV3U2NyZWVuQWxpYXNlcyxcbiAgICAgICAgeyBmaW5kOiAnQCcsIHJlcGxhY2VtZW50OiBgJHt1aVNyY1Jvb3R9L2AgfSxcbiAgICAgICAgeyBmaW5kOiAnQHNjcmVlbicsIHJlcGxhY2VtZW50OiBgJHtzY3JlZW5QYWNrYWdlUm9vdH0vc3JjYCB9LFxuICAgICAgICB7IGZpbmQ6IC9ednVlJC8sIHJlcGxhY2VtZW50OiB2dWVSdW50aW1lUGF0aCB9LFxuICAgICAgICB7IGZpbmQ6IC9eZGF5anMkLywgcmVwbGFjZW1lbnQ6IHJlc29sdmUoY29tbW9uTm9kZU1vZHVsZXMsICdkYXlqcycpIH0sXG4gICAgICAgIHsgZmluZDogL15rYXRleCQvLCByZXBsYWNlbWVudDogcmVzb2x2ZShrYXRleFJvb3QsICdkaXN0L2thdGV4Lm1qcycpIH0sXG4gICAgICAgIHsgZmluZDogL15rYXRleFxcLyguKikkLywgcmVwbGFjZW1lbnQ6IGAke2thdGV4Um9vdH0vJDFgIH0sXG4gICAgXTtcbn1cblxuLyoqIE91dHB1dCBidWlsZDogYHNjcmVlbi1ydW50aW1lL2Rpc3Qve21vZHVsZVBhdGh9YCAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1vZHVsZURpc3REaXIobW9kdWxlUGF0aDogc3RyaW5nKTogc3RyaW5nIHtcbiAgICByZXR1cm4gcmVzb2x2ZShDT01NT05fUEFUSFMuc2NyZWVuUGFja2FnZVJvb3QsICdkaXN0JywgbW9kdWxlUGF0aC5yZXBsYWNlKC9cXFxcL2csICcvJykpO1xufVxuXG4vKiogSFRNTCBlbnRyeSB0XHUxRUExbSBWaXRlOiBgc2NyZWVuLXJ1bnRpbWUvLmdlbmVyYXRlZC97bW9kdWxlLWtleX1gICovXG5leHBvcnQgZnVuY3Rpb24gbW9kdWxlR2VuZXJhdGVkRGlyKG1vZHVsZVBhdGg6IHN0cmluZyk6IHN0cmluZyB7XG4gICAgY29uc3Qga2V5ID0gbW9kdWxlUGF0aC5yZXBsYWNlKC9cXFxcL2csICcvJykucmVwbGFjZSgvXFwvL2csICctJyk7XG4gICAgcmV0dXJuIHJlc29sdmUoQ09NTU9OX1BBVEhTLnNjcmVlblBhY2thZ2VSb290LCAnLmdlbmVyYXRlZCcsIGtleSk7XG59XG5cbi8qKiBIVE1MIGVudHJ5IHRyXHUwMEVBbiBodWIgKGtoXHUwMEY0bmcgcXVhIHdlYmFwcC9jb21tb24ganVuY3Rpb24pICovXG5leHBvcnQgZnVuY3Rpb24gZ2VuZXJhdGVkSHRtbEVudHJ5KG1vZHVsZVBhdGg6IHN0cmluZywgc2NyZWVuSWQ6IHN0cmluZyk6IHN0cmluZyB7XG4gICAgcmV0dXJuIHJlc29sdmUobW9kdWxlR2VuZXJhdGVkRGlyKG1vZHVsZVBhdGgpLCBzY3JlZW5JZCwgJ2luZGV4Lmh0bWwnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVZpdGVBbGlhc2VzRm9yUHJvZEJ1aWxkKHZpZXdTY3JlZW5BbGlhc2VzOiBBbGlhc1tdID0gW10pOiBBbGlhc1tdIHtcbiAgICByZXR1cm4gdml0ZUNvcmVBbGlhc2VzKHZpZXdTY3JlZW5BbGlhc2VzKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVZpdGVBbGlhc2VzRm9yRGV2KHZpZXdTY3JlZW5BbGlhc2VzOiBBbGlhc1tdID0gW10pOiBBbGlhc1tdIHtcbiAgICBjb25zdCB7IHNjcmVlblBhY2thZ2VSb290LCB1aUVudHJ5LCBjb21tb25CdW5kbGVDc3MgfSA9IENPTU1PTl9QQVRIUztcbiAgICByZXR1cm4gW1xuICAgICAgICAvLyBDU1MgZ2lcdTFFRUYgcHJlYnVpbGQgXHUyMDE0IFNDU1MgZnVsbCBxdWEgYnVuZGxlIG5oYW5oIGhcdTAxQTFuIGtoaSBkZXZcbiAgICAgICAgeyBmaW5kOiAnbnRzLnVrLnZ1ZS53ZWIvc3R5bGUuY3NzJywgcmVwbGFjZW1lbnQ6IGNvbW1vbkJ1bmRsZUNzcyB9LFxuICAgICAgICAvLyBKUyB0clx1MUVDRiBzb3VyY2UgXHUyMDE0IHJlZ2lzdGVyQ29tcG9uZW50cyAvIGNvbXBvbmVudCBsdVx1MDBGNG4gbVx1MUVEQmkgKGtoXHUwMEY0bmcgc3RhbGUgYnVuZGxlKVxuICAgICAgICB7IGZpbmQ6ICdudHMudWsudnVlLndlYicsIHJlcGxhY2VtZW50OiB1aUVudHJ5IH0sXG4gICAgICAgIHsgZmluZDogJ0Bjb21tb24vc2NyZWVuJywgcmVwbGFjZW1lbnQ6IHJlc29sdmUoc2NyZWVuUGFja2FnZVJvb3QsICdpbmRleC50cycpIH0sXG4gICAgICAgIC4uLnZpdGVDb3JlQWxpYXNlcyh2aWV3U2NyZWVuQWxpYXNlcyksXG4gICAgXTtcbn1cbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxccGx1Z2luc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxccGx1Z2luc1xcXFxzY3JlZW4tYmVhbi12bS1wbHVnaW4udHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L1VzZXJzL3RheS5kdl8zc2kvRG9jdW1lbnRzL2ZuYy1hcHAvZmluYW5jaWFsLWFwcC91ay52dWUvc3JjL21haW4vd2ViYXBwL2J1aWxkL3BsdWdpbnMvc2NyZWVuLWJlYW4tdm0tcGx1Z2luLnRzXCI7aW1wb3J0IHR5cGUgeyBQbHVnaW4gfSBmcm9tICd2aXRlJztcbi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tcmVxdWlyZS1pbXBvcnRzXG5jb25zdCB7IHRyYW5zZm9ybVNjcmVlbkJlYW5WbSB9ID0gcmVxdWlyZSgnLi4vY29kZWdlbi90cmFuc2Zvcm0tc2NyZWVuLWJlYW4tdm0uY2pzJykgYXMge1xuICAgIHRyYW5zZm9ybVNjcmVlbkJlYW5WbTogKGNvZGU6IHN0cmluZykgPT4gc3RyaW5nIHwgbnVsbDtcbn07XG5cbi8qKiAqLnZtLnRzIFx1MjAxNCBAQmVhbiB0XHUxRUExbyB2bSwgdFx1MUVGMSBcdTAxMTFcdTFFRDluZyBpbmplY3QgZXhwb3J0IGNvbnN0IHZtICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlU2NyZWVuQmVhblZtUGx1Z2luKCk6IFBsdWdpbiB7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgbmFtZTogJ3NjcmVlbi1iZWFuLXZtLWV4cG9ydCcsXG4gICAgICAgIGVuZm9yY2U6ICdwcmUnLFxuICAgICAgICB0cmFuc2Zvcm0oY29kZSwgaWQpIHtcbiAgICAgICAgICAgIGNvbnN0IGNsZWFuSWQgPSBpZC5zcGxpdCgnPycpWzBdO1xuICAgICAgICAgICAgaWYgKCEvXFwvdmlld1xcLy4rXFwudm1cXC50cyQvLnRlc3QoY2xlYW5JZC5yZXBsYWNlKC9cXFxcL2csICcvJykpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjb25zdCBuZXh0ID0gdHJhbnNmb3JtU2NyZWVuQmVhblZtKGNvZGUpO1xuICAgICAgICAgICAgaWYgKCFuZXh0IHx8IG5leHQgPT09IGNvZGUpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiB7IGNvZGU6IG5leHQsIG1hcDogbnVsbCB9O1xuICAgICAgICB9LFxuICAgIH07XG59XG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHBsdWdpbnNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHBsdWdpbnNcXFxcc2NyZWVuLXZpZXctaW1wb3J0LXBsdWdpbi50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvdGF5LmR2XzNzaS9Eb2N1bWVudHMvZm5jLWFwcC9maW5hbmNpYWwtYXBwL3VrLnZ1ZS9zcmMvbWFpbi93ZWJhcHAvYnVpbGQvcGx1Z2lucy9zY3JlZW4tdmlldy1pbXBvcnQtcGx1Z2luLnRzXCI7aW1wb3J0IHsgY3JlYXRlUmVxdWlyZSB9IGZyb20gJ25vZGU6bW9kdWxlJztcbmltcG9ydCB0eXBlIHsgUGx1Z2luIH0gZnJvbSAndml0ZSc7XG5cbmNvbnN0IHJlcXVpcmUgPSBjcmVhdGVSZXF1aXJlKGltcG9ydC5tZXRhLnVybCk7XG5cbi8qKiBpbmRleC52dWUgXHUyMDE0IHRcdTFFRjEgXHUwMTExXHUxRUQ5bmcgaW5qZWN0IGdldE1vZGVsIC8gdm1Nb2RlbCAvIHZtUmVhZG9ubHkgLyBpMThuICsgY29tcG9uZW50IHJlZ2lzdHJ5IChkZXYgLyBWaXRlIGJ1aWxkKSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVNjcmVlblZpZXdJbXBvcnRQbHVnaW4oKTogUGx1Z2luIHtcbiAgICByZXR1cm4ge1xuICAgICAgICBuYW1lOiAnc2NyZWVuLXZpZXctaW1wb3J0JyxcbiAgICAgICAgZW5mb3JjZTogJ3ByZScsXG4gICAgICAgIHRyYW5zZm9ybShjb2RlLCBpZCkge1xuICAgICAgICAgICAgY29uc3QgY2xlYW5JZCA9IGlkLnNwbGl0KCc/JylbMF07XG4gICAgICAgICAgICBpZiAoIS9cXC92aWV3XFwvLitcXC9pbmRleFxcLnZ1ZSQvLnRlc3QoY2xlYW5JZC5yZXBsYWNlKC9cXFxcL2csICcvJykpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBMYXp5IHJlcXVpcmUgXHUyMDE0IGtoXHUwMEY0bmcgbG9hZCBmcy9yZWdpc3RyeSBsXHUwMEZBYyBWaXRlIFx1MDExMVx1MUVDRGMgY29uZmlnIChFU00gYnVuZGxlKVxuICAgICAgICAgICAgY29uc3QgeyBpbmplY3RTY3JlZW5WaWV3SW1wb3J0cyB9ID0gcmVxdWlyZSgnLi9zY3JlZW4tdmlldy1pbXBvcnQuY2pzJykgYXMge1xuICAgICAgICAgICAgICAgIGluamVjdFNjcmVlblZpZXdJbXBvcnRzOiAoc291cmNlOiBzdHJpbmcsIGZpbGVQYXRoPzogc3RyaW5nKSA9PiBzdHJpbmc7XG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgY29uc3QgbmV4dCA9IGluamVjdFNjcmVlblZpZXdJbXBvcnRzKGNvZGUsIGNsZWFuSWQpO1xuICAgICAgICAgICAgaWYgKG5leHQgPT09IGNvZGUpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiB7IGNvZGU6IG5leHQsIG1hcDogbnVsbCB9O1xuICAgICAgICB9LFxuICAgIH07XG59XG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHBsdWdpbnNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHBsdWdpbnNcXFxcdm0taTE4bi10ZW1wbGF0ZS1wbHVnaW4udHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L1VzZXJzL3RheS5kdl8zc2kvRG9jdW1lbnRzL2ZuYy1hcHAvZmluYW5jaWFsLWFwcC91ay52dWUvc3JjL21haW4vd2ViYXBwL2J1aWxkL3BsdWdpbnMvdm0taTE4bi10ZW1wbGF0ZS1wbHVnaW4udHNcIjtpbXBvcnQgdHlwZSB7IFBsdWdpbiB9IGZyb20gJ3ZpdGUnO1xuXG4vKiogVGV4dCB0cm9uZyBzbG90IGBpMThuKCdLRVknKWAgXHUyMTkyIGB7eyBpMThuKCdLRVknKSB9fWAgKi9cbmNvbnN0IFNMT1RfSTE4Tl9URVhUID1cbiAgICAvPihbXjxdKj8paTE4blxcKFxccyooWydcIl0pKFteJ1wiXSspXFwyXFxzKlxcKShbXjxdKj8pPC9nO1xuXG4vKiogQXR0cmlidXRlIGB0ZXh0PVwiaTE4bignS0VZJylcImAgXHUyMTkyIGA6dGV4dD1cImkxOG4oJ0tFWScpXCJgIChraFx1MUVEQnAgZXNidWlsZCBwcm9kKSAqL1xuY29uc3QgQVRUUl9JMThOX1RFWFQgPVxuICAgIC8oXFxzKSg6PykoW1xcdy1dKyk9XCJpMThuXFwoXFxzKihbJ1wiXSkoW14nXCJdKylcXDRcXHMqXFwpXCIvZztcblxuLyoqIENodXlcdTFFQzNuIFx1MDExMVx1MUVENWkgY1x1MDBGQSBwaFx1MDBFMXAgaTE4biBjaG8gdGVtcGxhdGUgaW5kZXgudnVlIG1cdTAwRTBuIGhcdTAwRUNuaCAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVZtSTE4blRlbXBsYXRlUGx1Z2luKCk6IFBsdWdpbiB7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgbmFtZTogJ3ZtLWkxOG4tdGVtcGxhdGUnLFxuICAgICAgICBlbmZvcmNlOiAncHJlJyxcbiAgICAgICAgdHJhbnNmb3JtKGNvZGUsIGlkKSB7XG4gICAgICAgICAgICBjb25zdCBpc1NjcmVlblZpZXcgPVxuICAgICAgICAgICAgICAgIC9cXC92aWV3XFwvLitcXC9pbmRleFxcLnZ1ZShcXD98JCkvLnRlc3QoaWQpIHx8IC9cXC52bVxcLnZ1ZShcXD98JCkvLnRlc3QoaWQpO1xuICAgICAgICAgICAgaWYgKCFpc1NjcmVlblZpZXcpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgcmVwbGFjZWQgPSBjb2RlLnJlcGxhY2UoXG4gICAgICAgICAgICAgICAgLyg8dGVtcGxhdGVbXj5dKj4pKFtcXHNcXFNdKj8pKDxcXC90ZW1wbGF0ZT4pL2ksXG4gICAgICAgICAgICAgICAgKF9hbGwsIG9wZW46IHN0cmluZywgYm9keTogc3RyaW5nLCBjbG9zZTogc3RyaW5nKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG5leHRCb2R5ID0gYm9keVxuICAgICAgICAgICAgICAgICAgICAgICAgLnJlcGxhY2UoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgU0xPVF9JMThOX1RFWFQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgKG1hdGNoLCBiZWZvcmU6IHN0cmluZywgcXVvdGU6IHN0cmluZywga2V5OiBzdHJpbmcsIGFmdGVyOiBzdHJpbmcpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGJlZm9yZS5pbmNsdWRlcygne3snKSB8fCBhZnRlci5pbmNsdWRlcygnfX0nKSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG1hdGNoO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBgPiR7YmVmb3JlfXt7IGkxOG4oJHtxdW90ZX0ke2tleX0ke3F1b3RlfSkgfX0ke2FmdGVyfTxgO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICAgICAgICAucmVwbGFjZShcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBBVFRSX0kxOE5fVEVYVCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAobWF0Y2gsIHNwOiBzdHJpbmcsIGJpbmQ6IHN0cmluZywgYXR0cjogc3RyaW5nLCBxdW90ZTogc3RyaW5nLCBrZXk6IHN0cmluZykgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoYmluZCA9PT0gJzonKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gbWF0Y2g7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGAke3NwfToke2F0dHJ9PVwiaTE4bigke3F1b3RlfSR7a2V5fSR7cXVvdGV9KVwiYDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGAke29wZW59JHtuZXh0Qm9keX0ke2Nsb3NlfWA7XG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgIGlmIChyZXBsYWNlZCA9PT0gY29kZSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHsgY29kZTogcmVwbGFjZWQsIG1hcDogbnVsbCB9O1xuICAgICAgICB9LFxuICAgIH07XG59XG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHBsdWdpbnNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHBsdWdpbnNcXFxcdnVlLW1pc3Npbmctc3R5bGUtZ3VhcmQtcGx1Z2luLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy90YXkuZHZfM3NpL0RvY3VtZW50cy9mbmMtYXBwL2ZpbmFuY2lhbC1hcHAvdWsudnVlL3NyYy9tYWluL3dlYmFwcC9idWlsZC9wbHVnaW5zL3Z1ZS1taXNzaW5nLXN0eWxlLWd1YXJkLXBsdWdpbi50c1wiO2ltcG9ydCBmcyBmcm9tICdub2RlOmZzJztcclxuaW1wb3J0IHsgZGlybmFtZSwgcmVzb2x2ZSB9IGZyb20gJ25vZGU6cGF0aCc7XHJcbmltcG9ydCB7IGZpbGVVUkxUb1BhdGggfSBmcm9tICdub2RlOnVybCc7XHJcbmltcG9ydCB7IHBhcnNlIH0gZnJvbSAnQHZ1ZS9jb21waWxlci1zZmMnO1xyXG5pbXBvcnQgeyBwYXJzZVZ1ZVJlcXVlc3QgfSBmcm9tICdAdml0ZWpzL3BsdWdpbi12dWUnO1xyXG5pbXBvcnQgdHlwZSB7IFBsdWdpbiB9IGZyb20gJ3ZpdGUnO1xyXG5cclxuY29uc3QgRU1QVFlfU1RZTEVfUFJFRklYID0gJ1xcMHZ1ZS1lbXB0eS1zdHlsZTonO1xyXG5jb25zdCBDT01NT05fUk9PVCA9IHJlc29sdmUoZGlybmFtZShmaWxlVVJMVG9QYXRoKGltcG9ydC5tZXRhLnVybCkpLCAnLi4vLi4nKTtcclxuY29uc3QgV0VCQVBQX1JPT1QgPSByZXNvbHZlKENPTU1PTl9ST09ULCAnLi4nKTtcclxuXHJcbmZ1bmN0aW9uIHJlc29sdmVWdWVGaWxlUGF0aChmaWxlbmFtZTogc3RyaW5nKTogc3RyaW5nIHtcclxuICAgIGNvbnN0IG5vcm0gPSBmaWxlbmFtZS5yZXBsYWNlKC9cXFxcL2csICcvJyk7XHJcblxyXG4gICAgLy8gV2luZG93czogVml0ZSBjXHUwMEYzIHRoXHUxRUMzIHJlc29sdmUgL2NvbW1vbi8uLi4gXHUyMTkyIEM6L2NvbW1vbi8uLi4gKGFic29sdXRlIHNhaSlcclxuICAgIGNvbnN0IGNvbW1vbk1hcmtlciA9ICcvY29tbW9uLyc7XHJcbiAgICBjb25zdCBjb21tb25JZHggPSBub3JtLmluZGV4T2YoY29tbW9uTWFya2VyKTtcclxuICAgIGlmIChjb21tb25JZHggIT09IC0xKSB7XHJcbiAgICAgICAgcmV0dXJuIHJlc29sdmUoQ09NTU9OX1JPT1QsIG5vcm0uc2xpY2UoY29tbW9uSWR4ICsgY29tbW9uTWFya2VyLmxlbmd0aCkpO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IGNvbW1vblJvb3ROb3JtID0gQ09NTU9OX1JPT1QucmVwbGFjZSgvXFxcXC9nLCAnLycpO1xyXG4gICAgaWYgKG5vcm0gPT09IGNvbW1vblJvb3ROb3JtIHx8IG5vcm0uc3RhcnRzV2l0aChgJHtjb21tb25Sb290Tm9ybX0vYCkpIHtcclxuICAgICAgICByZXR1cm4gZmlsZW5hbWU7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKG5vcm0uc3RhcnRzV2l0aCgnL2NvbW1vbi8nKSkge1xyXG4gICAgICAgIHJldHVybiByZXNvbHZlKENPTU1PTl9ST09ULCBub3JtLnNsaWNlKCcvY29tbW9uLycubGVuZ3RoKSk7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKG5vcm0uc3RhcnRzV2l0aCgnL3ZpZXcvJykpIHtcclxuICAgICAgICByZXR1cm4gcmVzb2x2ZShXRUJBUFBfUk9PVCwgbm9ybS5zbGljZSgxKSk7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKG5vcm0uc3RhcnRzV2l0aCgnLycpKSB7XHJcbiAgICAgICAgY29uc3QgdW5kZXJXZWJhcHAgPSByZXNvbHZlKFdFQkFQUF9ST09ULCBub3JtLnNsaWNlKDEpKTtcclxuICAgICAgICBpZiAoZnMuZXhpc3RzU3luYyh1bmRlcldlYmFwcCkpIHtcclxuICAgICAgICAgICAgcmV0dXJuIHVuZGVyV2ViYXBwO1xyXG4gICAgICAgIH1cclxuICAgICAgICBjb25zdCB1bmRlckNvbW1vbiA9IHJlc29sdmUoQ09NTU9OX1JPT1QsIG5vcm0uc2xpY2UoMSkpO1xyXG4gICAgICAgIGlmIChmcy5leGlzdHNTeW5jKHVuZGVyQ29tbW9uKSkge1xyXG4gICAgICAgICAgICByZXR1cm4gdW5kZXJDb21tb247XHJcbiAgICAgICAgfVxyXG4gICAgICAgIHJldHVybiB1bmRlcldlYmFwcDtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBjYW5kaWRhdGUgPSByZXNvbHZlKENPTU1PTl9ST09ULCBub3JtKTtcclxuICAgIGlmIChmcy5leGlzdHNTeW5jKGNhbmRpZGF0ZSkpIHtcclxuICAgICAgICByZXR1cm4gY2FuZGlkYXRlO1xyXG4gICAgfVxyXG4gICAgY29uc3Qgd2ViYXBwQ2FuZGlkYXRlID0gcmVzb2x2ZShXRUJBUFBfUk9PVCwgbm9ybSk7XHJcbiAgICBpZiAoZnMuZXhpc3RzU3luYyh3ZWJhcHBDYW5kaWRhdGUpKSB7XHJcbiAgICAgICAgcmV0dXJuIHdlYmFwcENhbmRpZGF0ZTtcclxuICAgIH1cclxuICAgIHJldHVybiBmaWxlbmFtZTtcclxufVxyXG5cclxuLyoqXHJcbiAqIHN0eWxlIGJsb2NrIFx1MzA0Q1x1NzEyMVx1MzA0NCAudnVlIFx1MzA2QiA/dnVlJnR5cGU9c3R5bGUgXHUzMDRDXHU2NzY1XHUzMDVGXHUzMDY4XHUzMDREXHUzMDAxXHJcbiAqIFx1NzUxRiBTRkMgXHU1MTY4XHU0RjUzXHUzMDkyIFNhc3MgXHUzMDZCXHU2RTIxXHUzMDU3XHUzMDY2XHU4NDNEXHUzMDYxXHUzMDhCXHUzMDZFXHUzMDkyXHU5NjMyXHUzMDUwXHVGRjA4Vml0ZSBITVIgXHU3QjQ5XHVGRjA5XHJcbiAqL1xyXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlVnVlTWlzc2luZ1N0eWxlR3VhcmRQbHVnaW4oKTogUGx1Z2luIHtcclxuICAgIHJldHVybiB7XHJcbiAgICAgICAgbmFtZTogJ3Z1ZS1taXNzaW5nLXN0eWxlLWd1YXJkJyxcclxuICAgICAgICBlbmZvcmNlOiAncHJlJyxcclxuICAgICAgICByZXNvbHZlSWQoaWQpIHtcclxuICAgICAgICAgICAgY29uc3QgeyBmaWxlbmFtZSwgcXVlcnkgfSA9IHBhcnNlVnVlUmVxdWVzdChpZCk7XHJcbiAgICAgICAgICAgIGlmICghcXVlcnkudnVlIHx8IHF1ZXJ5LnR5cGUgIT09ICdzdHlsZScpIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBjb25zdCBmaWxlUGF0aCA9IHJlc29sdmVWdWVGaWxlUGF0aChmaWxlbmFtZSk7XHJcbiAgICAgICAgICAgIC8vIHN0eWxlIHNyYyBleHRlcm5hbCAoKi5zdHlsZS5jc3MpIFx1MjAxNCBwbHVnaW4gblx1MDBFMHkgY2hcdTFFQzkgZ3VhcmQgU0ZDIC52dWVcclxuICAgICAgICAgICAgaWYgKCEvXFwudnVlJC9pLnRlc3QoZmlsZVBhdGgpIHx8ICFmcy5leGlzdHNTeW5jKGZpbGVQYXRoKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGNvbnN0IHNvdXJjZSA9IGZzLnJlYWRGaWxlU3luYyhmaWxlUGF0aCwgJ3V0Zi04Jyk7XHJcbiAgICAgICAgICAgIGNvbnN0IHsgZGVzY3JpcHRvciB9ID0gcGFyc2Uoc291cmNlLCB7IGZpbGVuYW1lOiBmaWxlUGF0aCB9KTtcclxuICAgICAgICAgICAgY29uc3QgaW5kZXggPSBOdW1iZXIocXVlcnkuaW5kZXggPz8gMCk7XHJcbiAgICAgICAgICAgIGlmIChkZXNjcmlwdG9yLnN0eWxlc1tpbmRleF0pIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICByZXR1cm4gYCR7RU1QVFlfU1RZTEVfUFJFRklYfSR7ZmlsZVBhdGh9OiR7aW5kZXh9YDtcclxuICAgICAgICB9LFxyXG4gICAgICAgIGxvYWQoaWQpIHtcclxuICAgICAgICAgICAgaWYgKCFpZC5zdGFydHNXaXRoKEVNUFRZX1NUWUxFX1BSRUZJWCkpIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIHJldHVybiAnJztcclxuICAgICAgICB9LFxyXG4gICAgfTtcclxufVxyXG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHBsdWdpbnNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXHRheS5kdl8zc2lcXFxcRG9jdW1lbnRzXFxcXGZuYy1hcHBcXFxcZmluYW5jaWFsLWFwcFxcXFx1ay52dWVcXFxcc3JjXFxcXG1haW5cXFxcd2ViYXBwXFxcXGJ1aWxkXFxcXHBsdWdpbnNcXFxcaHViLWNvbW1vbi1kZXYtcGx1Z2luLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy90YXkuZHZfM3NpL0RvY3VtZW50cy9mbmMtYXBwL2ZpbmFuY2lhbC1hcHAvdWsudnVlL3NyYy9tYWluL3dlYmFwcC9idWlsZC9wbHVnaW5zL2h1Yi1jb21tb24tZGV2LXBsdWdpbi50c1wiOy8vLyA8cmVmZXJlbmNlIHR5cGVzPVwibm9kZVwiIC8+XHJcbi8qKlxyXG4gKiBEZXYgXHUyMDE0IG1hcCBodWIgc3RhdGljIFVSTHMgXHUyMTkyIGRpc2sgKGtoXHUwMEY0bmcgcGhcdTFFRTUgdGh1XHUxRUQ5YyBWaXRlIHB1YmxpY0RpciAvIHdlYmFwcCByb290KS5cclxuICpcclxuICogICAvY29tbW9uLyogXHUyMTkyIHtjb21tb25Sb290fS8qXHJcbiAqICAgL2xpYi8qICAgIFx1MjE5MiB7Y29tbW9uUm9vdH0vdnVlLXVpL3B1YmxpYy9saWIvKlxyXG4gKi9cclxuaW1wb3J0IGZzIGZyb20gJ25vZGU6ZnMnO1xyXG5pbXBvcnQgeyByZXNvbHZlIH0gZnJvbSAnbm9kZTpwYXRoJztcclxuaW1wb3J0IHR5cGUgeyBQbHVnaW4gfSBmcm9tICd2aXRlJztcclxuXHJcbmNvbnN0IENPTU1PTl9QUkVGSVggPSAnL2NvbW1vbi8nO1xyXG5jb25zdCBMSUJfUFJFRklYID0gJy9saWIvJztcclxuXHJcbmZ1bmN0aW9uIG5vcm1hbGl6ZVBvc2l4KHA6IHN0cmluZyk6IHN0cmluZyB7XHJcbiAgICByZXR1cm4gcC5yZXBsYWNlKC9cXFxcL2csICcvJyk7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiB0b1ZpdGVGc1VybChhYnNQYXRoOiBzdHJpbmcpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIGAvQGZzLyR7bm9ybWFsaXplUG9zaXgoYWJzUGF0aCl9YDtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUh1YkNvbW1vbkRldlBsdWdpbihjb21tb25Sb290OiBzdHJpbmcpOiBQbHVnaW4ge1xyXG4gICAgY29uc3QgY29tbW9uUm9vdE5vcm0gPSBub3JtYWxpemVQb3NpeChyZXNvbHZlKGNvbW1vblJvb3QpKTtcclxuICAgIGNvbnN0IHB1YmxpY0xpYlJvb3QgPSBub3JtYWxpemVQb3NpeChyZXNvbHZlKGNvbW1vblJvb3QsICd2dWUtdWkvcHVibGljL2xpYicpKTtcclxuXHJcbiAgICByZXR1cm4ge1xyXG4gICAgICAgIG5hbWU6ICdodWItY29tbW9uLWRldicsXHJcbiAgICAgICAgZW5mb3JjZTogJ3ByZScsXHJcbiAgICAgICAgY29uZmlndXJlU2VydmVyKHNlcnZlcikge1xyXG4gICAgICAgICAgICBzZXJ2ZXIubWlkZGxld2FyZXMudXNlKChyZXEsIF9yZXMsIG5leHQpID0+IHtcclxuICAgICAgICAgICAgICAgIGNvbnN0IHJhdyA9IHJlcS51cmwgPz8gJyc7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBwYXRoT25seSA9IHJhdy5zcGxpdCgnPycpWzBdLnNwbGl0KCcjJylbMF07XHJcblxyXG4gICAgICAgICAgICAgICAgbGV0IGFiczogc3RyaW5nIHwgbnVsbCA9IG51bGw7XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKHBhdGhPbmx5LnN0YXJ0c1dpdGgoQ09NTU9OX1BSRUZJWCkpIHtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCByZWwgPSBwYXRoT25seS5zbGljZShDT01NT05fUFJFRklYLmxlbmd0aCk7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgY2FuZGlkYXRlID0gbm9ybWFsaXplUG9zaXgocmVzb2x2ZShjb21tb25Sb290LCByZWwpKTtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoY2FuZGlkYXRlLnN0YXJ0c1dpdGgoY29tbW9uUm9vdE5vcm0pKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGFicyA9IGNhbmRpZGF0ZTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKHBhdGhPbmx5LnN0YXJ0c1dpdGgoTElCX1BSRUZJWCkpIHtcclxuICAgICAgICAgICAgICAgICAgICBjb25zdCByZWwgPSBwYXRoT25seS5zbGljZShMSUJfUFJFRklYLmxlbmd0aCk7XHJcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgY2FuZGlkYXRlID0gbm9ybWFsaXplUG9zaXgocmVzb2x2ZShwdWJsaWNMaWJSb290LCByZWwpKTtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoY2FuZGlkYXRlLnN0YXJ0c1dpdGgocHVibGljTGliUm9vdCkpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgYWJzID0gY2FuZGlkYXRlO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICBpZiAoIWFicyB8fCAhZnMuZXhpc3RzU3luYyhhYnMpKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgbmV4dCgpO1xyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICBjb25zdCBzdWZmaXggPSByYXcuc2xpY2UocGF0aE9ubHkubGVuZ3RoKTtcclxuICAgICAgICAgICAgICAgIHJlcS51cmwgPSBgJHt0b1ZpdGVGc1VybChhYnMpfSR7c3VmZml4fWA7XHJcbiAgICAgICAgICAgICAgICBuZXh0KCk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0sXHJcbiAgICB9O1xyXG59XHJcbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxccGx1Z2luc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxccGx1Z2luc1xcXFxodWItY29tbW9uLWltcG9ydC1yZXdyaXRlLXBsdWdpbi50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvdGF5LmR2XzNzaS9Eb2N1bWVudHMvZm5jLWFwcC9maW5hbmNpYWwtYXBwL3VrLnZ1ZS9zcmMvbWFpbi93ZWJhcHAvYnVpbGQvcGx1Z2lucy9odWItY29tbW9uLWltcG9ydC1yZXdyaXRlLXBsdWdpbi50c1wiOy8vLyA8cmVmZXJlbmNlIHR5cGVzPVwibm9kZVwiIC8+XHJcbi8qKlxyXG4gKiBSZXdyaXRlIGltcG9ydC9AdXNlL2dsb2IgY1x1MDBGMyBcdTAxMTFcdTAxQjBcdTFFRERuZyBkXHUxRUFCbiB0XHUwMUIwXHUwMUExbmcgXHUwMTExXHUxRUQxaSBgLi4vLi4uL2NvbW1vbi92dWUtdWl8c2NyZWVuLXJ1bnRpbWUvLi4uYFxyXG4gKiBcdTIxOTIgdWsudnVlIGh1YiAocHJvZHVjdCB3ZWJhcHAga2hcdTAwRjRuZyBjXHUxRUE3biB0aFx1MDFCMCBtXHUxRUU1YyB3ZWJhcHAvY29tbW9uKS5cclxuICovXHJcbmltcG9ydCBmcyBmcm9tICdub2RlOmZzJztcclxuaW1wb3J0IHsgcmVzb2x2ZSB9IGZyb20gJ25vZGU6cGF0aCc7XHJcbmltcG9ydCB7IHBhcnNlIGFzIHBhcnNlU2ZjIH0gZnJvbSAnQHZ1ZS9jb21waWxlci1zZmMnO1xyXG5pbXBvcnQgdHlwZSB7IFBsdWdpbiB9IGZyb20gJ3ZpdGUnO1xyXG5cclxuY29uc3QgUkVMQVRJVkVfQ09NTU9OID0gL1xcLlxcLlxcL1teJ1wiXSo/Y29tbW9uXFwvKHZ1ZS11aXxzY3JlZW4tcnVudGltZSlcXC8vO1xyXG5jb25zdCBRVU9URURfUkVMQVRJVkVfQ09NTU9OID0gbmV3IFJlZ0V4cChcclxuICAgIFN0cmluZy5yYXdgKFsnXCJdKShbXidcIl0qP1xcLlxcLi9bXidcIl0qP2NvbW1vblxcLyh2dWUtdWl8c2NyZWVuLXJ1bnRpbWUpXFwvKFteJ1wiXSo/KSlcXDFgLFxyXG4gICAgJ2cnLFxyXG4pO1xyXG5cclxuZnVuY3Rpb24gaHViUGF0aEZyb21NYXRjaChjb21tb25Sb290OiBzdHJpbmcsIHBrZzogc3RyaW5nLCByZXN0OiBzdHJpbmcpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIHJlc29sdmUoY29tbW9uUm9vdCwgcGtnLCByZXN0KS5yZXBsYWNlKC9cXFxcL2csICcvJyk7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIHJld3JpdGVSZWxhdGl2ZUNvbW1vblBhdGhzKHNvdXJjZTogc3RyaW5nLCBjb21tb25Sb290OiBzdHJpbmcpOiBzdHJpbmcge1xyXG4gICAgcmV0dXJuIHNvdXJjZS5yZXBsYWNlKFxyXG4gICAgICAgIFFVT1RFRF9SRUxBVElWRV9DT01NT04sXHJcbiAgICAgICAgKF9mdWxsLCBxdW90ZSwgX3BhdGgsIHBrZywgcmVzdCkgPT4ge1xyXG4gICAgICAgICAgICBjb25zdCBodWJQYXRoID0gaHViUGF0aEZyb21NYXRjaChjb21tb25Sb290LCBwa2csIHJlc3QpO1xyXG4gICAgICAgICAgICByZXR1cm4gYCR7cXVvdGV9JHtodWJQYXRofSR7cXVvdGV9YDtcclxuICAgICAgICB9LFxyXG4gICAgKTtcclxufVxyXG5cclxuZnVuY3Rpb24gc2ZjQmxvY2tzRm9yUmV3cml0ZShkZXNjcmlwdG9yOiBSZXR1cm5UeXBlPHR5cGVvZiBwYXJzZVNmYz5bJ2Rlc2NyaXB0b3InXSkge1xyXG4gICAgY29uc3Qgc2NyaXB0cyA9IFtkZXNjcmlwdG9yLnNjcmlwdCwgZGVzY3JpcHRvci5zY3JpcHRTZXR1cF0uZmlsdGVyKFxyXG4gICAgICAgIChibG9jayk6IGJsb2NrIGlzIE5vbk51bGxhYmxlPHR5cGVvZiBibG9jaz4gPT4gYmxvY2sgIT0gbnVsbCxcclxuICAgICk7XHJcbiAgICByZXR1cm4gWy4uLmRlc2NyaXB0b3Iuc3R5bGVzLCAuLi5zY3JpcHRzXTtcclxufVxyXG5cclxuZnVuY3Rpb24gcmV3cml0ZVZ1ZVNmYyhzb3VyY2U6IHN0cmluZywgZmlsZW5hbWU6IHN0cmluZywgY29tbW9uUm9vdDogc3RyaW5nKTogc3RyaW5nIHwgbnVsbCB7XHJcbiAgICBjb25zdCB7IGRlc2NyaXB0b3IgfSA9IHBhcnNlU2ZjKHNvdXJjZSwgeyBmaWxlbmFtZSB9KTtcclxuICAgIGxldCBjaGFuZ2VkID0gZmFsc2U7XHJcbiAgICBsZXQgcmVzdWx0ID0gc291cmNlO1xyXG5cclxuICAgIGZvciAoY29uc3QgYmxvY2sgb2Ygc2ZjQmxvY2tzRm9yUmV3cml0ZShkZXNjcmlwdG9yKSkge1xyXG4gICAgICAgIGNvbnN0IG5leHQgPSByZXdyaXRlUmVsYXRpdmVDb21tb25QYXRocyhibG9jay5jb250ZW50LCBjb21tb25Sb290KTtcclxuICAgICAgICBpZiAobmV4dCAhPT0gYmxvY2suY29udGVudCkge1xyXG4gICAgICAgICAgICBjaGFuZ2VkID0gdHJ1ZTtcclxuICAgICAgICAgICAgcmVzdWx0ID0gcmVzdWx0LnJlcGxhY2UoYmxvY2suY29udGVudCwgbmV4dCk7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiBjaGFuZ2VkID8gcmVzdWx0IDogbnVsbDtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUh1YkNvbW1vbkltcG9ydFJld3JpdGVQbHVnaW4oY29tbW9uUm9vdDogc3RyaW5nKTogUGx1Z2luIHtcclxuICAgIHJldHVybiB7XHJcbiAgICAgICAgbmFtZTogJ2h1Yi1jb21tb24taW1wb3J0LXJld3JpdGUnLFxyXG4gICAgICAgIGVuZm9yY2U6ICdwcmUnLFxyXG4gICAgICAgIHRyYW5zZm9ybShjb2RlLCBpZCkge1xyXG4gICAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoJ25vZGVfbW9kdWxlcycpKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gbnVsbDtcclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgY29uc3QgY2xlYW5JZCA9IGlkLnNwbGl0KCc/JylbMF07XHJcblxyXG4gICAgICAgICAgICBpZiAoL1xcLnZ1ZSQvaS50ZXN0KGNsZWFuSWQpKSB7XHJcbiAgICAgICAgICAgICAgICBpZiAoIVJFTEFUSVZFX0NPTU1PTi50ZXN0KGNvZGUpKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBjb25zdCByZXdyaXR0ZW4gPSByZXdyaXRlVnVlU2ZjKGNvZGUsIGNsZWFuSWQsIGNvbW1vblJvb3QpO1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIHJld3JpdHRlbiA/IHsgY29kZTogcmV3cml0dGVuLCBtYXA6IG51bGwgfSA6IG51bGw7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmICghL1xcLihzY3NzfHNhc3N8Y3NzfHRzfHRzeHxqc3xqc3h8bWpzfGNqcykkL2kudGVzdChjbGVhbklkKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgaWYgKCFSRUxBVElWRV9DT01NT04udGVzdChjb2RlKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgY29uc3QgcmV3cml0dGVuID0gcmV3cml0ZVJlbGF0aXZlQ29tbW9uUGF0aHMoY29kZSwgY29tbW9uUm9vdCk7XHJcbiAgICAgICAgICAgIHJldHVybiByZXdyaXR0ZW4gIT09IGNvZGUgPyB7IGNvZGU6IHJld3JpdHRlbiwgbWFwOiBudWxsIH0gOiBudWxsO1xyXG4gICAgICAgIH0sXHJcbiAgICAgICAgcmVzb2x2ZUlkKHNvdXJjZSwgaW1wb3J0ZXIpIHtcclxuICAgICAgICAgICAgaWYgKCFpbXBvcnRlciB8fCAhUkVMQVRJVkVfQ09NTU9OLnRlc3Qoc291cmNlKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIG51bGw7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgY29uc3QgbWF0Y2ggPSBzb3VyY2UucmVwbGFjZSgvXFxcXC9nLCAnLycpLm1hdGNoKC9jb21tb25cXC8odnVlLXVpfHNjcmVlbi1ydW50aW1lKVxcLyguKykkLyk7XHJcbiAgICAgICAgICAgIGlmICghbWF0Y2gpIHtcclxuICAgICAgICAgICAgICAgIHJldHVybiBudWxsO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGNvbnN0IGFicyA9IHJlc29sdmUoY29tbW9uUm9vdCwgbWF0Y2hbMV0sIG1hdGNoWzJdKTtcclxuICAgICAgICAgICAgaWYgKGZzLmV4aXN0c1N5bmMoYWJzKSB8fCBzb3VyY2UuaW5jbHVkZXMoJyonKSkge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuIGFicztcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICByZXR1cm4gbnVsbDtcclxuICAgICAgICB9LFxyXG4gICAgfTtcclxufVxyXG5cclxuZXhwb3J0IHsgcmV3cml0ZVJlbGF0aXZlQ29tbW9uUGF0aHMsIGh1YlBhdGhGcm9tTWF0Y2ggfTtcclxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFx0YXkuZHZfM3NpXFxcXERvY3VtZW50c1xcXFxmbmMtYXBwXFxcXGZpbmFuY2lhbC1hcHBcXFxcdWsudnVlXFxcXHNyY1xcXFxtYWluXFxcXHdlYmFwcFxcXFxidWlsZFxcXFx2aXRlLWNvbmZpZ1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcdGF5LmR2XzNzaVxcXFxEb2N1bWVudHNcXFxcZm5jLWFwcFxcXFxmaW5hbmNpYWwtYXBwXFxcXHVrLnZ1ZVxcXFxzcmNcXFxcbWFpblxcXFx3ZWJhcHBcXFxcYnVpbGRcXFxcdml0ZS1jb25maWdcXFxcdml0ZS1zY3JlZW4tY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy90YXkuZHZfM3NpL0RvY3VtZW50cy9mbmMtYXBwL2ZpbmFuY2lhbC1hcHAvdWsudnVlL3NyYy9tYWluL3dlYmFwcC9idWlsZC92aXRlLWNvbmZpZy92aXRlLXNjcmVlbi1jb25maWcudHNcIjsvLy8gPHJlZmVyZW5jZSB0eXBlcz1cIm5vZGVcIiAvPlxuLyoqXG4gKiBFbnRyeSBWaXRlIGNobyBidWlsZC9kZXYgc2NyZWVuIG1vZHVsZS5cbiAqIC0gYFNDUkVFTl9NT0RVTEU9ZmZyLzAwMWAgXHUyMDE0IG1cdTFFRDl0IG1vZHVsZSAobnBtIHJ1biBkZXYgLS0gZmZyLzAwMSlcbiAqIC0gYFVLX1ZJVEVfV0VCQVBQPTFgICsgYFVLX1dFQkFQUD1mbmAgXHUyMDE0IGRldiBzdGFjazogbVx1MUVEOXQgVml0ZSAvIHdlYmFwcCAoZmZyLzAwMSArIGZmci8wMDMpXG4gKi9cbmltcG9ydCB7IGNyZWF0ZVNjcmVlblZpdGVDb25maWcsIGNyZWF0ZVdlYkFwcFZpdGVDb25maWcgfSBmcm9tICcuL3NjcmVlbi12aXRlLWJhc2UnO1xuXG5jb25zdCB3ZWJBcHBJZCA9IHByb2Nlc3MuZW52LlVLX1dFQkFQUD8udHJpbSgpO1xuY29uc3QgbW9kdWxlUGF0aCA9IHByb2Nlc3MuZW52LlNDUkVFTl9NT0RVTEU/LnRyaW0oKTtcblxuY29uc3Qgdml0ZUNvbmZpZyA9XG4gICAgcHJvY2Vzcy5lbnYuVUtfVklURV9XRUJBUFAgPT09ICcxJyAmJiB3ZWJBcHBJZFxuICAgICAgICA/IGNyZWF0ZVdlYkFwcFZpdGVDb25maWcod2ViQXBwSWQpXG4gICAgICAgIDogbW9kdWxlUGF0aFxuICAgICAgICAgID8gY3JlYXRlU2NyZWVuVml0ZUNvbmZpZyhtb2R1bGVQYXRoKVxuICAgICAgICAgIDogKCgpID0+IHtcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICAgICAgICAgICAgICAgICdTQ1JFRU5fTU9EVUxFIChlLmcuIGZmci8wMDEpIG9yIFVLX1ZJVEVfV0VCQVBQPTEgKyBVS19XRUJBUFAgKGZufGNvbXxhdCkgaXMgcmVxdWlyZWQnLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9KSgpO1xuXG5leHBvcnQgZGVmYXVsdCB2aXRlQ29uZmlnO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7O0FBQUE7QUFBQTtBQUFBO0FBT0EsYUFBU0EsdUJBQXNCLE1BQU07QUFDakMsVUFBSSxDQUFDLGFBQWEsS0FBSyxJQUFJLEdBQUc7QUFDMUIsZUFBTztBQUFBLE1BQ1g7QUFDQSxVQUFJLEtBQUssU0FBUyx1QkFBdUIsR0FBRztBQUN4QyxlQUFPO0FBQUEsTUFDWDtBQUVBLFlBQU0sUUFBUSxLQUFLLE1BQU0sSUFBSTtBQUM3QixVQUFJLFdBQVc7QUFDZixVQUFJLGlCQUFpQjtBQUVyQixlQUFTLElBQUksR0FBRyxJQUFJLE1BQU0sUUFBUSxLQUFLO0FBQ25DLGNBQU0sVUFBVSxNQUFNLENBQUMsRUFBRSxLQUFLO0FBQzlCLFlBQUksUUFBUSxXQUFXLFNBQVMsS0FBSyxRQUFRLFdBQVcsU0FBUyxHQUFHO0FBQ2hFLDJCQUFpQixJQUFJO0FBQUEsUUFDekI7QUFDQSxZQUFJLFFBQVEsV0FBVyxPQUFPLEtBQUssa0NBQWtDLEtBQUssT0FBTyxHQUFHO0FBQ2hGLHFCQUFXO0FBQ1g7QUFBQSxRQUNKO0FBQUEsTUFDSjtBQUVBLFlBQU0sWUFBWTtBQUFBLFFBQ2Q7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0o7QUFFQSxZQUFNLE9BQU8sVUFBVSxHQUFHLEdBQUcsU0FBUztBQUN0QyxhQUFPLE1BQU0sS0FBSyxJQUFJO0FBQUEsSUFDMUI7QUFFQSxXQUFPLFVBQVUsRUFBRSx1QkFBQUEsdUJBQXNCO0FBQUE7QUFBQTs7O0FDeEN6QztBQUFBO0FBQUE7QUFLQSxRQUFNLEVBQUUsdUJBQUFDLHVCQUFzQixJQUFJO0FBRWxDLFdBQU8sVUFBVSxFQUFFLHVCQUFBQSx1QkFBc0I7QUFBQTtBQUFBOzs7QUNBekMsT0FBT0MsU0FBUTtBQUNmLFNBQVMsaUJBQUFDLHNCQUFxQjtBQUM5QixTQUFTLGlCQUFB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LEdBQUc7QUFFZixJQUFPLDZCQUFROyIsCiAgIm5hbWVzIjogWyJ0cmFuc2Zvcm1TY3JlZW5CZWFuVm0iLCAidHJhbnNmb3JtU2NyZWVuQmVhblZtIiwgImZzIiwgImNyZWF0ZVJlcXVpcmUiLCAiZmlsZVVSTFRvUGF0aCIsICJyZXNvbHZlIiwgImRpcm5hbWUiLCAicGF0aCIsICJtb2R1bGVQYXRoIiwgIm1vZHVsZVBhdGgiLCAibW9kdWxlUGF0aCIsICJwYXRoIiwgIl9hIiwgIm1vZHVsZVBhdGgiLCAicmVxdWlyZSIsICJwYXRoIiwgIm1vZHVsZVBhdGgiLCAiY3JlYXRlUmVxdWlyZSIsICJwYXRoIiwgImZpbGVVUkxUb1BhdGgiLCAiX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCIsICJyZXF1aXJlIiwgImNyZWF0ZVJlcXVpcmUiLCAiYnVpbGREaXIiLCAicGF0aCIsICJmaWxlVVJMVG9QYXRoIiwgImNvcmUiLCAiV0VCX0FQUF9OQU1FIiwgIkRFRkFVTFRfV0VCX0FQUF9JRCIsICJ3ZWJBcHBOYW1lIiwgInZpZXdCYXNlRm9yIiwgIndlYkFwaUJhc2VGb3IiLCAid2ViYXBwVmlld1Jvb3QiLCAibW9kdWxlU291cmNlUm9vdCIsICJtb2R1bGVQYXRoIiwgImZpbGVVUkxUb1BhdGgiLCAiX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCIsICJmaWxlVVJMVG9QYXRoIiwgInVpU3JjUm9vdCIsICJjb21tb25Ob2RlTW9kdWxlcyIsICJzY3JlZW5QYWNrYWdlUm9vdCIsICJtb2R1bGVQYXRoIiwgImNvbW1vbkJ1bmRsZUNzcyIsICJjcmVhdGVSZXF1aXJlIiwgIl9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwiLCAicmVxdWlyZSIsICJjcmVhdGVSZXF1aXJlIiwgImZzIiwgImRpcm5hbWUiLCAicmVzb2x2ZSIsICJmaWxlVVJMVG9QYXRoIiwgIl9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwiLCAicmVzb2x2ZSIsICJkaXJuYW1lIiwgImZpbGVVUkxUb1BhdGgiLCAiZnMiLCAiZnMiLCAicmVzb2x2ZSIsICJjb21tb25Sb290IiwgInJlc29sdmUiLCAiZnMiLCAiZnMiLCAicmVzb2x2ZSIsICJjb21tb25Sb290IiwgInJlc29sdmUiLCAicmV3cml0dGVuIiwgImZzIiwgIl9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwiLCAiY3JlYXRlUmVxdWlyZSIsICJyZXNvbHZlIiwgImRpcm5hbWUiLCAiZmlsZVVSTFRvUGF0aCIsICJjb21tb25Sb290IiwgIndlYkFwcElkIiwgIm1vZHVsZVBhdGgiLCAiZnMiLCAiX2EiXQp9Cg==
