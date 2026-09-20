(async () => {
  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }
  function visibleChartHosts(root) {
    return [...root.querySelectorAll(".chart-host")].map((el) => {
      const r = el.getBoundingClientRect();
      const cv = el.querySelector("canvas");
      return { id: el.id, w: Math.round(r.width), h: Math.round(r.height), hasCanvas: !!cv };
    });
  }
  function tableStats(root) {
    return [...root.querySelectorAll("table")].map((t) => ({
      rows: t.querySelectorAll("tbody tr").length,
      cols: t.querySelectorAll("thead th").length,
    }));
  }
  function openModalContainer() {
    return (
      document.querySelector(".fd-dialog[open], dialog[open]") ||
      document.querySelector(".fd-dialog:not([hidden])") ||
      document.querySelector("[data-fd-panel-live]") ||
      document.querySelector(".fd-panel-live")
    );
  }
  function closeModal() {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  }

  const order = window.__SPA_ORDER__ || [];
  const out = { screens: [] };

  for (const hash of order) {
    location.hash = hash;
    await sleep(700);
    const sec = document.getElementById(hash);
    if (!sec || !sec.classList.contains("active")) {
      out.screens.push({ hash, error: "not-active" });
      continue;
    }
    const screenResult = { hash, l1Tabs: [], modals: [] };

    // 1. In-screen (L1) evidence tabs — outside any modal
    const tabButtons = [...sec.querySelectorAll(".tabs > .tab, .tabs > button.tab")].filter(
      (b) => !b.closest("[data-fd-sim-panel], .dd-sim, .fd-dialog")
    );
    if (tabButtons.length > 1) {
      for (const tb of tabButtons) {
        tb.click();
        await sleep(350);
        const panelId = tb.getAttribute("data-tab");
        const panel =
          sec.querySelector("#panel-" + panelId) ||
          sec.querySelector('[id$="' + panelId + '"].panel.show') ||
          sec.querySelector(".panel.show");
        const tables = panel ? tableStats(panel) : [];
        const charts = panel ? visibleChartHosts(panel) : [];
        screenResult.l1Tabs.push({
          label: (tb.textContent || "").trim().slice(0, 40),
          tab: panelId,
          found: !!panel,
          tables,
          charts,
          totalRows: tables.reduce((a, t) => a + t.rows, 0),
        });
      }
    }

    // 2. Modal triggers: Sim / Result / Guide / Explain
    const triggerSel =
      "[data-fd-open-sim], [data-fd-result], [data-fd-guide], [data-fd-open-explain], a[href='#UI-EXPLAIN']";
    const triggers = [...sec.querySelectorAll(triggerSel)];
    const seenLabels = new Set();
    for (const trig of triggers) {
      const label = (trig.textContent || trig.getAttribute("title") || "").trim().slice(0, 40);
      const key = label + "|" + (trig.getAttribute("data-fd-open-sim") ?? "") + (trig.getAttribute("data-fd-result") ?? "") + (trig.getAttribute("data-fd-guide") ?? "");
      if (seenLabels.has(key)) continue;
      seenLabels.add(key);
      try {
        trig.click();
      } catch (e) {
        continue;
      }
      await sleep(500);
      const modal = openModalContainer();
      if (!modal) {
        screenResult.modals.push({ trigger: label, opened: false });
        closeModal();
        await sleep(200);
        continue;
      }
      const titleEl = modal.querySelector("h2, h3, .fd-dialog__title, [data-fd-panel-title]");
      const title = titleEl ? (titleEl.textContent || "").trim().slice(0, 60) : "";
      const modalTabs = [...modal.querySelectorAll(".tabs > .tab, .tabs > button.tab")];
      const modalEntry = { trigger: label, opened: true, title, tabs: [] };

      if (modalTabs.length > 1) {
        for (const mt of modalTabs) {
          mt.click();
          await sleep(300);
          const tables = tableStats(modal);
          const charts = visibleChartHosts(modal);
          modalEntry.tabs.push({
            label: (mt.textContent || "").trim().slice(0, 40),
            tables,
            charts,
            totalRows: tables.reduce((a, t) => a + t.rows, 0),
          });
        }
      } else {
        const tables = tableStats(modal);
        const charts = visibleChartHosts(modal);
        modalEntry.tables = tables;
        modalEntry.charts = charts;
        modalEntry.totalRows = tables.reduce((a, t) => a + t.rows, 0);
        modalEntry.bodyTextLen = (modal.textContent || "").replace(/\s+/g, " ").trim().length;
      }
      screenResult.modals.push(modalEntry);
      closeModal();
      await sleep(250);
    }

    out.screens.push(screenResult);
  }

  let pre = document.getElementById("probe-out");
  if (!pre) {
    pre = document.createElement("pre");
    pre.id = "probe-out";
    document.documentElement.appendChild(pre);
  }
  pre.textContent = JSON.stringify(out);
  document.title = "PROBE_DONE";
})();
