# Wave A 1–4: rewrite HOME, DATA-01, radar banners, layered nav on spa.html
$ErrorActionPreference = 'Stop'
$spaPath = Join-Path (Split-Path $PSScriptRoot -Parent) 'spa.html'
$lines = [System.Collections.Generic.List[string]]::new()
$lines.AddRange([string[]](Get-Content $spaPath -Encoding UTF8))

function Find-Line([string]$pattern, [int]$start = 0) {
  for ($i = $start; $i -lt $lines.Count; $i++) {
    if ($lines[$i] -match $pattern) { return $i }
  }
  throw "Not found: $pattern"
}

function Replace-Range([int]$start, [int]$endExclusive, [string[]]$newLines) {
  $lines.RemoveRange($start, $endExclusive - $start)
  $lines.InsertRange($start, $newLines)
}

# --- CSS for Wave A (before </style>) ---
$cssIdx = Find-Line '^\s*</style>\s*$'
$waveCss = @(
  '',
  '/* Wave A — Risk Intelligence hub + radar lamps */',
  '.ri-hero { background:var(--panel); border:1px solid var(--line); border-left:4px solid var(--danger); border-radius:var(--radius-lg); padding:1rem 1.1rem; margin-bottom:1rem; display:grid; grid-template-columns:1fr auto; gap:1rem; align-items:start; }',
  '.ri-hero h2 { margin:0; font-size:1.2rem; font-weight:700; color:var(--ink); line-height:1.3; max-width:36rem; }',
  '.ri-hero .kicker { margin:0 0 0.35rem; font-size:0.75rem; font-weight:700; color:var(--danger); text-transform:uppercase; letter-spacing:0.04em; }',
  '.ri-hero ul { margin:0.55rem 0 0; padding-left:1.1rem; color:var(--ink); font-weight:500; font-size:0.875rem; }',
  '.ri-hero .actions { display:flex; flex-direction:column; gap:0.4rem; min-width:11rem; }',
  '.pulse-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:0.65rem; margin-bottom:1rem; }',
  '@media (max-width:1100px){ .pulse-grid,.radar-grid,.hub-packs,.ri-hero{grid-template-columns:1fr;} }',
  '.pulse-card { display:block; background:var(--panel); border:1px solid var(--line); border-radius:var(--radius-md); padding:0.85rem; text-decoration:none; color:inherit; }',
  '.pulse-card:hover { border-color:var(--brand-2); }',
  '.pulse-card .lbl { font-size:0.8rem; font-weight:600; color:var(--ink); margin:0; }',
  '.pulse-card .val { font-size:1.25rem; font-weight:700; margin:0.35rem 0 0.2rem; color:var(--ink); }',
  '.pulse-card .delta { font-size:0.75rem; font-weight:600; margin:0; }',
  '.pulse-card.warn { border-color:#f0d2a8; background:var(--warn-soft); }',
  '.pulse-card.danger { border-color:#f0c4bf; background:var(--danger-soft); }',
  '.radar-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:0.65rem; margin-bottom:1rem; }',
  '.radar-lamp { background:var(--panel); border:1px solid var(--line); border-radius:var(--radius-md); padding:0.85rem; }',
  '.radar-lamp .code { font-size:0.7rem; font-weight:700; letter-spacing:0.04em; }',
  '.radar-lamp h3 { margin:0.25rem 0; font-size:0.95rem; font-weight:700; color:var(--ink); }',
  '.radar-lamp p { margin:0; font-size:0.8rem; font-weight:500; color:var(--muted); line-height:1.4; }',
  '.radar-lamp .lamp-actions { margin-top:0.55rem; display:flex; flex-wrap:wrap; gap:0.35rem; }',
  '.radar-lamp.on-red { border-top:3px solid var(--danger); }',
  '.radar-lamp.on-amber { border-top:3px solid var(--warn); }',
  '.radar-lamp.on-green { border-top:3px solid var(--ok); }',
  '.hub-packs { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:0.45rem; margin-bottom:1rem; }',
  '.hub-pack { border:1px solid var(--line); border-radius:var(--radius-sm); padding:0.55rem 0.6rem; background:var(--panel); }',
  '.hub-pack b { display:block; font-size:0.78rem; color:var(--ink); }',
  '.hub-pack span { font-size:0.72rem; font-weight:600; color:var(--muted); }',
  '.hub-pack.ok { border-top:3px solid var(--ok); }',
  '.hub-pack.warn { border-top:3px solid var(--warn); }',
  '.hub-pack.bad { border-top:3px solid var(--danger); }',
  '.hub-pack.off { border-top:3px solid var(--line); opacity:0.9; }',
  '.g0-card { background:var(--law-soft); border:1px solid #c8c9f0; border-radius:var(--radius-md); padding:0.85rem 1rem; margin-bottom:1rem; }',
  '.g0-card h3 { margin:0 0 0.35rem; font-size:0.95rem; font-weight:700; color:var(--law); }',
  '.g0-card p { margin:0; font-size:0.85rem; font-weight:500; color:var(--ink); line-height:1.45; }',
  '.radar-banner { display:flex; flex-wrap:wrap; align-items:center; gap:0.5rem 0.75rem; padding:0.65rem 0.85rem; border-radius:var(--radius-md); border:1px solid var(--line); background:var(--panel-2); margin-bottom:0.85rem; }',
  '.radar-banner.r-red { border-left:4px solid var(--danger); background:var(--danger-soft); }',
  '.radar-banner.r-amber { border-left:4px solid var(--warn); background:var(--warn-soft); }',
  '.radar-banner strong { font-size:0.88rem; color:var(--ink); }',
  '.radar-banner span { font-size:0.8rem; font-weight:500; color:var(--ink); }',
  '.nav-layer-label { font-size:0.65rem; font-weight:700; letter-spacing:0.06em; text-transform:uppercase; color:var(--muted); padding:0.85rem 0.65rem 0.2rem; }',
  '.bundle-topbar { background:var(--panel) !important; color:var(--ink) !important; border-bottom:1px solid var(--line); }',
  '.bundle-topbar a { color:var(--brand) !important; }',
  '</style>'
)
Replace-Range $cssIdx ($cssIdx + 1) $waveCss
Write-Host 'CSS Wave A injected'

