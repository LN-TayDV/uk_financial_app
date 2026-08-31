/**
 * CLICK_PROOF harness — minimal DOM shim, no spa.html edit.
 * Loads src/{FIN}/section.html + screen.js and calls window.__FD_PROOF.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "src");

function makeDom(html, spaId) {
  const listeners = new Map();
  function El(tag, attrs) {
    this.tagName = String(tag || "div").toUpperCase();
    this.id = (attrs && attrs.id) || "";
    this.className = "";
    this.style = {};
    this.attributes = Object.assign({}, attrs || {});
    this.children = [];
    this.childNodes = this.children;
    this.parentNode = null;
    this._innerHTML = "";
    this.textContent = "";
    this.value = attrs && attrs.value != null ? attrs.value : "";
    this.checked = false;
    this.type = "text";
    this._listeners = {};
    this.classList = {
      _set: new Set(),
      add: (c) => { this.classList._set.add(c); },
      remove: (c) => { this.classList._set.delete(c); },
      toggle: (c, on) => {
        if (on === false) this.classList._set.delete(c);
        else if (on === true) this.classList._set.add(c);
        else if (this.classList._set.has(c)) this.classList._set.delete(c);
        else this.classList._set.add(c);
      },
      contains: (c) => this.classList._set.has(c),
    };
  }
  El.prototype.setAttribute = function (k, v) {
    this.attributes[k] = String(v);
    if (k === "id") this.id = String(v);
    if (k === "class") this.className = String(v);
  };
  El.prototype.getAttribute = function (k) {
    return this.attributes[k] != null ? this.attributes[k] : null;
  };
  El.prototype.querySelector = function (sel) {
    return queryOne(this, sel);
  };
  El.prototype.querySelectorAll = function (sel) {
    return queryAll(this, sel);
  };
  El.prototype.addEventListener = function (type, fn) {
    (this._listeners[type] = this._listeners[type] || []).push(fn);
  };
  El.prototype.appendChild = function (c) {
    c.parentNode = this;
    this.children.push(c);
    return c;
  };
  El.prototype.insertBefore = function (n, ref) {
    n.parentNode = this;
    const i = ref ? this.children.indexOf(ref) : -1;
    if (i < 0) this.children.push(n);
    else this.children.splice(i, 0, n);
    return n;
  };
  El.prototype.removeChild = function (c) {
    const i = this.children.indexOf(c);
    if (i >= 0) this.children.splice(i, 1);
    c.parentNode = null;
    return c;
  };
  El.prototype.closest = function () {
    return this.parentNode;
  };
  Object.defineProperty(El.prototype, "innerHTML", {
    get() {
      return this._innerHTML;
    },
    set(v) {
      this._innerHTML = String(v);
      // crude: count <tr
      const n = (String(v).match(/<tr\b/gi) || []).length;
      this.children = [];
      for (let i = 0; i < n; i++) {
        const tr = new El("tr");
        tr.parentNode = this;
        // fake cells
        tr.children = [new El("td"), new El("td"), new El("td"), new El("td"), new El("td"), new El("td")];
        tr.children.forEach((c) => (c.parentNode = tr));
        tr.querySelector = function (sel) {
          if (sel.includes("edit")) {
            const b = new El("button");
            b.className = "setcfo03-edit";
            return b;
          }
          if (sel.includes("del")) {
            const b = new El("button");
            b.className = "setcfo03-del";
            return b;
          }
          if (sel.includes("vtc")) return this.children[1];
          if (sel.includes("hanmuc")) return this.children[3];
          if (sel.includes("badge")) {
            const s = new El("span");
            s.className = "badge-source";
            return s;
          }
          return this.children[0];
        };
        tr.querySelectorAll = function (sel) {
          const one = this.querySelector(sel);
          return one ? [one] : [];
        };
        this.children.push(tr);
      }
      // also fake buttons for querySelectorAll on tbody
      this.querySelectorAll = (sel) => {
        if (sel.includes("edit") || sel.includes("del") || sel.includes("resolve") || sel.includes("q-detail")) {
          return this.children.map((tr) => {
            const b = new El("button");
            b.className = sel.replace(".", "");
            b.closest = () => tr;
            b.getAttribute = (k) => tr.getAttribute(k);
            b.addEventListener = () => {};
            return b;
          });
        }
        if (sel === "tr") return this.children;
        return [];
      };
    },
  });

  const byId = {};
  const root = new El("section", { id: spaId });
  byId[spaId] = root;

  // parse ids from html
  const idRe = /\bid=["']([^"']+)["']/g;
  let m;
  while ((m = idRe.exec(html))) {
    if (!byId[m[1]]) byId[m[1]] = new El("div", { id: m[1] });
  }
  // ensure common hosts
  ["setcfo02-rows", "setcfo02-queue-body", "setcfo02-asof", "setcfo02-status", "setcfo02-draft-badge",
    "setcfo02-kpi-count", "setcfo02-feed-preview", "setcfo02-n4-status", "setcfo02-n4-sum", "setcfo02-n2-sum",
    "setcfo02-period", "setcfo02-add", "setcfo02-sync", "setcfo02-export", "ech-setcfo02-headroom",
    "setapar01-rows", "setapar01-queue-body", "setapar01-asof", "setapar01-status", "setapar01-btn-add",
    "setapar01-btn-import", "setapar01-btn-sync", "setapar01-btn-check", "setapar01-tabs", "setapar01-chart",
    "setapar01-feed-preview", "setapar01-period", "setapar01-q-badge", "setapar01-queue-count",
    "setcfo03-rows", "setcfo03-rate-current", "setcfo03-rate-baseline", "setcfo03-status", "setcfo03-asof",
    "setcfo03-n1-cap", "setcfo03-add", "setcfo03-save", "setcfo03-cancel", "setcfo03-feed-preview",
    "fac-slider-util", "fac-util-val", "fac-avail-sim", "fac-impact-explain", "ech-setcfo03-limits",
    "cfo08-tabs", "panel-efn", "panel-dupont", "ech-chart-12", "uiexplain-term-list",
    "setcfo01-rf", "setcfo01-erm", "setcfo01-beta", "setcfo01-dv", "setcfo01-rd",
    "setcfo01-re", "setcfo01-rd-after-tax", "setcfo01-wacc", "setcfo01-status",
    "setcfo01-asof", "setcfo01-n1-rf", "setcfo01-feed-preview", "setcfo01-save",
    "setcfo01-cancel", "setcfo01-preview-flag", "setcfo01-rf-delta", "ech-setcfo01-wacc",
    "setcf02-f-name", "setcf02-f-giamdt", "setcf02-f-treuthu", "setcf02-f-laivay", "setcf02-f-nguong", "setcf02-f-default",
    "setcf02-f-miller", "setcf02-f-baumol", "setcf02-f-delta", "setcf02-scenario-filter", "setcf02-chart",
    "setcf02-status", "setcf02-feed-preview", "setcf02-asof", "setcf02-n1-mincash", "setcf02-rows",
    "setcf02-btn-add", "setcf02-btn-save", "setcf02-btn-cancel",
    "setcf03-modal", "setcf03-modal-title", "setcf03-m-name", "setcf03-m-forward", "setcf03-m-swap", "setcf03-m-option", "setcf03-m-note",
    "setcf03-status", "setcf03-asof", "setcf03-n1-open", "setcf03-rows", "setcf03-btn-add", "setcf03-modal-close-x",
    "setcf03-modal-cancel", "setcf03-modal-save", "setcf03-f-biendo", "setcf03-f-unhedged", "setcf03-f-hedge-min",
    "setcf03-f-band-delta", "setcf03-f-limit-delta", "setcf03-breach-preview", "setcf03-feed-preview", "setcf03-n5-current",
    "setcf03-btn-save", "setcf03-btn-cancel", "setcf03-btn-sync", "setcf03-btn-check", "setcf03-queue-body", "setcf03-q-badge",
    "ech-setcf03-exposure",
    "setcfo04-status", "setcfo04-f-share", "setcfo04-f-assets", "setcfo04-f-revenue", "setcfo04-f-delay", "setcfo04-f-cost",
    "setcfo04-baseline-share", "setcfo04-baseline-assets", "setcfo04-baseline-revenue", "setcfo04-baseline-delay", "setcfo04-baseline-cost",
    "setcfo04-breach-threshold", "setcfo04-feed-preview", "setcfo04-hist-delay", "setcfo04-hist-cost", "setcfo04-hist-delta",
    "setcfo04-asof", "setcfo04-n1-share", "setcfo04-save", "setcfo04-cancel", "setcfo04-hist-body",
    "SET-DATA-01", "SET-DATA-02", "SET-DATA-03", "SET-CF-02", "SET-CF-03", "SET-CFO-04",
    "setdata01-btn-sync", "setdata01-btn-export", "setdata01-export-scope", "setdata01-export-download", "setdata01-export-preview",
    "setdata01-modal-check", "setdata01-modal-export", "setdata01-rows", "setdata01-queue-body", "setdata01-status", "setdata01-asof",
    "setdata02-btn-sync", "setdata02-rows", "setdata02-status", "setdata02-asof",
    "setdata03-btn-sync", "setdata03-rows", "setdata03-status", "setdata03-asof"
  ].forEach((id) => {
    if (!byId[id]) byId[id] = new El("div", { id });
  });

  // Also register spa roots as byId from spaId
  byId[spaId] = byId[spaId] || root;

  // rate inputs
  byId["setcfo03-rate-current"].value = "12";
  byId["setcfo03-rate-baseline"].value = "12";
  byId["fac-slider-util"].value = "40";
  byId["setcfo01-rf"].value = "4,2";
  byId["setcfo01-erm"].value = "7,5";
  byId["setcfo01-beta"].value = "1,15";
  byId["setcfo01-dv"].value = "35";
  byId["setcfo01-rd"].value = "9,8";
  byId["setcf02-f-default"].type = "checkbox";
  byId["setcf02-f-default"].checked = false;
  ["setcf02-f-name","setcf02-f-giamdt","setcf02-f-treuthu","setcf02-f-laivay","setcf02-f-nguong"].forEach((id) => {
    byId[id].type = "text";
    byId[id].value = byId[id].value || "0";
  });
  byId["setcf03-f-biendo"].value = "5";
  byId["setcf03-f-unhedged"].value = "500.000";
  byId["setcf03-f-hedge-min"].value = "60";
  byId["setcfo04-f-share"].value = "20%";
  byId["setcfo04-f-delay"].value = "45";
  byId["setcfo04-f-cost"].value = "800.000.000";
  byId["setcfo01-preview-flag"].setAttribute = function (k, v) { this.attributes[k] = v; };
  byId["setcfo01-preview-flag"].removeAttribute = function (k) { delete this.attributes[k]; };

  // tabs root
  byId["setapar01-tabs"].querySelectorAll = () => [];
  byId["cfo08-tabs"].querySelectorAll = () => [];

  function queryOne(ctx, sel) {
    if (!sel) return null;
    if (sel.startsWith("#")) {
      var id = sel.slice(1).split(/[\s.#[:]/)[0];
      var el = byId[id] || null;
      if (!el) return null;
      if (/\s|\./.test(sel.slice(1))) {
        // '#SET-CFO-01 .fd-setting-actions' → return a host under root
        var host = new El("div");
        host.id = "_qs_host";
        byId["_qs_host"] = host;
        if (sel.indexOf("tbody") >= 0) {
          host.querySelectorAll = function () { return []; };
          host.children = [];
        }
        return host;
      }
      return el;
    }
    if (sel.includes("[data-fd-chi-tiet") || sel.includes(".fd-chi-tiet")) return null;
    if (sel.includes("data-fd-source-chip")) return new El("span");
    if (sel.includes("data-fd-time-status")) return byId["_status"] || (byId["_status"] = new El("p"));
    if (sel.includes("data-fd-time-apply")) return byId["_apply"] || (byId["_apply"] = new El("button"));
    if (sel.includes("data-fd-time-preset")) return null;
    if (sel.includes("data-fd-efn")) {
      const td = new El("td");
      const tr = new El("tr");
      tr.appendChild(new El("td"));
      tr.appendChild(td);
      return tr;
    }
    if (sel.includes(".kpi") || sel.includes(".val") || sel.includes(".tree")) return new El("div");
    if (sel.includes(".fd-sec-fetch") || sel.includes(".card-h") || sel.includes(".drawer") || sel.includes("main") || sel.includes(".fd-setting-actions") || sel.includes(".card tbody") || sel.includes(".col-current")) {
      return ctx;
    }
    if (sel.includes("setcfo02-add") || sel === "#setcfo02-add") return byId["setcfo02-add"];
    return null;
  }
  function queryAll(ctx, sel) {
    if (sel === "tr") return ctx.children || [];
    if (sel.includes("tab") || sel.includes("preset") || sel.includes("edit") || sel.includes("del")) return [];
    return [];
  }

  const document = {
    getElementById: (id) => byId[id] || null,
    querySelector: (sel) => queryOne(root, sel),
    querySelectorAll: (sel) => {
      if (sel.includes("#setcfo03-rows tr")) return byId["setcfo03-rows"].children || [];
      return [];
    },
    createElement: (tag) => new El(tag),
    addEventListener: () => {},
    readyState: "complete",
  };

  const window = {
    document,
    FdCrud: null,
    FdChiTiet: null,
    FdFixture: null,
    echarts: undefined,
    __FD_PROOF: {},
  };
  window.window = window;

  return { window, document, byId };
}

function runScreen(fin, spaId) {
  const html = fs.readFileSync(path.join(SRC, fin, "section.html"), "utf8");
  const js = fs.readFileSync(path.join(SRC, fin, "screen.js"), "utf8");
  const { window, document } = makeDom(html, spaId);
  const sandbox = {
    window,
    document,
    console,
    alert: () => {},
    setTimeout: (fn) => { if (typeof fn === "function") fn(); return 0; },
    clearTimeout: () => {},
    echarts: undefined,
  };
  sandbox.global = sandbox;
  sandbox.self = sandbox;
  vm.createContext(sandbox);
  // bind getElementById etc already on document
  // screen.js uses document / window from scope — inject
  const wrapped =
    "var window = this.window; var document = this.document;\n" +
    js +
    "\nthis.__FD_PROOF = window.__FD_PROOF;\n";
  sandbox.window = window;
  sandbox.document = document;
  vm.runInContext(wrapped, sandbox);
  return sandbox.window.__FD_PROOF || {};
}

function proof(label, before, action, after) {
  const changed =
    before.rows !== after.rows ||
    before.asOf !== after.asOf ||
    before.watch !== after.watch ||
    before.chartLen !== after.chartLen ||
    before.efn !== after.efn ||
    before.filtered !== after.filtered ||
    before.domRows !== after.domRows ||
    before.totalMax !== after.totalMax;
  const block = [
    "CLICK_PROOF:",
    "  màn: " + label,
    "  trước: [số dòng bảng=" + (before.rows ?? before.domRows) +
      " · tổng/watch=" + (before.watch ?? before.efn ?? before.totalMax ?? before.filtered ?? "-") +
      " · asOf=" + before.asOf +
      " · chart series length=" + (before.chartLen ?? before.rows) + "]",
    "  hành động: " + action,
    "  sau: [số dòng bảng=" + (after.rows ?? after.domRows) +
      " · tổng/watch=" + (after.watch ?? after.efn ?? after.totalMax ?? after.filtered ?? "-") +
      " · asOf=" + after.asOf +
      " · chart series length=" + (after.chartLen ?? after.rows) + "]",
    changed ? "  RESULT: PASS" : "  RESULT: FAIL (no numeric change)",
  ].join("\n");
  console.log(block);
  console.log("");
  return changed;
}

let allPass = true;

// SET-CFO-02
{
  const api = runScreen("FIN031", "SET-CFO-02")["SET-CFO-02"];
  if (!api) { console.log("FAIL SET-CFO-02 no API"); allPass = false; }
  else {
    const before = api.snapshot();
    api.sync();
    const afterSync = api.snapshot();
    allPass = proof("SET-CFO-02", before, "bấm «Đồng bộ hợp đồng»", afterSync) && allPass;
    const b2 = api.snapshot();
    api.add("MSB");
    const a2 = api.snapshot();
    allPass = proof("SET-CFO-02", b2, "bấm «Thêm điều kiện vay» (MSB)", a2) && allPass;
  }
}

// SET-APAR-01
{
  const api = runScreen("FIN034", "SET-APAR-01")["SET-APAR-01"];
  // note: screen checks setapar01-tabs
  if (!api) {
    // tabs missing may abort — force
    console.log("WARN SET-APAR-01 API missing — retry note");
    allPass = false;
  } else {
    const before = api.snapshot();
    api.sync();
    const after = api.snapshot();
    allPass = proof("SET-APAR-01", before, "bấm «Đồng bộ DATA-04»", after) && allPass;
  }
}

// SET-CFO-03
{
  const api = runScreen("FIN032", "SET-CFO-03")["SET-CFO-03"];
  if (!api) { console.log("FAIL SET-CFO-03 no API"); allPass = false; }
  else {
    const before = api.snapshot();
    api.sync();
    const after = api.snapshot();
    allPass = proof("SET-CFO-03", before, "bấm «Đồng bộ sổ TCTD»", after) && allPass;
    const b2 = api.snapshot();
    api.add("SeABank", 20000000000000);
    const a2 = api.snapshot();
    allPass = proof("SET-CFO-03", b2, "bấm «Thêm TCTD» (SeABank)", a2) && allPass;
  }
}

// MAIN-CFO-08
{
  const api = runScreen("FIN015", "MAIN-CFO-08")["MAIN-CFO-08"];
  if (!api) { console.log("FAIL MAIN-CFO-08 no API"); allPass = false; }
  else {
    const before = api.snapshot();
    api.sync();
    const after = api.snapshot();
    allPass = proof("MAIN-CFO-08", before, "bấm «Đồng bộ EFN»", after) && allPass;
  }
}

// SET-CFO-01
{
  const api = runScreen("FIN030", "SET-CFO-01")["SET-CFO-01"];
  if (!api) { console.log("FAIL SET-CFO-01 no API"); allPass = false; }
  else {
    const before = api.snapshot();
    api.sync();
    const after = api.snapshot();
    allPass = proof("SET-CFO-01", before, "bấm «Đồng bộ desk vốn»", after) && allPass;
  }
}

// UI-EXPLAIN
{
  const api = runScreen("FIN046", "UI-EXPLAIN")["UI-EXPLAIN"];
  if (!api) { console.log("FAIL UI-EXPLAIN no API"); allPass = false; }
  else {
    const before = api.snapshot();
    api.sync();
    const after = api.snapshot();
    allPass = proof("UI-EXPLAIN", before, "bấm «Đồng bộ từ điển»", after) && allPass;
  }
}

const EXTRA = [
  ["FIN027", "SET-CF-01", "bấm «Đồng bộ feed NH»"],
  ["FIN028", "SET-CF-02", "bấm «Đồng bộ Miller-Orr»"],
  ["FIN029", "SET-CF-03", "bấm «Đồng bộ NHNN ref»"],
  ["FIN033", "SET-CFO-04", "bấm «Đồng bộ VB-15»"],
  ["FIN035", "SET-DATA-01", "bấm «Đồng bộ tất cả»"],
  ["FIN036", "SET-DATA-02", "bấm «Đồng bộ TT99»"],
  ["FIN037", "SET-DATA-03", "bấm «Đồng bộ NH»"],
];
for (const [fin, spa, act] of EXTRA) {
  try {
    const api = runScreen(fin, spa)[spa];
    if (!api) { console.log("FAIL " + spa + " no API"); allPass = false; continue; }
    const before = api.snapshot();
    api.sync();
    const after = api.snapshot();
    allPass = proof(spa, before, act, after) && allPass;
    if (spa === "SET-CF-01" && api.add) {
      const b2 = api.snapshot();
      const a2 = api.add("LPB");
      allPass = proof(spa, b2, "bấm «Thêm liên kết» (LPB)", a2) && allPass;
    }
  } catch (e) {
    console.log("FAIL " + spa + " " + e.message);
    allPass = false;
  }
}

console.log(allPass ? "ALL_CLICK_PROOF PASS" : "ALL_CLICK_PROOF FAIL");
process.exit(allPass ? 0 : 1);
