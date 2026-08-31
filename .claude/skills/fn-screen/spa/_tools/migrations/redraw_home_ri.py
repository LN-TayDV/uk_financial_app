# -*- coding: utf-8 -*-
"""Redraw HOME-00 + inject ri-ui.css into spa.html. Self-critique pass."""
from pathlib import Path
import re

SPA = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\spa.html")
RI = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\_shared\ri-ui.css")
FRAG = Path(r"c:\Users\tay.dv_3si\Desktop\.claude\skills\fn-sceen\financial-screens\screens\_tools\fragments\wave-a.css")

HOME = r'''        <section class="screen-section" id="HOME-00">
    <header class="topbar">
      <div class="crumbs"><strong>Công ty TNHH Demo ABC</strong> · Tình hình DN</div>
      <div class="right">
        <a class="badge badge-muted" href="#SET-SYS-05">2026-Q2 ✎</a>
        <span class="badge badge-cert">CERT-2026Q2-01</span>
        <span class="badge badge-muted">Nguyễn Văn A · CFO</span>
      </div>
    </header>
    <main class="content">
      <div class="home-board">

        <div class="page-title">
          <div>
            <h1>DN đang chạy thế nào — và chỗ nào có thể gãy?</h1>
            <p>60 giây: việc cần làm → Pulse → Radar → chính sách chỉ huy. Không điểm rủi ro tổng hộp đen.</p>
          </div>
        </div>

        <div class="ri-meta-row">
          <span>Kỳ đã chốt · CERT-2026Q2-01</span>
          <span class="sep">·</span>
          <span>So với: cùng kỳ năm trước + Plan G6</span>
          <span class="sep">·</span>
          <span>G5 NH: <a href="#MAIN-DATA-03">BIDV stale 2 ngày</a></span>
          <span class="sep">·</span>
          <a href="#MAIN-GOV-01">Chốt kỳ</a>
        </div>

        <!-- Beat 1: Quyết định (worst-first) -->
        <div class="ri-hero">
          <div>
            <p class="kicker">Việc cần làm trước</p>
            <h2>Siết bán chịu với khách chậm trả — rồi kiểm tra cam kết vay trước khi xin hạn mức mới</h2>
            <ul class="evidence">
              <li><span class="tag r4">R4</span><span>45% phải thu quá hạn · top 5 KH chiếm ~63% — vốn lưu động đang nuốt tăng trưởng.</span></li>
              <li><span class="tag r2">R2</span><span>DSCR headroom còn 8% (↓ 3 quý) — sát covenant; vay thêm lúc này rủi ro.</span></li>
              <li><span class="tag g0">G0</span><span>Định hướng siết tín dụng ngành (kênh A, soft, trễ 1–2Q) — cấm giả định “vay dễ”.</span></li>
            </ul>
          </div>
          <div class="actions">
            <a class="btn btn-primary" href="#MAIN-APAR-01">Xử lý công nợ · R4</a>
            <a class="btn" href="#MAIN-CFO-02">Cam kết vay · R2/R3</a>
            <a class="btn" href="#MAIN-CFO-04">Thử what-if</a>
          </div>
        </div>

        <!-- Beat 2: Operating Pulse -->
        <div class="pulse-block">
          <h2 class="ri-section-title">1 · Operating Pulse</h2>
          <p class="ri-section-sub">DN đang nóng / ổn / chậm ở đâu? Mỗi ô = chuỗi đa kỳ · bấm để đào sâu.</p>
          <div class="pulse-grid">
            <a class="pulse-card" href="#MAIN-CFO-01">
              <p class="lbl">Doanh thu</p>
              <p class="val">98,4 tỷ</p>
              <p class="delta up">+8,2% YoY · PlanΔ −1,6%</p>
              <div class="spark" aria-hidden="true"><i style="height:35%"></i><i style="height:42%"></i><i style="height:48%"></i><i style="height:55%"></i><i style="height:62%"></i><i style="height:70%"></i><i style="height:78%"></i><i style="height:88%"></i></div>
            </a>
            <a class="pulse-card ok" href="#MAIN-CF-01">
              <p class="lbl">Tiền từ HĐKD (OCF)</p>
              <p class="val">16,2 tỷ</p>
              <p class="delta up">Trên Plan +4,5%</p>
              <div class="spark" aria-hidden="true"><i style="height:40%"></i><i style="height:38%"></i><i style="height:52%"></i><i style="height:48%"></i><i style="height:60%"></i><i style="height:58%"></i><i style="height:72%"></i><i style="height:80%"></i></div>
            </a>
            <a class="pulse-card ok" href="#MAIN-CF-02">
              <p class="lbl">Tiền mặt dùng được</p>
              <p class="val">154 tỷ</p>
              <p class="delta up">R1 xanh · đủ 13 tuần</p>
              <div class="spark" aria-hidden="true"><i style="height:70%"></i><i style="height:68%"></i><i style="height:65%"></i><i style="height:72%"></i><i style="height:75%"></i><i style="height:78%"></i><i style="height:80%"></i><i style="height:82%"></i></div>
            </a>
            <a class="pulse-card danger" href="#MAIN-APAR-01">
              <p class="lbl">Vòng tiền hàng (CCC)</p>
              <p class="val">68 ngày</p>
              <p class="delta down">Lệch mục tiêu 60N · R4</p>
              <div class="spark" aria-hidden="true"><i style="height:45%"></i><i style="height:50%"></i><i style="height:55%"></i><i style="height:58%"></i><i style="height:62%"></i><i style="height:70%"></i><i style="height:78%"></i><i style="height:92%"></i></div>
            </a>
          </div>
        </div>

        <!-- Beat 3: Risk Radar — order worst first in DOM -->
        <div class="radar-block">
          <h2 class="ri-section-title">2 · Risk Radar R1–R4</h2>
          <p class="ri-section-sub">Chỗ nào có thể gãy? Đèn đỏ/vàng trước — mỗi đèn có chuỗi, nguồn, Explain. Không gộp một điểm tổng.</p>
          <div class="radar-grid">
            <div class="radar-lamp on-red">
              <div class="code" style="color:var(--danger)">R4 · VỐN LƯU ĐỘNG</div>
              <h3>Công nợ xấu nhanh</h3>
              <p>45% AR quá hạn · DSO↑ · top KH tập trung. Đây là tín hiệu đang nuốt tăng trưởng — ưu tiên số 1.</p>
              <div class="lamp-meta">
                <span>Nguồn G5 AR</span>
                <span>CERT Q2</span>
                <span>Xu hướng 4Q xấu</span>
              </div>
              <div class="lamp-actions">
                <a class="btn btn-primary" href="#MAIN-APAR-01">Mở APAR-01</a>
                <a class="btn" href="#UI-EXPLAIN">Explain</a>
              </div>
            </div>
            <div class="radar-lamp on-amber">
              <div class="code" style="color:var(--warn)">R2 · ĐÒN BẨY</div>
              <h3>Sát covenant</h3>
              <p>DSCR headroom 8% (↓ 3 quý). Debt/EBITDA 2,8× còn room nhưng xu hướng xấu — đừng xin hạn mức khi R4 chưa dịu.</p>
              <div class="lamp-meta">
                <span>Nguồn G4+G5 vay</span>
                <span>SET-CFO-02</span>
              </div>
              <div class="lamp-actions">
                <a class="btn" href="#MAIN-CFO-02">CFO-02</a>
                <a class="btn" href="#UI-EXPLAIN">Explain</a>
              </div>
            </div>
            <div class="radar-lamp on-green">
              <div class="code" style="color:var(--ok)">R1 · THANH KHOẢN</div>
              <h3>Ổn trong 13 tuần</h3>
              <p>Dự báo CF không thủng ngưỡng · đáy 144,9 tỷ. Stale NH 2 ngày — làm mới trước khi tin tuyệt đối.</p>
              <div class="lamp-meta">
                <span>Nguồn G5 NH</span>
                <span>Stale 2N</span>
              </div>
              <div class="lamp-actions">
                <a class="btn" href="#MAIN-CF-02">CF-02</a>
                <a class="btn" href="#MAIN-DATA-03">Làm mới NH</a>
              </div>
            </div>
            <div class="radar-lamp on-green">
              <div class="code" style="color:var(--ok)">R3 · DISTRESS</div>
              <h3>Z″ vùng an toàn</h3>
              <p>Biến thể SME book-value. Cờ pháp lý quá hạn &gt;3 tháng: không. Z″ ≠ phá sản — không nhầm hai lớp.</p>
              <div class="lamp-meta">
                <span>Z″ SME</span>
                <span>Pháp lý tách</span>
              </div>
              <div class="lamp-actions">
                <a class="btn" href="#MAIN-CFO-02">CFO-02</a>
                <a class="btn" href="#UI-EXPLAIN">Explain</a>
              </div>
            </div>
          </div>
        </div>

        <!-- Beat 4: G0 transmission -->
        <div class="g0-card">
          <div class="g0-head">
            <h3>3 · G0 · Chính sách chỉ huy → DN</h3>
            <span class="g0-channel">Kênh A · tín dụng · độ chắc soft · trễ 1–2 quý</span>
          </div>
          <p>
            <strong>Định hướng siết room tín dụng ngành</strong> — chưa tắt Radar, nhưng trên buồng chỉ huy
            <strong>cấm giả định vay thêm dễ</strong>. Truyền dẫn R7 → đụng R5 trước khi hiện R1.
            <a href="#MAIN-DATA-01">Mở Policy inbox G0 →</a>
          </p>
        </div>

        <!-- Beat 5: Plan + Hub (thin, not competing hero) -->
        <div class="home-rails">
          <div class="home-rail">
            <h3>Plan vs Actual (G6) · neo chiến lược</h3>
            <table class="data">
              <thead><tr><th>Chỉ tiêu</th><th>Plan Q2</th><th>Actual</th><th>Δ</th></tr></thead>
              <tbody>
                <tr><td>Doanh thu</td><td class="num">100,0 tỷ</td><td class="num">98,4 tỷ</td><td class="neg">−1,6%</td></tr>
                <tr><td>OCF</td><td class="num">15,5 tỷ</td><td class="num">16,2 tỷ</td><td class="pos">+4,5%</td></tr>
                <tr><td>Chi bán hàng</td><td class="num">8,1 tỷ</td><td class="num">8,6 tỷ</td><td class="neg">+6,2%</td></tr>
              </tbody>
            </table>
            <p class="toolbar-note">DT lệch Plan nhưng OCF tốt — câu chuyện là WC (R4), không phải “bán kém”. Nguồn <a href="#MAIN-DATA-05">DATA-05</a> · <a href="#MAIN-CFO-08">EFN / Plan</a>.</p>
          </div>
          <div class="home-rail">
            <h3>Input Hub · đủ tín hiệu chưa?</h3>
            <div class="hub-packs" style="grid-template-columns:repeat(4,minmax(0,1fr));margin:0">
              <a class="hub-pack ok" href="#MAIN-DATA-01"><b>G0 CS</b><span>Ready · 3 VB</span></a>
              <div class="hub-pack warn"><b>G1 Vĩ mô</b><span>Thiếu GDP</span></div>
              <div class="hub-pack off"><b>G2 Ngành</b><span>Chưa có</span></div>
              <div class="hub-pack ok"><b>G3 FX/lãi</b><span>Đủ</span></div>
              <a class="hub-pack ok" href="#MAIN-DATA-02"><b>G4 BCTC</b><span>8 quý chốt</span></a>
              <a class="hub-pack bad" href="#MAIN-DATA-03"><b>G5 NH</b><span>BIDV stale</span></a>
              <a class="hub-pack ok" href="#MAIN-DATA-05"><b>G6 Plan</b><span>Q2 đã nạp</span></a>
            </div>
            <p class="toolbar-note">Thiếu G4/G5 Ready → Radar khóa một phần. <a href="#MAIN-DATA-01">DATA-01 →</a></p>
          </div>
        </div>

      </div>
    </main>
  </section>
'''

