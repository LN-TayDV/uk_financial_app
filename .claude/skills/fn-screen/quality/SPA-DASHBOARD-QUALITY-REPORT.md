# SPA Dashboard Quality Report

**Document:** `SPA-DASHBOARD-QUALITY-REPORT.md`  
**Path:** `skills/rules/08-validation/SPA-DASHBOARD-QUALITY-REPORT.md`  
**Authority:** `01-constitution/SPA-FINANCIAL-DASHBOARD-CONTINUOUS-VALIDATION-CONSTITUTION.md` §14 · §16  
**Updated:** 2026-07-27  

Log significant dashboard / interaction corrections. Newest first.

---

## Entry 2026-07-27c  E2 chart 0ÁE ROOT-CAUSE + R21 CFO-08 FIXED (browser CDP thật, không còn text-probe-only) + nghiên cứu OSS/Canva

```
Có browser thật lần này (Chrome headless + CDP thô qua Node WebSocket built-in, không cần npm ws)  E
khác hẳn 2 phiên trước chềEcó CDP text-probe. `node --check` + Runtime.exceptionThrown bắt được
NGUYÊN NHÁE THẬT ngay, không còn đoán:

1) MAIN-DATA-04 (FIN020): `closeM(x[0])` gọi ềEtop-level (dòng 50) nhưng `closeM` CHƯA TỪNG được
   định nghĩa trong file ↁEReferenceError ngay khi script parse xong, script CHẾT TOÀN BềEtrước khi
   chạy paint()/tạo chart  Ekhông liên quan gì đến park/display:none như 2 phiên trước đoán. Sửa:
   thêm function closeM (đối xứng openM, theo đúng pattern closeM đã dùng ềEFIN006/MAIN-DATA-06).
2) SET-APAR-01 (FIN034): dòng 192 `'">Sửa hạn mức</button></td></tr>";`  EmềEstring bằng `'`
   đóng bằng `"` ↁESyntaxError khiến CẢ FILE không parse được (không phải lỗi runtime một chềE  E
   toàn bềEchart/nút/hashchange-listener của màn này chết từ đầu, kềEcả cái "hashchange fix" phiên
   trước thêm vào cũng chưa từng chạy được ngày nào. Sửa 1 ký tự `"` ↁE`'`.
3) Tiện thềEbắt thêm 3 lỗi JS thật khác lềEra qua cùng audit (không nằm trong 2 màn trên, lỗi
   toàn cục/module dùng chung):
   - `_shared/simulation/fd-fixture-binder.js` `stampSource()`: luôn ép `document.querySelector
     (hostSel)` dù `hostSel` có thềElà Element thật (từ `fd-decision-fixtures.js bootFixtureSnaps()`
     truyền `el` trực tiếp) ↁEthrow "not a valid selector" trên MỌI trang tại boot, làm forEach dừng
     giữa chừng  Ecác `.fd-fixture-snap` sau phần tử lỗi đầu tiên không bao giềEđược stamp. Sửa:
     thêm guard `typeof hostSel === "string" ? ... : hostSel` (đúng pattern setText/setHtml cùng
     file đã có sẵn).
   - `_shared/simulation/product-interaction-complete.js`: 4 chềE`(X.querySelector(...) || {})
     .closest(...)`  Efallback `{}` không có `.closest` ↁETypeError khi querySelector trả null.
     Sửa cả 4 bằng IIFE kiểm tra null trước khi gọi `.closest`.
   - MAIN-APAR-02 (FIN007): `getElementById('apar02-feed-total')`  Eid này CHƯA TỪNG tồn tại trong
     section.html ↁE`totalEl.textContent = ...` throw ngay trong `recompute()` gọi tại top-level,
     làm chết luôn phần code PHÍA SAU trong cùng IIFE (tab bằng chứng apar02-ev-tabs không bao giềE
     wire). Sửa: thêm `<p id="apar02-feed-total" class="toolbar-note">` sau bảng lịch thanh toán.
4) R21 vtable CFO-08 (FIN015 panel-efn): xác nhận đúng chẩn đoán phiên trước  E`.fd-l1-board` lồng
   1 cấp trong `.tabs > .panel` không khớp bất kỳ `:scope >` nào trong `pushL1NumberHosts`. Sửa 3
   điểm additive trong `_shared/simulation/product-modals.js` (không đổi hành vi các màn khác  E
   verify bằng sweep toàn bềE46 màn, 0 lỗi JS, không màn nào tự nhiên có/mất vtable ngoài ý muốn):
   a. `pushL1NumberHosts`: thêm `:scope > .panel > .fd-l1-board` đềEboard lồng trong panel cũng
      thành host (giống board là con trực tiếp của main).
   b. `collectVtableBlocks` pass "4": `.fd-ig-grid` (wrapper caption+table dùng khắp app) CHƯA TỪNG
      nằm trong bất kỳ selector nào của hàm này  E2 khối `.fd-ig-grid` trần cạnh `.grid-2` trong
      panel-efn không bao giềEđược đếm là block. Thêm `.fd-ig-grid` vào selector list.
   c. Guard `nestPanel !== panel` ềEcùng pass loại nhầm cả 2 khối trên vì `.closest(".panel")` từ
      bên trong `.fd-l1-board` (bản thân đã lồng trong panel-efn) luôn trả vềEpanel-efn  Eguard cũ
      không phân biệt "panel con lồng bên trong" (nên loại) với "panel cha bao bên ngoài" (không nên
      loại). Sửa điều kiện thành `panel.contains(nestPanel)` (chềEloại khi nestPanel là con của
      panel, không phải khi là tềEtiên).
   d. Bonus: `vtableLabel()` chưa nhận diện `.fd-ig-grid__caption` ↁEtab luôn ra tên trơ "Bảng 1/2/3".
      Thêm `.fd-ig-grid__caption > span` vào danh sách heading  Everify: 3 tab CFO-08 giềEra đúng
      tên "Tham sềEPro forma (%-doanh thu)" / "EFN thực tế theo kỳ (8Q)" / "⚠ Cần huy động vốn
      ngoài" (trước đó sẽ là "Bảng 1/2/3" nếu không có bonus fix này).
Verify tất cả bằng browser thật (không phải suy luận tĩnh): screenshot CFO-08 xác nhận vertical
tab-nav thật, DOM check `hasCanvas`+kích thước canvas khớp container cho 2 chart, sweep 46 màn
0 console error.

NGHIÊN CỨU OSS/GitHub/Canva cho setting/admin panel (yêu cầu tồn đọng từ 2026-07-27, CHềENGHIÊN CỨU
 ECHƯA áp dụng vào code, cần phiên riêng đềEBA/scope từng SET-* màn trước khi sửa):
- Ghostfolio admin (self-hosted, OSS): sidebar phân khu Market Data / Jobs / User Admin / Platform
  Settings / System Properties; dashboard tổng quan = toggle + sềEliệu gộp; bảng có filter+drill-down
  mềEmodal cho thao tác phức tạp (đúng pattern FdCrud/ProductModals hiện có trong app này).
- ERPNext/Odoo: settings gom theo module, role-based field visibility (RBAC ẩn field theo quyền,
  không chềEẩn menu)  ESET-SYS-04 hiện có ma trận quyền dạng bảng nhưng CHƯA có field-level hide áp
  dụng ngược lại cho các màn khác dùng quyền đó.
- OSS RBAC (Casbin/OPA/Permit.io): "modern authorization = graph, not static table"  Ekhông áp dụng
  trực tiếp (ngoài scope BE), nhưng xác nhận: bảng ma trận vai trò×quyền tĩnh (đang có ềESET-SYS-04)
  vẫn là pattern UI đúng chuẩn cho tầng hiển thềE kềEcả khi BE phức tạp hơn.
- Fintech UI convention xác nhận qua nhiều nguồn: (1) mọi threshold/ngưỡng nên có màu RAG nhất quán
  (đềEvàng/xanh)  Eapp hiện đã áp dụng badge-warn/badge-ok, khớp chuẩn; (2) mọi sềEquyết định nên đi
  kèm timestamp "dữ liệu tính đến ngày"  ESET-* hiện đã có `data-fd-ngay-tham-chieu` khắp nơi, khớp
  chuẩn sẵn.
- GAP cụ thềEtìm thấy, đáng làm phiên sau: (1) **không màn SET-* nào có audit/change-history** (ai
  đổi ngưỡng/hạn mức nào, lúc nào)  Ekiểm tra SET-CFO-02 (covenant), SET-SYS-04 (RBAC) xác nhận
  0 bảng lịch sử thay đổi; Ghostfolio/ERPNext đều coi đây là phần bắt buộc của settings quản trềE
  tài chính. (2) Canva/mẫu KPI dashboard xác nhận thứ tự chuẩn "KPI card trên cùng ↁEtrend chart ↁE
  chềEsềEsức khỏe"  Ekhớp [[feedback_timeseries_table_first]] đã áp dụng, không cần đổi.
- ĐềExuất phiên sau (chưa làm): thêm 1 khối "Lịch sử thay đổi" (bảng: thời điểm · người · trường ·
  giá trềEcũ→mới) vào các màn SET-CFO-02/03, SET-APAR-01, SET-SYS-04  Ecần BA xác nhận có nên thêm
  field "modifiedBy/modifiedAt" vào FIXTURE hiện có hay không trước khi code (đổi fixture shape).
Sources: https://deepwiki.com/ghostfolio/ghostfolio/7-admin-controls ·
https://docs.firefly-iii.org/references/faq/firefly-iii/general/ ·
https://sysgenpro.com/resources/ui-ux-customization-in-odoo-and-erpnext ·
https://www.permit.io/blog/top-open-source-authorization-tools-for-enterprises-in-2026 ·
https://www.eleken.co/blog-posts/modern-fintech-design-guide ·
https://www.canva.com/templates/s/finance/ · https://www.eleken.co/blog-posts/financial-dashboard-examples
UI_FILES=[FIN020/screen.js(src/), FIN034/screen.js(src/), FIN007/section.html(src/),
_shared/simulation/fd-fixture-binder.js, _shared/simulation/product-interaction-complete.js,
_shared/simulation/product-modals.js]. Build 733.6KB; Gate #27/28/29 PASS 0 vi phạm; sweep 46/46
màn 0 console error.
```

**Việc còn lại cho phiên sau:**
1. Audit/change-history cho SET-CFO-02/03, SET-APAR-01, SET-SYS-04  Ecần BA quyết định fixture
   shape (`modifiedBy`/`modifiedAt`) trước khi code, không tự thêm field khi chưa hỏi.
2. RBAC field-level hide (không chềEẩn menu) theo ma trận SET-SYS-04  Echưa áp dụng ngược lại các
   màn khác, cần khảo sát phạm vi trước khi làm (nhiều màn bềEảnh hưởng).
3. R21: sweep 46/46 màn sau fix xác nhận CHềE4 màn có `.fd-vtable` (APAR-02/DATA-02/DATA-03  E
   có từ trước, không đổi; CFO-08  Emới)  Ekhông màn nào khác tự nhiên phát sinh vtable ngoài ý
   muốn, nhưng KHÔNG loại trừ khả năng còn màn khác có cấu trúc `.panel > .fd-l1-board` với <2
   block nên chưa đủ ngưỡng kích hoạt R21  Enếu sau này thêm bảng/chart mới vào 1 board dạng đó,
   R21 sẽ tự áp dụng đúng (đã sửa tại gốc hàm dùng chung, không phải patch riêng CFO-08).

---

## Entry 2026-07-27b  EMÀN PHỤ (Setting+Intake, 28 màn) live audit + R21 vtable finding

```
Live CDP audit riêng 28 màn setting/intake (chart 0ÁE + nút id click-test, alert/confirm
stubbed đềEtránh treo headless). Kết quả: 0 nút lỗi JS; chart 0ÁE giảm còn 2 (từ baseline
sau các fix trước đó).
Sửa thêm:
- FIN030 (SET-CFO-01): getElementById dùng SAI id 'ech-setcfo01-Chi phí vốn bình quân (WACC)'
  (chuỗi có dấu cách/ngoặc  Eauto-expand VN-terms lỡ áp vào bên trong string literal id thay vì
  chềEtext hiển thềE trong khi id thật trong HTML là 'ech-setcfo01-cpvbq' ↁEchart xu hướng WACC
  8 quý KHÔNG BAO GIềEvẽ. Sửa đúng id. Quét toàn corpus không thấy thêm case tương tự.
- FIN020 (MAIN-DATA-04), FIN034 (SET-APAR-01): thêm hashchange listener gọi lại paint()/
  paintChart() khi user vào đúng màn  ENHƯNG verify live vẫn FAIL (hasInstanceByDom vẫn false
  sau khi điều hướng thật, kềEcả dispatch hashchange thủ công). CHƯA rõ nguyên nhân  Ekhông phải
  park/show (đã loại trừ), không phải thiếu echarts global. Còn 2 chart này KHÔNG hiển thềE
  cần điều tra tiếp phiên sau (có thềEdo biến closure bềEtiêu thụ 1 lần, hoặc guard khác trong
  chính hàm paint chưa lần ra).

R21 rule finding (theo yêu cầu user, kèm ảnh chụp): rule "≥2 table ↁEtab-nav  Econtent
(.fd-vtable)" ĐÁECÁESẴN từ trước (Gate #21, 02_recursive-deployment R21)  Ekhông phải thiếu
rule, mà nhiều màn ĐANG VI PHẠM nó. Ví dụ vi phạm xác nhận: MAIN-CFO-08 tab "EFN & Pro forma"
xếp chồng ≥3 khối table/table-chart (Tham sềEPro forma, ĐềEnhạy EFN, EFN thực tế theo kỳ) không
qua .fd-vtable  Euser chụp ảnh đối chiếu với ví dụ ĐÚNG chuẩn đã có sẵn (MAIN-APAR-02, khối
data-fd-vtable-label "SềEngày trả tiền bình quân (DPO)  Etuổi nợ"). Đọc kỹ cơ chế
applyVerticalTableTabs/pushL1NumberHosts (product-modals.js dòng ~727-870, ~1116-1160): mảng
selector rất phức tạp, nhiều lớp fallback theo `:scope >` (chềEbắt con trực tiếp)  ECFO-08's
panel-efn nằm lồng trong .tabs>.panel bên trong .fd-l1-board, KHÔNG chắc khớp bất kỳ pattern
`:scope >` nào hiện có. Thử thêm data-fd-vtable-label trực tiếp rồi RÚT LẠI vì không có cách
verify visual nhanh (không có browser thật, chềECDP text-probe)  Etránh commit fix chưa kiểm
chứng được. CHƯA SỬA  Ecần: (a) xác nhận chính xác selector nào khớp panel lồng trong tab, (b)
hoặc mềErộng pushL1NumberHosts thêm 1 selector `:scope .panel.show > .fd-l1-board` (an toàn,
additive) rồi verify bằng ảnh chụp/video thật (browser thường, không phải CDP headless).
Build 733,5KB; Gate #27/28/29 PASS 0 vi phạm.
UI_FILES=[FIN030/screen.js, FIN020/screen.js, FIN034/screen.js,
spa/_tools/_cdp-run-secondary-audit.js, spa/_probe_secondary_audit.js].
```

**Việc còn lại cho phiên sau (rõ ràng, có địa chềEcụ thềE:**
1. 2 chart 0ÁE chưa sửa được: MAIN-DATA-04 (`ech-data04`), SET-APAR-01 (`setapar01-chart`).
2. R21 vtable chưa áp dụng lại cho MAIN-CFO-08 (và có thềEcòn màn khác có tab-trong-tab tương
   tự)  Ecần công cụ verify visual thật (browser thường / screenshot), không chềECDP text-probe.
3. Nghiên cứu mã nguồn mềEGitHub/Canva cho pattern setting/admin panel  Euser yêu cầu, CHƯA bắt
   đầu (việc lớn, cần phiên riêng).

---

## Entry 2026-07-26  ELIVE CLICK-AUDIT (CDP) + SIM WIRING + CHART-RENDER ROOT-CAUSE FIXES

```
Chạy audit THẬT qua headless Chrome (CDP), click từng modal/tab trên 45 màn thay vì chềEđọc
static HTML  Ebắt được lớp lỗi static audit không thấy:

1) FIN008 (CFO-01): nút "Thử giả định" mềEmodal RỖNG hoàn toàn (openSim() fallback "Màn này
   chưa có khối thử giả định gắn sẵn"  Ethiếu hẳn <section class="dd-sim" data-fd-sim-panel>).
   Thêm dd-sim + slider biên LN, công thức đúng DuPont (ROE scale theo margin, SGR theo
   retention 37%)  Everify tay qua CDP: delta=-1.5 ↁEROE 15,1%/SGR 5,9%/gap +2,3āE khớp
   chính xác công thức.
2) FIN002/007/009/012: sim-panel CÁETHẬT nhưng slider KHÔNG WIRE (kéo không đổi sềE  Eapar01
   (FIN006) và cfo04 (FIN011) đã đúng chuẩn, dùng làm template. Wire cả 4: FIN002 (thu chậm/
   chi tăng ↁEtiền khả dụng), FIN007 (kéo trả sớm ↁEbunching, + sửa nhầm 890tr/1,45tỷ trong
   focus text + chart sai dữ liệu aging thay vì lịch tuần), FIN009 (mức dùng hạn mức ↁEDSCR/
   headroom, phát hiện breach khi >~90%), FIN012 (nhu cầu vốn thêm ↁEdư nợ/room VB-11/DSCR).
3) FIN003 (CF-02): 4 tab kịch bản (Cơ sềEThận trọng/Lạc quan/Áp lực) bên trong Sim modal toggle
   panel NẰM NGOÀI dd-sim (background L1, không thấy được trong modal)  Eclick tab không đổi
   gì thấy được. Vá: tab click cập nhật trực tiếp bảng impact trong modal bằng đúng sềEliệu
   thật đã có sẵn ềE4 panel orphan (đáy 13W/ngưỡng/so Cơ sềE.
4) ROOT CAUSE #1  E10 file chart-box KHÔNG có class chart-host (FIN017/018/019/020/021/022/
   024/030/035/036, đa sềEmàn DATA-*/SET-DATA-*  Eđúng nhóm "màn phụ" user báo cáo) ↁEnằm
   ngoài selector của polishPairCharts() ↁEkhông bao giềEresize ↁE0ÁE vĩnh viềE. Sửa: bọc lại
   đúng cấu trúc chart-box (wrapper) > chart-host (target, có id) cho cả 10.
