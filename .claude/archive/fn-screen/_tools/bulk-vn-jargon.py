# -*- coding: utf-8 -*-
import os
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "src")
REPL = [
    (r"\bheadroom\b", "dư địa"),
    (r"\bHeadroom\b", "Dư địa"),
    (r"\bcovenant\b", "điều kiện vay"),
    (r"\bCovenant\b", "Điều kiện vay"),
    (r"\bbreach\b", "chạm ngưỡng"),
    (r"\bBreach\b", "Chạm ngưỡng"),
    (r"\bstale\b", "chưa cập nhật"),
    (r"\bStale\b", "Chưa cập nhật"),
    (r"\bbaseline\b", "số theo nguồn"),
    (r"\bBaseline\b", "Số theo nguồn"),
    (r"\bOverride\b", "Số CFO điều chỉnh"),
    (r"\boverride\b", "số CFO điều chỉnh"),
    (r"\basOf\b", "ngày tham chiếu"),
    (r"\bas-of\b", "ngày tham chiếu"),
    (r"\bWATCH\b", "Theo dõi"),
    (r"\bWatch\b", "Theo dõi"),
    (r"\bwatch\b", "theo dõi"),
    (r"\bProjected\b", "Dự kiến"),
    (r"\btrajectory\b", "quỹ đạo"),
    (r"\bTrajectory\b", "Quỹ đạo"),
    (r"\baging\b", "tuổi nợ"),
    (r"\bAging\b", "Tuổi nợ"),
    (r"\butil\b", "tỷ lệ đang dùng"),
    (r"\bUtil\b", "Tỷ lệ đang dùng"),
    (r"Co-insurance effect", "hiệu ứng đồng bảo hiểm"),
    (r"Residual Dividend Policy", "chính sách cổ tức phần dư"),
]
TARGETS = None  # all FIN* L1


def main() -> None:
    for name in sorted(os.listdir(ROOT)):
        if not re.match(r"FIN\d{3}$", name):
            continue
        path = os.path.join(ROOT, name, "section.html")
        if not os.path.isfile(path):
            continue
        html = open(path, encoding="utf-8").read()
        attrs = []

        def save_attr(m):
            attrs.append(m.group(0))
            return f"__ATTR{len(attrs) - 1}__"

        masked = re.sub(r'\s[\w:-]+="[^"]*"', save_attr, html)

        def repl_text(m):
            t = m.group(1)
            for a, b in REPL:
                t = re.sub(a, b, t)
            return ">" + t + "<"

        new = re.sub(r">([^<>]+)<", repl_text, masked)
        for i, a in enumerate(attrs):
            new = new.replace(f"__ATTR{i}__", a)
        if new != html:
            open(path, "w", encoding="utf-8").write(new)
            print("updated", name)
    print("done")


if __name__ == "__main__":
    main()
