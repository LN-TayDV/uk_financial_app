from pathlib import Path
t = Path(__file__).resolve().parents[1].joinpath("spa.html").read_text(encoding="utf-8")
checks = [
    ("pulse", "Operating Pulse" in t),
    ("radar", "Risk Radar R1" in t),
    ("g0", "Chính sách chỉ huy" in t),
    ("data_hub", "sẵn sàng gói tín hiệu" in t),
    ("nav_ref", "Tham chiếu" in t),
    ("form_collapse", "id=\"navgroup-form\"" in t),
    ("banner_r4", "radar-banner r-red" in t),
    ("banner_cf", "MAIN-CF-02" in t and t.split('id="MAIN-CF-02"', 1)[1][:4000].count("radar-banner") >= 1),
    ("banner_cfo", 'id="MAIN-CFO-02"' in t and t.split('id="MAIN-CFO-02"', 1)[1][:4000].count("radar-banner") >= 1),
    ("sections", str(t.count('class="screen-section"'))),
]
out = Path(__file__).with_name("wave-a-verify.txt")
out.write_text("\n".join(f"{k}={v}" for k, v in checks), encoding="utf-8")
print("ok")