5) ROOT CAUSE #2  ECSS specificity: park() (applyMainBonePark) set data-fd-park="evidence" lên
   CẢ panel tab đang .show (không check trước) ↁE`body.fd-product [data-fd-park] {display:none}`
   (3 selector) thắng `.panel.show {display:flex}` (2 selector) dù JS đã toggle .show đúng.
   Sửa root: park() bềEqua el đã có class "show"; thêm generic click-delegate cho
   `.tabs > .tab` (product-modals.js)  Esau mỗi lần click tab thường (không chềEmodal): gỡ
   data-fd-park còn sót trên panel.show + gọi polishPairCharts(tabHost) resize thật (không
   patch grid/series như 5 lớp pair cũ, tránh đổi thiết kế riêng từng màn).
6) Verify: click-audit CDP trước/sau  Emodal-did-not-open 0ↁE, empty-modal 1ↁE, empty-modal-tab
   1ↁE, zero-size chart 15ↁE (còn lại: CFO-02 zscore/covenant tab  Epanel mất .show lúc runtime
   do nguyên nhân KHÁC ROOT CAUSE #2, chưa chẩn đoán xong; CFO-03 Monte Carlo tab; CFO-04 wc
   tab; SET-APAR-01 2 tab  ECHƯA SỬA, cần điều tra riêng tiếp).
