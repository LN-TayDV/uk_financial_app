# KILO PROMPTS — Finora · 20 Task

> Copy từng prompt tương ứng, paste vào Kilo, đợi xong, giao tiếp.
> Mỗi task = **1 file .md thực thi** trong `kilo-tasks/Txx-*.md`
> Repo: `C:\Users\PC\Documents\AI_project\uk_financial_app`
> Prototype: `.claude\screens\prototype` (Node 18+, package.json có sẵn)

---

## GIAI ĐOẠN 1: Foundation (5 task, ~1000 token)

### T01: VERIFY TYPE & TEST BASELINE

```
Repo: C:\Users\PC\Documents\AI_project\uk_financial_app
Workdir: .claude\screens\prototype
Thực thi: cd vào workdir rồi chạy 3 lệnh, ghi kết quả vào
  .claude\work\tasks\kilo-tasks\logs\T01.txt

Lệnh:
  1. npx vue-tsc --noEmit > logs\T01-tsc.txt 2>&1
     (đếm dòng "error TS" bằng: findstr /R "error TS" logs\T01-tsc.txt | find /c "error TS")
  2. npx vitest run > logs\T01-vitest.txt 2>&1
     (lấy dòng "Tests" từ output)
  3. npx vite build > logs\T01-build.txt 2>&1
     (lấy dòng "built in" từ output)

Ghi vào logs\T01.txt 3 dòng:
  TSC errors: <số>
  Vitest: <X passed / Y>
  Build: <built in X.XXs hoặc FAIL>

KHÔNG sửa code, KHÔNG tạo file mới.
```

### T02: DISCOVER FKB & SPEC STRUCTURE

```
Repo: .claude\screens\prototype
Viết file: .claude\work\tasks\kilo-tasks\logs\T02-fkb-discovery.txt

Nội dung file = danh sách từng dòng:
- Tất cả file .json trong src\assets\data\  (1 dòng = path, kích thước bytes)
- Tổng số entry trong metric_registry.json (dùng node -e "console.log(require('./src/assets/data/metric_registry.json').length)")
- Tổng số entry trong phase6_3_historical_data_domain.json
- Tổng số entry trong phase6_4_formula_registry.json
- Liệt kê 9 domain code xuất hiện trong metric_registry.json (regex /MTX-([A-Z]+)-/i, unique, sort)
- Liệt kê verification status duy nhất (regex "verificationStatus")
- Đếm tổng *.vue trong src\views\ (chia theo folder ACC/ORD/PFL/SEC/APA/CAS/CFN/TAX/TSX/ANL/DAT/FRM/GOV/SET/SYS/HOM/UID)

KHÔNG đọc code logic. Chỉ khảo sát cấu trúc.
```

### T03: AUDIT i18n HARDCODED STRINGS

```
Workdir: .claude\screens\prototype
Tạo: .claude\work\tasks\kilo-tasks\logs\T03-i18n-audit.txt

Dùng ripgrep (hoặc grep) trên tất cả *.vue trong src\views\:
- Pattern:  >\s*['"][A-Z][^'"]+['"]  (text trực tiếp trong template không qua t())
- Lấy 50 dòng đầu: file:line:text
- Đếm tổng occurrences
- Group theo folder (ACC: X, ORD: Y, ...)

Output mẫu:
  ACC/001/a/index.vue:42:  >'Tổng quan'<   ← 1 hit
  ...

KHÔNG tự sửa. Chỉ audit.
```

### T04: AUDIT CONSOLE.LOG / ALERT / PROMPT

```
Workdir: .claude\screens\prototype
Tạo: .claude\work\tasks\kilo-tasks\logs\T04-debug-audit.txt

Dùng grep trên src\views\**\*.vue và src\views\**\*.ts:
- console.log (count)   ← literal
- console.warn (count)
- console.error (count)
- alert( (count)
- prompt( (count)
- confirm( (count)
- confirm  (count, riêng confirm không có paren)

In 20 file đầu có console.log nhiều nhất (file:count).

KHÔNG tự sửa. Audit only.
```

