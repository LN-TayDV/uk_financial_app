# -*- coding: utf-8 -*-
"""Wire bare Sửa / Tính / Chạy lại buttons with visible row effects."""
from __future__ import annotations

import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")

HOOK = r"""
/* INTAKE-LIVE row-edit hook */
(function () {
  var root = document.querySelector("[data-fin=\"__FIN__\"]");
  if (!root) return;
  function flash(msg) {
    var st = root.querySelector("[id$='-status'], .fd-setting-actions .badge, [id$='-flash']");
    if (!st) return;
    st.textContent = msg;
    st.style.display = "inline-block";
  }
  root.querySelectorAll(".btn-row-edit").forEach(function (b) {
    b.addEventListener("click", function () {
      root.querySelectorAll("tr.is-soft-row").forEach(function (r) { r.classList.remove("is-soft-row"); });
      var tr = b.closest("tr");
      if (tr) tr.classList.add("is-soft-row");
      flash("Đang sửa dòng · nháp (minh họa)");
    });
  });
  root.querySelectorAll(".btn-row-run").forEach(function (b) {
    b.addEventListener("click", function () {
      var tr = b.closest("tr");
      if (tr) {
        tr.classList.add("is-soft-row");
        var cell = tr.querySelector(".num, td:last-child");
        if (cell && !cell.querySelector("button")) cell.textContent = "Đã chạy";
      }
      flash("Đã chạy lại · kết quả cập nhật");
    });
  });
})();
"""


def main() -> None:
    for name in sorted(os.listdir(ROOT)):
        if not name.startswith("FIN"):
            continue
        sec = os.path.join(ROOT, name, "section.html")
        js = os.path.join(ROOT, name, "screen.js")
        if not os.path.isfile(sec):
            continue
        t = open(sec, encoding="utf-8").read()
        nt = t
        nt = re.sub(
            r'<button([^>]*?)class="btn"([^>]*)>Sửa</button>',
            r'<button\1class="btn btn-row-edit"\2>Sửa</button>',
            nt,
        )
        nt = re.sub(
            r'<button([^>]*?)class="btn"([^>]*)>Tính</button>',
            r'<button\1class="btn btn-row-run"\2>Tính</button>',
            nt,
        )
        nt = re.sub(
            r'<button([^>]*?)class="btn"([^>]*)>Chạy lại</button>',
            r'<button\1class="btn btn-row-run"\2>Chạy lại</button>',
            nt,
        )
        if nt != t:
            open(sec, "w", encoding="utf-8").write(nt)
            print("html", name)
        if not os.path.isfile(js):
            continue
        j = open(js, encoding="utf-8").read()
        if "btn-row-edit" in j and "INTAKE-LIVE row-edit hook" in j:
            continue
        if "btn-row-edit" in nt or "btn-row-run" in nt:
            open(js, "w", encoding="utf-8").write(
                j.rstrip() + "\n" + HOOK.replace("__FIN__", name) + "\n"
            )
            print("js", name)


if __name__ == "__main__":
    main()
