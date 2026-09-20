/* FIN046 — UI-EXPLAIN · từ điển sống + lọc */
(function () {
  "use strict";
  var root = document.getElementById("UI-EXPLAIN");
  if (!root) return;

  var FIXTURE = {
    asOf: "2026-06-30",
    query: "",
    syncCount: 0,
    terms: [
      { id: "Tỷ suất sinh lời trên vốn chủ (ROE)", label: "Tỷ suất sinh lời trên vốn chủ (ROE)", value: "18,5%", formula: "Biên × Vòng quay × Đòn bẩy", source: "A · BCTC" },
      { id: "Số ngày thu tiền bình quân (DSO)", label: "Số ngày thu tiền bình quân (DSO)", value: "38", formula: "Phải thu / DT × 365", source: "B · sổ phụ" },
      { id: "CFO", label: "Tiền từ hoạt động kinh doanh", value: "154 tỷ", formula: "LN + khấu hao − ΔWC", source: "A · BCLCTT" },
      { id: "Hệ số bao phủ nợ (DSCR)", label: "Hệ số bao phủ nợ (DSCR)", value: "1,35×", formula: "LN trước lãi thuế khấu hao (EBITDA) / Nợ phải trả lãi vay", source: "D · policy" },
      { id: "ICR", label: "Hệ số lãi vay (ICR)", value: "3,1×", formula: "EBIT / Chi phí lãi vay", source: "A · BCTC" },
      { id: "DE", label: "Nợ / Vốn chủ (D/E)", value: "1,8×", formula: "Nợ phải trả lãi / VCSH", source: "A · BCTC" },
      { id: "CCC", label: "Chu kỳ tiền mặt (CCC)", value: "62 ngày", formula: "Số ngày thu tiền bình quân (DSO) + DIO − Số ngày trả tiền bình quân (DPO)", source: "B · vận hành" },
      { id: "EFN", label: "Nhu cầu vốn ngoài (EFN)", value: "42,5 tỷ", formula: "ΔTS − ΔNợ nội sinh − LN giữ lại", source: "D · kế hoạch" },
      { id: "LGD", label: "Tổn thất khi vỡ nợ (LGD)", value: "45%", formula: "1 − tỷ lệ thu hồi", source: "E · điều chỉnh" }
    ]
  };

  function ensureHost() {
    var host = document.getElementById("uiexplain-term-list");
    if (host) return host;
    var drawer = root.querySelector(".drawer-demo") || root.querySelector("main");
    if (!drawer) return null;
    var bar = document.createElement("div");
    bar.className = "fd-sec-fetch";
    bar.style.marginBottom = "0.65rem";
    bar.innerHTML =
      '<input type="search" id="uiexplain-q" placeholder="Lọc chỉ số…" aria-label="Lọc chỉ số" style="min-width:12rem" />' +
      '<button type="button" class="btn" id="uiexplain-sync">Đồng bộ từ điển</button>' +
      '<span class="toolbar-note">Ngày <span id="uiexplain-ngay-tham-chieu">' + FIXTURE.asOf + "</span> · <span id=\"uiexplain-count\">0</span> mục</span>";
    drawer.insertBefore(bar, drawer.firstChild);
    host = document.createElement("ul");
    host.id = "uiexplain-term-list";
    host.className = "alert-list";
    host.style.marginBottom = "0.85rem";
    drawer.insertBefore(host, bar.nextSibling);
    return host;
  }

  function paint() {
    var host = ensureHost();
    if (!host) return;
    var q = (FIXTURE.query || "").toLowerCase();
    var rows = FIXTURE.terms.filter(function (t) {
      if (!q) return true;
      return (t.label + " " + t.id + " " + t.formula).toLowerCase().indexOf(q) >= 0;
    });
    host.innerHTML = rows.map(function (t) {
      return "<li><span><strong>" + t.label + "</strong> " + t.value +
        "<br><small style=\"color:var(--muted)\">" + t.formula + " · " + t.source +
        "</small></span></li>";
    }).join("");
    var cnt = document.getElementById("uiexplain-count");
    if (cnt) cnt.textContent = String(rows.length);
    var asOf = document.getElementById("uiexplain-ngay-tham-chieu");
    if (asOf) asOf.textContent = FIXTURE.asOf;
    // hero KPI sync first term if ROE filtered in
    var kpi = root.querySelector(".kpi .val");
    if (kpi && rows[0]) kpi.textContent = rows[0].value;
  }

  function doSync() {
    FIXTURE.syncCount += 1;
    var day = 24 + ((FIXTURE.syncCount - 1) % 6);
    FIXTURE.asOf = "2026-07-" + (day < 10 ? "0" : "") + day;
    FIXTURE.terms.push({
      id: "SYNC" + FIXTURE.syncCount,
      label: "Chỉ số đồng bộ #" + FIXTURE.syncCount,
      value: (40 + FIXTURE.syncCount) + "%",
      formula: "Minh họa intake",
      source: "B · sync"
    });
    paint();
  }

  ensureHost();
  var qEl = document.getElementById("uiexplain-q");
  if (qEl) qEl.addEventListener("input", function () {
    FIXTURE.query = qEl.value;
    paint();
  });
  var syncBtn = document.getElementById("uiexplain-sync");
  if (syncBtn) syncBtn.addEventListener("click", doSync);

  paint();

  window.__FD_PROOF = window.__FD_PROOF || {};
  window.__FD_PROOF["UI-EXPLAIN"] = {
    snapshot: function () {
      return {
        rows: FIXTURE.terms.length,
        asOf: FIXTURE.asOf,
        chartLen: FIXTURE.terms.length,
        filtered: document.querySelectorAll("#uiexplain-term-list li").length
      };
    },
    sync: doSync,
    filter: function (q) {
      FIXTURE.query = q || "";
      if (qEl) qEl.value = FIXTURE.query;
      paint();
      return window.__FD_PROOF["UI-EXPLAIN"].snapshot();
    }
  };
})();