### T05: AUDIT DOMAIN/REGISTRY MISMATCH

```
Workdir: .claude\screens\prototype
Tạo: .claude\work\tasks\kilo-tasks\logs\T05-mismatch-audit.txt

So sánh:
1. metric_registry.json → distinct metricId (dùng node)
2. phase6_3_historical_data_domain.json → distinct metricId referenced
3. phase6_4_formula_registry.json → relatedMetricId (có trong metric_registry?)

In 3 danh sách:
  A. metricId trong registry nhưng KHÔNG có observation nào
  B. metricId trong observation nhưng KHÔNG có trong registry (orphan)
  C. relatedMetricId trong formula trỏ tới metricId không tồn tại

KHÔNG sửa. Audit only.
```

---

## GIAI ĐOẠN 2: Data (4 task, ML)

### T06: FIX FKB STUB (8→43, 3→25)

```
Yêu cầu: T01 PASS, T02 PASS
Workdir: .claude\screens\prototype

Phát hiện từ T02: src\assets\data\metric_registry.json có 8 entries
trong khi .claude\workflows\step6\metric_registry.json có 43 entries.
Tương tự: phase6_4_formula_registry.json có 3 entries thay vì 25.

Hành động:
1. cp .claude\workflows\step6\metric_registry.json src\assets\data\
2. cp .claude\workflows\step6\phase6_4_formula_registry.json src\assets\data\

Verify bằng node:
  node -e "console.log('metric:', require('./src/assets/data/metric_registry.json').length, 'formula:', require('./src/assets/data/phase6_4_formula_registry.json').length)"

Phải in:  metric: 43 formula: 25

KHÔNG sửa JSON. KHÔNG đổi schema. CHỈ copy file.

Ghi output vào logs\T06.txt
```

### T07: EXTEND VERIFICATION STATUS TYPE

```
Yêu cầu: T06 PASS
Workdir: .claude\screens\prototype

Phát hiện từ T02/T05: FKB dùng 3 verificationStatus:
  VERIFIED, PARTIALLY_VERIFIED, DERIVED
Nhưng src\types\knowledge.ts chỉ declare:
  'VERIFIED' | 'PENDING' | 'FAILED'

Sửa file src\types\knowledge.ts:
- Tìm tất cả chỗ: verificationStatus: 'VERIFIED' | 'PENDING' | 'FAILED';
- Thay bằng:   verificationStatus: 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'DERIVED' | 'PENDING' | 'FAILED';
- Có 3 chỗ (MetricRegistryEntry, HistoricalObservation, FormulaRegistryEntry).
  Dùng replace_all.

Verify: npx vue-tsc --noEmit  (phải 0 errors)
Ghi kết quả vào logs\T07.txt
```

### T08: CATALOG 250 OBSERVATIONS BY SOURCE

```
Yêu cầu: T06 PASS
Workdir: .claude\screens\prototype

Đọc phase6_3_historical_data_domain.json (250 obs).
Group by sourceArtifact. Đếm theo từng source.

In 10 source phổ biến nhất, dạng:
  reference_data_damodaran.json: 154 obs
  industry_data.json:           96 obs
  ...

Tạo file: .claude\work\tasks\kilo-tasks\logs\T08-source-distribution.txt
Dùng node script, lưu script vào logs\T08-script.js (để tôi review lại).
```

### T09: CATALOG FORMULAS BY WORKBOOK

```
Yêu cầu: T06 PASS
Workdir: .claude\screens\prototype

Đọc phase6_4_formula_registry.json (25 formulas).
Group by sourceFile. Đếm theo từng workbook.

Tạo: .claude\work\tasks\kilo-tasks\logs\T09-workbook-distribution.txt

Output mẫu:
  wacccalc.json:    8 formulas  (WACC chain)
  cfcalc.json:      6 formulas  (FCFF chain)
  capstru.json:     4 formulas  (Capital structure)
  ...
```

---

## GIAI ĐOẠN 3: i18n Cleanup (4 task)

### T10: FIX I18N TRONG ACC VIEWS (10 file)

