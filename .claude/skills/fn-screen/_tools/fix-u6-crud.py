# -*- coding: utf-8 -*-
"""U6 — inject CRUD toolbar + FdCrud stubs for E14 SET packs."""
from __future__ import annotations

import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")

CRUD_HTML = {
    "FIN033": (
        '<div aria-label="Chức năng màn" class="fd-sec-fetch" role="toolbar" style="margin-bottom:0.65rem">\n'
        '<button class="btn btn-primary" id="setcfo04-btn-add" type="button">Thêm kỳ lịch sử</button>\n'
        '<button class="btn" id="setcfo04-btn-edit" type="button">Sửa</button>\n'
        '<button class="btn" id="setcfo04-btn-del" type="button">Xóa</button>\n'
        "</div>\n"
    ),
    "FIN035": (
        '<button class="btn btn-primary" id="setdata01-btn-add" type="button">Thêm nguồn</button>\n'
        '<button class="btn" id="setdata01-btn-edit" type="button">Sửa</button>\n'
        '<button class="btn" id="setdata01-btn-del" type="button">Xóa</button>\n'
    ),
    "FIN037": (
        '<button class="btn btn-primary" id="setdata03-btn-add" type="button">Thêm ngưỡng</button>\n'
        '<button class="btn" id="setdata03-btn-edit" type="button">Sửa</button>\n'
        '<button class="btn" id="setdata03-btn-del" type="button">Xóa</button>\n'
    ),
    "FIN040": (
        '<button class="btn btn-primary" id="setsys03-btn-add" type="button">Thêm TK</button>\n'
        '<button class="btn" id="setsys03-btn-edit" type="button">Sửa</button>\n'
        '<button class="btn" id="setsys03-btn-del" type="button">Xóa</button>\n'
    ),
    "FIN041": (
        '<div class="toolbar" style="margin-bottom:0.65rem">\n'
        '<button class="btn btn-primary" id="setsys04-btn-add" type="button">Thêm vai trò</button>\n'
        '<button class="btn" id="setsys04-btn-edit" type="button">Sửa</button>\n'
        '<button class="btn" id="setsys04-btn-del" type="button">Xóa</button>\n'
    ),
    "FIN043": (
        '<div class="toolbar" style="margin-bottom:0.65rem">\n'
        '<button class="btn btn-primary" id="setsys07-btn-add" type="button">Thêm surface</button>\n'
        '<button class="btn" id="setsys07-btn-edit" type="button">Sửa</button>\n'
        '<button class="btn" id="setsys07-btn-del" type="button">Xóa</button>\n'
    ),
    "FIN045": (
        '<div class="btn-row fd-setting-actions" style="margin-bottom:0.65rem">\n'
        '<button class="btn btn-primary" id="setform02-btn-add" type="button">Thêm ca kiểm</button>\n'
        '<button class="btn" id="setform02-btn-edit" type="button">Sửa</button>\n'
        '<button class="btn" id="setform02-btn-del" type="button">Xóa</button>\n'
    ),
}

