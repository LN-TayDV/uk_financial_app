/**
 * FdCrud — Thêm/Sửa/Xóa luôn mở modal form qua ProductModals (.fd-dialog).
 *
 * FdCrud.open({
 *   mode: 'add'|'edit'|'delete',
 *   title, sourceLine,
 *   fields: [{ id, label, type, required, readonly, value, options, group, unit, note }],
 *   groups: { source:'…', adjust:'…', period:'…' },
 *   preview(values) -> string HTML,
 *   validate(values) -> { fieldId: msg } | null,
 *   onSave(values),
 *   deleteInfo: { target, impacts:[], blocked?:bool, blockReason?:string }
 * })
 */
(function (w) {
  "use strict";
  var state = null;
  var wired = false;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fieldHtml(f) {
    var req = f.required ? ' <span class="req" aria-hidden="true">*</span>' : "";
    var ro = f.readonly ? " readonly" : "";
    var cls = "fd-crud-input" + (f.readonly ? " readonly" : "");
    var unit = f.unit ? ' <span class="fd-crud-unit">' + esc(f.unit) + "</span>" : "";
    var note = f.note ? '<div class="toolbar-note">' + f.note + "</div>" : "";
    var delta = f.baselineId
      ? '<span class="badge badge-muted fd-crud-delta" data-delta-for="' + esc(f.id) + '" hidden></span>'
      : "";
    var ctrl;
    if (f.type === "select") {
      var opts = (f.options || [])
        .map(function (o) {
          var v = typeof o === "string" ? o : o.value;
          var lab = typeof o === "string" ? o : o.label;
          var sel = String(v) === String(f.value) ? " selected" : "";
          return "<option value=\"" + esc(v) + "\"" + sel + ">" + esc(lab) + "</option>";
        })
        .join("");
      ctrl =
        '<select class="' +
        cls +
        '" id="fd-crud-f-' +
        esc(f.id) +
        '" data-fid="' +
        esc(f.id) +
        '"' +
        (f.readonly ? " disabled" : "") +
        ">" +
        opts +
        "</select>";
    } else {
      ctrl =
        '<input type="text" class="' +
        cls +
        '" id="fd-crud-f-' +
        esc(f.id) +
        '" data-fid="' +
        esc(f.id) +
        '" value="' +
        esc(f.value == null ? "" : f.value) +
        '"' +
        ro +
        " />";
    }
    return (
      '<div class="field fd-crud-field" data-field="' +
      esc(f.id) +
      '">' +
      "<label" +
      (f.required ? ' class="req"' : "") +
      ">" +
      esc(f.label) +
      req +
      "</label>" +
      '<div class="fd-crud-ctrl">' +
      ctrl +
      unit +
      delta +
      "</div>" +
      note +
      '<div class="fd-crud-err" hidden></div>' +
      "</div>"
    );
  }

  function buildBodyHtml(opts) {
    var src = opts.sourceLine
      ? '<p class="fd-crud-source" id="fd-crud-source">' + esc(opts.sourceLine) + "</p>"
      : '<p class="fd-crud-source" id="fd-crud-source" hidden></p>';
    var form = '<div id="fd-crud-body" class="fd-crud-body"></div>';
    var preview = '<div class="fd-crud-preview" id="fd-crud-preview" hidden></div>';
    var saveLabel = opts.mode === "delete" ? "Xác nhận xóa nháp" : "Lưu nháp";
    var saveCls = opts.mode === "delete" ? "btn btn-danger" : "btn btn-primary";
    var prevHidden = opts.mode === "delete" || !opts.preview ? " hidden" : "";
    var actions =
      '<div class="btn-row fd-crud-actions" data-fd-feature-actions="">' +
      '<button type="button" class="btn" id="fd-crud-cancel" data-fd-stay>Hủy</button>' +
      '<button type="button" class="btn" id="fd-crud-preview-btn"' +
      prevHidden +
      ">Xem trước</button>" +
      '<button type="button" class="' +
      saveCls +
      '" id="fd-crud-save">' +
      saveLabel +
      "</button>" +
      "</div>";
    var foot = '<p class="toolbar-note fd-crud-foot">Nháp · chưa phải số chính thức / đã chốt sổ</p>';
    return src + form + preview + actions + foot;
  }

  function paintFormIntoBody(opts) {
    var body = document.getElementById("fd-crud-body");
    if (!body) return;
    if (opts.mode === "delete") {
      var di = opts.deleteInfo || {};
      var lis = (di.impacts || []).map(function (x) {
        return "<li>" + esc(x) + "</li>";
      }).join("");
      body.innerHTML =
        '<p class="fd-crud-del-target">Xóa: <strong>' +
        esc(di.target || "đối tượng") +
        "</strong></p>" +
        '<p style="font-size:0.85rem;font-weight:600;margin:0.5rem 0 0.25rem">Ảnh hưởng</p>' +
        '<ul class="fd-crud-impacts">' +
        (lis || "<li>Không có ảnh hưởng đã đăng ký.</li>") +
        "</ul>" +
        (di.blocked
          ? '<p class="fd-crud-err" style="display:block">' +
            esc(di.blockReason || "Không thể xóa — đang được dùng cho cảnh báo.") +
            "</p>"
          : '<p class="toolbar-note">Xác nhận xóa nháp · chưa phải xóa sổ chính thức.</p>');
      return;
    }
    var groups = opts.groups || {
      source: "Số theo nguồn (chỉ đọc)",
      adjust: "Số điều chỉnh",
      period: "Kỳ áp dụng",
      other: "Thông tin",
    };
    var order = ["source", "adjust", "period", "other"];
    var by = {};
    (opts.fields || []).forEach(function (f) {
      var g = f.group || "other";
      if (!by[g]) by[g] = [];
      by[g].push(f);
    });
    var html = "";
    order.forEach(function (g) {
      if (!by[g] || !by[g].length) return;
      html += '<section class="fd-crud-group"><h4>' + esc(groups[g] || g) + '</h4><div class="form-grid">';
      by[g].forEach(function (f) {
        html += fieldHtml(f);
      });
      html += "</div></section>";
    });
    body.innerHTML = html || '<p class="toolbar-note">Không có ô nhập.</p>';
    body.querySelectorAll(".fd-crud-input").forEach(function (el) {
      el.addEventListener("input", onFieldChange);
      el.addEventListener("change", onFieldChange);
    });
    updateDeltas();
  }

  function readValues() {
    var vals = {};
    if (!state || !state.fields) return vals;
    state.fields.forEach(function (f) {
      var el = document.getElementById("fd-crud-f-" + f.id);
      vals[f.id] = el ? el.value : f.value;
    });
    return vals;
  }

  function toNum(s) {
    return parseFloat(String(s).replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, "")) || 0;
  }

  function updateDeltas() {
    if (!state || !state.fields) return;
    state.fields.forEach(function (f) {
      if (!f.baselineId) return;
      var badge = document.querySelector('[data-delta-for="' + f.id + '"]');
      var el = document.getElementById("fd-crud-f-" + f.id);
      var baseEl = document.getElementById("fd-crud-f-" + f.baselineId);
      if (!badge || !el || !baseEl) return;
      var d = toNum(el.value) - toNum(baseEl.value);
      if (Math.abs(d) < 0.0001) {
        badge.hidden = true;
        badge.textContent = "";
        return;
      }
      badge.hidden = false;
      badge.className = "badge badge-warn fd-crud-delta";
      badge.textContent = (d > 0 ? "+" : "") + String(d).replace(".", ",") + (f.unit || "") + " so nguồn";
    });
  }

  function paintErrors(errs) {
    document.querySelectorAll(".fd-crud-field .fd-crud-err").forEach(function (e) {
      e.hidden = true;
      e.textContent = "";
    });
    document.querySelectorAll(".fd-crud-field").forEach(function (wrap) {
      wrap.classList.remove("is-invalid");
    });
    if (!errs) return;
    Object.keys(errs).forEach(function (id) {
      var wrap = document.querySelector('.fd-crud-field[data-field="' + id + '"]');
      if (!wrap) return;
      wrap.classList.add("is-invalid");
      var err = wrap.querySelector(".fd-crud-err");
      if (err) {
        err.hidden = false;
        err.textContent = errs[id];
      }
    });
  }

  function defaultValidate(vals) {
    var errs = {};
    (state.fields || []).forEach(function (f) {
      if (!f.required) return;
      var v = vals[f.id];
      if (v == null || String(v).trim() === "") errs[f.id] = "Bắt buộc nhập.";
    });
    return Object.keys(errs).length ? errs : null;
  }

  function runValidate(vals) {
    var errs = defaultValidate(vals);
    if (typeof state.validate === "function") {
      var more = state.validate(vals) || {};
      Object.keys(more).forEach(function (k) {
        errs = errs || {};
        errs[k] = more[k];
      });
    }
    return errs && Object.keys(errs).length ? errs : null;
  }

  function setSaveEnabled(ok) {
    var btn = document.getElementById("fd-crud-save");
    if (btn) btn.disabled = !ok;
  }

  function runPreview(forceShow) {
    var box = document.getElementById("fd-crud-preview");
    if (!box || !state) return;
    if (state.mode === "delete") {
      box.hidden = true;
      return;
    }
    var vals = readValues();
    var errs = runValidate(vals);
    paintErrors(errs);
    setSaveEnabled(!errs);
    if (!state.preview) {
      box.hidden = true;
      return;
    }
    if (errs && !forceShow) {
      box.hidden = true;
      return;
    }
    var html = state.preview(vals);
    if (!html) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    box.innerHTML = "<strong>Xem trước ảnh hưởng:</strong> " + html;
  }

  function onFieldChange() {
    updateDeltas();
    runPreview(false);
  }

  function doClose() {
    state = null;
    if (w.ProductModals && typeof w.ProductModals.close === "function") w.ProductModals.close();
  }

  function doSave() {
    if (!state) return;
    if (state.mode === "delete") {
      if (state.deleteInfo && state.deleteInfo.blocked) return;
      if (typeof state.onSave === "function") state.onSave({ __delete: true });
      doClose();
      return;
    }
    var vals = readValues();
    var errs = runValidate(vals);
    if (errs) {
      paintErrors(errs);
      setSaveEnabled(false);
      return;
    }
    if (typeof state.onSave === "function") state.onSave(vals);
    doClose();
  }

  function wireOnce() {
    if (wired) return;
    wired = true;
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t || !t.id) return;
      if (t.id === "fd-crud-preview-btn") {
        e.preventDefault();
        runPreview(true);
      } else if (t.id === "fd-crud-save") {
        e.preventDefault();
        doSave();
      } else if (t.id === "fd-crud-cancel") {
        e.preventDefault();
        doClose();
      }
    });
  }

  function open(opts) {
    opts = opts || {};
    state = opts;
    wireOnce();
    var title = opts.title || (opts.mode === "delete" ? "Xóa" : opts.mode === "edit" ? "Sửa" : "Thêm");
    if (!w.ProductModals || typeof w.ProductModals.open !== "function") {
      console.warn("FdCrud: ProductModals chưa sẵn sàng");
      return;
    }
    w.ProductModals.open(title, buildBodyHtml(opts), "md");
    paintFormIntoBody(opts);
    var save = document.getElementById("fd-crud-save");
    if (save) save.disabled = !!(opts.deleteInfo && opts.deleteInfo.blocked);
    var prevBox = document.getElementById("fd-crud-preview");
    if (prevBox) prevBox.hidden = true;
    if (opts.mode !== "delete") runPreview(false);
  }

  function close() {
    doClose();
  }

  w.FdCrud = { open: open, close: close, ensureHost: function () {} };
})(window);