```
Yêu cầu: T03 PASS
Workdir: .claude\screens\prototype\src\views\acc

Từ T03, lấy top 20 hardcoded strings trong ACC folder.
Mỗi file:
1. Thêm key mới vào i18n.vi và i18n.en trong file *.vm.ts
2. Trong index.vue: thay 'hardcoded' bằng {{ t('NEW_KEY') }}
3. KHÔNG đổi ngữ nghĩa tiếng Việt/English
4. Chạy: npx vue-tsc --noEmit  → phải 0 errors

Giới hạn: tối đa 10 file, tối đa 50 thay đổi. Báo cáo diff vào logs\T10.txt.
```

### T11: FIX I18N TRONG ORD/SEC/PFL VIEWS (15 file)

```
Yêu cầu: T10 PASS
Tương tự T10, áp dụng cho ORD/, SEC/, PFL/ (3 folder investment).
Mỗi file: thêm i18n keys, thay text.
Giới hạn: 15 file, 75 thay đổi.

Verify: npx vue-tsc --noEmit  → 0 errors
```

### T12: REPLACE ALERT/PROMPT VỚI I18N

```
Yêu cầu: T04 PASS
Từ T04, lấy 20 file có nhiều alert()/prompt() nhất.
Đối với mỗi file:
- alert('msg') → gọi showAlert(t('KEY_MSG')) — giả định composable useAlert có sẵn
                NẾU composable chưa có → ghi vào log, KHÔNG tự tạo
- prompt('msg', default) → gọi showPrompt(t('KEY_MSG'), default)
                          TƯƠNG TỰ: nếu chưa có, ghi log.

KHÔNG tự tạo composable. Chỉ audit + sửa khi composable tồn tại.
Ghi list file đã sửa + file skip vào logs\T12.txt
```

### T13: REMOVE CONSOLE.LOG (giữ console.error)

```
Yêu cầu: T04 PASS
Từ T04, lấy top 30 file có nhiều console.log nhất.
Đối với mỗi file:
- console.log(...) → XÓA (debug only)
- console.warn(...) → GIỮ (semantic)
- console.error(...) → GIỮ (error reporting)

Verify: npx vitest run  (KHÔNG được giảm số test pass)
        npx vue-tsc --noEmit  (0 errors)
Ghi số lượng đã xóa vào logs\T13.txt
```

---

## GIAI ĐOẠN 4: UI Layout & Components (4 task)

### T14: APPLY LAYOUT CHUẨN TỚI 3 ORD SCREENS

```
Yêu cầu: T11 PASS
Pattern: Action Toolbar → Filter Toolbar → Data Table

Áp dụng cho 3 file:
- src/views/ord/001/a/index.vue
- src/views/ord/002/a/index.vue
- src/views/ord/002/b/index.vue

Mỗi file:
1. Đảm bảo: action toolbar (button New/Export) → filter toolbar (input + select) → table
2. KHÔNG có button Xem/Sửa/Xóa trên từng row (master theo MASTER §19)
3. Thay selector "View" bằng click row → mở detail panel/drawer
4. CSS: dùng class .ord00x tương tự pattern .dat200 (có sẵn template)

Verify: npx vue-tsc --noEmit  (0 errors)
        npx vite build        (PASS)
Ghi diff summary vào logs\T14.txt
```

### T15: APPLY LAYOUT CHUẨN TỚI 3 SEC SCREENS

```
Yêu cầu: T14 PASS
Tương tự T14, áp dụng cho SEC/001, SEC/002/a, SEC/002/b, SEC/003.
Giới hạn: 3 file (chọn 3 trong 4).
```

### T16: APPLY LAYOUT CHUẨN TỚI 3 APA SCREENS

```
Yêu cầu: T15 PASS
Tương tự T15, áp dụng cho APA/001, APA/002, APA/003.
```

### T17: ADD CHECKBOX + BULK ACTIONS TỚI ORD-001

