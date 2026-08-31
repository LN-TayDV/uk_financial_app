# fn-home-001 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md) — quét nhanh → surgical fix, không phá cả màn.
>
> ⚠️ **Chưa có API thật cho HOME** — mọi "API-0X" dưới đây là placeholder cho VM field/method dùng
> mock data tái tạo từ 5 màn nguồn đã bootstrap, KHÔNG phải endpoint BE có thể gọi. Coder chỉ viết
> `index.vue` + `home001.a.vm.ts` với dữ liệu hard-code (pattern `fov001.a.vm.ts`), không tạo
> route/@RestController nào.

---

## Cách dùng

```
1. BA user OK + file scope (chỉ FE, không BE)
2. Mở § "Method" tương ứng
3. Lưu đồ → I/O → bảng khối code (✅/⚠️/🔒)
4. Chỉ sửa ✅/⚠️ trong scope BA
5. Test FE-only PASS (test-matrix.md)
```

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression (đối chiếu 5 VM nguồn) |
| 🔒 | **Cấm đụng** — 5 file `.vm.ts` nguồn (chỉ đọc lại giá trị, không sửa) + BE thật (chưa tồn tại) |

---

# Method-01 — Nạp mock (field init `Home001A`)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[home001.a.vm.ts — ScreenModel]
  CF02[cf002.a.vm.ts] -.đọc lại giá trị.-> V
  DATA01[data001.a.vm.ts] -.đọc lại giá trị.-> V
  CFO01[cfo001.a.vm.ts] -.đọc lại giá trị.-> V
  CFO02[cfo002.a.vm.ts] -.đọc lại giá trị.-> V
  GOV01[gov001.a.vm.ts] -.đọc lại giá trị.-> V
  V --> STATE[ref: priorities, pulseCards, riskRadar, planVsActual, inputHubPacks]
  STATE --> P
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | Không có — hằng số hard-code tái tạo từ 5 VM nguồn | `priorities[]`, `pulseCards[]`, `riskRadar[]`, `planVsActual[]`, `inputHubPacks[]`, `certStatus`, `certStatusTone` (computed) |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code

| # | Vị trí (class / field) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `CFO01_ROE_HIEN_TAI`/`CFO01_ROE_DELTA_QOQ` | — → 18,5% / +0,8 đ.% | ROE Dupont kỳ hiện tại, tái tạo từ `cfo001.a.vm.ts` | ⚠️ (đối chiếu lại nếu CFO-01 đổi canonical) |
| 2 | `CFO02_Z_HIEN_TAI`/`CFO02_Z_DELTA_QOQ`/`CFO02_VUNG` | — → 2,71 / −0,03 / "Cảnh báo" | Z-Score, tái tạo từ `Z_CANONICAL` + `vungOf()` của `cfo002.a.vm.ts` | ⚠️ |
| 3 | `CFO02_DSCR_HIEN_TAI`/`CFO02_DSCR_TOI_THIEU`/`CFO02_DSCR_HEADROOM` | — → 1,42 / 1,25 / 13,6% | Covenant DSCR, tái tạo từ `cfo002.a.vm.ts` | ⚠️ |
| 4 | `CF02_DAY_THAP_NHAT`/`CF02_NGUONG_AN_TOAN`/`CF02_SO_DU_CUOI_KY`/`CF02_TUAN_CHAM_NGUONG` | — → 6,0 tỷ / 8,0 tỷ / 8,1 tỷ / "Tuần 6" | Tái tạo `runForecast()` kịch bản Cơ sở của `cf002.a.vm.ts` | ⚠️ (phải tính lại tay nếu BASE_THU/BASE_CHI đổi) |
| 5 | `DATA01_TY_LE_SAN_SANG` | — → 63% | Tái tạo `buildMatrix()`/`tyLeSanSang` của `data001.a.vm.ts` | ⚠️ |
| 6 | `GOV01_KY_HIEN_TAI`/`GOV01_CERT_STATUS` | — → '2026-Q2' / 'Nháp' | Tái tạo `buildCertifications()` của `gov001.a.vm.ts` | ⚠️ |
| 7 | `priorities`/`pulseCards`/`riskRadar`/`planVsActual`/`inputHubPacks` (ref init) | hằng số trên → object hiển thị | Gắn label/tone/targetScreenId đúng SPEC.md | ✅ |
| — | 5 file `.vm.ts` nguồn (`cf002`/`data001`/`cfo001`/`cfo002`/`gov001`) | — | — | 🔒 Cấm sửa — chỉ đọc lại giá trị |

---

# Method-02 — `goTo(screenId)` / `certStatusTone`

## Lưu đồ

```mermaid
flowchart TD
  BTN[Bấm thẻ/nút có targetScreenId] --> CHK{screenId?}
  CHK -->|undefined| STOP[No-op — nút đã disabled]
  CHK -->|có giá trị| NAV[navigateToScreenId thật]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `screenId: string \| undefined` | `navigateToScreenId(screenId)` hoặc no-op |
| BE | 🔒 N/A | — |

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 8 | `Home001A.goTo(screenId)` | `screenId` → điều hướng thật hoặc no-op | Điều hướng sang màn nguồn đã bootstrap; R4/G0 no-op | ✅ |
| 9 | `Home001A.certStatusTone` (computed) | `certStatus` → tone `up`/`warn`/`neutral` | Tone badge trạng thái chốt số | ✅ |

### 🔒 Không đụng

- 5 file `.vm.ts` nguồn: `cf/002/a/cf002.a.vm.ts`, `data/001/a/data001.a.vm.ts`,
  `cfo/001/a/cfo001.a.vm.ts`, `cfo/002/a/cfo002.a.vm.ts`, `gov/001/a/gov001.a.vm.ts` — HOME chỉ đọc
  lại giá trị, không sửa.
- Bất kỳ `@RestController`/ctx module BE nào cho `home` — chưa tồn tại, không được tạo trong task này.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/home/001/a/index.vue` | Method-01, 02 |
| `view/home/001/a/home001.a.vm.ts` | Method-01, 02 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6 (xác nhận chưa có BE riêng cho HOME)
- [ ] Không tạo file Java/ctx module nào
- [ ] Không sửa 5 file `.vm.ts` nguồn (chỉ đọc lại giá trị)
- [ ] Không rewrite method/class ngoài scope BA
- [ ] Test FE-only PASS (test-matrix.md)