# --- NAV ---
$navStart = Find-Line '<a class="logo" href="#HOME-00">'
$navEnd = Find-Line '<div style="flex:1;display:flex;flex-direction:column;min-width:0">'
$navNew = @'
    <a class="logo" href="#HOME-00">Phân tích DN<small>Risk Intelligence · SPA SSOT</small></a>
    <a href="#HOME-00" class="nav-top-item" data-screen="HOME-00">Tình hình DN · Pulse &amp; Radar</a>

    <div class="nav-layer-label">Làm việc</div>
    <div class="nav-tree-group" id="navgroup-work">
      <button type="button" class="nav-tree-toggle" data-group="navgroup-work"><span class="chev">▼</span><span>Hàng ngày</span></button>
      <div class="nav-tree-children">
        <a href="#MAIN-CF-01" class="nav-item" data-screen="MAIN-CF-01"><span class="nav-item-name">Tiền &amp; thanh khoản</span><span class="nav-item-code">CF-01</span></a>
        <a href="#MAIN-CF-02" class="nav-item" data-screen="MAIN-CF-02"><span class="nav-item-name">Dự báo dòng tiền</span><span class="nav-item-code">CF-02 · R1</span></a>
        <a href="#MAIN-APAR-01" class="nav-item" data-screen="MAIN-APAR-01"><span class="nav-item-name">Công nợ khách</span><span class="nav-item-code">APAR-01 · R4</span></a>
        <a href="#MAIN-APAR-02" class="nav-item" data-screen="MAIN-APAR-02"><span class="nav-item-name">Phải trả &amp; lịch</span><span class="nav-item-code">APAR-02</span></a>
        <a href="#MAIN-CFO-04" class="nav-item" data-screen="MAIN-CFO-04"><span class="nav-item-name">Buồng chỉ huy</span><span class="nav-item-code">CFO-04</span></a>
        <a href="#MAIN-GOV-01" class="nav-item" data-screen="MAIN-GOV-01"><span class="nav-item-name">Chốt số kỳ</span><span class="nav-item-code">GOV-01</span></a>
      </div>
    </div>

    <div class="nav-layer-label">Radar · đào sâu</div>
    <div class="nav-tree-group" id="navgroup-radar">
      <button type="button" class="nav-tree-toggle" data-group="navgroup-radar"><span class="chev">▼</span><span>R1–R4 &amp; sức khỏe</span></button>
      <div class="nav-tree-children">
        <a href="#MAIN-CFO-02" class="nav-item" data-screen="MAIN-CFO-02"><span class="nav-item-name">Sức khỏe &amp; cam kết vay</span><span class="nav-item-code">CFO-02 · R2/R3</span></a>
        <a href="#MAIN-CFO-01" class="nav-item" data-screen="MAIN-CFO-01"><span class="nav-item-name">Dupont (drill từ Pulse)</span><span class="nav-item-code">CFO-01</span></a>
        <a href="#MAIN-CF-03" class="nav-item" data-screen="MAIN-CF-03"><span class="nav-item-name">Báo cáo LCTT (B03)</span><span class="nav-item-code">CF-03</span></a>
        <a href="#MAIN-CFO-05" class="nav-item" data-screen="MAIN-CFO-05"><span class="nav-item-name">Huy động vốn &amp; hạn mức</span><span class="nav-item-code">CFO-05 · R5</span></a>
        <a href="#MAIN-CFO-08" class="nav-item" data-screen="MAIN-CFO-08"><span class="nav-item-name">Hoạch định tăng trưởng</span><span class="nav-item-code">CFO-08</span></a>
        <a href="#UI-EXPLAIN" class="nav-item" data-screen="UI-EXPLAIN"><span class="nav-item-name">Giải thích chỉ số</span><span class="nav-item-code">EXPLAIN</span></a>
        <a href="#UI-PERIOD-BAR" class="nav-item" data-screen="UI-PERIOD-BAR"><span class="nav-item-name">Thanh kỳ chung</span><span class="nav-item-code">PERIOD</span></a>
      </div>
    </div>

    <div class="nav-layer-label">Nguồn số liệu</div>
    <div class="nav-tree-group" id="navgroup-data">
      <button type="button" class="nav-tree-toggle" data-group="navgroup-data"><span class="chev">▼</span><span>Input Hub G0–G6</span></button>
      <div class="nav-tree-children">
        <a href="#MAIN-DATA-01" class="nav-item" data-screen="MAIN-DATA-01"><span class="nav-item-name">Sẵn sàng gói tín hiệu</span><span class="nav-item-code">DATA-01</span></a>
        <a href="#MAIN-DATA-02" class="nav-item" data-screen="MAIN-DATA-02"><span class="nav-item-name">Bộ BCTC</span><span class="nav-item-code">DATA-02 · G4</span></a>
        <a href="#MAIN-DATA-03" class="nav-item" data-screen="MAIN-DATA-03"><span class="nav-item-name">Tiền mặt &amp; NH</span><span class="nav-item-code">DATA-03 · G5</span></a>
        <a href="#MAIN-DATA-04" class="nav-item" data-screen="MAIN-DATA-04"><span class="nav-item-name">Công nợ mở</span><span class="nav-item-code">DATA-04 · G5</span></a>
        <a href="#MAIN-DATA-05" class="nav-item" data-screen="MAIN-DATA-05"><span class="nav-item-name">Giả định &amp; kế hoạch</span><span class="nav-item-code">DATA-05 · G6</span></a>
        <a href="#MAIN-DATA-06" class="nav-item" data-screen="MAIN-DATA-06"><span class="nav-item-name">Nạp lịch sử đa kỳ</span><span class="nav-item-code">DATA-06</span></a>
        <a href="#SET-DATA-01" class="nav-item" data-screen="SET-DATA-01"><span class="nav-item-name">Cài đặt · Kết nối nguồn</span><span class="nav-item-code">SET</span></a>
        <a href="#SET-DATA-02" class="nav-item" data-screen="SET-DATA-02"><span class="nav-item-name">Cài đặt · Mapping</span><span class="nav-item-code">SET</span></a>
        <a href="#SET-DATA-03" class="nav-item" data-screen="SET-DATA-03"><span class="nav-item-name">Cài đặt · Stale</span><span class="nav-item-code">SET</span></a>
      </div>
    </div>

    <div class="nav-layer-label">Cài đặt</div>
    <div class="nav-tree-group collapsed" id="navgroup-set">
      <button type="button" class="nav-tree-toggle" data-group="navgroup-set"><span class="chev">▼</span><span>Tham số hệ thống</span></button>
      <div class="nav-tree-children">
        <a href="#SET-CFO-01" class="nav-item" data-screen="SET-CFO-01"><span class="nav-item-name">WACC &amp; CAPM</span><span class="nav-item-code">SET-CFO-01</span></a>
        <a href="#SET-CFO-02" class="nav-item" data-screen="SET-CFO-02"><span class="nav-item-name">Covenant</span><span class="nav-item-code">SET-CFO-02</span></a>
        <a href="#SET-CFO-03" class="nav-item" data-screen="SET-CFO-03"><span class="nav-item-name">TCTD &amp; hạn mức</span><span class="nav-item-code">SET-CFO-03</span></a>
        <a href="#SET-CFO-04" class="nav-item" data-screen="SET-CFO-04"><span class="nav-item-name">Ngưỡng VB-15</span><span class="nav-item-code">SET-CFO-04</span></a>
        <a href="#SET-CF-01" class="nav-item" data-screen="SET-CF-01"><span class="nav-item-name">Nguồn CF</span><span class="nav-item-code">SET-CF-01</span></a>
        <a href="#SET-CF-02" class="nav-item" data-screen="SET-CF-02"><span class="nav-item-name">Kịch bản CF</span><span class="nav-item-code">SET-CF-02</span></a>
        <a href="#SET-APAR-01" class="nav-item" data-screen="SET-APAR-01"><span class="nav-item-name">Hạn mức KH</span><span class="nav-item-code">SET-APAR</span></a>
        <a href="#SET-SYS-01" class="nav-item" data-screen="SET-SYS-01"><span class="nav-item-name">DN &amp; chế độ BCTC</span><span class="nav-item-code">SYS-01</span></a>
        <a href="#SET-SYS-02" class="nav-item" data-screen="SET-SYS-02"><span class="nav-item-name">Thuế suất mô hình</span><span class="nav-item-code">SYS-02</span></a>
        <a href="#SET-SYS-03" class="nav-item" data-screen="SET-SYS-03"><span class="nav-item-name">Tài khoản NH</span><span class="nav-item-code">SYS-03</span></a>
        <a href="#SET-SYS-04" class="nav-item" data-screen="SET-SYS-04"><span class="nav-item-name">Phân quyền</span><span class="nav-item-code">SYS-04</span></a>
        <a href="#SET-SYS-05" class="nav-item" data-screen="SET-SYS-05"><span class="nav-item-name">Kỳ phân tích</span><span class="nav-item-code">SYS-05</span></a>
        <a href="#SET-SYS-07" class="nav-item" data-screen="SET-SYS-07"><span class="nav-item-name">Ngôn ngữ &amp; định dạng</span><span class="nav-item-code">SYS-07</span></a>
      </div>
    </div>

    <div class="nav-layer-label">Tham chiếu</div>
    <div class="nav-tree-group collapsed" id="navgroup-form">
      <button type="button" class="nav-tree-toggle" data-group="navgroup-form"><span class="chev">▼</span><span>Thư viện công thức</span></button>
      <div class="nav-tree-children">
        <a href="#MAIN-FORM-01" class="nav-item" data-screen="MAIN-FORM-01"><span class="nav-item-name">Thư viện CT</span><span class="nav-item-code">FORM-01</span></a>
        <a href="#MAIN-FORM-02" class="nav-item" data-screen="MAIN-FORM-02"><span class="nav-item-name">Soạn thảo CT</span><span class="nav-item-code">FORM-02</span></a>
        <a href="#SET-FORM-01" class="nav-item" data-screen="SET-FORM-01"><span class="nav-item-name">Biến hệ thống</span><span class="nav-item-code">SET</span></a>
        <a href="#SET-FORM-02" class="nav-item" data-screen="SET-FORM-02"><span class="nav-item-name">Môi trường test</span><span class="nav-item-code">SET</span></a>
      </div>
    </div>

    <div class="nav-tree-group collapsed" id="navgroup-defer">
      <button type="button" class="nav-tree-toggle" data-group="navgroup-defer"><span class="chev">▼</span><span>Để sau (DEFER)</span></button>
      <div class="nav-tree-children">
        <a href="#MAIN-CFO-03" class="nav-item" data-screen="MAIN-CFO-03"><span class="nav-item-name">Thẩm định dự án</span><span class="nav-item-code">CFO-03</span></a>
        <a href="#MAIN-CFO-06" class="nav-item" data-screen="MAIN-CFO-06"><span class="nav-item-name">M&amp;A</span><span class="nav-item-code">CFO-06</span></a>
        <a href="#MAIN-CFO-07" class="nav-item" data-screen="MAIN-CFO-07"><span class="nav-item-name">Benchmark ngành</span><span class="nav-item-code">CFO-07</span></a>
        <a href="#MAIN-CFO-09" class="nav-item" data-screen="MAIN-CFO-09"><span class="nav-item-name">Cổ tức / mua lại</span><span class="nav-item-code">CFO-09</span></a>
        <a href="#MAIN-CF-04" class="nav-item" data-screen="MAIN-CF-04"><span class="nav-item-name">Rủi ro tỷ giá</span><span class="nav-item-code">CF-04 · R6</span></a>
        <a href="#SET-CF-03" class="nav-item" data-screen="SET-CF-03"><span class="nav-item-name">TCTD phái sinh FX</span><span class="nav-item-code">SET</span></a>
      </div>
    </div>

    <div class="nav-tree-group collapsed" id="navgroup-siif">
      <button type="button" class="nav-tree-toggle" data-group="navgroup-siif"><span class="chev">▼</span><span>SIIF · thăm dò</span></button>
      <div class="nav-tree-children">
        <a href="#MAIN-SIIF-00" class="nav-item" data-screen="MAIN-SIIF-00"><span class="nav-item-name">Hub SIIF</span><span class="nav-item-code">SIIF-00</span></a>
      </div>
    </div>

    <div class="sidebar-footer">
      <span>Wave A · RI VN · spa SSOT</span>
      <button type="button" class="collapse-all-btn" id="collapseAllBtn">Thu gọn tất cả</button>
    </div>