```
Yêu cầu: T14 PASS
File: src/views/ord/001/a/index.vue

Thêm:
1. Cột checkbox đầu table (chỉ khi có cơ chế row selection)
2. Toolbar: "Select all" + "Bulk cancel" + "Bulk export"
3. State: selectedOrderIds = Set<string>
4. Khi có selection: enable bulk action buttons
5. Confirmation modal trước khi bulk cancel (dùng pattern đã có trong APA)

Verify: npx vue-tsc --noEmit  (0 errors)
        npx vitest run       (KHÔNG giảm)
Ghi screenshot path (nếu chạy được preview) vào logs\T17.txt
```

---

## GIAI ĐOẠN 5: WACC Integration & Verify (3 task)

### T18: WACC LIVE RECOMPUTE ON CFN-101

```
Yêu cầu: T06, T07, T09 PASS
File: src/views/cfn/101/a/index.vue + cfn101.vm.ts

Hiện tại CFN-101 tính WACC bằng inline formula trong vm.
Sửa: thay bằng gọi qua FKB KnowledgeProvider.

Bước:
1. Đọc KnowledgeProvider (src\services\KnowledgeProvider.ts)
2. Tìm formula FM-wacccalc-WACC-001 (WACC) và FM-wacccalc-KE-001 (Ke)
3. Trong cfn101.vm.ts: import provider, lấy formula, eval với input overrides
4. Khi user đổi Rf/ERP/Beta trong form → recompute WACC live
5. Hiển thị badge "Source: FKB formulaId = FM-..." bên cạnh kết quả

Verify:
  npx vue-tsc --noEmit  (0 errors)
  npx vitest run       (nếu có test cfn101, KHÔNG giảm)
  Mở /view/cfn/101/a trong preview, đổi Beta 1.0 → 1.5, WACC phải thay đổi

Ghi diff summary vào logs\T18.txt
```

### T19: FKB BADGES ON HOM-001 (Decision Center)

```
Yêu cầu: T18 PASS
File: src/views/hom/001/a/index.vue

HOM-001 (Trang chủ) hiện không hiển thị FKB stats.
Thêm:
- Card "FKB Status" hiển thị: 43 metrics, 25 formulas, 250 observations, 9 domains
- 4 sub-cards: Metrics | Formulas | Observations | Sources
- Mỗi card link tới DAT-200A / DAT-202A / DAT-201A
- Badge màu: VERIFIED (green) / PARTIALLY_VERIFIED (yellow) / DERIVED (gray)

Verify: npx vue-tsc --noEmit  (0 errors)
        npx vite build       (PASS)
```

### T20: FINAL VERIFICATION

```
Yêu cầu: T19 PASS

Chạy song song:
1. npx vue-tsc --noEmit  → phải 0 errors
2. npx vitest run        → phải ≥ 46 tests pass
3. npx vite build        → phải PASS
4. Mở preview tại http://localhost:5175, navigate tới:
   - /view/dat/200/a (verify 43 metrics)
   - /view/dat/201/a (verify 250 obs)
   - /view/dat/202/a (verify 25 formulas)
   - /view/cfn/101/a (verify WACC recompute)
   - /view/hom/001/a (verify FKB badges)
   Mỗi trang phải load, table có dữ liệu, filter hoạt động.

Ghi FULL output vào logs\T20.txt + paste link/screenshot từng trang.

Nếu BẤT KỲ check nào FAIL: dừng, ghi lỗi, KHÔNG tự sửa.
```

---

## Cách bắt đầu

Mở Kilo → copy prompt **T01** từ file `T01-*.md` → dán vào → đợi xong.

---

## Quy tắc bất di bất dịch

1. Mỗi task = **1 file `Txx-*.md` riêng** trong `kilo-tasks/` (đã có file T01–T05)
2. Mỗi task ghi kết quả vào `kilo-tasks/logs/Txx.txt`
3. **KHÔNG** tự sửa code ngoài task
4. **KHÔNG** tự quyết định task tiếp theo
5. **ĐÚNG** 3 lệnh verify: vue-tsc, vitest, vite build
6. Nếu FAIL → dừng, ghi traceback đầy đủ
