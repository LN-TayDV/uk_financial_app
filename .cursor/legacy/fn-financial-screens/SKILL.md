---
name: fn-financial-screens
description: >-
  Mọi việc liên quan màn hình phân tích tài chính (VN) — 2 phạm vi phân biệt bằng ĐỊNH DẠNG
  SCREEN KEY user nêu: (A) screen key kiểu Java viết thường/gạch dưới `{mod}{nnn}_{letter}`
  (vd. `frs001_a`, `fov002_b`) = 32 màn `fov/frp/frs/fst/fse` FE đã code thật dưới
  uk.fn/.../view/, dùng khi thiết kế/nối API/tra công thức pháp lý (WACC, APV, NPV,
  Altman Z', EOQ...) cho các màn đó; (B) screen key chữ hoa/gạch ngang `HOME-00`,
  `MAIN-CFO-01`, `SET-SYS-04` = bộ ~40 màn mock BA v3.2 `financial-screens/screens/`, dùng
  khi user yêu cầu "rà soát màn X", "kiểm tra SPEC vs HTML", "sửa mock rồi cho xem artifact".
  Không dùng lẫn quy trình A cho screen key dạng B hoặc ngược lại.
---

# fn-financial-screens — màn phân tích tài chính (VN): code thật + mock BA

> Gộp 2 skill cũ (`fn-financial-screens` + `financial-screens-review`) ngày 15/07/2026 —
> cùng chủ đề "màn tài chính" nhưng phục vụ 2 việc khác nhau, tách rõ thành Phần A / Phần B
> dưới đây thay vì 2 file riêng.

## Routing — xem screen key trước khi đọc bất cứ gì khác

| Định dạng screen key | Ví dụ | Đi đến |
|---|---|---|
| Viết thường/gạch dưới kiểu Java: `{mod}{nnn}_{letter}` | `frs001_a`, `fov002_b` | **Phần A** (32 màn FE thật) |
| Chữ hoa/gạch ngang: `{MODULE}-{nn}` | `HOME-00`, `MAIN-CFO-01`, `SET-SYS-04` | **Phần B** (~40 màn mock BA) |

Không rõ định dạng / user chỉ mô tả bằng lời → hỏi lại screen key cụ thể trước khi chọn phần.

---

# Phần A — 32 màn `fn` thật đã code (fov/frp/frs/fst/fse)

> **Cập nhật 15/07/2026:** toàn bộ tài liệu dự án đã hợp nhất vào `.claude/legacy/fn-sceen/`. Bộ **thiết
> kế** 32 màn `fov/frp/frs/fst/fse` mô tả dưới đây đã bị bộ mới
> [`fn-sceen/MASTER.md`](../fn-sceen/MASTER.md) (đặc tả "Decision Analytics v3.2", ~40 màn
> `HOME/DATA/GOV/CFO/TS/CF/APAR/SET-SYS` — xem Phần B) thay thế làm SSOT thiết kế chính. **Luôn đọc
> `fn-sceen/MASTER.md` trước** để biết định hướng thiết kế chung.
>
> Nhưng bộ 00-06 dưới đây (đã chuyển vào `fn-sceen/legacy-fn-financial-analysis/`) **không chỉ
> còn giá trị tham khảo cho 4 nhóm nghiệp vụ thiếu** (huy động vốn & hạn mức tín dụng theo NH
> VB-11, trần lãi vay 30% EBITDA VB-06, phòng ngừa rủi ro tỷ giá, M&A — xem `fn-sceen/MASTER.md`
> §5.3 và §12) — nó là **domain reference sống** (18 VB pháp luật đầy đủ + đối chiếu 510 công
> thức) cho **toàn bộ 32 màn FE thật đã code** dưới đây, dùng khi Coder nối API thật cho bất kỳ
> màn nào trong số đó, không riêng 4 nhóm gap. Code FE scaffold thật (32 màn dưới đây) **vẫn tồn
> tại và vẫn đúng hiện trạng** — chỉ có tài liệu thiết kế là bị thay thế, không phải code.

Skill này đóng gói bộ tài liệu thiết kế cũ ở
[`.claude/legacy/fn-sceen/legacy-fn-financial-analysis/`](../fn-sceen/legacy-fn-financial-analysis/README.md)
**và** trỏ tới code FE scaffold thật đã dựng từ bộ tài liệu đó.

> **Chỉ đọc được 1 file?** Đọc
> [`fn-sceen/MASTER.md`](../fn-sceen/MASTER.md) trước (bản hợp nhất mới nhất, toàn bộ dự án).
> Nếu cần riêng bộ cũ: [`MASTER.md`](../fn-sceen/legacy-fn-financial-analysis/MASTER.md) — bản
> tổng hợp toàn bộ luật (00), thiết kế màn Main→Setting (01-05), đối chiếu công thức catalog (06)
> của **bộ cũ**. Các file 00-06 dưới đây vẫn là SSOT chi tiết của bộ cũ.

## Trạng thái triển khai (2026-07-13)

**32 màn FE scaffold đã code** dưới `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/{mod}/`
(`fov`, `frp`, `frs`, `fst`, `fse`) — khung màn + layout (`app-page-layout`+`nts-tab-panel`
hoặc `app-form-layout`) + field mẫu theo `Skill(vue-ui-components)`. **Chưa nối API** (BE
pending theo yêu cầu) — mọi `mount()` có comment `// TODO BE`, mọi kết quả công thức là
placeholder tĩnh `"— (chờ BE)"`. `npm run uk -- sync` đã chạy, typecheck (`vue-tsc -p
build/typescript/ts-config-view.json`) sạch trên toàn bộ 32 màn.

**Đã đăng ký ProgramsManager** — cả 32 màn hiện trên header mega menu (master FN →
5 group `GROUP_FOV/FRP/FRS/FST/FSE` → 14 subgroup theo "num" → Program theo biến thể
a/b/c). Chi tiết cơ chế: [`06-program-manager-registration.md`](../fn-sceen/vue-ui-components/06-program-manager-registration.md).
`./gradlew :nts.uk.com.web:compileJava` PASS.

`fau` (Xác thực) **chưa triển khai** — ngoài phạm vi đợt scaffold này.

## Quy tắc trình bày BẮT BUỘC (Pháp lý → Màn hình)

Khi trình bày / thiết kế / sửa bất kỳ màn nào có yếu tố pháp luật, **luôn theo 2 phần đúng thứ tự**, không gộp, không đảo, không bỏ Phần 1 dù pháp lý có vẻ đơn giản:

1. **PHẦN 1 — Khung logic pháp lý.** Mỗi văn bản đủ trường: tên & số hiệu · cấp · cơ quan · ngày ban hành **và** ngày hiệu lực (khác nhau) · nội dung cốt lõi (chỉ điều khoản liên quan) · quan hệ văn bản (hướng dẫn / sửa đổi một phần / thay thế toàn bộ — phân biệt rõ) · lịch sử áp dụng (dòng thời gian) · **ảnh hưởng đến số hạng công thức nào** (không chỉ "áp dụng cho màn X"). Tham số phụ thuộc địa bàn → nêu quy tắc chuyển đổi khi địa giới đổi.
2. **PHẦN 2 — Thiết kế màn.** Màn **Main trước**, **Setting sau**. Setting phải cho chọn tham số **theo ngày hiệu lực** đã nêu ở Phần 1, không chỉ 1 giá trị tĩnh.

## Bản đồ tài liệu

| Cần gì | File |
|---|---|
| Danh sách 71 màn + registry `fn-{module}-{num}` biến thể a/b/c/d | [README.md](../fn-sceen/legacy-fn-financial-analysis/README.md) |
| PHẦN 1 — 18 văn bản pháp luật (mã VB-01…VB-18) | [00-khung-phap-ly.md](../fn-sceen/legacy-fn-financial-analysis/00-khung-phap-ly.md) |
| Tổng quan (dashboard, thông báo) | [01-nhom-tong-quan.md](../fn-sceen/legacy-fn-financial-analysis/01-nhom-tong-quan.md) |
| Báo cáo & Dòng tiền (B01/B02/B03, FCF, vốn lưu động) | [02-nhom-bao-cao-dong-tien.md](../fn-sceen/legacy-fn-financial-analysis/02-nhom-bao-cao-dong-tien.md) |
| Rủi ro & Đòn bẩy (WACC, APV, trần lãi vay, Altman) | [03-nhom-rui-ro-don-bay.md](../fn-sceen/legacy-fn-financial-analysis/03-nhom-rui-ro-don-bay.md) |
| Chiến lược (NPV, Monte Carlo, CAPM, M&A) | [04-nhom-chien-luoc.md](../fn-sceen/legacy-fn-financial-analysis/04-nhom-chien-luoc.md) |
| Cài đặt hệ thống + Xác thực | [05-cai-dat-xac-thuc.md](../fn-sceen/legacy-fn-financial-analysis/05-cai-dat-xac-thuc.md) |
| Đối chiếu 510 công thức catalog `demo/001` ↔ 32 màn (catalog #, nguồn dữ liệu, khoảng trống luật VN) | [06-doi-chieu-cong-thuc-catalog.md](../fn-sceen/legacy-fn-financial-analysis/06-doi-chieu-cong-thuc-catalog.md) |

## Quy ước biến thể màn

- `a` = màn chính (Main), nhiều tab nghiệp vụ.
- `b`/`c`/`d`(/`e`) = màn Setting cấp tham số cho công thức ở `a`.

## Nguyên tắc kỹ thuật (giữ từ tài liệu gốc)

- Tham số pháp lý (thuế suất, trần lãi vay, hạn mức) **tách khỏi công thức**, để ở Setting, có ngày hiệu lực.
- **Không mặc định thuế suất 20%** — dùng Tc theo ưu đãi ngành (VB-05).
- Phần lãi vay **vượt trần 30% EBITDA** không có lá chắn thuế (VB-06) — áp vào APV, WACC, Monte Carlo.
- Cảnh báo phá sản có **2 lớp độc lập**: Altman Z' (định lượng) + nợ quá hạn >3 tháng (pháp lý, VB-14).
- Dashboard chỉ đọc & so ngưỡng — không phải nơi đặt ngưỡng gốc (tránh 2 nguồn sự thật).

## Khi nối API thật (BE hết pending)

Code FE đã tồn tại (xem trạng thái triển khai ở trên) — đây **không còn là Phase 0
bootstrap**. Khi làm logic thật cho 1 màn cụ thể, đi qua quy trình Screen Agent còn lại:
`Skill(screen-ba)` (xác nhận scope API/field thật) → GATE user OK → `Skill(screen-coder)`
(sửa `mount()`/thay `ref` tĩnh bằng `useAjax`, xoá comment `TODO BE`) → Review → Test (xem
`CLAUDE.md` root). Screen key = `{MOD}{NNN}_{LETTER}` (vd. `FRS001_A`), file tại
`uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/{mod}/{nnn}/{letter}/`.

Trước khi chốt field API/KPI trả về, đối chiếu thêm 2 nguồn dùng chung với Phần B (không nhân bản
tài liệu riêng cho 32 màn này): [`formulas-map.md §12`](../fn-sceen/ba-prototype/catalog/formulas-map.md)
để biết `#CT` nào cùng module đã evaluate-ready nhưng màn đang nối API chưa dùng tới, và
[`00-quy-tac-bang-time-series-da-ky.md §3.2`](../fn-sceen/financial-screens/00-quy-tac-bang-time-series-da-ky.md)
để xác nhận API trả field theo đúng `periodId`/`grain` đa kỳ, không trả số "kỳ hiện tại" đơn lẻ.

---

# Phần B — ~40 màn mock BA v3.2 (`financial-screens/screens/`)

> Rút ra từ lần review `HOME-00` (15/07/2026) — mục tiêu: lần sau review màn khác trong
> 40 màn, đọc đúng 5-6 file cần thiết ngay, không dò lại toàn bộ cây `fn-sceen/`. Đây là
> **rà soát BA + sửa mock HTML**, khác hẳn Phần A (code Vue/Java thật) — không dùng phần
> này cho code thật (đó là `Skill(screen-ba)`/`Skill(screen-coder)`).

## Bước 0 — Xác định phạm vi

Hỏi/đọc thẳng screen key trước khi làm gì (vd. `MAIN-CFO-01`, `HOME-00`). **Không** làm ồ ạt
nhiều màn cùng lúc — mỗi lần 1 màn, xong mới sang màn tiếp theo (đúng yêu cầu "chia nhỏ để
đối chiếu" của user).

## Bước 0b — Khung bắt buộc (BA+CFO+ERP Designer) — luôn chạy, không rút gọn tuỳ tiện

**Mọi lần thiết kế/rà soát 1 màn cụ thể** — kể cả khi user chỉ gõ tên màn không kèm chi tiết — phải
chạy đủ [`ba-prototype/02-khung-thiet-ke-man-hinh-erp.md`](../fn-sceen/ba-prototype/02-khung-thiet-ke-man-hinh-erp.md)
(13 mục, gồm **§5c Formula Intelligence** — rà toàn thư viện `#1–510` theo module, không chỉ dùng
công thức đã có sẵn trên màn — và **§6b Time Series Analytics** — đánh giá bắt buộc 16 kỹ thuật
time-series, áp dụng có chọn lọc, không áp dụng phải ghi lý do). Nếu màn đang xét là 1 **MAIN
screen**, chạy tiếp [`03-phan-ra-he-sinh-thai-module.md`](../fn-sceen/ba-prototype/03-phan-ra-he-sinh-thai-module.md)
để đánh giá cả module xung quanh. Bước 1–6 dưới đây là **cách đọc file hiệu quả** để chạy khung đó
cho đúng màn, không phải quy trình thay thế khung 02/03.

## Bước 1 — Đọc đúng bộ file (không đọc thừa)

Cho 1 màn `{ID}` (vd. `HOME-00`), đọc theo thứ tự, dừng sớm nếu đã đủ thông tin:

| # | File | Vai trò |
|---|------|---------|
| 1 | `fn-sceen/financial-screens/screens/{ID}/SPEC.md` | **SSOT** — đọc toàn bộ, đây là nguồn đối chiếu chính |
| 2 | `fn-sceen/financial-screens/screens/{ID}/index.html` | Mock hiện tại — cái cần soi + sửa |
| 3 | `fn-sceen/financial-screens/{MODULE}/README.md` (Parent ở đầu SPEC §Liên kết — `{MODULE}` = HOME/CF/APAR/DATA/CFO/FORM/SYS/GOV/TS) | Ngữ cảnh phân hệ + ghi chú demo BA đã gộp sẵn trong cùng file, tránh hiểu sai field dùng chung |
| 4 | `fn-sceen/financial-screens/screens/_GAP-REVIEW.md` | Tra xem màn này có gap đã biết/đã Done chưa — tránh báo lại gap đã đóng |
| 5 | Chỉ khi SPEC nhắc tới 1 component dùng chung (vd. `UI-EXPLAIN`, `UI-PERIOD-BAR`) → đọc `screens/{ComponentID}/SPEC.md` để lấy đúng quy tắc/markup mẫu | Đối chiếu affordance bắt buộc |
| 6 | `fn-sceen/ba-prototype/catalog/formulas-map.md §9.2` (module tương ứng) + `fn-sceen/financial-screens/00-quy-tac-bang-time-series-da-ky.md §3.2` | Input cho §5c/§6b khung 02 — danh sách `#CT` đầy đủ theo module + bảng đánh giá 16 kỹ thuật time-series |

**Không cần đọc** (trừ khi có nghi vấn cụ thể): `MASTER.md` toàn văn, các `SPEC.md` màn khác không liên quan trực tiếp.

## Bước 2 — Checklist đối chiếu SPEC ↔ HTML (bắt lỗi thật, không phải văn phong)

Tìm 4 loại lỗi đã gặp thực tế, theo thứ tự khả năng phát hiện cao → thấp:

1. **Tông màu/class không khớp ngưỡng nghiệp vụ.** Mọi field có bảng ngưỡng kiểu "OK/WARN/
   DANGER" (thường ở SPEC §8.x) → tính tay giá trị mock đang hiển thị rơi vào ngưỡng nào, so
   với class CSS thực tế trong HTML (`kpi-ok`/`kpi-warn`/`kpi-danger` hoặc tương đương). Lệch
   là bug thật, không phải góp ý phong cách.
2. **Copy text lệch template quy định.** Nếu SPEC có 1 dòng "Copy: *"..."*" làm khuôn mẫu chuỗi
   hiển thị → so khớp **từng chữ** với text trong HTML (kể cả "Dự kiến", thì tương lai vs quá
   khứ, có/thiếu từ nối). Đây là điểm user nhấn mạnh "đến từng dấu chấm, phẩy".
3. **Badge bị viết thành text thường (hoặc ngược lại).** SPEC ghi rõ "Badge X nếu điều kiện Y"
   → trong HTML phải là `<span class="badge ...">X</span>`, không phải nối chuỗi bằng `·`/`-`.
   Soi cả trong cùng 1 file: nếu 1 chỗ khác trong chính file đó đã làm đúng (vd. alert-list),
   dùng làm bằng chứng đối chiếu.
4. **Thiếu affordance bắt buộc.** Nếu 1 component dùng chung (vd. `UI-EXPLAIN`) liệt kê rõ
   "Màn bắt buộc gắn: {ID}, ..." → grep xem `{ID}/index.html` có thật sự implement affordance
   đó chưa (vd. nút "?"). Thường bị bỏ sót vì dễ quên hơn lỗi hiển thị.

**Không** báo là "lỗi" các khác biệt chỉ do wireframe ASCII (SPEC §4) rút gọn hơn HTML thật —
wireframe luôn là bản tóm tắt, không phải spec pixel-perfect.

## Bước 3 — Quy ước UI đã xác lập trong `_shared/app-ui.css` (dùng lại, không đoán)

| Cần gì | Class / pattern |
|---|---|
| Thẻ KPI + tông màu | `.kpi.kpi-ok` / `.kpi-warn` / `.kpi-danger` — border-left màu theo `--ok`/`--warn`/`--danger` |
| Nút "?" giải thích trên KPI | `.kpi-wrap` (div bọc ngoài, `position:relative`) + `.kpi-help` (thẻ `<a>` tròn nhỏ, góc phải trên) — bắt buộc bọc `.kpi-wrap` vì `.kpi` gốc đã là `<a>`, không được lồng `<a>` trong `<a>` |
| CTA quyết định chính (hero) | `.cta-hero` (+ `.cta-critical` nếu mức critical) — chỉ dùng cho màn có đúng 1 CTA kiểu HOME, không tái dùng bừa |
| Badge trạng thái | `.badge.badge-ok` / `.badge-warn` / `.badge-muted` / `.badge-cert` |
| Danh sách cảnh báo có link | `.alert-list` |
| Banner cảnh báo dữ liệu cũ | `.banner-warn` |
| Số liệu căn cột | class `.num` (dùng `font-variant-numeric: tabular-nums` qua CSS gốc) |

File CSS dùng chung cho **toàn bộ 41 màn** — sửa gì ở đây phải additive (chỉ thêm class mới),
không sửa rule đã có, vì ảnh hưởng mọi màn khác.

## Bước 4 — Sửa file thật trong repo trước

Sửa trực tiếp `financial-screens/screens/{ID}/index.html` (+ `_shared/app-ui.css` nếu cần thêm
class mới, additive only) — đây là bản chính thức, không phải bản artifact.

## Bước 5 — Đồng bộ vào bundle chính, KHÔNG publish Artifact mới

> **Artifact Policy (bắt buộc, cập nhật 20/07/2026):** toàn dự án chỉ 1 Artifact UI đang sống —
> `_bundle/decision-analytics-bundle.html` (`https://claude.ai/code/artifact/d105eef1-d3c9-4db1-ab01-9897cb1645f6`).
> **Không tạo Artifact mới cho từng lần review 1 màn** — bản self-contained-per-screen đã dùng
> trước đây (inline CSS riêng, dark-mode riêng) **đã ngừng dùng**, thay bằng đồng bộ trực tiếp vào
> bundle rồi republish đúng URL cũ. Nguồn: [`ba-prototype/00-research-first-and-collaboration-contract.md §8`](../fn-sceen/ba-prototype/00-research-first-and-collaboration-contract.md).
> Chi tiết kỹ thuật đầy đủ + các lỗi đã gặp khi mirror: [`financial-screens/screens/README.md` §"Bundle artifact"](../fn-sceen/financial-screens/screens/README.md).

1. Trong `_bundle/decision-analytics-bundle.html`, tìm đúng
   `<section class="screen-section" id="{ID}">...</section>` khớp màn vừa sửa.
2. Trích vùng `<header class="topbar">…</main>` từ `{ID}/index.html` đã sửa (Bước 4), chuyển mọi
   `href="../OTHER-ID/index.html"` → `href="#OTHER-ID"` (bundle dùng hash routing), rồi thay thế
   đúng vùng tương ứng trong `<section>` của bundle — **không** đụng phần sidebar/theme chung của
   bundle (đã chốt, xem cảnh báo ở đầu file bundle).
3. Nếu màn có `<style>`/`<script>` riêng trong `<head>` (không phải `_shared/app-ui.css`) — copy
   `<style>` vào khối `<style>` chung của bundle (kiểm tra không trùng class với màn khác trước),
   và `<script>` phải scope theo `id` màn (không dùng `document.querySelectorAll` trần ở phạm vi
   toàn bundle).
4. Verify sau khi sửa: đếm `<section class="screen-section"` không đổi, cân bằng thẻ
   `div`/`table`/`tr`, không `id` trùng lặp, không `href="...""`  (lỗi nháy kép khi convert link).
5. `Artifact(file_path="_bundle/decision-analytics-bundle.html", url="https://claude.ai/code/artifact/d105eef1-d3c9-4db1-ab01-9897cb1645f6", ...)` —
   **luôn truyền `url` để giữ đúng link cũ**, không bỏ trống (bỏ trống sẽ tạo Artifact mới, vi phạm
   Artifact Policy). Sửa dòng "Cập nhật {ngày}" ở `.bundle-topbar` thay vì thêm banner mới.
6. Báo cho user: tóm tắt đã sửa gì trong tin nhắn trả lời (thay cho "review-strip" trong artifact
   cũ) — trích số mục SPEC.md làm căn cứ, không chỉ nói "đã tối ưu".

## Bước 6 — Báo cáo

Liệt kê đúng **những gì đã sửa và vì sao** (trích dẫn số mục SPEC làm căn cứ), không chỉ nói
"đã tối ưu". User cần thấy được lý do từng thay đổi để tự đối chiếu lại.

**Bắt buộc kèm 2 mục từ khung 02 (Bước 0b):** Formula Coverage summary (§5c) và Time-series
evaluation record (§6b) — kể cả khi kết luận là "đã đủ, không cần thêm gì" cũng phải nêu rõ, không
được bỏ qua vì "màn này không có gì mới".