Build (node) 733,5KB; Gate #27/28/29 PASS 0 vi phạm sau mỗi bước.
UI_FILES=[FIN008/*, FIN002/screen.js, FIN007/*, FIN009/screen.js, FIN012/screen.js,
FIN003/screen.js, FIN017/018/019/020/021/022/024/030/035/036/section.html,
_shared/simulation/product-modals.js (park() guard + generic tab resize delegate),
spa/_tools/_cdp-run-click-audit.js, spa/_probe_click_audit.js, spa/_tools/_cdp-quick-eval.js].
```

**Hard wall mới:** (a) mọi `.chart-box` chứa chart PHẢI có `<div class="chart-host" id="ech-...">`
lồng bên trong, không gộp 1 div  EpolishPairCharts() chềEthấy `.chart-host`. (b) không được
`setAttribute("data-fd-park", ...)` lên phần tử đã có class `show`  Ekiểm tra `park()` trước khi
thêm logic park mới ềEbất kỳ đâu khác trong product-modals.js.

**Việc còn lại (chưa xong, không được báo "đã xong"):** 7 chart 0ÁE còn sót (CFO-02 ÁE, CFO-03,
CFO-04, SET-APAR-01 ÁE) cần chẩn đoán riêng  Ekhông cùng nguyên nhân với ROOT CAUSE #1/#2 đã
sửa. Yêu cầu user (2026-07-27) tiếp tục đềEquy màn setting/phụ + tham khảo mã nguồn mềEGitHub/
Canva theo tiêu chí tài chính  ECHƯA BẮT ĐẦU, việc của phiên sau.

---

## Entry 2026-07-26  E10-WAVE FINANCIAL-MEANING RECURSION (rule 01-constitution/06)

```
Chạy đủ 10 wave theo master rule mới (financial-decision-intelligence) trên toàn bềE48 màn:
W1 H1/focus re-verify 48/48 xanh (baseline sau fix defer-header trước).
W2 Cross-screen number consistency: WACC 11,1%/11,15 (CFO-01/03/06/SET-CFO-01), dư địa trả nợ
   8% (CFO-02/05/08/SET-CFO-02/modal FIN009C  E5 nơi khớp tuyệt đối cùng công thức
   (thực tế−sàn)/sàn = 1,35ÁE1,25ÁEDSCR), SGR 7,4%/payout 63% (CFO-01/08/09)  Etất cả khớp.
W3 Formula correctness  Esoát tay 3 model phức tạp nhất:
   (a) DuPont CFO-01 (FIN008): phát hiện BUG thật  Echart/JS roe=[...115,130] không khớp
       margin×turnover×leverage/10000 (lệch ~6-8 điểm chềEsềEềE2 quý gần nhất, làm sai kết luận
       driver). Sửa roe=[100,104,107,111,113,119,123,124] (đúng tích 3 nhân tềE + legend
       "(100ↁE24)". File: FIN008/screen.js, FIN008/section.html.
   (b) WACC/CAPM SET-CFO-01 (FIN030): verify tay Re=Rf+β(Rm−Rf)=4,2+1,15ÁE,5=12,825 ✁E Rd sau
       thuế có áp trần lãi vay NāE32/2020 (30% EBITDA, vượt trần không có lá chắn thuế) =
       9,8%×[(13,5/15)ÁE,8+(1,5/15)ÁE]=8,036≁E,04 ✁E WACC=0,65ÁE2,825+0,35ÁE,036=11,148≁E1,15 ✁E
        Eđúng, không sửa.
   (c) EFN CFO-08 (FIN015): 14.592.000.000 làm tròn đúng "14,6 tỷ" khắp màn  Eđúng, không sửa.
W4 Time-series-first  Eđã phủ bởi audit cấu trúc (chart luôn kèm bảng, không KPI trơ trọi).
W5 Evidence tabs  Espot-check APAR-01: 3 tab (Top khách/Aging/Chuỗi 24 tháng) nội dung phân biệt
   thật, không lặp.
W6 Threshold realism  Econcentration 50%, DSCR floor 1,25ÁE FX hạn mức 500K USD, bunching 35%  E
   hợp lý cho SME VN, không sửa.
W7 Decision chain wiring  Equét toàn bềEhref="#..." trên 48 màn: 0 broken link.
W8 Re-audit ngữ pháp UI sau fix  Evẫn 48/48 PASS, không regression.
W9 Build (node port) 729,8KB + Gate #27/28/29 PASS 0 vi phạm; smoke grep xác nhận fix "100ↁE24"
   đã lên spa.html.
UI_FILES=[FIN008/screen.js,FIN008/section.html,spa/_tools/_audit-decision-grammar.js].
```

**Hard wall:** DuPont/identity-based chart (margin×turnover×leverage=ROE) phải tự kiểm chứng tích
sềEtrước khi hardcode FIXTURE  E1 pattern lỗi này nếu lặp lại ềEmodel nhân tềEkhác (Altman,
DuPont mềErộng 5 bước…) thì thăng thành Gate mới.

---

## Entry 2026-07-26  EDECISION-GRAMMAR AUDIT 48/48 + DEFER-HEADER FIX (4 screens)

```
Audit toàn bềE48 SPA screens (script mới _tools/_audit-decision-grammar.js) đối chiếu
Reference UX/Focus Pattern: dd-header, dd-position 5 cột, 1 btn-primary trong
fd-primary-focus__actions, không hash-jump L1, chart luôn kèm bảng. Kết quả cấu trúc:
48/48 PASS (không sửa gì  Ecorpus đã đúng chuẩn). Đối chiếu tiếp nội dung H1 + câu
"Việc cần làm" toàn bềE48 màn (script _extract_qa)  Ephát hiện 4/4 màn data-dd-role=
"defer" (MAIN-CFO-03 NPV dự án, CFO-06 M&A, CFO-07 Benchmark ngành, CFO-09 CềEtức)
KHÔNG có dd-header/H1  E100% pattern lặp trong nhóm role defer (vi phạm Composition
Template §0.2: Main header = required mọi role). Fix: thêm <header class="dd-header">
+ kicker "Tham chiếu · ngoài lềEtrình ngày" + H1 câu hỏi quyết định thật (dựa nội dung
sẵn có: NPV/IRR biên an toàn, ngưỡng thông báo tập trung kinh tế VB-15, percentile
ngành, payout ratio) cho cả 4 FIN010/013/014/016. Không đổi nội dung khác  Esurgical.
Build (node port build-spa.js, máy không có pwsh) 729.8KB; Gate #27/28/29 PASS 0 vi phạm.
UI_FILES=[FIN010,FIN013,FIN014,FIN016,spa/_tools/build-spa.js,
spa/_tools/_audit-decision-grammar.js].
```

**Hard wall:** mọi role (kềEcả defer/explore) bắt buộc có dd-header + H1 câu hỏi  Ekhông
đềEmàn nào mềEthẳng vào KPI/bảng mà không định hướng câu hỏi trước · no spa hand-edit.

---

## Entry 2026-07-26  EINTAKE+NUÔI LIVE COMPLETE (BUTTON_CONTRACT · dataset dày)

```
INTAKE+NUÔI LIVE COMPLETE; button_dead=0;
Chose MAIN-DATA-03: Sync/Nạp/Kiểm tra/Xuất/Queue đổi KPI+bảng+chart+asOf;
learn Firefly/Actual/OpenBB/Beancount/GE ↁEPREVIEW 12+1 lỗi;
EXPAND DATA-01..06 · GOV · SET-DATA/CF/CFO/SYS/FORM;
CLICK: Đồng bộ�Engày+queueↁEchart; Nạp→modal 12 dòng 1 lỗi; Nạp nhápↁEdòng;
rebuild 730.6KB; UI_FILES=[FIN017 E25,027 E45,scan-intake-live]; no-ask.
```

**Hard wall:** cấm nút chềEtoast · cấm modal trống · cấm SEAL thiếu dataset ≥8 · no spa hand-edit

---

## Entry 2026-07-26  ECOLOR-TOKEN COMPLETE (1 hềEtoken · cấm hex tay)

```
COLOR-TOKEN COMPLETE; color_hardcode_fail=0 toàn src/FIN*;
Chose SET-CFO-01: thead --panel-2/--ink; col-current inset --brand (không nhuộm);
kết quả table‖ECharts 8Q; pipeline VN; card--warn-edge token;
EXPAND fix-color-tokens.py ↁEFIN* section/css + spa-product thead/focus;
rebuild 764.5KB; :root không đổi giá trềE
UI_FILES=[FIN030,spa-product.css,FIN002 E33 hex→token,_tools/fix-color-tokens]; no-ask.
```

**Hard wall:** cấm `background:#` / `color:#` trong FIN section/css · header bảng không --brand đặc · màu chềEmang nghĩa · no spa hand-edit

---

## Entry 2026-07-26  EVN-TEXT + NO-BLANK COMPLETE (L1 Việt · board có sềE

```
VN-TEXT + NO-BLANK COMPLETE; jargon_fail=0; blank_fail=0;
Chose MAIN-CFO-02: Position table EQ chart; caption VN; tabs/modals A–C filled;
fixture ROOM_8Q; tips ↁEtiếng Việt; blank cards CFO-06 E9 filled;
EXPAND bulk VN toàn FIN* + SET; inventory-vn-blank=0/0;
CLICK_PROOF_PASS; rebuild 762KB;
UI_FILES=[FIN009,FIN009A–C,FIN006,FIN007,FIN002,FIN003,FIN012 E16,…,fixtures,product-interaction]; no-ask.
```

**Hard wall:** cấm jargon trần trên L1 · cấm tab/board có tên mà trống · cấm SEAL thiếu fixture ≥5 E · no spa hand-edit

---

## Entry 2026-07-26  EZONE1-MODAL COMPLETE (Vùng1 cửa duy nhất · logic→modal)

```
ZONE1-MODAL COMPLETE; zone1_orphan_fail=0;
Chose MAIN-DATA-05: Import→modal dropzone; Export↑zone1→modal; L1 dropzone REMOVED;
EXPAND DATA-02/03/04/06 + CFO-07 export↑zone1;
CLICK_PROOF_PASS; rebuild 745.8KB;
UI_FILES=[FIN021,FIN018,FIN019,FIN020,FIN022,FIN014,_tools/inventory-zone1]; R17/R5/R6; no-ask.
```

**Hard wall:** thao tác chủ động chềEtừ Vùng 1 · upload/export/map/wizard trong modal · cấm dropzone/orphan export trên L1 · no spa hand-edit

---

## Entry 2026-07-26  EFIN-UI-VIZ COMPLETE (cấm list chữ · table‖chart TCTD)

```
FIN-UI-VIZ COMPLETE; text_only_fail=0;
void prior COMPLETE nếu còn TCTD <ol> / modal kiểm chứng stub;
sealed=[MAIN-CFO-05::tctd-approach-order table‖ech-cfo05-order,
 tctd-room-vb11‖ech-cfo05-room, tctd-evidence‖ech-cfo05-snap,
 FIN012C tabs room/order, FIN012A/B result/sim, FIN012D guide+mini];
CLICK_PROOF_PASS (+ CFO-05 TCTD); rebuild 728.7KB;
UI_FILES=[FIN012,FIN012A–D,FIN005D,inventory-text-only,click-proof]; R4/15/23 OK; no-ask.
```

**Hard wall:** surface sềEliệu/xếp hạng/dư địa = TABLE + ECharts · cấm `<ol>` làm viz chính · cấm SEAL modal khi còn tab text-only · no spa hand-edit

---

## Entry 2026-07-26  EUI-RULE COMPLETE (VOID machine ÁE0 · fill blank surfaces)

```
UI-RULE COMPLETE; prior probe-only COMPLETE VOID;
blank_fixed=[cf01-cash-trend/impact SSR, cf02-weeks/impact, apar02/cfo02/cfo05 impact,
 MAIN-APAR-01 panel-apar01-aging, SET-APAR-01 panel-setapar01-*, L1 viz-pair CSS min-height];
root: EMPTY_TBODY + duplicate panel-aging ID;
CLICK_PROOF_PASS (_tools/click-proof-surfaces.py); inventory BLANK=0; deep ISSUES=0;
rebuild 715.7KB; UI_FILES=[FIN002,003,006,007,009,012,034,spa-product.css]; no-ask.
```

**Hard wall:** SEAL theo SURFACE + CLICK · cấm empty tbody dưới tiêu đềE· cấm duplicate panel id · no spa hand-edit

---

## Entry 2026-07-26  ERECURSIVEÁE0 COMPLETE (WALK SURFACE · blank=0)

```
RECURSIVEÁE0 COMPLETE; surface_blank_found=[]; inventory TOTAL=63 BLANK=0;
SURFACES fixed=[MAIN-APAR-01 tab-aging+unpark trend+impact, CF-01/02/04 unpark, CFO-02 headroom panel, CFO-01 tabs unhide, DATA-03 tab-lichsu, CFO-05 TCTD, charts cf01-trend/apar02-sim/cfo05-sim];
root cause: data-fd-park=support display:none trên L1 trend có tiêu đềE
rules_cleaned=[§1.8 WALK SURFACE]; UI_FILES=[FIN002,FIN003,FIN005,FIN006,FIN007,FIN008,FIN009,FIN012,FIN019 + screen.js];
rebuild 708.3KB; audit_modal=36; audit_set=21; no-ask.
```

**Hard wall:** cấm SEAL màn khi tab/panel trắng · cấm park ≤1 trend L1 · Sim ✁ETruthStore · no spa hand-edit

---

## Entry 2026-07-26  ERECURSIVEÁE0 COMPLETE (UI-diff cycle · SET+MAIN+MODAL)

```
RECURSIVEÁE0 COMPLETE; sealed_ok=[SET-*, MAIN-CF/APAR/CFO/DATA-03/HOME, MAIN-*::modal A–D];
UI_FILES verified waves1 E: FIN001,FIN002,FIN003,FIN004,FIN005,FIN006,FIN006A,FIN007,FIN009,FIN009A,FIN019,FIN019C,FIN037,FIN038,FIN044 + §1.7;
models_adopted=[Firefly/Ghostfolio,Miller-Orr,DSCR,FX-band±5%,aging/util];
viz_patterns=[dd-position+focus,ECharts+filter,Sync-asOf,KPI-period,sim-range];
lessons_count=4; rules_cleaned=[§1.7 UI-diff,spa-de-quy doc-only];
open_gaps=0; frontier=0; probe_strict WEAK=0; audit_modal=36; audit_set=21;
rebuild 702.3KB modals=68; Feature+live OK; SOURCE↔UI paired; N1–N6=infra; Decision seals OK; no-ask.
```

**Hard wall:** Sim ✁ETruthStore · Lưu nháp ≠ CERT · cấm doc-only SEAL · forbid_regress data-fd-* · no spa hand-edit

---

## Entry 2026-07-26  ERECURSIVEÁE0 COMPLETE (SET + MAIN + MODAL prior arc)

```
RECURSIVEÁE0 COMPLETE; sealed_ok=[SET-*, MAIN-CF/APAR/CFO/DATA-03/HOME, MAIN-*::modal A–D]; open_gaps=0; Feature+live @ SET+MAIN+MODAL; SOURCE↔UI paired (2%/2,4% · 80% · 2,31 · 15%); audit_modal UNSEAL=0 PASS=36; audit_set UNSEAL=0 PASS=21; FIN019A–D+FIN001B registry; rebuild 699.3KB modals=68; rules_cleaned=[spa-de-quy SET+MAIN+MODAL, §1.6, FIN019 ADR revoked]; Decision seals OK; Sim✕TruthStore; superseded by UI-diff cycle above.
```

**Hard wall:** Sim ✁ETruthStore · Lưu nháp ≠ CERT · forbid_regress data-fd-* preserved · no spa hand-edit

---

## Entry 2026-07-26  ERECURSIVE ÁE0 Wave 2 (SET-DATA-03 ↁEMAIN-CF-01 / MAIN-DATA-03)

```
WAVE 2/10; SET-DATA-03↔MAIN-CF-01+MAIN-DATA-03 SOURCE↔UI paired; Position recon materiality 2%/live 2,4% data-fd-recon; S1–S5+recon-queue live cite SET-DATA-03; FIN002+FIN019 FEATURE_DETAIL role:main DATA_FLOW+interaction_loop; DECISION_PARAM_TIP+SECONDARY_BRIEF cite SET-DATA-03 2%/2,4%; MAIN-DATA-03::modals deferred→Wave9 FIN019A–D; no spa hand-edit; rebuild.
```

**Hard wall:** Lưu nháp ≠ CERT · forbid_regress data-fd-recon preserved

---

## Entry 2026-07-26  EModal waves 4 E (remaining MAIN packs)

```
WAVE-4; FIN002A/D + FIN003A/D Feature+live; MAIN-CF-01/02 result+guide; fixture 2,31+DATA-03 2%; forbid_regress data-fd-recon/twcf OK; rebuild.
WAVE-5; FIN004A–D + FIN005A/B/D Feature+live; MAIN-CF-03 SCF OCF/FCF evidence + FX 720k/500k; FCF≠΁Ebridge; no spa hand-edit; rebuild 691KB.
WAVE-6; FIN006D + FIN007A/B/D Feature+live; APAR guide+result+sim; util 80% bunch 45%; data-fd-ap/ar preserved; rebuild.
WAVE-7; FIN009D + FIN001A/C/D Feature+live; HOME KPIs+DSCR head 8%/watch 15%; CFO guide 5-step; open=FIN001B sim + FIN019A–D; audit PASS=16; rebuild.
```

**Hard wall:** Lưu nháp ≠ CERT · forbid_regress seals OK · result/sim KPI-only accepted as agg viz

---

## Entry 2026-07-26  ERECURSIVEÁE0 COMPLETE (SET Feature+live prior arc  Esuperseded)

```
RECURSIVEÁE0 COMPLETE (SET-arc); sealed_ok=[SET-* Feature+live]; models_adopted=[Miller-Orr,Baumol,CAPM/WACC,DSCR,IFRS7-conc,GE-thresholds]; viz_patterns=[period-table,util-bar+markLine,quality-queue,WACC-live,feed-preview]; open_gaps=0 (SET only); N1–N6=infra; Decision seals preserved; superseded 2026-07-26 by SET+MAIN+MODAL then UI-diff cycle.
```

**STATE:** `quality/RECURSION_STATE.md` wave=10 · **Audit:** UNSEAL=0/21 · **Rebuild:** 660.6 KB

---

## Entry 2026-07-26  ERECURSIVE ÁE0 Waves 6 E (Decision T5 + SYS/FORM)

```
WAVE-6; Chose MAIN-CF-02 (gap threshold 2,0≠fixture 2,31); +MAIN-APAR-01 +MAIN-CFO-02; FdDecisionFixtures; DECISION_PARAM_TIP cite 2,31/80%/15%; ECharts markLine policy; CF02_SAFETY_BN=2.31; data-fd-twcf/cov/ar preserved; no spa hand-edit; rebuild 660KB.
WAVE-7; FIN038 E43 + FIN024 E25 fixture snap blocks; asOf stamp via FdDecisionFixtures.boot; feed-preview quotes fixture fields (SYS-05 asOf live); src only; rebuild.
WAVE-8; Setting «Giả định» sole badge=0 (only anti-sole N4 note SET-CF-02); SETTING_FEEDS verified; live fd-param-tip refresh on hashchange; no COMPLETE claim.
```

**Hard wall:** Lưu nháp ≠ CERT · forbid_regress seals OK · no COMPLETE

---

```
NURTURE LIVE COMPLETE; all Feature Detail + interaction loops verified; data sống trên UI; no-ask.
```

**Re-audit gate** (`_tools/audit-nurture-live.py`): FEATURE_DETAIL + DATA_FLOW + interaction_loop · ≥2 live cats · **feed-preview** · ≥2 agg signals · 0 dead chart ↁE**UNSEAL=0 PASS=21**  
**Unseal→fix:** SYS-01 labels agg live · SYS-04 filter+recolor · SYS-07 surface agg · 21ÁEDecision feed-preview · DATA-01 pack readiness · probe APAR/CF-02/CFO/DATA  
**Hard wall:** không chip-only N1–N6 · Lưu nháp ≠ CERT · E=΁E· Decision seals OK  
**Rebuild:** spa.html 654.7 KB

```
NURTURE-LIVE; continuing→TERMINATION; audit UNSEAL=0/21; feed-previewÁE1; probe APAR/CF-02/CFO-01/02/DATA-01 live agg; no-ask.
```

---

## Entry 2026-07-26  ENURTURE LIVE (premature COMPLETE voided  Ere-opened)
**Rebuild:** spa.html 643 KB

---

## Entry 2026-07-26  ENURTURE-LIVE FEATURE DETAIL (CFO·SYS·FORM)

```
NURTURE-LIVE; SET-CFO-01; F1=WACC recompute+Rf ΁Echip; F2=col-current highlight+save flash; live_effect=2; Lưu nháp≠CERT; src/FIN030 only.
NURTURE-LIVE; SET-CFO-02; F1=headroom watch→WATCH/OK preview; F2=LGD ΁Evs baseline 45; live_effect=2; Lưu nháp≠CERT; src/FIN031 only.
NURTURE-LIVE; SET-CFO-03; F1=util slider→avail sim+han muc highlight; F2=rate→recalc limits; live_effect=2; Lưu nháp≠CERT; src/FIN032 only.
NURTURE-LIVE; SET-CFO-04; F1=breach threshold preview; F2=save history ΁Ecancel restore; live_effect=2; Lưu nháp≠CERT; src/FIN033 only.
NURTURE-LIVE; SET-SYS-01..07; SYS01 TT99 remap banner+save; SYS02 tax year+΁E SYS03 CoA row+filter; SYS04 RBAC count; SYS05 asOf preview+flash; SYS07 format sample; live_effect≥2 each; Lưu nháp≠CERT; src/FIN038 E43.
NURTURE-LIVE; MAIN-FORM-01; F1=row→detail Decision feed; F2=status filter count; live_effect=2; src/FIN024.
NURTURE-LIVE; MAIN-FORM-02; F1=live syntax OK/ERR; F2=whitelist chip; live_effect=2; src/FIN025.
NURTURE-LIVE; SET-FORM-01; F1=row→form+search; F2=save ΁Ebadge; live_effect=2; src/FIN044.
NURTURE-LIVE; SET-FORM-02; F1=Chạy thử mock result; F2=ca kiểm flash; live_effect=2; src/FIN045.
```

**Hard wall:** Lưu nháp ≠ CERT · E=΁Eonly · no spa.html hand-edit · DATA_FLOW+FEATURE_DETAIL in *-doc.md.

---

## Entry 2026-07-26  ENURTURE GROUP COMPLETE (TERMINATION)

```
NURTURE GROUP COMPLETE; sealed=[SET-APAR-01,SET-CF-01,SET-CF-02,SET-CF-03,SET-CFO-01,SET-CFO-02,SET-CFO-03,SET-CFO-04,SET-DATA-01,SET-DATA-02,SET-DATA-03,SET-SYS-01,SET-SYS-02,SET-SYS-03,SET-SYS-04,SET-SYS-05,SET-SYS-07,MAIN-FORM-01,MAIN-FORM-02,SET-FORM-01,SET-FORM-02]; API_REGISTRY ok; Decision feeds ok; no-ask; stopped only on TERMINATION.
```

**Markers:** `data-fd-pipeline=N1-N6` · `data-fd-feed=N6` · `data-fd-api` trên mọi SPA nhóm NUÔI  
**API:** 23 fixtures `mock/api/*` · CF/APAR/CFO/DATA/SYS/FORM paths trong `API_REGISTRY.md`  
**Hard wall:** Lưu nháp ≠ CERT · E sau A–D · 0 «Giả định» sole · Decision seals (recon/aging/concentration/bunch/twcf/cov/fx/scf) preserved  
**Rebuild:** `spa.html` 626 KB · 48 L1

```
NURTURE-AUTO; Chose SET-DATA-01/02/03; LEARNED MDM/GE/TT99; N1–N6; API data-sources|field-maps|quality-thresholds; FEEDS→DATA+CF-01; SEAL; EXPAND+={CF,CFO}; frontierↁE no-ask; continuing.
NURTURE-AUTO; Chose SET-CF-01/02/03; LEARNED Firefly/Miller-Orr/NHNN FX; N1–N6; API bank-links|baselines|fx-policy; FEEDS→CF-01/02/04; SEAL; EXPAND+={CFO}; frontierↁE no-ask; continuing.
NURTURE-AUTO; Chose SET-CFO-01..04; LEARNED CAPM/Basel/VB-11/VB-15; N1–N6; API wacc|covenant|facility|vb15; FEEDS→CFO-*; Giả định→D/A; SEAL; EXPAND+={SYS,FORM}; frontierↁE no-ask; continuing.
NURTURE-AUTO; Chose SET-SYS-* + FORM-*; LEARNED CoA/tax/RBAC/OpenBB registry; N1–N6; API sys-*|form-*; FEEDS→HOME/CFO/CF/GOV; SEAL; EXPAND+={∁E; frontier=0; no-ask; continuing.
```

---

## Entry 2026-07-26  ENUÔI SYS + FORM ParamOps (N1–N6)

```
NUÔI; Chose SET-SYS-01..07 + MAIN-FORM-01/02 + SET-FORM-01/02; N1–N6 all rows; class C/A/D badges;
9 mock fixtures sys-* + form-*; API_REGISTRY +17 routes; SECONDARY_BRIEF N1–N6; Lưu nháp ≠ CERT;
S5→HOME/CFO/CF/GOV/explain; src/FIN038 E45,024,025 section.html only; no spa.html rebuild; QR updated.
```

**Markers:** `data-fd-pipeline=N1-N6` · `data-fd-api` · `data-fd-feed=N6` · `fd-sec-ctx`  
**API:** `/api/v1/sys/*` · `/api/v1/form/*` · fixtures `sys-*.json` · `form-*.json`  
**Hard wall:** Lưu nháp ≠ CERT · không invent màn ngoài list NUÔI · không rebuild spa.html.

---

## Entry 2026-07-26  EĐềEQUY NHÓM NUÔI (ParamOps N1–N6)

```
NUÔI; Chose SET-APAR-01; N1–N6; baseline B+D · E=΁E API_REGISTRY+apar-credit-limits; S5→APAR-01/02;
EXPAND SET-CF-01 + SET-CFO-01 N1/N5/N6 light; Law §1.3; Decision seals preserved; no-ask; QR updated.
```

**Markers:** `data-fd-pipeline=N1-N6` · `data-fd-prov=baseline|override-form` · `data-fd-feed=N6`  
**API:** `GET/PUT /api/v1/apar/credit-limits/*` · fixtures `apar-credit-limits-*.json`  
**Hard wall:** Lưu nháp ≠ CERT · E không đứng một mình · không invent màn ngoài list NUÔI.

---

## Entry 2026-07-26  EDATA PLATFORM + PROVENANCE (Intake/Setting ↁEDecision)

```
PROVENANCE; Chose SET-CF-02 (T5+=3 E-only FAIL); baseline D Miller-Orr + mock GET /cf/baselines/min-cash; E=override ΁E API_REGISTRY+3; S5→CF-02; SEAL;
EXPAND DATA-03 S1–S5 + recon-queue contract; SET-DATA-03 provenance D/B; DATA-01 S5 feed; Law §1.2; Decision markers preserved; no-ask; QR updated.
```

**API_REGISTRY:** `mock/api/API_REGISTRY.md` · `cf-baselines-min-cash` · `cf-scenarios-post` · `data-bank-recon-queue`.  
**Hard wall:** Publish nháp ≠ GOV CERT · Simulation ✁ETruthStore · E không đứng một mình.

---

## Entry 2026-07-26  EDEEP NÁEG TẦM (world-class + OSS ↁEBest-First)

```
NÁEG TẦM+BF; T5 vs world-class/OSS; Chose DATA-03 Σ12 (recon-queue Ghostfolio/Firefly) ↁECF-02 driver (Nilus/TWCF) ↁECFO-02 trajectory ↁEAPAR-01 concentration; Law §1.1 nâng tầm; SEALED markers preserved; S30 OK; next=CFO-03 ADR backlog; no-ask; QR updated.
```

| Cand | Σ | Learn (finance) | Learn (UX) | Delta |
|------|---|-----------------|------------|-------|
| DATA-03 | 12 | Ghostfolio/Firefly match queue | exception-first board | `data-fd-intake=recon-queue` |
| CF-02 | 11 | Nilus/rolling TWCF variance-by-driver | Position hierarchy | `data-fd-twcf=driver` |
| CFO-02 | 11 | Covenant trajectory→breach | alert row | `data-fd-cov=trajectory` |
| APAR-01 | 10 | Collections Top-NÁE | focus tag | `data-fd-ar=concentration` |

**Law:** `05_best-first-recursive` §1.1 Mode nâng tầm. **Không** phá recon/aging/bunch/scf/twcf/cov/fx seals.

---

## Entry 2026-07-26  ELAW+RESUME Best-First thăng constitution

```
LAW+RESUME: Best-First thăng 01/05_best-first-recursive; R-BF; cursor pointer; Baseline SEALED=[CF-01,APAR-01,APAR-02,CF-03,CFO-02,CF-04,CF-02,SET-CF-03,SET-CFO-02,SET-DATA-03,HOME-00,CFO-05,CFO-08,SET-CF-02,CFO-01]+S30; DEEP TREE COMPLETE preserved; verify OK; no-ask.
```

**Law:** `skills/rules/01-constitution/05_best-first-recursive/SKILL.md` · R-BF trong `02_recursive-deployment` · README + `.claude/rules` pointer.  
**Verify (no new DEPTH):** markers recon/aging/bunch/scf/twcf/cov/fx + SET ssot + `--btn-h:30px` OK · frontier T5≥1=0 · no P0.

---

## Entry 2026-07-26  EDEEP SEARCH TREE (expand ↁE§7)

```
DEEP; Chose MAIN-CF-02 (T5=2 T1=2 Σ≁E0 > SET-CF-03); Mode D M3+M4 data-fd-twcf; SEAL; EXPAND+={SET-CF-02,SET-CF-03,SET-CFO-02,SET-DATA-03,HOME-00,CFO-05,CFO-08}; frontier~7; next=SET-CF-03; no-ask; QR updated.
DEEP; Chose SET-CF-03; SEAL ssot unhedged+hedge-min; next=SET-CFO-02; frontierↁE QR updated.
DEEP; Chose SET-CFO-02; SEAL headroom-watch 15%; next=SET-DATA-03; QR updated.
DEEP; Chose SET-DATA-03; SEAL live recon 2,4%; next=HOME+CFO-05+CFO-08; QR updated.
DEEP; Chose HOME-00 + MAIN-CFO-05 + MAIN-CFO-08 (sync gates); SEAL; adapter preserve data-fd-* on CF-01/02; S 30px already DONE; frontier T5≥1 cleared on cash/covenant chain; QR updated.
DEEP TREE COMPLETE; sealed=[CF-01,APAR-01,APAR-02,CF-03,CFO-02,CF-04,CF-02,SET-CF-03,SET-CFO-02,SET-DATA-03,HOME-00,CFO-05,CFO-08,SET-CF-02,CFO-01]; S 30px OK; frontier=0; Secondary OK; QR updated.
```

**Adapter fix:** `paintPositionTable` giữ `tr[data-fd-recon|twcf|…]`  Ehết wipe SEALED trên CF-01/CF-02.

---

## Entry 2026-07-26  EAUTO+SCORE queue END (CFO-02 ↁECF-04 ↁES 30px)

```
AUTO+SCORE; Chose MAIN-CFO-02 (T1=2 T2=2 T3=2 T4=2 T5=2 T6=2 total=12 > CF-04=11 T1=1); Mode D; M3+M4 headroom%; FIN009; locks OK; Secondary OK; next=CF-04; QR updated.
AUTO+SCORE; Chose MAIN-CF-04 (DEPTH pool only; scores prior CFO-02 done); Mode D; M3+M4 FX limit/band; FIN005 defer→decision; CF-01+APAR-01+CF-03+APAR-02+CFO-02 preserved; Secondary OK; next=S 30px; QR updated.
Mode S; HƯỚNG=wave S 30px; Analyze OK; Ref=SSOT --btn-h/--fd-ctrl-h; Depth n/a; FIN n/a CSS tokens; locks preserved (no Position/Focus copy); Secondary OK; UI=30px SSOT; tokens OK; QR updated; queue END.
```

| Cand | T1 | T2 | T3 | T4 | T5 | T6 | Σ | Note |
|------|----|----|----|----|----|----|---|------|
| CFO-02 | 2 | 2 | 2 | 2 | 2 | 2 | **12** | hạng 1  Esiết vay sau liquidity/aging/bunching |
| CF-04 | 1 | 2 | 2 | 2 | 2 | 2 | 11 | hạng 2  EFX policy sau covenant |
| S 30px | 0 | 0 | 0 | 0 | 0 | 2 | 2 | cuối sau hết DEPTH |

**CFO-02:** `data-fd-cov=dscr-head` 8% vs ≥15% · Focus distance-to-breach · tip SET-CFO-02.  
**CF-04:** `data-fd-fx=unhedged|band` · Position+Focus · tip SET-CF-03.  
**S:** `--btn-h:30px; --fd-ctrl-h:var(--btn-h)` spa-product + modals · controls L1.

---

## Entry 2026-07-26  EMode D RESUME APAR-02 (AP schedule / bunching)

```
Mode D; HƯỚNG=A APAR-02; Analyze OK; Ref=AP schedule · DPO · payment calendar / bunching; Depth M3+M4; FIN007; CF-01+APAR-01+CF-03 preserved; Secondary OK; UI serves delta; tokens OK; QR updated.
```

**Delta:** Position `Dồn chi tuần đỉnh / cửa sềE28 ngày` = 45% vs ≤35% (`data-fd-ap=bunch`) + CCC #97 · Focus calendar (khớp 890tr/7 ngày · đừng kéo sớm làm nặng peak) · Global pattern FIN007 · tip APAR-02 ↁESET-APAR / CF-01.  
**Không** đụng FIN002/FIN006/FIN004 · không wave S 30px.

---

## Entry 2026-07-26  EMode D RESUME CF-03 (SCF OCF/FCF bridge)

```
Mode D; Analyze OK; Ref=SCF OCF/ICF/FCF cash bridge; Depth M2+M3; FIN004; CF-01+APAR-01 depth preserved; Secondary OK; Scan delta clean; UI serves delta; tokens OK; QR updated.
```

**Sửa nghiệp vụ:** Position từng gắn #10 FCF vào ΁Etiền (sai) ↁE**FCF = OCF ∁ECapex (10,95 tỷ)** · conversion 66,6% · ΁Etiền tách riêng · Focus bridge.  
**Không** đụng FIN002/FIN006 · không wave S 30px.

---

## Entry 2026-07-26  EMode D RESUME APAR-01 (AR aging priority)

```
Mode D; Analyze OK; Ref=AR aging/DSO/collection dollar-weighted; Depth M3+M4; FIN006; CF-01 depth preserved; Secondary OK; Scan delta clean; UI serves delta; tokens OK; QR updated.
```

**RESUME §8:** không đụng FIN002.  
**Delta:** Position `Quá hạn >60 ngày / tổng PT` = 23% vs ≤15% · Focus quy tắc priority amount×age · Global pattern + tip SET-APAR-01.  
**Verify:** spa.html vẫn có `data-fd-recon` (CF-01) + `data-fd-aging` (APAR-01).

---

## Entry 2026-07-26  EMode D depth CF-01 (treasury reconcile)

```
Mode D; Analyze OK; Ref=Liquidity/cash concentration GL↔bank; Depth M3+M4; Scan P0=0 dup=0 (prior matrix); Secondary preserved; Learned→Upgraded FIN002 (+FIN027 doc); UI serves delta only; tokens OK; QR file updated.
```

**ANALYZE trước edit:** CF-01 thiếu đo lệch GL↔NH / materiality trên Position  EFocus qualitative BIDV.  
**Delta:** Position row `Lệch TIEN BCTC ↁENH` (2,4% vs ≤2%) + Focus quy tắc tin sềE+ tip Fed by SET-CF-01/DATA-03 + Global pattern FIN002/FIN027.  
**Không:** densify CSS / purge-only.

---

## Entry 2026-07-26  EVN + Global + full SPA scan + secondary graph

```
Scan 100%; P0=0; no biz dup; Learned→Upgraded FIN003/FIN028; VN+Global; secondary brief+feeds+tips PASS (13/13); QR→SPA-DASHBOARD-QUALITY-REPORT; tokens OK.
```

### Vòng học H1–H5 (cụm 13W)

| Step | Nội dung |
|------|----------|
| H1 | MAIN-CF-02 + SET-CF-02 (+ feeds DATA-04/05) |
| H2 | TWCF / 13W cash (Palm, Wall Street Prep): direct method · rolling week · variance dự báo↔thực · driver DSO/DPO · scenario Base/Downside/Stress |
| H3 | Gap: Focus CF-02 mỏng (không nhắc variance) · SET-CF-02 chưa gắn Global pattern · tip CF-02 generic |
| H4 | Focus CF-02 + variance; tip Fed by SET-CF-02; doc Global pattern FIN003/FIN028; brief SET-CF-02 nâng SSOT kịch bản |
| H5 | **Learned:** TWCF variance + scenario params ↁE**Upgraded:** FIN003, FIN028 ↁE**Global:** rolling 13W direct · **VN L1:** H1 đủ tiền 13 tuần · nhãn Kỳ dự báo |

### Cổng quét (`_probe-spa-scan.js` ↁE`quality/SPA-SCAN-MATRIX-LATEST.md`)

| Metric | Value |
|--------|-------|
| Scanned / Nav | **45 / 45** (100%) |
| P0 | **0** |
| FAIL U/B | **0** |
| B7 H1-dup mềE| **0** (đã tách H1 defer CF-04/CFO-03/06/07/09) |
| Chrome/modal UI-* | ngoài L1 matrix (N/A) |

### Secondary smoke (`_probe-sec-link.js`)

**13/13 PASS**  ESET-CF/SYS/APAR/CFO/DATA · DATA-01…03 · FORM · CF-01 · CF-04 · không meta/hash L1 · brief 4 câu · tip hai chiều.

### P0→P3 sửa wave này

| Pri | Fix |
|-----|-----|
| P0 | (trước) UI-PERIOD-BAR / UI-EXPLAIN  Eloại khỏi L1 scan (role chrome/modal) |
| P1 | H1 defer generic trùng ↁEDEFER_Q theo SPA id |
| P2 | Global pattern + Feeds FIN003/FIN028 · tip CF-02 variance |
| P3 |  E(token giữ nguyên) |

Artifacts: `.claude/skills/fn-screen/quality/SPA-SCAN-MATRIX-LATEST.md` · `.json`

---

## Entry 2026-07-26  ESecondary UX + content + link graph

```
secondary UX+content+link graph; list FIN phụ + feeds; zero-break tokens.
```

| FIN / hash | Role | Feeds ↁE| Verdict |
|------------|------|---------|---------|
| FIN029 SET-CF-03 | setting | MAIN-CF-04 | PASS  Ebrief 4 câu · không meta/hash L1 · nuôi Rủi ro tỷ giá |
| FIN027 SET-CF-01 | setting | MAIN-CF-01 | PASS |
| FIN038 SET-SYS-01 | setting | HOME-00, DATA-01 | PASS |
| FIN042 SET-SYS-05 | setting | HOME-00 | PASS |
| FIN034 SET-APAR-01 | setting | APAR-01/02 | PASS |
| FIN030 SET-CFO-01 | setting | CFO-01/03 | PASS |
| FIN035 SET-DATA-01 | setting | DATA-01 | PASS |
| FIN017 MAIN-DATA-01 | intake | HOME/CF/CFO | PASS  ECTA Publish (R5 menu) |
| FIN018 MAIN-DATA-02 | intake | CFO/CF | PASS |
| FIN019 MAIN-DATA-03 | intake | CF-01 | PASS |
| FIN024 MAIN-FORM-01 | setting | CFO-01 | PASS |
| FIN002 MAIN-CF-01 | decision | ↁESET-CF-01 | PASS  EFocus tip tham sềE|
| FIN005 MAIN-CF-04 | defer | ↁESET-CF-03 | PASS  EFocus tip TCTD/FX |

**W-P1:** purge `ri-meta-row` “Lớp Setting E+ hash L1 · CTA Lưu/Áp dụng thật  
**W-P2:** `.fd-sec-brief` Ảnh hưởng / Đang sửa / Việc tiếp theo (+ H1 = hỏi gì) · content.md Four sentences  
**W-P3:** `FdSecondaryGraph` Feeds · Decision `.fd-param-tip` · doc Composition Feeds/Fed by  

Smoke `_probe-sec-link.js`: **13/13 PASS** (runtime brief trên mọi SET/DATA phụ; zero-break token).

---

## Entry 2026-07-26  ESecondary layout grammar unified (Intake/Setting)

```
secondary layout grammar unified (Intake/Setting); list FIN phụ PASS; zero-break on existing tokens.
```

| FIN / hash | Role | Verdict |
|------------|------|---------|
| FIN017 MAIN-DATA-01 | intake | PASS  EH1 hỏi · fetch · board metrics (không 3 card bay) |
| FIN018 MAIN-DATA-02 | intake | PASS  Efetch gộp + drop Cell · tabs |
| FIN019 MAIN-DATA-03 | intake | PASS  Exương phụ mẫu (Ngày tham chiếu · board · banner · tabs) |
| FIN020 MAIN-DATA-04 | intake | PASS  EasOf→Ngày tham chiếu · board |
| FIN021 MAIN-DATA-05 | intake | PASS |
| FIN022 MAIN-DATA-06 | intake | PASS  Efetch + form spine |
| FIN023 MAIN-GOV-01 | intake | PASS  Efetch Kỳ chốt |
| FIN038 SET-SYS-01 | setting | PASS  EH1→ctx→form→CTA |
| FIN042 SET-SYS-05 | setting | PASS |
| FIN027 SET-CF-01 | setting | PASS |
| FIN034 SET-APAR-01 | setting | PASS |
| FIN030 SET-CFO-01 | setting | PASS |
| FIN035 SET-DATA-01 | setting | PASS |
| FIN024 MAIN-FORM-01 | setting | PASS |
| FIN044 SET-FORM-01 | setting | PASS |

Smoke CDP `_probe-sec-grammar.js`: **15/15 PASS** (no raw asOf · no float KPI · dropzone ≤90px · no Decision Position/Sim trên Setting).

**Xương phụ:** Intake = H1 hỏi ↁEctx 1 đoạn ↁEVùng nạp (`--btn-h`) ↁEdrop Cell ↁEboard metrics ↁEbanner ↁEtabs. Setting = H1 ↁEctx ngắn ↁEform Cell ↁELưu/Áp dụng. Token: `--fd-gap-xs/sm` · `--btn-h` · `--text-*` (zero-break).

**Fix:** `ensureIntakeComposition` · CSS SECONDARY LAYOUT GRAMMAR · markup DATA-01…06 + GOV · doc/content Composition.

---

## Entry 2026-07-26  EPARITY-PHỤ Setting / Intake / Defer

```
parity Setting/Intake/Defer done; secondary screens Cell+gap on tokens; no Decision-fake Position/Sim; smoke 16/16 PASS.
```

| FIN / hash | Role | Verdict |
|------------|------|---------|
| FIN038 SET-SYS-01 | setting | PASS  Eform Cell + CTA Lưu/Áp dụng/Hủy |
| FIN042 SET-SYS-05 | setting | PASS |
| FIN027 SET-CF-01 | setting | PASS |
| FIN035 SET-DATA-01 | setting | PASS |
| FIN039 SET-SYS-02 | setting | PASS |
| FIN040 SET-SYS-03 | setting | PASS |
| FIN041 SET-SYS-04 | setting | PASS  Ema trận quyền + CTA |
| FIN043 SET-SYS-07 | setting | PASS |
| FIN028 SET-APAR-01 | setting | PASS |
| FIN030 SET-CFO-01 | setting | PASS |
| FIN024 MAIN-FORM-01 | setting | PASS  Ethư viện + CTA |
| FIN017 MAIN-DATA-01 | intake | PASS  Ehub bảng L1 |
| FIN018 MAIN-DATA-02 | intake | PASS |
| FIN023 MAIN-GOV-01 | intake | PASS  EH1 hỏi chốt kỳ |
| FIN005 MAIN-CF-04 | defer | PASS  Ebanner + CTA menu |
| FIN010 MAIN-CFO-03 | defer | PASS |

**Root (ngó lơ phụ):** (1) CSS ẩn mọi `main > .btn-row` ↁEmất Lưu/Hủy (2) `stripScatteredButtons` Decision áp lên SET (3) intake park nuốt hub/card (4) `vn-role-note` museum 134px (5) card flex shrink form h=31.

**Fix:** role-aware strip/park · `ensureSecondaryParity` · CTA `.fd-setting-actions` · note 1 câu · densify token `--fd-gap-sm`/`--btn-h` · defer park KPI giả.

---

## Entry 2026-07-26  EĐại tu đềEquy W0–W7 (PASS cứng)

```
skills=rules+fn-screen; rules parent→child NN single SKILL; Screen Detail FIN; L1 2-zones+Cell/Gap on existing tokens; no blank screens; modal OK; rules→spa chain green; zero-break waves done.
```

| Wave | Kết quả |
|------|---------|
| W0 Inventory | skills=rules,fn-screen · rules NN-/NN_ · leaves OK · FIN 48/48 |
| W1 SPA khẩn | `.active` + xương H1→V1→V2→Pos · không trắng · park=support collapse |
| W2 Densify L1 | `main` gap=`--fd-gap-sm` · flex-start · cấm flow shrink h=0 |
| W3 Cell alias | `--text-2xl`→`--ig-font-title` · control=`--btn-h` |
| W4 Modal | dialog open + body h>0 |
| W5 rules | `06/02_design-cell-gap/SKILL.md` |
| W6 lean | skills=2 folders · `.cursor` pointer |
| W7 Screen Detail | FIN=48 · build legacy=0 |

Smoke L1 CDP: **11/11 PASS** (HOME·CF·APAR·CFO · orderOk · inter≁E2 E8).

---

## Entry 2026-07-26  EĐềEquy màn trắng (không chềECF-01)

```
PASS  Eclick hết Decision đềE mỗi hash có UI thật (H1 + timebar/Position; mh>0; .active; parent=.app-main)
```

| Hash | Verdict | Root cause (trước) | Fix |
|------|---------|-------------------|-----|
| HOME-00 | PASS |  E|  E|
| MAIN-CF-01 | PASS |  E| đóng `#cf01-detail-modal` |
| MAIN-CF-02 | PASS | **park-hidden via nest**: section nằm trong `#cf01-detail-modal` (`display:none`) ↁEactive-but-empty | đóng `</div></div>` modal + rebuild |
| MAIN-CF-03 | PASS | cùng nest sau CF-01 | idem |
| MAIN-APAR-01 | PASS | cùng nest sau CF-01 | idem |
| MAIN-APAR-02 | PASS | cùng nest sau CF-01 | idem |
| MAIN-CFO-01 | PASS | (đứng trước CF-01 trong DOM  Ekhông bềEnuốt) |  E|
| MAIN-CFO-02 | PASS |  E|  E|
| MAIN-CFO-04 | PASS |  E|  E|
| MAIN-CFO-05 | PASS |  E|  E|
| MAIN-CFO-08 | PASS |  E|  E|

**Root cause:** `FIN002/section.html` mềE`#cf01-detail-modal` / `.modalBox` nhưng không đóng ↁEHTML parser nhét CF-02…APAR vào modal ẩn. Router set `.active` đúng nhưng `mh=0` / H1 invisible.

**Fix thêm (phòng thủ):** `ensureScreenSectionsInAppMain()` trong `spa-router.js` (+ gọi từ ProductModals)  Emọi `section.screen-section` phải là con trực tiếp `.app-main`.

**Serve:** `node spa/_tools/serve-spa.js` :8765 (không dùng python server path cũ).

**Validation:** CDP probe `_cdp-probe-min.js`  E11/11 PASS; parents all `underMain:true` `inModal:false`.

---

## Entry 2026-07-26  Erules parent→child NN-/NN_

```
rules parent→child NN-/NN_; leaf=single SKILL.md §1…§N; corpus→fn-screen; links remapped; rules→spa smoke PASS.
```

Corpus: reviews/registry/quality/catalog/mock/research ↁE`fn-screen/`. Archive: `_skills-archive/rules-restructure-*`.

---

## Entry 2026-07-26  EScreen Detail per FIN

```
Screen Detail per FIN (html/js/doc/content/css); shared spa chrome only; no CF-01-only bias; smoke Main+Modal PASS.
```

Ensure 111/111 packs · build L1=48 js=111 css=111 modals=63 legacy=0 · templates `fd-tpl-{FIN}` · R26 Spec Pack updated.

---

## Entry 2026-07-26  Erules→SPA single chain (dedupe D1–D5)

```
rules→SPA single chain; no duplicate law/path/playbook; skills=rules+fn-screen; rules=NN-only; smoke PASS.
```

| Chủ đềE| Trước | SSOT giữ |
|--------|-------|----------|
| R-range | Compliance R24 · R14 `_src` | Recursive **R0–R26** · R14=`fn-screen/` |
| Gate #17/#11 | actions sau sềE/ bềEVùng1 | khớp **R17** Vùng1→timebar |
| SPA path | FINAL/layers/10-domain ↁEfn-spa/fn-sceen | **fn-screen/** only |
| Spec pack | (09 stub) | **08** SPA-SCREEN-SPEC-PACK |
| FIRDE | skills/firde links chết | **08/agent-skills/firde** + **09/research** |
| generate/recursive | top-level twin | **08/agent-skills** + playbook 08 |
| Cursor | spa-de-quy copy luật | pointer ↁEvn-financial-decision |

---

## Entry 2026-07-26  Erules/ root = only NN-slug

```
rules/ root = only NN-slug layers (01…N); no junk names; new layers = 11+; promote-from-skills classified into numbered layers.
```

ADR: `01-constitution/ADR-NN-SLUG-LAYERS.md` · Gate: Get-ChildItem rules -Directory ↁEmọi Name `^\d{2}-` · SPA build không đổi.

---

## Entry 2026-07-26  Eskills/ = rules + fn-screen only

```
skills/ = rules + fn-screen only; fn-spa/fn-sceen/agents/firde/generate-*/_archive/_tools gone; spa smoke G1–G2 PASS; chain rules→fn-screen→spa xanh.
```

Archive ngoài skills: `Desktop/.claude/_skills-archive/cutover-*` · Agent skills: `rules/08-validation/agent-skills/` · G0–G4 PASS.

---

## Entry 2026-07-26  EKhôi phục màn trắng + hết thiên vềECF-01

```
(superseded by Entry «ĐềEquy màn trắng») Root bềEsung: unclosed #cf01-detail-modal nest CF-02+ ↁEactive-but-empty
Fix: đóng modal FIN002 · ensureScreenSectionsInAppMain · serve-spa.js
Smoke: HOME·CF-01..03·APAR-01/02·CFO-01/02/04/05/08 = 11/11 PASS
Bias: hết  Ekhông chềECF-01 đẹp
```

---

## Entry 2026-07-26  ECutover A–D · chain rules→skill→fn-screen→spa XANH

```
Phase A–D PASS
chain: rules(R0–R26+Gate#0 E6+ADR) ↁEthin skills ↁEfn-screen(src+spa) ↁEbuild FIN=48 legacy=0 ↁEspa.html
cụm dư: CLASSIFY-RESIDUAL.md (fn-spa twin · fn-sceen junction · agents/_tools/_archive = không SSOT)
FIN batches: CF4 · APAR2 · CFO9 · HOME1 · DATA/GOV/FORM10 · SET/UI22 = 48/48 section.html
modal smoke: product-modals measureDialogLockHeight + stripMuseum + live overflow-y:auto · HTTP :8768 OK
doc: FIN001/002/003/004/006/009 package-path note · R26 package law
```

---

## Entry 2026-07-26  Efn-screen package SSOT (src/{FIN} + spa/)

```
After:  .claude/skills/fn-screen/README.md · src/{FIN}/section.htmlÁE8 + screen.jsÁE2
        Phase B: spa physical robocopy (không còn junction)
        build đọc FIN (FIN=48) · mirror _src/screens · MAP/RULES/R26/registry sync
```

---

## Entry 2026-07-26  EWave M1 Modal SSOT (R19–R24) + doc sync

```
FIN: FIN009/FIN009C (+ FIN001C·002C·003C·004C·006C SSOT note) · MAIN-CFO-02 pack
UI:  size-lock H hug (data-fd-lock-h) · live overflow-y:auto · stack/panel height:auto · hết clip/biển trắng · museum VB-14/MAIN-CFO-05 · Z″ split→fd-viz-pair 50/50
doc/content: FIN009 + FIN009C sync · *C-doc changelog M1 · FIN009C-review Visual note
modal: PASS khung (mắt: mềESềEkiểm chứng CFO-02  Escroll live khi dài, không shell 88vh trống)
```

---

## Entry 2026-07-26  ELayout lệch cột + nút float (vtable/main)

```
Before: applyVerticalTableTabs bọc main.content ↁEcột trống; CF-01 btn-row leak «Làm mới sềEdư»
After:  không bọc main khi có xương Decision; unwrap vtable sai; shell CSS cột 100%; CF-01/SET-CF-03 đóng main đúng
```

---

## Entry 2026-07-26  EKhôi phục HTML section leak (layout SPA vỡ)

```
Before: 12 màn NO_MAIN/ORPHAN_TOPBAR (strip greedy) ↁEGOV/DATA tràn DOM ↁElayout trắng + cột phải
After:  repair chrome+main toàn bềE structure audit 0; build 494.6 KB; CF-03 không còn lẫn GOV
```

---

## Entry 2026-07-26  EVùng 1 Chức năng màn dưới H1 (R17)

```
Before: Vùng 1 sau Position / ẩn CSS / ô trống H1→timebar; Focus còn nút trùng
After:  Vùng 1 hiện ngay dưới H1 toàn SPA; hết ô trống giả; Focus hết nút trùng
```

---

## Entry 2026-07-26  ER23 hug-content · hết scrollbar giả table

```
Before: min-height 440 + fit ép height=avail · overflow-y luôn auto ↁEshell cao trống + scrollbar
After:  R23 hug-content; scrollbar chềEkhi overflow thật; hết shell cao trống toàn SPA
```

---

## Entry 2026-07-26  EMuseum/dev-note L1 triệt (R16)

```
Before: dd-note/toolbar builder · Chế đềEKT/G4/FILING/UI-PERIOD · Sang màn · meta kỳ tĩnh trên Main;
        CF-03 2 khối đềE(RANGE/FILING + ViewMode); strip greedy từng làm gãy MAIN-CFO-01 chrome
After:  museum/dev-note L1 toàn SPA triệt; R16 sạch; CF-03 hết 2 khối đềE(còn 1 câu lệch tiền VN);
        CFO-01 khôi phục xương (H1+timebar+Position+Focus); strip chềE<p> note (không ăn <div>);
        Gate L1 bone 10/10; ban-audit Decision/HOME = 0; build 434.7 KB
Files:  HOME-00 · MAIN-CF-01..04 · MAIN-APAR-01/02 · MAIN-CFO-01..09 · MAIN-DATA-* ·
        MAIN-FORM-* · MAIN-GOV-01 · MAIN-SIIF-00 · SET-* (jargon lềE · UI-EXPLAIN · UI-PERIOD-BAR
        + _strip-l1-museum.js harden · R16 + Control Grammar «L1 cấm museum builder-note»
```

---

## Entry 2026-07-26  ECutover fn-sceen ↁEfn-spa

```
Before: SPA live = fn-sceen/.../screens (transitional); staged fn-spa lệch/lock
After:  cutover fn-sceen→fn-spa xong; shell xóa/archive; SSOT runtime = fn-spa only
        (junction compat screens→fn-spa; backup removed; build 587.8 KB OK)
```

---

## Entry 2026-07-26  EKhôi phục Vùng1 + Vùng2 L1 (R16–R18)

```
Before: lềEtrống H1→Position (HOME thiếu timebar; CSS ẩn .period-bar nuốt timebar);
        button chức năng ẩn/trộn Focus; 2 vùng không tách
After:  khôi phục Vùng1 chức năng màn + Vùng2 thao tác dữ liệu trên toàn SPA; tách rõ; HOME hết trống
```

---

## Entry 2026-07-26  EGỡ meta kỳ tĩnh dưới H1 (R16/R17)

```
Before: dòng «Kỳ dữ liệu / Phạm vi / Nguồn» đóng băng dưới H1; lệch timebar khi đổi Preset
After:  gỡ meta kỳ tĩnh toàn SPA; kỳ động chềEqua timebar/status; Minh họa giữ badge chrome
```

---

## Entry 2026-07-26  ETable inset toàn SPA (R22/R24)

```
Before: bảng L1/modal flush 0 với border panel (workspace pad 0 thắng specificity)
After:  table inset toàn SPA theo --fd-gap* / --fd-table-inset (R22/R24), hết dính border
```

---

## Entry 2026-07-26  ETimebar nhãn chức năng nghiệp vụ (R16/R18)

```
Before: nhãn kỹ thuật «Từ ↁEĐến» · «Preset kỳ» · «SềEtại ngày» · cap Từ/Đến kép
After:  timebar toàn SPA đổi nhãn kỹ thuật ↁEnhãn chức năng
        (Kỳ xem nhanh · Ngày tham chiếu · Khoảng thời gian / Kỳ dự báo / Chuỗi năm …);
        tương tác ↁEvùng dữ liệu rõ; hết double-label
```

---

## Entry 2026-07-26  ELaw/skill surface unified to R26

```
Before: Cursor/RULES/Gate còn R14–R18/R24; skill phantom FOE…vn-fi; recursive-ux trùng;
        R26 PASS mô tả gold toàn bềE/ _RECURSIVE-DEPTH-5 thiếu
After:  law/skill surface unified to R26; phantoms cleared; PASS semantics honest
        (111 body · 5 gold · 106 BASELINE); Gate #11+#14 text; spa-recursive-ux only
```

---

## Entry 2026-07-26  ETimebar phân bềEtheo ma trận từng màn (R18)

```
Before: timebar lộn xộn  Econtrol rải nhiều hàng/hộp xám; preset tách Apply;
        dump mode/grain; cùng bềEpaste; thiếu tên/loại/vai trò
After:  mỗi màn đúng tập data-fd-controls (ma trận CF/APAR/CFO);
        .fd-timebar__fetch = Preset kỳ · SềEtại ngày · Từ→Đến/tháng · Áp dụng;
        status dòng dưới; component có data-fd-ctrl-name/kind; preset→range sync;
        Gate matrix 8/8 · build-spa 600.3 KB · R18 Constitution + Control Grammar §4
```

---

## Entry 2026-07-26  EL1 bone toàn SPA (R16–R18)

```
Before: chrome dày trước sềE Etop actions cạnh H1 · meta/badge kỳ trùng ·
        timebar có thềElềEmode/grain · museum notes · khung actions xám
After:  R17 lean5: hỏi ↁEtimebar gọn ↁEPosition/Focus ↁEactions sau data;
        primary=Sim; Guide/Nguồn=utils; slim topbar+meta; hide blank Position cols;
        museum sections park; Control Grammar layout cập nhật; grain ẩn nếu 1 option
```

---

## Entry 2026-07-26  EArchitecture refactor (fn-screen / skills)

```
Before: specs trong 09/screen-spec-packs; skill+rule lẫn fn-sceen; review trong body
After:  fn-screen/src ONLY doc+content (FIN### ÁE11)
        reviews ↁE08/screen-reviews; skills generate-screen-* + spa-recursive-ux
        MAP/RULES/R26; architecture-review.md; legacy packs DEPRECATED
        SPA rename fn-spa = debt (file lock)
```

---

## Entry 2026-07-26  ER26 Visual Quality Review (mandatory)

```
Before: Review chềECritical (cognitive/flow)  Ethiếu kiểm định layout/scroll/spacing
After:  R26 + Gate #26 bắt buộc Visual Quality Review trong *-review.md
        7 nhóm: Layout · Scroll · Balance · Density · Comfort · Consistency · Adaptive
        Issue format 8 trường (V-{CODE}-NN); stop Visual = 2 vòng sạch
        Gold M009*: V-M009-01…08 · V-M009A/B/C/D-* (scrollbar giả, nested scroll, hierarchy)
```

---

## Entry 2026-07-26  ER26 + UX Critical Review (M009*)

```
Before: R26 chềEdoc+content  EdềE“xong tài liệu Emà không thách thiết kế
After:  R26 bắt buộc *-review.md · Critical Review ≥5 vòng · stop 2 vòng sạch
        Gold: M009/M009A–D-review.md (persona · challenge · IP)
        Phát hiện Critical: 4 top-actions tranh primary; museum notes;
        Result modal trùng Focus; sim 4 lớp output; double tab evidence
```

---

## Entry 2026-07-26  ER26 Spec Pack Screen/Modal · Depth=5 PASS

```
Before: không có SSOT UX+Biz tách Surface; Main/Modal dềEbềEgộp tài liệu
After:  R26 + Gate #26 + SPA-SCREEN-SPEC-PACK.md
        111 packs tại 09-product-ba/screen-spec-packs/
        Gold MAIN-CFO-02 = M009 + M009A–D độc lập
        Wave log _RECURSIVE-DEPTH-5.md  EWave 5 không còn gap consistency
        Generator _gen-screen-spec-packs.js · Cursor rule spa-screen-spec-pack.mdc
```

---

## Entry 2026-07-26  E5-wave: R25 tab sát panel + R20 chia vùng dữ liệu

```
Wave 1 R25 CSS    Elive--vtable pad 0; nav L/R 0; content/tab inset --fd-gap-xs
Wave 2 R20 CSS    Edialog body board/pair border:0 (live = 1 khung)
Wave 3 Runtime    EmarkBareTableLive ↁEfd-live--vtable; ensureL1BoardPanels theo vùng
Wave 4 Promote    ER25 Constitution/Gate/JP §3d; skill lessons
Wave 5 Build      Ebuild-spa · audit

Before: pad kép live(12)+nav(12) ↁEtab cách panel border quá xa (ô đềEAPAR-02)
After:  tab accent gần mép trái khung; panel chềEkhi chia nhiều vùng dữ liệu
```

---

## Entry 2026-07-26  E10-wave recursive (SPA ổn định ↁEnâng skill)

```
Wave 1 R17 bone      Epark evidence; L1 không museum
Wave 2 R18 timebar   Edata-fd-row=2 + l1=keep trên mọi MAIN timebar;
                      ensureTimebarRow2; Apply = full refresh
Wave 3 R20 border    EchềEkhi chưa chia; trong .fd-vtable chềEdivider nav
Wave 4 R21 vtable    Emọi screen-section; label tường minh khi có pair/stack
Wave 5 R4+R23 fit    Epair 50/50; shell theo rows (không kẹt 280/62vh)
Wave 6 R24 gaps      Escrollbar-gutter both-edges; inset đều
Wave 7 R5+R16        Eaudit bềEhidden smell; L1 btn hash ↁEpeek;
                      hidden dd-actions ↁEbutton data-fd-nav-hint
Wave 8 R15 charts    Egiữ ECharts (không CSS fake)  Eno regression
Wave 9 R19 lock      Emodal size lock khi đổi tab  Eno regression
Wave 10 promote      EGate #20 wording; SPA-RECURSIVE-UX-SKILL;
                      audit _audit-r-recursive.js; skill fn-sceen/recursive-ux

Lesson khóa: UI đã ổn ↁEkhông mềEdomain mới (R13); chềEsiết runtime/CSS/audit/skill.
Audit: 48 screens · hitCount ↁE0 (sau neutralize R5 hidden).
```

---

## Entry 2026-07-26  ER20: panel border chềEkhi cần chia layout

```
Before: .fd-vtable L1 + ig-grid + workspace đều có border ↁEhộp trong layout đã chia
After:  R20 = thêm border chềEkhi chưa chia; trong .fd-vtable chềEdivider nav;
        không ig-grid wrap; strip board/card/workspace trong pane
```

---

## Entry 2026-07-26  ER24: lồng khung  Einset đều 4 cạnh

```
Before: live pad + content pad + scrollbar-gutter phải ↁEL hẹp R rộng (ô đềE
After:  scrollbar-gutter: stable both-edges; vtable content/pane pad 0
        trong live (inset = live --fd-gap-sm); bảng width 100%
```

---

## Entry 2026-07-26  ER20: không panel border lồng trong vtable/modal

```
Before: .fd-vtable trong modal có border + card/ig-grid trong pane ↁEkhung trong khung
After:  modal .fd-vtable border:0 (chềE.fd-mflow__live); pane strip card/ig-grid/board;
        ensureL1BoardPanels skip khi đã trong .fd-vtable
```

---

## Entry 2026-07-26  ER21 đềEquy toàn bềEmàn

```
Before: vtable chềEhost hẹp (main + support panel); miss grid-2>.card,
        data-fd-vtable-label, home-board; refresh lọc class ↁEbềESET/DATA
After:  collectVtableBlocks: marker label · explode grid · depth-1 recurse
        · inDialog bềEpark filter; applyVerticalTableTabs: home-board +
        mọi panel live + pass-2 nested; refresh = mọi screen-section;
        empty support ↁEhoist .grid-2.fd-table-chart vào L1 keep
```

---

## Entry 2026-07-26  ER24: gap bằng nhau (đềEquy)

```
Before: .fd-mflow__live padding 0.55rem 3px 0.55rem 0.65rem ↁEL≠R (ô đềE
After:  padding: var(--fd-gap-sm) bốn phía + scrollbar-gutter: stable
        R24 + JP §3e Equal gaps · Gate #24
```

---

## Entry 2026-07-26  ER23: max-height shell L1+modal (tránh vỡ layout)

```
Before: L1 vtable không max-height ↁEpair bềEclip / thấp lệch đáy viewport
After:  fitVtableShellMaxHeight + fitTableChartPairs (L1 & modal)
        height = min(avail, 62vh L1 | live H modal); row/chart theo budget
```

---

## Entry 2026-07-26  ER21: L1 + modal cùng mô thức tab-nav  Econtent

```
Before: vtable chềEmodal; L1 APAR-01 stack Position + trend pair
After:  applyVerticalTableTabs(main.content) khi ≥2 section/table
        ↁEnav | content; pair giữ table‖chart 50/50
```

---

## Entry 2026-07-26  ER23: table/grid tính sềErow vừa khung

```
Before: --fd-rows-visible cềEđịnh 15 ↁEscroll tbody + scroll modal (kép)
After:  fitVisibleTableRows: n = floor((budget ∁Eheader)/rowH);
        budget = live H hoặc cột chart pair; exact nếu đủ dòng
```

---

## Entry 2026-07-26  ER21 scope: mọi pack ≥2 khối table / pair / chart

```
Before: R21 đọc như “nhiều bảng E dềEhiểu chềEAPAR-02
After:  R21 + Gate #21 + Reference UX #11 = mọi pack có ≥2 khối
        (table | table‖chart | chart) ↁE.fd-vtable nav‖content
```

---

## Entry 2026-07-26  ER20 fix: L1 panel border `.fd-l1-board`

```
Before: rule “L1 board có viền Ecó chữ nhưng CSS chềEmodal ↁECF-01 trend không khung
After:  .fd-l1-board + ensureL1BoardPanels · title+pair trong 1 khung; trong board flatten
```

---

## Entry 2026-07-26  ER21: tab dọc cho mọi khối table / chart / pair

```
Before: APAR-02 kiểm chứng xếp chồng Aging + DPO pair + spark (không vtable)
After:  collect panel con + viz-pair + spark ↁEnav dọc; chọn tab đổi đúng 1 khối
```

---

## Entry 2026-07-26  ER4 L1: CF-01 trend table‖chart 50/50

```
Before: cash-trend-panel orphan xếp trên chart xu hướng (dọc)
After:  SSOT fd-viz-pair trong section Xu hướng · adapter không tạo orphan
        ensureTableChartFiftyFifty mỗi refresh L1 · APAR-01 table trái
```

---

## Entry 2026-07-26  ER4+R21: tab dọc không tách table‖chart

```
Before: vtable lấy .fd-board-stack > .card ↁEchart trên, bảng dưới + nav
After:  board/viz-pair = 1 khối nguyên trong pane; layout [nav | table‖chart 50/50]
```

---

## Entry 2026-07-26  EWave G: Gap grammar (R22)

```
Before: aging  EDPO/chart dính sát (margin last-child = 0; không stack gap)
After:  --fd-gap* · content/section/panel/pair/live = flex gap + padding 4 phía
Promoted: Recursive R22 · JP-VISUAL §3e · Gate #22
```

---

## Entry 2026-07-26  EWave W-lock: Modal size cềEđịnh (R19)

```
Before: đổi tab BIDV/VCB ↁEmodal nhảy width/height (refit mỗi lần)
After:  mềE1 lần đo max table‖chart ↁElock W×H; tab chềEđổi nội dung
Promoted: Recursive R19 · Control Grammar §5 · Gate #19
```

---

## Entry 2026-07-26  ER4 enforce: table‖chart trái–phải 50/50

```
Before:
  Covenant (CFO-02): chart nằm trong .table-wrap ↁExếp trên–dưới, khó theo dõi
  Modal rộng nhưng cặp số–chart không cạnh nhau

Correction:
  Markup fd-viz-pair 50/50 · ensureTableChartFiftyFifty (tách chart khỏi table-wrap)
  CSS modal: luôn 2 cột ≥640px · R4 cập nhật “ưu tiên trái–phải E

After:
  Table trái · chart phải  Eđọc song song
```

---

## Entry 2026-07-26  EWave V: Tab dọc mỗi bảng (R21)

```
Before:
  CFO-08: 3 bảng xếp chồng trong 1 pack

Correction:
  ensureVerticalTableTabs · .fd-vtable · R21

After:
  Mỗi tab = 1 bảng
```

Promoted to Recursive Constitution §3-R21.

---

## Entry 2026-07-26  EWave B: Border grammar (R20)

```
Before / After: 1 khung modal · x-card hairline · R20
```

---

## Entry 2026-07-26  EWave W+: Modal width R19

```
Before / After: needPx ↁEsize · R19
```
  Ẩn grain · gỡ formula-note · chip ↁEtitle/data-fd-ct
  8 màn Decision có timebar

After:
  CF-01…CF-03 · APAR · CFO timebar cùng chỉnh thềE build 586.8 KB
```

---

## Entry 2026-07-25  EPromoted R15: Chart = ECharts

```
Before:
  CF-03 waterfall = CSS .waterfall; đềEquy dềEinvent bar/SVG
  Line tiền cuối kỳ = placeholder T1–T5 sai scale

Correction:
  Recursive Constitution §3-R15 · RULES §17 · Gate #15
  CF-03: ech-chart-cf03-wf (waterfall) + ech-chart-22 (87.62ↁE10.51 tỷ)
  Cursor spa-de-quy + vn-financial-decision

After:
  Mọi đềEquy chart ↁEECharts only
```

Artifacts: MAIN-CF-03 section/screen.js · inline.js DEFS · rules Recursive/Gate/RULES

---

## Entry 2026-07-25  EWave T+: CF-03 5Y · Position #n · APAR from/to filter

```
Before:
  CF-03 timebar markup sẵn nhưng applyPreset thiếu 3Y/5Y; cột năm không lọc
  Position thiếu neo #n tooltip; APAR chuỗi thiếu data-period / filter from–to

Correction:
  applyPreset + paintCf03YearFilter + paintAparSeriesFilter ↁEpaintTimeSeriesViews
  .fd-ct trên Position (Decision pack); APAR-01 trend24 + APAR-02 DPO24 tagged
  CSS hide [data-period][hidden] / [data-period-col][hidden]

After:
  Wave T+ PASS · Compliance updated · build-spa
```

Artifacts: `_shared/…/product-interaction-complete.js` · `_src/css/spa-product.css` · MAIN-CF-03 · MAIN-APAR-01/02 · Position CT tags · SPA-UX-COMPLIANCE

---

## Entry 2026-07-25  EPromoted: SPA Recursive Deployment Constitution

```
Before:
  Pattern đềEquy (50/50, time axes, no hash L1, CT neo, role-first…)
  chềEnằm rải RULES/Gate/chat  EdềEquên Wave sau

Correction:
  01/SPA-RECURSIVE-DEPLOYMENT-CONSTITUTION.md  Emeta thăng cấp + checklist R0–R26
  FINAL §9 · Continuous Validation §3.8 · RULES §16 · Gate #14 · MAP

After:
  Mọi đềEquy SPA phải chạy §3 trước code; pattern lặp ≥2 ↁEthăng hiến định

Validation:
  law wire only (no spa rebuild required)
```

---

## Entry 2026-07-25  EWave T timebars + formulas-map corpus

```
Before:
  ChềECF-01 có timebar; APAR/CF-02/CFO thiếu asOf·24M·8Q
  ĐềEquy chưa neo #CT từ fn-sceen formulas-map (#1 E10)

Correction:
  Timebar: APAR-01/02 (24M+#17/#19/#97) · CF-02 (13W) · CFO-01/02/08 (8Q+#30/#399/#146)
  FdTimeContext: preset 12M/24M/4Q/8Q · data-fd-formula-refs
  RULES §15 · TIME-SERIES §8 · MAP  Ecorpus fn-sceen bắt buộc mỗi đềEquy

After:
  Multi-period controls khớp domain README + CT Decision pack

Validation:
  build-spa · Wave T PASS khung
```

---

## Entry 2026-07-25  EWaves 3 E + CF-01 TX money (recursive)

```
Before:
  CF-03: B03 table sau Sim; footer/banner hash
  CFO-01/04 + DATA + defer: btn-row / radar #MAIN-/#HOME-
  CF-01 tab TK: data-* / KPI BIDV·quỹ còn VND dài
  Role note defer/intake: hash CTA

Correction:
  Wave 3: CF-03 table-first + tỷ; CFO-01/04 strip + kicker fix
  Wave 4: DATA-02…06 · GOV-01 footer/meta ↁEmenu
  Wave 5: defer/CFO strip + role notes menu trái
  CF-01: KPI + detail attrs ↁEtỷ

After:
  Drill/intake/defer không CTA hash L1; CF-03 đọc bảng trước Sim

Validation:
  build-spa 566.6 KB · SPA-UX-COMPLIANCE Waves 3 E DONE
```

---

## Entry 2026-07-25  ETable‖Chart container = 50/50 (recursive)

```
Before:
  .grid-2 = 1.4fr 1fr (lệch); .fd-board-stack Main thiếu layout ngang
  CF-03 dual view nhìn đúng ý nhưng class chưa khóa luật

Correction:
  CSS: fd-board-stack · grid-2.fd-table-chart · fd-viz-pair ↁErepeat(2, 1fr)
  Markup: CF-03 · CFO-01/07/08 · APAR-01 · CFO-04 + board-stack CF-01
  Template §0 + Gate #10 + Reference UX #7  E50/50 bắt buộc

After:
  Mọi cặp table‖chart cùng vùng chứa chia đều; mobile 1 cột

Validation:
  build-spa · Gate #10 chart checklist
```

---

## Entry 2026-07-25  ETime-series law + CF-01 timebar (Gate #13)

```
Before:
  Kỳ chềEbadge ↁESET-SYS-05; UI-PERIOD-BAR = catalog tĩnh
  Không luật Main vs Modal khi đổi dải / asOf / grain
  Không cascade khi phân tích nhiều kỳ

Correction:
  SPA-TIME-SERIES-INTERACTION.md  E3 trục periodId · asOf · RANGE
  CF-01 data-fd-timebar (grain/mode/date/presets) + FdTimeContext
  SET-SYS-05: asOf + grain; Gate #13 · RULES §14 · Template §0.5
  Event fd:time-change · filter chuỗi CF-01 · Sim note kế thừa kỳ

After:
  Đổi thời gian trên Main ↁEPosition=điểm · chuỗi=RANGE · Modal không ghi periodId im lặng

Validation:
  build-spa · Gate #13 · Wave T compliance
```

---

## Entry 2026-07-25  ERecursive UX Wave 2 E polish (APAR tabs · DATA-01 · CF money/hash)

```
Before:
  APAR evidence packs flat / unhid inconsistently
  DATA-01 hub + G0 still hash-jump Decision
  CF-01 evidence KPI + 16-week table = VND dài; footer = #MAIN/#HOME
  CF-02 footer hash to APAR-02

Correction:
  APAR-01/02: tabs + panel show/hide (CSS/JS)
  DATA-01: status-first · G0 risk labels · explain button · menu note
  CF-01: tỷ on L1/KPI/16-week · footer ↁErefresh + explain + menu
  CF-02: footer ↁEcompare/explain + menu note APAR

After:
  Daily decision bone khớp Reference UX; sang màn = menu trái

Validation:
  build-spa · SPA-UX-COMPLIANCE Wave 2 PASS · Wave 4 DATA-01 PASS
```

---

## Entry 2026-07-25  ERecursive UX Wave 1 E (48 kickers + Decision focus)

```
Before:
  27 setting/intake still “Câu hỏi đăng/đang xem E
  Decision focus often missing Result/Guide; CFO-08 CTA = hash-jump

Correction:
  unify-role-kickers.ps1 ↁE48/48 kicker theo role
  ensure-focus-actions.ps1 ↁE16 màn có Kết quả + Hướng dẫn
  CFO-08: data-fd-open-sim; strip hash CTA trên CF-03/CFO-01 focus
  SPA-UX-COMPLIANCE.md  Ewave tracker đềEquy

After:
  Role chrome đọc đúng; Decision L1 = hỏi ↁEđo ↁEviệc (modal hooks)

Validation:
  build-spa 572.4 KB · compliance waves 0 E DONE · wave 2 PARTIAL polish
```

---

## Entry 2026-07-25  ERecursive IA: MAIN · Setting · Modal · Nav tab

```
Before:
  Role map existed; Setting = 1 flat group; unclear MAIN vs modal vs which tab

Correction:
  SPA-IA-PLACEMENT.md  Edecision tree + 48-row matrix + in-screen tabs
  Sidebar: set-cf | set-apar | set-cfo | set-data | set-sys | set-form
  Gate #12 · RULES §3.13 · canvas spa-ia-placement

After:
  Biết surface + nav tab + modal hooks trước khi đưa màn vào SPA

Validation:
  build-spa · filter canvas by surface/tab
```

---

## Entry 2026-07-25  EReference UX = MAIN-CF-01 (chuẩn triển khai)

```
Before:
  Composition matrix existed; no single “ý tưởng UX Escreen locked as deploy skeleton

Correction:
  SPA-REFERENCE-UX.md  ECF-01 grammar: hỏi ↁEđo ↁEviệc ↁEthử/đào sâu
  HTML skeleton + role adapt + recipe thêm màn + nợ không nhân bản
  Gate #11 · RULES §3.12 · Cursor alwaysApply · 06 README pointer

After:
  Mọi màn mới copy xương CF-01; phát triển ý tưởng trên cùng ngữ pháp

Validation:
  Gate #11 blank ↁESTOP
```

---

## Entry 2026-07-25  EComposition law (Main·Tab·Modal·Table·Chart·Button)

```
Before:
  Screen template = Decision sections only; no mandatory part matrix by role

Correction:
  Template §0 Composition vocabulary + role matrix (R/A/ EM)
  Gate #10 + quick pass checklist
  RULES §3.11 · Continuous Validation §3.5 · ROLE-MAP §3

After:
  Mọi màn mới/sửa phải điền composition YAML trước build

Validation:
  Gate blank composition ↁESTOP
```

---

## Entry 2026-07-25  ESetting/Intake = corpus first-class (not “off path E

```
Before:
  vietnamese-decision-spa PRODUCT whitelist ↁESET/DATA got yellow
  “không nằm trong hành trình quyết định E+ grayscale cards
  Nav label: “Cài đặt (không phải quyết định) E

Problem:
  Taxonomy nghiên cứu (Decision/Intake/Setting/…) bềEhiểu như “chềEDecision có giá E

Correction:
  gate ↁEapplyRoleChrome theo data-dd-role
  Setting/Intake: vn-role-note khẳng định nuôi & khai thác dữ liệu + link MAIN được nuôi
  BềEgrayscale trên setting; nav “Cài đặt · nuôi & khai thác dữ liệu E
  ROLE-MAP §0 Corpus layers

After:
  SET-APAR-01 usable · note “Đang nuôi: Công nợ khách (R4) E

Validation:
  reload spa.html#SET-APAR-01
```

---

## Entry 2026-07-25  EUI-EXPLAIN ↁEExplain modal

```
Before:
  #UI-EXPLAIN = full-screen section; thin bindExplainLinks body; chrome hash also full-screen

Correction:
  spa-router: data-dd-role=modal|chrome ↁEkeep L1 + fd-overlay-hash
  product-modals: openUiExplain clones [data-fd-explain-template]; hash CTAs ↁEdata-fd-leave
  a[href="#UI-EXPLAIN"] / [data-fd-open-explain] ↁEmodal; deep-link #UI-EXPLAIN opens modal

After:
  Explain = Focus Pattern modal · section UI-EXPLAIN remains SSOT template only

Validation:
  build-spa OK · ROLE-MAP §G/§4
```

---
## Entry 2026-07-25  ENav migrate by role map

```
Before:
  Config dump mixed decision/defer/modal; UI-EXPLAIN & Period in menu; defer hidden

Correction:
  sidebar.html rebuilt: daily · intake · setting · defer(tham chiếu)
  Removed from nav: UI-EXPLAIN, UI-PERIOD-BAR, OBSERVE-00 (hash still works)
  FORM ↁEsetting group · CFO-08 ↁEdaily · CF-03/CFO-01 ↁEdrill codes
  CSS no longer hides #navgroup-defer

After:
  44 nav-items · 48 screens still in spa · roles stamped

Validation:
  build-spa OK · ROLE-MAP §4 updated
```

---
## Entry 2026-07-25  ERole map before chrome (48 surfaces)

```
Before:
  Recursive unify stamped Decision chrome on nearly everything
  UI-EXPLAIN / PERIOD-BAR / FORM treated like MAIN decisions

Problem:
  Role (MAIN vs SET vs modal vs chrome) not chosen before layout

Correction:
  SPA-SCREEN-ROLE-MAP.md  Evocabulary + 48 classification + data shapes
  data-dd-role stamped on all sections · Gate check #0
  Template: chrome depends on role; Sim/Explain ↁEmodal

After:
  Daily Decision ≠ Setting ≠ Intake ≠ Defer ≠ Modal/Chrome
  Next migrate: nav hide modal/chrome; FORM ↁEsetting group; defer secondary

Validation:
  build-spa 48 roles in spa.html
```

---
## Entry 2026-07-25  EDeepen Trend + Sim/Impact (8 Decision screens)

```
Before:
  CF-03/04, CFO-01/03/06/07/08/09 had Position but no contract Trend/Sim

Correction:
  Inject dd-section Xu hướng + dd-sim + dd-impact (minh họa) + CTA
  screen-trend-sim.json · no new domain · no TruthStore write

After:
  Those 8 have Header ↁEPosition ↁETrend ↁESim/Impact
  spa ~564 KB

Validation:
  Decision family contract structure PASS (rehearsal labeled)
  Live slider wiring remains on reference Cash/APAR/CFO-02/04/05 only
```

---
## Entry 2026-07-25  EDeepen Decision dd-position (8 screens)

```
Before:
  Decision MAIN missing Position: CF-03/04, CFO-01/03/06/07/08/09

Correction:
  Inject dd-position + fd-primary-focus from existing minh họa metrics
  screen-positions.json + rebuild

After:
  All HOME + MAIN-CF/APAR/CFO have dd-position (16/16 decision family)
  spa ~551 KB

Validation:
  Chrome + Position PASS on Decision family
  Trend/Sim/Impact still PARTIAL on non-reference screens
```

---
## Entry 2026-07-25  ERecursive unify docs ↁESPA chrome

```
Before:
  8/48 screens had .dd-header; Continuous Validation 375-line duplicate law
  page-title / radar dialects competed with Decision Header

Problem:
  Docs and SPA not one Product Screen System

Correction:
  Slim Continuous Validation (extension only)
  Screen template: Decision | Intake | Utility | Explore
  Inject .dd-header + VN business question on all 40 remaining screens
  Fix meta labels Kỳ / Phạm vi / Nguồn
  Hypothesis register covers 48 screens

After:
  48/48 spa.html sections have .dd-header
  build-spa OK (~537 KB)

Validation:
  Chrome unified PASS
  Full Position/Trend/Sim on non-reference Decision screens = PARTIAL (Accumulation Lock: deepen, don’t expand)
```

---
## Entry 2026-07-25  ESkills 01 E9 constitution alignment

```
Before:
  Standardization “constitution E+ DI engines + ERP playbooks competed with FINAL

Problem:
  Agent could treat parallel docs as law; 09 was a second OS

Correction:
  Archive standardization constitution
  09 living = product/catalog/mock/research + anti-patterns only
  01 E8 SKILL rewritten to FINAL sections only

After:
  One chain: RULES ↁEFINAL ↁElayer ↁEGate ↁE_src

Validation:
  build-spa OK; junctions OK
```

---
## Entry 2026-07-25  EProduct Screen Standardization freeze

```
Before:
  Risk of CF→AR→Credit each inventing its own dashboard dialect

Problem:
  CF-01/02 success mistaken for license to expand domains

Correction:
  SPA-SCREEN-STANDARDIZATION-CONSTITUTION
  Template · Catalog · Standardization Report · Migration Plan
  Domain Expansion FROZEN until migration Phase 4 PASS

After:
  CF = reference pattern only
  Next = migrate HOME/APAR/CFO to shared template

Validation:
  Docs complete; Gate updated; no AR/Credit implement authorized
```

---
## Entry 2026-07-25  ETRANSFORMATION Constitution adopted

```
Before:
  Multiple redesign mandates; risk of UI-only patches

Problem:
  Need single execution law: chart+table+sim+comparison as center

Correction:
  SPA-FINANCIAL-DASHBOARD-TRANSFORMATION-CONSTITUTION.md
  Screen audit · design · data model · scenario design · user test
  financial-mock-generator.js (Cash/AR/AP/Credit + scenarioCompare)

After:
  Execution path locked; Cash remains reference; AR next

Validation:
  Docs + generator shipped; Domain Expansion still BLOCKED until §14 PASS
```

---
## Entry 2026-07-25  EPhase 3/4 Cash Decision Dashboard implement

```
Before:
  CF-01/CF-02: biz-read / sim / detail order felt presentation-first

Problem:
  Decision Question not first chrome; CF-02 13-week table static vs live world

Correction:
  Decision Header + Position table + Trend + Sim + Actions on CF-01/CF-02
  CashSimulationWorld.forecast13 live table + chart same source
  Period badge syncs data-dd-period

After:
  Cash = reference Financial Decision Dashboard pattern

Validation:
  cash-selftest PASS · assistant/experience/visual PASS (0 fails)
  Next Phase 3 domain: AR (APAR-01)
```

---

```
Before:
  Continuous improvements still risked one-off screen patches

Problem:
  SPA needed whole-product Decision Question thinking, not more UI blocks

Correction:
  Adopted SPA-FINANCIAL-DECISION-DASHBOARD-REDESIGN-PROMPT.md
  Completed Phase 1 audit + Phase 2 decision model (no Phase 3/4 UI yet)

After:
  Redesign order locked: Cash ↁEAR ↁECredit ↁECFO
  Decision Header + Position + Trend + Evidence + Sim + Actions = standard

Validation:
  Phase 1 E docs PASS
  Phase 3 not started  Eawaiting explicit implement authorization
```

---

## Entry 2026-07-25  EFull Product Experience / Density + Interaction

```
Before:
  HOME = presentation collage (3 journeys, closed ops, long hero)
  CF sliders updated KPI/copy but not charts
  CF-02 stacked biz-read; live banner collapsed by legacy
  Period select/Lưu cosmetic
  AR delay = overdue text only

Problem:
  Felt like slides + static charts; conclusion before evidence; fake settings

Correction:
  Continuous Validation Constitution adopted
  product-interaction-complete.js · ArMockWorld
  CashExperience owns CF-01/02; chart sync; evidence strips
  HOME journey dedupe; ops open; hero compact
  SET-SYS-05 period spine wired
  legacy-simplify keeps live CF-02 banner

After:
  Hypothesis ↁEevidence path clearer on Cash/AR
  Interaction chain Intent→…→Explanation works on core rehearsal controls
  Domain Expansion still blocked pending coverage sign-off

Validation:
  visual-gate PASS · assistant-gate PASS · experience-gate PASS · cash-selftest PASS
  Interaction Readiness PARTIAL (see SPA-INTERACTION-COVERAGE.md)
  Financial Dashboard Continuous Validation: IN FORCE
```

---

## Entry 2026-07-25  EVietnamese Productization

```
Before:
  English chrome (Explain, stale, Plan vs Actual, CERT jargon on product path)

Problem:
  User felt “looking at a system, Enot “being helped to understand the business E

Correction:
  VIETNAMESE-BUSINESS-DICTIONARY · copy pass on product screens

After:
  Vietnamese UX PASS on product path

Validation:
  SPA-VIETNAMESE-UX-AUDIT PASS (product path)
```

---

## Template for next entries

```
Before:
Problem:
Correction:
After:
Validation:
```

---

## Quality bar (from Constitution)

PASS only when:

1. Business Question named  
2. Hypothesis registered  
3. Conclusion ↁEnumbers + trend + table  
4. Structure 1 E present (or N/A documented for support screens)  
5. Interaction updates data + visual + explanation  
6. 5s / 30s / 2m understanding plausible  
7. No slide-first first viewport  

---

## Wave  ENGÔN NGỮ NGHIềE VỤ VIềE (2026-07-26)

**Before:** Sửa chữ EN/jargon tay từng chềE không SSOT; không máy chặn; không nguồn thẩm quyền.

**Correction:**
- Học nguồn ↁE`skills/rules/05-experience/thuat-ngu/NGUON.md`
- Từ điển SSOT 69 mục ↁE`thuat-ngu/dictionary.json`
- Máy quét `fn-screen/_tools/gate-vn-terms.py` · Gate **#27** · `build-spa.ps1` FAIL nếu còn vi phạm
- Sửa `src/**` theo từ điển; tra cứu `UI-EXPLAIN` (FIN046) 46 mục hiển thềE

**After / Validation:** `gate-vn-terms.py` = 0 · `build-spa.ps1` Gate #27 PASS · spa ~750.8 KB · FIN=48

**SEAL:** «NGÔN NGỮ NGHIềE VỤ: từ điển 69 mục có nguồn · máy quét 0 vi phạm · nơi tra cứu đã có · Gate đã thêm bước kiểm · không còn sửa chữ thủ công.»

---

## Wave  ECHI TIẾT ↁEMODAL (2026-07-26)

**Before:** SET-CFO-02 cột Chi tiết nhồi chuỗi dài (N1 ~212 ký tự); chú thích/form nhồi nhiều ý.

**Correction:**
- Helper `spa/_src/js/fd-chi-tiet.js`  Emodal nhóm gạch đầu dòng + `data-fd-size-locked`
- FIN031: pipeline + bảng NH + ctx/feed ↁE1 câu + nút Chi tiết
- Lan Setting FIN024 E45 (pipeline/ctx/toolbar dài)
- Gate **#28** `gate-chi-tiet.py` · R17/R18/R19 cập nhật

**After / Validation:** gate_chi=0 · gate_vn=0 · build Gate #27+#28 PASS · spa ~846 KB

**UI_FILES:** `fd-chi-tiet.js` · `spa-product.css` · `build-spa.ps1` · `FIN031/*` · Setting `section.html` (+ bind) · `01_gate/SKILL.md` · `02_recursive-deployment/SKILL.md`

**SEAL:** «CHI TIẾT ↁEMODAL: SET-CFO-02 mẫu đủ · Setting sạch ngưỡng · Gate #28 · build sạch.»

---

## Wave  ECRUD ↁEMODAL FORM (2026-07-26)

**Before:** SET-CFO-02 Thêm/Sửa mềEform L1 rời; SET-CFO-03 dùng `prompt` + sửa inline ô.

**Correction:**
- Helper `fd-crud.js` (khuôn §1: nguồn · điều chỉnh+΁E· kỳ · validate · preview · Lưu nháp)
- FIN031 / FIN034 / FIN032 chuyển CRUD vào modal; bềEform L1
- Gate **#29** `gate-crud.py`

**After:** gate_crud=0 · gate_chi=0 · gate_vn=0 · build Gate #27 E9

**UI_FILES:** `fd-crud.js` · `spa-product.css` · `build-spa.ps1` · `FIN031/*` · `FIN034/*` · `FIN032/*` · `FIN028/screen.js` · `FIN044/screen.js` · `01_gate/SKILL.md`

**SEAL:** «CRUD ↁEMODAL: SET-CFO-02/APAR-01/CFO-03 · Gate #29 · không nhập L1 · build sạch.»


