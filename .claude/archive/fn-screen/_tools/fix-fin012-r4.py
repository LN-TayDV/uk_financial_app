# -*- coding: utf-8 -*-
from pathlib import Path

p = Path(__file__).resolve().parents[1] / "src" / "FIN012" / "section.html"
text = p.read_text(encoding="utf-8")
marker = '<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Tổng dư nợ'
idx = text.find(marker)
if idx < 0:
    raise SystemExit("marker not found")
head = text[:idx]
tail = r"""<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Tổng dư nợ &amp; % sử dụng trần tỷ trọng dư nợ theo TCTD (VB-11) theo kỳ (8Q)</span><div class="fd-ig-grid__tools"></div></div><div class="fd-ig-grid__body"><div class="table-wrap"><table class="data">
<thead><tr><th>Kỳ</th><th>24Q3</th><th>24Q4</th><th>25Q1</th><th>25Q2</th><th>25Q3</th><th>25Q4</th><th>26Q1</th><th>26Q2</th><th style="color:var(--muted)">26Q3F</th></tr></thead>
<tbody>
<tr><td>Tổng dư nợ</td><td class="num">130.000.000.000</td><td class="num">140.000.000.000</td><td class="num">150.000.000.000</td><td class="num">160.000.000.000</td><td class="num">168.000.000.000</td><td class="num">174.000.000.000</td><td class="num">180.000.000.000</td><td class="num"><strong>186.500.000.000</strong></td><td class="num" style="color:var(--muted);font-style:italic">≈193.000.000.000</td></tr>
<tr><td>% sử dụng bình quân</td><td>0,28%</td><td>0,30%</td><td>0,32%</td><td>0,35%</td><td>0,37%</td><td>0,38%</td><td>0,39%</td><td><strong>0,40%</strong></td><td style="color:var(--muted);font-style:italic">≈0,41%</td></tr>
</tbody>
</table></div></div></div>
<section aria-label="Thứ tự tiếp cận TCTD" class="dd-section fd-l1-board" data-fd-surface="tctd-order" id="cfo05-proposal">
<h2 class="dd-section__title">Gợi ý thứ tự tiếp cận TCTD · ngày tham chiếu 2026-Q2</h2>
<p class="toolbar-note">Cùng grain util% theo TCTD — bảng trái ‖ chart phải (≥640px). Chọn hàng để highlight bar. Ngưỡng theo dõi 80% trên chart.</p>
<div class="btn-row" style="margin-bottom:0.5rem">
<label>Sắp xếp
<select id="cfo05-order-sort">
<option value="room">Dư địa ↓</option>
<option value="util">Tỷ lệ đang dùng ↑</option>
<option value="debt">Đã dùng ↓</option>
</select>
</label>
<span class="badge badge-muted" id="cfo05-order-status" style="display:none"></span>
</div>
<div class="split fd-viz-pair" data-fd-pair="table-chart">
<div class="fd-ig-grid"><div class="fd-ig-grid__caption"><span>Thứ tự tiếp cận</span><div class="fd-ig-grid__tools"></div></div><div class="fd-ig-grid__body"><div class="fd-viz-pair__table table-wrap">
<table class="data" id="cfo05-order-table">
<thead>
<tr><th>Hạng</th><th>TCTD</th><th>Đã dùng</th><th>Hạn mức</th><th>Dư địa</th><th>Đang dùng %</th><th>Trạng thái</th></tr>
</thead>
<tbody id="cfo05-order-body">
<tr class="dd-row--focus" data-debt="70.4" data-limit="17040" data-rank="1" data-room="16969.6" data-tctd="Vietcombank" data-util="0.4">
<td class="num">1</td><td><strong>Vietcombank</strong></td><td class="num">70,4 tỷ</td><td class="num">17.040 tỷ</td><td class="num">16.970 tỷ</td><td class="num">0,4%</td><td><span class="badge badge-ok">Ưu tiên</span></td>
</tr>
<tr data-debt="52.1" data-limit="11820" data-rank="2" data-room="11767.9" data-tctd="BIDV" data-util="0.4">
<td class="num">2</td><td>BIDV</td><td class="num">52,1 tỷ</td><td class="num">11.820 tỷ</td><td class="num">11.768 tỷ</td><td class="num">0,4%</td><td><span class="badge badge-ok">Tiếp</span></td>
</tr>
<tr data-debt="38" data-limit="9024" data-rank="3" data-room="8986" data-tctd="Techcombank" data-util="0.4">
<td class="num">3</td><td>Techcombank</td><td class="num">38,0 tỷ</td><td class="num">9.024 tỷ</td><td class="num">8.986 tỷ</td><td class="num">0,4%</td><td><span class="badge badge-muted">Theo dõi</span></td>
</tr>
<tr data-debt="26" data-limit="7320" data-rank="4" data-room="7294" data-tctd="VPBank" data-util="0.4">
<td class="num">4</td><td>VPBank</td><td class="num">26,0 tỷ</td><td class="num">7.320 tỷ</td><td class="num">7.294 tỷ</td><td class="num">0,4%</td><td><span class="badge badge-muted">Cuối</span></td>
</tr>
</tbody>
</table>
</div></div></div>
<div class="fd-viz-pair__chart">
<p class="fd-chart-caption">Tỷ lệ đang dùng theo TCTD (ngưỡng theo dõi 80%)</p>
<div class="chart-box" style="min-height:220px;height:220px">
<div aria-label="Tỷ lệ đang dùng TCTD" class="chart-host md" id="ech-chart-cfo05-room" role="img" style="height:220px;width:100%"></div>
</div>
<div class="chart-legend">
<span><span class="dot" style="background:var(--brand)"></span>Đang dùng %</span>
<span><span class="dot" style="background:var(--warn)"></span>Ngưỡng 80%</span>
</div>
</div>
</div>
</section>
<div class="banner-warn" style="background:var(--info-soft,var(--law-soft));border-color:var(--brand-soft,var(--law-soft))">ℹ tỷ trọng dư nợ theo TCTD (VB-11) Điều 136 giới hạn <strong>mức tập trung tín dụng vào một khách hàng</strong> mà mỗi TCTD được phép nắm giữ — không phải trần nợ tối đa của doanh nghiệp. Hạn mức thực tế DN được cấp (thoả thuận tín dụng, TSBĐ, dòng tiền, điều kiện vay ở <a href="#MAIN-CFO-02">Cam kết vay</a>) là lớp dữ liệu riêng; màn này chỉ hiển thị dư nợ hiện tại và dư địa so trần pháp lý TCTD để hỗ trợ quyết định huy động (ví dụ sau nhu cầu vốn ngoài ở <a href="#MAIN-CFO-08">CFO-08</a>).</div>
<div aria-hidden="true" class="btn-row" hidden="" style="margin-top:0.85rem">
<a class="btn" href="#SET-CFO-03">→ SET-CFO-03 (TCTD &amp; % VB-11)</a>
</div>
</main>
</section>
"""
p.write_text(head + tail, encoding="utf-8")
print("ok", p, len(head + tail))