'@ -split "`n" | ForEach-Object { $_.TrimEnd("`r") }

Replace-Range $navStart $navEnd $navNew
Write-Host 'Nav layered'

# --- HOME-00 ---
$homeStart = Find-Line 'id="HOME-00"'
$homeEnd = Find-Line 'id="MAIN-GOV-01"'
$homeNew = @'
    <section class="screen-section" id="HOME-00">
    <header class="topbar">
      <div class="crumbs"><strong>Công ty TNHH Demo ABC</strong> · Tình hình DN · Pulse &amp; Radar</div>
      <div class="right">
        <a class="badge badge-muted" href="#SET-SYS-05">2026-Q2 ✎</a>
        <span class="badge badge-cert">CERT-2026Q2-01</span>
        <span class="badge badge-muted">Nguyễn Văn A · CFO</span>
      </div>
    </header>
    <main class="content">
      <div class="page-title">
        <div>
          <h1>Tình hình doanh nghiệp</h1>
          <p>Operating Pulse · Risk Radar R1–R4 · chính sách chỉ huy (G0) — 60 giây biết việc cần làm</p>
        </div>
      </div>

      <div class="period-bar">
        <label>Xem kỳ<select><option selected>Quý 2 / 2026</option><option>Quý 1 / 2026</option></select></label>
        <label>So với<select><option selected>Cùng kỳ năm trước</option><option>Ngân sách (G6)</option></select></label>
        <span class="badge badge-ok" style="align-self:flex-end;margin-bottom:0.35rem">Số đã chốt · đủ Pulse</span>
      </div>

      <div class="ri-hero">
        <div>
          <p class="kicker">Việc cần làm trước · mức cao</p>
          <h2>Siết bán chịu với khách chậm trả và kiểm tra cam kết vay ngân hàng</h2>
          <ul>
            <li><strong>R4:</strong> 45% phải thu quá hạn — tập trung vài khách lớn.</li>
            <li><strong>R2:</strong> DSCR headroom còn 8% — sát ngưỡng vàng 10%.</li>
            <li><strong>G0:</strong> Ngành bị định hướng siết tín dụng — vay mới khó hơn.</li>
          </ul>
        </div>
        <div class="actions">
          <a class="btn btn-primary" href="#MAIN-APAR-01">Xem công nợ · R4</a>
          <a class="btn" href="#MAIN-CFO-02">Cam kết vay · R2/R3</a>
          <a class="btn" href="#MAIN-CFO-04">Mở buồng chỉ huy</a>
        </div>
      </div>

      <div class="g0-card">
        <h3>G0 · Chính sách chỉ huy (teaser)</h3>
        <p><strong>NHNN / ngành:</strong> định hướng siết room tín dụng lĩnh vực — kênh tín dụng (A) · độ chắc <em>soft</em> · trễ ước tính 1–2 quý.
          Chưa đủ để tắt Radar, nhưng <strong>cấm giả định vay thêm dễ</strong> trên buồng chỉ huy.
          <a href="#MAIN-DATA-01">Mở Input Hub G0 →</a></p>
      </div>

      <h2 style="font-size:1.05rem;margin:0 0 0.55rem;color:var(--ink)">Operating Pulse</h2>
      <div class="pulse-grid">
        <a class="pulse-card" href="#MAIN-CFO-01">
          <p class="lbl">Doanh thu</p>
          <p class="val">98,4 tỷ ₫</p>
          <p class="delta" style="color:var(--ok)">+8,2% YoY · PlanΔ −1,6%</p>
        </a>
        <a class="pulse-card" href="#MAIN-CF-01">
          <p class="lbl">Tiền từ hoạt động</p>
          <p class="val">16,2 tỷ ₫</p>
          <p class="delta" style="color:var(--ok)">Trên kế hoạch 4,5%</p>
        </a>
        <a class="pulse-card" href="#MAIN-CF-02">
          <p class="lbl">Tiền mặt dùng được</p>
          <p class="val">154 tỷ ₫</p>
          <p class="delta" style="color:var(--ok)">Đủ ngưỡng · R1 xanh</p>
        </a>
        <a class="pulse-card danger" href="#MAIN-APAR-01">
          <p class="lbl">Vòng tiền hàng (CCC)</p>
          <p class="val">68 ngày</p>
          <p class="delta" style="color:var(--danger)">Lệch mục tiêu 60N · R4</p>
        </a>
      </div>

      <h2 style="font-size:1.05rem;margin:0 0 0.55rem;color:var(--ink)">Risk Radar R1–R4</h2>
      <p style="margin:0 0 0.65rem;font-size:0.85rem;font-weight:500;color:var(--ink)">Mỗi đèn → chuỗi + nguồn + giải thích. Không hộp đen một điểm tổng.</p>
      <div class="radar-grid">
        <div class="radar-lamp on-green">
          <div class="code" style="color:var(--ok)">R1 · THANH KHOẢN</div>
          <h3>Ổn trong 13 tuần</h3>
          <p>Dự báo CF không thủng ngưỡng · điểm thấp 144,9 tỷ. Stale NH 2 ngày — làm mới nguồn.</p>
          <div class="lamp-actions">
            <a class="btn" href="#MAIN-CF-02">CF-02</a>
            <a class="btn" href="#UI-EXPLAIN">? Explain</a>
          </div>
        </div>
        <div class="radar-lamp on-amber">
          <div class="code" style="color:var(--warn)">R2 · ĐÒN BẨY</div>
          <h3>Sát covenant</h3>
          <p>DSCR headroom 8% (↓ 3 quý). Debt/EBITDA 2,8× còn room nhưng xu hướng xấu.</p>
          <div class="lamp-actions">
            <a class="btn" href="#MAIN-CFO-02">CFO-02</a>
            <a class="btn" href="#UI-EXPLAIN">? Explain</a>
          </div>
        </div>
        <div class="radar-lamp on-green">
          <div class="code" style="color:var(--ok)">R3 · DISTRESS</div>
          <h3>Z″ vùng an toàn</h3>
          <p>Biến thể SME book-value (#256). Cờ pháp lý &gt;3 tháng: không. Không nhầm Z với phá sản.</p>
          <div class="lamp-actions">
            <a class="btn" href="#MAIN-CFO-02">CFO-02</a>
            <a class="btn" href="#UI-EXPLAIN">? Explain</a>
          </div>
        </div>
        <div class="radar-lamp on-red">
          <div class="code" style="color:var(--danger)">R4 · WC / TẬP TRUNG</div>
          <h3>Công nợ xấu nhanh</h3>
          <p>45% AR quá hạn · top 5 KH chiếm lớn. DSO↑ và CCC lệch mục tiêu.</p>
          <div class="lamp-actions">
            <a class="btn btn-primary" href="#MAIN-APAR-01">APAR-01</a>
            <a class="btn" href="#UI-EXPLAIN">? Explain</a>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-h">Plan vs Actual (G6) · mỏng</div>
          <div class="card-b">
            <table class="data">
              <thead><tr><th>Chỉ tiêu</th><th>Plan Q2</th><th>Actual</th><th>Δ</th></tr></thead>
              <tbody>
                <tr><td>Doanh thu</td><td class="num">100,0 tỷ</td><td class="num">98,4 tỷ</td><td class="neg">−1,6%</td></tr>
                <tr><td>OCF</td><td class="num">15,5 tỷ</td><td class="num">16,2 tỷ</td><td class="pos">+4,5%</td></tr>
                <tr><td>Chi bán hàng</td><td class="num">8,1 tỷ</td><td class="num">8,6 tỷ</td><td class="neg">+6,2%</td></tr>
              </tbody>
            </table>
            <p class="toolbar-note">Neo chiến lược từ kế hoạch nội bộ — chưa full EPM. Nguồn: <a href="#MAIN-DATA-05">DATA-05</a>.</p>
          </div>
        </div>
        <div class="card">
          <div class="card-h">Input Hub · độ sẵn sàng</div>
          <div class="card-b">
            <div class="hub-packs" style="grid-template-columns:repeat(4,minmax(0,1fr));margin:0">
              <div class="hub-pack ok"><b>G0 CS</b><span>3 sự kiện</span></div>
              <div class="hub-pack warn"><b>G1 Vĩ mô</b><span>Thiếu GDP</span></div>
              <div class="hub-pack off"><b>G2 Ngành</b><span>Chưa có</span></div>
              <div class="hub-pack ok"><b>G3 FX/lãi</b><span>Đủ</span></div>
              <div class="hub-pack ok"><b>G4 BCTC</b><span>8 quý chốt</span></div>
              <div class="hub-pack bad"><b>G5 NH</b><span>BIDV stale</span></div>
              <div class="hub-pack ok"><b>G6 Plan</b><span>Q2 đã nạp</span></div>
            </div>
            <p class="toolbar-note" style="margin-top:0.65rem">Thiếu G4/G5 đủ → không mở Radar đầy đủ. <a href="#MAIN-DATA-01">Chi tiết DATA-01 →</a></p>
          </div>
        </div>
      </div>

      <div class="btn-row" style="margin-top:0.85rem">
        <a class="btn" href="#MAIN-CFO-04">Buồng chỉ huy</a>
        <a class="btn" href="#MAIN-GOV-01">Chốt số kỳ</a>
        <a class="btn" href="#MAIN-DATA-01">Input Hub</a>
        <a class="btn" href="#UI-EXPLAIN">Explain</a>
      </div>
    </main>
  </section>
'@ -split "`n" | ForEach-Object { $_.TrimEnd("`r") }

Replace-Range $homeStart $homeEnd $homeNew
Write-Host 'HOME-00 rewritten'

# --- DATA-01 ---
$dataStart = Find-Line 'id="MAIN-DATA-01"'
$dataEnd = Find-Line 'id="MAIN-DATA-02"'
$dataNew = @'
<section class="screen-section" id="MAIN-DATA-01">
    <header class="topbar">
      <div class="crumbs"><strong>Công ty TNHH Demo ABC</strong> · Input Hub G0–G6</div>
      <div class="right">
        <a class="badge badge-muted" href="#SET-SYS-05">2026-Q2 ✎</a>
        <span class="badge badge-cert">CERT-2026Q2-01</span>
        <span>KTT / CFO</span>
      </div>
    </header>
    <main class="content">
      <div class="page-title">
        <div>
          <h1>Input Hub — sẵn sàng gói tín hiệu G0–G6</h1>
          <p>Kỳ này đủ dữ liệu để tin Pulse / Radar chưa? Chưa CERT → không lên board chiến lược mặc định.</p>
        </div>
        <a class="btn btn-primary" href="#MAIN-GOV-01">Chốt số kỳ</a>
      </div>

      <div class="period-bar">
        <label>Kỳ phân tích<select><option>2026-Q2</option><option>2026-Q1</option></select></label>
        <label>Dải lịch sử<select><option>2023-Q1 → 2026-Q2</option></select></label>
        <span class="badge badge-warn">G5 NH · stale</span>
        <span class="badge badge-ok">G4 BCTC · đủ</span>
      </div>

      <div class="banner-warn">
        Quy tắc: thiếu <strong>G4 BCTC</strong> hoặc <strong>G5 vận hành</strong> (Ready) → Radar đầy đủ bị khóa một phần. G0 là hạng 1 khi diễn giải xung đột với G1.
      </div>

      <h2 style="font-size:1.05rem;margin:0 0 0.55rem">Bảy gói · trạng thái</h2>
      <div class="hub-packs">
        <a class="hub-pack ok" href="#MAIN-DATA-01" style="text-decoration:none;color:inherit"><b>G0 Luật &amp; CS</b><span>Ready · 3 VB</span></a>
        <div class="hub-pack warn"><b>G1 Vĩ mô</b><span>Partial · thiếu GDP</span></div>
        <div class="hub-pack off"><b>G2 Ngành</b><span>Missing · không bịa</span></div>
        <div class="hub-pack ok"><b>G3 Lãi · FX</b><span>Ready</span></div>
        <a class="hub-pack ok" href="#MAIN-DATA-02" style="text-decoration:none;color:inherit"><b>G4 BCTC</b><span>Ready · 8 quý</span></a>
        <a class="hub-pack bad" href="#MAIN-DATA-03" style="text-decoration:none;color:inherit"><b>G5 Ops</b><span>Stale · BIDV</span></a>
        <a class="hub-pack ok" href="#MAIN-DATA-05" style="text-decoration:none;color:inherit"><b>G6 Plan</b><span>Ready · Q2</span></a>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-h">Ma trận gói × độ tin</div>
          <div class="card-b table-wrap">
            <table class="data">
              <thead><tr><th>Gói</th><th>Trạng thái</th><th>periodId</th><th>Owner</th><th>Việc</th></tr></thead>
              <tbody>
                <tr><td><strong>G0</strong> Policy</td><td><span class="badge badge-ok">Ready</span></td><td>2026-Q2</td><td>CFO</td><td>Theo dõi room tín dụng ngành</td></tr>
                <tr><td><strong>G1</strong> Macro</td><td><span class="badge badge-warn">Partial</span></td><td>2026-Q1</td><td>PT</td><td>Bổ sung GDP / tín dụng nền</td></tr>
                <tr><td><strong>G2</strong> Industry</td><td><span class="badge badge-muted">Missing</span></td><td>—</td><td>—</td><td>Không hiện “so ngành” giả</td></tr>
                <tr><td><strong>G3</strong> Market</td><td><span class="badge badge-ok">Ready</span></td><td>2026-06-30</td><td>CFO</td><td>—</td></tr>
                <tr><td><strong>G4</strong> BCTC</td><td><span class="badge badge-ok">Ready</span></td><td>2026-Q2</td><td>KTT</td><td><a href="#MAIN-DATA-02">Mở BCTC</a></td></tr>
                <tr><td><strong>G5</strong> Ops</td><td><span class="badge badge-warn">Stale</span></td><td>2026-06-28</td><td>KTT</td><td><a href="#MAIN-DATA-03">Làm mới BIDV</a></td></tr>
                <tr><td><strong>G6</strong> Plan</td><td><span class="badge badge-ok">Ready</span></td><td>2026-Q2</td><td>CFO</td><td><a href="#MAIN-DATA-05">Plan lines</a></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-h">G0 · sự kiện chính sách (mẫu)</div>
          <div class="card-b">
            <table class="data">
              <thead><tr><th>VB / tín hiệu</th><th>Kênh</th><th>Độ chắc</th><th>Trễ</th></tr></thead>
              <tbody>
                <tr><td>Định hướng siết tín dụng ngành</td><td>A · tín dụng</td><td>soft</td><td>1–2 quý</td></tr>
                <tr><td>Lãi điều hành ổn định</td><td>A / C</td><td>hard</td><td>0–1 quý</td></tr>
                <tr><td>Ưu đãi thuế (không áp DN này)</td><td>D · thuế</td><td>hard</td><td>—</td></tr>
              </tbody>
            </table>
            <p class="toolbar-note">Schema P6: tier, channels A–F, orgScope, lagMonths, certainty. Không map FRED-US.</p>
          </div>
        </div>
      </div>

      <div class="btn-row" style="margin-top:0.85rem">
        <a class="btn btn-primary" href="#HOME-00">← Về Pulse / Radar</a>
        <a class="btn" href="#MAIN-DATA-06">Nạp bulk lịch sử</a>
        <a class="btn" href="#SET-DATA-01">Kết nối nguồn</a>
        <a class="btn" href="#MAIN-GOV-01">Chốt CERT</a>
      </div>
    </main>
  </section>
'@ -split "`n" | ForEach-Object { $_.TrimEnd("`r") }

Replace-Range $dataStart $dataEnd $dataNew
Write-Host 'DATA-01 rewritten'

# --- Radar banners on CF-02, APAR-01, CFO-02 ---
function Insert-After-PageTitle([string]$sectionId, [string[]]$bannerLines) {
  $sec = Find-Line ('id="{0}"' -f $sectionId)
  # find first </div> after page-title block: look for '<div class="page-title">' then closing of that block
  $pt = -1
  for ($i = $sec; $i -lt [Math]::Min($sec + 80, $lines.Count); $i++) {
    if ($lines[$i] -match 'class="page-title"') { $pt = $i; break }
  }
  if ($pt -lt 0) { throw "page-title not in $sectionId" }
  # find the line after page-title section ends — typically blank line then next component
  # Structure: page-title > div > h1/p > /div > /div
  $depth = 0
  $started = $false
  for ($i = $pt; $i -lt $pt + 40; $i++) {
    $line = $lines[$i]
    if ($line -match '<div') { $depth += ([regex]::Matches($line, '<div')).Count; $started = $true }
    $depth -= ([regex]::Matches($line, '</div>')).Count
    if ($started -and $depth -le 0) {
      $insertAt = $i + 1
      $lines.InsertRange($insertAt, $bannerLines)
      Write-Host ("Banner inserted in $sectionId at line ~" + ($insertAt + 1))
      return
    }
  }
  throw "Could not find end of page-title in $sectionId"
}

$bannerCf = @(
  '      <div class="radar-banner r-amber">',
  '        <span class="badge badge-ok">R1 · Thanh khoản</span>',
  '        <strong>Đèn xanh trên Pulse</strong>',
  '        <span>— Dự báo 13 tuần không thủng ngưỡng · vẫn làm mới NH stale. Chuỗi + giả định → Explain.</span>',
  '        <a class="btn" href="#UI-EXPLAIN">? Explain CF</a>',
  '        <a class="btn" href="#HOME-00">← Radar</a>',
  '      </div>'
)
$bannerApar = @(
  '      <div class="radar-banner r-red">',
  '        <span class="badge" style="background:var(--danger-soft);color:var(--danger)">R4 · WC / tập trung</span>',
  '        <strong>Đèn đỏ trên Pulse</strong>',
  '        <span>— 45% AR quá hạn · tập trung top KH. Aging + DSO 24M là bằng chứng chuỗi.</span>',
  '        <a class="btn" href="#UI-EXPLAIN">? Explain DSO</a>',
  '        <a class="btn" href="#HOME-00">← Radar</a>',
  '      </div>'
)
$bannerCfo = @(
  '      <div class="radar-banner r-amber">',
  '        <span class="badge badge-warn">R2 · Đòn bẩy</span>',
  '        <span class="badge badge-ok">R3 · Distress</span>',
  '        <strong>Covenant sát ngưỡng · Z″ SME</strong>',
  '        <span>— DSCR headroom 8%. Z″ dùng #256 book-value — không nhầm phá sản &gt;3 tháng.</span>',
  '        <a class="btn" href="#UI-EXPLAIN">? Explain</a>',
  '        <a class="btn" href="#SET-CFO-02">Ngưỡng covenant</a>',
  '        <a class="btn" href="#HOME-00">← Radar</a>',
  '      </div>'
)

Insert-After-PageTitle 'MAIN-CF-02' $bannerCf
Insert-After-PageTitle 'MAIN-APAR-01' $bannerApar
Insert-After-PageTitle 'MAIN-CFO-02' $bannerCfo

# bundle topbar text
for ($i = 0; $i -lt $lines.Count; $i++) {
  if ($lines[$i] -match 'bundle-topbar' -and $i + 2 -lt $lines.Count) {
    for ($j = $i; $j -lt $i + 8; $j++) {
      if ($lines[$j] -match 'Cập nhật 20/07') {
        $lines[$j] = '      <span>Wave A · Risk Intelligence VN · Pulse / Radar / Input Hub G0–G6 · FORM ở nhóm Tham chiếu</span>'
        break
      }
    }
    break
  }
}

Set-Content -Path $spaPath -Value $lines -Encoding UTF8
Write-Host ("Done. Lines now: " + $lines.Count)
Write-Host ("spa.html KB: " + [math]::Round((Get-Item $spaPath).Length/1KB,1))
