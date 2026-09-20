/**
 * Bind Rehearsal — unified Decision Rehearsal binder
 * Screen contracts from DomainAdapters → ScenarioState → InteractionEngine
 * No per-screen calculation logic.
 */
(function () {
  "use strict";

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtBn(n) {
    return String(n).replace(".", ",") + " tỷ";
  }

  function fmtPct(n) {
    return String(n).replace(".", ",") + "%";
  }

  function fmtVNDFromBn(bn) {
    var d = Math.round(bn * 1000) * 1000000;
    return (d >= 0 ? "+" : "") + d.toLocaleString("vi-VN") + " ₫";
  }

  function renderImpactBox(id, explanation, nextSteps) {
    var el = $(id);
    if (!el) return;
    var parts = String(explanation || "")
      .split(/[.;]\s+/)
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
    var html = '<div class="biz-read biz-read--compact" data-fd-modal-payload="impact">';
    html += '<p class="biz-read__kicker">Điều đang xem</p>';
    html += "<h3>Ảnh hưởng dự kiến</h3>";
    if (parts.length > 1) {
      html += "<ul>";
      parts.forEach(function (p) {
        html += "<li>" + escapeHtml(p.replace(/\.$/, "")) + "</li>";
      });
      html += "</ul>";
    } else {
      html += "<p>" + escapeHtml(explanation || "") + "</p>";
    }
    html += '<p class="biz-read__note">Chỉ là mô phỏng — chưa dùng để phê duyệt.</p>';
    if (nextSteps && nextSteps.length) {
      html += '<p class="px-impact__next">Bước tiếp: ';
      nextSteps.forEach(function (s, i) {
        if (i) html += " · ";
        html += '<a href="' + escapeHtml(s.href) + '">' + escapeHtml(s.label) + "</a>";
      });
      html += "</p>";
    }
    html += "</div>";
    el.innerHTML = html;
    /* L1 stays lean — essay opens via ProductModals "Ảnh hưởng mô phỏng" */
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
  }

  function formatMetric(format, value) {
    if (value == null) return "—";
    if (format === "bn") return fmtBn(value);
    if (format === "pct") return fmtPct(value);
    if (format === "weeks") return String(value).replace(".", ",") + " tuần";
    if (format === "num") return String(value).replace(".", ",");
    return String(value);
  }

  function setLampCfo04(key, lamp) {
    if (!lamp) return;
    var el = $("cfo04-" + key);
    if (!el) return;
    el.className = "radar-lamp on-" + lamp.tone;
    var code = key.replace("lamp-", "");
    var st = $("cfo04-" + code + "-status");
    var note = $("cfo04-" + code + "-note");
    if (st) st.textContent = lamp.status;
    if (note) note.textContent = lamp.note;
    var codeEl = el.querySelector(".code");
    if (codeEl) {
      codeEl.style.color =
        lamp.tone === "red" ? "var(--danger)" : lamp.tone === "amber" ? "var(--warn)" : "var(--ok)";
    }
  }

  function paintCfo04(res, inputs, perspective) {
    var o = res.outcome || {};
    var m = o.metrics || {};
    var mode = perspective || "wc";

    if (mode === "wc") {
      if (m.roe != null) {
        var elRoe = $("cfo04-roe-val");
        if (elRoe) elRoe.textContent = fmtPct(m.roe);
        var roeDelta = m.roe - InteractionEngine.BASE.roe;
        var elRoeDelta = $("cfo04-roe-delta");
        if (elRoeDelta) {
          elRoeDelta.textContent = (roeDelta >= 0 ? "+" : "") + fmtPct(roeDelta).replace("%", "") + " đ% vs cơ sở";
          elRoeDelta.className = "delta " + (roeDelta >= 0 ? "up" : "down");
        }
      }
      if (m.wacc != null) {
        var elWacc = $("cfo04-wacc-val");
        if (elWacc) elWacc.textContent = fmtPct(m.wacc);
        var waccDelta = m.wacc - InteractionEngine.BASE.wacc;
        var elW = $("cfo04-wacc-delta");
        if (elW) {
          elW.textContent = (waccDelta >= 0 ? "+" : "") + fmtPct(waccDelta).replace("%", "") + " đ% vs cơ sở";
          elW.className = "delta " + (waccDelta <= 0 ? "up" : "down");
        }
      }
      if (m.fcfeBn != null) {
        var elFcfe = $("cfo04-fcfe-val");
        if (elFcfe) elFcfe.textContent = fmtVNDFromBn(m.fcfeBn);
        var fd = m.fcfeBn - InteractionEngine.BASE.fcfeBn;
        var elF = $("cfo04-fcfe-delta");
        if (elF) {
          elF.textContent = (fd >= 0 ? "+" : "") + Math.round(fd * 1000) + " tr so cơ sở";
          elF.className = "delta " + (fd >= 0 ? "up" : "down");
        }
      }
      if (o.lamps) {
        setLampCfo04("lamp-r1", o.lamps.liquidity);
        setLampCfo04("lamp-r2", o.lamps.leverage);
        setLampCfo04("lamp-r4", o.lamps.workingCapital);
      }
      if (o.priorities) {
        var ul = $("cfo04-priority-list");
        if (ul) {
          ul.innerHTML = o.priorities
            .map(function (p) {
              return '<li style="display:list-item;border:0;padding:0.35rem 0">' + escapeHtml(p) + "</li>";
            })
            .join("");
        }
      }
      var cashEl = $("cfo04-cash-impact");
      if (cashEl) cashEl.textContent = "Ảnh hưởng tiền mô phỏng: " + (m.cashImpactBn >= 0 ? "+" : "") + fmtBn(m.cashImpactBn || 0);
      /* ImpactComparison table (Rebuild Gate) */
      var baseRoe = InteractionEngine.BASE.roe;
      var baseWacc = InteractionEngine.BASE.wacc;
      var baseFcfe = InteractionEngine.BASE.fcfeBn;
      if ($("cfo04-imp-roe") && m.roe != null) $("cfo04-imp-roe").textContent = fmtPct(m.roe);
      if ($("cfo04-imp-wacc") && m.wacc != null) $("cfo04-imp-wacc").textContent = fmtPct(m.wacc);
      if ($("cfo04-imp-fcfe") && m.fcfeBn != null) $("cfo04-imp-fcfe").textContent = String(m.fcfeBn).replace(".", ",") + " tỷ";
      function setDelta(id, after, before, unit) {
        var el = $(id);
        if (!el || after == null) return;
        var d = Math.round((after - before) * 10) / 10;
        el.textContent = (d > 0 ? "+" : "") + String(d).replace(".", ",") + (unit || "");
        el.className = "num " + (d > 0 ? (unit === " đ%" && id.indexOf("wacc") >= 0 ? "neg" : "pos") : d < 0 ? (id.indexOf("wacc") >= 0 ? "pos" : "neg") : "");
      }
      if (m.roe != null) setDelta("cfo04-imp-roe-d", m.roe, baseRoe, " đ%");
      if (m.wacc != null) setDelta("cfo04-imp-wacc-d", m.wacc, baseWacc, " đ%");
      if (m.fcfeBn != null) setDelta("cfo04-imp-fcfe-d", m.fcfeBn, baseFcfe, " tỷ");
      var riskEl = $("cfo04-imp-risk");
      var riskD = $("cfo04-imp-risk-d");
      var risk =
        o.lamps && o.lamps.workingCapital
          ? o.lamps.workingCapital.status
          : m.dsoDays > 40
            ? "Cảnh báo"
            : "Theo dõi";
      if (riskEl) riskEl.textContent = risk;
      if (riskD) riskD.textContent = inputs && inputs.dsoDays > 42 ? "Xấu hơn cơ sở" : "Theo dõi";
    }

    if (mode === "apv") {
      if ($("cfo04-apv-ebit")) $("cfo04-apv-ebit").textContent = (m.ebitBn != null ? String(m.ebitBn).replace(".", ",") : "—") + " tỷ";
      if ($("cfo04-apv-max")) $("cfo04-apv-max").textContent = (m.maxApvBn != null ? String(m.maxApvBn).replace(".", ",") : "—") + " tỷ";
      if ($("cfo04-apv-dscr")) $("cfo04-apv-dscr").textContent = m.dscr != null ? String(m.dscr).replace(".", ",") : "—";
    }

    if (mode === "lease") {
      if ($("cfo04-lease-annual"))
        $("cfo04-lease-annual").textContent = (m.leaseAnnualBn != null ? String(m.leaseAnnualBn).replace(".", ",") : "—") + " tỷ/năm";
      if ($("cfo04-lease-prefer"))
        $("cfo04-lease-prefer").textContent = m.preferBuy ? "Mô phỏng nghiêng về Mua (giả định)" : "Mô phỏng nghiêng về Thuê (giả định)";
    }

    if (mode === "leverage") {
      if ($("cfo04-lev-ebit")) $("cfo04-lev-ebit").textContent = (m.ebitDeltaPct >= 0 ? "+" : "") + m.ebitDeltaPct + "%";
      if ($("cfo04-lev-ni")) $("cfo04-lev-ni").textContent = (m.niDeltaPct >= 0 ? "+" : "") + m.niDeltaPct + "%";
    }
  }

  function paintCf02(res) {
    var m = (res.outcome && res.outcome.metrics) || {};
    var banner = $("cf02-scenario-banner");
    if (banner) {
      var breach = !!m.breach;
      banner.className = "biz-read " + (breach ? "biz-read--alert" : "biz-read--ok");
      banner.innerHTML =
        '<p class="biz-read__kicker">Tóm tắt nhanh</p>' +
        "<h3>Kịch bản đang thử: " +
        escapeHtml(m.scenarioLabel || "—") +
        "</h3>" +
        "<ul><li>Số dư thấp nhất: <strong>" +
        (m.lowWeekBn != null ? String(m.lowWeekBn).replace(".", ",") : "—") +
        " tỷ đồng</strong></li>" +
        "<li>Đánh giá: <strong>" +
        (breach ? "Cần theo dõi sát" : "Chưa vượt mức cảnh báo an toàn") +
        "</strong></li></ul>" +
        '<p class="biz-read__note">Chi tiết giả định nằm trong từng tab kịch bản bên dưới.</p>';
    }
  }

  function readControls(contract) {
    var inputs = Object.assign({}, contract.defaultInputs || {});
    (contract.controls || []).forEach(function (c) {
      var el = $(c.id);
      if (!el) return;
      var v = parseInt(el.value, 10);
      if (!isNaN(v)) inputs[c.key] = v;
    });
    if (contract.choiceGroup) {
      var checked = document.querySelector('input[name="' + contract.choiceGroup.name + '"]:checked');
      if (checked) inputs[contract.choiceGroup.inputKey] = checked.value;
    }
    if (contract.tabs) {
      var root = $(contract.tabs.rootId);
      if (root) {
        var active = root.querySelector(".tab.active");
        if (active) inputs[contract.tabs.inputKey] = active.getAttribute("data-tab");
      }
    }
    if (contract.perspectives) {
      var pRoot = $(contract.perspectives.rootId);
      if (pRoot) {
        var pActive = pRoot.querySelector(".tab.active");
        if (pActive) inputs.__perspective = pActive.getAttribute("data-tab");
      }
    }
    return inputs;
  }

  function syncControlLabels(contract, inputs) {
    (contract.controls || []).forEach(function (c) {
      if (!c.valueId) return;
      var el = $(c.valueId);
      if (!el) return;
      var v = inputs[c.key];
      if (v == null) return;
      if (c.signed) el.textContent = (v >= 0 ? "+" : "") + v + (c.suffix || "");
      else el.textContent = v + (c.suffix || "");
    });
  }

  function paintMetrics(contract, metrics) {
    (contract.metricTexts || []).forEach(function (mt) {
      var el = $(mt.id);
      if (!el) return;
      el.textContent = formatMetric(mt.format, metrics[mt.metric]);
    });
  }

  function resolveKind(contract, inputs) {
    if (contract.kindFromPerspective) return inputs.__perspective || contract.perspectives.defaultPerspective || "wc";
    return contract.kind;
  }

  function recompute(screenId) {
    var contract = DomainAdapters.get(screenId);
    if (!contract || !window.InteractionEngine || !window.ScenarioState) return null;
    var inputs = readControls(contract);
    var kind = resolveKind(contract, inputs);
    syncControlLabels(contract, inputs);
    var payload = Object.assign({}, inputs);
    delete payload.__perspective;
    ScenarioState.reset(screenId, { perspective: kind, inputs: payload });
    var res = InteractionEngine.applyToState(kind, payload);
    paintMetrics(contract, (res.outcome && res.outcome.metrics) || {});
    if (contract.afterPaint === "cfo04") paintCfo04(res, payload, kind);
    if (contract.afterPaint === "cf02") paintCf02(res);
    if (contract.impactId) renderImpactBox(contract.impactId, res.explanation, res.nextSteps);
    if (window.ConstitutionExperience && ConstitutionExperience.refreshImpact) {
      ConstitutionExperience.refreshImpact(screenId);
    }
    return res;
  }

  function bindScreen(screenId) {
    /* Cash domain owned by CashExperienceAdapter — avoid double writers */
    if (
      (screenId === "MAIN-CF-01" || screenId === "MAIN-CF-02") &&
      window.CashSimulationWorld &&
      window.CashExperienceAdapter !== false
    ) {
      return;
    }
    var contract = DomainAdapters.get(screenId);
    if (!contract) return;
    var markerId = contract.perspectives
      ? contract.perspectives.rootId
      : contract.tabs
        ? contract.tabs.rootId
        : (contract.controls && contract.controls[0] && contract.controls[0].id) ||
          (contract.choiceGroup && contract.choiceGroup.options[0] && contract.choiceGroup.options[0].id) ||
          contract.impactId;
    var marker = markerId ? $(markerId) : null;
    if (!marker) return;
    if (marker.getAttribute("data-ix-bound") === "1") {
      recompute(screenId);
      return;
    }
    marker.setAttribute("data-ix-bound", "1");

    ScenarioState.reset(screenId, {
      perspective: contract.kind || (contract.perspectives && contract.perspectives.defaultPerspective) || null,
      inputs: Object.assign({}, contract.defaultInputs || {}),
    });

    if (contract.perspectives) {
      var pRoot = $(contract.perspectives.rootId);
      var tabs = pRoot ? pRoot.querySelectorAll(".tab") : [];
      tabs.forEach(function (t) {
        t.addEventListener("click", function () {
          var mode = t.getAttribute("data-tab");
          tabs.forEach(function (x) {
            x.classList.toggle("active", x.getAttribute("data-tab") === mode);
          });
          Object.keys(contract.perspectives.panels).forEach(function (k) {
            var panel = $(contract.perspectives.panels[k]);
            if (panel) panel.classList.toggle("show", k === mode);
          });
          if (contract.perspectives.questionId && contract.perspectives.questions[mode]) {
            var qEl = $(contract.perspectives.questionId);
            if (qEl) qEl.textContent = contract.perspectives.questions[mode];
          }
          recompute(screenId);
        });
      });

      /* compare button — presentation only */
      var cmpBtn = $("cfo04-btn-compare");
      var cmpPanel = $("cfo04-compare-panel");
      if (cmpBtn && cmpPanel && !cmpBtn.getAttribute("data-ix-cmp")) {
        cmpBtn.setAttribute("data-ix-cmp", "1");
        cmpBtn.addEventListener("click", function () {
          var checked = Array.prototype.slice.call(document.querySelectorAll(".cfo04-cmp-check:checked"));
          if (checked.length !== 2) {
            window.alert("Chọn đúng 2 kế hoạch đã lưu để so sánh song song (chỉ minh họa).");
            return;
          }
          checked.forEach(function (chk, i) {
            var row = chk.closest("tr");
            var n = i + 1;
            $("cfo04-cmp-h" + n).textContent = row.querySelector('[data-cmp="name"]').textContent.trim();
            $("cfo04-cmp-roe" + n).innerHTML = row.querySelector('[data-cmp="roe"]').innerHTML;
            $("cfo04-cmp-wacc" + n).innerHTML = row.querySelector('[data-cmp="wacc"]').innerHTML;
            $("cfo04-cmp-fcfe" + n).innerHTML = row.querySelector('[data-cmp="fcfe"]').innerHTML;
            $("cfo04-cmp-date" + n).innerHTML = row.querySelector('[data-cmp="date"]').innerHTML;
          });
          cmpPanel.style.display = "block";
          renderImpactBox(
            "cfo04-impact-explain",
            "Đang so sánh hai kế hoạch đã lưu trên cùng ngữ cảnh thử phương án — chưa phải quyết định cuối.",
            [{ href: "#OBSERVE-00", label: "Xem hồ sơ hỗ trợ quyết định" }]
          );
        });
      }
    }

    if (contract.tabs) {
      var tRoot = $(contract.tabs.rootId);
      var tTabs = tRoot ? tRoot.querySelectorAll(".tab") : [];
      tTabs.forEach(function (t) {
        t.addEventListener("click", function () {
          var mode = t.getAttribute("data-tab");
          tTabs.forEach(function (x) {
            x.classList.toggle("active", x.getAttribute("data-tab") === mode);
          });
          Object.keys(contract.tabs.panels).forEach(function (k) {
            var panel = $(contract.tabs.panels[k]);
            if (panel) panel.classList.toggle("show", k === mode);
          });
          recompute(screenId);
        });
      });
      if (contract.lockButtonId) {
        var lockBtn = $(contract.lockButtonId);
        if (lockBtn) {
          lockBtn.textContent = "Ghi nhận phiên bản mô phỏng";
          lockBtn.title = "Chỉ ghi nhận trong mô phỏng — không đẩy quyết định thật";
        }
      }
      if (contract.runButtonId) {
        var runBtn = $(contract.runButtonId);
        if (runBtn) {
          runBtn.addEventListener("click", function () {
            recompute(screenId);
            if (contract.statusId) {
              var st = $(contract.statusId);
              if (st) {
                st.style.display = "inline-block";
                st.textContent = "Đã chạy lại mô phỏng kịch bản đang chọn";
              }
            }
          });
        }
      }
    }

    (contract.controls || []).forEach(function (c) {
      var el = $(c.id);
      if (el) el.addEventListener("input", function () {
        recompute(screenId);
      });
    });

    if (contract.choiceGroup) {
      contract.choiceGroup.options.forEach(function (opt) {
        var el = $(opt.id);
        if (el) {
          el.addEventListener("change", function () {
            recompute(screenId);
          });
        }
      });
    }

    recompute(screenId);
  }

  function boot() {
    if (!window.DomainAdapters || !window.InteractionEngine || !window.ScenarioState) return;
    DomainAdapters.list().forEach(bindScreen);
  }

  document.addEventListener("DOMContentLoaded", boot);
  window.addEventListener("hashchange", function () {
    var id = (location.hash || "").replace(/^#/, "");
    if (DomainAdapters && DomainAdapters.get(id)) bindScreen(id);
  });

  globalThis.BindRehearsal = { boot: boot, bindScreen: bindScreen, recompute: recompute };
  globalThis.BindInteraction = globalThis.BindRehearsal;
})();
