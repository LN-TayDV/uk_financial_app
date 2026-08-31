var lastMainScreenId = 'HOME-00';
try {
  window.lastMainScreenId = lastMainScreenId;
} catch (err0) {}

/**
 * L1 screen-section phải là con trực tiếp của .app-main.
 * Markup lệch thẻ (modalMask chưa đóng) hoặc script move DOM → section nằm trong
 * .modalMask[display:none] → .active nhưng mh=0 (màn trắng).
 */
function ensureScreenSectionsInAppMain() {
  var main = document.querySelector('.app-main');
  if (!main) return 0;
  var moved = 0;
  document.querySelectorAll('section.screen-section').forEach(function (sec) {
    if (sec.parentElement === main) return;
    var badParent = sec.closest('.modalMask, .modalBox, [role="dialog"], dialog, .fd-dialog');
    if (badParent || (sec.parentElement && sec.parentElement !== main)) {
      try {
        main.appendChild(sec);
        moved += 1;
      } catch (eMove) {}
    }
  });
  return moved;
}
try {
  window.ensureScreenSectionsInAppMain = ensureScreenSectionsInAppMain;
} catch (eExpose0) {}

function showScreen(id) {
  if (!id) id = 'HOME-00';
  ensureScreenSectionsInAppMain();
  var target = document.getElementById(id);
  if (!target || !target.classList || !target.classList.contains('screen-section')) {
    id = 'HOME-00';
    target = document.getElementById(id);
  }
  document.querySelectorAll('.screen-section').forEach(function (el) {
    el.classList.toggle('active', el.id === id);
  });
  document.querySelectorAll('.nav-item, .nav-top-item').forEach(function (el) {
    el.classList.toggle('active', el.dataset.screen === id);
  });
  var activeLink =
    document.querySelector('.nav-item[data-screen="' + id + '"]') ||
    document.querySelector('.nav-top-item[data-screen="' + id + '"]');
  if (activeLink) {
    var group = activeLink.closest('.nav-tree-group');
    if (group) group.classList.remove('collapsed');
  }
  if (target) {
    var pane = target.querySelector('.content');
    if (pane) pane.scrollTop = 0;
  }
  try {
    document.documentElement.setAttribute('data-fd-screen', id);
  } catch (eAttr) {}
  return id;
}

/** modal/chrome = surface phụ — không đổi L1; ProductModals mở overlay. */
function isOverlaySurface(el) {
  if (!el) return false;
  var role = el.getAttribute('data-dd-role');
  return role === 'modal' || role === 'chrome';
}

function routeFromHash() {
  var id = (location.hash || '#HOME-00').slice(1).split('?')[0];
  var exists = document.getElementById(id);
  if (!exists) {
    lastMainScreenId = 'HOME-00';
    try { window.lastMainScreenId = lastMainScreenId; } catch (e1) {}
    showScreen('HOME-00');
    return;
  }
  if (isOverlaySurface(exists)) {
    showScreen(lastMainScreenId || 'HOME-00');
    try {
      window.dispatchEvent(
        new CustomEvent('fd-overlay-hash', { detail: { id: id, role: exists.getAttribute('data-dd-role') } })
      );
    } catch (err) {}
    return;
  }
  lastMainScreenId = id;
  try { window.lastMainScreenId = lastMainScreenId; } catch (e2) {}
  showScreen(id);
}
try {
  window.showScreen = showScreen;
  window.routeFromHash = routeFromHash;
} catch (eExpose2) {}
window.addEventListener('hashchange', routeFromHash);
window.addEventListener('load', function () {
  /* Script muộn / park refresh không được để mất .active */
  routeFromHash();
});
document.addEventListener('DOMContentLoaded', function () {
  ensureScreenSectionsInAppMain();
  routeFromHash();
  document.querySelectorAll('.nav-tree-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById(btn.dataset.group).classList.toggle('collapsed');
    });
  });
  var collapseAllBtn = document.getElementById('collapseAllBtn');
  if (collapseAllBtn) {
    collapseAllBtn.addEventListener('click', function () {
      var groups = document.querySelectorAll('.nav-tree-group');
      var allCollapsed = Array.prototype.every.call(groups, function (g) { return g.classList.contains('collapsed'); });
      groups.forEach(function (g) { g.classList.toggle('collapsed', !allCollapsed); });
      collapseAllBtn.textContent = allCollapsed ? 'Thu gọn tất cả' : 'Mở rộng tất cả';
    });
  }

  // MAIN-GOV-01-only wizard/tab JS — scoped to its own section so it doesn't touch
  // .tab buttons on the other 46 screens sharing the same class name in this bundle.
  var govSection = document.getElementById('MAIN-GOV-01');
  if (govSection) {
    var govTabs = govSection.querySelectorAll('.tab');
    var single = govSection.querySelector('#panel-single');
    var bulk = govSection.querySelector('#panel-bulk');
    govTabs.forEach(function (t) {
      t.addEventListener('click', function () {
        govTabs.forEach(function (x) { x.classList.remove('on'); });
        t.classList.add('on');
        var id = t.getAttribute('data-tab');
        if (single) single.classList.toggle('show', id === 'single');
        if (bulk) bulk.classList.toggle('show', id === 'bulk');
      });
    });

    var govStep = 1;
    function govShowStep(n) {
      govStep = n;
      [1, 2, 3].forEach(function (i) {
        var pane = govSection.querySelector('#wiz-' + i);
        if (pane) pane.style.display = i === n ? 'block' : 'none';
      });
      govSection.querySelectorAll('#wiz-steps span').forEach(function (s) {
        var sn = Number(s.getAttribute('data-step-label'));
        s.classList.remove('on', 'done');
        if (sn === n) s.classList.add('on');
        else if (sn < n) s.classList.add('done');
      });
    }
    govSection.querySelectorAll('[data-wiz]').forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = b.getAttribute('data-wiz');
        if (dir === 'next' && govStep < 3) govShowStep(govStep + 1);
        if (dir === 'prev' && govStep > 1) govShowStep(govStep - 1);
      });
    });
    var govRun = govSection.querySelector('#btn-bulk-run');
    if (govRun) {
      govRun.addEventListener('click', function () {
        var r = govSection.querySelector('#bulk-result');
        if (r) r.style.display = 'block';
      });
    }
  }

});
