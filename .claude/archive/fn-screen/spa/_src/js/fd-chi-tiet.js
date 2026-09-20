/**
 * FdChiTiet — nội dung dài → nút «Chi tiết» → modal .fd-dialog (ProductModals).
 * open({ title, groups:[{ heading, items:[string] }] })
 */
(function (w) {
  "use strict";

  function renderGroups(groups) {
    var html = "";
    (groups || []).forEach(function (g) {
      if (!g || !g.items || !g.items.length) return;
      html += '<section class="fd-chi-tiet-group">';
      if (g.heading) html += "<h4>" + g.heading + "</h4>";
      html += "<ul>";
      g.items.forEach(function (it) {
        html += "<li>" + it + "</li>";
      });
      html += "</ul></section>";
    });
    return html || '<p class="toolbar-note">Không có diễn giải thêm.</p>';
  }

  function open(opts) {
    opts = opts || {};
    var title = opts.title || "Chi tiết";
    var html = renderGroups(opts.groups);
    if (w.ProductModals && typeof w.ProductModals.open === "function") {
      w.ProductModals.open(title, html, opts.size || "md");
      return;
    }
    console.warn("FdChiTiet: ProductModals chưa sẵn sàng");
  }

  function close() {
    if (w.ProductModals && typeof w.ProductModals.close === "function") w.ProductModals.close();
  }

  function bind(root, catalog) {
    root = root || document;
    catalog = catalog || {};
    root.querySelectorAll("[data-fd-chi-tiet]").forEach(function (btn) {
      if (btn._fdChiBound) return;
      btn._fdChiBound = true;
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var key = btn.getAttribute("data-fd-chi-tiet");
        var payload = catalog[key];
        if (!payload) {
          try {
            var raw = btn.getAttribute("data-fd-chi-tiet-json");
            if (raw) payload = JSON.parse(raw);
          } catch (err) {}
        }
        if (!payload) return;
        open(payload);
      });
    });
  }

  w.FdChiTiet = { open: open, close: close, bind: bind, ensureHost: function () {} };
})(window);