CRUD_JS = {
    "FIN033": """
  function wireCrud() {
    if (!window.FdCrud) return;
    var add = document.getElementById("setcfo04-btn-add");
    var edit = document.getElementById("setcfo04-btn-edit");
    var del = document.getElementById("setcfo04-btn-del");
    function open(mode, title) {
      window.FdCrud.open({
        mode: mode,
        title: title,
        fields: [
          { id: "period", label: "Kỳ", type: "text", required: true, value: FIXTURE.periodId },
          { id: "delay", label: "Độ trễ (ngày)", type: "text", required: true, value: String(FIXTURE.data.complianceEstimate.effectiveDelayDays) },
          { id: "cost", label: "Chi phí tuân thủ (₫)", type: "text", required: true, value: String(FIXTURE.data.complianceEstimate.effectiveCostVnd) }
        ],
        onSave: function () { flash("Da luu nhap lich su VB-15"); }
      });
    }
    if (add) add.addEventListener("click", function () { open("add", "Them ky lich su VB-15"); });
    if (edit) edit.addEventListener("click", function () { open("edit", "Sua ky lich su VB-15"); });
    if (del) del.addEventListener("click", function () { open("delete", "Xoa ky lich su VB-15"); });
  }
  wireCrud();
""",
    "FIN035": """
  function wireCrud035() {
    if (!window.FdCrud) return;
    ["setdata01-btn-add", "setdata01-btn-edit", "setdata01-btn-del"].forEach(function (id, i) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () {
        var modes = ["add", "edit", "delete"];
        window.FdCrud.open({
          mode: modes[i],
          title: (modes[i] === "add" ? "Them" : modes[i] === "edit" ? "Sua" : "Xoa") + " nguon ket noi",
          fields: [{ id: "label", label: "Ten nguon", type: "text", required: true, value: "MISA — BCTC" }],
          onSave: function () { flash("Da luu nhap registry nguon"); }
        });
      });
    });
  }
  wireCrud035();
""",
    "FIN037": """
  function wireCrud037() {
    if (!window.FdCrud) return;
    ["setdata03-btn-add", "setdata03-btn-edit", "setdata03-btn-del"].forEach(function (id, i) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () {
        var modes = ["add", "edit", "delete"];
        window.FdCrud.open({
          mode: modes[i],
          title: (modes[i] === "add" ? "Them" : modes[i] === "edit" ? "Sua" : "Xoa") + " nguong chat luong",
          fields: [{ id: "feed", label: "Feed", type: "text", required: true, value: "FAST-BANK" }],
          onSave: function () { flash("Da luu nhap nguong"); }
        });
      });
    });
  }
  wireCrud037();
""",
    "FIN040": """
  function wireCrud040() {
    if (!window.FdCrud) return;
    function open(mode) {
      window.FdCrud.open({
        mode: mode,
        title: (mode === "add" ? "Them" : mode === "edit" ? "Sua" : "Xoa") + " tai khoan ngan hang",
        fields: [
          { id: "gl", label: "TK KT", type: "text", required: true, value: "1121" },
          { id: "bank", label: "Ngan hang · So TK", type: "text", required: true, value: "VCB · 0123456789" }
        ],
        onSave: function () { flash("Da luu nhap TK mac dinh"); }
      });
    }
    var add = document.getElementById("setsys03-btn-add");
    var edit = document.getElementById("setsys03-btn-edit");
    var del = document.getElementById("setsys03-btn-del");
    if (add) add.addEventListener("click", function () { open("add"); });
    if (edit) edit.addEventListener("click", function () { open("edit"); });
    if (del) del.addEventListener("click", function () { open("delete"); });
  }
  wireCrud040();
""",
    "FIN041": """
  function wireCrud041() {
    if (!window.FdCrud) return;
    function open(mode) {
      window.FdCrud.open({
        mode: mode,
        title: (mode === "add" ? "Them" : mode === "edit" ? "Sua" : "Xoa") + " vai tro RBAC",
        fields: [{ id: "role", label: "Vai tro", type: "text", required: true, value: "CFO" }],
        onSave: function () { flash("Da luu nhap RBAC"); }
      });
    }
    ["setsys04-btn-add", "setsys04-btn-edit", "setsys04-btn-del"].forEach(function (id, i) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () { open(["add", "edit", "delete"][i]); });
    });
  }
  wireCrud041();
""",
    "FIN043": """
  function wireCrud043() {
    if (!window.FdCrud) return;
    function open(mode) {
      window.FdCrud.open({
        mode: mode,
        title: (mode === "add" ? "Them" : mode === "edit" ? "Sua" : "Xoa") + " surface locale",
        fields: [{ id: "surface", label: "Surface", type: "text", required: true, value: "HOME" }],
        onSave: function () { flash("Da luu nhap locale"); }
      });
    }
    ["setsys07-btn-add", "setsys07-btn-edit", "setsys07-btn-del"].forEach(function (id, i) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () { open(["add", "edit", "delete"][i]); });
    });
  }
  wireCrud043();
""",
    "FIN045": """
  function wireCrud045() {
    if (!window.FdCrud) return;
    function open(mode) {
      window.FdCrud.open({
        mode: mode,
        title: (mode === "add" ? "Them" : mode === "edit" ? "Sua" : "Xoa") + " ca kiem thu",
        fields: [
          { id: "formula", label: "Cong thuc", type: "text", required: true, value: "#4 OCF" },
          { id: "expected", label: "Ky vong", type: "text", required: true, value: "2500000000" }
        ],
        onSave: function () { flash("Da luu ca kiem thu"); }
      });
    }
    ["setform02-btn-add", "setform02-btn-edit", "setform02-btn-del"].forEach(function (id, i) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.addEventListener("click", function () { open(["add", "edit", "delete"][i]); });
    });
  }
  wireCrud045();
""",
}

HTML_INSERT = {
    "FIN033": (r"(<header class=\"dd-header\">)", r"\1\n" + CRUD_HTML["FIN033"]),
    "FIN035": (r"(<div aria-label=\"Vùng 1\" class=\"fd-sec-fetch[^\"]*\"[^>]*>)", r"\1\n" + CRUD_HTML["FIN035"]),
    "FIN037": (r"(<div class=\"fd-sec-fetch import-bar fd-zone1[^\"]*\"[^>]*>)", r"\1\n" + CRUD_HTML["FIN037"]),
    "FIN040": (r"(<div class=\"toolbar\" style=\"margin-bottom:0\.65rem\">)", r"\1\n" + CRUD_HTML["FIN040"]),
    "FIN041": (r"(<div class=\"ri-meta-row\">)", CRUD_HTML["FIN041"] + r"\1"),
    "FIN043": (r"(<div class=\"ri-meta-row\">)", CRUD_HTML["FIN043"] + r"\1"),
    "FIN045": (r"(<div class=\"radar-banner\">)", CRUD_HTML["FIN045"] + r"\1"),
}


def patch_html(fin: str) -> bool:
    path = os.path.join(ROOT, fin, "section.html")
    js_p = os.path.join(ROOT, fin, "screen.js")
    if not os.path.isfile(path):
        return False
    html = open(path, encoding="utf-8").read()
    if re.search(r"id=\"[^\"]*btn-add\"", html):
        return False
    pat, repl = HTML_INSERT[fin]
    new = re.sub(pat, repl, html, count=1)
    if new == html:
        return False
    open(path, "w", encoding="utf-8").write(new)
    return True


def patch_js(fin: str) -> bool:
    path = os.path.join(ROOT, fin, "screen.js")
    if not os.path.isfile(path):
        return False
    js = open(path, encoding="utf-8").read()
    if "FdCrud.open" in js:
        return False
    snippet = CRUD_JS[fin]
    if fin == "FIN033":
        new = js.rstrip() + "\n" + snippet + "\n"
    else:
        new = js.rstrip() + "\n" + snippet
    open(path, "w", encoding="utf-8").write(new)
    return True


def main() -> None:
    n = 0
    for fin in CRUD_HTML:
        h = patch_html(fin)
        j = patch_js(fin)
        if h or j:
            print("CRUD", fin, "html" if h else "", "js" if j else "")
            n += 1
    print("packs_patched", n)


if __name__ == "__main__":
    main()
