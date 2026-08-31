# -*- coding: utf-8 -*-
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1] / "src"

# FORM-01 Tính buttons
p = root / "FIN024" / "section.html"
t = p.read_text(encoding="utf-8")
t2 = t.replace(
    '<button class="btn btn-ghost">Tính</button>',
    '<button type="button" class="btn btn-ghost btn-row-run">Tính</button>',
)
p.write_text(t2, encoding="utf-8")
print("FIN024 tinh", t.count(">Tính</button>"), "->", t2.count("btn-row-run"))

# FORM-01 hook in js
js = root / "FIN024" / "screen.js"
j = js.read_text(encoding="utf-8")
if "btn-row-run" not in j:
    j += """
/* INTAKE-LIVE Tính */
(function () {
  var root = document.getElementById("MAIN-FORM-01");
  if (!root) return;
  var note = document.getElementById("form01-search-note");
  root.querySelectorAll(".btn-row-run").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      var tr = b.closest("tr");
      root.querySelectorAll("tr.is-soft-row").forEach(function (r) { r.classList.remove("is-soft-row"); });
      if (tr) tr.classList.add("is-soft-row");
      var code = tr ? (tr.getAttribute("data-metric") || tr.cells[0].textContent) : "";
      if (note) { note.style.display = "inline-block"; note.textContent = "Đã tính " + code + " · kết quả minh họa"; }
      var feed = document.getElementById("form01-feed-preview");
      if (feed) feed.innerHTML = "<strong>Catalog:</strong> vừa tính " + code + " · nuôi màn quyết định liên kết.";
    });
  });
})();
"""
    js.write_text(j, encoding="utf-8")
    print("FIN024 js hook")

# GOV bulk
g = root / "FIN023" / "section.html"
gt = g.read_text(encoding="utf-8")
gt = gt.replace(
    '<button type="button" class="btn">Xuất biên bản dải PDF</button>',
    '<button type="button" class="btn" id="gov01-btn-bulk-pdf">Xuất biên bản dải PDF</button>',
)
gt = gt.replace(
    '<button type="button" class="btn">Mở lại dải — lý do*</button>',
    '<button type="button" class="btn" id="gov01-btn-bulk-reopen">Mở lại dải — lý do*</button>',
)
g.write_text(gt, encoding="utf-8")

gjs = root / "FIN023" / "screen.js"
gj = gjs.read_text(encoding="utf-8")
if "gov01-btn-bulk-pdf" not in gj:
    gj = gj.replace(
        "showStep(1);\n  renderAll();\n})();",
        """var bulkPdf = document.getElementById("gov01-btn-bulk-pdf");
  if (bulkPdf) bulkPdf.addEventListener("click", function () {
    flash("Đã xuất biên bản dải PDF (minh họa) · " + sealedCount() + " kỳ");
  });
  var bulkRe = document.getElementById("gov01-btn-bulk-reopen");
  if (bulkRe) bulkRe.addEventListener("click", function () {
    PERIODS.forEach(function (p) { if (p.st === "Đã chốt" && p.id.indexOf("2026") === 0) { p.st = "Nháp"; p.note = "Mở lại dải"; } });
    renderAll();
    flash("Đã mở lại dải 2026 · nháp");
  });

  showStep(1);
  renderAll();
})();""",
    )
    gjs.write_text(gj, encoding="utf-8")
    print("FIN023 js")

# APAR apply
a = root / "FIN034" / "section.html"
at = a.read_text(encoding="utf-8")
if 'id="setapar01-btn-apply"' not in at:
    at = at.replace(
        '<button type="button" class="btn">Áp dụng</button>',
        '<button type="button" class="btn" id="setapar01-btn-apply">Áp dụng</button>',
        1,
    )
    a.write_text(at, encoding="utf-8")
ajs = root / "FIN034" / "screen.js"
aj = ajs.read_text(encoding="utf-8") if ajs.exists() else ""
if "setapar01-btn-apply" not in aj:
    aj += """
(function () {
  var b = document.getElementById("setapar01-btn-apply");
  if (!b) return;
  b.addEventListener("click", function () {
    var st = document.getElementById("setapar01-status");
    if (st) { st.textContent = "Đã áp dụng chuẩn tuổi nợ · nháp"; st.style.display = "inline-block"; }
    document.querySelectorAll("#SET-APAR-01 table.data tbody tr").forEach(function (r, i) {
      if (i < 2) r.classList.add("is-soft-row");
    });
  });
})();
"""
    ajs.write_text(aj, encoding="utf-8")
    print("FIN034 apply")

