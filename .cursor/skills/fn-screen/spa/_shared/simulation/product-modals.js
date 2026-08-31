/**
 * Product Modals — progressive focus inside every dialog.
 * Pattern: Focus trước → Chi tiết / Thử / Kết quả dần; modal-trong-modal OK nếu tối giản.
 */
(function (global) {
  "use strict";

  var DIALOG_ID = "fd-product-dialog";
  var DIALOG_NESTED_ID = "fd-product-dialog-nested";
  var TOOLBAR_CLASS = "fd-modal-toolbar";

  function activeSection() {
    var id = (location.hash || "#HOME-00").replace(/^#/, "").split("?")[0];
    return document.getElementById(id);
  }

  function makeDialogShell(id) {
    var dlg = document.createElement("dialog");
    dlg.id = id;
    dlg.className = "fd-dialog" + (id === DIALOG_NESTED_ID ? " fd-dialog--nested" : "");
    var titleId = id === DIALOG_NESTED_ID ? "fd-dialog-nested-title" : "fd-dialog-title";
    var bodyId = id === DIALOG_NESTED_ID ? "fd-dialog-nested-body" : "fd-dialog-body";
    var actionsId = id === DIALOG_NESTED_ID ? "fd-dialog-nested-actions" : "fd-dialog-actions";
    if (id === DIALOG_NESTED_ID) {
      /* Nested: tiêu đề · body · một nút Đóng ở chân */
      dlg.innerHTML =
        '<div class="fd-dialog__chrome fd-dialog__chrome--bar">' +
        '<h2 class="fd-dialog__title" id="' +
        titleId +
        '"></h2>' +
        "</div>" +
        '<div class="fd-dialog__body" id="' +
        bodyId +
        '"></div>' +
        '<div class="fd-dialog__foot">' +
        '<div class="fd-dialog__foot-actions" id="' +
        actionsId +
        '" data-fd-dialog-actions></div>' +
        '<button type="button" class="fd-dialog__cancel" data-fd-stay>Đóng</button>' +
        "</div>";
    } else {
      /* Modal lớn: tiêu đề · nút thực thi (một Đóng) · dữ liệu — không × trùng */
      dlg.innerHTML =
        '<div class="fd-dialog__chrome fd-dialog__chrome--bar">' +
        '<h2 class="fd-dialog__title" id="' +
        titleId +
        '"></h2>' +
        "</div>" +
        '<div class="fd-dialog__toolbar">' +
        '<div class="fd-dialog__toolbar-primary" id="' +
        actionsId +
        '" data-fd-dialog-actions></div>' +
        '<button type="button" class="fd-dialog__back" data-fd-stay>Đóng</button>' +
        "</div>" +
        '<div class="fd-dialog__body" id="' +
        bodyId +
        '"></div>';
    }
    document.body.appendChild(dlg);
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) {
        if (id === DIALOG_NESTED_ID) closeNested();
        else close();
        return;
      }
      var stay = e.target.closest("[data-fd-stay]");
      if (stay && dlg.contains(stay)) {
        if (id === DIALOG_NESTED_ID) closeNested();
        else close();
        return;
      }
      var leave = e.target.closest("[data-fd-leave]");
      if (leave && dlg.contains(leave)) {
        var next = leave.getAttribute("data-fd-leave");
        closeAll();
        if (next) location.hash = next;
      }
    });
    return dlg;
  }

  function clearDialogActions(dlg) {
    if (!dlg) return;
    var slot = dlg.querySelector("[data-fd-dialog-actions]");
    if (slot) slot.innerHTML = "";
  }

  /** Gắn nút chính vào chân nested (hoặc toolbar primary). */
  function setDialogPrimaryActions(dlg, htmlOrNodes) {
    if (!dlg) return;
    var slot = dlg.querySelector("[data-fd-dialog-actions]");
    if (!slot) return;
    slot.innerHTML = "";
    if (!htmlOrNodes) {
      slot.classList.add("is-empty");
      slot.hidden = true;
      return;
    }
    if (typeof htmlOrNodes === "string") slot.innerHTML = htmlOrNodes;
    else if (htmlOrNodes.nodeType) slot.appendChild(htmlOrNodes);
    else if (Array.isArray(htmlOrNodes)) {
      htmlOrNodes.forEach(function (n) {
        if (n) slot.appendChild(n);
      });
    }
    var has = !!slot.querySelector("a, button, .btn");
    slot.hidden = !has;
    slot.classList.toggle("is-empty", !has);
  }

  function ensureDialog() {
    var dlg = document.getElementById(DIALOG_ID);
    if (dlg && !dlg.querySelector(".fd-dialog__chrome--bar")) {
      dlg.remove();
      dlg = null;
    }
    /* Shell cũ còn × / thiếu Đóng toolbar → tạo lại (1 nút Đóng duy nhất) */
    if (dlg && (dlg.querySelector(".fd-dialog__x") || !dlg.querySelector(".fd-dialog__back"))) {
      dlg.remove();
      dlg = null;
    }
    return dlg || makeDialogShell(DIALOG_ID);
  }

  function ensureNestedDialog() {
    var dlg = document.getElementById(DIALOG_NESTED_ID);
    if (dlg && !dlg.querySelector(".fd-dialog__foot")) {
      dlg.remove();
      dlg = null;
    }
    if (dlg && (dlg.querySelector(".fd-dialog__x") || !dlg.querySelector(".fd-dialog__cancel"))) {
      dlg.remove();
      dlg = null;
    }
    return dlg || makeDialogShell(DIALOG_NESTED_ID);
  }

  var liveSimPanel = null;
  var liveSimMarker = null;
  var liveSimActionBags = [];
  var liveFeatureActionBags = [];
  var liveZone1ActionBags = [];
  /** Panel host: nội dung live từ .fd-panel-host / legacy .modalMask → body .fd-dialog */
  var livePanelHost = null;
  var livePanelWrap = null;

  /** E19 — nút màn CFO-04 bị hoist rồi dính mọi hash */
  var ZONE1_LEAK_LABEL = /^(Chạy mô phỏng|Lưu thành kế hoạch|So sánh kịch bản)$/i;
  var ZONE1_CANON =
    "[data-fd-open-sim], [data-fd-open-support], [data-fd-result], [data-fd-guide], [data-fd-modal='more-tools'], [data-fd-zone1-local]";

  function isCfo04LeakBtn(btn) {
    if (!btn || !btn.matches) return false;
    if (btn.hasAttribute("data-fd-cfo04")) return true;
    if (btn.hasAttribute("data-fd-zone1-local") && btn.matches("button, a.btn, .btn")) {
      var t0 = (btn.textContent || "").replace(/\s+/g, " ").trim();
      if (ZONE1_LEAK_LABEL.test(t0)) return true;
    }
    var t = (btn.textContent || "").replace(/\s+/g, " ").trim();
    return ZONE1_LEAK_LABEL.test(t);
  }

  /**
   * E19b — gỡ mọi nút CFO-04/leak không nằm trong #MAIN-CFO-04.
   * (Giữ trong MAIN-CFO-04 kể cả inactive — section đã display:none.)
   */
  function purgeCfo04LeakOrphans() {
    document.querySelectorAll("button, a.btn, .btn").forEach(function (btn) {
      if (!isCfo04LeakBtn(btn)) return;
      if (btn.closest("#MAIN-CFO-04")) return;
      try {
        btn.remove();
      } catch (ePurge) {}
    });
    document.querySelectorAll(".btn-row[data-fd-zone1-local]").forEach(function (row) {
      if (row.closest("#MAIN-CFO-04")) return;
      try {
        row.remove();
      } catch (eRow) {}
    });
    /* Toolbar / btn-row lạc ngoài screen-section */
    document
      .querySelectorAll(
        ".app-main > .fd-top-actions, .app-main > .btn-row, body > .fd-top-actions, body > .btn-row, .app-shell > .fd-top-actions"
      )
      .forEach(function (el) {
        if (!el.closest("section.screen-section")) {
          try {
            el.remove();
          } catch (eOrphan) {}
        }
      });
  }


  function restorePanelHost(fromDlg) {
    if (!livePanelWrap || !livePanelHost) {
      livePanelHost = null;
      livePanelWrap = null;
      return;
    }
    if (fromDlg && livePanelWrap && !fromDlg.contains(livePanelWrap)) return;
    restoreFeatureActions();
    while (livePanelWrap.firstChild) {
      livePanelHost.appendChild(livePanelWrap.firstChild);
    }
    if (livePanelWrap.parentNode) livePanelWrap.parentNode.removeChild(livePanelWrap);
    livePanelHost = null;
    livePanelWrap = null;
  }

  /**
   * Mở nội dung từ host ẩn (id hoặc element) trong shell .fd-dialog.
   * Giữ node live (ID/listener) — đóng thì trả về host.
   */
  function openHost(hostOrId, opts) {
    opts = opts || {};
    var host = typeof hostOrId === "string" ? document.getElementById(hostOrId) : hostOrId;
    if (!host) return;
    host.classList.remove("show");
    host.setAttribute("hidden", "");
    host.hidden = true;
    if (host.style) host.style.display = "none";

    var box = host.querySelector(".modalBox, .fd-panel-body") || host;
    var titleEl =
      host.querySelector("[data-fd-panel-title]") ||
      box.querySelector("h2, h3") ||
      host.querySelector("h2, h3");
    var title =
      opts.title ||
      host.getAttribute("data-fd-title") ||
      (titleEl ? (titleEl.textContent || "").replace(/\s+/g, " ").trim() : "") ||
      "Chi tiết";
    var size =
      opts.size ||
      host.getAttribute("data-fd-size") ||
      (box.classList && box.classList.contains("modalBox-wide") ? "lg" : "md");

    restorePanelHost(null);
    var wrap = document.createElement("div");
    wrap.className = "fd-panel-live";
    var nodes = Array.prototype.slice.call(box.childNodes);
    nodes.forEach(function (n) {
      if (n.nodeType === 1) {
        if (n.classList && n.classList.contains("modal-close")) return;
        if (n.matches && n.matches("h2, h3") && /title|tiêu đề/i.test(n.id || n.className || "")) {
          return;
        }
        if (n.matches && n.matches("h2, h3") && titleEl && n === titleEl) return;
      }
      wrap.appendChild(n);
    });
    livePanelHost = box;
    livePanelWrap = wrap;
    open(title, wrap, size, opts);
  }

  function restoreFeatureActions() {
    liveFeatureActionBags.forEach(function (bag) {
      if (bag.el) {
        bag.el.classList.remove("fd-feature-in-toolbar");
        bag.el.hidden = true;
        bag.el.setAttribute("hidden", "");
      }
      if (bag.el && bag.marker && bag.marker.parentNode) {
        bag.marker.parentNode.insertBefore(bag.el, bag.marker);
        bag.marker.remove();
      } else if (bag.el && bag.el.parentNode) {
        bag.el.remove();
      }
    });
    liveFeatureActionBags = [];
  }

  /** E19: trả nút Zone1 đã hoist + gỡ nhãn leak khỏi mọi toolbar không thuộc màn active */
  function restoreZone1Actions() {
    liveZone1ActionBags.forEach(function (bag) {
      if (bag.el && bag.marker && bag.marker.parentNode) {
        bag.marker.parentNode.insertBefore(bag.el, bag.marker);
        bag.marker.remove();
      } else if (bag.el && bag.el.parentNode) {
        bag.el.remove();
      }
    });
    liveZone1ActionBags = [];
    document.querySelectorAll(".fd-top-actions__main, .fd-top-actions__utils, .fd-top-actions").forEach(function (slot) {
      Array.prototype.slice.call(slot.querySelectorAll("button, a.btn, .btn")).forEach(function (btn) {
        if (!isCfo04LeakBtn(btn)) return;
        var sec = btn.closest("section.screen-section");
        if (!(sec && sec.id === "MAIN-CFO-04")) btn.remove();
      });
    });
    purgeCfo04LeakOrphans();
  }

  function restoreAllScreenActions() {
    restoreFeatureActions();
    restoreZone1Actions();
    purgeCfo04LeakOrphans();
  }

  function restoreLiveSim() {
    restoreAllScreenActions();
    liveSimActionBags.forEach(function (bag) {
      if (bag.el && bag.marker && bag.marker.parentNode) {
        bag.marker.parentNode.insertBefore(bag.el, bag.marker);
        bag.marker.remove();
      }
    });
    liveSimActionBags = [];
    if (liveSimPanel && liveSimMarker && liveSimMarker.parentNode) {
      liveSimPanel.classList.remove("fd-sim--live");
      liveSimPanel.classList.remove("fd-sim-reveal--try", "fd-sim-reveal--result");
      liveSimMarker.parentNode.insertBefore(liveSimPanel, liveSimMarker);
      liveSimMarker.remove();
    } else if (liveSimPanel && liveSimPanel.parentNode) {
      liveSimPanel.classList.remove("fd-sim--live");
      liveSimPanel.classList.remove("fd-sim-reveal--try", "fd-sim-reveal--result");
    }
    liveSimPanel = null;
    liveSimMarker = null;
  }

  function isCloseLikeLabel(t) {
    t = String(t || "").replace(/\s+/g, " ").trim();
    return /^(đóng|hủy|cancel|ở lại|ở lại — đóng|ở lại màn)/i.test(t);
  }

  /** Nút tính năng (xuất / cấu hình / chạy…) — không phải Đóng */
  function isFeatureControl(el) {
    if (!el || !el.matches) return false;
    if (!el.matches("button, a.btn, a.fd-modal-btn, .btn")) return false;
    /* E19b: không coi nút CFO-04 leak là feature chung (tránh hoist sang màn khác / dialog) */
    if (isCfo04LeakBtn(el)) return false;
    if (el.hasAttribute("data-fd-stay") && isCloseLikeLabel(el.textContent)) return false;
    if (el.hasAttribute("data-fd-open-chart")) return false;
    if (el.closest(".tabs, .fd-mflow__tabs, .tab")) return false;
    var t = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (!t || isCloseLikeLabel(t)) return false;
    if (
      /xuất|export|excel|pdf|tải xuống|cấu hình|đồng bộ|kiểm tra lịch|chạy|lưu|áp dụng|thêm tài khoản|đăng ký|gửi|xác nhận|xem thêm|top\s*5/i.test(
        t
      )
    ) {
      return true;
    }
    if (el.hasAttribute("data-fd-sim-run") || el.hasAttribute("data-fd-feature")) return true;
    return false;
  }

  function isFeatureActionRow(row) {
    if (!row) return false;
    if (row.matches && row.matches("[data-fd-feature-actions], [data-fd-sim-actions]")) return true;
    if (!(row.classList && row.classList.contains("btn-row"))) return false;
    var ctrls = row.querySelectorAll("button, a.btn, a.fd-modal-btn, .btn");
    if (!ctrls.length) return false;
    var feature = 0;
    Array.prototype.forEach.call(ctrls, function (c) {
      if (isFeatureControl(c)) feature++;
    });
    return feature > 0;
  }

  /**
   * Đưa nút tính năng lên toolbar top (lệch trái) — body chỉ còn số liệu.
   * Chân modal: nút căn giữa.
   */
  function collectFeatureActions(scope, slot, opts) {
    if (!scope || !slot) return;
    opts = opts || {};
    if (!opts.skipRestore) restoreFeatureActions();
    var rows = [];
    scope.querySelectorAll("[data-fd-feature-actions], .btn-row").forEach(function (row) {
      if (row.closest("[data-fd-dialog-actions], .fd-dialog__toolbar, .fd-dialog__foot, .fd-top-actions")) return;
      if (row.matches && row.matches("[data-fd-sim-actions]")) return;
      if (!isFeatureActionRow(row)) return;
      rows.push(row);
    });
    /* Nút lẻ ngoài btn-row → gói thành hàng tính năng */
    scope.querySelectorAll("button.btn, a.btn, button.fd-modal-btn").forEach(function (btn) {
      if (
        btn.closest(
          "[data-fd-dialog-actions], .fd-dialog__toolbar, .fd-dialog__foot, .fd-top-actions, .btn-row, [data-fd-feature-actions], [data-fd-sim-actions], .tabs"
        )
      ) {
        return;
      }
      if (!isFeatureControl(btn)) return;
      if (!btn.parentNode) return;
      var wrap = document.createElement("div");
      wrap.className = "btn-row fd-feature-lift";
      wrap.setAttribute("data-fd-feature-actions", "");
      var marker0 = document.createComment("fd-feature-btn-home");
      btn.parentNode.insertBefore(marker0, btn);
      wrap.appendChild(btn);
      marker0.parentNode.insertBefore(wrap, marker0);
      liveFeatureActionBags.push({ el: wrap, marker: marker0 });
      rows.push(wrap);
    });

    var seen = {};
    rows.forEach(function (row) {
      if (!row) return;
      row.querySelectorAll("button, a.btn, a.fd-modal-btn, .btn").forEach(function (c) {
        if (!isFeatureControl(c)) {
          if (isCloseLikeLabel(c.textContent)) c.remove();
          return;
        }
        var key = (c.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
        if (seen[key]) {
          c.remove();
          return;
        }
        seen[key] = true;
      });
      if (!row.querySelector("button, a.btn, a.fd-modal-btn, .btn")) {
        if (row.parentNode) row.remove();
        return;
      }
      if (row.parentNode && !row.closest("[data-fd-dialog-actions]")) {
        var already = liveFeatureActionBags.some(function (b) {
          return b.el === row;
        });
        if (!already) {
          var marker = document.createComment("fd-feature-actions-home");
          row.parentNode.insertBefore(marker, row);
          liveFeatureActionBags.push({ el: row, marker: marker });
        }
      }
      row.classList.add("fd-feature-in-toolbar");
      row.hidden = false;
      row.removeAttribute("hidden");
      row.style.display = "";
      slot.appendChild(row);
    });
    var has = !!slot.querySelector("a, button, .btn, .fd-modal-btn");
    slot.hidden = !has;
    slot.classList.toggle("is-empty", !has);
  }

  function refreshDialogFeatureActions(dlg, scope) {
    dlg = dlg || document.getElementById(DIALOG_ID);
    if (!dlg) return;
    var slot = dlg.querySelector("[data-fd-dialog-actions]");
    var body = dlg.querySelector(".fd-dialog__body");
    if (!slot) return;
    var root =
      scope ||
      (body &&
        (body.querySelector(".fd-support-stack, .fd-mflow__live, [data-fd-sim-panel]") ||
          body.querySelector(".panel.show, [data-fd-support-panel].show, .fd-support-lone") ||
          body));
    if (!root) return;
    collectFeatureActions(root, slot);
    /* Đảm bảo không còn hàng nút lẫn giữa panel */
    if (body) {
      body.querySelectorAll("[data-fd-feature-actions], .btn-row.fd-feature-lift, .btn-row").forEach(function (row) {
        if (row.closest("[data-fd-dialog-actions], .fd-dialog__toolbar, .fd-dialog__foot")) return;
        if (!isFeatureActionRow(row) && !row.hasAttribute("data-fd-feature-actions")) return;
        row.classList.remove("fd-feature-in-toolbar");
        row.hidden = true;
        row.setAttribute("hidden", "");
        row.style.display = "none";
      });
    }
  }

  function collectSimActions(panel, slot) {
    if (!panel || !slot) return;
    var nodes = Array.prototype.slice.call(panel.querySelectorAll("[data-fd-sim-actions]"));
    if (!nodes.length) {
      panel.querySelectorAll(".fd-primary-focus__actions").forEach(function (el) {
        if (el.closest("[data-fd-sim-panel], .dd-sim, .fd-sim-stage")) nodes.push(el);
      });
    }
    nodes.forEach(function (el) {
      if (!el || el.closest("[data-fd-sim-action-slot]")) return;
      var marker = document.createComment("fd-sim-actions-home");
      if (el.parentNode) el.parentNode.insertBefore(marker, el);
      el.querySelectorAll("a[href^='#']").forEach(function (a) {
        if (a.getAttribute("data-fd-nav") === "1") return;
        a.remove();
      });
      liveSimActionBags.push({ el: el, marker: marker });
      slot.appendChild(el);
    });
    collectFeatureActions(panel, slot, { skipRestore: true });
    var has = !!slot.querySelector("a, button, .btn");
    slot.hidden = !has;
    slot.classList.toggle("is-empty", !has);
  }

  function closeNested() {
    restoreLiveCharts();
    restorePanelHost(document.getElementById(DIALOG_NESTED_ID));
    var dlg = document.getElementById(DIALOG_NESTED_ID);
    if (dlg) dlg.classList.remove("fd-dialog--chart");
    if (!dlg) return;
    restoreFeatureActions();
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
    clearDialogActions(dlg);
    var body = document.getElementById("fd-dialog-nested-body");
    if (body) body.innerHTML = "";
  }

  function close() {
    closeNested();
    restoreLiveCharts();
    restoreLiveSim();
    restoreLiveSupport();
    restorePanelHost(document.getElementById(DIALOG_ID));
    var dlg = document.getElementById(DIALOG_ID);
    if (!dlg) return;
    unlockSupportDialogSize(dlg);
    restoreFeatureActions();
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
    clearDialogActions(dlg);
    var body = document.getElementById("fd-dialog-body");
    if (body) body.innerHTML = "";
  }

  function closeAll() {
    close();
  }

  function primaryIsOpen() {
    var dlg = document.getElementById(DIALOG_ID);
    return !!(dlg && (dlg.open || dlg.hasAttribute("open")));
  }

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var nested = document.getElementById(DIALOG_NESTED_ID);
    if (nested && (nested.open || nested.hasAttribute("open"))) {
      e.preventDefault();
      closeNested();
      return;
    }
    var dlg = document.getElementById(DIALOG_ID);
    if (dlg && (dlg.open || dlg.hasAttribute("open"))) {
      close();
    }
  });

  /**
   * R19 — Modal width theo nội dung thật (không “to cho đẹp”).
   * sm  ~480 · md ~640 · lg ~820 · xl ~1040 · screen ~1280 (cap)
   * Mặc định hẹp; chỉ nới khi bảng/chart đòi hỏi.
   * Số kiểm chứng: đo 1 lần khi mở → khóa W×H; đổi tab không refit.
   */
  var SIZE_MODES = { sm: 1, md: 1, lg: 1, xl: 1, screen: 1 };
  var SIZE_PX = { sm: 480, md: 640, lg: 820, xl: 1040, screen: 1280 };

  function normalizeSize(mode) {
    return SIZE_MODES[mode] ? mode : "md";
  }

  function applyDialogSize(dlg, size) {
    if (!dlg) return;
    dlg.classList.remove(
      "fd-dialog--sm",
      "fd-dialog--md",
      "fd-dialog--lg",
      "fd-dialog--xl",
      "fd-dialog--screen"
    );
    dlg.classList.add("fd-dialog--" + normalizeSize(size));
    dlg.setAttribute("data-fd-size", normalizeSize(size));
  }

  function unlockSupportDialogSize(dlg) {
    if (!dlg) return;
    dlg.removeAttribute("data-fd-size-locked");
    dlg.removeAttribute("data-fd-lock-h");
    dlg.classList.remove("fd-dialog--size-locked");
    dlg.style.height = "";
    dlg.style.maxHeight = "";
  }

  /**
   * R19+R23 — đo H thật (chrome + live), cap 88vh.
   * Cấm luôn height=88vh → biển trắng + scrollbar giả.
   */
  function measureDialogLockHeight(dlg) {
    var cap = Math.round(Math.min(window.innerHeight * 0.88, window.innerHeight - 24));
    if (!dlg) return { h: Math.min(480, cap), cap: cap, need: 0 };
    var prevH = dlg.style.height;
    var prevMax = dlg.style.maxHeight;
    dlg.style.height = "auto";
    dlg.style.maxHeight = "none";
    var body = dlg.querySelector(".fd-dialog__body");
    var live = dlg.querySelector(".fd-mflow__live");
    var prevBodyOv = body ? body.style.overflow : "";
    var prevLiveMax = live ? live.style.maxHeight : "";
    var prevLiveOv = live ? live.style.overflowY : "";
    if (body) body.style.overflow = "visible";
    if (live) {
      live.style.maxHeight = "none";
      live.style.overflowY = "visible";
    }
    var need = Math.ceil(dlg.scrollHeight || dlg.offsetHeight || 0);
    var sum = 0;
    Array.prototype.forEach.call(dlg.children, function (ch) {
      sum += ch.offsetHeight || 0;
    });
    if (sum > need) need = sum;
    if (live && body) {
      var chromeH = 0;
      Array.prototype.forEach.call(dlg.children, function (ch) {
        if (ch !== body) chromeH += ch.offsetHeight || 0;
      });
      var mflowChrome = body.querySelector(".fd-mflow > .fd-mflow__chrome, .fd-support-chrome");
      var innerChrome = mflowChrome ? mflowChrome.offsetHeight || 0 : 0;
      var liveNeed = live.scrollHeight || live.offsetHeight || 0;
      var bodyPad = 0;
      try {
        var bs = window.getComputedStyle(body);
        bodyPad = (parseFloat(bs.paddingTop) || 0) + (parseFloat(bs.paddingBottom) || 0);
      } catch (ePad) {}
      need = Math.max(need, Math.ceil(chromeH + innerChrome + liveNeed + bodyPad + 8));
    }
    dlg.style.height = prevH;
    dlg.style.maxHeight = prevMax;
    if (body) body.style.overflow = prevBodyOv;
    if (live) {
      live.style.maxHeight = prevLiveMax;
      live.style.overflowY = prevLiveOv;
    }
    var h = Math.min(Math.max(need, 240), cap);
    return { h: h, cap: cap, need: need };
  }

  function lockSupportDialogSize(dlg, size) {
    if (!dlg) return;
    applyDialogSize(dlg, size);
    dlg.setAttribute("data-fd-size-locked", "1");
    dlg.classList.add("fd-dialog--size-locked");
    function applyLockH() {
      if (!dlg.open) return;
      var m = measureDialogLockHeight(dlg);
      dlg.style.height = m.h + "px";
      dlg.style.maxHeight = m.cap + "px";
      dlg.setAttribute("data-fd-lock-h", String(m.h));
    }
    requestAnimationFrame(function () {
      requestAnimationFrame(applyLockH);
    });
  }

  /** Sau fit table/chart: đo lại H (vẫn giữ W khóa; không đổi size class). */
  function relockSupportDialogHeight(dlg) {
    dlg = dlg || document.getElementById(DIALOG_ID);
    if (!dlg || !dlg.open || !isSupportSizeLocked(dlg)) return;
    var m = measureDialogLockHeight(dlg);
    dlg.style.height = m.h + "px";
    dlg.style.maxHeight = m.cap + "px";
    dlg.setAttribute("data-fd-lock-h", String(m.h));
  }

  function isSupportSizeLocked(dlg) {
    return !!(dlg && dlg.getAttribute("data-fd-size-locked") === "1");
  }

  function countTableCols(table) {
    if (!table) return 0;
    if (table.tHead && table.tHead.rows[0]) return table.tHead.rows[0].cells.length;
    var row = table.querySelector("tr");
    return row ? row.cells.length : 0;
  }

  /** Phần tử có đang vẽ trên layout? (bỏ hidden / display:none / aria-hidden) */
  function isVisiblyRendered(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.hasAttribute("hidden")) return false;
    if (el.getAttribute("aria-hidden") === "true") return false;
    if (el.classList && el.classList.contains("fd-dead")) return false;
    if (el.classList && el.classList.contains("fd-chart-parked")) return false;
    var st = el.style;
    if (st) {
      if (String(st.display || "").toLowerCase() === "none") return false;
      if (String(st.visibility || "").toLowerCase() === "hidden") return false;
    }
    try {
      var cs = window.getComputedStyle(el);
      if (!cs) return true;
      if (cs.display === "none" || cs.visibility === "hidden") return false;
    } catch (err) {}
    return true;
  }

  /** Chart thật: có chiều cao đọc được, không phải host legacy/presentation. */
  function isRealChart(el) {
    if (!el || !isVisiblyRendered(el)) return false;
    if (el.getAttribute("role") === "presentation") return false;
    if (/legacy|unused/i.test(el.id || "")) return false;
    if (/legacy|unused/i.test(el.className || "")) return false;
    var box = el.classList && el.classList.contains("chart-box") ? el : el.closest && el.closest(".chart-box");
    var host = el.classList && el.classList.contains("chart-host") ? el : el.querySelector && el.querySelector(".chart-host");
    var probe = host || box || el;
    if (!isVisiblyRendered(probe)) return false;
    var h = 0;
    try {
      h = probe.offsetHeight || parseInt((probe.style && probe.style.height) || "0", 10) || 0;
    } catch (e0) {}
    if (h > 0 && h < 48) return false;
    if (box && box.style && /^(0|1)px/i.test(box.style.height || "")) return false;
    return true;
  }

  function activeMeasureScope(root) {
    if (!root || !root.querySelector) return root;
    var shown =
      root.querySelector(".fd-support-stack > .panel.show, .fd-support-stack > [data-fd-support-panel].show") ||
      root.querySelector(".panel.show, [data-fd-support-panel].show, .fd-support-lone.show") ||
      root.querySelector(".fd-support-lone, .fd-mflow__live > .fd-support-stack") ||
      root;
    /* R21: trong pack, chỉ đo bảng tab dọc đang chọn */
    var vt = shown && shown.querySelector && shown.querySelector(".fd-vtable__pane.is-active");
    return vt || shown;
  }

  function vtableLabel(block, index, packRoot) {
    if (!block) return "Mục " + (index + 1);
    var custom = block.getAttribute("data-fd-vtable-label");
    if (custom) return String(custom).replace(/\s+/g, " ").trim().slice(0, 48);
    /* Khớp tab ngang cùng pack (Aging / Lịch…) */
    if (block.id && packRoot) {
      var id = block.id;
      var key =
        (id.match(/panel-(?:[a-z0-9]+-)?([a-z0-9-]+)$/i) || [])[1] ||
        (id.match(/^panel-(.+)$/i) || [])[1] ||
        "";
      if (key) {
        var tabBtn =
          packRoot.querySelector('.tabs [data-tab="' + key + '"]') ||
          packRoot.querySelector('button.tab[data-tab="' + key + '"]');
        if (tabBtn) {
          var tt = (tabBtn.textContent || "").replace(/\s+/g, " ").trim();
          if (tt) return tt.slice(0, 42);
        }
      }
    }
    var h = block.querySelector(".card-h, .dd-section__title, h2, h3, .fd-chart-caption, .cash-trend-panel__title, .fd-ig-grid__caption > span, .fd-ig-grid__caption");
    if (h) {
      var t = (h.textContent || "").replace(/\s+/g, " ").trim();
      /* Cắt badge / dải dài — nhãn tab ngắn như tab ngang */
      t = t.replace(/\s*DATA-04.*$/i, "").replace(/\s*[·•].*$/, "").replace(/\s+Dải:.*$/i, "").trim();
      if (t) return t.slice(0, 36);
    }
    if (block.querySelector && block.querySelector("table") && block.querySelector(".chart-box, .chart-host")) {
      return "Bảng ‖ biểu đồ";
    }
    if (block.querySelector && block.querySelector(".chart-box, .chart-host")) return "Biểu đồ " + (index + 1);
    return "Bảng " + (index + 1);
  }

  /**
   * R21 — Mọi pack/màn có ≥2 khối số → tab dọc (nav‖content).
   * Khối = table | table‖chart (pair/board nguyên) | chart.
   * Áp dụng L1 (main) và modal — không tách pair (R4).
   * Đệ quy: marker · section · panel · pair · grid>.card · card.
   */
  function blockHasNumberViz(el) {
    if (!el || !el.querySelector) return false;
    var hasTable = !!el.querySelector(
      "table.data, table.dd-position, table.dd-impact, table.cash-trend-table"
    );
    var hasChart = !!el.querySelector(".chart-box, .chart-host");
    return hasTable || hasChart;
  }

  function collectVtableBlocks(panel, depth) {
    if (!panel || !panel.querySelectorAll) return [];
    depth = depth || 0;
    var blocks = [];
    var inDialog = !!(panel.closest && panel.closest(".fd-dialog, dialog, .fd-mflow__live"));

    function overlapsExisting(el) {
      for (var i = 0; i < blocks.length; i++) {
        if (blocks[i] === el) return true;
        if (blocks[i].contains && blocks[i].contains(el)) return true;
        if (el.contains && el.contains(blocks[i])) return true;
      }
      return false;
    }

    function isParkedOffL1(el) {
      if (!el || !el.getAttribute) return false;
      /* Trong modal: mọi khối park đều được đếm (đã chuyển vào live) */
      if (inDialog) return false;
      var park = el.getAttribute("data-fd-park");
      if (!park) return false;
      return el.getAttribute("data-fd-l1") !== "keep";
    }

    function add(el) {
      if (!el || el.nodeType !== 1) return;
      if (el.classList && el.classList.contains("fd-dead")) return;
      if (el.classList && el.classList.contains("fd-vtable")) return;
      if (el.closest && el.closest(".fd-vtable")) return;
      if (
        el.matches &&
        el.matches(
          ".dd-sim, [data-fd-sim-panel], .dd-header, .fd-timebar, .period-bar, .fd-top-actions, .fd-flow, .fd-hero, .tabs, .fd-vtable__nav"
        )
      )
        return;
      if (el.closest && el.closest(".dd-sim, [data-fd-sim-panel]")) return;
      if (isParkedOffL1(el)) return;
      if (el.hasAttribute("hidden") || el.getAttribute("aria-hidden") === "true") return;
      if (overlapsExisting(el)) return;
      if (!blockHasNumberViz(el)) return;
      blocks.push(el);
    }

    function explodeGrid(grid) {
      if (!grid) return false;
      var kids = grid.querySelectorAll(":scope > .card, :scope > .panel, :scope > .table-wrap, :scope > .fd-viz-pair, :scope > .split");
      var usable = [];
      kids.forEach(function (k) {
        if (blockHasNumberViz(k) && !isParkedOffL1(k)) usable.push(k);
      });
      if (usable.length >= 2) {
        usable.forEach(add);
        return true;
      }
      return false;
    }

    /* Marker tường minh — data-fd-vtable hoặc data-fd-vtable-label */
    panel.querySelectorAll(":scope > [data-fd-vtable], :scope > [data-fd-vtable-label]").forEach(add);
    panel
      .querySelectorAll(
        ":scope > .grid-2 > [data-fd-vtable-label], :scope > .grid-3 > [data-fd-vtable-label], :scope > .grid-2 > [data-fd-vtable], :scope > .grid-3 > [data-fd-vtable]"
      )
      .forEach(add);
    if (blocks.length >= 2) return blocks;

    blocks = [];

    /* 0) L1 / main / home-board: mỗi dd-section hoặc board = 1 khối */
    panel
      .querySelectorAll(
        ":scope > .dd-section, :scope > .fd-l1-board, :scope > section.dd-section, :scope > .home-board > .dd-section"
      )
      .forEach(add);
    if (blocks.length >= 2) return blocks;

    /* 1) Panel con (Aging / Lịch…) = 1 tab mỗi panel */
    panel.querySelectorAll(":scope > .panel, :scope > [data-fd-support-panel]").forEach(add);
    if (blocks.length >= 2) return blocks;

    /* 2) Cặp table‖chart / board nguyên khối */
    panel
      .querySelectorAll(
        ":scope > .fd-board-stack, :scope > .fd-viz-pair, :scope > .split.fd-viz-pair, :scope > .fd-chart-pair, :scope > .fd-table-chart, :scope > .grid-2.fd-viz-pair, :scope > .grid-2.fd-table-chart"
      )
      .forEach(add);
    if (blocks.length >= 2) return blocks;

    /* 3) grid-2 / grid-3: nếu ≥2 card số → tách tab; không thì coi cả grid là 1 khối */
    panel.querySelectorAll(":scope > .grid-2, :scope > .grid-3, :scope > .split").forEach(function (grid) {
      if (grid.classList && (grid.classList.contains("fd-viz-pair") || grid.classList.contains("fd-table-chart") || grid.classList.contains("fd-board-stack")))
        return;
      if (explodeGrid(grid)) return;
      add(grid);
    });
    if (blocks.length >= 2) return blocks;

    /* 4) Card / spark / table-wrap / fd-ig-grid trực tiếp (R21: .fd-ig-grid trần chưa từng
       khớp pass nào ở trên — VD MAIN-CFO-08 panel-efn có 2 .fd-ig-grid trần cạnh .grid-2) */
    panel.querySelectorAll(":scope > .card, :scope > .fd-viz-spark, :scope > .table-wrap, :scope > .fd-ig-grid, :scope > .ix-panel").forEach(function (el) {
      if (el.closest(".fd-board-stack, .fd-viz-pair, .fd-chart-pair, .fd-table-chart, .fd-sim-board")) return;
      /* nestPanel chỉ loại el khi nó thuộc panel con LỒNG BÊN TRONG panel hiện tại (sẽ do
         "Panel con" pass/đệ quy xử lý riêng) — không loại khi panel hiện tại (vd .fd-l1-board
         lồng trong .tabs>.panel như CFO-08 panel-efn) lại nằm BÊN TRONG nestPanel. */
      var nestPanel = el.closest(".panel, [data-fd-support-panel]");
      if (nestPanel && nestPanel !== panel && panel.contains(nestPanel) && !inDialog) return;
      add(el);
    });
    if (blocks.length >= 2) return blocks;

    /* 5) Đệ quy 1 tầng: con layout chứa nhiều khối số */
    if (depth < 2) {
      panel
        .querySelectorAll(
          ":scope > .dd-section, :scope > .panel, :scope > [data-fd-evidence], :scope > .apar-evidence, :scope > .home-board, :scope > .fd-support-lone"
        )
        .forEach(function (wrap) {
          if (isParkedOffL1(wrap) && !inDialog) return;
          if (!blockHasNumberViz(wrap)) return;
          var inner = collectVtableBlocks(wrap, depth + 1);
          if (inner.length >= 2) {
            inner.forEach(add);
          } else if (inner.length === 1) {
            add(inner[0]);
          } else {
            add(wrap);
          }
        });
    }

    return blocks;
  }

  function clearVtableReady(el) {
    if (!el || !el.removeAttribute) return;
    if (el.querySelector && el.querySelector(":scope > .fd-vtable")) return;
    el.removeAttribute("data-fd-vtable-ready");
  }

  function ensureVerticalTableTabs(panel) {
    if (!panel || panel.nodeType !== 1) return;
    if (panel.querySelector(":scope > .fd-vtable")) {
      panel.setAttribute("data-fd-vtable-ready", "1");
      return;
    }
    clearVtableReady(panel);
    if (panel.getAttribute("data-fd-vtable-ready") === "1") return;
    var blocks = collectVtableBlocks(panel);
    if (blocks.length < 2) return;

    var wrap = document.createElement("div");
    wrap.className = "fd-vtable";
    wrap.setAttribute("data-fd-vtable-root", "1");
    wrap.setAttribute("role", "presentation");

    var nav = document.createElement("div");
    nav.className = "fd-vtable__nav tabs tabs--vertical";
    nav.setAttribute("role", "tablist");
    nav.setAttribute("aria-orientation", "vertical");
    nav.setAttribute("aria-label", "Chọn bảng hoặc biểu đồ");

    /* Vùng content — tương đương panel dưới tab ngang */
    var content = document.createElement("div");
    content.className = "fd-vtable__content fd-vtable__panes";
    content.setAttribute("data-fd-vtable-content", "1");

    var first = blocks[0];
    var anchor = first;
    while (anchor && anchor.parentNode !== panel) anchor = anchor.parentNode;
    if (anchor && anchor.parentNode === panel) {
      panel.insertBefore(wrap, anchor);
    } else if (first && first.parentNode === panel) {
      panel.insertBefore(wrap, first);
    } else {
      panel.appendChild(wrap);
    }
    wrap.appendChild(nav);
    wrap.appendChild(content);

    blocks.forEach(function (block, i) {
      var key = "vt-" + i;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fd-vtable__tab tab" + (i === 0 ? " is-active active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("data-fd-vtable", key);
      btn.setAttribute("aria-selected", i === 0 ? "true" : "false");
      btn.setAttribute("aria-controls", "fd-vtable-pane-" + key);
      btn.id = "fd-vtable-tab-" + key;
      btn.textContent = vtableLabel(block, i, panel);
      nav.appendChild(btn);

      var pane = document.createElement("div");
      pane.className = "fd-vtable__pane" + (i === 0 ? " is-active" : "");
      pane.id = "fd-vtable-pane-" + key;
      pane.setAttribute("role", "tabpanel");
      pane.setAttribute("data-fd-vtable-pane", key);
      pane.setAttribute("aria-labelledby", btn.id);
      if (i !== 0) pane.hidden = true;
      if (block.classList && block.classList.contains("panel")) {
        block.classList.add("show");
        block.hidden = false;
        block.removeAttribute("hidden");
        block.style.display = "";
      }
      /* Section trong pane: bỏ viền board lồng (shell vtable / live đã có khung) */
      if (block.classList && block.classList.contains("fd-l1-board")) {
        block.classList.remove("fd-l1-board");
        block.classList.add("fd-l1-board--in-vtable");
      }
      block.querySelectorAll &&
        block.querySelectorAll(".fd-l1-board").forEach(function (b) {
          b.classList.remove("fd-l1-board");
          b.classList.add("fd-l1-board--in-vtable");
        });
      pane.appendChild(block);
      content.appendChild(pane);
    });

    /* Tab ngang chỉ đổi panel đã chuyển sang vtable → ẩn để tránh nav kép */
    var hTabs = panel.querySelector(":scope > .tabs");
    if (hTabs) {
      var covered = 0;
      hTabs.querySelectorAll("[data-tab]").forEach(function (t) {
        var k = t.getAttribute("data-tab");
        if (!k) return;
        if (blocks.some(function (b) {
          return b.id && b.id.indexOf(k) !== -1;
        }))
          covered += 1;
      });
      if (covered >= 1) {
        hTabs.hidden = true;
        hTabs.setAttribute("hidden", "");
        hTabs.setAttribute("data-fd-vtable-replaced", "1");
      }
    }

    nav.addEventListener("click", function (e) {
      var t = e.target.closest("[data-fd-vtable]");
      if (!t || !nav.contains(t)) return;
      var key = t.getAttribute("data-fd-vtable");
      nav.querySelectorAll(".fd-vtable__tab").forEach(function (b) {
        var on = b === t;
        b.classList.toggle("is-active", on);
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      content.querySelectorAll(".fd-vtable__pane").forEach(function (p) {
        var on = p.getAttribute("data-fd-vtable-pane") === key;
        p.classList.toggle("is-active", on);
        p.hidden = !on;
        if (on) {
          p.removeAttribute("hidden");
          p.style.display = "";
          p.querySelectorAll(".panel").forEach(function (sub) {
            sub.classList.add("show");
            sub.hidden = false;
            sub.style.display = "";
          });
          ensureTableChartFiftyFifty(p);
        }
      });
      setTimeout(function () {
        try {
          window.dispatchEvent(new Event("resize"));
          polishPairCharts(panel);
          fitVisibleTableRows(panel);
        } catch (err) {}
      }, 40);
    });

    ensureTableChartFiftyFifty(content.querySelector(".fd-vtable__pane.is-active") || content);
    panel.setAttribute("data-fd-vtable-ready", "1");

    /* Khối số còn sót cạnh shell → đưa vào tab */
    Array.prototype.slice.call(panel.children).forEach(function (sib) {
      if (!sib || sib === wrap) return;
      if (sib.classList && (sib.classList.contains("tabs") || sib.classList.contains("fd-vtable"))) return;
      if (sib.matches && sib.matches("h1, h2, h3, .dd-section__title, .btn-row, [hidden], .dd-header, .fd-timebar, .period-bar, .dd-sim, [data-fd-sim-panel], .fd-top-actions, .fd-flow, .fd-hero"))
        return;
      if (sib.hasAttribute && sib.hasAttribute("hidden")) return;
      if (sib.getAttribute && sib.getAttribute("data-fd-park") && sib.getAttribute("data-fd-l1") !== "keep")
        return;
      var hasTable = !!sib.querySelector(
        "table.data, table.dd-position, table.dd-impact, table.cash-trend-table"
      );
      var hasChart = !!sib.querySelector(".chart-box, .chart-host");
      if (!hasTable && !hasChart) return;
      var idx = nav.querySelectorAll(".fd-vtable__tab").length;
      var key = "vt-" + idx;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fd-vtable__tab tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("data-fd-vtable", key);
      btn.setAttribute("aria-selected", "false");
      btn.setAttribute("aria-controls", "fd-vtable-pane-" + key);
      btn.id = "fd-vtable-tab-" + key;
      btn.textContent = vtableLabel(sib, idx, panel);
      nav.appendChild(btn);
      var pane = document.createElement("div");
      pane.className = "fd-vtable__pane";
      pane.id = "fd-vtable-pane-" + key;
      pane.setAttribute("role", "tabpanel");
      pane.setAttribute("data-fd-vtable-pane", key);
      pane.setAttribute("aria-labelledby", btn.id);
      pane.hidden = true;
      pane.appendChild(sib);
      content.appendChild(pane);
    });
  }

  /** Gỡ fd-vtable gắn nhầm lên main.content khi đã có xương Decision (V1/timebar). */
  function unwrapBoneMainVtables(root) {
    if (!root || !root.querySelectorAll) return;
    var mains = [];
    if (root.matches && root.matches("main.content")) mains.push(root);
    root.querySelectorAll &&
      root.querySelectorAll("main.content").forEach(function (m) {
        mains.push(m);
      });
    if (root.matches && root.matches("section.screen-section")) {
      var m0 = root.querySelector(":scope > main.content");
      if (m0) mains.push(m0);
    }
    mains.forEach(function (main) {
      if (!main.querySelector(":scope > .fd-screen-actions, :scope > .fd-top-actions, :scope > [data-fd-timebar], :scope > .fd-flow"))
        return;
      main.querySelectorAll(":scope > .fd-vtable").forEach(function (vt) {
        var content = vt.querySelector(".fd-vtable__content, .fd-vtable__panes");
        if (!content) {
          vt.remove();
          return;
        }
        Array.prototype.slice.call(content.querySelectorAll(":scope > .fd-vtable__pane")).forEach(function (pane) {
          while (pane.firstChild) vt.parentNode.insertBefore(pane.firstChild, vt);
        });
        vt.remove();
        main.removeAttribute("data-fd-vtable-ready");
      });
    });
  }

  function applyVerticalTableTabs(root) {
    if (!root || !root.querySelectorAll) return;
    unwrapBoneMainVtables(root);
    var hosts = [];
    function pushHost(el) {
      if (!el || el.nodeType !== 1) return;
      if (hosts.indexOf(el) !== -1) return;
      /* Stale ready: flag mà chưa có shell → cho phép bọc lại */
      clearVtableReady(el);
      hosts.push(el);
    }

    /* Modal kiểm chứng — mọi pack / panel */
    root
      .querySelectorAll(
        ".fd-support-stack > .panel, .fd-support-stack > [data-fd-support-panel], .fd-support-lone, .fd-support-lone > [data-fd-evidence], .fd-support-lone > .dd-section, .fd-mflow__live .fd-support-stack > .panel, .fd-mflow__live .fd-support-lone"
      )
      .forEach(pushHost);

    /**
     * L1: KHÔNG bọc main.content (tránh nav‖content đẩy cả Vùng1/timebar lệch cột).
     * Chỉ bọc vùng số: workspace__main · home-board · evidence keep.
     */
    function pushL1NumberHosts(main) {
      if (!main) return;
      var ws = main.querySelector(":scope > .fd-workspace .fd-workspace__main, :scope > .fd-workspace__main");
      if (ws) pushHost(ws);
      main.querySelectorAll(":scope > .home-board").forEach(pushHost);
      main
        .querySelectorAll(
          ":scope > .apar-evidence[data-fd-l1='keep'], :scope > [data-fd-evidence][data-fd-l1='keep'], :scope > .fd-l1-board"
        )
        .forEach(pushHost);
      /* R21: .fd-l1-board lồng trong .tabs > .panel (VD MAIN-CFO-08 panel-efn) — các pass trên
         chỉ bắt .fd-l1-board là con trực tiếp của main, bỏ sót board nằm 1 cấp trong panel. */
      main.querySelectorAll(":scope > .panel > .fd-l1-board").forEach(pushHost);
      /* Defer: ≥2 panel số, chỉ khi main KHÔNG có xương Decision (tránh lệch cột) */
      var hasBone = !!main.querySelector(
        ":scope > .fd-screen-actions, :scope > .fd-top-actions, :scope > [data-fd-timebar], :scope > .fd-flow"
      );
      if (!hasBone) {
        var panels = 0;
        main.querySelectorAll(":scope > .panel").forEach(function (p) {
          if (p.getAttribute("data-fd-park") && p.getAttribute("data-fd-l1") !== "keep") return;
          if (blockHasNumberViz(p)) panels += 1;
        });
        if (panels >= 2) pushHost(main);
      }
    }
    if (root.matches && root.matches("main.content")) pushL1NumberHosts(root);
    root.querySelectorAll("main.content").forEach(pushL1NumberHosts);
    if (root.matches && root.matches("section.screen-section")) {
      pushL1NumberHosts(
        root.querySelector(":scope > main.content") || root.querySelector("main.content")
      );
    }
    if (root.matches && root.matches(".home-board")) pushHost(root);
    if (root.matches && root.matches(".fd-workspace__main")) pushHost(root);

    /* Evidence pack còn trên L1 (keep) hoặc đã vào dialog */
    root.querySelectorAll(".apar-evidence, [data-fd-evidence]").forEach(function (el) {
      var inDlg = !!(el.closest && el.closest(".fd-dialog, dialog, .fd-mflow__live"));
      if (!inDlg && el.getAttribute("data-fd-park") && el.getAttribute("data-fd-l1") !== "keep") return;
      pushHost(el);
    });

    /* Đệ quy: mọi panel trong dialog/live còn ≥2 khối chưa bọc */
    root.querySelectorAll(".fd-dialog .panel, dialog .panel, .fd-mflow__live .panel").forEach(pushHost);

    hosts.forEach(ensureVerticalTableTabs);

    /* Pass 2: panel/section mới lộ sau pass 1 (nested multi-block) */
    var more = [];
    hosts.forEach(function (h) {
      if (!h || !h.querySelectorAll) return;
      h.querySelectorAll(".panel, [data-fd-support-panel], [data-fd-evidence], .dd-section.fd-l1-board").forEach(function (sub) {
        if (sub.closest && sub.closest(".fd-vtable__pane") && sub.parentElement && sub.parentElement.classList && sub.parentElement.classList.contains("fd-vtable__pane")) {
          /* Khối đã là nội dung tab — không bọc lại bên trong pane trừ khi chính pane-host là panel multi */
        }
        if (sub.querySelector && sub.querySelector(":scope > .fd-vtable")) return;
        if (hosts.indexOf(sub) !== -1 || more.indexOf(sub) !== -1) return;
        clearVtableReady(sub);
        if (collectVtableBlocks(sub).length >= 2) more.push(sub);
      });
    });
    more.forEach(ensureVerticalTableTabs);
  }

  /**
   * Đo nhu cầu px của nội dung đang hiện.
   * Ước lượng cột×px + chart thật; ưu tiên scrollWidth khi đã layout.
   */
  function estimateContentNeedPx(root) {
    var scope = activeMeasureScope(root);
    if (!scope) return 0;
    var need = 0;
    var pad = 56; /* chrome / padding body */

    Array.prototype.forEach.call(scope.querySelectorAll("table.data, table.dd-position, table.dd-impact"), function (t) {
      if (!isVisiblyRendered(t)) return;
      var wrap = t.closest(".table-wrap, .fd-ig-grid, .card") || t;
      if (!isVisiblyRendered(wrap)) return;
      var cols = countTableCols(t);
      var est = cols * 108 + 24;
      var sw = 0;
      try {
        var prevW = t.style.width;
        t.style.width = "max-content";
        sw = Math.max(t.scrollWidth || 0, wrap.scrollWidth || 0);
        t.style.width = prevW;
      } catch (e1) {}
      need = Math.max(need, sw || est, est);
    });

    var realCharts = 0;
    Array.prototype.forEach.call(scope.querySelectorAll(".chart-box, .chart-host"), function (c) {
      if (!isRealChart(c)) return;
      realCharts += 1;
      need = Math.max(need, 440);
    });

    Array.prototype.forEach.call(scope.querySelectorAll(".side-panel, .kpis, .fd-primary-focus"), function (block) {
      if (!isVisiblyRendered(block)) return;
      var sw = 0;
      try {
        sw = block.scrollWidth || block.offsetWidth || 0;
      } catch (e2) {}
      need = Math.max(need, Math.min(sw || 360, 420));
    });

    var pair = scope.querySelector(".fd-viz-pair, .split.fd-viz-pair, .fd-board-stack");
    if (pair && isVisiblyRendered(pair)) {
      var tw = 0;
      var cw = realCharts ? 420 : 0;
      var pt = pair.querySelector("table");
      if (pt && isVisiblyRendered(pt)) tw = countTableCols(pt) * 108;
      need = Math.max(need, tw + cw + 24);
    }

    /* Tabs: không kéo modal rộng — cho phép cuộn ngang hàng tab */
    var tabs = root.querySelector && root.querySelector(".fd-support-chrome .tabs, .fd-mflow__chrome .tabs");
    if (tabs && isVisiblyRendered(tabs)) {
      try {
        need = Math.max(need, Math.min(tabs.scrollWidth || 0, 480));
      } catch (e3) {}
    }

    return need > 0 ? need + pad : 0;
  }

  function sizeTokenFromPx(px) {
    if (px <= 0) return "md";
    if (px <= 520) return "sm";
    if (px <= 700) return "md";
    if (px <= 860) return "lg";
    if (px <= 1080) return "xl";
    return "screen";
  }

  function measureDialogContent(root) {
    var empty = {
      maxCols: 0,
      tableCount: 0,
      chartCount: 0,
      hasWideBoard: false,
      hasSim: false,
      needPx: 0,
    };
    if (!root || !root.querySelectorAll) return empty;
    var scope = activeMeasureScope(root);
    var maxCols = 0;
    var tableCount = 0;
    Array.prototype.forEach.call(
      scope.querySelectorAll("table.data, table.dd-position, table.dd-impact"),
      function (t) {
        if (!isVisiblyRendered(t)) return;
        var wrap = t.closest(".table-wrap, .card, .fd-ig-grid");
        if (wrap && !isVisiblyRendered(wrap)) return;
        tableCount += 1;
        var c = countTableCols(t);
        if (c > maxCols) maxCols = c;
      }
    );
    var chartCount = 0;
    Array.prototype.forEach.call(scope.querySelectorAll(".chart-box, .chart-host"), function (c) {
      if (isRealChart(c)) chartCount += 1;
    });
    var hasBoardEl = !!(
      scope.querySelector &&
      scope.querySelector(".fd-board-stack, .fd-has-table-rail, .fd-ig-grid--wide")
    );
    var boardVisible = false;
    if (hasBoardEl) {
      var be = scope.querySelector(".fd-board-stack, .fd-has-table-rail, .fd-ig-grid--wide");
      boardVisible = !!(be && isVisiblyRendered(be));
    }
    var hasWideBoard = maxCols >= 10 || (boardVisible && maxCols >= 8);
    var hasSim = !!(
      root.querySelector &&
      root.querySelector(".fd-mflow--sim, [data-fd-sim-panel], .dd-sim, input[type='range']")
    );
    return {
      maxCols: maxCols,
      tableCount: tableCount,
      chartCount: chartCount,
      hasWideBoard: hasWideBoard,
      hasSim: hasSim,
      needPx: estimateContentNeedPx(root),
    };
  }

  /** Map đo → size: ưu tiên needPx; heuristic cột chỉ là trần phụ. */
  function sizeFromContent(measure) {
    var m = measure || {};
    var fromPx = sizeTokenFromPx(m.needPx || 0);
    var rank = { sm: 0, md: 1, lg: 2, xl: 3, screen: 4 };
    var token = fromPx;

    /* Trần theo cột — không vượt nhu cầu thật quá 1 bậc */
    var byCols = "md";
    if (m.hasWideBoard || m.maxCols >= 10) byCols = "screen";
    else if (m.maxCols >= 7) byCols = "xl";
    else if (m.maxCols >= 5 || m.chartCount >= 1) byCols = "lg";
    else if (m.maxCols >= 1 || m.tableCount >= 1) byCols = "md";
    else if (m.chartCount >= 1) byCols = "md";
    else byCols = "sm";

    if (m.hasSim && rank[token] < rank.lg) token = "lg";

    /* Lấy max(px, cols) nhưng cap: nếu px nói sm/md thì cols không được nhảy screen */
    if (rank[byCols] > rank[token]) {
      if (rank[byCols] - rank[token] >= 2 && (m.needPx || 0) > 0 && (m.needPx || 0) < 700) {
        /* px thấp mà cols cao = đang đếm nhầm → tin px */
      } else {
        token = byCols;
      }
    }
    /* Nội dung rất gọn (tóm tắt / ≤3 cột, 0 chart) → không lg+ */
    if ((m.maxCols || 0) <= 3 && (m.chartCount || 0) === 0 && (m.needPx || 0) < 520) {
      token = rank[token] > rank.md ? "md" : token === "sm" ? "sm" : "md";
      if ((m.needPx || 0) > 0 && (m.needPx || 0) <= 480) token = "sm";
    }
    return token;
  }

  function pickSize(title, body) {
    var t = String(title || "");
    var el = body && body.nodeType ? body : null;
    if (el) {
      var fromContent = sizeFromContent(measureDialogContent(el));
      if (/Cách dùng|Gợi ý liên quan|không có khối/i.test(t)) {
        var m0 = measureDialogContent(el);
        if (m0.tableCount < 1 && m0.chartCount < 1) return "sm";
      }
      if (/mô phỏng|Thử mô phỏng|Ảnh hưởng dự kiến|Trước \/ sau/i.test(t)) {
        return fromContent === "screen" || fromContent === "xl" ? fromContent : "lg";
      }
      if (/Kiểm chứng|số liệu hỗ trợ|Chi tiết số liệu|Chi tiết vận hành|Chi tiết bảng/i.test(t)) {
        return fromContent;
      }
      if (m0HasData(el)) return fromContent;
    }
    if (/Cách dùng|Gợi ý liên quan|không có khối/i.test(t)) return "sm";
    if (/mô phỏng|Thử mô phỏng|Ảnh hưởng dự kiến|Trước \/ sau/i.test(t)) return "lg";
    if (/Kết quả|Nguồn|Giải thích|Độ tin cậy|Thông tin phụ/i.test(t)) return "md";
    return "md";
  }

  function m0HasData(el) {
    if (!el || !el.querySelector) return false;
    return !!(
      el.querySelector("table, .chart-host, .chart-box, .fd-board-stack, .fd-viz-pair, .fd-support-stack, .side-panel")
    );
  }

  function pickSimSize(section) {
    var id = section && section.id;
    var map = {
      "MAIN-CF-01": "lg",
      "MAIN-CF-02": "lg",
      "MAIN-APAR-01": "lg",
      "MAIN-APAR-02": "lg",
      "MAIN-CFO-02": "lg",
      "MAIN-CFO-04": "lg",
      "MAIN-CFO-05": "lg",
      "HOME-00": "lg",
    };
    return map[id] || "lg";
  }

  function pickSupportSize(section, contentRoot) {
    if (contentRoot) return sizeFromContent(measureSupportSession(contentRoot));
    if (!section) return "md";
    var packHint = section.querySelector(".panel.show, [data-fd-park].show, [data-fd-park]");
    if (packHint) return sizeFromContent(measureSupportSession(packHint));
    return "md";
  }

  function emptyMeasure() {
    return {
      maxCols: 0,
      tableCount: 0,
      chartCount: 0,
      hasWideBoard: false,
      hasSim: false,
      needPx: 0,
    };
  }

  function mergeMeasure(a, b) {
    a = a || emptyMeasure();
    b = b || emptyMeasure();
    return {
      maxCols: Math.max(a.maxCols || 0, b.maxCols || 0),
      tableCount: Math.max(a.tableCount || 0, b.tableCount || 0),
      chartCount: Math.max(a.chartCount || 0, b.chartCount || 0),
      hasWideBoard: !!(a.hasWideBoard || b.hasWideBoard),
      hasSim: !!(a.hasSim || b.hasSim),
      needPx: Math.max(a.needPx || 0, b.needPx || 0),
    };
  }

  /** Ước nhu cầu 1 scope (kể cả panel/pane đang ẩn) — dùng khi chốt size session. */
  function measureScopeForLock(scope) {
    var out = emptyMeasure();
    if (!scope || !scope.querySelectorAll) return out;
    Array.prototype.forEach.call(
      scope.querySelectorAll("table.data, table.dd-position, table.dd-impact"),
      function (t) {
        if (t.closest && t.closest(".fd-dead")) return;
        out.tableCount += 1;
        var c = countTableCols(t);
        if (c > out.maxCols) out.maxCols = c;
      }
    );
    Array.prototype.forEach.call(scope.querySelectorAll(".chart-box, .chart-host"), function (c) {
      if (c.classList && c.classList.contains("fd-chart-parked")) return;
      if (c.getAttribute && c.getAttribute("role") === "presentation") return;
      if (/legacy|unused/i.test(c.id || "") || /legacy|unused/i.test(c.className || "")) return;
      out.chartCount += 1;
    });
    out.hasWideBoard = out.maxCols >= 10 || !!(scope.querySelector && scope.querySelector(".fd-board-stack, .fd-has-table-rail"));
    var pair = scope.querySelector && scope.querySelector(".fd-viz-pair, .split.fd-viz-pair, .fd-board-stack");
    var colPx = out.maxCols * 108;
    var chartPx = out.chartCount >= 1 ? 420 : 0;
    out.needPx = Math.max(colPx + (pair && out.tableCount ? chartPx : 0) + 56, colPx + 24, chartPx ? 440 + 56 : 0);
    if (pair && out.tableCount >= 1 && out.chartCount >= 1) {
      out.needPx = Math.max(out.needPx, colPx + 420 + 56);
    }
    return out;
  }

  /**
   * Đo toàn bộ pack/tab của modal kiểm chứng → size session (max nhu cầu).
   * Không phụ thuộc tab đang hiện → đổi tab không đổi W×H.
   */
  function measureSupportSession(root) {
    var agg = emptyMeasure();
    if (!root || !root.querySelectorAll) return agg;
    var packs = root.querySelectorAll(
      ".fd-support-stack > .panel, .fd-support-stack > [data-fd-support-panel], .fd-support-lone"
    );
    if (!packs.length) {
      packs = [root];
    }
    Array.prototype.forEach.call(packs, function (panel) {
      var panes = panel.querySelectorAll(".fd-vtable__pane");
      if (panes.length) {
        Array.prototype.forEach.call(panes, function (pane) {
          agg = mergeMeasure(agg, measureScopeForLock(pane));
        });
      } else {
        agg = mergeMeasure(agg, measureScopeForLock(panel));
      }
    });
    if (root.querySelector && root.querySelector(".fd-viz-pair, .fd-board-stack")) {
      if (agg.chartCount < 1) agg.chartCount = 1;
      agg.needPx = Math.max(agg.needPx || 0, 920);
    }
    var hasSim = !!(
      root.querySelector &&
      root.querySelector(".fd-mflow--sim, [data-fd-sim-panel], .dd-sim, input[type='range']")
    );
    if (hasSim) agg.hasSim = true;
    return agg;
  }

  /**
   * Chốt W×H một lần khi mở Số kiểm chứng.
   * Khi đã lock: no-op (đổi tab không nhảy size).
   * opts.force = true khi mở / layout lần đầu.
   */
  function refitSupportDialogSize(opts) {
    opts = opts || {};
    var dlg = document.getElementById(DIALOG_ID);
    if (!dlg || !dlg.open) return;
    if (isSupportSizeLocked(dlg) && !opts.force) return;
    var live =
      dlg.querySelector(".fd-mflow--support .fd-mflow__live, .fd-support-stack") ||
      dlg.querySelector(".fd-dialog__body");
    if (!live) return;
    live.querySelectorAll('[aria-hidden="true"], .fd-dead').forEach(function (el) {
      if (el.style && el.style.display !== "none") el.style.display = "none";
    });
    var measure = opts.session === false ? measureDialogContent(live) : measureSupportSession(live);
    lockSupportDialogSize(dlg, sizeFromContent(measure));
  }

  function screenFocusBits(section) {
    section = section || activeSection();
    var empty = { metric: "", label: "", title: "", body: "", question: "" };
    if (!section) return empty;
    var focus = section.querySelector(".fd-primary-focus");
    var titleEl = focus && focus.querySelector(".fd-primary-focus__title");
    var bodyEl = focus && focus.querySelector(".fd-primary-focus__body");
    var row = section.querySelector(".dd-row--focus");
    var metric = "";
    var label = "";
    if (row) {
      var cells = row.querySelectorAll("td");
      if (cells[0]) label = (cells[0].textContent || "").replace(/Ưu tiên/gi, "").replace(/\s+/g, " ").trim();
      if (cells[1]) metric = (cells[1].textContent || "").replace(/\s+/g, " ").trim();
    }
    var h1 = section.querySelector(".dd-header h1, .page-title h1");
    return {
      metric: metric,
      label: label,
      title: (titleEl && titleEl.textContent.trim()) || "",
      body: (bodyEl && bodyEl.textContent.trim()) || "",
      question: (h1 && h1.textContent && h1.textContent.trim()) || "",
    };
  }

  function escapeHtmlEarly(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function focusStripHtml(bits, override) {
    bits = bits || {};
    override = override || {};
    var kicker = override.kicker || "Focus đang xem";
    var metric = override.metric != null ? override.metric : bits.metric;
    var title = override.title != null ? override.title : bits.title;
    var body = override.body != null ? override.body : bits.body;
    var esc = escapeHtmlEarly;
    return (
      '<div class="fd-mflow__focus" role="status">' +
      '<p class="fd-mflow__kicker">' +
      esc(kicker) +
      "</p>" +
      (metric
        ? '<p class="fd-mflow__metric">' +
          esc(metric) +
          (bits.label && !override.hideLabel
            ? ' <span class="fd-mflow__metric-lbl">· ' + esc(bits.label) + "</span>"
            : "") +
          "</p>"
        : "") +
      (title ? '<p class="fd-mflow__title">' + esc(title) + "</p>" : "") +
      (body ? '<p class="fd-mflow__body">' + esc(body) + "</p>" : "") +
      "</div>"
    );
  }

  function buildMflow(opts) {
    opts = opts || {};
    var root = document.createElement("div");
    root.className = "fd-mflow";
    if (opts.focusHtml) {
      var focusWrap = document.createElement("div");
      focusWrap.innerHTML = opts.focusHtml;
      while (focusWrap.firstChild) root.appendChild(focusWrap.firstChild);
    }
    var steps = opts.steps || [];
    if (steps.length > 1) {
      var tabs = document.createElement("div");
      tabs.className = "fd-mflow__tabs";
      tabs.setAttribute("role", "tablist");
      tabs.setAttribute("aria-label", "Triển khai trong modal");
      steps.forEach(function (s, i) {
        var on = !!(s.default || (opts.start ? opts.start === s.id : i === 0));
        var b = document.createElement("button");
        b.type = "button";
        b.className = "fd-mflow__tab" + (on ? " is-active" : "");
        b.setAttribute("role", "tab");
        b.setAttribute("data-fd-mflow-tab", s.id);
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.textContent = s.label;
        tabs.appendChild(b);
      });
      root.appendChild(tabs);
    }
    var startId = opts.start || (steps[0] && steps[0].id);
    steps.forEach(function (s, i) {
      var panel = document.createElement("div");
      panel.className = "fd-mflow__panel";
      panel.setAttribute("data-fd-mflow-panel", s.id);
      panel.setAttribute("role", "tabpanel");
      var on = s.id === startId || (!startId && i === 0);
      if (!on) panel.setAttribute("hidden", "");
      if (s.html) panel.innerHTML = s.html;
      if (s.node) panel.appendChild(s.node);
      if (s.mountId) panel.setAttribute("data-fd-mflow-mount", s.mountId);
      root.appendChild(panel);
    });
    if (opts.extraClass) root.className += " " + opts.extraClass;
    root.setAttribute("data-fd-mflow-step", startId || "");
    return root;
  }

  function switchMflowStep(root, stepId) {
    if (!root) return;
    root.querySelectorAll(".fd-mflow__tab").forEach(function (t) {
      var on = t.getAttribute("data-fd-mflow-tab") === stepId;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    root.querySelectorAll(".fd-mflow__panel").forEach(function (p) {
      var on = p.getAttribute("data-fd-mflow-panel") === stepId;
      if (on) p.removeAttribute("hidden");
      else p.setAttribute("hidden", "");
    });
    root.setAttribute("data-fd-mflow-step", stepId);
    if (root.classList.contains("fd-mflow--sim")) placeLiveSimForStep(root, stepId);
    setTimeout(function () {
      try {
        window.dispatchEvent(new Event("resize"));
      } catch (err) {}
    }, 40);
  }

  function stripBodyCloseButtons(dlg) {
    if (!dlg) return;
    var body = dlg.querySelector(".fd-dialog__body");
    if (!body) return;
    body.querySelectorAll("button[data-fd-stay], .fd-modal-btn[data-fd-stay], a[data-fd-stay]").forEach(function (btn) {
      var t = (btn.textContent || "").replace(/\s+/g, " ").trim();
      if (!/^(đóng|hủy|cancel|ở lại|ở lại — đóng|ở lại màn)/i.test(t) && t.length > 24) return;
      if (!/đóng|hủy|cancel|ở lại/i.test(t)) return;
      var wrap = btn.parentElement;
      btn.remove();
      if (wrap && (wrap.tagName === "P" || wrap.classList.contains("fd-dialog__footer")) && !wrap.querySelector("button, a, .btn")) {
        wrap.remove();
      }
    });
  }

  function fillDialog(dlg, titleId, bodyId, title, nodeOrHtml, size) {
    var titleEl = document.getElementById(titleId);
    var body = document.getElementById(bodyId);
    if (titleEl) titleEl.textContent = title || "";
    /* Trả panel/feature về chỗ cũ trước khi xóa body (tránh mất node live) */
    if (!(nodeOrHtml && nodeOrHtml.nodeType && nodeOrHtml.classList && nodeOrHtml.classList.contains("fd-panel-live"))) {
      restorePanelHost(null);
    }
    restoreFeatureActions();
    clearDialogActions(dlg);
    body.innerHTML = "";
    if (typeof nodeOrHtml === "string") body.innerHTML = nodeOrHtml;
    else if (nodeOrHtml && nodeOrHtml.nodeType) body.appendChild(nodeOrHtml);
    stripBodyCloseButtons(dlg);
    applyDialogSize(dlg, size || pickSize(title, body));
    /* Mọi modal: nút tính năng → vùng toolbar / chân nested */
    if (!dlg.classList.contains("fd-dialog--nested")) {
      refreshDialogFeatureActions(dlg);
    }
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }

  function openNested(title, htmlOrNode, size) {
    var dlg = ensureNestedDialog();
    /* Đưa nested sau primary trong DOM + z-index cao hơn → luôn phủ lên modal cha */
    var primary = document.getElementById(DIALOG_ID);
    if (primary && primary.parentNode) {
      primary.parentNode.appendChild(dlg);
    }
    dlg.style.zIndex = String(
      parseInt(
        getComputedStyle(document.documentElement).getPropertyValue("--fd-modal-nested-z").trim() ||
          "200",
        10
      ) || 200
    );
    fillDialog(dlg, "fd-dialog-nested-title", "fd-dialog-nested-body", title, htmlOrNode, size || "sm");
    prepareNestedFoot(dlg);
  }

  /** Nested: chuyển nút chính xuống chân; bỏ mọi Đóng/Hủy trùng (đã có đúng 1 nút Đóng ở chân). */
  function prepareNestedFoot(dlg) {
    var body = document.getElementById("fd-dialog-nested-body");
    var slot = dlg && dlg.querySelector("[data-fd-dialog-actions]");
    if (!body || !slot) return;
    slot.innerHTML = "";
    body.querySelectorAll(".fd-dialog__footer").forEach(function (f) {
      Array.prototype.slice.call(f.querySelectorAll("button, a.btn, a.fd-modal-btn")).forEach(function (btn) {
        var t = (btn.textContent || "").replace(/\s+/g, " ").trim();
        if (btn.hasAttribute("data-fd-stay") && /đóng|hủy|cancel|ở lại/i.test(t)) {
          btn.remove();
          return;
        }
        slot.appendChild(btn);
      });
      f.remove();
    });
    stripBodyCloseButtons(dlg);
    collectFeatureActions(body, slot, { skipRestore: true });
    var has = !!slot.querySelector("a, button, .btn, .fd-modal-btn");
    slot.hidden = !has;
    slot.classList.toggle("is-empty", !has);
  }

  function open(title, htmlOrNode, size, opts) {
    opts = opts || {};
    if (!opts.forcePrimary && primaryIsOpen()) {
      openNested(title, htmlOrNode, size);
      return;
    }
    if (!opts.keepLive) {
      restoreLiveSim();
      restoreLiveSupport();
    }
    closeNested();
    var dlg = ensureDialog();
    unlockSupportDialogSize(dlg);
    fillDialog(dlg, "fd-dialog-title", "fd-dialog-body", title, htmlOrNode, size);
  }

  function openProgressive(opts) {
    opts = opts || {};
    var focusHtml = opts.focusHtml || "";
    if (opts.withFocus) {
      var bits = opts.bits || screenFocusBits(opts.section || activeSection());
      focusHtml =
        focusHtml ||
        focusStripHtml(bits, opts.focusOverride || { kicker: opts.kicker || "Focus đang xem" });
    }
    var shell = buildMflow({
      focusHtml: focusHtml,
      steps: opts.steps,
      start: opts.start,
      extraClass: opts.extraClass,
    });
    open(opts.title || "Chi tiết", shell, opts.size || "screen", {
      forcePrimary: opts.forcePrimary,
      keepLive: opts.keepLive,
    });
    if (opts.afterMount) opts.afterMount(shell);
    return shell;
  }

  function placeLiveSimForStep(shell, stepId) {
    if (!liveSimPanel || !shell) return;
    if (stepId === "why") return;
    var mount =
      stepId === "result"
        ? shell.querySelector('[data-fd-mflow-mount="sim-result"]')
        : shell.querySelector('[data-fd-mflow-mount="sim"]');
    if (!mount) return;
    if (liveSimPanel.parentNode !== mount) mount.appendChild(liveSimPanel);
    liveSimPanel.classList.remove("fd-sim-reveal--try", "fd-sim-reveal--result");
    if (stepId === "try") liveSimPanel.classList.add("fd-sim-reveal--try");
    if (stepId === "result") liveSimPanel.classList.add("fd-sim-reveal--result");
    if (stepId === "try") {
      var firstRange = liveSimPanel.querySelector('input[type="range"]');
      if (firstRange) {
        try {
          firstRange.focus();
        } catch (err) {}
      }
    }
    setTimeout(function () {
      try {
        window.dispatchEvent(new Event("resize"));
        window.dispatchEvent(new CustomEvent("fd-sim-opened", { detail: { panel: liveSimPanel } }));
        markBareTableLive(shell);
      } catch (e2) {}
    }, 60);
  }

  /** Chuẩn hóa tiêu đề cột bảng vị thế — từ vựng ổn định để học đọc */
  function normalizePositionTables(section) {
    if (!section) return;
    section.querySelectorAll("table.dd-position").forEach(function (table) {
      if (table.closest("[data-fd-sim-panel]")) return;
      var ths = table.querySelectorAll("thead th");
      if (ths.length < 4) return;
      var canon = ["Chỉ số", "Giá trị", "Ngưỡng", "Khoảng lệch", "Trạng thái"];
      Array.prototype.forEach.call(ths, function (th, i) {
        if (i >= canon.length) return;
        var t = (th.textContent || "").replace(/\s+/g, " ").trim();
        if (!t) return;
        if (i === 0 && /chỉ số|chỉ tiêu/i.test(t)) th.textContent = canon[0];
        else if (i === 1 && /hiện tại|dự kiến|giá trị/i.test(t)) th.textContent = canon[1];
        else if (i === 2 && /ngưỡng|mục tiêu|ý nghĩa/i.test(t)) th.textContent = canon[2];
        else if (i === 3 && /khoảng|lệch|cách/i.test(t)) th.textContent = canon[3];
        else if (i === 4 && /trạng thái|tt/i.test(t)) th.textContent = canon[4];
      });
    });
  }

  /**
   * Chuẩn hóa bàn sim (JP): chỉ giữ điều khiển + Trước/Sau/Δ + kiểm chứng.
   * Gỡ chữ coaching / hướng dẫn — không tồn tại trên UI vận hành.
   */
  function normalizeSimPanel(panel) {
    if (!panel) return;
    panel.classList.add("fd-sim--jp-order");
    panel.querySelectorAll(":scope > .toolbar-note, :scope > p.toolbar-note").forEach(function (el) {
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (
        /Chỉ mô phỏng|chưa phải số|Đổi tab|Kéo giả định|Before|After|cập nhật|Giả định đổi/i.test(t)
      ) {
        el.hidden = true;
        el.setAttribute("aria-hidden", "true");
        el.classList.add("fd-coach-hide");
      }
    });
    panel.querySelectorAll(":scope > h3").forEach(function (h) {
      h.hidden = true;
      h.setAttribute("aria-hidden", "true");
      h.classList.add("fd-coach-hide");
    });
    panel.querySelectorAll(".dd-impact__title").forEach(function (el) {
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (/kiểm chứng|tuần gần|chuỗi thời gian|lịch tuần/i.test(t)) {
        el.setAttribute("data-fd-sim-layer", "verify");
        return;
      }
      if (/before|after|trước\s*\/\s*sau|so sánh trước|so sánh kịch bản|impact/i.test(t)) {
        el.textContent = "Trước / sau giả định";
        el.setAttribute("data-fd-sim-layer", "compare");
      }
    });
    panel.querySelectorAll("table.dd-impact thead tr").forEach(function (tr) {
      var ths = tr.querySelectorAll("th");
      if (ths.length >= 4) {
        ths[0].textContent = "Chỉ số";
        ths[1].textContent = "Trước";
        ths[2].textContent = "Sau";
        ths[3].textContent = "Thay đổi";
      }
    });
    if (panel.querySelector("table.dd-impact")) {
      panel.querySelectorAll(".kpis").forEach(function (k) {
        k.classList.add("fd-sim-kpis--secondary");
      });
    }
  }

  /** Modal mô phỏng: tiêu đề · nút · data — không banner / hook coaching */
  function openSim(fromBtn) {
    var section = activeSection();
    if (!section) return;
    var panel =
      (fromBtn &&
        fromBtn.getAttribute("data-fd-sim-target") &&
        section.querySelector(fromBtn.getAttribute("data-fd-sim-target"))) ||
      section.querySelector("[data-fd-sim-panel]");
    if (!panel) {
      open("Mô phỏng", "<p>Màn này chưa có khối thử giả định gắn sẵn.</p>", "sm", { forcePrimary: true });
      return;
    }
    restoreLiveSim();
    restoreLiveSupport();
    closeNested();

    var title =
      panel.getAttribute("data-fd-sim-title") ||
      (panel.querySelector("h3, .card-h") && panel.querySelector("h3, .card-h").textContent) ||
      "Thử mô phỏng";

    normalizeSimPanel(panel);

    var shell = document.createElement("div");
    shell.className = "fd-mflow fd-mflow--sim fd-mflow--main";
    shell.innerHTML = '<div class="fd-mflow__live" aria-label="Bàn thử"></div>';

    var live = shell.querySelector(".fd-mflow__live");

    var dlg = ensureDialog();
    clearDialogActions(dlg);
    var titleEl = document.getElementById("fd-dialog-title");
    var body = document.getElementById("fd-dialog-body");
    var actionSlot = dlg.querySelector("[data-fd-dialog-actions]");
    if (titleEl) titleEl.textContent = String(title).trim();
    body.innerHTML = "";
    body.appendChild(shell);

    var marker = document.createComment("fd-sim-home");
    if (panel.parentNode) panel.parentNode.insertBefore(marker, panel);
    liveSimMarker = marker;
    liveSimPanel = panel;
    panel.classList.add("fd-sim--live");
    panel.classList.remove("fd-sim-reveal--try", "fd-sim-reveal--result");
    live.appendChild(panel);
    if (actionSlot) collectSimActions(panel, actionSlot);
    parkChartsBehindData(panel);
    enhanceIgGrids(panel);
    constrainLoneTables(panel);
    enableRowOnlyScroll(panel);
    markBareTableLive(live);

    dlg.classList.remove("fd-dialog--sm", "fd-dialog--md", "fd-dialog--lg", "fd-dialog--screen");
    applyDialogSize(dlg, pickSimSize(section));
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");

    var simTab = fromBtn && fromBtn.getAttribute("data-fd-sim-tab");
    if (simTab) {
      var tabBtn =
        panel.querySelector('.tab[data-tab="' + simTab + '"], button[data-tab="' + simTab + '"]') ||
        panel.querySelector('[data-tab="' + simTab + '"]');
      if (tabBtn && typeof tabBtn.click === "function") {
        try {
          tabBtn.click();
        } catch (errTab) {}
      }
    }

    var firstRange = panel.querySelector('input[type="range"]');
    if (firstRange) {
      try {
        firstRange.focus();
      } catch (err) {}
    }
    setTimeout(function () {
      try {
        window.dispatchEvent(new Event("resize"));
        window.dispatchEvent(new CustomEvent("fd-sim-opened", { detail: { panel: panel } }));
        markBareTableLive(live);
      } catch (e2) {}
    }, 80);
  }

  function openScreenGuide() {
    var section = activeSection();
    if (!section) return;
    var bits = screenFocusBits(section);
    var esc = escapeHtmlEarly;
    var html =
      (bits.question
        ? "<p class='fd-ar-why'><strong>Câu hỏi màn:</strong> " + esc(bits.question) + "</p>"
        : "") +
      "<p><strong>Cách đọc màn này</strong></p>" +
      "<ol class='fd-dialog__howto'>" +
      "<li><strong>Câu hỏi</strong> trên đầu = việc màn đang trả lời.</li>" +
      "<li><strong>Kỳ · Nguồn</strong> = số đang xem thuộc phạm vi nào.</li>" +
      "<li><strong>Bảng vị thế</strong> = số đo được. Đọc dòng <strong>Ưu tiên</strong> trước.</li>" +
      "<li><strong>Kết quả</strong> = câu kết luận ngắn (mở khi cần — không hiện sẵn trên L1).</li>" +
      "<li><strong>Biểu đồ</strong> = sau bảng; nút cạnh vùng số liệu → click mới mở.</li>" +
      "<li><strong>Nút khác</strong> = việc của màn này (mô phỏng / kiểm chứng). Đổi màn = menu trái.</li>" +
      "</ol>" +
      "<p class='fd-dialog__hint'>Không nhồi hướng dẫn lên mặt màn — mở modal này khi cần học cách đọc.</p>" +
      '<p><button type="button" class="fd-modal-btn" data-fd-stay>Đóng</button></p>';
    openExplain("Hướng dẫn · đọc màn này", html);
  }

  /** Kết luận Focus — chỉ mở khi bấm nút Kết quả (không nhồi lên L1 / Hướng dẫn) */
  function openScreenResult() {
    var section = activeSection();
    if (!section) return;
    var bits = screenFocusBits(section);
    var esc = escapeHtmlEarly;
    if (!bits.metric && !bits.title && !bits.body) {
      openExplain(
        "Kết quả màn này",
        "<p>Chưa gắn kết luận Focus trên màn. Đọc <strong>dòng Ưu tiên</strong> trong bảng vị thế.</p>" +
          '<p><button type="button" class="fd-modal-btn" data-fd-stay>Đóng</button></p>'
      );
      return;
    }
    var html =
      '<div class="fd-result">' +
      (bits.metric
        ? '<p class="fd-result__metric">' +
          esc(bits.metric) +
          (bits.label ? ' <span class="fd-result__lbl">· ' + esc(bits.label) + "</span>" : "") +
          "</p>"
        : "") +
      (bits.title ? "<p class='fd-result__title'><strong>" + esc(bits.title) + "</strong></p>" : "") +
      (bits.body ? "<p class='fd-result__body'>" + esc(bits.body) + "</p>" : "") +
      "<p class='fd-dialog__hint'>Số đo đầy đủ nằm ở bảng dưới màn (dòng Ưu tiên). Modal này chỉ là câu kết luận — không thay bảng.</p>" +
      '<p><button type="button" class="fd-modal-btn" data-fd-stay>Đóng</button></p>' +
      "</div>";
    open("Kết quả · màn đang xem", html, "md");
  }

  var TOP_ACTIONS_CLASS = "fd-top-actions";

  function hasSupportContent(section) {
    return !!(
      section.querySelector("[data-fd-park]") ||
      (section.id === "HOME-00" && section.querySelector("#home-ops-illustration")) ||
      (section.id === "MAIN-CF-01" && section.querySelector("#cf01-tabs")) ||
      (section.id === "MAIN-CF-02" && section.querySelector("#panel-coso")) ||
      (section.id === "MAIN-CF-03" && section.querySelector(".period-bar:not([data-fd-timebar])")) ||
      (section.id === "MAIN-CFO-01" && section.querySelector("#cfo01-tabs")) ||
      (section.id === "MAIN-CFO-02" && section.querySelector("#panel-covenant")) ||
      (section.id === "MAIN-CFO-08" && section.querySelector(".tabs")) ||
      (section.id === "MAIN-APAR-01" && section.querySelector(".tabs")) ||
      (section.id === "MAIN-APAR-02" && section.querySelector("main > .card, main > .split")) ||
      (section.id === "MAIN-CFO-05" && section.querySelector("main > .card")) ||
      (/^MAIN-DATA-|^MAIN-GOV-/.test(section.id) &&
        section.querySelector("main .tabs, main [id^='panel-'], main .kpis, [data-fd-park]")) ||
      (/^SET-/.test(section.id) && section.querySelector("main .tabs, main [id^='panel-'], [data-fd-park]"))
    );
  }

  /**
   * R17 — Main xương: đánh dấu pack đào sâu = data-fd-park (ẩn L1, mở qua Số kiểm chứng).
   * Giữ tối đa một trend data-fd-l1="keep".
   * HOME KPI dedupe · DATA/GOV intake · SET form-first.
   */
  function applyMainBonePark(section) {
    if (!section) return;
    var role = section.getAttribute("data-dd-role") || "";
    var id = section.id || "";

    function park(el, kind) {
      if (!el) return;
      if (el.getAttribute("data-fd-l1") === "keep") return;
      if (el.closest && el.closest('[data-fd-l1="keep"]')) return;
      /* Cấm park panel tab đang active (.show) — park+show mâu thuẫn CSS specificity,
         panel/.show thắng nhưng data-fd-park vẫn set → tab mặc định render 0×0/chart trống. */
      if (el.classList && el.classList.contains("show")) return;
      /* Cấm park khối CHỨA hoặc LÀ xương L1 (tránh màn trắng chỉ còn banner) */
      if (
        el.matches &&
        el.matches(
          ".dd-header, [data-fd-timebar], .fd-timebar, .fd-top-actions, .fd-screen-actions, .fd-primary-focus, table.dd-position"
        )
      )
        return;
      if (
        el.querySelector &&
        el.querySelector(
          "table.dd-position, .fd-primary-focus, [data-fd-timebar], .fd-timebar, .dd-header, .fd-top-actions, .fd-screen-actions, h1"
        )
      )
        return;
      if (
        el.closest &&
        el.closest(
          "[data-fd-sim-panel], .dd-sim, .fd-top-actions, .fd-screen-actions, .fd-primary-focus, .dd-header, .fd-timebar, [data-fd-timebar], .dd-position, .dropzone, form, .ix-panel--primary"
        )
      )
        return;
      el.setAttribute("data-fd-park", kind || "evidence");
    }

    function unparkL1Bones() {
      var main = section.querySelector("main.content") || section.querySelector("main");
      if (!main) return;
      main
        .querySelectorAll(
          ".dd-header, [data-fd-timebar], .fd-timebar, .fd-top-actions, .fd-screen-actions, .fd-primary-focus"
        )
        .forEach(function (el) {
          el.removeAttribute("data-fd-park");
          el.setAttribute("data-fd-l1", "keep");
          el.hidden = false;
          el.removeAttribute("hidden");
        });
      var pos = main.querySelector("table.dd-position");
      if (pos) {
        var wrap = pos.closest(".dd-section") || pos.closest(".table-wrap") || pos.parentElement;
        if (wrap && wrap !== main) {
          wrap.removeAttribute("data-fd-park");
          wrap.setAttribute("data-fd-l1", "keep");
          wrap.hidden = false;
          wrap.removeAttribute("hidden");
        }
        pos.hidden = false;
        pos.removeAttribute("hidden");
      }
    }

    /* —— HOME-00: Position+Focus L1 · ops board → modal · dedupe KPI trùng Position —— */
    if (id === "HOME-00") {
      var ops = section.querySelector("#home-ops-illustration");
      if (ops) {
        ops.hidden = false;
        ops.removeAttribute("hidden");
        ops.open = false;
        ops.removeAttribute("open");
        ops.setAttribute("data-fd-park", "evidence");
        /* Pulse trùng Position: tiền 154 · CCC 68 — ẩn; giữ DT / OCF */
        ops.querySelectorAll(".pulse-card").forEach(function (card) {
          var lbl = ((card.querySelector(".lbl") || {}).textContent || "").replace(/\s+/g, " ");
          if (/Tiền mặt dùng được|Vòng tiền hàng|CCC|phải thu quá hạn/i.test(lbl)) {
            card.hidden = true;
            card.setAttribute("data-fd-home-dedupe", "1");
          }
        });
        /* Hero vận hành lặp lại câu Focus — gọn trong modal */
        var hero = ops.querySelector(".ri-hero");
        if (hero) {
          hero.querySelectorAll('a.btn[href^="#MAIN-"], a.btn[href^="#UI-"]').forEach(function (a) {
            /* L1 hash-jump cấm — trong modal vẫn dùng menu / đổi thành note */
            a.setAttribute("data-fd-nav", "1");
          });
        }
      }
      unparkL1Bones();
      return;
    }

    /* —— Intake DATA/GOV: hub/bảng L1 — không park nội dung chính —— */
    if (role === "intake" || /^MAIN-DATA-|^MAIN-GOV-/.test(id)) {
      var mainIn = section.querySelector("main.content") || section.querySelector("main");
      if (mainIn) {
        mainIn
          .querySelectorAll(
            ":scope > .dd-header, :scope > .page-title, :scope > .dd-section, :scope > .dropzone, :scope > .ix-panel, :scope > form, :scope > .card, :scope > .grid-2, :scope > .table-wrap, :scope > .btn-row, :scope > .fd-intake-actions, :scope > .banner-warn, :scope > .banner-ok, :scope > .period-bar, :scope > [data-fd-timebar], :scope > .kpis, :scope > .tabs, :scope > .vn-role-note"
          )
          .forEach(function (el) {
            el.removeAttribute("data-fd-park");
            el.setAttribute("data-fd-l1", "keep");
            el.hidden = false;
            el.removeAttribute("hidden");
          });
      }
      section.querySelectorAll("main [id^='panel-']").forEach(function (el) {
        if (el.classList.contains("show") || el.classList.contains("active")) {
          el.setAttribute("data-fd-l1", "keep");
          el.removeAttribute("data-fd-park");
          return;
        }
        park(el, "evidence");
      });
      unparkL1Bones();
      return;
    }

    /* —— Setting: form + CTA + banner L1 —— */
    if (role === "setting" || /^SET-/.test(id) || /^MAIN-FORM-/.test(id)) {
      var mainSet = section.querySelector("main.content") || section.querySelector("main");
      if (mainSet) {
        mainSet
          .querySelectorAll(
            ":scope > .dd-header, :scope > .page-title, :scope > .card, :scope > form, :scope > .ix-panel, :scope > .form-grid, :scope > .btn-row, :scope > .fd-setting-actions, :scope > .banner-warn, :scope > .banner-ok, :scope > .ri-meta-row, :scope > .vn-role-note, :scope > .fd-setting-ctx, :scope > .table-wrap, :scope > .dd-section, :scope > .tabs, :scope > .toolbar, :scope > .radar-banner"
          )
          .forEach(function (el) {
            el.removeAttribute("data-fd-park");
            el.setAttribute("data-fd-l1", "keep");
            el.hidden = false;
            el.removeAttribute("hidden");
          });
        mainSet.querySelectorAll(".form-grid, .field, .card-b, table.data, .panel.show").forEach(function (el) {
          el.removeAttribute("data-fd-park");
          el.hidden = false;
          el.removeAttribute("hidden");
          el.setAttribute("data-fd-l1", "keep");
        });
      }
      /* FORM thư viện: giữ tabs; SET khác: park tabs nếu có panel show */
      if (!/^MAIN-FORM-/.test(id)) {
        section.querySelectorAll("main > .tabs, main .tabs").forEach(function (el) {
          if (section.querySelector("main .panel.show, main [id^='panel-'].show")) {
            el.setAttribute("data-fd-l1", "keep");
            el.removeAttribute("data-fd-park");
          } else {
            park(el, "evidence");
          }
        });
      }
      section.querySelectorAll("main [id^='panel-']").forEach(function (el) {
        if (el.classList.contains("show") || el.classList.contains("active")) {
          el.setAttribute("data-fd-l1", "keep");
          el.removeAttribute("data-fd-park");
          return;
        }
        park(el, "evidence");
      });
      section.querySelectorAll("main .kpis").forEach(function (el) {
        park(el, "evidence");
      });
      unparkL1Bones();
      return;
    }

    /* —— Defer/explore: banner + CTA — park KPI/museum giả Decision —— */
    if (role === "defer" || role === "explore" || section.getAttribute("data-deferred") === "true") {
      var mainDef = section.querySelector("main.content") || section.querySelector("main");
      if (mainDef) {
        mainDef
          .querySelectorAll(
            ":scope > .kpis, :scope > .card, :scope > .tabs, :scope > .fd-vtable, :scope > .grid-2, :scope > .split, :scope > .chart-box, :scope > .dd-section, :scope > .panel"
          )
          .forEach(function (el) {
            park(el, "evidence");
          });
        mainDef
          .querySelectorAll(
            ":scope > .dd-header, :scope > .vn-role-note, :scope > .fd-defer-banner, :scope > .banner-warn, :scope > .btn-row, :scope > .fd-defer-actions"
          )
          .forEach(function (el) {
            el.removeAttribute("data-fd-park");
            el.setAttribute("data-fd-l1", "keep");
            el.hidden = false;
            el.removeAttribute("hidden");
          });
      }
      unparkL1Bones();
      return;
    }

    if (role !== "decision" && role !== "decision-drill") {
      unparkL1Bones();
      return;
    }

    /* Một khối xu hướng giữ trên Main — R20/R21: support keep + pair bên trong */
    var support = section.querySelector('[data-fd-park="support"]');
    if (support) {
      support.setAttribute("data-fd-l1", "keep");
      var hasPair = support.querySelector(
        ".fd-viz-pair, .fd-board-stack, .grid-2.fd-table-chart, .grid-2.fd-viz-pair, .split.fd-viz-pair"
      );
      if (!hasPair) {
        /* Shell rỗng: kéo pair/grid 50/50 gần nhất (con trực tiếp main) vào support → L1 = Position ‖ trend */
        var mainEl = section.querySelector("main.content") || section.querySelector("main");
        var hoist = null;
        if (mainEl) {
          hoist = mainEl.querySelector(
            ":scope > .grid-2.fd-table-chart, :scope > .grid-2.fd-viz-pair, :scope > .fd-viz-pair, :scope > .split.fd-viz-pair, :scope > .fd-board-stack"
          );
        }
        if (hoist && !hoist.closest("[data-fd-sim-panel], .dd-sim, [data-fd-evidence]")) {
          support.appendChild(hoist);
          hoist.removeAttribute("data-fd-park");
          hoist.removeAttribute("hidden");
        }
      }
      if (
        support.querySelector(
          ".fd-viz-pair, .fd-board-stack, .grid-2.fd-table-chart, .grid-2.fd-viz-pair, .split.fd-viz-pair, .chart-box"
        )
      ) {
        support.classList.add("fd-l1-board");
      }
    }
    var headroom = section.querySelector('[aria-label="Xu hướng headroom"]');
    if (headroom) {
      headroom.setAttribute("data-fd-park", "support");
      headroom.setAttribute("data-fd-l1", "keep");
      if (headroom.querySelector(".fd-viz-pair, .fd-board-stack, .chart-box")) {
        headroom.classList.add("fd-l1-board");
      }
    }

    /* Tiêu đề “Chi tiết / bằng chứng …” + các sibling sau đó (trừ sim) */
    Array.prototype.slice
      .call(section.querySelectorAll("main > h2.dd-section__title, main > h2"))
      .forEach(function (h2) {
        var t = (h2.textContent || "").replace(/\s+/g, " ").trim();
        if (!/Chi tiết|Bằng chứng|Dupont|Covenant|Z-Score|EFN|danh mục|khách|tuổi nợ|pro forma/i.test(t))
          return;
        var el = h2;
        while (el) {
          if (el.matches && el.matches("[data-fd-sim-panel], .dd-sim, .fd-top-actions")) break;
          if (el.getAttribute && el.getAttribute("data-fd-l1") === "keep") {
            el = el.nextElementSibling;
            continue;
          }
          park(el, "evidence");
          el = el.nextElementSibling;
        }
      });

    var byScreen = {
      "MAIN-CF-01": ["cf01-tabs", "panel-overview", "panel-vcb", "panel-tcb", "panel-bidv", "panel-quytm", "panel-add"],
      "MAIN-CF-02": ["panel-coso", "panel-thantrong", "panel-lacquan", "panel-stressap", "panel-compare", "cf02-tabs"],
      "MAIN-CFO-01": ["cfo01-tabs", "panel-cfo01-dupont", "panel-roic", "panel-eva"],
      "MAIN-CFO-02": ["cfo02-tabs", "panel-covenant", "panel-zscore"],
      "MAIN-CFO-08": ["cfo08-tabs"],
      "MAIN-APAR-01": ["apar01-tabs"],
      "MAIN-APAR-02": ["apar02-ev-tabs"],
    };
    (byScreen[id] || []).forEach(function (pid) {
      park(section.querySelector("#" + pid), "evidence");
    });

    section.querySelectorAll("main > [data-fd-evidence]").forEach(function (el) {
      park(el, "evidence");
    });

    section.querySelectorAll(".period-bar:not([data-fd-timebar])").forEach(function (el) {
      park(el, "evidence");
    });

    if (id === "MAIN-CF-03") {
      section.querySelectorAll("main > .split, main > .fd-viz-pair, main > .grid-2, main > .card").forEach(function (el) {
        if (el.closest('[data-fd-l1="keep"]')) return;
        /* Đã hoist vào support → không park lại */
        if (el.closest('[data-fd-park="support"][data-fd-l1="keep"]')) return;
        park(el, "evidence");
      });
    }

    if (id === "MAIN-APAR-02") {
      section.querySelectorAll("main .split, main .fd-viz-pair, main .fd-viz-spark").forEach(function (el) {
        if (el.closest("[data-fd-park]")) return;
        park(el, "evidence");
      });
    }

    if (/^MAIN-APAR-|^MAIN-CFO-/.test(id)) {
      section.querySelectorAll("main > .tabs, main > [id^='panel-']").forEach(function (el) {
        if (el.closest("[data-fd-sim-panel]")) return;
        park(el, "evidence");
      });
    }

    if (id === "MAIN-CF-02") {
      var focusActs = section.querySelectorAll(".fd-primary-focus__actions [data-fd-open-sim]");
      if (focusActs.length > 1) {
        Array.prototype.slice.call(focusActs, 1).forEach(function (b) {
          b.remove();
        });
      }
      var strip = section.querySelector("#cf02-evidence-strip");
      if (strip) park(strip, "evidence");
    }

    /* Luôn khôi phục xương L1 sau mọi park rule (mọi Decision — không chỉ CF-01) */
    unparkL1Bones();

    if (id === "MAIN-CFO-02") {
      var z = section.querySelector("#panel-zscore");
      var c = section.querySelector("#panel-covenant");
      if (z) z.classList.remove("show");
      if (c) c.classList.add("show");
      section.querySelectorAll("#cfo02-tabs .tab").forEach(function (tab) {
        var on = tab.getAttribute("data-tab") === "covenant";
        tab.classList.toggle("active", on);
      });
    }

    if (id === "MAIN-CF-01") {
      var heroOv = section.querySelector("#panel-overview > .card.ok");
      if (heroOv) heroOv.hidden = true;
      var kpisOv = section.querySelector("#panel-overview > .kpis");
      if (kpisOv) kpisOv.hidden = true;
    }
  }

  function needsScreenActions(section) {
    if (!section) return false;
    if (section.id === "HOME-00") return true;
    var role = section.getAttribute("data-dd-role") || "";
    return /decision|rehearsal|drill/.test(role);
  }

  /**
   * R17 — Vùng 1 «Chức năng màn»: ngay dưới H1, TRƯỚC timebar.
   * Sim · Số kiểm chứng · Kết quả | Hướng dẫn · Nguồn — không date/preset.
   */
  function ensureTopActions(section) {
    if (!section || !needsScreenActions(section)) return;
    /* E19: không restore ở đây (refresh gọi 1 lần) — tránh wipe khi ensureTopActions chạy 2 lần */
    section.querySelectorAll(".fd-sim-invite, .fd-support-invite").forEach(function (el) {
      el.remove();
    });

    var board = section.querySelector(".home-board");
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;
    var host = board || main;
    var isActive = section.classList.contains("active");

    /* Remove old split toolbars */
    host.querySelectorAll(":scope > ." + TOOLBAR_CLASS).forEach(function (el) {
      el.remove();
    });
    main.querySelectorAll(":scope > ." + TOOLBAR_CLASS).forEach(function (el) {
      el.remove();
    });

    var bar =
      host.querySelector(":scope > ." + TOP_ACTIONS_CLASS + ":not(.fd-screen-actions--nav)") ||
      host.querySelector(":scope > .fd-screen-actions." + TOP_ACTIONS_CLASS) ||
      main.querySelector(":scope > ." + TOP_ACTIONS_CLASS + ":not(.fd-screen-actions--nav)") ||
      main.querySelector("." + TOP_ACTIONS_CLASS + ":not(.fd-screen-actions--nav)");
    if (bar && bar.id === "home-dd-actions") bar = null;
    if (!bar) {
      bar = document.createElement("div");
      bar.className = TOP_ACTIONS_CLASS;
      bar.setAttribute("role", "toolbar");
    }
    /* Bar phải nằm trong section hiện tại — không hoist sang chrome ngoài */
    if (bar.closest("section.screen-section") && bar.closest("section.screen-section") !== section) {
      bar = document.createElement("div");
      bar.className = TOP_ACTIONS_CLASS;
      bar.setAttribute("role", "toolbar");
    }
    bar.classList.add("fd-screen-actions", TOP_ACTIONS_CLASS);
    bar.classList.remove("fd-top-actions--after-data");
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Chức năng màn");
    bar.setAttribute("data-fd-l1", "keep");
    bar.setAttribute("data-fd-zone1-for", section.id || "");
    bar.hidden = false;
    bar.removeAttribute("hidden");
    bar.removeAttribute("aria-hidden");

    /* Vị trí bắt buộc: H1 (hoặc .fd-flow chứa H1) → Vùng 1 → timebar → Position */
    var header =
      host.querySelector(":scope > .dd-header") || main.querySelector(":scope > .dd-header");
    var flow =
      host.querySelector(":scope > .fd-flow") || main.querySelector(":scope > .fd-flow");
    /* Header thường bị ensureCfoFlow kéo vào .fd-flow — neo V1 sau khối hỏi */
    var questionBlock =
      header && header.parentNode === host
        ? header
        : flow && flow.parentNode === host
          ? flow
          : null;
    var timebar =
      host.querySelector(":scope > [data-fd-timebar]") ||
      main.querySelector(":scope > [data-fd-timebar]");
    var homeNav = host.querySelector("#home-dd-actions, .fd-screen-actions--nav");
    if (homeNav === bar) homeNav = null;

    if (questionBlock) {
      questionBlock.insertAdjacentElement("afterend", bar);
    } else if (bar.parentNode !== host) {
      host.insertBefore(bar, host.firstChild);
    }

    /* HOME nav CTA: ngay sau bar nút modal, trước timebar */
    if (homeNav) {
      homeNav.hidden = false;
      homeNav.removeAttribute("hidden");
      homeNav.removeAttribute("aria-hidden");
      homeNav.classList.add("fd-screen-actions", "fd-screen-actions--nav");
      homeNav.setAttribute("role", "toolbar");
      homeNav.setAttribute("aria-label", "Chức năng màn");
      homeNav.setAttribute("data-fd-l1", "keep");
      bar.insertAdjacentElement("afterend", homeNav);
    }

    var afterV1 = homeNav && homeNav.parentNode === host ? homeNav : bar;
    if (timebar && timebar.parentNode === host && afterV1.nextElementSibling !== timebar) {
      afterV1.insertAdjacentElement("afterend", timebar);
    }

    var slot = bar.querySelector(".fd-top-actions__main");
    var utils = bar.querySelector(".fd-top-actions__utils");
    if (bar.classList.contains("fd-top-actions--flat") || !slot || !utils) {
      var orphan = Array.prototype.slice.call(bar.children).filter(function (c) {
        return !c.classList.contains("fd-top-actions__main") && !c.classList.contains("fd-top-actions__utils");
      });
      bar.classList.remove("fd-top-actions--flat");
      if (!slot || !utils) {
        bar.innerHTML =
          '<div class="fd-top-actions__main"></div>' +
          '<div class="fd-top-actions__utils"></div>';
        slot = bar.querySelector(".fd-top-actions__main");
        utils = bar.querySelector(".fd-top-actions__utils");
      }
      orphan.forEach(function (c) {
        /* E19: không nhét lại nút leak khi rebuild slot */
        if (c.matches && c.matches("button, a.btn, .btn") && ZONE1_LEAK_LABEL.test((c.textContent || "").replace(/\s+/g, " ").trim())) {
          if (!(section.id === "MAIN-CFO-04" && isActive)) return;
        }
        var isUtil =
          c.matches &&
          (c.matches('[data-fd-modal="more-tools"]') ||
            c.matches(".btn-ghost") ||
            /Nguồn|tin cậy|chi tiết/i.test(c.textContent || ""));
        (isUtil ? utils : slot).appendChild(c);
      });
    }

    /* Xóa nút non-canon / leak còn sót trong slot trước khi build lại */
    Array.prototype.slice.call(slot.querySelectorAll("button, a.btn, .btn")).forEach(function (btn) {
      if (btn.matches(ZONE1_CANON)) return;
      var t = (btn.textContent || "").replace(/\s+/g, " ").trim();
      if (ZONE1_LEAK_LABEL.test(t) && !(section.id === "MAIN-CFO-04" && isActive && btn.hasAttribute("data-fd-zone1-local"))) {
        btn.remove();
        return;
      }
      if (!btn.matches(ZONE1_CANON) && !btn.hasAttribute("data-fd-zone1-local")) {
        /* giữ Focus-hoisted chuẩn sẽ được thêm lại bên dưới; gỡ rác */
        if (ZONE1_LEAK_LABEL.test(t)) btn.remove();
      }
    });

    /* Hoist nút từ Focus → Vùng 1; Focus chỉ còn kết luận text */
    var focusActions = section.querySelectorAll(
      ".fd-primary-focus > .fd-primary-focus__actions, .fd-primary-focus .fd-primary-focus__actions"
    );
    focusActions.forEach(function (actions) {
      if (actions.closest("." + TOP_ACTIONS_CLASS)) return;
      if (actions.closest(".fd-dialog") || actions.closest("[data-fd-sim-panel]")) return;
      Array.prototype.slice.call(actions.children).forEach(function (child) {
        if (child.matches && child.matches("a[href^='#']")) {
          child.remove();
          return;
        }
        slot.appendChild(child);
      });
      actions.textContent = "";
    });

    /* Dọn link hash-jump L1 (R5) — trừ HOME nav CTA */
    bar.querySelectorAll("a[href^='#']").forEach(function (a) {
      if (a.getAttribute("data-fd-nav") === "1") return;
      a.remove();
    });
    bar.querySelectorAll('[data-fd-modal="howto"]').forEach(function (b) {
      b.remove();
    });

    function ensureBtn(parent, sel, make) {
      if (bar.querySelector(sel)) return;
      parent.appendChild(make());
    }

    var hasSim =
      !!section.querySelector("[data-fd-sim-panel], .dd-sim, [data-fd-open-sim]");
    if (hasSim) {
      ensureBtn(slot, "[data-fd-open-sim]", function () {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "btn btn-primary";
        b.setAttribute("data-fd-open-sim", "");
        b.textContent = "Thử giả định";
        return b;
      });
    }

    ensureBtn(slot, "[data-fd-open-support]", function () {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.setAttribute("data-fd-open-support", "");
      b.textContent = "Số kiểm chứng";
      return b;
    });

    ensureBtn(slot, "[data-fd-result]", function () {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn";
      b.setAttribute("data-fd-result", "");
      b.textContent = "Kết quả";
      b.title = "Đọc lại kết luận — không thay Position";
      return b;
    });
    var resultBtn = bar.querySelector("[data-fd-result]");
    if (resultBtn) {
      resultBtn.classList.remove("btn-primary");
      if (!resultBtn.classList.contains("btn")) resultBtn.classList.add("btn");
    }

    ensureBtn(utils, "[data-fd-guide]", function () {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-ghost";
      b.setAttribute("data-fd-guide", "");
      b.textContent = "Hướng dẫn";
      return b;
    });

    ensureBtn(utils, '[data-fd-modal="more-tools"]', function () {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn-ghost";
      b.setAttribute("data-fd-modal", "more-tools");
      b.textContent = "Nguồn dữ liệu";
      return b;
    });
    var sourceBtn = bar.querySelector('[data-fd-modal="more-tools"]');
    if (sourceBtn) sourceBtn.textContent = "Nguồn dữ liệu";

    /*
     * E19: chỉ hoist nút tính năng từ section ACTIVE.
     * Nút leak CFO-04 (Chạy/Lưu/So sánh) chỉ khi MAIN-CFO-04 active + data-fd-zone1-local.
     * Dùng marker để restore khi đổi hash.
     */
    if (isActive) {
      section.querySelectorAll("[data-fd-feature-actions], .btn-row, [data-fd-zone1-local]").forEach(function (row) {
        if (row.closest("." + TOP_ACTIONS_CLASS)) return;
        if (row.closest(".fd-screen-actions--nav, #home-dd-actions")) return;
        if (row.closest(".fd-dialog, [data-fd-sim-panel], [data-fd-park], .panel, .fd-support-stack")) return;
        if (row.closest(".form-grid, form, .dd-actions[hidden], [data-fd-timebar]")) return;
        var localOnly = row.hasAttribute("data-fd-zone1-local") || row.querySelector("[data-fd-zone1-local]");
        if (!localOnly && !isFeatureActionRow(row)) return;
        Array.prototype.slice.call(row.querySelectorAll("button, a.btn")).forEach(function (btn) {
          var t = (btn.textContent || "").replace(/\s+/g, " ").trim();
          if (ZONE1_LEAK_LABEL.test(t)) {
            if (section.id !== "MAIN-CFO-04" || !btn.hasAttribute("data-fd-zone1-local")) return;
          } else if (!isFeatureControl(btn) && !btn.hasAttribute("data-fd-zone1-local")) {
            return;
          }
          if (btn.matches && btn.matches("a[href^='#']") && btn.getAttribute("data-fd-nav") !== "1") {
            var href = btn.getAttribute("href") || "";
            if (/^#MAIN-|^#HOME-|^#OBSERVE-/.test(href)) {
              btn.remove();
              return;
            }
          }
          var dest =
            /xuất|export|excel|pdf|tải|nguồn|cấu hình/i.test(t) ? utils : slot;
          if (!btn.parentNode) return;
          var marker = document.createComment("fd-zone1-btn-home");
          btn.parentNode.insertBefore(marker, btn);
          liveZone1ActionBags.push({ el: btn, marker: marker });
          dest.appendChild(btn);
        });
        if (!row.querySelector("button, a.btn, .btn")) {
          row.hidden = true;
          row.setAttribute("hidden", "");
        }
      });
    }

    /* Main: Sim → Số kiểm chứng → Kết quả | Utils: Guide · Nguồn */
    var simBtn =
      slot.querySelector("[data-fd-open-sim]") ||
      bar.querySelector("[data-fd-open-sim]");
    if (simBtn) {
      simBtn.classList.add("btn-primary");
      if (!/Thử giả định|giả định|Sim|kịch bản/i.test((simBtn.textContent || "").trim())) {
        simBtn.textContent = "Thử giả định";
      }
      slot.insertBefore(simBtn, slot.firstChild);
    }
    var supportBtn = slot.querySelector("[data-fd-open-support]") || bar.querySelector("[data-fd-open-support]");
    if (supportBtn) {
      if (slot.contains(supportBtn)) {
        if (simBtn && slot.contains(simBtn)) slot.insertBefore(supportBtn, simBtn.nextSibling);
        else slot.insertBefore(supportBtn, slot.firstChild);
      } else slot.appendChild(supportBtn);
    }
    if (resultBtn) {
      if (!slot.contains(resultBtn)) slot.appendChild(resultBtn);
      else slot.appendChild(resultBtn);
    }
    var guideBtn = bar.querySelector("[data-fd-guide]");
    if (guideBtn && !utils.contains(guideBtn)) utils.appendChild(guideBtn);
    if (sourceBtn && !utils.contains(sourceBtn)) utils.appendChild(sourceBtn);
  }

  function ensureSimInvite(section) {
    if (!section) return;
    section.querySelectorAll(".fd-sim-invite, .fd-support-invite").forEach(function (el) {
      el.remove();
    });
  }

  function ensureActionButtons(section) {
    /* merged into ensureTopActions */
  }

  function applyMoneyCompact(root) {
    if (!root) return;
    try {
      if (global.FdMoney && typeof global.FdMoney.present === "function") {
        global.FdMoney.present(root);
      } else if (global.FdMoney && typeof global.FdMoney.compactIn === "function") {
        global.FdMoney.compactIn(root);
      }
    } catch (errMoney) {}
  }

  function ensureToolbar(section) {
    /* Bone trước (workspace/timebar) rồi mới đặt actions sau Position */
    ensureCfoFlow(section);
    ensureTopActions(section);
    applyMoneyCompact(section);
  }

  function textsOverlap(a, b) {
    a = String(a || "")
      .toLowerCase()
      .replace(/[^\w\u00C0-\u024F\u1E00-\u1EFF\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    b = String(b || "")
      .toLowerCase()
      .replace(/[^\w\u00C0-\u024F\u1E00-\u1EFF\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!a || !b) return false;
    if (a.indexOf(b) !== -1 || b.indexOf(a) !== -1) return true;
    var wa = a.split(" ").filter(function (w) {
      return w.length > 3;
    });
    var hit = 0;
    wa.forEach(function (w) {
      if (b.indexOf(w) !== -1) hit++;
    });
    return wa.length > 0 && hit / wa.length >= 0.45;
  }

  function slimDdHeader(header) {
    if (!header) return;
    /* Kicker role (Câu hỏi đang xem / Đào sâu) — giữ nếu có; không bắt buộc ẩn */
    var meta = header.querySelector(".dd-header__meta");
    if (!meta) return;
    /* R16/R17: kỳ/phạm vi/nguồn tĩnh dưới H1 = nhiễu — SSOT = timebar + status */
    meta.hidden = true;
    meta.setAttribute("aria-hidden", "true");
    meta.setAttribute("data-fd-park", "static-period-meta");
  }

  /**
   * R17 L1 bone: hỏi → timebar → Position → Focus → actions (sau số).
   * Không đặt hàng nút cạnh H1.
   */
  function ensureCfoFlow(section) {
    if (!section || !document.body.classList.contains("fd-product")) return;
    var focus = section.querySelector(".fd-primary-focus");
    if (!focus) return;

    var board = section.querySelector(".home-board");
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;
    var host = board || main;

    var posSection = null;
    var candidates = host.querySelectorAll(":scope > .dd-section");
    if (!candidates.length) candidates = main.querySelectorAll(":scope > .dd-section");
    Array.prototype.forEach.call(candidates, function (s) {
      if (posSection) return;
      if (s.querySelector(".dd-position") || s.querySelector(".fd-primary-focus")) posSection = s;
    });

    var header =
      host.querySelector(":scope > .dd-header") ||
      main.querySelector(":scope > .dd-header") ||
      section.querySelector(".fd-hero .dd-header") ||
      section.querySelector(".dd-header");

    var flow = host.querySelector(":scope > .fd-flow");
    if (!flow) {
      flow = document.createElement("div");
      flow.className = "fd-flow fd-flow--workspace";
      flow.setAttribute("data-fd-flow", "");
      if (header && (header.parentNode === host || header.parentNode === main)) {
        header.insertAdjacentElement("afterend", flow);
      } else {
        host.insertBefore(flow, host.firstChild);
      }
    }

    /* Tách bar khỏi hero nếu còn sót từ lean4 cũ */
    var strayBar = flow.querySelector("." + TOP_ACTIONS_CLASS);
    if (strayBar && strayBar.parentNode) strayBar.parentNode.removeChild(strayBar);

    if (flow.getAttribute("data-fd-mode") !== "lean5") {
      var trapped =
        flow.querySelector("[data-fd-flow-moved]") ||
        flow.querySelector("[data-fd-detail-slot] > .dd-section") ||
        flow.querySelector(":scope > .dd-section, .fd-hero .dd-section");
      if (trapped && !trapped.classList.contains("dd-header")) {
        trapped.removeAttribute("data-fd-flow-moved");
        flow.insertAdjacentElement("afterend", trapped);
        posSection = trapped;
      }
      var oldHeader = flow.querySelector(".dd-header");
      if (oldHeader) header = oldHeader;
      if (header && header.closest(".fd-flow")) {
        flow.insertAdjacentElement("beforebegin", header);
      }
      flow.innerHTML = "";
      flow.removeAttribute("data-fd-ready");
      flow.classList.add("fd-flow--workspace");
    }

    if (!flow.getAttribute("data-fd-ready")) {
      var hero = document.createElement("div");
      hero.className = "fd-hero fd-hero--lean fd-hero--question-only";
      hero.innerHTML =
        '<div class="fd-hero__zone fd-hero__zone--focus">' +
        '<div class="fd-hero__head" data-fd-hero-head></div>' +
        "</div>";
      flow.innerHTML = "";
      flow.appendChild(hero);
      flow.setAttribute("data-fd-mode", "lean5");
      flow.setAttribute("data-fd-ready", "1");
    }

    var headSlot = flow.querySelector("[data-fd-hero-head]");
    if (header && headSlot && !headSlot.contains(header)) {
      headSlot.appendChild(header);
    }
    slimDdHeader(header);
    flow.querySelectorAll(".fd-hero__why, [data-fd-verdict-actions]").forEach(function (el) {
      el.remove();
    });

    if (!posSection) {
      posSection =
        host.querySelector(".dd-section[data-fd-flow-moved]") ||
        flow.querySelector(".dd-section");
    }
    if (posSection) {
      posSection.removeAttribute("data-fd-flow-moved");
      if (posSection.closest(".fd-flow")) {
        flow.insertAdjacentElement("afterend", posSection);
      } else if (posSection.parentNode === host || posSection.parentNode === main) {
        if (flow.nextElementSibling !== posSection) {
          flow.insertAdjacentElement("afterend", posSection);
        }
      }
      posSection.querySelectorAll(".fd-pos-note").forEach(function (n) {
        n.remove();
      });
    }

    ensureWorkspace(section, host, flow, posSection);
    ensureTimebarRow2(section);
    hideMuseumL1Sections(section);
    slimTopbarChrome(section);
    hideBlankPositionColumns(section);
    ensureDecisionTimebarControls(section);
  }

  /** R16/R17 — ẩn section copy museum (không phải Position/trend keep) */
  function hideMuseumL1Sections(section) {
    if (!section) return;
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;
    main.querySelectorAll(":scope > .dd-section, .fd-workspace .dd-section").forEach(function (s) {
      if (s.querySelector(".dd-position, .fd-primary-focus, .fd-viz-pair, [data-fd-l1='keep']")) return;
      if (s.getAttribute("data-fd-l1") === "keep") return;
      var title = ((s.querySelector(".dd-section__title") || {}).textContent || "").trim();
      var note = ((s.querySelector(".dd-note") || {}).textContent || "").trim();
      if (
        /Headroom|đang thu hẹp|Việc nên xem xét|tham chiếu|bằng chứng chi tiết/i.test(title) ||
        (/Một cụm thao tác|kiểm chứng dòng ưu tiên/i.test(note) && !s.querySelector("table"))
      ) {
        s.hidden = true;
        s.setAttribute("aria-hidden", "true");
        s.setAttribute("data-fd-park", "evidence");
      }
    });
  }

  /**
   * Topbar: giữ badge «Minh họa»; ẩn badge kỳ app khi đã có timebar
   * (không cạnh tranh [data-fd-time-status]).
   */
  function slimTopbarChrome(section) {
    if (!section) return;
    var top = section.querySelector(":scope > .topbar, .topbar");
    if (!top) return;
    var hasTimebar = !!section.querySelector("[data-fd-timebar]");
    top.querySelectorAll(".right a.badge, .right .badge").forEach(function (b) {
      var t = ((b.textContent || "") + " " + (b.getAttribute("href") || "")).trim();
      if (/Minh họa/i.test(t)) {
        b.hidden = false;
        b.removeAttribute("aria-hidden");
        return;
      }
      if (hasTimebar && (/SET-SYS-05/i.test(t) || /20\d{2}-Q\d|Q\d\/20\d{2}|✎/.test(t))) {
        b.hidden = true;
        b.setAttribute("aria-hidden", "true");
      }
    });
    top.classList.add("fd-topbar--lean");
  }

  /** R12/Position — ẩn cột toàn “—” / trống trên L1 */
  function hideBlankPositionColumns(section) {
    if (!section) return;
    section.querySelectorAll("table.dd-position").forEach(function (table) {
      if (table.closest(".fd-dialog, [data-fd-park]:not([data-fd-l1='keep'])")) return;
      var headCells = table.querySelectorAll("thead th");
      if (!headCells.length) return;
      var rows = table.querySelectorAll("tbody tr");
      if (!rows.length) return;
      for (var c = 0; c < headCells.length; c++) {
        var allBlank = true;
        for (var r = 0; r < rows.length; r++) {
          var cell = rows[r].cells[c];
          if (!cell) continue;
          var t = (cell.textContent || "").replace(/\s+/g, " ").trim();
          if (t && t !== "—" && t !== "–" && t !== "-" && t !== "…") {
            allBlank = false;
            break;
          }
        }
        if (!allBlank) continue;
        headCells[c].hidden = true;
        for (var r2 = 0; r2 < rows.length; r2++) {
          if (rows[r2].cells[c]) rows[r2].cells[c].hidden = true;
        }
      }
    });
  }

  /** R18 — ép data-fd-controls theo ma trận màn (không dump mode/grain) */
  function ensureDecisionTimebarControls(section) {
    if (!section) return;
    var id = section.id || "";
    var bar = section.querySelector("[data-fd-timebar]");
    if (!bar) return;
    var role = section.getAttribute("data-dd-role") || "";
    if (!/decision|rehearsal|drill/.test(role) && !/^MAIN-CF|^MAIN-APAR|^MAIN-CFO-0[128]$|^HOME-/.test(id)) {
      return;
    }
    var controls = "preset,asOf,range";
    if (id === "HOME-00") controls = "preset,asOf";
    bar.setAttribute("data-fd-controls", controls);
    bar.setAttribute("data-fd-fetch", "1");
    bar.classList.add("fd-timebar--fetch");
    /* mode cố định RANGE — ẩn mode nếu không nằm trong controls */
    var mode = bar.querySelector('[data-fd-time="mode"]');
    if (mode) {
      var lab = mode.closest("[data-fd-ctrl='mode']") || mode.closest("label");
      if (lab) {
        lab.hidden = true;
        lab.classList.add("fd-ctrl-hidden");
      }
      mode.value = "RANGE";
    }
    var grain = bar.querySelector('[data-fd-ctrl="grain"], .fd-timebar__grain');
    if (grain && (bar.getAttribute("data-fd-controls") || "").indexOf("grain") < 0) {
      grain.hidden = true;
      grain.classList.add("fd-ctrl-hidden");
    }
  }

  /** Màn cần Vùng 2 (timebar) theo ma trận R18 / Position */
  function sectionNeedsTimebar(section) {
    if (!section) return false;
    var id = section.id || "";
    if (id === "HOME-00") return true;
    if (/^MAIN-CF-0[123]$|^MAIN-APAR-0[12]$|^MAIN-CFO-0[128]$/.test(id)) return true;
    var role = section.getAttribute("data-dd-role") || "";
    if (/decision|rehearsal|drill/.test(role) && section.querySelector("table.dd-position")) return true;
    return false;
  }

  function createMinimalTimebar(section) {
    var id = (section && section.id) || "";
    var controls = id === "HOME-00" ? "preset,asOf" : "preset,asOf,range";
    var bar = document.createElement("div");
    bar.className = "period-bar fd-timebar";
    bar.setAttribute("data-fd-timebar", "");
    bar.setAttribute("data-fd-controls", controls);
    bar.setAttribute("data-fd-fetch", "1");
    bar.setAttribute("data-fd-default-mode", "RANGE");
    bar.setAttribute("data-fd-default-preset", id === "HOME-00" ? "4Q" : "13W");
    bar.setAttribute("data-fd-label-preset", "Kỳ xem nhanh");
    bar.setAttribute("data-fd-label-asof", "Ngày tham chiếu");
    bar.setAttribute("aria-label", "Thao tác dữ liệu");
    bar.innerHTML =
      '<div class="fd-timebar__fetch" data-fd-time-fetch>' +
      '<div class="fd-timebar__field" data-fd-ctrl="preset" data-fd-ctrl-name="Kỳ xem nhanh" data-fd-ctrl-kind="chip">' +
      '<span class="fd-timebar__label">Kỳ xem nhanh</span>' +
      '<div class="fd-timebar__presets" role="group" aria-label="Kỳ xem nhanh">' +
      (id === "HOME-00"
        ? '<button type="button" class="btn" data-fd-time-preset="4Q">4 quý</button>' +
          '<button type="button" class="btn btn-primary" data-fd-time-preset="8Q">8 quý</button>'
        : '<button type="button" class="btn" data-fd-time-preset="4W">4 tuần</button>' +
          '<button type="button" class="btn btn-primary" data-fd-time-preset="13W">13 tuần</button>') +
      "</div></div>" +
      '<label class="fd-timebar__field" data-fd-ctrl="asOf" data-fd-ctrl-name="Ngày tham chiếu" data-fd-ctrl-kind="date">' +
      '<span class="fd-timebar__label">Ngày tham chiếu</span>' +
      '<input type="date" data-fd-time="asOf" value="2026-06-30" aria-label="Ngày tham chiếu" />' +
      "</label>" +
      '<button type="button" class="btn btn-primary fd-timebar__apply" data-fd-time-apply data-fd-ctrl-name="Áp dụng" data-fd-ctrl-kind="button">Áp dụng</button>' +
      "</div>" +
      '<p class="fd-timebar__status" data-fd-time-status data-fd-ctrl-kind="text" aria-live="polite"></p>';
    return bar;
  }

  /**
   * R18 — Vùng 2 Thao tác dữ liệu: sau Vùng 1 (Chức năng màn), trước Position.
   * Không trộn button chức năng; không đè sát H1 khi đã có Vùng 1.
   */
  function ensureTimebarRow2(section) {
    if (!section || !section.querySelector) return;
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;
    var board = main.querySelector(":scope > .home-board");
    var host = board || main;
    var bar =
      host.querySelector(":scope > [data-fd-timebar]") ||
      main.querySelector(":scope > [data-fd-timebar]") ||
      section.querySelector("main [data-fd-timebar]:not(.fd-dialog [data-fd-timebar])") ||
      section.querySelector("[data-fd-timebar]");
    if (bar && bar.closest(".fd-dialog, [data-fd-sim-panel], .dd-sim")) bar = null;
    var header =
      host.querySelector(":scope > .dd-header") ||
      main.querySelector(":scope > .dd-header");
    var flowQ =
      host.querySelector(":scope > .fd-flow") || main.querySelector(":scope > .fd-flow");
    var v1 =
      host.querySelector(":scope > .fd-screen-actions.fd-top-actions:not(.fd-screen-actions--nav)") ||
      host.querySelector(":scope > .fd-top-actions:not(.fd-screen-actions--nav)") ||
      host.querySelector("#home-dd-actions");
    var homeNav = host.querySelector("#home-dd-actions, .fd-screen-actions--nav");
    var afterAnchor = homeNav && homeNav.parentNode === host ? homeNav : v1;
    if (!afterAnchor) {
      afterAnchor =
        header && header.parentNode === host
          ? header
          : flowQ && flowQ.parentNode === host
            ? flowQ
            : null;
    }

    if (!bar && sectionNeedsTimebar(section)) {
      bar = createMinimalTimebar(section);
      if (afterAnchor && afterAnchor.parentNode === host) {
        afterAnchor.insertAdjacentElement("afterend", bar);
      } else if (header) {
        header.insertAdjacentElement("afterend", bar);
      } else {
        host.insertBefore(bar, host.firstChild);
      }
    }
    if (!bar) return;

    bar.setAttribute("data-fd-l1", "keep");
    bar.setAttribute("data-fd-row", "2");
    bar.classList.add("fd-timebar--row2", "fd-timebar--fetch");
    bar.setAttribute("aria-label", "Thao tác dữ liệu");
    bar.hidden = false;
    bar.removeAttribute("hidden");
    bar.removeAttribute("data-fd-park");

    var flow =
      host.querySelector(":scope > .fd-flow") ||
      main.querySelector(":scope > .fd-flow") ||
      section.querySelector(".fd-flow");
    /* Neo: sau Vùng 1 (+ HOME nav) · không nhảy lại sát H1 */
    if (afterAnchor && afterAnchor.parentNode === host) {
      if (bar.previousElementSibling !== afterAnchor) {
        afterAnchor.insertAdjacentElement("afterend", bar);
      }
    } else if (flow && flow.parentNode === host && !(v1 && v1.parentNode === host)) {
      if (bar.previousElementSibling !== flow) flow.insertAdjacentElement("afterend", bar);
    } else if (header && header.parentNode === host) {
      if (bar.previousElementSibling !== header && !(v1 && v1.parentNode === host)) {
        header.insertAdjacentElement("afterend", bar);
      }
    } else if (bar.parentNode !== host) {
      host.insertBefore(bar, host.firstChild);
    }

    /* Position / workspace luôn ngay sau Vùng 2 */
    var wrap =
      host.querySelector(":scope > .fd-workspace") ||
      main.querySelector(":scope > .fd-workspace");
    var pos =
      host.querySelector(":scope > .dd-section") ||
      main.querySelector(":scope > .dd-section");
    if (wrap && bar.parentNode === wrap.parentNode && bar.nextElementSibling !== wrap) {
      bar.insertAdjacentElement("afterend", wrap);
    } else if (pos && bar.parentNode === pos.parentNode && bar.nextElementSibling !== pos) {
      var next = bar.nextElementSibling;
      if (
        next &&
        next !== pos &&
        next.matches &&
        next.matches(".fd-top-actions, .fd-screen-actions")
      ) {
        /* Vùng 1 lạc sau timebar → kéo lên trước timebar */
        bar.insertAdjacentElement("beforebegin", next);
      }
      if (bar.nextElementSibling !== pos) {
        bar.insertAdjacentElement("afterend", pos);
      }
    }
  }

  /**
   * L1 workspace gọn (học trình bày Nhật): nút đã ở hero · dưới là bảng đo full-width.
   * Cấm cột phải copy lại dòng bảng — đó là thảm họa đọc.
   */
  function ensureWorkspace(section, host, flow, posSection) {
    if (!host || !flow || !posSection) return;
    if (posSection.closest(".fd-dialog")) return;

    var wrap = host.querySelector(":scope > .fd-workspace");
    if (wrap && wrap.getAttribute("data-fd-layout") !== "main") {
      if (posSection.parentNode && posSection.closest(".fd-workspace") === wrap) {
        wrap.insertAdjacentElement("beforebegin", posSection);
      }
      wrap.remove();
      wrap = null;
    }
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "fd-workspace fd-workspace--main";
      wrap.setAttribute("data-fd-workspace", "");
      wrap.setAttribute("data-fd-layout", "main");
      var after =
        host.querySelector(":scope > [data-fd-timebar], :scope > .fd-timebar--row2") || flow;
      after.insertAdjacentElement("afterend", wrap);
    } else if (flow.nextElementSibling !== wrap) {
      var tb = host.querySelector(":scope > [data-fd-timebar]");
      if (tb && tb.parentNode === host) tb.insertAdjacentElement("afterend", wrap);
      else flow.insertAdjacentElement("afterend", wrap);
    }

    var main = wrap.querySelector(".fd-workspace__main");
    if (!main) {
      main = document.createElement("div");
      main.className = "fd-workspace__main";
      wrap.appendChild(main);
    }
    if (posSection.parentNode !== main) {
      main.appendChild(posSection);
    }
    enhanceIgGrids(main);
  }

  /**
   * Modal chỉ 1 table (không chart/board đi kèm): bỏ panel border bọc ngoài.
   * Modal table‖chart với đúng 1 table: cũng bỏ panel border (fd-pair--lone).
   */
  function markBareTableLive(root) {
    if (!root || !root.querySelectorAll) return;
    var live =
      (root.classList && root.classList.contains("fd-mflow__live") && root) ||
      (root.closest && root.closest(".fd-mflow__live")) ||
      null;
    if (!live) {
      var dlg = root.closest && root.closest(".fd-dialog, dialog");
      live = dlg && dlg.querySelector(".fd-mflow__live");
    }
    if (!live) return;

    function isShown(el) {
      if (!el) return false;
      if (el.hidden || el.getAttribute("aria-hidden") === "true") return false;
      if (el.classList && el.classList.contains("fd-chart-parked")) return false;
      if (el.closest && el.closest("[hidden], .fd-chart-parked")) return false;
      var deadPanel = el.closest(".fd-support-stack > .panel:not(.show):not(.fd-support-lone)");
      if (deadPanel) return false;
      try {
        var st = window.getComputedStyle(el);
        if (st && (st.display === "none" || st.visibility === "hidden")) return false;
      } catch (e0) {}
      return true;
    }

    var tables = Array.prototype.slice
      .call(live.querySelectorAll("table.data, table.dd-impact, table.dd-position"))
      .filter(isShown);
    var rich = Array.prototype.slice
      .call(
        live.querySelectorAll(
          ".fd-board-stack, .fd-viz-pair, .fd-chart-pair, .fd-sim-board, .chart-box:not(.fd-chart-parked)"
        )
      )
      .filter(isShown);
    live.classList.toggle("fd-live--bare-table", tables.length === 1 && rich.length === 0);
    /* R25: vtable fill live → pad 0, tab sát panel border */
    live.classList.toggle("fd-live--vtable", !!live.querySelector(".fd-vtable"));

    /* Gắn fd-viz-pair + fd-pair--lone cho mọi cặp 1 table ‖ chart */
    live.querySelectorAll(".fd-viz-pair, .split.fd-viz-pair, .grid-2, .fd-sim-board, .fd-sim-board__row").forEach(function (pair) {
      var scope = pair.classList.contains("fd-sim-board")
        ? pair.querySelector(".fd-sim-board__row") || pair
        : pair;
      var t = Array.prototype.slice
        .call(scope.querySelectorAll("table.data, table.dd-impact, table.dd-position"))
        .filter(isShown);
      var c = Array.prototype.slice
        .call(scope.querySelectorAll(".chart-box:not(.fd-chart-parked)"))
        .filter(isShown);
      var lone = t.length === 1 && c.length >= 1;
      if (lone && (pair.classList.contains("grid-2") || pair.classList.contains("split"))) {
        pair.classList.add("fd-viz-pair");
      }
      if (pair.classList.contains("fd-sim-board") || pair.classList.contains("fd-sim-board__row")) {
        var board = pair.classList.contains("fd-sim-board") ? pair : pair.closest(".fd-sim-board");
        if (board) board.classList.toggle("fd-pair--lone", lone);
      } else {
        pair.classList.toggle("fd-pair--lone", lone);
      }
    });
  }

  /**
   * Kiểu igGrid: khung lưới + caption · bảng width theo cột (không tràn full).
   * Nhiều bộ / tính năng → tab (support / flow), không nhồi nhiều bảng full-bleed.
   */
  function enhanceIgGrids(root) {
    if (!root) return;
    root
      .querySelectorAll(
        "table.dd-position, table.dd-impact, .table-wrap > table.data, .card-b > table.data, .card-b.table-wrap > table.data"
      )
      .forEach(function (table) {
      if (table.closest(".fd-ig-grid")) return;
      /* R20: trong vtable đã chia layout — không bọc ig-grid (tránh panel border thừa) */
      if (table.closest(".fd-vtable")) return;
      var host = table.closest(".table-wrap") || table;
      if (!host.parentNode) return;
      var section = table.closest(".dd-section, .card, .panel, [data-fd-support-panel]") || host.parentNode;
      var titleEl =
        (section && section.querySelector && section.querySelector(":scope > .dd-section__title, :scope > .card-h")) ||
        null;
      var wrap = document.createElement("div");
      wrap.className = "fd-ig-grid";
      wrap.setAttribute("data-fd-ig-grid", "");
      var caption = document.createElement("div");
      caption.className = "fd-ig-grid__caption";
      var titleText = "";
      var keepCardTitle = !!(titleEl && titleEl.classList.contains("card-h"));
      if (titleEl && !keepCardTitle) {
        titleText = (titleEl.textContent || "").replace(/\s+/g, " ").trim();
      }
      var stack = table.closest(".fd-support-stack");
      var activeTab = stack && stack.querySelector(".tab.active, .tab.on");
      var tabLabel = activeTab ? (activeTab.textContent || "").replace(/\s+/g, " ").trim() : "";
      if (
        tabLabel &&
        titleText &&
        (tabLabel.indexOf(titleText.slice(0, 18)) !== -1 || titleText.indexOf(tabLabel.slice(0, 18)) !== -1)
      ) {
        titleText = "";
      }
      var titleSpan = document.createElement("span");
      titleSpan.textContent = titleText;
      caption.appendChild(titleSpan);
      var tools = document.createElement("div");
      tools.className = "fd-ig-grid__tools";
      caption.appendChild(tools);
      if (!titleText) caption.classList.add("fd-ig-grid__caption--tools-only");
      var body = document.createElement("div");
      body.className = "fd-ig-grid__body";
      host.parentNode.insertBefore(wrap, host);
      wrap.appendChild(caption);
      wrap.appendChild(body);
      body.appendChild(host);
      if (titleEl && titleEl.classList.contains("dd-section__title")) {
        titleEl.hidden = true;
        titleEl.setAttribute("aria-hidden", "true");
      }
      /* Đưa nút Biểu đồ lên thanh công cụ lưới — chỉ khi nút thuộc đúng card này */
      var next = wrap.nextElementSibling;
      if (next && next.classList && next.classList.contains("fd-data-region__charts")) {
        tools.appendChild(next);
      } else {
        var card = wrap.closest(".card");
        var local =
          (card && card.querySelector(":scope > .card-h .fd-data-region__charts")) ||
          (card && card.querySelector(":scope > .fd-data-region__charts"));
        if (local && !tools.contains(local) && local.childNodes.length) {
          while (local.firstChild) tools.appendChild(local.firstChild);
          if (!local.childNodes.length) local.remove();
        }
      }
    });
    applyMoneyCompact(root);
    constrainLoneTables(root);
    /* Row-scroll (tbody) chỉ trong modal — L1 không gắn */
    if (root.closest && root.closest(".fd-dialog, dialog, .fd-dialog__body")) {
      enableRowOnlyScroll(root);
      markBareTableLive(root);
    }
  }

  /**
   * Thanh cuộn chỉ vùng row (modal): gắn class + khóa width cột.
   */
  function enableRowOnlyScroll(root) {
    if (!root || !root.querySelectorAll) return;
    root
      .querySelectorAll(
        ".table-wrap, .fd-ig-grid__body, .fd-table-max15, .fd-table-max16, .fd-board-stack__table .card-b"
      )
      .forEach(function (wrap) {
        if (!wrap.closest(".fd-dialog, dialog, .fd-dialog__body")) return;
        var table =
          wrap.matches && wrap.matches("table")
            ? wrap
            : wrap.querySelector(
                ":scope > table.data, :scope > table.dd-position, :scope > table.dd-impact, table.data, table.dd-position, table.dd-impact"
              );
        if (!table || !table.tHead || !table.tBodies[0]) return;
        if (!wrap.classList.contains("fd-table-max15") && !wrap.classList.contains("fd-table-max16")) {
          wrap.classList.add("fd-rows-scroll");
        }
        lockColWidthsForRowScroll(table);
      });
    fitVisibleTableRows(root);
  }

  function cssTokenPx(name, fallback) {
    try {
      var raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      var n = parseFloat(raw);
      return isFinite(n) && n > 0 ? n : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function measureTableRowMetrics(table) {
    var headerH = cssTokenPx("--ig-header-h", 40);
    var rowH = cssTokenPx("--ig-row-h", 30);
    try {
      if (table.tHead) headerH = Math.max(headerH, table.tHead.getBoundingClientRect().height || 0);
      var tr = table.tBodies[0] && table.tBodies[0].rows[0];
      if (tr) rowH = Math.max(rowH, tr.getBoundingClientRect().height || 0);
    } catch (e2) {}
    if (!isFinite(headerH) || headerH < 24) headerH = 40;
    if (!isFinite(rowH) || rowH < 20) rowH = 30;
    return { headerH: headerH, rowH: rowH };
  }

  /**
   * R23 — chiều cao mong muốn của .fd-vtable theo rows thật (+ inset).
   * Không floor 6–12 hàng / chart 260 — chart không kéo shell cao giả.
   */
  function preferredVtableShellHeight(shell) {
    var inset = cssTokenPx("--fd-gap-sm", 12);
    var pane =
      shell.querySelector(".fd-vtable__pane.is-active") ||
      shell.querySelector(".fd-vtable__pane");
    if (!pane) return 0;
    var chrome = inset * 2;
    var title = pane.querySelector(
      ":scope > .dd-section__title, :scope > .card-h, .dd-section__title, .cash-trend-panel__title, .card-h"
    );
    if (title && isVisiblyRendered(title)) chrome += Math.max(28, title.offsetHeight || 0);
    var table = pane.querySelector(
      "table.data, table.dd-position, table.dd-impact, table.cash-trend-table"
    );
    var pair = pane.querySelector(
      ".fd-viz-pair, .split.fd-viz-pair, .fd-board-stack, .grid-2.fd-table-chart"
    );
    var metrics = table ? measureTableRowMetrics(table) : { headerH: 40, rowH: 30 };
    var dataRows = table && table.tBodies && table.tBodies[0] ? table.tBodies[0].rows.length : 0;
    var showRows = dataRows > 0 ? dataRows : 3;
    var tableNeed = metrics.headerH + showRows * metrics.rowH + 8;
    /* Pair: cao theo bảng; chart co theo — không ép floor 260 khi bảng ngắn */
    var bodyNeed = tableNeed;
    if (pair && tableNeed < 160) bodyNeed = Math.max(tableNeed, 140);
    var nav = shell.querySelector(".fd-vtable__nav");
    var navNeed = 0;
    if (nav) {
      var tabs = nav.querySelectorAll(".fd-vtable__tab");
      navNeed = inset * 2 + Math.max(tabs.length, 1) * 42;
    }
    return Math.ceil(Math.max(bodyNeed + chrome, navNeed));
  }

  /** R23 — overflow-y auto chỉ khi nội dung thật sự tràn (+2px). */
  function syncOverflowY(el) {
    if (!el) return;
    try {
      var need = el.scrollHeight > el.clientHeight + 2;
      el.style.overflowY = need ? "auto" : "hidden";
      if (el.classList && el.classList.contains("fd-vtable__nav")) {
        if (need) el.setAttribute("data-fd-nav-scroll", "1");
        else el.removeAttribute("data-fd-nav-scroll");
      }
    } catch (eSync) {}
  }

  /**
   * R23 — shell hug rows khi prefer ≤ avail; chỉ cap + scroll khi vượt budget.
   * Cấm min 440 / luôn height=avail / softCap đầy viewport khi bảng ngắn.
   */
  function fitVtableShellMaxHeight(root) {
    if (!root || !root.querySelectorAll) return;
    var inset = cssTokenPx("--fd-gap-sm", 12);
    var shells = [];
    if (root.classList && root.classList.contains("fd-vtable")) shells.push(root);
    root.querySelectorAll(".fd-vtable").forEach(function (s) {
      if (shells.indexOf(s) === -1) shells.push(s);
    });
    var dlg = root.closest ? root.closest(".fd-dialog, dialog") : null;
    if (dlg && dlg !== root) {
      dlg.querySelectorAll(".fd-vtable").forEach(function (s) {
        if (shells.indexOf(s) === -1) shells.push(s);
      });
    }
    shells.forEach(function (shell) {
      if (!isVisiblyRendered(shell)) return;
      shell.style.maxHeight = "";
      shell.style.height = "";
      shell.style.minHeight = "0";
      var top = 0;
      try {
        top = shell.getBoundingClientRect().top;
      } catch (e0) {
        return;
      }
      var live = shell.closest(".fd-mflow__live");
      var reserve = live ? inset : Math.max(inset * 2, 64);
      var bottomLimit = window.innerHeight - reserve;
      if (live) {
        try {
          bottomLimit = live.getBoundingClientRect().bottom - inset;
        } catch (e1) {}
      }
      var avail = Math.floor(bottomLimit - top);
      if (!isFinite(avail) || avail < 120) avail = 120;
      var prefer = preferredVtableShellHeight(shell);
      if (!(prefer > 0)) prefer = 120;
      var h;
      var fitMode;
      if (prefer <= avail) {
        /* Hug content — không lấy hết viewport */
        h = prefer;
        fitMode = "hug";
        shell.style.height = h + "px";
        shell.style.maxHeight = "none";
        shell.style.minHeight = "0";
      } else {
        h = avail;
        fitMode = "scroll";
        shell.style.height = h + "px";
        shell.style.maxHeight = h + "px";
        shell.style.minHeight = "0";
      }
      shell.setAttribute("data-fd-shell-maxh", String(h));
      shell.setAttribute("data-fd-shell-prefer", String(prefer || 0));
      shell.setAttribute("data-fd-shell-inset", String(inset));
      shell.setAttribute("data-fd-shell-fit", fitMode);
      var nav = shell.querySelector(".fd-vtable__nav");
      if (nav) {
        requestAnimationFrame(function () {
          syncOverflowY(nav);
        });
      }
    });
  }

  /** E20 — L1 / pair ngoài modal: gỡ height ép; igGrid hug rows; scroll-y chỉ khi >15 hàng. */
  function hugL1PairGrid(pair) {
    if (!pair) return;
    pair.style.height = "";
    pair.style.minHeight = "0";
    pair.style.maxHeight = "";
    pair.removeAttribute("data-fd-pair-fit");
    pair.setAttribute("data-fd-pair-mode", "hug");
    pair.querySelectorAll(".fd-ig-grid, .fd-ig-grid__body, .fd-viz-pair__table").forEach(function (el) {
      el.style.height = "auto";
      el.style.minHeight = "0";
      el.style.maxHeight = "";
      el.style.flex = "";
    });
    pair.querySelectorAll(".table-wrap, .fd-ig-grid__body").forEach(function (wrap) {
      var table = wrap.querySelector(
        "table.data, table.dd-position, table.dd-impact, table.cash-trend-table"
      );
      var rows = table && table.tBodies && table.tBodies[0] ? table.tBodies[0].rows.length : 0;
      wrap.style.height = "auto";
      wrap.style.minHeight = "0";
      if (rows > 15) {
        wrap.setAttribute("data-fd-rows-scroll", "1");
        wrap.style.maxHeight = "";
        wrap.style.overflowY = "auto";
        wrap.style.overflowX = "auto";
      } else {
        wrap.removeAttribute("data-fd-rows-scroll");
        wrap.style.maxHeight = "none";
        wrap.style.overflowY = "visible";
        wrap.style.overflowX = "auto";
      }
    });
  }

  /**
   * R23+R24 — cặp table‖chart: hug rows khi ngắn; cap avail khi dài.
   * Chart co theo bảng — không kéo shell/pair cao giả + scrollbar bảng.
   * E20: L1 pair (không live/vtable) cũng hug — cấm bỏ qua rồi để stretch CSS.
   */
  function fitTableChartPairs(root) {
    if (!root || !root.querySelectorAll) return;
    var scope = root;
    var dlg = root.closest ? root.closest(".fd-dialog, dialog") : null;
    if (dlg) scope = dlg;
    else if (root.matches && root.matches("section.screen-section")) {
      scope = root.querySelector("main.content") || root;
    }
    fitVtableShellMaxHeight(scope);
    var inset = cssTokenPx("--fd-gap-sm", 12);

    scope.querySelectorAll(".fd-viz-pair, .split.fd-viz-pair, .fd-board-stack").forEach(function (pair) {
      if (!isVisiblyRendered(pair)) return;
      if (pair.closest(".fd-vtable__pane") && !pair.closest(".fd-vtable__pane.is-active")) return;
      var live = pair.closest(".fd-mflow__live");
      var shell = pair.closest(".fd-vtable");
      /* E20 L1: không gán min 440 / height=avail — chỉ hug */
      if (!live && !shell) {
        hugL1PairGrid(pair);
        return;
      }

      var content =
        pair.closest(".fd-vtable__content, .fd-vtable__panes") ||
        pair.closest(".fd-vtable__pane.is-active");
      var bottom = window.innerHeight - inset;
      var padB = inset;
      try {
        if (content) {
          var cs = getComputedStyle(content);
          padB = parseFloat(cs.paddingBottom) || inset;
          bottom = content.getBoundingClientRect().bottom - padB;
        } else if (live) {
          var ls = getComputedStyle(live);
          padB = parseFloat(ls.paddingBottom) || inset;
          bottom = live.getBoundingClientRect().bottom - padB;
        } else if (shell) {
          bottom = shell.getBoundingClientRect().bottom - inset;
        }
      } catch (e2) {}

      var pairTop = pair.getBoundingClientRect().top;
      var avail = Math.floor(bottom - pairTop);
      if (!isFinite(avail) || avail < 120) {
        var shellH = shell ? parseInt(shell.getAttribute("data-fd-shell-maxh") || "0", 10) : 0;
        avail = Math.max(120, shellH ? shellH - inset * 2 - 48 : 160);
      }
      avail = Math.max(120, avail - 2);

      var table0 = pair.querySelector(
        "table.data, table.dd-position, table.dd-impact, table.cash-trend-table"
      );
      var preferPair = 0;
      if (table0 && table0.tBodies && table0.tBodies[0]) {
        var m0 = measureTableRowMetrics(table0);
        var rows0 = table0.tBodies[0].rows.length;
        var chrome0 = 0;
        var card0 = table0.closest(".card");
        var title0 = card0 && card0.querySelector(":scope > .card-h");
        if (title0 && isVisiblyRendered(title0)) chrome0 += title0.offsetHeight || 0;
        preferPair = Math.ceil(chrome0 + m0.headerH + rows0 * m0.rowH + inset);
      }
      if (!(preferPair > 0)) preferPair = Math.min(avail, 200);

      var pairH;
      var pairMode;
      if (preferPair <= avail) {
        pairH = preferPair;
        pairMode = "hug";
        pair.style.height = pairH + "px";
        pair.style.maxHeight = "none";
        pair.style.minHeight = "0";
      } else {
        pairH = avail;
        pairMode = "scroll";
        pair.style.height = pairH + "px";
        pair.style.maxHeight = pairH + "px";
        pair.style.minHeight = "0";
      }
      pair.setAttribute("data-fd-pair-fit", "1");
      pair.setAttribute("data-fd-pair-mode", pairMode);

      var wraps = pair.querySelectorAll(
        ".table-wrap, .fd-table-max15, .fd-table-max16, .fd-rows-scroll, .fd-ig-grid__body"
      );
      wraps.forEach(function (wrap) {
        if (!wrap.classList.contains("fd-table-max15") && !wrap.classList.contains("fd-table-max16")) {
          wrap.classList.add("fd-rows-scroll");
        }
        var table = wrap.querySelector(
          "table.data, table.dd-position, table.dd-impact, table.cash-trend-table"
        );
        if (!table || !table.tBodies || !table.tBodies[0]) return;
        var metrics = measureTableRowMetrics(table);
        var chrome = 0;
        var card = wrap.closest(".card");
        var title = card && card.querySelector(":scope > .card-h");
        if (title && isVisiblyRendered(title)) chrome += title.offsetHeight || 0;
        var panelH =
          wrap.closest(".cash-trend-panel") &&
          wrap.closest(".cash-trend-panel").querySelector(".cash-trend-panel__title");
        if (panelH && isVisiblyRendered(panelH)) chrome += panelH.offsetHeight || 0;
        var note =
          wrap.parentElement &&
          wrap.parentElement.querySelector(":scope > .toolbar-note, :scope > p.toolbar-note");
        if (note && isVisiblyRendered(note)) {
          note.setAttribute("data-fd-fit-hide", "1");
          note.style.display = "none";
        }
        var dataRows = table.tBodies[0].rows.length;
        var contentH = metrics.headerH + dataRows * metrics.rowH;
        var bodyBudget = Math.max(metrics.rowH, pairH - chrome - metrics.headerH - 4);
        var n = Math.floor(bodyBudget / metrics.rowH);
        if (!isFinite(n) || n < 1) n = 1;
        if (n > 40) n = 40;
        var mode = "scroll";
        if (dataRows > 0 && dataRows <= n) {
          n = dataRows;
          mode = "exact";
        }
        wrap.style.setProperty("--fd-rows-visible", String(n));
        wrap.setAttribute("data-fd-rows-fit", mode);
        wrap.setAttribute("data-fd-rows-n", String(n));
        wrap.style.boxSizing = "border-box";
        if (mode === "exact") {
          wrap.style.maxHeight = "none";
          wrap.style.height = "auto";
        } else {
          wrap.style.maxHeight = metrics.headerH + n * metrics.rowH + "px";
          wrap.style.height = "";
        }
        requestAnimationFrame(function () {
          var tb = table.tBodies && table.tBodies[0];
          if (tb) syncOverflowY(tb);
        });
      });

      var tw = pair.querySelector(".table-wrap, .fd-table-max15, .fd-rows-scroll");
      var tableFrame = tw ? tw.offsetHeight || 0 : 0;
      /* Chart theo chiều bảng/pair đã hug — không phình shell */
      var plotH = Math.max(120, Math.min(pairH - 28, tableFrame || pairH - 28));
      var hosts = pair.querySelectorAll(".chart-host");
      var hostCount = 0;
      hosts.forEach(function (h) {
        if (isVisiblyRendered(h)) hostCount += 1;
      });
      if (hostCount > 1) plotH = Math.max(100, Math.floor((pairH - inset - 24) / hostCount));
      hosts.forEach(function (host) {
        if (!isVisiblyRendered(host)) return;
        host.style.height = plotH + "px";
        host.style.minHeight = Math.min(120, plotH) + "px";
        host.style.maxHeight = plotH + "px";
        var box = host.closest(".chart-box");
        if (box) {
          box.style.height = plotH + "px";
          box.style.minHeight = Math.min(120, plotH) + "px";
        }
      });
    });
  }

  function fitModalTableChartPairs(root) {
    fitTableChartPairs(root);
  }

  function budgetTableFramePx(wrap) {
    var live = wrap.closest(".fd-mflow__live");
    var shell = wrap.closest(".fd-vtable");
    var pair = wrap.closest(".fd-viz-pair, .split.fd-viz-pair, .fd-board-stack");
    var card = wrap.closest(".card");
    var chrome = 0;
    if (card) {
      var ch = card.querySelector(":scope > .card-h");
      if (ch && isVisiblyRendered(ch)) chrome += ch.offsetHeight || 0;
    }
    if (pair && pair.getAttribute("data-fd-pair-fit") === "1") {
      var ph = pair.clientHeight || parseInt(pair.style.height, 10) || 0;
      if (ph >= 120) return Math.max(120, ph - chrome);
    }
    var bottomEl = live || shell;
    if (bottomEl) {
      try {
        var avail = Math.floor(
          bottomEl.getBoundingClientRect().bottom - wrap.getBoundingClientRect().top - 8
        );
        if (avail >= 100) return Math.max(100, avail - chrome);
      } catch (e2) {}
    }
    return cssTokenPx("--ig-header-h", 40) + 10 * cssTokenPx("--ig-row-h", 30);
  }

  function fitVisibleTableRows(root) {
    if (!root || !root.querySelectorAll) return;
    fitTableChartPairs(root);
    var wraps = root.querySelectorAll(
      ".fd-table-max15, .fd-table-max16, .fd-rows-scroll, .fd-viz-pair .table-wrap, .split.fd-viz-pair .table-wrap, .fd-board-stack__table .table-wrap, .fd-ig-grid__body, .fd-vtable .table-wrap"
    );
    Array.prototype.forEach.call(wraps, function (wrap) {
      if (!wrap || !wrap.closest) return;
      if (!wrap.closest(".fd-vtable, .fd-mflow__live, .fd-dialog, dialog")) return;
      if (wrap.closest(".fd-vtable__pane") && !wrap.closest(".fd-vtable__pane.is-active")) return;
      if (wrap.closest("[data-fd-pair-fit='1']") && wrap.getAttribute("data-fd-rows-n")) return;
      var table =
        wrap.matches && wrap.matches("table")
          ? wrap
          : wrap.querySelector(
              ":scope > table.data, :scope > table.dd-position, :scope > table.dd-impact, table.data, table.dd-position, table.dd-impact, table.cash-trend-table"
            );
      if (!table || !table.tBodies || !table.tBodies[0]) return;
      if (!wrap.classList.contains("fd-table-max15") && !wrap.classList.contains("fd-table-max16")) {
        wrap.classList.add("fd-rows-scroll");
      }
      var metrics = measureTableRowMetrics(table);
      var frame = budgetTableFramePx(wrap);
      var bodyBudget = Math.max(metrics.rowH * 3, frame - metrics.headerH);
      var n = Math.floor(bodyBudget / metrics.rowH);
      if (!isFinite(n) || n < 3) n = 3;
      if (n > 20) n = 20;
      var dataRows = table.tBodies[0].rows.length;
      var mode = "scroll";
      if (dataRows > 0 && dataRows <= n) {
        n = dataRows;
        mode = "exact";
      }
      wrap.style.setProperty("--fd-rows-visible", String(n));
      wrap.setAttribute("data-fd-rows-fit", mode);
      wrap.setAttribute("data-fd-rows-n", String(n));
      if (mode === "exact") {
        wrap.style.maxHeight = "none";
        wrap.style.height = "auto";
      } else {
        wrap.style.maxHeight = metrics.headerH + n * metrics.rowH + "px";
      }
      requestAnimationFrame(function () {
        var tb = table.tBodies && table.tBodies[0];
        if (tb) syncOverflowY(tb);
      });
    });
  }

  function scheduleFitContainers(root) {
    var target = root || document.getElementById(DIALOG_ID) || activeSection();
    setTimeout(function () {
      try {
        fitVisibleTableRows(target);
        polishPairCharts(target);
      } catch (err) {}
    }, 50);
    setTimeout(function () {
      try {
        fitVisibleTableRows(target);
        polishPairCharts(target);
      } catch (err2) {}
    }, 280);
  }

  function lockColWidthsForRowScroll(table) {
    if (!table) return;
    var cg = table.querySelector(":scope > colgroup");
    var headRow = table.tHead && table.tHead.rows[0];
    if (!cg || !headRow) return;
    var n = Math.min(cg.children.length, headRow.cells.length);
    for (var i = 0; i < n; i++) {
      var w = cg.children[i].style.width || cg.children[i].getAttribute("width") || "";
      if (!w) continue;
      headRow.cells[i].style.width = w;
      headRow.cells[i].style.minWidth = cg.children[i].style.minWidth || "";
      Array.prototype.forEach.call(table.tBodies[0].rows, function (tr) {
        if (tr.cells[i]) {
          tr.cells[i].style.width = w;
          tr.cells[i].style.minWidth = cg.children[i].style.minWidth || "";
        }
      });
    }
    table.setAttribute("data-fd-rows-scroll", "1");
  }

  /**
   * Màn nhiều table‖chart: mọi table cùng bề ngang (cột trái).
   * Cột bên trong mỗi table vẫn do FdMoney tự canh.
   */
  function alignTableRails(root) {
    if (!root || !root.querySelectorAll) return;
    var scopes = root.querySelectorAll(
      ".panel, [data-fd-support-panel], .fd-support-lone, .fd-mflow__live"
    );
    if (!scopes.length && root.matches && root.matches(".panel, [data-fd-support-panel], .fd-support-stack")) {
      scopes = [root];
    }
    scopes.forEach(function (panel) {
      var pairs = panel.querySelectorAll(
        ":scope > .fd-viz-pair, :scope > .split.fd-viz-pair, :scope > .fd-board-stack"
      );
      /*
       * Rail 2 cột chỉ khi ≥2 cặp table‖chart cần thẳng hàng.
       * 1 cặp + bảng chi tiết phía dưới → xếp dọc full-width (tránh mất vùng dữ liệu).
       */
      var needRail = pairs.length >= 2;
      panel.classList.toggle("fd-has-table-rail", needRail);
      panel.querySelectorAll(".fd-table-rail").forEach(function (el) {
        el.classList.remove("fd-table-rail");
      });
      if (!needRail) return;
      panel.querySelectorAll(":scope > .card, :scope > .fd-ig-grid").forEach(function (card) {
        if (card.classList.contains("ok")) return;
        if (card.matches(".fd-viz-pair, .fd-board-stack, .fd-chart-pair")) return;
        if (card.querySelector(":scope > .fd-viz-pair, :scope > .chart-box, :scope > .chart-host")) return;
        if (!card.querySelector("table.data, table.dd-position, table.dd-impact")) return;
        card.classList.add("fd-table-rail");
      });
    });
  }

  /**
   * Trong modal: bảng fill khung table (đôi khi = nửa cặp nếu màn có chart).
   * Ngoài modal / bảng đơn L1: có thể thu hẹp theo nội dung.
   * Cột % luôn do từng table tự quyết (FdMoney).
   */
  function constrainLoneTables(root) {
    if (!root || !root.querySelectorAll) return;
    var inDialog = !!(root.closest && root.closest(".fd-dialog, dialog"));
    alignTableRails(root);
    root.querySelectorAll("table.data, table.dd-impact, table.dd-position").forEach(function (table) {
      var paired = !!table.closest(".fd-viz-pair, .fd-sim-board, .fd-chart-pair, .fd-board-stack");
      var onRail = !!table.closest(".fd-table-rail, .fd-has-table-rail");
      var ig = table.closest(".fd-ig-grid");
      var wrap = ig || table.closest(".table-wrap") || table.closest(".card") || table.parentElement;
      var targets = [table];
      if (wrap) targets.push(wrap);
      if (ig && wrap !== ig) targets.push(ig);
      var colCount =
        (table.tHead && table.tHead.rows[0] && table.tHead.rows[0].cells.length) || 0;
      targets.forEach(function (el) {
        if (!el || !el.classList) return;
        if (paired || (inDialog && onRail)) {
          el.classList.remove("fd-table-lone", "fd-table-lone--wide");
          el.style.width = "100%";
          el.style.maxWidth = "100%";
          return;
        }
        if (inDialog) {
          /*
           * Modal hẹp/vừa (sm–lg): bảng theo nội dung — không kéo cột loãng.
           * Modal xl/screen hoặc rail/pair: fill khung.
           */
          var dlgEl = table.closest(".fd-dialog, dialog");
          var wideDlg =
            dlgEl &&
            (dlgEl.classList.contains("fd-dialog--screen") ||
              dlgEl.classList.contains("fd-dialog--xl"));
          var cols =
            (table.tHead && table.tHead.rows[0] && table.tHead.rows[0].cells.length) ||
            colCount ||
            0;
          if (!wideDlg && cols > 0 && cols <= 6) {
            el.classList.add("fd-table-lone");
            el.classList.remove("fd-table-lone--wide");
            if (el.tagName === "TABLE") {
              el.style.width = "max-content";
              el.style.maxWidth = "100%";
            } else {
              el.style.width = "max-content";
              el.style.maxWidth = "100%";
            }
            return;
          }
          el.classList.remove("fd-table-lone", "fd-table-lone--wide");
          el.style.width = "100%";
          el.style.maxWidth = "100%";
          return;
        }
        /* L1: theo nội dung, tối đa 100% chỗ trống — không cap 34rem (tránh scroll ngang) */
        el.classList.remove("fd-table-lone", "fd-table-lone--wide");
        if (el.tagName === "TABLE") {
          el.style.width = "max-content";
          el.style.maxWidth = "100%";
        } else {
          el.style.width = "max-content";
          el.style.maxWidth = "100%";
        }
      });
    });
  }

  function switchFlowTab(section, tabId) {
    if (!section || !tabId) return;
    if (tabId === "sim") openSim();
    else if (tabId === "analysis") openSupport();
  }

  function ensureSupportInvite(section) {
    if (!section) return;
    section.querySelectorAll(".fd-support-invite").forEach(function (el) {
      el.remove();
    });
  }

  var liveSupportMarker = null;
  var liveSupportWrap = null;
  var liveSupportShell = null;
  var liveSupportNodes = [];
  var liveChartBags = [];

  function restoreLiveCharts() {
    liveChartBags.forEach(function (bag) {
      if (!bag || !bag.el) return;
      if (bag.marker && bag.marker.parentNode) {
        bag.marker.parentNode.insertBefore(bag.el, bag.marker);
        bag.marker.remove();
      }
      bag.el.classList.add("fd-chart-parked");
      bag.el.hidden = true;
      bag.el.setAttribute("aria-hidden", "true");
      bag.el.style.minHeight = "";
      bag.el.style.height = "";
      bag.el.querySelectorAll &&
        bag.el.querySelectorAll(".chart-host").forEach(function (host) {
          host.style.height = "";
          host.style.minHeight = "";
        });
    });
    liveChartBags = [];
  }

  /**
   * JP: số / bảng trước · nút chart gắn đúng vùng theo ý nghĩa màn — không dump dưới cùng.
   */
  function chartContextText(block) {
    if (!block) return "";
    var parts = [];
    var host = block.closest(".card, .side-panel, .dd-section, [data-fd-park]") || block;
    var h = host.querySelector && host.querySelector(":scope > .card-h, :scope > h3, .fd-chart-caption");
    if (h) parts.push((h.textContent || "").replace(/\s+/g, " ").trim());
    var labeled =
      block.querySelector &&
      (block.querySelector("[aria-label]") || block.querySelector(".chart-host[aria-label]"));
    if (labeled) parts.push(labeled.getAttribute("aria-label") || "");
    if (block.getAttribute && block.getAttribute("aria-label")) parts.push(block.getAttribute("aria-label"));
    if (block.id) parts.push(block.id);
    return parts.join(" ").replace(/\s+/g, " ").trim();
  }

  function chartButtonLabel(block) {
    var cap = chartContextText(block);
    if (/đồng hồ|gauge|cfo02-gauge/i.test(cap)) return "Đồng hồ Z″";
    if (/line\s*z|điểm z|vùng rủi ro|ech-chart-3/i.test(cap)) return "Xu hướng Z″";
    if (/min headroom|headroom|ech-chart-2/i.test(cap)) return "Xu hướng headroom";
    if (/phân bổ|ngân hàng|donut|pie/i.test(cap)) return "Phân bổ";
    if (/thu\s*\/\s*chi|thu chi|inflow|outflow/i.test(cap)) return "Thu / chi";
    if (/số dư|13 tuần|chuỗi|trend/i.test(cap)) return "Xu hướng";
    if (/monte|histogram|phân phối/i.test(cap)) return "Phân phối";
    /* Không để hai nút cùng chữ “Biểu đồ” — lấy cụm ngắn từ tiêu đề */
    var short = cap
      .replace(/^biểu đồ\s*[—\-:]?\s*/i, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 28);
    if (short && !/^biểu đồ$/i.test(short)) return short;
    return "Biểu đồ";
  }

  /**
   * Chọn chỗ đặt nút theo ý nghĩa vùng:
   * - chart trong side-panel → cạnh tiêu đề side-panel (đồng hồ / kỳ)
   * - chart cạnh bảng → thanh công cụ của đúng card/bảng đó
   * - không append cuối panel lớn
   */
  function resolveChartMount(block, root) {
    var side = block.closest(".side-panel");
    if (side) return { host: side, kind: "side" };

    var ownCard = block.closest(".card");
    if (ownCard && ownCard.querySelector("table")) return { host: ownCard, kind: "card" };

    if (ownCard) {
      var prev = ownCard.previousElementSibling;
      while (prev) {
        if (prev.querySelector && prev.querySelector("table")) return { host: prev, kind: "card" };
        prev = prev.previousElementSibling;
      }
      var splitCol = ownCard.parentElement;
      if (splitCol) {
        var sibTable = splitCol.querySelector(".card table, .table-wrap table");
        if (sibTable) {
          var sibCard = sibTable.closest(".card") || sibTable.closest(".table-wrap");
          if (sibCard) return { host: sibCard, kind: "card" };
        }
      }
    }

    var region = findDataRegionForChart(block, root);
    if (region) return { host: region, kind: region.classList && region.classList.contains("side-panel") ? "side" : "card" };

    var ig = block.closest(".fd-ig-grid") || (root && root.querySelector(".fd-ig-grid"));
    if (ig) return { host: ig, kind: "grid" };
    return { host: block.parentElement || root, kind: "fallback" };
  }

  function ensureChartToolbar(mount) {
    if (!mount || !mount.host) return null;
    var host = mount.host;

    if (host.classList && host.classList.contains("fd-ig-grid")) {
      var tools = host.querySelector(".fd-ig-grid__tools");
      if (tools) return tools;
    }
    var ig = host.querySelector && host.querySelector(".fd-ig-grid");
    if (ig) {
      var t2 = ig.querySelector(".fd-ig-grid__tools");
      if (t2) return t2;
    }

    if (mount.kind === "side" || (host.classList && host.classList.contains("side-panel"))) {
      var existingSide = host.querySelector(":scope > .fd-data-region__charts");
      if (existingSide) return existingSide;
      var barSide = document.createElement("div");
      barSide.className = "fd-data-region__charts fd-chart-tools--local";
      var h3 = host.querySelector(":scope > h3");
      if (h3) {
        h3.classList.add("fd-side-h--with-tools");
        var wrap = document.createElement("div");
        wrap.className = "fd-side-h-row";
        h3.parentNode.insertBefore(wrap, h3);
        wrap.appendChild(h3);
        wrap.appendChild(barSide);
      } else {
        host.insertBefore(barSide, host.firstChild);
      }
      return barSide;
    }

    var head = host.querySelector && host.querySelector(":scope > .card-h");
    if (head) {
      head.classList.add("fd-card-h--with-tools");
      var barHead = head.querySelector(".fd-data-region__charts");
      if (!barHead) {
        barHead = document.createElement("div");
        barHead.className = "fd-data-region__charts fd-chart-tools--local";
        head.appendChild(barHead);
      }
      return barHead;
    }

    var existing = host.querySelector && host.querySelector(":scope > .fd-data-region__charts");
    if (existing) return existing;
    var bar = document.createElement("div");
    bar.className = "fd-data-region__charts fd-chart-tools--local";
    var tableWrap = host.querySelector && host.querySelector(".table-wrap, .fd-ig-grid");
    if (tableWrap) tableWrap.insertAdjacentElement("beforebegin", bar);
    else host.insertBefore(bar, host.firstChild);
    return bar;
  }

  function findDataRegionForChart(chartBlock, root) {
    var panel =
      chartBlock.closest(".panel, [data-fd-park], .dd-section, .fd-support-stack, .fd-mflow__live") || root;
    var side = chartBlock.closest(".side-panel");
    if (side) return side;
    var card = chartBlock.closest(".card");
    if (card && card.querySelector("table")) return card;
    var prev = chartBlock.previousElementSibling;
    while (prev) {
      if (prev.tagName === "TABLE" || (prev.querySelector && prev.querySelector("table"))) {
        return prev.closest(".card") || prev.closest(".table-wrap") || prev;
      }
      prev = prev.previousElementSibling;
    }
    if (card && card.parentElement) {
      var colTable = card.parentElement.querySelector(".card table, .table-wrap table");
      if (colTable) return colTable.closest(".card") || colTable.closest(".table-wrap");
    }
    var found = null;
    panel.querySelectorAll(".card").forEach(function (c) {
      if (chartBlock.contains(c) || (c.contains && c.contains(chartBlock))) return;
      if (!c.querySelector("table")) return;
      if (chartBlock.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING) return;
      /* Ưu tiên card gần nhất trước chart */
      found = c;
    });
    if (found) return found;
    var t = panel.querySelector(".table-wrap table, table.data, table.dd-position, table.dd-impact");
    if (t) return t.closest(".card") || t.closest(".table-wrap") || t.parentElement;
    return null;
  }

  function chartParkUnit(box) {
    if (!box) return null;
    var card = box.closest(".card");
    var hasTable = !!(card && card.querySelector("table"));
    /* Có bảng trong cùng card → chỉ park chart-box (+ legend), không ẩn cả card */
    if (hasTable || box.closest(".table-wrap")) {
      return box;
    }
    /* Card chỉ có chart → park cả card */
    return card || box.parentElement || box;
  }

  function declutterSupportNumbers(root) {
    if (!root) return;
    /* Có bảng trong cùng card → ẩn KPI trùng (đừng nhồi 2 lớp số) */
    root.querySelectorAll(".card").forEach(function (card) {
      if (!card.querySelector("table.data, table.dd-position, .table-wrap table, table")) return;
      card.querySelectorAll(".kpis").forEach(function (k) {
        k.hidden = true;
        k.setAttribute("aria-hidden", "true");
        k.classList.add("fd-coach-hide");
      });
    });
    root.querySelectorAll(".panel > .kpis, [data-fd-support-panel] > .kpis").forEach(function (k) {
      var panel = k.parentElement;
      if (!panel || !panel.querySelector("table")) return;
      k.hidden = true;
      k.setAttribute("aria-hidden", "true");
      k.classList.add("fd-coach-hide");
    });
    /* Coaching / hướng dẫn layout — thừa trong modal số liệu */
    root.querySelectorAll(".dd-note, .biz-read--coach, .fd-dialog__hint, .fd-dialog__howto").forEach(function (n) {
      n.hidden = true;
      n.setAttribute("aria-hidden", "true");
      n.classList.add("fd-coach-hide");
    });
    root.querySelectorAll(".toolbar-note").forEach(function (n) {
      var t = n.textContent || "";
      if (
        /trái\s*:|phải\s*:|kiểm chứng bảng|không phải chỗ bấm|đường số dư so với|chỉ để kiểm|chỉ hỗ trợ|đọc nhanh|câu hỏi\s*:|bấm để xem|không nhảy/i.test(
          t
        )
      ) {
        n.hidden = true;
        n.setAttribute("aria-hidden", "true");
        n.classList.add("fd-coach-hide");
      }
    });
    /* Museum/dev-note trong modal (MAIN-xx, VB-n, G4/FILING…) — xóa khỏi live */
    stripMuseumDevNotes(root);
  }

  /** R16 — ẩn nhãn filing/dev trong pack modal (không đụng ô bảng số). */
  function stripMuseumDevNotes(root) {
    if (!root || !root.querySelectorAll) return;
    var reSolo = /^(MAIN[_-][A-Z0-9_-]+|G4|FILING|UI-PERIOD|SET-[A-Z0-9-]+|VB-\d+)$/i;
    var reLine =
      /\bMAIN[_-][A-Z]{2,6}[_-]?\d+\b|\bVB-\d+\b|\bG4\b|\bFILING\b|\bUI-PERIOD\b|độc lập với Z-Score|museum|builder-note/i;
    root.querySelectorAll("p, small, span, code, label, .badge, .muted, .dd-note, .toolbar-note, .fd-meta, .ri-meta").forEach(function (el) {
      if (el.closest("table, .fd-vtable__nav, button, a.btn, .btn")) return;
      if (el.querySelector("input, select, textarea, button, table")) return;
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!t || t.length > 100) return;
      if (reSolo.test(t) || (reLine.test(t) && t.length < 90)) {
        el.hidden = true;
        el.setAttribute("aria-hidden", "true");
        el.classList.add("fd-coach-hide");
        el.setAttribute("data-fd-park", "museum");
      }
    });
  }

  function supportPackLabel(el, index) {
    if (!el) return "Bộ " + (index + 1);
    var known = {
      "panel-overview": "Tổng quan",
      "panel-vcb": "VCB",
      "panel-tcb": "TCB",
      "panel-bidv": "BIDV",
      "panel-quytm": "Quỹ tiền mặt",
      "panel-add": "Thêm tài khoản",
      "panel-covenant": "Covenant headroom",
      "panel-zscore": "Z-Score",
    };
    if (el.id && known[el.id]) return known[el.id];
    var h = el.querySelector(".card-h, .dd-section__title, h2, h3, [aria-label]");
    if (h) {
      var t = (h.getAttribute("aria-label") || h.textContent || "").replace(/\s+/g, " ").trim();
      if (t) return t.slice(0, 40);
    }
    return "Bộ dữ liệu " + (index + 1);
  }

  function panelKeyForSupport(el) {
    if (!el) return "";
    if (el.getAttribute("data-fd-support-panel")) return el.getAttribute("data-fd-support-panel");
    if (el.id && /^panel-/.test(el.id)) return el.id.replace(/^panel-/, "");
    if (el.id) return el.id;
    return "";
  }

  /**
   * JP: số liệu hỗ trợ nhiều → nhiều tab; mỗi tab = 1 bộ dữ liệu (+ chart thuộc bộ đó).
   */
  function collectSupportPacks(section) {
    var meta = [];
    var tabsEl = null;
    var panels = [];
    var parks = Array.prototype.slice.call(section.querySelectorAll("[data-fd-park]"));

    if (section.id === "MAIN-CF-01") {
      tabsEl = section.querySelector("#cf01-tabs");
      meta = Array.prototype.slice.call(section.querySelectorAll("main > .ri-meta-row"));
      panels = ["overview", "vcb", "tcb", "bidv", "quytm", "add"]
        .map(function (k) {
          return section.querySelector("#panel-" + k);
        })
        .filter(Boolean);
    } else if (section.id === "MAIN-CF-02") {
      tabsEl = section.querySelector("#cf02-tabs");
      panels = ["coso", "thantrong", "lacquan", "stressap", "compare"]
        .map(function (k) {
          return section.querySelector("#panel-" + k);
        })
        .filter(Boolean);
    } else if (section.id === "MAIN-CF-03") {
      panels = Array.prototype.slice.call(
        section.querySelectorAll(
          '[data-fd-park="evidence"], main > .split, main > .fd-viz-pair, .period-bar:not([data-fd-timebar])'
        )
      );
    } else if (section.id === "MAIN-CFO-01") {
      tabsEl = section.querySelector("#cfo01-tabs");
      panels = ["cfo01-dupont", "roic", "eva"]
        .map(function (k) {
          return section.querySelector("#panel-" + k);
        })
        .filter(Boolean);
    } else if (section.id === "MAIN-CFO-02") {
      tabsEl = section.querySelector("#cfo02-tabs");
      meta = Array.prototype.slice.call(section.querySelectorAll("main > .ri-meta-row"));
      panels = [section.querySelector("#panel-covenant"), section.querySelector("#panel-zscore")].filter(
        Boolean
      );
    } else if (section.id === "MAIN-CFO-08") {
      tabsEl = section.querySelector("#cfo08-tabs") || section.querySelector("main > .tabs");
      panels = Array.prototype.slice.call(section.querySelectorAll("main [id^='panel-']"));
    } else if (section.id === "MAIN-APAR-01") {
      tabsEl = section.querySelector("#apar01-tabs") || section.querySelector("main > .tabs");
      panels = Array.prototype.slice.call(section.querySelectorAll("main [id^='panel-']"));
    } else if (section.id === "MAIN-APAR-02") {
      var aparEv = section.querySelector("[data-fd-evidence]");
      if (aparEv) {
        /* Một pack; tab Aging/Lịch do screen.js — không wire support tabs chồng */
        panels = [aparEv];
        tabsEl = null;
      } else {
        tabsEl = section.querySelector("#apar02-ev-tabs") || section.querySelector("main .tabs");
        panels = Array.prototype.slice.call(
          section.querySelectorAll("main > .card, main > .grid-2, main > .split, main > .fd-viz-pair, main [id^='panel-']")
        );
      }
    } else if (section.id === "MAIN-CFO-05") {
      panels = Array.prototype.slice.call(section.querySelectorAll("main > .card"));
    } else if (section.id === "HOME-00") {
      var homeOps = section.querySelector("#home-ops-illustration .home-ops-details__body") ||
        section.querySelector("#home-ops-illustration");
      if (homeOps) panels = [homeOps];
    } else if (/^MAIN-DATA-|^MAIN-GOV-/.test(section.id)) {
      tabsEl = section.querySelector("main > .tabs, main .tabs");
      panels = Array.prototype.slice.call(
        section.querySelectorAll(
          "main [id^='panel-'], main [data-fd-park='evidence'], main > .dd-section:not([data-fd-l1='keep'])"
        )
      );
    } else if (/^SET-/.test(section.id)) {
      tabsEl = section.querySelector("main > .tabs, main .tabs");
      panels = Array.prototype.slice.call(
        section.querySelectorAll("main [id^='panel-'], main [data-fd-park='evidence']")
      );
    }

    parks.forEach(function (p) {
      if (!p) return;
      if (p.getAttribute("data-fd-l1") === "keep") return;
      if (panels.some(function (x) {
        return x === p || (x && (x.contains(p) || p.contains(x)));
      }))
        return;
      if (tabsEl && (tabsEl === p || tabsEl.contains(p))) return;
      panels.push(p);
    });

    return { meta: meta, tabsEl: tabsEl, panels: panels };
  }

  function buildSyntheticSupportTabs(panels) {
    var tabs = document.createElement("div");
    tabs.className = "tabs fd-support-tabs";
    tabs.setAttribute("role", "tablist");
    panels.forEach(function (p, i) {
      var key = "pack-" + i;
      p.setAttribute("data-fd-support-panel", key);
      p.classList.add("panel");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab" + (i === 0 ? " active" : "");
      btn.setAttribute("data-tab", key);
      btn.textContent = supportPackLabel(p, i);
      tabs.appendChild(btn);
    });
    return tabs;
  }

  /** Bảo đảm mỗi bộ dữ liệu có 1 tab — không để park/panel “mồ côi” bị ẩn vĩnh viễn. */
  function ensureTabsCoverPanels(tabsEl, panels) {
    if (!tabsEl || !panels || panels.length <= 1) return tabsEl;
    var existing = {};
    tabsEl.querySelectorAll("[data-tab]").forEach(function (b) {
      var k = b.getAttribute("data-tab");
      if (k) existing[k] = true;
    });
    panels.forEach(function (p, i) {
      var key = panelKeyForSupport(p);
      if (!key) {
        key = "pack-" + i;
        p.setAttribute("data-fd-support-panel", key);
      }
      p.classList.add("panel");
      if (existing[key]) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab";
      btn.setAttribute("data-tab", key);
      btn.textContent = supportPackLabel(p, i);
      tabsEl.appendChild(btn);
      existing[key] = true;
    });
    return tabsEl;
  }

  function showOnlySupportPanel(panels, activeKey) {
    panels.forEach(function (p) {
      var key = panelKeyForSupport(p);
      var on = key === activeKey || (!activeKey && panels[0] === p);
      p.classList.toggle("show", on);
      p.hidden = !on;
      if (on) {
        p.removeAttribute("hidden");
        p.style.display = "";
      }
    });
  }

  function wireSupportDatasetTabs(tabsRoot, panels) {
    if (!tabsRoot || !panels || !panels.length) return;
    if (tabsRoot.getAttribute("data-fd-support-wired") === "1") return;
    tabsRoot.setAttribute("data-fd-support-wired", "1");
    tabsRoot.addEventListener("click", function (e) {
      var t = e.target.closest(".tab, button[data-tab]");
      if (!t || !tabsRoot.contains(t)) return;
      var mode = t.getAttribute("data-tab");
      if (!mode) return;
      tabsRoot.querySelectorAll(".tab").forEach(function (x) {
        var on = x === t;
        x.classList.toggle("active", on);
        x.classList.toggle("on", on);
      });
      showOnlySupportPanel(panels, mode);
      refreshDialogFeatureActions(document.getElementById(DIALOG_ID));
      var dlg0 = document.getElementById(DIALOG_ID);
      if (dlg0) {
        ensureTableChartFiftyFifty(dlg0);
        applyVerticalTableTabs(dlg0);
        ensureTableChartFiftyFifty(dlg0);
        alignTableRails(dlg0);
        constrainLoneTables(dlg0);
        markBareTableLive(dlg0);
        /* R19 lock: đổi tab ngang không refit size */
      }
      setTimeout(function () {
        try {
          window.dispatchEvent(new Event("resize"));
          var dlg = document.getElementById(DIALOG_ID);
          if (dlg) {
            fitVisibleTableRows(dlg);
            polishPairCharts(dlg);
          }
        } catch (err) {}
      }, 40);
      setTimeout(function () {
        try {
          var dlg2 = document.getElementById(DIALOG_ID);
          if (dlg2) {
            fitVisibleTableRows(dlg2);
            polishPairCharts(dlg2);
          }
        } catch (err2) {}
      }, 280);
    });
  }

  function syncSupportActiveFromTabs(tabsRoot, panels) {
    if (!panels.length) return;
    var activeBtn =
      (tabsRoot &&
        (tabsRoot.querySelector(".tab.active, .tab.on") || tabsRoot.querySelector(".tab"))) ||
      null;
    var mode = activeBtn ? activeBtn.getAttribute("data-tab") : panelKeyForSupport(panels[0]);
    if (tabsRoot && activeBtn) {
      tabsRoot.querySelectorAll(".tab").forEach(function (x) {
        var on = x === activeBtn;
        x.classList.toggle("active", on);
        x.classList.toggle("on", on);
      });
    }
    showOnlySupportPanel(panels, mode || panelKeyForSupport(panels[0]));
  }

  /**
   * Chart vs số liệu:
   * - đi kèm / bổ trợ → giữ inline + layout đẹp (không modal)
   * - trùng / nhồi dưới bảng vô nghĩa → mới park + mở modal
   */
  function chartRelation(box) {
    if (!box) return "modal";
    var mode = (box.getAttribute("data-fd-chart") || "").toLowerCase();
    if (mode === "modal" || mode === "park") return "modal";
    if (mode === "inline" || mode === "pair") return "inline";
    if (box.getAttribute("data-fd-chart-inline") === "1") return "inline";
    if (box.closest(".side-panel")) return "inline";
    if (box.closest(".fd-board-stack, .fd-chart-pair, .fd-viz-pair, .fd-viz-spark")) return "inline";
    if (box.closest(".split, .grid-2, .fd-viz-pair")) return "inline";
    var card = box.closest(".card");
    if (card && !card.querySelector("table")) return "inline";
    if (card && card.querySelector("table")) {
      var charts = Array.prototype.slice.call(card.querySelectorAll(".chart-box"));
      if (charts.length <= 1) return "inline";
      /* Chart đầu bổ trợ bảng; chart sau trong cùng card = trùng → modal */
      return charts.indexOf(box) === 0 ? "inline" : "modal";
    }
    return "inline";
  }

  function layoutCompanionChart(box, root) {
    if (!box) return;
    box.classList.remove("fd-chart-parked");
    box.hidden = false;
    box.removeAttribute("aria-hidden");
    box.style.display = "";

    var legend = box.nextElementSibling;
    if (legend && legend.classList && legend.classList.contains("chart-legend")) {
      legend.classList.remove("fd-chart-parked");
      legend.hidden = false;
      legend.removeAttribute("aria-hidden");
    }

    var split = box.closest(".split, .grid-2, .fd-viz-pair");
    if (split) {
      split.classList.add("fd-viz-pair");
      if (split.classList.contains("grid-2") && !split.classList.contains("split")) {
        split.classList.add("split");
      }
      split.hidden = false;
      split.removeAttribute("aria-hidden");
    }

    var card = box.closest(".card");
    var tableWrap = box.closest(".table-wrap");
    /* Chart nằm trong table-wrap → kéo ra dưới bảng thành khối đi kèm */
    if (card && tableWrap && tableWrap.contains(box)) {
      var stack = card.querySelector(":scope > .fd-viz-stack");
      if (!stack) {
        stack = document.createElement("div");
        stack.className = "fd-viz-stack";
        tableWrap.insertAdjacentElement("afterend", stack);
      }
      stack.appendChild(box);
      if (legend && legend.parentNode === tableWrap) stack.appendChild(legend);
      else if (legend && legend.previousElementSibling === box) stack.appendChild(legend);
    }

    box.classList.add("fd-chart-inline");
    if (box.closest(".fd-sim-board") || box.closest(".fd-viz-pair") || box.closest(".fd-viz-spark") || box.closest(".fd-chart-pair") || box.closest(".fd-board-stack")) {
      box.style.height = "";
      box.style.minHeight = "";
      box.querySelectorAll(".chart-host").forEach(function (host) {
        host.style.height = "";
        host.style.minHeight = "";
      });
      return;
    }
    box.style.height = "";
    box.style.minHeight = "280px";
    box.querySelectorAll(".chart-host").forEach(function (host) {
      host.classList.remove("sm");
      host.classList.add("lg");
      host.style.height = "280px";
      host.style.minHeight = "260px";
    });
  }

  function parkOneChart(box, root, i) {
    var block = chartParkUnit(box);
    if (!block) return;
    if (!block.id) block.id = "fd-chart-block-" + i + "-" + Math.random().toString(36).slice(2, 7);
    block.setAttribute("data-fd-chart-block", block.id);
    block.classList.add("fd-chart-parked");
    block.classList.remove("fd-chart-inline");
    block.hidden = true;
    block.setAttribute("aria-hidden", "true");
    var next = box.nextElementSibling;
    if (next && next.classList && next.classList.contains("chart-legend")) {
      next.classList.add("fd-chart-parked");
      next.hidden = true;
      next.setAttribute("aria-hidden", "true");
      next.setAttribute("data-fd-chart-legend-for", block.id);
    }
    var mount = resolveChartMount(block, root);
    var bar = ensureChartToolbar(mount);
    if (!bar || bar.querySelector('[data-fd-open-chart="' + block.id + '"]')) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.setAttribute("data-fd-open-chart", block.id);
    btn.setAttribute("title", chartContextText(block));
    btn.textContent = chartButtonLabel(block);
    bar.appendChild(btn);
  }

  /**
   * Rule mọi màn: số liệu / bảng TRƯỚC → chart sau (bổ trợ).
   * Đảo mọi khối chart đứng trước bảng cùng cấp.
   */
  function isTableHeavyBlock(el) {
    if (!el || !el.querySelector) return false;
    /* Shell tab dọc / nav — không ghép làm nửa cặp table‖chart */
    if (
      el.classList &&
      (el.classList.contains("fd-vtable") ||
        el.classList.contains("fd-vtable__nav") ||
        el.classList.contains("fd-vtable__content") ||
        el.classList.contains("fd-vtable__pane") ||
        el.classList.contains("tabs"))
    ) {
      return false;
    }
    return !!el.querySelector("table.data, table.dd-position, table.dd-impact, .table-wrap table, table.dd-position");
  }

  function isChartHeavyBlock(el) {
    if (!el || !el.querySelector) return false;
    if (
      el.classList &&
      (el.classList.contains("fd-vtable") ||
        el.classList.contains("fd-vtable__nav") ||
        el.classList.contains("fd-vtable__content") ||
        el.classList.contains("fd-vtable__pane") ||
        el.classList.contains("tabs"))
    ) {
      return false;
    }
    if (isTableHeavyBlock(el)) return false;
    /* Cụm nhiều chart (grid-2) — không ghép nguyên khối với một bảng */
    if (
      el.classList &&
      (el.classList.contains("grid-2") ||
        el.classList.contains("fd-flow-stack") ||
        el.classList.contains("fd-chart-pair"))
    ) {
      var multi = el.querySelectorAll(".chart-box, .chart-host");
      if (multi.length > 1) return false;
    }
    return !!(
      el.querySelector(".chart-box, .chart-host, .fd-chart-inline") ||
      (el.classList.contains("grid-2") && el.querySelector(".chart-box, .chart-host"))
    );
  }

  function orderDataBeforeCharts(root) {
    if (!root) return;
    var hosts = root.matches &&
      (root.matches(".panel, [data-fd-support-panel], .fd-mflow__live, main.content, .fd-support-stack")
        ? [root]
        : []);
    root.querySelectorAll(".panel, [data-fd-support-panel], .fd-mflow__live, main.content, .card-b, .split > div").forEach(function (h) {
      hosts.push(h);
    });
    hosts.forEach(function (host) {
      if (!host || (host.closest && host.closest(".fd-sim-board"))) return;
      if (host.classList && host.classList.contains("fd-sim-board")) return;
      var kids = Array.prototype.slice.call(host.children);
      for (var i = 0; i < kids.length; i++) {
        var el = kids[i];
        if (!isChartHeavyBlock(el)) continue;
        for (var j = i + 1; j < kids.length; j++) {
          if (!isTableHeavyBlock(kids[j])) continue;
          /* Chart đứng trước bảng → đưa chart xuống sau bảng */
          host.insertBefore(el, kids[j].nextSibling);
          kids = Array.prototype.slice.call(host.children);
          break;
        }
      }
    });
    /* Trong cùng card: chart-box trước table-wrap */
    root.querySelectorAll(".card, .card-b, .table-wrap").forEach(function (card) {
      var table = card.querySelector(":scope > .table-wrap, :scope > table.data, :scope > table.dd-position, :scope > table");
      if (!table && card.classList.contains("table-wrap")) return;
      if (!table) table = card.querySelector(".table-wrap, table.data, table.dd-position");
      var chart = card.querySelector(":scope > .chart-box, :scope > .fd-viz-stack");
      if (!table || !chart) return;
      if (chart.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING) {
        /* chart trước table */
        var legend = chart.nextElementSibling;
        table.parentNode.insertBefore(chart, table.nextSibling);
        if (legend && legend.classList && legend.classList.contains("chart-legend")) {
          chart.parentNode.insertBefore(legend, chart.nextSibling);
        }
      }
    });
  }

  function alignSupportFlow(root) {
    if (!root) return;
    root.querySelectorAll(".panel, [data-fd-support-panel]").forEach(function (panel) {
      panel.querySelectorAll(":scope > .grid-2").forEach(function (g) {
        if (g.querySelector("table")) return;
        if (g.classList.contains("fd-viz-pair")) return;
        var chartCount = g.querySelectorAll(".chart-box, .chart-host").length;
        /* Chỉ chart: giữ đôi cột — không xếp dọc / không ghép bảng */
        if (chartCount >= 1 && !g.querySelector(".fd-flow-stack__detail, .card-h")) {
          g.classList.add("fd-chart-pair");
          return;
        }
        if (chartCount >= 2) {
          g.classList.add("fd-chart-pair");
          return;
        }
        g.classList.add("fd-flow-stack");
        g.classList.remove("grid-2");
        var cards = Array.prototype.slice.call(g.querySelectorAll(":scope > .card"));
        cards.forEach(function (c, i) {
          if (c.querySelector(".chart-box, .chart-host")) c.classList.add("fd-flow-stack__chart");
          else c.classList.add("fd-flow-stack__detail");
          if (i === 0 && !c.querySelector(".chart-box") && cards[1] && cards[1].querySelector(".chart-box")) {
            g.insertBefore(cards[1], c);
          }
        });
      });
    });
  }

  /**
   * R4 — Table‖chart ưu tiên trái–phải 50/50 (không xếp trên–dưới).
   * Tách chart đang nằm trong .table-wrap / xếp dọc cùng card → .fd-viz-pair.
   */
  function ensureTableChartFiftyFifty(root) {
    if (!root || !root.querySelectorAll) return;

    root.querySelectorAll(".table-wrap").forEach(function (wrap) {
      if (wrap.closest(".fd-viz-pair, .fd-board-stack, .fd-chart-pair")) return;
      var table = wrap.querySelector(
        ":scope > table.data, :scope > table.dd-position, :scope > table.dd-impact, :scope > table"
      );
      var chart = wrap.querySelector(":scope > .chart-box");
      if (!table || !chart || !isRealChart(chart)) return;

      var legend = chart.nextElementSibling;
      if (!(legend && legend.classList && legend.classList.contains("chart-legend"))) legend = null;

      var pair = document.createElement("div");
      pair.className = "split fd-viz-pair";
      pair.setAttribute("data-fd-pair", "table-chart");

      var tableCol = document.createElement("div");
      tableCol.className = "fd-viz-pair__table";
      var chartCol = document.createElement("div");
      chartCol.className = "fd-viz-pair__chart";

      var newWrap = document.createElement("div");
      newWrap.className = "table-wrap";
      newWrap.appendChild(table);
      tableCol.appendChild(newWrap);
      chartCol.appendChild(chart);
      if (legend) chartCol.appendChild(legend);

      pair.appendChild(tableCol);
      pair.appendChild(chartCol);
      wrap.parentNode.insertBefore(pair, wrap);

      if (!wrap.querySelector("table, .chart-box, img, canvas")) {
        wrap.remove();
      }
    });

    /* Sibling: .table-wrap + .chart-box trong cùng card-b */
    root.querySelectorAll(".card-b, .card, .panel, [data-fd-support-panel]").forEach(function (host) {
      if (host.closest && host.closest(".fd-viz-pair, .fd-board-stack")) return;
      var kids = Array.prototype.slice.call(host.children);
      for (var i = 0; i < kids.length - 1; i++) {
        var a = kids[i];
        var b = kids[i + 1];
        if (!a || !b) continue;
        var aTable =
          (a.classList && a.classList.contains("table-wrap") && a.querySelector("table")) ||
          (a.tagName === "TABLE");
        var bChart = b.classList && b.classList.contains("chart-box") && isRealChart(b);
        var aChart = a.classList && a.classList.contains("chart-box") && isRealChart(a);
        var bTable =
          (b.classList && b.classList.contains("table-wrap") && b.querySelector("table")) ||
          (b.tagName === "TABLE");
        if (!(aTable && bChart) && !(aChart && bTable)) continue;

        var pair2 = document.createElement("div");
        pair2.className = "split fd-viz-pair";
        pair2.setAttribute("data-fd-pair", "table-chart");
        host.insertBefore(pair2, a);
        if (aTable && bChart) {
          pair2.appendChild(a);
          pair2.appendChild(b);
        } else {
          pair2.appendChild(b);
          pair2.appendChild(a);
        }
        var leg = pair2.querySelector(".chart-box + .chart-legend");
        if (leg && leg.parentNode === host) pair2.appendChild(leg);
        break;
      }
    });

    pairTableWithCompanionChart(root);
  }

  function isPrimaryDecisionBone(el) {
    if (!el || !el.querySelector) return false;
    if (el.matches && el.matches("[data-fd-sim-panel], .dd-sim, .fd-timebar, .dd-header, .period-bar")) return true;
    if (el.classList && (el.classList.contains("dd-sim") || el.classList.contains("fd-timebar"))) return true;
    /* Position + Focus = xương quyết định — không ghép chart cạnh */
    if (el.querySelector(".fd-primary-focus")) return true;
    if (el.querySelector("table.dd-position--focus")) return true;
    if (
      el.querySelector("table.dd-position") &&
      !el.querySelector(".fd-viz-pair, .fd-board-stack, .cash-trend-panel, table.data")
    ) {
      return true;
    }
    return false;
  }

  /** Bảng + chart bổ trợ cạnh nhau — L1 + modal; ưu tiên 50/50 trước mọi cách trình bày khác */
  function pairTableWithCompanionChart(root) {
    if (!root) return;

    function tryPairInHost(sec) {
      if (!sec || !sec.children) return;
      /* Đã có tab dọc → không ghép thêm pair bên ngoài shell (tránh [vtable|spark]) */
      if (sec.querySelector(":scope > .fd-vtable, :scope > [data-fd-vtable-root]")) return;
      if (sec.querySelector(":scope > .fd-viz-pair, :scope > .split.fd-viz-pair, :scope > .fd-board-stack")) return;
      if (sec.querySelector(".fd-sim-board, .fd-sim-stage")) return;
      var kids = Array.prototype.slice.call(sec.children);
      for (var i = 0; i < kids.length - 1; i++) {
        var a = kids[i];
        var b = kids[i + 1];
        if (!a || !b) continue;
        if (isPrimaryDecisionBone(a) || isPrimaryDecisionBone(b)) continue;
        if (
          (a.classList && a.classList.contains("fd-vtable")) ||
          (b.classList && b.classList.contains("fd-vtable"))
        ) {
          continue;
        }
        if (a.closest && a.closest(".fd-viz-pair, .fd-board-stack, .fd-chart-pair, .fd-vtable")) continue;
        if (b.closest && b.closest(".fd-viz-pair, .fd-board-stack, .fd-chart-pair, .fd-vtable")) continue;

        /* card(table) + fd-flow-stack chỉ 1 chart → bảng|chart */
        if (isTableHeavyBlock(a) && b.classList && b.classList.contains("fd-flow-stack")) {
          var chartCards = [];
          var detailCard = null;
          Array.prototype.forEach.call(b.children, function (c) {
            if (c.querySelector && c.querySelector(".chart-box, .chart-host")) chartCards.push(c);
            else if (c.classList && c.classList.contains("card")) detailCard = c;
          });
          if (chartCards.length === 1) {
            var pairStack = document.createElement("div");
            pairStack.className = "split fd-viz-pair";
            pairStack.setAttribute("data-fd-pair", "table-chart");
            sec.insertBefore(pairStack, a);
            pairStack.appendChild(a);
            pairStack.appendChild(chartCards[0]);
            if (detailCard) sec.insertBefore(detailCard, pairStack.nextSibling);
            b.remove();
          }
          return;
        }
        if (
          (a.classList && (a.classList.contains("grid-2") || a.classList.contains("fd-chart-pair"))) ||
          (b.classList && (b.classList.contains("grid-2") || b.classList.contains("fd-chart-pair")))
        ) {
          continue;
        }
        var tableFirst = isTableHeavyBlock(a) && isChartHeavyBlock(b);
        var chartFirst = isChartHeavyBlock(a) && isTableHeavyBlock(b);
        if (!tableFirst && !chartFirst) continue;
        var pair = document.createElement("div");
        pair.className = "split fd-viz-pair";
        pair.setAttribute("data-fd-pair", "table-chart");
        sec.insertBefore(pair, a);
        if (tableFirst) {
          pair.appendChild(a);
          pair.appendChild(b);
        } else {
          pair.appendChild(b);
          pair.appendChild(a);
        }
        break;
      }
    }

    root.querySelectorAll(".dd-section, .panel, [data-fd-support-panel], .fd-support-lone").forEach(tryPairInHost);
    /* L1: sibling dưới main — bảng chuỗi ‖ section chart keep */
    root.querySelectorAll("main.content, main.content .fd-workspace__main").forEach(tryPairInHost);
    if (root.matches && root.matches("main.content, .dd-section, .panel")) tryPairInHost(root);
  }

  /**
   * Bảng ‖ chart vừa mắt: resize echarts + grid sát mép + bar đều ô.
   * Gọi sau layout modal / đổi tab.
   */
  function polishPairCharts(root) {
    if (!root || !window.echarts) return;
    /* Board: trái 50|phải 50 · modal: bảng cao ≈ 2 chart; L1 E20: hug bảng, chart ~180–220 */
    root.querySelectorAll(".fd-board-stack").forEach(function (board) {
      var tableCol = board.querySelector(".fd-board-stack__table");
      var chartsCol = board.querySelector(".fd-board-stack__charts");
      if (!tableCol || !chartsCol) return;
      var gap = 12;
      var isL1Board =
        !!(board.closest("main.content") && !board.closest(".fd-dialog, dialog"));
      if (isL1Board) {
        /* E20: không ép min 480 / height=avail cho shell bảng ngắn */
        board.style.minHeight = "0";
        board.style.height = "auto";
        tableCol.style.height = "auto";
        tableCol.style.minHeight = "0";
        chartsCol.style.height = "auto";
        chartsCol.style.minHeight = "0";
        chartsCol.style.gap = gap + "px";
        var wrapL1 = tableCol.querySelector(".table-wrap, .card-b, .fd-ig-grid__body");
        if (wrapL1) {
          wrapL1.style.height = "auto";
          wrapL1.style.minHeight = "0";
          wrapL1.style.maxHeight = "none";
          wrapL1.style.flex = "0 0 auto";
          wrapL1.style.overflowX = "auto";
          wrapL1.style.overflowY = "visible";
        }
        var cardsL1 = chartsCol.querySelectorAll(":scope > .card");
        var perL1 = 180;
        cardsL1.forEach(function (card) {
          card.style.flex = "0 0 auto";
          card.style.height = "auto";
          card.style.minHeight = perL1 + "px";
          card.style.maxHeight = "none";
          var host = card.querySelector(".chart-host");
          var box = card.querySelector(".chart-box");
          if (box) {
            box.style.height = perL1 + "px";
            box.style.minHeight = perL1 + "px";
            box.style.width = "100%";
          }
          if (host) {
            host.style.width = "100%";
            host.style.height = perL1 + "px";
            host.style.minHeight = perL1 + "px";
          }
        });
        return;
      }
      var targetH = Math.max(480, Math.min(Math.round((window.innerHeight || 800) * 0.52), 560));
      board.style.minHeight = targetH + "px";
      tableCol.style.height = targetH + "px";
      tableCol.style.minHeight = targetH + "px";
      chartsCol.style.height = targetH + "px";
      chartsCol.style.minHeight = targetH + "px";
      chartsCol.style.gap = gap + "px";

      var tableTitle = tableCol.querySelector(".card-h");
      var tableTitleH = (tableTitle && tableTitle.offsetHeight) || 32;
      var wrap = tableCol.querySelector(".table-wrap, .card-b");
      if (wrap) {
        var wrapH = Math.max(200, targetH - tableTitleH - 4);
        wrap.style.maxHeight = "none";
        wrap.style.height = wrapH + "px";
        wrap.style.flex = "1 1 auto";
        wrap.style.overflow = "auto";
      }

      var cards = chartsCol.querySelectorAll(":scope > .card");
      if (!cards.length) return;
      var per = Math.max(160, Math.floor((targetH - gap * (cards.length - 1)) / cards.length));
      cards.forEach(function (card) {
        card.style.flex = "1 1 0";
        card.style.height = per + "px";
        card.style.minHeight = per + "px";
        card.style.maxHeight = per + "px";
        var host = card.querySelector(".chart-host");
        var box = card.querySelector(".chart-box");
        var legend = card.querySelector(".chart-legend");
        var legendH = legend ? legend.offsetHeight || 22 : 0;
        var titleH = (card.querySelector(".card-h") && card.querySelector(".card-h").offsetHeight) || 28;
        var plotH = Math.max(100, per - titleH - legendH - 14);
        if (box) {
          box.style.height = plotH + "px";
          box.style.minHeight = plotH + "px";
          box.style.width = "100%";
        }
        if (host) {
          host.style.width = "100%";
          host.style.height = plotH + "px";
          host.style.minHeight = plotH + "px";
        }
      });
    });
    /* Cặp chart cạnh nhau: cùng chiều cao + resize đồng bộ */
    root.querySelectorAll(".fd-chart-pair").forEach(function (pair) {
      var H = 220;
      pair.querySelectorAll(".chart-host").forEach(function (host) {
        host.style.width = "100%";
        host.style.maxWidth = "100%";
        host.style.height = H - 20 + "px";
        host.style.minHeight = H - 20 + "px";
        host.style.boxSizing = "border-box";
        var box = host.closest(".chart-box");
        if (box) {
          box.style.width = "100%";
          box.style.height = H + "px";
          box.style.minHeight = H + "px";
          box.style.boxSizing = "border-box";
        }
      });
    });
    var hosts = root.querySelectorAll(
      ".fd-viz-pair .chart-host, .fd-viz-spark .chart-host, .fd-chart-inline .chart-host, .fd-chart-pair .chart-host, .fd-board-stack .chart-host"
    );
    hosts.forEach(function (host) {
      /* Ép host = full width ô lưới trước khi resize canvas */
      host.style.width = "100%";
      host.style.maxWidth = "100%";
      host.style.boxSizing = "border-box";
      if (!host.style.height || host.style.height === "0px") {
        host.style.height = host.classList.contains("sm") ? "96px" : "220px";
      }
      var box = host.closest(".chart-box");
      if (box) {
        box.style.width = "100%";
        box.style.maxWidth = "100%";
        box.style.boxSizing = "border-box";
      }
      var inst = window.echarts.getInstanceByDom(host);
      if (!inst) return;
      try {
        var w = Math.max(host.clientWidth || 0, host.offsetWidth || 0);
        var h = Math.max(host.clientHeight || 0, host.offsetHeight || 0, 200);
        var opt = inst.getOption() || {};
        var series = (opt.series || []).map(function (s) {
          if (!s || s.type !== "bar") return s;
          return Object.assign({}, s, {
            barMaxWidth: null,
            barCategoryGap: "22%",
            barGap: "8%",
          });
        });
        var patch = {
          grid: { left: 4, right: 8, top: 16, bottom: 24, containLabel: true },
          series: series,
        };
        /* Pie: giữ center cân giữa ô */
        if ((opt.series || []).some(function (s) { return s && s.type === "pie"; })) {
          patch = {
            series: (opt.series || []).map(function (s) {
              if (!s || s.type !== "pie") return s;
              return Object.assign({}, s, { center: ["50%", "50%"], radius: s.radius || ["48%", "72%"] });
            }),
          };
        }
        inst.setOption(patch, false);
        if (w > 0) inst.resize({ width: w, height: h });
        else inst.resize();
      } catch (err) {}
    });
    /* Fallback: chart-host ngoài 5 lớp pair ở trên (vd. .card đơn lẻ) — chỉ resize,
       không patch grid/series (giữ nguyên thiết kế riêng của màn). Sửa lỗi chart 0×0
       khi section/tab chứa nó bị display:none lúc echarts.init() lần đầu. */
    root.querySelectorAll(".chart-host").forEach(function (host) {
      if (hosts && Array.prototype.indexOf.call(hosts, host) !== -1) return;
      var inst = window.echarts.getInstanceByDom(host);
      if (!inst) return;
      try {
        var w2 = Math.max(host.clientWidth || 0, host.offsetWidth || 0);
        var h2 = Math.max(host.clientHeight || 0, host.offsetHeight || 0);
        if (w2 > 0 && h2 > 0) inst.resize({ width: w2, height: h2 });
        else inst.resize();
      } catch (err2) {}
    });
    fitVisibleTableRows(root);
  }

  /**
   * Sắp xếp số + chart: đi kèm thì layout đẹp; trùng mới tách modal.
   * Luôn gọi orderDataBeforeCharts trước.
   */
  function parkChartsBehindData(root) {
    if (!root) return;
    orderDataBeforeCharts(root);
    ensureTableChartFiftyFifty(root);
    alignSupportFlow(root);
    applyMoneyCompact(root);
    root.querySelectorAll(".fd-data-region__charts").forEach(function (b) {
      b.remove();
    });
    root.querySelectorAll(".fd-side-h-row").forEach(function (row) {
      var h = row.querySelector("h3");
      if (h && row.parentNode) {
        row.parentNode.insertBefore(h, row);
        row.remove();
      }
    });
    declutterSupportNumbers(root);
    constrainLoneTables(root);
    enableRowOnlyScroll(root);

    var boxes = Array.prototype.slice.call(root.querySelectorAll(".chart-box"));
    boxes.forEach(function (box, i) {
      if (box.getAttribute("data-fd-chart-skip") === "1") return;
      if (chartRelation(box) === "inline") layoutCompanionChart(box, root);
      else parkOneChart(box, root, i);
    });

    root.querySelectorAll(".grid-2").forEach(function (g) {
      var kids = Array.prototype.slice.call(g.children);
      if (
        kids.length &&
        kids.every(function (c) {
          return c.classList.contains("fd-chart-parked") || c.hidden;
        })
      ) {
        g.hidden = true;
        g.setAttribute("aria-hidden", "true");
      }
    });

    setTimeout(function () {
      try {
        window.dispatchEvent(new Event("resize"));
        polishPairCharts(root);
      } catch (err) {}
    }, 100);
    setTimeout(function () {
      try {
        polishPairCharts(root);
      } catch (err2) {}
    }, 320);
  }

  function openChartRegion(btn) {
    var id = btn && btn.getAttribute("data-fd-open-chart");
    if (!id) return;
    var block = document.getElementById(id);
    if (!block) return;
    restoreLiveCharts();
    var marker = document.createComment("fd-chart-home");
    if (block.parentNode) block.parentNode.insertBefore(marker, block);
    liveChartBags.push({ el: block, marker: marker });

    /* Gom legend đã park cùng chart */
    var legend = document.querySelector('[data-fd-chart-legend-for="' + id + '"]');
    if (legend && legend.parentNode) {
      var lMarker = document.createComment("fd-chart-legend-home");
      legend.parentNode.insertBefore(lMarker, legend);
      liveChartBags.push({ el: legend, marker: lMarker });
      legend.classList.remove("fd-chart-parked");
      legend.hidden = false;
      legend.removeAttribute("aria-hidden");
    }

    block.classList.remove("fd-chart-parked");
    block.hidden = false;
    block.removeAttribute("aria-hidden");
    block.style.display = "";
    block.style.height = "";
    block.style.minHeight = "380px";
    block.querySelectorAll(".chart-host").forEach(function (host) {
      host.style.height = "380px";
      host.style.minHeight = "380px";
      host.classList.remove("sm");
      host.classList.add("lg");
    });

    var titleEl = block.querySelector(".card-h, .fd-chart-caption, [aria-label]");
    var title =
      (titleEl && (titleEl.getAttribute("aria-label") || titleEl.textContent || "").trim()) ||
      chartButtonLabel(block) ||
      "Biểu đồ";
    var shell = document.createElement("div");
    shell.className = "fd-mflow fd-mflow--chart";
    var live = document.createElement("div");
    live.className = "fd-mflow__live";
    live.appendChild(block);
    if (legend) live.appendChild(legend);
    shell.appendChild(live);
    openNested(title, shell, "screen");
    var nested = document.getElementById(DIALOG_NESTED_ID);
    if (nested) nested.classList.add("fd-dialog--chart");
    setTimeout(function () {
      try {
        window.dispatchEvent(new Event("resize"));
        if (window.echarts && typeof window.echarts.getInstanceByDom === "function") {
          block.querySelectorAll(".chart-host").forEach(function (host) {
            var inst = window.echarts.getInstanceByDom(host);
            if (inst) inst.resize();
          });
        }
      } catch (err) {}
    }, 100);
  }

  function restoreLiveSupport() {
    restoreLiveCharts();
    restoreFeatureActions();
    if (liveSupportMarker && liveSupportMarker.parentNode && liveSupportNodes.length) {
      liveSupportNodes.forEach(function (n) {
        if (n && n.parentNode !== liveSupportMarker.parentNode) {
          liveSupportMarker.parentNode.insertBefore(n, liveSupportMarker);
        }
      });
      liveSupportMarker.remove();
    } else if (liveSupportWrap && liveSupportMarker && liveSupportMarker.parentNode) {
      /* fallback legacy: một stack chứa hết */
      var kids = Array.prototype.slice.call(liveSupportWrap.childNodes);
      kids.forEach(function (n) {
        liveSupportMarker.parentNode.insertBefore(n, liveSupportMarker);
      });
      liveSupportMarker.remove();
      if (liveSupportWrap.parentNode) liveSupportWrap.remove();
    }
    if (liveSupportShell && liveSupportShell.parentNode) liveSupportShell.remove();
    liveSupportWrap = null;
    liveSupportShell = null;
    liveSupportNodes = [];
    liveSupportMarker = null;
  }

  function openSupport() {
    var section = activeSection();
    if (!section) return;
    restoreLiveSim();
    restoreLiveSupport();
    closeNested();

    var pack = collectSupportPacks(section);
    var panels = pack.panels.filter(function (el) {
      return el && !el.closest("#" + DIALOG_ID) && !el.closest("#" + DIALOG_NESTED_ID);
    });
    if (!panels.length && !(pack.meta && pack.meta.length)) {
      openDetails();
      return;
    }

    var marker = document.createComment("fd-support-home");
    var first = panels[0] || pack.tabsEl || (pack.meta && pack.meta[0]);
    if (first && first.parentNode) first.parentNode.insertBefore(marker, first);

    /*
     * Cấu trúc modal kiểm chứng:
     * 1) Header cố định: meta + tabs (ngoài khung cuộn)
     * 2) Content: khung border + toàn bộ panel + thanh cuộn phải
     */
    var shell = document.createElement("div");
    shell.className = "fd-mflow fd-mflow--support fd-mflow--main";

    var chrome = document.createElement("div");
    chrome.className = "fd-mflow__chrome fd-support-chrome";

    var live = document.createElement("div");
    live.className = "fd-mflow__live";
    live.setAttribute("aria-label", "Nội dung kiểm chứng");

    var dataSlot = document.createElement("div");
    dataSlot.className = "fd-support-stack";

    var moved = [];
    function take(el) {
      if (!el) return;
      el.removeAttribute("hidden");
      el.style.display = "";
      moved.push(el);
      return el;
    }

    (pack.meta || []).forEach(function (el) {
      chrome.appendChild(take(el));
    });

    var tabsEl = pack.tabsEl;
    if (tabsEl && tabsEl.parentNode) {
      /* move existing strip */
    } else if (panels.length > 1) {
      tabsEl = buildSyntheticSupportTabs(panels);
    } else {
      tabsEl = null;
    }
    if (tabsEl && panels.length > 1) {
      ensureTabsCoverPanels(tabsEl, panels);
      chrome.appendChild(take(tabsEl));
    } else if (tabsEl && panels.length <= 1) {
      tabsEl = null;
    }

    panels.forEach(function (el) {
      take(el);
      el.classList.add("panel");
      if (panels.length === 1) el.classList.add("fd-support-lone", "show");
      dataSlot.appendChild(el);
    });

    if (panels.length > 1) {
      syncSupportActiveFromTabs(tabsEl, panels);
      wireSupportDatasetTabs(tabsEl, panels);
    } else if (panels[0]) {
      panels[0].classList.add("show");
      panels[0].hidden = false;
    }

    if (chrome.childNodes.length) shell.appendChild(chrome);
    live.appendChild(dataSlot);
    shell.appendChild(live);

    liveSupportMarker = marker;
    liveSupportWrap = dataSlot;
    liveSupportShell = shell;
    liveSupportNodes = moved;

    /* Chart đi kèm bảng giữ inline; chỉ park chart trùng */
    parkChartsBehindData(dataSlot);
    /* R4 trước R21: chốt cặp 50/50 rồi mới bọc tab dọc (không tách board) */
    ensureTableChartFiftyFifty(dataSlot);
    applyVerticalTableTabs(dataSlot);
    ensureTableChartFiftyFifty(dataSlot);
    enhanceIgGrids(dataSlot);
    alignTableRails(dataSlot);
    constrainLoneTables(dataSlot);
    markBareTableLive(live);
    /* Bảo đảm khối park + board không bị CSS L1 (display:none) nuốt trong modal */
    dataSlot.querySelectorAll("[data-fd-park]").forEach(function (el) {
      if (el.classList && el.classList.contains("fd-dead")) return;
      if (el.getAttribute("data-fd-legacy")) return;
      if (el.getAttribute("aria-hidden") === "true" && el.hasAttribute("hidden")) return;
      el.hidden = false;
      el.removeAttribute("hidden");
      el.style.removeProperty("display");
      el.style.removeProperty("visibility");
      el.style.removeProperty("height");
      el.style.removeProperty("max-height");
    });
    /* Giữ chết các khối legacy — đo width không tính chúng */
    dataSlot.querySelectorAll(".fd-dead, [data-fd-legacy]").forEach(function (el) {
      el.hidden = true;
      el.setAttribute("hidden", "");
      el.setAttribute("aria-hidden", "true");
      el.style.display = "none";
    });
    dataSlot.querySelectorAll(".fd-board-stack .chart-box, .fd-viz-pair .chart-box, .fd-chart-pair .chart-box").forEach(function (box) {
      box.classList.remove("fd-chart-parked");
      box.hidden = false;
      box.removeAttribute("hidden");
      box.removeAttribute("aria-hidden");
      box.style.removeProperty("display");
      var legend = box.nextElementSibling;
      if (legend && legend.classList && legend.classList.contains("chart-legend")) {
        legend.classList.remove("fd-chart-parked");
        legend.hidden = false;
        legend.removeAttribute("hidden");
        legend.removeAttribute("aria-hidden");
      }
    });

    open("Kiểm chứng · số liệu hỗ trợ", shell, pickSupportSize(section, dataSlot), {
      forcePrimary: true,
      keepLive: true,
    });
    refreshDialogFeatureActions(document.getElementById(DIALOG_ID));
    /* Chốt W×H một lần theo max nhu cầu table‖chart; sau đó cố định đến khi đóng */
    refitSupportDialogSize({ force: true, session: true });
    setTimeout(function () {
      try {
        window.dispatchEvent(new Event("resize"));
        fitVisibleTableRows(dataSlot);
        polishPairCharts(dataSlot);
        fitVisibleTableRows(dataSlot);
        relockSupportDialogHeight(document.getElementById(DIALOG_ID));
      } catch (e3) {}
    }, 80);
    setTimeout(function () {
      try {
        fitVisibleTableRows(dataSlot);
        polishPairCharts(dataSlot);
        relockSupportDialogHeight(document.getElementById(DIALOG_ID));
      } catch (e4) {}
    }, 280);
  }

  function collect(section, selectors) {
    if (!section) return null;
    var nodes = [];
    selectors.forEach(function (sel) {
      section.querySelectorAll(sel).forEach(function (el) {
        if (el.closest("." + TOOLBAR_CLASS)) return;
        if (el.closest("#" + DIALOG_ID)) return;
        nodes.push(el);
      });
    });
    if (!nodes.length) return null;
    var wrap = document.createElement("div");
    wrap.className = "fd-dialog__stack";
    nodes.forEach(function (el) {
      var clone = el.cloneNode(true);
      clone.hidden = false;
      clone.removeAttribute("hidden");
      clone.removeAttribute("aria-hidden");
      clone.style.display = "";
      clone.querySelectorAll("[hidden], [aria-hidden='true']").forEach(function (c) {
        c.hidden = false;
        c.removeAttribute("hidden");
        c.removeAttribute("aria-hidden");
      });
      wrap.appendChild(clone);
    });
    return wrap;
  }

  function openContext() {
    var section = activeSection();
    var node =
      collect(section, [".di-ctx", ".di-home-brief", "#di-home-brief"]) ||
      document.createElement("div");
    if (!node.childNodes.length) {
      node.innerHTML =
        "<p>Trạng thái DN · mức tin cậy · căn cứ minh họa được lấy từ hồ sơ hỗ trợ quyết định.</p>" +
        '<p><a href="#OBSERVE-00">Mở hồ sơ hỗ trợ quyết định</a></p>';
    }
    open("Độ tin cậy & ngữ cảnh quyết định", node, "md");
  }

  function openDetails() {
    var section = activeSection();
    var node = collect(section, [
      ".vn-detail-fold",
      ".vn-detail-fold__body",
      ".apar-evidence",
      ".home-ops-details",
      "details.legacy-disclose",
      "details.vx-disclose",
      ".dd-position",
      "#panel-covenant",
      "#panel-zscore",
    ]);
    if (!node) {
      node = collect(section, [
        "main > .card:not(.dd-section):not(.dd-sim)",
        "main .table-wrap",
        "main .chart-host",
      ]);
    }
    if (!node) {
      node = document.createElement("div");
      node.innerHTML = "<p>Không có bảng/biểu đồ phụ trên màn này — nội dung quyết định đã nằm trên màn chính.</p>";
    }
    var shell = document.createElement("div");
    shell.className = "fd-mflow";
    shell.appendChild(node);
    var detailSize =
      shell.querySelector(".fd-board-stack, .fd-viz-pair, .chart-host") ? "screen" : "lg";
    open("Chi tiết số liệu hỗ trợ", shell, detailSize);
  }

  function openExplain(title, bodyHtmlOrNode) {
    /* Không gắn focusStrip; Đóng chỉ ở thanh nút modal — không nhét thêm trong body */
    var shell = document.createElement("div");
    shell.className = "fd-mflow fd-mflow--explain";
    var block = document.createElement("div");
    block.className = "fd-mflow__body-block";
    if (typeof bodyHtmlOrNode === "string") block.innerHTML = bodyHtmlOrNode || "";
    else if (bodyHtmlOrNode && bodyHtmlOrNode.nodeType) block.appendChild(bodyHtmlOrNode);
    shell.appendChild(block);
    open(title || "Giải thích", shell, "md", { forcePrimary: true });
  }

  /** Clone template #UI-EXPLAIN → modal Explain (Focus Pattern). Không nhảy L1. */
  function buildExplainFromTemplate(opts) {
    opts = opts || {};
    var tpl =
      document.querySelector("#UI-EXPLAIN [data-fd-explain-template]") ||
      document.querySelector("#UI-EXPLAIN .drawer-demo");
    if (!tpl) return null;
    var clone = tpl.cloneNode(true);
    clone.removeAttribute("data-fd-explain-template");
    clone.querySelectorAll("button.btn-ghost").forEach(function (b) {
      b.remove();
    });
    var h2 = clone.querySelector("h2");
    var titleFromTpl = h2 ? (h2.textContent || "").replace(/\s+/g, " ").trim() : "";
    if (h2) h2.remove();
    /* Hash sang màn khác = data-fd-leave (đóng modal rồi đổi hash) — không spam L1 khi đang đọc */
    clone.querySelectorAll('a[href^="#"]').forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("?")[0];
      if (!href || href === "#" || /UI-EXPLAIN/i.test(href)) {
        a.remove();
        return;
      }
      a.removeAttribute("href");
      a.setAttribute("type", "button");
      a.setAttribute("role", "button");
      a.setAttribute("data-fd-leave", href);
      if (!/\bbtn\b/.test(a.className)) a.className = (a.className ? a.className + " " : "") + "btn";
    });
    var note = document.createElement("p");
    note.className = "fd-dialog__hint";
    note.textContent =
      "Minh họa cách đọc chỉ số — không phải bằng chứng phê duyệt. Sang màn khác: menu trái hoặc nút bên dưới.";
    clone.appendChild(note);
    return { node: clone, titleFromTpl: titleFromTpl };
  }

  function openUiExplain(opts) {
    opts = opts || {};
    var title = opts.title || "";
    var pack = buildExplainFromTemplate(opts);
    if (pack) {
      if (!title) title = pack.titleFromTpl || "Giải thích chỉ số";
      openExplain(title, pack.node);
      return;
    }
    var card = opts.fromEl && opts.fromEl.closest(".radar-lamp, .card, .kpi, .dd-position, tr");
    if (card) {
      var h = card.querySelector("h3, .lbl, .code, th, td");
      var p = card.querySelector("p");
      if (!title && h) title = "Giải thích: " + (h.textContent || "").replace(/\s+/g, " ").trim();
      openExplain(
        title || "Giải thích chỉ số",
        (p ? "<p>" + p.textContent + "</p>" : "") +
          "<p class='fd-dialog__hint'>Nguồn và công thức đầy đủ nằm trong hồ sơ hỗ trợ / màn phân tích liên quan.</p>"
      );
      return;
    }
    openExplain(
      title || "Giải thích chỉ số",
      "<p>Chỉ số minh họa — dùng để hỗ trợ suy nghĩ, chưa phải bằng chứng phê duyệt.</p>" +
        "<p class='fd-dialog__hint'>Mở từ KPI / bảng vị thế để gắn ngữ cảnh chỉ số đang xem.</p>"
    );
  }

  function titleFromExplainTrigger(el) {
    if (!el) return "";
    var t = (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
    t = t.replace(/^\?\s*/, "");
    if (!t || /^giải thích chỉ số$/i.test(t)) return "";
    if (/^giải thích/i.test(t)) return t;
    return "Giải thích: " + t;
  }

  function restoreHashAfterOverlay(id) {
    var back =
      (typeof window !== "undefined" && window.lastMainScreenId) ||
      (document.querySelector("section.screen-section.active") || {}).id ||
      "HOME-00";
    if (back === id) back = "HOME-00";
    var next = "#" + back;
    if ((location.hash || "") === next) return;
    try {
      history.replaceState(null, "", next);
    } catch (err) {
      location.hash = next;
    }
  }

  function openSources() {
    var section = activeSection();
    var node = collect(section, [
      ".ri-meta-row",
      ".legacy-disclose",
      "[data-legacy-reason]",
      ".cx-shell",
      ".ri-disclaimer",
    ]);
    if (!node) {
      node = document.createElement("div");
      node.innerHTML =
        "<p>Kỳ tham chiếu đang gắn trên thanh trên cùng. Chi tiết nguồn nằm trong hồ sơ minh họa.</p>" +
        '<p><a href="#MAIN-DATA-01">Theo dõi nguồn tín hiệu</a></p>';
    }
    open("Nguồn & thời điểm số liệu", node, "md");
  }

  function openImpact() {
    var section = activeSection();
    var node = collect(section, [
      ".px-impact",
      "[id$='-impact-explain']",
      ".biz-read--compact",
      ".ix-panel .biz-read",
    ]);
    if (!node) {
      node = document.createElement("div");
      node.innerHTML = "<p>Chỉnh giả định trên màn — bảng Before/After (nếu có) là kết quả chính. Bài giải thích dài mở tại đây khi có.</p>";
    }
    open("Ảnh hưởng dự kiến (mô phỏng)", node, "lg");
  }

  function openHomeOps() {
    var section = activeSection();
    var node = collect(section, [
      "#home-ops-illustration .home-ops-details__body",
      ".radar-block",
      ".g0-card",
      ".home-rails",
      ".pulse-block",
      ".ri-hero",
    ]);
    if (!node) {
      node = document.createElement("div");
      node.innerHTML = "<p>Không có chi tiết vận hành trên màn này.</p>";
    }
    open("Chi tiết vận hành (minh họa)", node, "lg");
  }

  function openArFocus(kind) {
    var section = document.getElementById("MAIN-APAR-01") || activeSection();
    var title = "Chi tiết công nợ";
    var why = "";
    var selectors = [];

    if (kind === "overdue") {
      title = "Vì sao tỷ lệ quá hạn 45%?";
      why =
        "<p class='fd-ar-why'><strong>Ý nghĩa:</strong> quá hạn tăng mạnh 2 kỳ gần (khoảng 30%→45%) vì vài khoản lớn mới trễ hạn — không phải cả danh mục cùng xấu. Ưu tiên siết: <strong>Demo Vận tải A</strong> và <strong>Demo Công nợ B</strong>.</p>";
      selectors = ["#apar01-card-aging"];
    } else if (kind === "top5") {
      title = "Top 5 khách chiếm 63% phải thu — ai?";
      why =
        "<p class='fd-ar-why'><strong>Ý nghĩa:</strong> gần 2/3 tiền phải thu nằm ở 5 khách. Trong đó có khách đang quá hạn / vượt hạn mức — siết thu hoặc siết hạn mức trước khi xin vay thêm.</p>";
      selectors = ["#apar01-card-top5"];
    } else if (kind === "dso") {
      title = "Ngày thu trung bình (DSO) 37 ngày nghĩa là gì?";
      why =
        "<p class='fd-ar-why'><strong>Ý nghĩa:</strong> trung bình toàn danh mục, tiền về sau khoảng 37 ngày (ngưỡng ≤ 35). Xu hướng dài hạn vẫn tốt dần (44→37), nhưng kỳ này hơi lệch ngưỡng — cần đọc cùng tỷ lệ quá hạn, không đọc một mình.</p>";
      selectors = ["#apar01-card-trend"];
    } else if (kind === "total") {
      title = "Tổng phải thu 28,45 tỷ nghĩa là gì?";
      why =
        "<p class='fd-ar-why'><strong>Ý nghĩa:</strong> quy mô phải thu tăng +2,7% so tháng trước — không phải thiếu doanh số. Vấn đề là <strong>chất lượng thu tiền</strong> (quá hạn cao + tập trung top 5).</p>";
      selectors = ["#apar01-card-top5"];
    } else if (kind === "paradox") {
      title = "Vì sao quá hạn 45% trong khi DSO vẫn ổn hơn?";
      why =
        "<p class='fd-ar-why'><strong>Ý nghĩa:</strong> DSO đo ngày thu <em>trung bình cả danh mục</em> — đang tốt dần. " +
        "Tỷ lệ quá hạn đo phần nợ đã trễ — bị kéo lên bởi <em>vài HĐ lớn mới quá hạn</em>. " +
        "Hai chỉ số không mâu thuẫn: phần lớn khách vẫn trả đúng, nhưng vài khoản lớn đang kẹt tiền.</p>";
      selectors = ["#apar01-card-trend", "#apar01-card-aging"];
    } else if (kind === "aging") {
      title = "Khách / hợp đồng cần siết thu trước";
      why =
        "<p class='fd-ar-why'><strong>Ý nghĩa bảng dưới:</strong> danh sách HĐ theo số ngày quá hạn. " +
        "Ưu tiên thu nhóm <strong>61–90</strong> và <strong>&gt;90 ngày</strong> — thường là các khoản kéo tỷ lệ quá hạn lên 45%.</p>";
      selectors = ["#apar01-card-aging"];
    } else {
      why = "<p class='fd-ar-why'>Chi tiết minh họa công nợ.</p>";
      selectors = ["#apar01-evidence"];
    }

    var dataWrap = document.createElement("div");
    dataWrap.className = "fd-ar-focus";
    dataWrap.innerHTML = why;
    var node = collect(section, selectors);
    if (node) dataWrap.appendChild(node);
    else {
      var fallback = document.createElement("p");
      fallback.textContent = "Không tìm thấy bảng chi tiết — mở lại spa.html sau khi hard-refresh.";
      dataWrap.appendChild(fallback);
    }
    var foot = document.createElement("div");
    foot.className = "fd-dialog__footer";
    foot.innerHTML =
      '<button type="button" class="fd-modal-btn" data-fd-stay>Ở lại màn công nợ</button>' +
      (kind === "overdue" || kind === "aging"
        ? '<button type="button" class="btn btn-primary" data-fd-ar-focus="top5">Xem thêm Top 5</button>'
        : "") +
      (kind === "paradox"
        ? '<button type="button" class="btn btn-primary" data-fd-ar-focus="aging">Xem khách quá hạn</button>'
        : "");
    dataWrap.appendChild(foot);

    var shell = document.createElement("div");
    shell.className = "fd-mflow";
    shell.appendChild(dataWrap);

    var inModal = primaryIsOpen();
    if (inModal && kind) {
      openNested(title, shell, "screen");
    } else {
      open(title, shell, "screen", { forcePrimary: true });
    }
  }

  function bindArFocus() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-fd-ar-focus]");
      if (!btn) return;
      e.preventDefault();
      openArFocus(btn.getAttribute("data-fd-ar-focus"));
    });
  }

  var ACTION_WHY = {
    "MAIN-CF-02": "Cùng câu hỏi tiền có đủ không — nhìn thêm chuỗi 13 tuần tới, không rời mục tiêu thanh khoản hiện tại.",
    "MAIN-CF-01": "Quay lại số dư / tiền khả dụng hiện tại để đối chiếu với giả định vừa xem.",
    "MAIN-APAR-01": "Tiền về chậm thường nằm ở công nợ khách — xem aging trước khi kết luận thiếu tiền.",
    "MAIN-APAR-02": "Chi sắp tới có thể dồn lịch phải trả — đối chiếu trước khi quyết vay thêm.",
    "MAIN-CFO-02": "Trước khi xin hạn mức: kiểm tra cam kết vay / dư địa còn bao nhiêu.",
    "MAIN-CFO-04": "Thử giả định (thu chậm / vay thêm) rồi xem Before/After — vẫn trong ngữ cảnh quyết định hiện tại.",
    "MAIN-CFO-05": "Huy động & hạn mức — chỉ mở khi đã rõ gap tiền và cam kết vay.",
    "MAIN-DATA-03": "Làm mới sao kê ngân hàng nếu số dư đang dùng đã cũ.",
    "HOME-00": "Nhìn lại toàn cảnh DN — ưu tiên việc nào trước.",
    "OBSERVE-00": "Hồ sơ hỗ trợ quyết định (độ tin cậy · căn cứ) — không phê duyệt.",
  };

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function screenQuestion(section) {
    if (!section) return "";
    var h1 = section.querySelector(".dd-header h1, .page-title h1");
    return (h1 && h1.textContent && h1.textContent.trim()) || section.id || "";
  }

  function openActionPeek(href, label) {
    var targetId = String(href || "").replace(/^#/, "").split("?")[0];
    if (!targetId) return;
    var current = activeSection();
    var currentQ = screenQuestion(current);
    var why = ACTION_WHY[targetId] || "Nội dung liên quan nằm ở menu trái — không nhảy màn từ hàng nút.";
    var peek = document.createElement("div");
    peek.className = "fd-action-peek";
    peek.innerHTML =
      '<p class="fd-dialog__stay"><strong>Bạn vẫn ở màn hiện tại.</strong> ' +
      (currentQ ? "Đang làm: <em>" + escapeHtml(currentQ) + "</em>." : "") +
      "</p>" +
      "<p>" +
      escapeHtml(why) +
      "</p>" +
      "<p class='fd-dialog__hint'>Muốn sang màn khác: chọn trên <strong>menu trái</strong>. Hàng nút chỉ mở tính năng của màn này.</p>" +
      '<div class="fd-dialog__footer"><button type="button" class="fd-modal-btn" data-fd-stay>Đóng</button></div>';
    open(label || "Gợi ý — không rời màn", peek, "sm");
  }

  function bindActionStay() {
    document.addEventListener(
      "click",
      function (e) {
        if (!document.body.classList.contains("fd-product")) return;
        /* Chặn mọi link hash trong hàng nút L1 / focus / toolbar sim — không chuyển màn */
        /* R5: L1 btn hash-jump → peek; hub packs / explicit data-fd-nav được phép */
        var a = e.target.closest(
          ".fd-top-actions a[href^='#'], .fd-primary-focus__actions a[href^='#'], .fd-hero__zone--actions a[href^='#'], [data-fd-dialog-actions] a[href^='#'], main.content a.btn[href^='#MAIN-'], main.content a.btn[href^='#UI-']"
        );
        if (!a) return;
        if (a.getAttribute("data-fd-nav") === "1") return;
        if (a.closest(".hub-pack, [data-fd-park], .fd-dialog, dialog")) return;
        var href = a.getAttribute("href") || "";
        var targetId = href.replace(/^#/, "").split("?")[0];
        var cur = (location.hash || "#HOME-00").replace(/^#/, "").split("?")[0];
        if (!targetId || targetId === cur) return;
        e.preventDefault();
        e.stopPropagation();
        openActionPeek(href, (a.textContent || "").trim());
      },
      true
    );
  }

  function openHowTo() {
    var isHome = (activeSection() || {}).id === "HOME-00";
    var html = isHome
      ? "<ol class='fd-dialog__howto'>" +
        "<li><strong>Câu hỏi &amp; số ưu tiên</strong> trên đầu.</li>" +
        "<li><strong>Bảng vị thế</strong> — Giá trị · Ngưỡng · Khoảng lệch · Trạng thái.</li>" +
        "<li><strong>Nút</strong> khi cần đào sâu (không phải học layout mới).</li>" +
        "</ol>" +
        "<p class='fd-dialog__hint'>HOME = theo dõi. Modal = cùng cách đọc.</p>"
      : "<ol class='fd-dialog__howto'>" +
        "<li><strong>Đọc L1</strong> — câu hỏi → nút → bảng vị thế (đo được).</li>" +
        "<li><strong>Mô phỏng</strong> — giả định → Trước/Sau/Thay đổi → kiểm chứng.</li>" +
        "<li><strong>Kiểm chứng</strong> — số hỗ trợ; không thay số đo trên L1.</li>" +
        "<li><strong>Nguồn / hướng dẫn</strong> — khi cần hiểu thêm.</li>" +
        "</ol>" +
        "<p class='fd-dialog__hint'>Số giả định không phải số đã chốt.</p>";
    openExplain("Cách dùng màn này", html);
  }

  function toolbarHtml(sectionId) {
    /* Compact: one “Thêm” opens secondary tools — don’t compete with Focus */
    if (sectionId === "HOME-00") {
      return (
        '<button type="button" class="fd-modal-btn fd-modal-btn--more" data-fd-modal="more-tools">Nguồn dữ liệu</button>' +
        '<button type="button" class="fd-modal-btn fd-modal-btn--ghost" data-fd-modal="howto">Cách dùng</button>'
      );
    }
    return (
      '<button type="button" class="fd-modal-btn fd-modal-btn--more" data-fd-modal="more-tools">Nguồn dữ liệu</button>' +
      '<button type="button" class="fd-modal-btn fd-modal-btn--ghost" data-fd-modal="howto">Cách dùng</button>'
    );
  }

  function openMoreTools() {
    open(
      "Thông tin phụ",
      "<p class='fd-dialog__hint'>Các mục này không phải điểm quyết định chính — mở khi cần kiểm chứng.</p>" +
        "<div class='fd-dialog__footer'>" +
        '<button type="button" class="btn" data-fd-modal="context">Độ tin cậy</button>' +
        '<button type="button" class="btn" data-fd-modal="sources">Nguồn số liệu</button>' +
        '<button type="button" class="btn" data-fd-modal="details">Chi tiết bảng / biểu đồ</button>' +
        '<button type="button" class="btn" data-fd-modal="impact">Ảnh hưởng mô phỏng</button>' +
        "</div>",
      "md"
    );
  }

  function openMoreNext() {
    open(
      "Gợi ý liên quan (vẫn ở màn này)",
      "<p class='fd-ar-why'><strong>Điểm Focus hiện tại:</strong> DSO / thu khách đang là rủi ro lớn nhất. Siết thu trên màn này trước.</p>" +
        "<p class='fd-dialog__hint'>Màn liên quan (công nợ NCC, cam kết vay, đáy tiền) nằm ở <strong>menu trái</strong> — không nhảy từ hàng nút.</p>" +
        '<div class="fd-dialog__footer"><button type="button" class="fd-modal-btn" data-fd-stay>Đóng</button></div>',
      "sm"
    );
  }

  function openMoreHome() {
    open(
      "Gợi ý liên quan (vẫn ở màn này)",
      "<p class='fd-ar-why'><strong>Điểm Focus hiện tại:</strong> Vốn đang kẹt ở công nợ khách quá hạn 45%. Đọc bảng vị thế trên màn này trước.</p>" +
        "<p class='fd-dialog__hint'>Muốn đào sâu màn khác: chọn trên <strong>menu trái</strong>.</p>" +
        '<div class="fd-dialog__footer"><button type="button" class="fd-modal-btn" data-fd-stay>Đóng</button></div>',
      "sm"
    );
  }

  function openMoreCfo02() {
    open(
      "Gợi ý liên quan (vẫn ở màn này)",
      "<p class='fd-ar-why'><strong>Điểm Focus hiện tại:</strong> DSCR headroom 8% đang thu hẹp. Thử phương án trên màn này trước khi xin hạn mức.</p>" +
        "<div class='fd-dialog__footer'>" +
        '<button type="button" class="btn" data-fd-explain-z>Giải thích chỉ số Z″</button>' +
        '<button type="button" class="btn" data-fd-modal="impact">Ảnh hưởng mô phỏng</button>' +
        '<button type="button" class="fd-modal-btn" data-fd-stay>Đóng</button>' +
        "</div>",
      "md"
    );
  }

  function openMoreApar02() {
    open(
      "Gợi ý liên quan (vẫn ở màn này)",
      "<p class='fd-ar-why'><strong>Điểm Focus hiện tại:</strong> 890 triệu đến hạn 7 ngày — khớp tiền / kéo lịch trên màn này trước.</p>" +
        "<p class='fd-dialog__hint'>Màn thu khách hay AP chi tiết: chọn trên <strong>menu trái</strong>.</p>" +
        '<div class="fd-dialog__footer"><button type="button" class="fd-modal-btn" data-fd-stay>Đóng</button></div>',
      "sm"
    );
  }

  function openMoreCfo05() {
    open(
      "Gợi ý liên quan (vẫn ở màn này)",
      "<p class='fd-ar-why'><strong>Điểm Focus hiện tại:</strong> Trần VB-11 còn rộng nhưng không phải hạn mức DN. Thử / đọc số trên màn này trước.</p>" +
        "<p class='fd-dialog__hint'>Covenant hay tham số TCTD: chọn trên <strong>menu trái</strong>.</p>" +
        '<div class="fd-dialog__footer"><button type="button" class="fd-modal-btn" data-fd-stay>Đóng</button></div>',
      "sm"
    );
  }

  function bindExplainLinks() {
    document.addEventListener("click", function (e) {
      var zBtn = e.target.closest("[data-fd-explain-z]");
      if (zBtn) {
        e.preventDefault();
        openExplain(
          "Giải thích chỉ số Z″",
          "<p><strong>Z″ (Altman #256)</strong> đo mức độ distress kế toán cho DN chưa niêm yết (X4 dùng sổ sách, không dùng vốn hóa thị trường).</p>" +
            "<ul><li>≥ 2,9: vùng an toàn</li><li>1,8 – 2,9: cảnh báo</li><li>&lt; 1,8: nguy hiểm</li></ul>" +
            "<p class='fd-dialog__hint'>Z″ ≠ phá sản pháp lý. Nợ quá hạn &gt;3 tháng là lớp cảnh báo cứng riêng.</p>"
        );
        return;
      }
      var openBtn = e.target.closest("[data-fd-open-explain]");
      if (openBtn) {
        e.preventDefault();
        openUiExplain({ title: titleFromExplainTrigger(openBtn), fromEl: openBtn });
        return;
      }
      var a = e.target.closest('a[href="#UI-EXPLAIN"], a[href*="UI-EXPLAIN"]');
      if (!a) return;
      if (a.closest(".sidebar")) return;
      e.preventDefault();
      e.stopPropagation();
      openUiExplain({ title: titleFromExplainTrigger(a), fromEl: a });
    });

    window.addEventListener("fd-overlay-hash", function (ev) {
      var id = ev && ev.detail && ev.detail.id;
      if (id === "UI-EXPLAIN") {
        restoreHashAfterOverlay(id);
        openUiExplain({});
        return;
      }
      /* chrome demo (PERIOD-BAR / OBSERVE): không full-screen — quay hash về màn đang làm */
      if (id === "UI-PERIOD-BAR" || id === "OBSERVE-00") {
        restoreHashAfterOverlay(id);
      }
    });
  }

  function stripScatteredButtons(section) {
    if (!section) return;
    var role = section.getAttribute("data-dd-role") || "";
    /* Setting / Intake / Defer: giữ CTA Lưu·Áp dụng·Hủy / nạp — không strip như Decision */
    if (/setting|intake|defer|explore/.test(role) || /^(SET-|MAIN-DATA-|MAIN-GOV-|MAIN-FORM-)/.test(section.id || "")) {
      return;
    }
    section.querySelectorAll(":scope > main > .btn-row, :scope > main > .page-title > .btn-row").forEach(function (row) {
      row.setAttribute("data-fd-scattered", "1");
      row.hidden = true;
    });
    section.querySelectorAll(".radar-banner a.btn").forEach(function (btn) {
      btn.hidden = true;
    });
    /* Remove “back to HOME / ưu tiên rủi ro” dead-ends outside dd-actions */
    section.querySelectorAll('a.btn[href="#HOME-00"], a.btn[href^="#HOME-00#"]').forEach(function (a) {
      if (a.closest(".dd-actions") || a.closest(".sidebar")) return;
      var t = (a.textContent || "").toLowerCase();
      if (t.indexOf("ưu tiên") !== -1 || t.indexOf("←") !== -1 || t.indexOf("tình hình") !== -1) {
        a.hidden = true;
      }
    });
  }

  /**
   * R20 — Panel border chỉ khi màn lớn cần chia nhiều vùng dữ liệu
   * (table‖chart · table · khối nút chức năng…) để dễ nhìn.
   * Đã chia (`.fd-vtable` / modal live) → không thêm khung.
   * L1: gắn `.fd-l1-board` khi ≥2 vùng keep khác loại, hoặc 1 pair lone.
   */
  function ensureL1BoardPanels(section) {
    if (!section || !section.querySelectorAll) return;
    var main = section.querySelector("main.content") || section.querySelector("main");
    if (!main) return;

    function regionKind(el) {
      if (!el || el.nodeType !== 1) return "";
      if (el.matches(".fd-viz-pair, .split.fd-viz-pair, .fd-board-stack, .grid-2.fd-table-chart, .grid-2.fd-viz-pair"))
        return "table-chart";
      if (el.querySelector && el.querySelector("table.data, table.dd-position, table.dd-impact")) return "table";
      if (el.matches(".fd-top-actions, .btn-row, [data-fd-feature-actions], .fd-primary-focus__actions"))
        return "actions";
      if (el.matches(".kpis, .fd-hero, .dd-section")) return "block";
      return "";
    }

    var keepKids = Array.prototype.slice.call(main.children).filter(function (el) {
      if (el.closest && el.closest(".fd-vtable")) return false;
      if (el.hasAttribute("hidden") || el.getAttribute("aria-hidden") === "true") return false;
      if (el.matches(".fd-flow, .fd-timebar, [data-fd-timebar], .tabs, .dd-header, .page-title")) return false;
      return !!regionKind(el) || !!(el.querySelector && el.querySelector(".fd-viz-pair, table.data, .btn-row"));
    });
    var kinds = {};
    keepKids.forEach(function (el) {
      var k = regionKind(el) || "block";
      kinds[k] = (kinds[k] || 0) + 1;
    });
    var kindCount = Object.keys(kinds).length;
    var needPanels = keepKids.length >= 2 && kindCount >= 1;

    main
      .querySelectorAll(
        ".fd-viz-pair, .split.fd-viz-pair, .fd-board-stack, .grid-2.fd-table-chart, .grid-2.fd-viz-pair"
      )
      .forEach(function (pair) {
        if (pair.closest(".fd-dialog, [data-fd-sim-panel], .dd-sim, [data-fd-park='evidence']")) return;
        if (pair.closest("[hidden], .fd-dead")) return;
        /* R20: nav|content đã chia — không gắn board / gỡ nếu còn sót */
        if (pair.closest(".fd-vtable")) {
          pair.classList.remove("fd-l1-board");
          var nest = pair.closest(".dd-section.fd-l1-board, .fd-l1-board");
          if (nest && nest !== pair && nest.closest && nest.closest(".fd-vtable")) {
            nest.classList.remove("fd-l1-board");
            nest.classList.add("fd-l1-board--in-vtable");
          }
          return;
        }
        /* Một pair lone trên L1 vẫn 1 khung; nhiều vùng → khung từng khối */
        var lonePair = keepKids.length <= 1;
        if (!needPanels && !lonePair) {
          pair.classList.remove("fd-l1-board");
          return;
        }
        var host = pair.closest(".dd-section");
        if (host && host.parentNode === main) {
          host.classList.add("fd-l1-board");
          pair.classList.add("fd-l1-board__inner");
        } else if (!pair.classList.contains("fd-l1-board")) {
          pair.classList.add("fd-l1-board");
        }
      });
  }

  function declutterSection(section) {
    if (!section) return;
    section.querySelectorAll(".vn-frame-note").forEach(function (el) {
      el.remove();
    });
    if (section.id === "HOME-00") {
      /* ops → park via applyMainBonePark (không hidden cứng — cần vào modal) */
      var brief = section.querySelector("#di-home-brief");
      if (brief) {
        brief.hidden = true;
        brief.setAttribute("aria-hidden", "true");
      }
      var px = section.querySelector("#px-home-product");
      if (px) {
        px.hidden = true;
        px.setAttribute("aria-hidden", "true");
      }
      var journey = section.querySelector("#di-decision-journey");
      if (journey) {
        journey.hidden = true;
        journey.setAttribute("aria-hidden", "true");
      }
    }
    applyMainBonePark(section);
    stripScatteredButtons(section);

    var role = section.getAttribute("data-dd-role") || "";
    var isDecision =
      /decision|rehearsal|drill/.test(role) || section.id === "HOME-00";
    if (isDecision) {
      /* R17 Decision: H1 → Vùng 1 → Vùng 2 timebar → Position → Focus */
      ensureCfoFlow(section);
      ensureTopActions(section);
      ensureTimebarRow2(section);
      ensureTopActions(section);
      normalizePositionTables(section);
      section.querySelectorAll("[data-fd-sim-panel]").forEach(normalizeSimPanel);
      ensureL1BoardPanels(section);
      applyVerticalTableTabs(section);
      ensureL1BoardPanels(section);
      forceL1SurfaceVisible(section);
      scheduleFitContainers(section);
      return;
    }

    /* Setting / Intake / Defer — parity role, không copy Decision bone */
    ensureSecondaryParity(section);
    scheduleFitContainers(section);
  }

  /**
   * PARITY-PHỤ: xương theo role (R10 — không gắn Position/Sim giả).
   * Setting: H1 · ctx · form Cell · banner · CTA Lưu/Áp dụng/Hủy
   * Intake: H1 · hub/bảng · CTA nạp
   * Defer: banner + 1–2 CTA menu trái
   */
  function ensureSecondaryParity(section) {
    if (!section) return;
    var role = section.getAttribute("data-dd-role") || "";
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;

    /* Đảm bảo H1 trong dd-header */
    var h1 = main.querySelector("h1");
    if (!h1) {
      var pt = main.querySelector(".page-title h1, .page-title");
      if (pt) {
        var hdr0 = document.createElement("header");
        hdr0.className = "dd-header";
        hdr0.setAttribute("data-fd-l1", "keep");
        var title =
          (pt.matches && pt.matches("h1") ? pt : pt.querySelector("h1")) || pt;
        var q = document.createElement("h1");
        q.textContent = (title.textContent || "").replace(/\s+/g, " ").trim() || section.id;
        hdr0.appendChild(q);
        main.insertBefore(hdr0, main.firstChild);
        if (pt.classList && pt.classList.contains("page-title")) {
          pt.hidden = true;
        }
      }
    }

    /* CTA setting: đổi btn-row → fd-setting-actions */
    if (role === "setting" || /^SET-|^MAIN-FORM-/.test(section.id || "")) {
      /* W-P1: purge meta lặp + cụm hash L1 (R5 = menu trái) */
      main.querySelectorAll(":scope > .ri-meta-row").forEach(function (meta) {
        meta.remove();
      });
      main.querySelectorAll(
        ":scope > .btn-row a[href^='#'], :scope > .fd-setting-actions a[href^='#'], :scope > .radar-banner a[href^='#']"
      ).forEach(function (a) {
        a.remove();
      });
      var row =
        main.querySelector(":scope > .fd-setting-actions") ||
        main.querySelector(":scope > .btn-row");
      if (row) {
        row.classList.add("fd-setting-actions", "btn-row");
        row.setAttribute("role", "toolbar");
        row.setAttribute("aria-label", "Hành động cài đặt");
        row.setAttribute("data-fd-l1", "keep");
        row.hidden = false;
        row.removeAttribute("hidden");
        row.removeAttribute("data-fd-scattered");
        var hasSave = row.querySelector(".btn-primary, [data-fd-save]");
        var hasCancel = Array.prototype.some.call(row.querySelectorAll(".btn, button, a.btn"), function (b) {
          return /hủy|cancel|đóng/i.test(b.textContent || "");
        });
        if (!hasSave) {
          var save = document.createElement("button");
          save.type = "button";
          save.className = "btn btn-primary";
          save.textContent = "Lưu";
          row.insertBefore(save, row.firstChild);
        }
        if (!hasCancel) {
          var cancel = document.createElement("button");
          cancel.type = "button";
          cancel.className = "btn";
          cancel.textContent = "Hủy";
          row.appendChild(cancel);
        }
        var hasApply = Array.prototype.some.call(row.querySelectorAll(".btn, button"), function (b) {
          return /áp dụng|apply/i.test(b.textContent || "");
        });
        if (!hasApply) {
          var apply = document.createElement("button");
          apply.type = "button";
          apply.className = "btn";
          apply.textContent = "Áp dụng";
          var primary = row.querySelector(".btn-primary");
          if (primary && primary.nextSibling) row.insertBefore(apply, primary.nextSibling);
          else row.appendChild(apply);
        }
      } else if (main.querySelector(".form-grid, .field, .ix-panel, table.data, .panel.show, .toolbar")) {
        var actions = document.createElement("div");
        actions.className = "fd-setting-actions btn-row";
        actions.setAttribute("role", "toolbar");
        actions.setAttribute("aria-label", "Hành động cài đặt");
        actions.setAttribute("data-fd-l1", "keep");
        actions.innerHTML =
          '<button type="button" class="btn btn-primary">Lưu</button>' +
          '<button type="button" class="btn">Áp dụng</button>' +
          '<button type="button" class="btn">Hủy</button>';
        main.appendChild(actions);
      }
    }

    if (role === "defer" || role === "explore" || section.getAttribute("data-deferred") === "true") {
      main.querySelectorAll(":scope > .btn-row a[href^='#'], :scope > .fd-defer-actions a[href^='#']").forEach(function (a) {
        a.remove();
      });
      if (!main.querySelector(".fd-defer-actions, :scope > .btn-row")) {
        var drow = document.createElement("div");
        drow.className = "fd-defer-actions btn-row";
        drow.setAttribute("data-fd-l1", "keep");
        drow.innerHTML =
          '<span class="toolbar-note">Sang màn Decision: chọn trên menu trái (Tình hình DN · Thanh khoản).</span>';
        main.appendChild(drow);
      } else {
        main.querySelectorAll(":scope > .btn-row, .fd-defer-actions").forEach(function (el) {
          el.classList.add("fd-defer-actions");
          el.hidden = false;
          el.removeAttribute("hidden");
          el.setAttribute("data-fd-l1", "keep");
        });
      }
      if (!main.querySelector("h1") && !main.querySelector(".dd-header")) {
        var DEFER_Q = {
          "MAIN-CF-04": "Rủi ro tỷ giá / hedge có vượt biên độ và danh sách TCTD cho phép không?",
          "MAIN-CFO-03": "Dự án này có NPV / IRR đủ điều kiện triển khai không?",
          "MAIN-CFO-06": "Thương vụ M&A có làm loãng giá trị hoặc vượt ngưỡng VB-15 không?",
          "MAIN-CFO-07": "Chỉ số DN lệch ngành ở điểm nào cần hành động?",
          "MAIN-CFO-09": "Chính sách cổ tức / mua lại có bền vững với tiền mặt không?",
          "MAIN-SIIF-00": "SIIF — màn explore ngoài MVP nội địa dùng để đối chiếu gì?"
        };
        var dh = document.createElement("header");
        dh.className = "dd-header";
        dh.setAttribute("data-fd-l1", "keep");
        var q =
          DEFER_Q[section.id] ||
          "Màn tham chiếu — mở khi cần đào sâu (" + (section.id || "") + ")";
        dh.innerHTML =
          '<p class="dd-header__kicker">Tham chiếu (defer)</p><h1>' + q + "</h1>";
        main.insertBefore(dh, main.firstChild);
      } else {
        /* Nếu H1 generic cũ còn sót → thay theo id */
        var h1d = main.querySelector(".dd-header h1, h1");
        if (h1d && /Màn tham chiếu/i.test(h1d.textContent || "")) {
          var DEFER_Q2 = {
            "MAIN-CF-04": "Rủi ro tỷ giá / hedge có vượt biên độ và danh sách TCTD cho phép không?",
            "MAIN-CFO-03": "Dự án này có NPV / IRR đủ điều kiện triển khai không?",
            "MAIN-CFO-06": "Thương vụ M&A có làm loãng giá trị hoặc vượt ngưỡng VB-15 không?",
            "MAIN-CFO-07": "Chỉ số DN lệch ngành ở điểm nào cần hành động?",
            "MAIN-CFO-09": "Chính sách cổ tức / mua lại có bền vững với tiền mặt không?"
          };
          if (DEFER_Q2[section.id]) h1d.textContent = DEFER_Q2[section.id];
        }
      }
    }

    if (role === "intake" || /^MAIN-DATA-|^MAIN-GOV-/.test(section.id || "")) {
      ensureIntakeComposition(section, main);
      /* R5: bỏ hash-jump L1 trên intake actions (kể cả sau khi convert ../ → #) */
      main.querySelectorAll(":scope > .btn-row a[href], :scope > .fd-intake-actions a[href]").forEach(function (a) {
        var href = a.getAttribute("href") || "";
        if (/^#/.test(href) || /MAIN-|SET-|HOME-00|index\.html/i.test(href)) a.remove();
      });
      main.querySelectorAll(":scope > .btn-row, .page-title .btn").forEach(function (el) {
        el.hidden = false;
        el.removeAttribute("hidden");
        if (el.classList.contains("btn-row") || el.parentElement === main) {
          el.classList.add("fd-intake-actions");
          el.setAttribute("data-fd-l1", "keep");
        }
      });
    }
  }

  /**
   * Intake composition grammar (một mạch):
   * H1 → ctx → fetch(CTA) → drop gọn → board metrics → banner → tabs/chi tiết
   * Cấm asOf thô · 3 card KPI bay · dropzone hero.
   */
  function ensureIntakeComposition(section, main) {
    if (!section || !main) return;
    if (main.getAttribute("data-fd-sec-ready") === "1") return;

    var QMAP = {
      "MAIN-DATA-01": "Kỳ này đã đủ dữ liệu để quyết định pack X chưa?",
      "MAIN-DATA-02": "Bộ BCTC kỳ này đã validate đủ để publish nháp chưa?",
      "MAIN-DATA-03": "Số dư và giao dịch ngân hàng đã đủ để đối chiếu tiền chưa?",
      "MAIN-DATA-04": "Công nợ mở AR/AP đã đủ để nuôi aging và CF-02 chưa?",
      "MAIN-DATA-05": "Lịch vay và chi định kỳ đã đủ để feed Chi chắc CF-02 chưa?",
      "MAIN-DATA-06": "Lịch sử đa kỳ đã nạp đủ spine cho CFO/TS RANGE chưa?",
      "MAIN-GOV-01": "Kỳ báo cáo đã chốt đủ chứng từ để khóa sổ chưa?"
    };

    /* 1) page-title → dd-header (chỉ câu hỏi) */
    var pageTitle = main.querySelector(":scope > .page-title");
    var header = main.querySelector(":scope > .dd-header");
    if (pageTitle) {
      var h1src = pageTitle.querySelector("h1");
      var sub = pageTitle.querySelector("p");
      var titleText = h1src
        ? (h1src.textContent || "").replace(/\s+/g, " ").trim()
        : "";
      var subText = sub ? (sub.textContent || "").replace(/\s+/g, " ").trim() : "";
      /* Ưu tiên câu hỏi (?) làm H1 — title cũ thành ctx */
      var qText = /\?\s*$/.test(subText)
        ? subText
        : QMAP[section.id] || titleText || subText;
      var ctxText = /\?\s*$/.test(subText)
        ? titleText
        : subText || titleText;
      if (!header) {
        header = document.createElement("header");
        header.className = "dd-header";
        header.setAttribute("data-fd-l1", "keep");
        header.innerHTML =
          '<p class="dd-header__kicker">Lớp Intake</p><h1></h1>';
        main.insertBefore(header, main.firstChild);
      }
      var h1 = header.querySelector("h1");
      if (h1 && qText) h1.textContent = qText;
      if (ctxText && ctxText !== qText && !main.querySelector(":scope > .fd-sec-ctx")) {
        var ctx = document.createElement("p");
        ctx.className = "fd-sec-ctx";
        ctx.textContent = ctxText;
        header.insertAdjacentElement("afterend", ctx);
      }
      pageTitle.hidden = true;
      pageTitle.setAttribute("hidden", "");
      /* Hoist CTA trong page-title */
      var ptBtn = pageTitle.querySelector(".btn, button");
      if (ptBtn) {
        var fetch0 =
          main.querySelector(":scope > .fd-sec-fetch, :scope > .import-bar, :scope > .period-bar") ||
          null;
        if (fetch0 && !fetch0.contains(ptBtn)) fetch0.appendChild(ptBtn);
      }
    }
    if (!header) {
      header = document.createElement("header");
      header.className = "dd-header";
      header.setAttribute("data-fd-l1", "keep");
      header.innerHTML =
        '<p class="dd-header__kicker">Lớp Intake</p><h1>' +
        (QMAP[section.id] || "Nguồn dữ liệu đã đủ để quyết định chưa?") +
        "</h1>";
      main.insertBefore(header, main.firstChild);
    } else {
      var h1fix = header.querySelector("h1");
      if (h1fix && QMAP[section.id] && !/\?\s*$/.test((h1fix.textContent || "").trim())) {
        h1fix.textContent = QMAP[section.id];
      }
    }
    if (!main.querySelector(":scope > .fd-sec-ctx") && header) {
      var ctxFallback = document.createElement("p");
      ctxFallback.className = "fd-sec-ctx";
      ctxFallback.textContent =
        "Lớp Intake — nạp / đối chiếu nguồn. Không chốt quyết định tại đây.";
      header.insertAdjacentElement("afterend", ctxFallback);
    }

    /* 2a) Gộp nhiều import-bar → một Vùng nạp */
    var fetchBars = Array.prototype.slice.call(
      main.querySelectorAll(
        ":scope > .import-bar, :scope > .period-bar:not([data-fd-timebar]), :scope > .fd-sec-fetch"
      )
    );
    if (fetchBars.length > 1) {
      var primary = fetchBars[0];
      for (var bi = 1; bi < fetchBars.length; bi++) {
        while (fetchBars[bi].firstChild) primary.appendChild(fetchBars[bi].firstChild);
        if (fetchBars[bi].parentNode) fetchBars[bi].parentNode.removeChild(fetchBars[bi]);
      }
    }

    /* 2) Normalize import-bar / period-bar → fd-sec-fetch + nhãn chức năng */
    main.querySelectorAll(":scope > .import-bar, :scope > .period-bar:not([data-fd-timebar]), :scope > .fd-sec-fetch").forEach(function (bar) {
      bar.classList.add("fd-sec-fetch");
      bar.setAttribute("role", "toolbar");
      bar.setAttribute("aria-label", "Thao tác nạp");
      bar.setAttribute("data-fd-l1", "keep");
      bar.querySelectorAll("label").forEach(function (lab) {
        var raw = (lab.childNodes[0] && lab.childNodes[0].nodeType === 3
          ? lab.childNodes[0].textContent
          : lab.textContent) || "";
        raw = raw.replace(/\s+/g, " ").trim();
        var inp = lab.querySelector("input, select");
        if (!inp) return;
        if (!lab.querySelector(".fd-sec-label")) {
          var span = document.createElement("span");
          span.className = "fd-sec-label";
          if (/^asof$/i.test(raw) || /^asof\b/i.test(raw) || (lab.childNodes[0] && /asof/i.test(lab.childNodes[0].textContent || ""))) {
            span.textContent = "Ngày tham chiếu";
            if (lab.childNodes[0] && lab.childNodes[0].nodeType === 3) {
              lab.childNodes[0].textContent = "";
            }
          } else if (/kỳ báo cáo|kỳ phân tích|kỳ/i.test(raw)) {
            span.textContent = /phân tích/i.test(raw) ? "Kỳ phân tích" : "Kỳ báo cáo";
            if (lab.childNodes[0] && lab.childNodes[0].nodeType === 3) {
              lab.childNodes[0].textContent = "";
            }
          } else if (/dải lịch sử|dải/i.test(raw)) {
            span.textContent = "Dải lịch sử";
            if (lab.childNodes[0] && lab.childNodes[0].nodeType === 3) {
              lab.childNodes[0].textContent = "";
            }
          } else {
            span.textContent = raw.split(/\s{2,}|\n/)[0].slice(0, 40) || "Tham số";
            if (lab.childNodes[0] && lab.childNodes[0].nodeType === 3) {
              lab.childNodes[0].textContent = "";
            }
          }
          lab.classList.add("fd-sec-field");
          lab.insertBefore(span, lab.firstChild);
        }
      });
      /* Bare text "asOf" before input */
      Array.prototype.slice.call(bar.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && /asof/i.test(n.textContent || "")) n.textContent = "";
      });
    });

    /* 3) Compact dropzone */
    main.querySelectorAll(":scope > .dropzone, .dropzone").forEach(function (dz) {
      if (dz.closest(".fd-sec-drop") && !dz.classList.contains("fd-sec-drop")) return;
      dz.classList.add("fd-sec-drop");
      dz.setAttribute("data-fd-l1", "keep");
      var icon = dz.querySelector(".dropzone-icon");
      if (icon) icon.hidden = true;
      var hint = dz.querySelector(".dropzone-hint");
      var text = dz.querySelector(".dropzone-text");
      if (text && hint && !text.querySelector(".fd-sec-hint-merged")) {
        var extra = document.createElement("span");
        extra.className = "fd-sec-hint-merged";
        extra.style.marginLeft = "0.35rem";
        extra.style.color = "var(--muted)";
        extra.textContent = " · " + (hint.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
        text.appendChild(extra);
        hint.hidden = true;
      }
    });

    /* 4) KPI cards (main hoặc panel) → one metrics board trên L1 */
    function convertKpisToBoard(kpis) {
      if (!kpis || main.querySelector(":scope > .fd-sec-board")) return null;
      var cards = kpis.querySelectorAll(":scope > .kpi, .kpi");
      if (cards.length < 2 || cards.length > 6) return null;
      var board = document.createElement("div");
      board.className = "fd-sec-board";
      board.setAttribute("data-fd-l1", "keep");
      board.setAttribute("aria-label", "Vị thế nguồn");
      var table = document.createElement("table");
      table.className = "data fd-sec-metrics";
      var thead = document.createElement("thead");
      var tbody = document.createElement("tbody");
      var trh = document.createElement("tr");
      var trb = document.createElement("tr");
      Array.prototype.forEach.call(cards, function (card) {
        var lbl = ((card.querySelector(".lbl") || {}).textContent || "").replace(/\s+/g, " ").trim() || "Chỉ số";
        var valEl = card.querySelector(".val");
        var th = document.createElement("th");
        th.textContent = lbl;
        trh.appendChild(th);
        var td = document.createElement("td");
        if (valEl) td.innerHTML = valEl.innerHTML;
        else td.textContent = (card.textContent || "").replace(/\s+/g, " ").trim();
        trb.appendChild(td);
      });
      thead.appendChild(trh);
      tbody.appendChild(trb);
      table.appendChild(thead);
      table.appendChild(tbody);
      board.appendChild(table);
      kpis.classList.add("fd-sec-kpis-legacy");
      kpis.hidden = true;
      kpis.setAttribute("hidden", "");
      return board;
    }
    var boardEl =
      convertKpisToBoard(main.querySelector(":scope > .kpis")) ||
      convertKpisToBoard(main.querySelector(".panel.show > .kpis")) ||
      convertKpisToBoard(main.querySelector(".panel > .kpis"));
    if (boardEl) {
      var afterFetch =
        main.querySelector(":scope > .fd-sec-fetch") ||
        main.querySelector(":scope > .fd-sec-drop") ||
        main.querySelector(":scope > .dd-header");
      if (afterFetch && afterFetch.parentNode === main) {
        afterFetch.insertAdjacentElement("afterend", boardEl);
      } else {
        main.insertBefore(boardEl, main.children[1] || null);
      }
    }

    /* 4b) asOf thô trong thead bảng → Ngày tham chiếu */
    main.querySelectorAll("th").forEach(function (th) {
      if (/^\s*asOf\s*$/i.test(th.textContent || "")) th.textContent = "Ngày tham chiếu";
    });

    /* 5) Order chunks: header → ctx → fetch → drop → board → banner → tabs */
    var order = [];
    function pushSel(sel) {
      var el = main.querySelector(":scope > " + sel);
      if (el && order.indexOf(el) < 0) order.push(el);
    }
    pushSel(".dd-header");
    pushSel(".fd-sec-ctx");
    pushSel(".vn-role-note");
    pushSel(".fd-sec-fetch");
    pushSel(".import-bar");
    pushSel(".period-bar:not([data-fd-timebar])");
    pushSel(".fd-sec-drop");
    pushSel(".dropzone");
    pushSel(".fd-sec-board");
    pushSel(".banner-warn");
    pushSel(".banner-ok");
    pushSel(".tabs");
    /* Place ordered nodes at top in sequence */
    var anchor = main.firstChild;
    order.forEach(function (el) {
      if (el.parentNode === main) {
        main.insertBefore(el, anchor);
        anchor = el.nextSibling;
      }
    });

    /* 6) Fix relative ../MAIN- links → hash */
    main.querySelectorAll('a[href*="../MAIN-"], a[href*="../SET-"], a[href*="index.html"]').forEach(function (a) {
      var href = a.getAttribute("href") || "";
      var m = href.match(/#?(MAIN-[A-Z0-9-]+|SET-[A-Z0-9-]+|HOME-00)/i);
      if (m) a.setAttribute("href", "#" + m[1].toUpperCase().replace("HOME-00", "HOME-00"));
      else if (/MAIN-CF-01/i.test(href)) a.setAttribute("href", "#MAIN-CF-01");
      else if (/SET-CF-01/i.test(href)) a.setAttribute("href", "#SET-CF-01");
      else if (/MAIN-DATA-01/i.test(href)) a.setAttribute("href", "#MAIN-DATA-01");
    });

    main.setAttribute("data-fd-sec-ready", "1");
  }

  /** Khôi phục xương L1 sau flow/workspace/park — cấm màn trắng chỉ còn banner. */
  function forceL1SurfaceVisible(section) {
    if (!section) return;
    var main =
      section.querySelector(":scope > main.content") ||
      section.querySelector(":scope > main");
    if (!main) return;
    /* Không đụng class .active — refresh() chạy mọi section; active chỉ do router */
    section.hidden = false;
    section.removeAttribute("hidden");
    section.style.removeProperty("width");
    section.style.removeProperty("height");

    function revive(el) {
      if (!el) return;
      el.hidden = false;
      el.removeAttribute("hidden");
      el.removeAttribute("aria-hidden");
      if (el.getAttribute("data-fd-park")) {
        el.removeAttribute("data-fd-park");
        el.setAttribute("data-fd-l1", "keep");
      }
      try {
        if (el.style) {
          if (el.style.display === "none") el.style.removeProperty("display");
          if (el.style.visibility === "hidden") el.style.removeProperty("visibility");
        }
      } catch (e0) {}
    }

    main
      .querySelectorAll(
        ".dd-header, [data-fd-timebar], .fd-timebar, .fd-top-actions, .fd-screen-actions, .fd-primary-focus, .fd-flow, .fd-hero, .fd-workspace, .fd-workspace__main, table.dd-position"
      )
      .forEach(revive);

    var pos = main.querySelector("table.dd-position");
    if (pos) {
      var wrap =
        pos.closest(".dd-section") ||
        pos.closest(".fd-workspace__main") ||
        pos.closest(".fd-workspace") ||
        pos.parentElement;
      revive(wrap);
      var p = wrap;
      while (p && p !== main) {
        revive(p);
        p = p.parentElement;
      }
    }

    /* Header phải nhìn thấy; xương: hỏi → Vùng1 → timebar (không kéo H1 sau V1) */
    var header = main.querySelector(".dd-header");
    var timebar = main.querySelector("[data-fd-timebar]");
    var v1bar =
      main.querySelector(":scope > .fd-screen-actions.fd-top-actions:not(.fd-screen-actions--nav)") ||
      main.querySelector(":scope > .fd-top-actions:not(.fd-screen-actions--nav)");
    var flowBone = main.querySelector(":scope > .fd-flow");
    if (header && timebar && header.compareDocumentPosition(timebar) & Node.DOCUMENT_POSITION_PRECEDING) {
      try {
        var ask =
          header.closest(".fd-flow") && header.closest(".fd-flow").parentNode === main
            ? header.closest(".fd-flow")
            : header;
        timebar.parentNode.insertBefore(ask, timebar);
      } catch (e1) {}
    }
    if (v1bar && timebar && v1bar.parentNode === main && timebar.parentNode === main) {
      try {
        if (v1bar.nextElementSibling !== timebar) v1bar.insertAdjacentElement("afterend", timebar);
      } catch (e2) {}
    }
    if (flowBone && v1bar && flowBone.parentNode === main && v1bar.parentNode === main) {
      try {
        if (flowBone.nextElementSibling !== v1bar) flowBone.insertAdjacentElement("afterend", v1bar);
      } catch (e3) {}
    }
    revive(header);

    /* Workspace rỗng nhưng Position nằm ngoài → nhét lại */
    var workspace = main.querySelector(":scope > .fd-workspace, .fd-workspace--main");
    if (workspace && pos) {
      var wm = workspace.querySelector(".fd-workspace__main") || workspace;
      if (!wm.contains(pos)) {
        var posSec = pos.closest(".dd-section") || pos.parentElement;
        if (posSec && posSec !== main) wm.appendChild(posSec);
      }
      revive(workspace);
      revive(wm);
    }
  }

  function refresh() {
    if (!document.body.classList.contains("fd-product")) return;
    /* E19: restore/clear leak TRƯỚC khi build Vùng1 màn active */
    restoreAllScreenActions();
    var section = activeSection();
    if (section) {
      declutterSection(section);
      orderDataBeforeCharts(section);
      ensureTableChartFiftyFifty(section);
      applyVerticalTableTabs(section);
      scheduleFitContainers(section);
    }
    /* Inactive: layout nhẹ — KHÔNG hoist Zone1 (tránh action leak) */
    document.querySelectorAll("section.screen-section").forEach(function (sec) {
      if (section && sec === section) return;
      if (!needsScreenActions(sec)) {
        orderDataBeforeCharts(sec);
        ensureTableChartFiftyFifty(sec);
        return;
      }
      /* chỉ purge leak còn sót trên bar inactive */
      sec.querySelectorAll(".fd-top-actions button, .fd-top-actions .btn").forEach(function (btn) {
        if (isCfo04LeakBtn(btn)) btn.remove();
      });
      orderDataBeforeCharts(sec);
      ensureTableChartFiftyFifty(sec);
    });
    /* E19b: lần cuối — đảm bảo không còn orphan ngoài MAIN-CFO-04 */
    purgeCfo04LeakOrphans();
    if (section && section.id === "MAIN-CFO-04") {
      /* Re-hoist local CFO-04 sau purge/restore */
      ensureTopActions(section);
    }
    if (section) scheduleFitContainers(section);
  }

  function bindModalButtons() {
    document.addEventListener("click", function (e) {
      var mflowTab = e.target.closest("[data-fd-mflow-tab]");
      if (mflowTab) {
        e.preventDefault();
        var root = mflowTab.closest(".fd-mflow");
        switchMflowStep(root, mflowTab.getAttribute("data-fd-mflow-tab"));
        return;
      }
      var mflowGo = e.target.closest("[data-fd-mflow-go]");
      if (mflowGo) {
        e.preventDefault();
        var rootGo = mflowGo.closest(".fd-mflow");
        switchMflowStep(rootGo, mflowGo.getAttribute("data-fd-mflow-go"));
        return;
      }
      var tabBtn = e.target.closest(".fd-flow__tab[data-fd-tab]");
      if (tabBtn && !tabBtn.closest(".fd-dialog")) {
        e.preventDefault();
        var sec = tabBtn.closest("section.screen-section") || activeSection();
        switchFlowTab(sec, tabBtn.getAttribute("data-fd-tab"));
        return;
      }
      var tabGo = e.target.closest("[data-fd-tab-go]");
      if (tabGo && !tabGo.closest(".fd-dialog")) {
        e.preventDefault();
        var secGo = tabGo.closest("section.screen-section") || activeSection();
        switchFlowTab(secGo, tabGo.getAttribute("data-fd-tab-go"));
        return;
      }
      /* Tab thường (per-screen tự xử lý show/hide panel) — không chặn handler riêng của màn,
         chỉ resize lại chart-host bên trong panel vừa hiện (sửa lỗi chart 0×0 vì panel còn
         display:none lúc echarts.init() lần đầu — không tab nào tự resize khi được lộ ra). */
      var plainTab = e.target.closest(".tabs > .tab, .tabs > button.tab");
      if (plainTab) {
        var tabHost = plainTab.closest(".fd-dialog, dialog") || plainTab.closest("section.screen-section") || activeSection();
        if (tabHost) {
          setTimeout(function () {
            try {
              /* park+show mâu thuẫn CSS (xem park() trong applyMainBonePark) — gỡ park khi tab
                 vừa hiện, không thì panel.show vẫn 0×0 dù JS đã toggle .show. */
              tabHost.querySelectorAll(".panel.show[data-fd-park]").forEach(function (p) {
                p.removeAttribute("data-fd-park");
              });
              if (window.echarts) polishPairCharts(tabHost);
            } catch (eResize) {}
          }, 80);
        }
      }
      var openSimBtn = e.target.closest("[data-fd-open-sim]");
      if (openSimBtn) {
        e.preventDefault();
        openSim(openSimBtn);
        return;
      }
      var openSupBtn = e.target.closest("[data-fd-open-support]");
      if (openSupBtn) {
        e.preventDefault();
        openSupport();
        return;
      }
      var chartBtn = e.target.closest("[data-fd-open-chart]");
      if (chartBtn) {
        e.preventDefault();
        openChartRegion(chartBtn);
        return;
      }
      var guideBtn = e.target.closest("[data-fd-guide]");
      if (guideBtn && !guideBtn.closest(".fd-dialog")) {
        e.preventDefault();
        openScreenGuide();
        return;
      }
      var resultBtn = e.target.closest("[data-fd-result]");
      if (resultBtn && !resultBtn.closest(".fd-dialog")) {
        e.preventDefault();
        openScreenResult();
        return;
      }
      var btn = e.target.closest("[data-fd-modal]");
      if (!btn) return;
      /* Allow modal-from-modal (nested) for more-* / explain paths */
      if (btn.closest("." + TOOLBAR_CLASS) && !btn.closest(".fd-dialog")) return;
      var kind = btn.getAttribute("data-fd-modal");
      if (!kind) return;
      e.preventDefault();
      if (kind === "context") openContext();
      else if (kind === "sources") openSources();
      else if (kind === "details") openDetails();
      else if (kind === "impact") openImpact();
      else if (kind === "home-ops") openHomeOps();
      else if (kind === "howto") openHowTo();
      else if (kind === "more-tools") openMoreTools();
      else if (kind === "more-next") openMoreNext();
      else if (kind === "more-home") openMoreHome();
      else if (kind === "more-cfo02") openMoreCfo02();
      else if (kind === "more-apar02") openMoreApar02();
      else if (kind === "more-cfo05") openMoreCfo05();
      else if (kind === "open-sim") openSim(btn);
      else if (kind === "open-support") openSupport();
    });
  }

  function assertActiveFromHash() {
    if (typeof window.ensureScreenSectionsInAppMain === "function") {
      try {
        window.ensureScreenSectionsInAppMain();
      } catch (eRep) {}
    }
    var id = (location.hash || "#HOME-00").replace(/^#/, "").split("?")[0];
    if (typeof window.routeFromHash === "function") {
      window.routeFromHash();
      return;
    }
    if (typeof window.showScreen === "function") {
      window.showScreen(id);
      return;
    }
    var target = document.getElementById(id);
    if (!target || !target.classList.contains("screen-section")) id = "HOME-00";
    document.querySelectorAll(".screen-section").forEach(function (el) {
      el.classList.toggle("active", el.id === id);
    });
  }

  function boot() {
    document.body.classList.add("fd-product");
    ensureDialog();
    bindExplainLinks();
    bindActionStay();
    bindModalButtons();
    bindArFocus();
    assertActiveFromHash();
    refresh();
    assertActiveFromHash();
    var fitTimer = null;
    window.addEventListener("resize", function () {
      if (fitTimer) clearTimeout(fitTimer);
      fitTimer = setTimeout(function () {
        var dlg = document.getElementById(DIALOG_ID);
        if (dlg && dlg.open) scheduleFitContainers(dlg);
        else scheduleFitContainers(activeSection());
      }, 120);
    });
    /* Deep-link #UI-EXPLAIN lúc load: router giữ L1 + event; boot bổ sung nếu event sớm hơn listener */
    var bootId = (location.hash || "").replace(/^#/, "").split("?")[0];
    if (bootId === "UI-EXPLAIN") {
      restoreHashAfterOverlay(bootId);
      openUiExplain({});
    }
    setTimeout(function () {
      assertActiveFromHash();
      refresh();
      assertActiveFromHash();
    }, 500);
    setTimeout(function () {
      assertActiveFromHash();
      refresh();
      assertActiveFromHash();
    }, 1200);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("hashchange", function () {
    var id = (location.hash || "").replace(/^#/, "").split("?")[0];
    /* Overlay surfaces: không đóng ngay — fd-overlay-hash mở modal */
    if (id === "UI-EXPLAIN" || id === "UI-PERIOD-BAR" || id === "OBSERVE-00") {
      setTimeout(refresh, 50);
      return;
    }
    restoreAllScreenActions();
    close();
    setTimeout(refresh, 50);
  });

  global.ProductModals = {
    open: open,
    close: close,
    openNested: openNested,
    openHost: openHost,
    openContext: openContext,
    openSources: openSources,
    openDetails: openDetails,
    openImpact: openImpact,
    openHomeOps: openHomeOps,
    openExplain: openExplain,
    openUiExplain: openUiExplain,
    openScreenResult: openScreenResult,
    openArFocus: openArFocus,
    openSim: openSim,
    openSupport: openSupport,
    refresh: refresh,
    restoreAllScreenActions: restoreAllScreenActions,
    ensureTableChartFiftyFifty: ensureTableChartFiftyFifty,
  };
})(typeof window !== "undefined" ? window : globalThis);
