---
name: rules-08-control-grammar
description: >-
  08.03 — Control Grammar & Time-series. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 08.03 — Control Grammar & Time-series

## Mục lục (§1…§2)

1. [Control Grammar](#control-grammar)
2. [Time-series Interaction](#time-series-interaction)

## §1 Control Grammar

# SPA Control Grammar — chọn component theo nghiệp vụ

**Document:** `SPA-CONTROL-GRAMMAR.md`  
**Path:** `.claude/rules/08-validation/SPA-CONTROL-GRAMMAR.md`  
**Authority:** Recursive R18 · Time-series · Reference UX · Accumulation Lock  
**Date:** 2026-07-25  

> **Không** dump mọi control lên mọi màn. **Không** bỏ hết cho “gọn”.  
> Mỗi màn / modal: hỏi **đang lấy số gì?** → chọn **đúng family** component.

---

## 1. Câu hỏi trước khi gắn control

1. Số cần lấy là **một mốc**, **một dải**, hay **so 2 mốc**?  
2. Grain đúng domain? (W / M / Q / Y)  
3. Control này đổi **Main Position**, **chuỗi evidence**, hay chỉ **giả định Sim**?  
4. User nghiệp vụ có cần chỉnh tay không, hay **preset đủ 80%**?

Trả lời xong mới chọn component.

---

## 2. Family component (SSOT)

| Family | HTML / pattern | Dùng khi | Không dùng khi |
|--------|----------------|----------|----------------|
| **Select** | `<select>` | Tập hữu hạn: mode · kỳ Q · ngân hàng · kịch bản tên | Dải ngày liên tục |
| **Date picker** | `input type="date"` | Một ngày cắt số (`asOf`) · mốc A/B | Chọn cả khoảng (dùng range) |
| **Month picker** | `input type="month"` | Grain **M** (APAR 12M/24M) | Grain W/D |
| **Date range** | nhóm `Từ`→`Đến` **cùng hàng** (`.fd-daterange`) | RANGE tùy chỉnh sau preset | Thay thế preset khi preset đã đủ |
| **Preset chips** | `button[data-fd-time-preset]` | 80% nhu cầu domain (13W, 24M, 8Q, 5Y) | >4 preset vô nghĩa |
| **Checkbox** | `<input type="checkbox">` | Bật/tắt giả định rời (gồm CK sớm, chỉ quá hạn…) | Chọn 1 trong N (dùng select/radio) |
| **Radio / tabs** | radio hoặc `.tab` | Đúng 1 pack số / 1 kịch bản | Multi-select |
| **Range slider** | `input type="range"` | Độ lớn giả định liên tục trong **Sim modal** | Đổi kỳ app trên L1 |
| **Apply** | 1 nút **Áp dụng** | Mọi thay đổi timebar chưa commit | Auto-apply mọi keystroke |

Markup khai báo: `data-fd-controls="preset,asOf,range,mode,compare"` trên `[data-fd-timebar]`.  
Runtime ẩn control không nằm trong list (`applyControlGrammar`).

---

## 3. Ma trận theo nghiệp vụ màn (Decision)

| Màn | Lấy số gì | Controls Main | Modal |
|-----|-----------|---------------|--------|
| **CF-01** | Chuỗi tuần tiền + vị thế ngày | **preset** 4W/13W/90D · **asOf** date · **range** (tuỳ chọn, ngang) · mode ẩn (cố định RANGE) | Sim: **slider** thu/chi · không timebar đầy đủ |
| **CF-02** | Horizon 13W dự báo | giống CF-01 (preset+asOf) | Sim: **tabs** kịch bản + slider giả định |
| **CF-03** | Chuỗi năm B03 | **preset** 3Y/5Y · asOf · range năm | Sim: checkbox/slider nhẹ |
| **APAR-01/02** | Aging / DSO·DPO theo tháng | **preset** 12M/24M · **asOf** date · **range month** | Sim: slider chậm thu · checkbox nhóm KH |
| **CFO-01/02/08** | Chuỗi quý | **preset** 4Q/8Q · asOf · mode RANGE | Sim: slider covenant / ROE · không date hàng ngày |
| **SET-SYS-05** | `periodId` app | **select** kỳ · grain | — |
| **Intake / DATA** | Kỳ file | **select** / date hiệu lực | — |
| **Explain / Kết quả / Guide** | Đóng băng context | **Không** picker | Chỉ đọc |

---

## 4. Layout timebar — một khối lấy số (không form rời)

**Vị trí màn (R17):** H1 → **Vùng 1** Chức năng màn → **Vùng 2** timebar → Position → Focus.  
`ensureTopActions` chèn **sau `.dd-header`**, **trước** `[data-fd-timebar]`. Focus **không** còn hàng nút trùng.

```
[Hàng 1 — hỏi]           H1 (+ kicker role) — không meta kỳ tĩnh
[Hàng 2 — Vùng 1]        aria-label="Chức năng màn" · .fd-screen-actions.fd-top-actions · data-fd-l1=keep
                         = Sim · Số kiểm chứng · Kết quả · (utils) Hướng dẫn / Nguồn
                         HOME thêm .fd-screen-actions--nav (#home-dd-actions) — không date/preset
[Hàng 3 — Vùng 2]        aria-label="Thao tác dữ liệu" · [data-fd-timebar] / .fd-timebar__fetch
                         = Kỳ xem nhanh · Ngày tham chiếu · Khoảng thời gian · [Áp dụng] + status VN
[Hàng 4 — dữ liệu]       Position → Focus (chỉ kết luận text; __actions:empty ẩn)
```

**Cấm trộn:** Sim/Guide trong timebar · preset/date trong `.fd-screen-actions` · chèn afterend `.dd-section` · ẩn bar bằng CSS · lỗ trống H1→timebar.

**L1 cấm museum builder-note (R16):** không `.dd-note` / toolbar mô tả layout («bảng bên dưới», RANGE/FILING/G4/UI-PERIOD, «Sang màn menu trái», meta kỳ tĩnh). Ghi chú sâu → modal Nguồn/Guide/Explain.

### Catalog tên chức năng (bắt buộc trên L1)

| Internal | Tên hiển thị VN | Khi đổi → vùng dữ liệu |
|----------|-----------------|-------------------------|
| preset | **Kỳ xem nhanh** | Cửa sổ chuỗi + sync khoảng; Position / trend / evidence |
| asOf | **Ngày tham chiếu** | Số vị thế / cắt tại mốc (Position) |
| range | **Khoảng thời gian** (hoặc *Kỳ dự báo* CF-01/02 · *Chuỗi năm* CF-03) | Chuỗi bảng/chart |
| compare | **Hai mốc so sánh** | Pack A vs B |
| grain | **Đơn vị kỳ** | Grain cột chuỗi (chỉ khi lộ) |
| mode | **Cách lấy số** | SINGLE/RANGE/COMPARE (chỉ khi lộ) |
| apply | **Áp dụng** | Commit → refresh toàn màn |
| status | _(không label field)_ | Echo đang xem gì |

**Layout nhãn (hướng A):** một nhãn chức năng phía trên cụm; input range `[date] → [date]` **không** cap «Từ»/«Đến» (aria trên input).  
**Cấm:** «Từ → Đến» · «Date range» · «Preset» · «asOf» làm tên component; «Ngày tạo» trên Decision timebar.

### Luật bố trí

- Cùng **một** panel timebar — gap/padding đồng token (R22/R24). **Cấm** 2 card xám tách asOf vs range.  
- Date/month-range = **cùng hàng** trong `.fd-daterange__inputs`.  
- Áp dụng **sát** cụm control vừa chỉnh (cuối `.fd-timebar__fetch`).  
- Preset đang chọn → range **đồng bộ readonly** (`.fd-timebar__range--synced`); sửa range tay → bỏ preset.  
- Số hàng >1 chỉ khi cần (fetch + status) — **cấm** tách preset / date / Apply thành 3 vùng xa.  
- COMPARE: cặp A/B, ẩn range. SINGLE: chỉ asOf.  
- Runtime: `composeTimebarFetchBlock` + `applyControlGrammar` + ma trận §3.

---

## 5. Modal

| Modal | Component hợp lệ |
|-------|------------------|
| Sim | slider · checkbox · select kịch bản · impact table |
| Số kiểm chứng | tabs pack số · **không** thêm timebar thứ 2 |
| Guide / Kết quả / Explain | text · **không** date/preset |

### Width theo nội dung thật (R19)

Khi mở modal (đặc biệt **Số kiểm chứng**):

1. Đo **max nhu cầu** trên mọi pack / pane (table cột + chart thật) — không chỉ panel đang hiện.  
2. Bỏ qua `.fd-dead` / chart legacy (`role=presentation`).  
3. Ước `needPx` → snap size → **khóa** (`data-fd-size-locked` + height cố định).  
4. Đổi tab ngang/dọc → **không** gọi refit; nội dung cuộn trong body.

| Nhu cầu | Size | ~px |
|---------|------|-----|
| Tóm tắt / ≤3 cột, 0 chart | `sm`–`md` | 480–640 |
| 5–6 cột hoặc 1 chart thật | `lg` | 820 |
| 7–9 cột / cặp bảng–chart | `xl` | 1040 |
| ≥10 cột / board tuần | `screen` | ≤1280 |

**Cấm:** mặc định `screen` · đếm host legacy · ép width “cho to” · nhảy W×H khi đổi tab.

---

## 6. Checklist đệ quy (mỗi màn / modal)

- [ ] Đã trả lời §1 (lấy số gì)?  
- [ ] `data-fd-controls` khớp ma trận §3?  
- [ ] Không có control “cho đủ bộ” ngoài nghiệp vụ?  
- [ ] Date-range cùng hàng? Month picker nếu grain M?  
- [ ] Sim không copy nguyên timebar Main?  
- [ ] Modal width = nội dung thật (R19 §5)?

## §2 Time-series Interaction

# SPA Time-series Interaction — kỳ · date · RANGE · Main vs Modal

**Document:** `SPA-TIME-SERIES-INTERACTION.md`  
**Path:** `.claude/rules/08-validation/SPA-TIME-SERIES-INTERACTION.md`  
**Authority:** FINAL-CONSTITUTION · Reference UX · Template §0 · Focus Pattern · Accumulation Lock  
**Reference wire:** `MAIN-CF-01` (`data-fd-timebar`) · chrome catalog `UI-PERIOD-BAR` · setting `SET-SYS-05`  
**Runtime:** `_shared/simulation/product-interaction-complete.js` → `FdTimeContext` / `applyPeriod`  
**Date:** 2026-07-25  

> Khi phân tích **nhiều kỳ**, mọi màn phải dùng **cùng ngữ pháp thời gian** — không mỗi màn một kiểu chọn ngày.  
> Mục tiêu: người dùng đổi kỳ / dải / grain → biết **cái gì đổi trên Main**, **cái gì chỉ trong Modal**, và **chuỗi time-series được khai thác thế nào**.

---

## 1. Ba trục thời gian (không gộp một control)

| Trục | Ký hiệu | Nghĩa | Control chuẩn |
|------|---------|--------|----------------|
| **Kỳ neo (snapshot)** | `periodId` | Kỳ đang xem toàn app (badge topbar · `SET-SYS-05`) | Select kỳ · Quý/Tháng/Năm |
| **Ảnh số (as-of)** | `asOf` | Ngày cắt số cho aging / số dư / danh mục | `input type="date"` |
| **Dải chuỗi (RANGE)** | `from`–`to` + `grain` | Cửa sổ time-series cho chart/bảng chuỗi | Date/month range · preset |

**Luật:** Position / KPI L1 luôn neo **`periodId` + `asOf`**. Chart/bảng chuỗi neo **RANGE**. Không dùng RANGE để “giả” snapshot L1.

---

## 2. Độ hạt (grain) — chọn đúng domain

| Grain | Input | Dùng khi | Ví dụ màn |
|-------|--------|----------|-----------|
| **D** Ngày | `type="date"` · range ngày | Thanh khoản ngắn · lịch TT | CF-01/02 · APAR lịch |
| **W** Tuần | date + preset 4W/13W | Dòng tiền vận hành | CF-01/02 |
| **M** Tháng | `type="month"` · range tháng | Công nợ · CFO chuỗi | APAR · CFO |
| **Q** Quý | select `YYYY-Qn` | BCTC · ROE · Z | CFO · CF-03 · DATA-02 |
| **Y** Năm | select năm / month=`YYYY` | Filing dài | CF-03 5Y |

Preset hợp lệ phải **cùng grain** (13W ≠ 8Q). Đổi grain → reset preset + căn `from`/`to`.

---

## 3. Mode xem

| Mode | Main làm gì | Modal làm gì |
|------|-------------|--------------|
| **SINGLE** | Position = 1 kỳ / 1 as-of | Sim: “nếu đổi giả định **tại** kỳ này” |
| **RANGE** | Evidence = chuỗi; Position vẫn 1 điểm cuối dải (`to`/`asOf`) | Sim không đổi RANGE app trừ khi “Áp dụng ra Main” |
| **COMPARE** | 2 cột / Δ kỳ A vs B | Sim so kịch bản — không lẫn với so kỳ thật |
| **YOY / TTM** | Derived từ RANGE (nhãn rõ) | Chỉ giải thích — không ghi TruthStore |

---

## 4. Control placement (Main · Modal · Setting)

### 4.1 Main (L1) — `div.period-bar.fd-timebar[data-fd-timebar]`

Đặt **sau** `dd-header`, **trước** Position/primary table.

Bắt buộc tối thiểu theo role:

| Role | Trên Main |
|------|-----------|
| decision / drill | Grain + Mode + (asOf \| RANGE presets) + **Áp dụng** + status 1 dòng |
| rehearsal | Horizon giả định (slider/ngày) — **local** · không ghi `periodId` app |
| intake | Kỳ file / periodId nguồn · không giả Position |
| setting (`SET-SYS-05`) | **SSOT** `periodId` toàn app + khung so sánh (QoQ/YoY/trail) |
| defer / explore | Chỉ đọc nhãn kỳ · không control phức |

**Cấm trên L1:** 2 thanh kỳ trùng; date-picker “đẹp” không emit; hash nhảy màn khi đổi kỳ.

**Chọn component:** [`SPA-CONTROL-GRAMMAR.md`](./SPA-CONTROL-GRAMMAR.md) (R18) — `data-fd-controls` · date-range ngang · month picker khi grain M.

### 4.2 Modal

| Modal | Thời gian |
|-------|-----------|
| **Sim** | Kế thừa `periodId`/`asOf` lúc mở · control **local** (thu chậm N ngày, kéo lịch…) · Before/After theo local · **không** đổi badge topbar cho đến khi có CTA “Áp dụng kỳ ra Main” (hiếm; mặc định không có) |
| **Kết quả / Hướng dẫn** | Đóng băng context lúc mở · ghi chú “Kỳ: …” |
| **Explain** | Cùng kỳ đang xem · không picker |
| **Edit form** (setting) | Ngày hiệu lực tham số ≠ đổi `periodId` phân tích |

Mở lại Sim sau khi Main đổi kỳ → **re-bind** (event `fd:time-change`).

### 4.3 Setting · `SET-SYS-05`

- Đổi `periodId` → `sessionStorage.spa.periodId` + `applyPeriod` → mọi badge / `[data-dd-period]`.  
- **Không** = chốt số (`GOV-01`).  
- Khung so sánh (QoQ/YoY/trail) = nhãn diễn giải, không thay RANGE chi tiết trên từng màn.

---

## 5. Khi dữ liệu thay đổi — cascade

```
User đổi control
  → validate grain ↔ from/to
  → FdTimeContext.set(partial, source)
  → emit fd:time-change { periodId, grain, mode, asOf, from, to, source }
  → Main:
       · Position / focus copy  ← periodId + asOf (snapshot)
       · Chart + bảng chuỗi     ← filter/slice RANGE
       · Status 1 dòng          ← “RANGE · W · 13 tuần · as-of …”
  → Modal đang mở:
       · Sim: giữ local OR re-seed từ context mới (không silent stale)
       · Explain/Guide: banner “Kỳ đã đổi — đóng và mở lại” nếu cần
  → Không ghi TruthStore · badge Minh họa giữ nguyên
```

**Time-series exploitation (đúng thứ tự):**

1. **Đọc điểm** (Position) tại `asOf` / cuối RANGE  
2. **Đọc chuỗi** (table‖chart cùng model) trong `from`–`to`  
3. **So** (COMPARE / YoY) chỉ khi mode bật  
4. **Thử** (Sim modal) trên giả định — tường cứng vs truth

---

## 6. Markup contract (copy được)

```html
<div class="period-bar fd-timebar"
     data-fd-timebar
     data-fd-grains="W,M,D"
     data-fd-default-grain="W"
     data-fd-default-mode="RANGE">
  <label>Độ hạt
    <select data-fd-time="grain">…</select>
  </label>
  <label>Chế độ
    <select data-fd-time="mode">
      <option value="SINGLE">Ảnh tại kỳ/ngày</option>
      <option value="RANGE">Chuỗi thời gian</option>
      <option value="COMPARE">So 2 mốc</option>
    </select>
  </label>
  <label>Ảnh số (as-of)
    <input type="date" data-fd-time="asOf" />
  </label>
  <span data-fd-time-show="RANGE">
    <label>Từ<input type="date" data-fd-time="from" /></label>
    <span class="sep">→</span>
    <label>Đến<input type="date" data-fd-time="to" /></label>
  </span>
  <div class="btn-row" data-fd-time-show="RANGE">
    <button type="button" class="btn" data-fd-time-preset="4W">4 tuần</button>
    <button type="button" class="btn" data-fd-time-preset="13W">13 tuần</button>
    <button type="button" class="btn" data-fd-time-preset="90D">90 ngày</button>
  </div>
  <button type="button" class="btn btn-primary" data-fd-time-apply>Áp dụng</button>
  <p class="toolbar-note" data-fd-time-status aria-live="polite"></p>
</div>
```

Emit (minh họa):  
`{ grain:"W", mode:"RANGE", asOf:"2026-06-30", from:"2026-03-31", to:"2026-06-30", periodId:"2026-Q2" }`

---

## 7. Hợp đồng theo nhóm màn (kế thừa UI-PERIOD-BAR)

| Nhóm | Grains | Default | asOf? |
|------|--------|---------|-------|
| CF-01/02 | D W M | RANGE 13W | Ngày cắt số dư |
| APAR-01/02 | M + date | 24M + asOf | **Bắt buộc** aging · CT **#17/#19/#97** |
| CFO-01/02/04/08 | M Q | RANGE 8Q | Cuối quý · CT **#30/#399/#146…** |
| CF-03 | Y (+ filing) | 5Y / 2 cột | Filing date · CT **#4/#10** |
| DATA intake | Q/M theo file | periodId nguồn | — |
| SET-SYS-05 | Q/M | SINGLE periodId | — |

---

## 8. Corpus tư duy mỗi lần đệ quy

Trước khi thêm control / KPI / chuỗi trên SPA, **đọc nguồn** (không invent CT):

| Nguồn | Path | Dùng để |
|-------|------|---------|
| **510 công thức** | `rules/09-product-ba/catalog/formulas-map.md` | Neo `#n` trên timebar / Position / Explain |
| Domain README | `rules/10-domain/{CF,APAR,CFO,DATA,FORM}/` | Grain · asOf · bảng 24M/8Q · formula_ref |
| Mock / samples | `rules/09-product-ba/mock/` | periods[] · series thật |
| FORM pack | `rules/10-domain/FORM/README.md` | Decision pack ~40–60 vs 494 evaluate-ready |

**Luật:** màn Decision không cần 450 CT mới — **pack tận dụng** CT đã map (§2–3 formulas-map). Timebar ghi `data-fd-formula-refs`.

---

## 9. STOP / DELETE

- Date-picker không gắn cascade §5  
- RANGE đổi Position thành “trung bình dải” (cấm — Position = điểm)  
- Sim ghi `periodId` app im lặng  
- Tab dùng để đổi kỳ (đổi kỳ = timebar / SET-SYS-05)  
- Thêm lib calendar nặng khi native `date`/`month` đủ (Accumulation)  
- Bịa `#CT` không có trong formulas-map  

---

## 10. Gate & liên kết

- Gate **#13** Time-series · [`01_gate/SKILL.md`](./01_gate/SKILL.md)  
- Composition: [`07-screen-builder/SKILL.md`](../07-screen-builder/SKILL.md) §0.5  
- Reference UX: [`SPA-REFERENCE-UX.md`](./SPA-REFERENCE-UX.md) §8  
- Compliance tracker: [`SPA-UX-COMPLIANCE.md`](./SPA-UX-COMPLIANCE.md) Wave T  
- Formulas SSOT: `rules/09-product-ba/catalog/formulas-map.md`