# SET-FORM-01 add
sf = root / "FIN044" / "screen.js"
if sf.exists():
    s = sf.read_text(encoding="utf-8")
    if "setform01-add" in s and "addEventListener" in s:
        print("FIN044 already")
    else:
        s += """
(function () {
  var b = document.getElementById("setform01-add");
  if (!b) return;
  b.addEventListener("click", function () {
    var tb = document.querySelector("#SET-FORM-01 table.data tbody");
    if (!tb) return;
    var tr = document.createElement("tr");
    tr.className = "is-soft-row";
    tr.innerHTML = "<td>{BienMoi}</td><td>Biến mới (nháp)</td><td>number</td><td>—</td><td><button type=\\"button\\" class=\\"btn btn-row-edit\\">Sửa</button></td>";
    tb.appendChild(tr);
    var st = document.getElementById("setform01-status");
    if (st) { st.textContent = "Đã thêm biến nháp"; st.style.display = "inline-block"; }
  });
})();
"""
        sf.write_text(s, encoding="utf-8")
        print("FIN044 add")

# SET-FORM-02 Chạy lại
s2 = root / "FIN045" / "section.html"
if s2.exists():
    t = s2.read_text(encoding="utf-8")
    t2 = t.replace(
        ">Chạy lại</button>",
        ' class="btn btn-row-run">Chạy lại</button>',
    )
    # fix double class if needed
    t2 = t2.replace('class="btn" class="btn btn-row-run"', 'class="btn btn-row-run"')
    t2 = t2.replace('class="btn btn-row-run" class="btn btn-row-run"', 'class="btn btn-row-run"')
    s2.write_text(t2, encoding="utf-8")
    js2 = root / "FIN045" / "screen.js"
    j2 = js2.read_text(encoding="utf-8") if js2.exists() else ""
    if "btn-row-run" not in j2:
        j2 += """
(function () {
  var root = document.getElementById("SET-FORM-02");
  if (!root) return;
  root.querySelectorAll(".btn-row-run, button").forEach(function (b) {
    if ((b.textContent || "").indexOf("Chạy lại") < 0) return;
    b.classList.add("btn-row-run");
    b.addEventListener("click", function () {
      var tr = b.closest("tr");
      if (tr) tr.classList.add("is-soft-row");
      var st = document.getElementById("setform02-status");
      if (st) { st.textContent = "Đã chạy lại sandbox · kết quả cập nhật"; st.style.display = "inline-block"; }
    });
  });
})();
"""
        js2.write_text(j2, encoding="utf-8")
        print("FIN045")

# FORM-02 variable chips
f2 = root / "FIN025" / "section.html"
if f2.exists():
    t = f2.read_text(encoding="utf-8")
    # wrap chip buttons
    t2 = re.sub(
        r"<button([^>]*)>\{([^}]+)\}</button>",
        r'<button type="button" class="btn btn-ghost form02-var" data-var="{\2}">{\2}</button>',
        t,
    )
    f2.write_text(t2, encoding="utf-8")
    jsp = root / "FIN025" / "screen.js"
    j = jsp.read_text(encoding="utf-8") if jsp.exists() else ""
    if "form02-var" not in j:
        j += """
(function () {
  var root = document.getElementById("MAIN-FORM-02");
  if (!root) return;
  root.querySelectorAll(".form02-var").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = b.getAttribute("data-var") || b.textContent;
      var ta = root.querySelector("textarea, input[type=text]");
      if (ta) { ta.value = (ta.value || "") + " " + v; ta.dispatchEvent(new Event("input")); }
      var st = root.querySelector("[id$=-status], .badge");
      if (st) { st.textContent = "Chèn " + v; st.style.display = "inline-block"; }
    });
  });
})();
"""
        jsp.write_text(j, encoding="utf-8")
        print("FIN025 chips")

print("done")
