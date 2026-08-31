// --- MAIN-SIIF-00 ---
(function () {
  var root = document.getElementById('MAIN-SIIF-00');
  if (!root) return;

  var COUNTRIES = {
    ID: {
      name: "Indonesia",
      bottleneck: [7.4, 7.2, 7.1, 6.9, 6.8, 6.9, 6.8, 6.8],
      bottleneckNote: "Ổn định quanh 6,8-7,4 tháng — an toàn, Chain 1 KHÔNG active",
      l1: { val: "Trung bình (Pháp quyền ~45th pct WGI · Kiểm soát tham nhũng ~40th pct)", note: "Phản ứng chính sách có xu hướng theo luật, còn độ trễ thực thi (Chain 2: gần mẫu Malaysia hơn Argentina)." },
      l2: { val: "Thấp–Trung bình (ước lượng chuyên gia)", note: "Trưng thu 10 năm ngành SX: 0 vụ · ISDS bị đơn: 3 vụ (khai khoáng, không phải SX) · Property Rights Index: trung bình." },
      l3: { val: "Ổn định", note: "CA/GDP −0,5% · Nợ xấu (NPL) 2,4% · Nợ công/GDP 39% (nội tệ chiếm đa số)." },
      l4: { scenario: "Trung lập hoá chiến lược", likelihood: "Trung bình", note: "Indonesia chủ động cân bằng Mỹ–Trung, hưởng lợi vốn từ cả 2 khối; dễ tổn thương nếu bị ép chọn phe." },
      l5: { val: "Vật lý: Trung bình-cao · Chính sách: đang xây dựng", note: "Phơi nhiễm lũ lụt/nước biển dâng khu công nghiệp ven biển Java (đường cấp tính); Net-Zero 2060 chưa rõ lộ trình định giá carbon (đường chậm)." },
      bit: "Có BIT Việt Nam–Indonesia (khung ASEAN), có ISDS",
      chains: ["c2", "c4slow"]
    },
    RS: {
      name: "Serbia",
      bottleneck: [5.6, 5.3, 5.0, 4.6, 4.3, 4.0, 3.8, 3.6],
      bottleneckNote: "Giảm liên tục 8 quý, đã dưới 4 tháng — Chain 1 ĐANG active (áp lực chuyển tiền)",
      l1: { val: "Trung bình-thấp (Pháp quyền ~50th pct WGI, cải thiện chậm theo lộ trình EU)", note: "Thể chế đang trong quá trình cải cách gia nhập EU nhưng thực thi chưa đồng đều — rủi ro phản ứng chính sách tuỳ tiện cao hơn Indonesia." },
      l2: { val: "Trung bình (ước lượng chuyên gia)", note: "Trưng thu 10 năm: 0 vụ ghi nhận · ISDS bị đơn: 2 vụ (năng lượng) · hồi tố giấy phép ngành khai khoáng từng xảy ra 2021." },
      l3: { val: "Đang căng thẳng", note: "CA/GDP −6,8% (thâm hụt kéo dài) · Dự trữ giảm liên tục (xem chart) · Nợ xấu (NPL) 3,1%." },
      l4: { scenario: "Phân mảnh tăng tốc", likelihood: "Đang tăng", note: "Quan hệ đầu tư sâu với Trung Quốc (BRI — khai khoáng, hạ tầng) trong khi đàm phán gia nhập EU — rủi ro bị ép chọn phe nếu cạnh tranh Mỹ-Trung leo thang." },
      l5: { val: "Vật lý: Trung bình · Chính sách: theo lộ trình EU (rõ hơn Indonesia)", note: "Ít phơi nhiễm cấp tính hơn; áp lực chuyển đổi carbon đến từ yêu cầu gia nhập EU (CBAM)." },
      bit: "Chưa xác nhận có BIT Việt Nam–Serbia — cần xác minh trước QĐ3",
      chains: ["c1", "c2", "c3", "c4slow"]
    },
    MX: {
      name: "Mexico",
      bottleneck: [4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.6, 4.7],
      bottleneckNote: "Cải thiện đều 8 quý nhờ dòng vốn nearshoring — Chain 1 KHÔNG active",
      l1: { val: "Trung bình (Pháp quyền ~40th pct WGI · Kiểm soát tham nhũng ~35th pct)", note: "Thể chế liên bang mạnh hơn cấp bang — rủi ro thực thi khác nhau theo địa phương dự án." },
      l2: { val: "Trung bình (ước lượng chuyên gia)", note: "ISDS bị đơn: 22 vụ tích luỹ (NAFTA/USMCA — nhiều nhất trong 3 nước so sánh, nhưng đa số về năng lượng/nước, không phải SX)." },
      l3: { val: "Cải thiện", note: "CA/GDP −0,8% · Dự trữ tăng đều (nearshoring) · Nợ công/GDP 46%." },
      l4: { scenario: "Hội nhập khu vực sâu hơn", likelihood: "Trung bình-thấp", note: "Hưởng lợi nearshoring theo USMCA, nhưng hiện thực hoá phụ thuộc tiến độ đàm phán rà soát hiệp định 2026." },
      l5: { val: "Vật lý: Trung bình (bão vùng Vịnh) · Chính sách: trung bình", note: "Rủi ro cấp tính theo mùa bão; chính sách chuyển đổi gắn với cam kết USMCA về môi trường." },
      bit: "VN–Mexico cùng CPTPP — có cơ chế bảo hộ đầu tư/ISDS trong khung CPTPP",
      chains: ["c2", "c4slow"]
    }
  };
  var PROJECT_EMPHASIS = {
    MFG: "Loại dự án Sản xuất/Nhà máy — tài sản cố định vật lý cao, khó di dời → nhạy nhất với rủi ro Trưng thu tài sản.",
    EXT: "Loại dự án Khai khoáng/Tài nguyên — lịch sử trưng thu cao nhất theo ngành (thực nghiệm) → xem kỹ nhóm ISDS/hồi tố giấy phép ngành.",
    RE: "Loại dự án Bất động sản/Hạ tầng — gắn đất đai, vòng đời dài → cộng hưởng trực tiếp với Layer 5 (khí hậu, đường chậm).",
    SVC: "Loại dự án Dịch vụ/Văn phòng/Công nghệ — tài sản vô hình cao, ít rủi ro trưng thu vật lý → nhạy Hạn chế chuyển tiền hơn Trưng thu.",
    FIN: "Loại dự án Góp vốn tài chính/M&amp;A thiểu số — không kiểm soát vận hành → nhạy Hạn chế chuyển tiền + Kiểm soát vốn (Chain 1) nhất trong 5 loại."
  };
  var HORIZON_EMPHASIS = {
    S: "Khung thời gian Ngắn hạn (&lt;3 năm) — Layer 5 (Khí hậu) gần như chỉ còn đường cấp tính (sự kiện thiên tai cụ thể), đường chậm ít liên quan.",
    M: "Khung thời gian Trung hạn (3-7 năm) — Layer 5 bắt đầu có trọng số đường chậm (structural), nhưng chưa phải yếu tố quyết định.",
    L: "Khung thời gian Dài hạn (&gt;7 năm) — Layer 5 đường chậm (structural) trở thành yếu tố cộng dồn đáng kể, ngang tầm quan trọng với Layer 3."
  };
  var CHAIN_META = {
    c1: { icon: "🔶", label: "Chain 1 — Bất ổn vĩ mô → tầng chính trị", tip: "Giả thuyết, dựa trên literature 25+ năm (Kaminsky-Reinhart-Végh), chưa fit trực tiếp cho tập biến của framework này.", text: "Cán cân vãng lai âm kéo dài + dự trữ giảm → áp lực phá giá → nguy cơ kiểm soát vốn kích hoạt." },
    c2: { icon: "🔶", label: "Chain 2 — Thể chế là bộ điều tiết (moderator)", tip: "Giả thuyết, 2 case study minh hoạ (Malaysia 1998, Argentina/Venezuela), chưa kiểm định thống kê.", text: "Cùng 1 mức sốc vĩ mô, thể chế mạnh → phản ứng có trật tự; thể chế yếu → phản ứng tuỳ tiện/trưng thu." },
    c3: { icon: "🔶", label: "Chain 3 — Địa chính trị là bộ khuếch đại (amplifier)", tip: "Giả thuyết, lý luận cơ chế hợp lý nhưng chưa đo lường trực tiếp.", text: "Quốc gia đã căng vĩ mô mà thêm bị cuốn vào cạnh tranh cường quốc/trừng phạt sẽ leo thang kiểm soát vốn nhanh và nặng hơn." },
    c4slow: { icon: "🔶", label: "Chain 4 (đường chậm) — Khí hậu xói mòn cán cân vãng lai", tip: "Giả thuyết cơ chế — phơi nhiễm vật lý mãn tính làm gián đoạn xuất khẩu/tăng chi phí tái thiết, nhập vào Chain 1.", text: "Phơi nhiễm khí hậu mãn tính → xói mòn CA theo thời gian → cộng dồn áp lực Chain 1." },
    c5: { icon: "🔷", label: "Chain 5 — Pháp lý là bộ ngắt mạch hậu-sự-kiện", tip: "Định nghĩa kế toán tổn thất, không phải quan hệ nhân quả cần kiểm định.", text: "Tổn thất kỳ vọng = Xác suất sự kiện × Mức độ tổn thất × (1 − Hệ số bảo hộ pháp lý)." }
  };

  function renderBottleneckChart(values) {
    var el = document.getElementById("siif00-bottleneckChart");
    if (!el || typeof echarts === "undefined") return;
    var c = echarts.getInstanceByDom(el) || echarts.init(el, null, { renderer: "canvas" });
    var colors = values.map(function (v) {
      return v < 4 ? "#b42318" : (v < 5 ? "#b54708" : "#0a5c45");
    });
    c.setOption({
      animation: false,
      grid: { left: 36, right: 12, top: 16, bottom: 28 },
      tooltip: { trigger: "axis" },
      xAxis: {
        type: "category",
        data: values.map(function (_, i) { return "Q" + (i + 1); }),
        axisLabel: { color: "#0f1216", fontSize: 11, fontWeight: 500 }
      },
      yAxis: {
        type: "value",
        max: 8,
        axisLabel: { color: "#0f1216", fontSize: 11, fontWeight: 500 },
        splitLine: { lineStyle: { color: "#eef0f3" } }
      },
      series: [{
        type: "bar",
        data: values.map(function (v, i) {
          return { value: v, itemStyle: { color: colors[i], borderRadius: [3, 3, 0, 0] } };
        }),
        barWidth: 28,
        label: { show: true, position: "top", color: "#0f1216", fontWeight: 600, fontSize: 10 }
      }]
    }, true);
  }

  function siifToast(msg) {
    var el = document.getElementById("siif00-toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  function render() {
    var c = COUNTRIES[document.getElementById("siif00-selCountry").value];
    var project = document.getElementById("siif00-selProject").value;
    var horizon = document.getElementById("siif00-selHorizon").value;

    document.getElementById("siif00-bottleneckTitle").textContent = "Biến nút cổ chai — Dự trữ NH/tháng nhập khẩu · " + c.name + " (8 quý gần nhất)";
    document.getElementById("siif00-bottleneckLegend").textContent = c.bottleneckNote;
    renderBottleneckChart(c.bottleneck);

    document.getElementById("siif00-l1val").textContent = c.l1.val;
    document.getElementById("siif00-l1note").textContent = c.l1.note;
    document.getElementById("siif00-l2val").textContent = c.l2.val;
    document.getElementById("siif00-l2note").innerHTML = c.l2.note + "<br><em>" + PROJECT_EMPHASIS[project] + "</em>";
    document.getElementById("siif00-l3val").textContent = c.l3.val;
    document.getElementById("siif00-l3note").textContent = c.l3.note;
    document.getElementById("siif00-l4val").textContent = "Kịch bản: " + c.l4.scenario + " · Khả năng: " + c.l4.likelihood;
    document.getElementById("siif00-l4note").textContent = c.l4.note;
    document.getElementById("siif00-l5val").textContent = c.l5.val;
    document.getElementById("siif00-l5note").innerHTML = c.l5.note + "<br><em>" + HORIZON_EMPHASIS[horizon] + "</em>";

    var chainIds = c.chains.slice();
    chainIds.push("c5");
    var listEl = document.getElementById("siif00-chainList");
    listEl.innerHTML = "";
    for (var i = 0; i < chainIds.length; i++) {
      var meta = CHAIN_META[chainIds[i]];
      var item = document.createElement("div");
      item.className = "chain-item";
      item.innerHTML =
        '<span class="tag badge badge-muted" title="' + meta.tip.replace(/"/g, "&quot;") + '">' + meta.icon + '</span>' +
        '<span class="txt"><b>' + meta.label + '</b><br>' + meta.text + '</span>';
      listEl.appendChild(item);
    }
    document.getElementById("siif00-bitNote").textContent = "Taxonomy G (Pháp lý — circuit breaker): " + c.bit;
  }

  root.querySelector("#siif00-selCountry").addEventListener("change", render);
  root.querySelector("#siif00-selProject").addEventListener("change", render);
  root.querySelector("#siif00-selHorizon").addEventListener("change", render);
  root.querySelectorAll("[data-siif-stub]").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      siifToast("Màn " + this.getAttribute("data-siif-stub") + " — " + this.getAttribute("data-siif-label") + " — chưa dựng (mới xong Hub, 1/7 màn).");
    });
  });
  render();
})();