text = SPA.read_text(encoding="utf-8")
css = RI.read_text(encoding="utf-8")
FRAG.write_text(css, encoding="utf-8")

# Replace ri-ui block in spa
start = text.find("/* Risk Intelligence VN — components")
if start < 0:
    start = text.find("/* Wave A — Risk Intelligence")
if start < 0:
    start = text.find("/* Risk Intelligence VN — design system")
end = text.find(".chart-host {", start if start >= 0 else 0)
if start < 0 or end < 0:
    raise SystemExit(f"CSS markers not found start={start} end={end}")
text = text[:start] + "/* Risk Intelligence VN — design system (mirror _shared/ri-ui.css) */\n" + css + "\n\n" + text[end:]

# Replace HOME-00 section
m = re.search(
    r'<section class="screen-section" id="HOME-00">.*?</section>\s*(?=<section class="screen-section")',
    text,
    re.S,
)
if not m:
    raise SystemExit("HOME-00 section not found")
text = text[: m.start()] + HOME + "\n" + text[m.end() :]

# Soften bundle topbar noise
text = text.replace(
    "Cập nhật 20/07/2026 — + SIIF (Rủi ro Đầu tư Quốc gia, thăm dò, 1/7 màn) · bundle build lại từ <code>financial-screens/screens/*/index.html</code> (SSOT repo)",
    "Risk Intelligence DN Việt Nam · Pulse → Radar → G0 · số CERT mới lên board",
    1,
)

SPA.write_text(text, encoding="utf-8")
print("HOME redrawn + ri-ui injected")
