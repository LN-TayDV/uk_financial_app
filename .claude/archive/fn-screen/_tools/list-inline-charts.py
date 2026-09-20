# -*- coding: utf-8 -*-
import re
t = open(
    r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-screen\spa\_src\rest\inline.js",
    encoding="utf-8",
).read()
ids = sorted(set(re.findall(r'"id":"(ech-chart-[^"]+)"', t)))
print("\n".join(ids))
for n in ("17", "18", "23", "26", "27"):
    print("has", n, any(i.endswith("-" + n) for i in ids))
