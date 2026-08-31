/**
 * Decision policy fixtures — SSOT numbers from mock/api/*.json (demo).
 * Used by Focus tips, ECharts markLine, and SOURCE↔UI pairing on MAIN screens.
 */
(function (global) {
  "use strict";

  var POLICY = {
    cf02MinCashBn: 2.31,
    cf02MinCashDisplay: "2,31 tỷ",
    cf02Source: "D · Miller-Orr (#180–182)",
    cf02VarianceMaxPct: 10,
    aparWarnUtilPct: 80,
    aparTop5MaxPct: 50,
    aparSource: "D · Collections desk · DATA-04 B",
    cfoHeadroomWatchPct: 15,
    cfoDscrMin: 1.25,
    cfoLgdBaselinePct: 45,
    cfoSource: "D · Credit desk · Basel LGD",
    asOf: "2026-06-30",
    periodId: "2026-Q2",
  };

  var SNAPSHOTS = {
    "sys-enterprise-profile": {
      asOf: "2026-06-30",
      periodId: "2026-Q2",
      sourceClass: "C",
      source: "Enterprise registry · TT99",
      fields: {
        name: "Công ty TNHH Demo ABC",
        taxId: "0123456789",
        bctcCircular: "TT99",
        fiscalYearStartMonth: "1",
      },
    },
    "sys-tax-params": {
      asOf: "2026-06-30",
      sourceClass: "A+D",
      source: "Luật TNDN · tax desk",
      fields: { cit2026: "20%", tcWacc: "Tc=20% → SET-CFO-01" },
    },
    "sys-coa-defaults": {
      asOf: "2026-06-30",
      sourceClass: "C",
      source: "CoA template VN-TT99-SME",
      fields: { defaultGl: "1121", defaultBank: "VCB 0123456789" },
    },
    "sys-period": {
      asOf: "2026-06-30",
      periodId: "2026-Q2",
      sourceClass: "C",
      source: "Fiscal calendar",
      fields: { periodId: "2026-Q2", grain: "Q", compareSpan: "qoq" },
    },
    "sys-rbac": {
      asOf: "2026-06-30",
      sourceClass: "D",
      source: "Policy ops · role×screen",
      fields: { roles: "KTT/CFO/GD", matrix: "48 ô Xem/Cấu hình" },
    },
    "sys-locale": {
      asOf: "2026-06-30",
      sourceClass: "D",
      source: "Display policy vi-VN",
      fields: { sample: "15.000.000.000 ₫ · 18,5%", currency: "VND" },
    },
    "form-variables": {
      asOf: "2026-06-30",
      periodId: "2026-Q2",
      sourceClass: "C",
      source: "BCTC field map",
      fields: { whitelist: "4 biến", example: "{DoanhThu} → B02 dòng 01" },
    },
    "form-formula-draft": {
      asOf: "2026-06-30",
      sourceClass: "D",
      source: "Formula editor draft",
      fields: { id: "#530", status: "draft", syntax: "OK" },
    },
    "form-metric-catalog": {
      asOf: "2026-06-30",
      periodId: "2026-Q2",
      sourceClass: "D",
      source: "Registry desk #1–510",
      fields: { active: "18/510", example: "#30 ROE v1.0" },
    },
  };

  var TIP_BY_SCREEN = {
    "MAIN-CF-02":
      "Nếu variance / driver / đáy TM lệch → Kịch bản dự báo CF (SET-CF-02): baseline D Miller-Orr floor " +
      POLICY.cf02MinCashDisplay +
      " + Override E (Δ). Đo: thu variance ≤" +
      POLICY.cf02VarianceMaxPct +
      "% · đáy 13W vs floor " +
      POLICY.cf02MinCashDisplay +
      ".",
    "MAIN-APAR-01":
      "Nếu tỷ lệ đang dùng hạn mức / nhóm tuổi nợ / Top khách lệch → Hạn mức KH: nguồn công nợ mở + cảnh báo dùng " +
      POLICY.aparWarnUtilPct +
      "% · Top5≤" +
      POLICY.aparTop5MaxPct +
      "% + số CFO điều chỉnh. Ưu tiên hạn mức phẳng + nhóm 61–90/90+ ngày.",
    "MAIN-CFO-02":
      "Nếu sàn khả năng trả nợ / dư địa / quỹ đạo chạm ngưỡng lệch → Cam kết rút vốn: sàn trả nợ ≥" +
      POLICY.cfoDscrMin +
      "× · tỷ lệ tổn thất ước tính " +
      POLICY.cfoLgdBaselinePct +
      "% (chuẩn Basel — xem Giải thích) · số CFO điều chỉnh · dư địa theo dõi <" +
      POLICY.cfoHeadroomWatchPct +
      "% — theo dõi ngày dự kiến chạm ngưỡng.",
  };

  function policy() {
    return POLICY;
  }

  function snapshot(id) {
    return SNAPSHOTS[id] || null;
  }

  function tipFor(screenId) {
    return TIP_BY_SCREEN[screenId] || null;
  }

  function applyFixtureSnap(hostSel, snapId) {
    var host = typeof hostSel === "string" ? document.querySelector(hostSel) : hostSel;
    var snap = SNAPSHOTS[snapId];
    if (!host || !snap) return;
    if (global.FdFixture && global.FdFixture.stampSource) {
      global.FdFixture.stampSource(hostSel, {
        asOf: snap.asOf,
        periodId: snap.periodId,
        sourceClass: snap.sourceClass,
        source: snap.source,
      });
    }
    if (snap.fields) {
      Object.keys(snap.fields).forEach(function (key) {
        var el = host.querySelector('[data-fd-fixture-field="' + key + '"]');
        if (el) el.textContent = snap.fields[key];
      });
    }
  }

  function refreshDecisionTips() {
    if (!global.FdSecondaryGraph || !global.FdSecondaryGraph.tips) return;
    Object.keys(TIP_BY_SCREEN).forEach(function (screenId) {
      var section = document.getElementById(screenId);
      if (!section) return;
      var tipEl = section.querySelector(".fd-param-tip");
      var text = TIP_BY_SCREEN[screenId];
      if (tipEl && text) tipEl.textContent = text;
    });
  }

  global.FdDecisionFixtures = {
    policy: policy,
    snapshots: SNAPSHOTS,
    snapshot: snapshot,
    tipFor: tipFor,
    applyFixtureSnap: applyFixtureSnap,
    refreshDecisionTips: refreshDecisionTips,
  };

  function bootFixtureSnaps() {
    document.querySelectorAll(".fd-fixture-snap[data-fd-fixture]").forEach(function (el) {
      var id = el.getAttribute("data-fd-fixture");
      applyFixtureSnap(el, id);
    });
  }

  if (typeof document !== "undefined" && document.addEventListener) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", bootFixtureSnaps);
    } else {
      bootFixtureSnaps();
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
