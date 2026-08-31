# fn-siif-001 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md) — quét nhanh → surgical fix, không phá cả màn.
>
> ⚠️ **Chưa có API thật cho SIIF** — mọi "API-0X" dưới đây là placeholder cho VM field/method dùng
> mock data port nguyên văn từ `index.html`, KHÔNG phải endpoint BE có thể gọi. Coder chỉ viết
> `index.vue` + `siif001.a.vm.ts` với dữ liệu hard-code (pattern `gov001.a.vm.ts`/`home001.a.vm.ts`),
> không tạo route/@RestController nào.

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
| ⚠️ | Sửa được — test kỹ, dễ regression (đối chiếu `index.html`) |
| 🔒 | **Cấm đụng** — mock HTML nguồn (`fn-screen/spa/MAIN-SIIF-00/index.html`, chỉ đọc lại giá trị) + BE thật (chưa tồn tại) + tạo `MAIN-SIIF-01…05`/`SET-SIIF-01` |

---

# Method-01 — Nạp mock (field init `Siif001A`)

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[siif001.a.vm.ts — ScreenModel]
  HTML[index.html — COUNTRIES/PROJECT_EMPHASIS/HORIZON_EMPHASIS/CHAIN_META] -.port nguyên văn.-> V
  V --> STATE[ref: hoSoQuocGia, hoSoLoaiDuAn, hoSoKhungThoiGian]
  STATE --> P
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | Không có — hằng số hard-code port từ `index.html` | `COUNTRIES_DATA`, `PROJECT_EMPHASIS`, `HORIZON_EMPHASIS`, `CHAIN_META`, `hoSoQuocGia`/`hoSoLoaiDuAn`/`hoSoKhungThoiGian` (ref, mặc định `ID`/`MFG`/`L`) |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code

| # | Vị trí (class / field) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `COUNTRIES_DATA` (3 nước: ID/RS/MX) | — → bottleneck 8 quý + 5 layer + chains + bit note mỗi nước | Port nguyên văn `COUNTRIES` trong `index.html` | ⚠️ (đối chiếu lại nếu mock SPA gốc đổi) |
| 2 | `PROJECT_EMPHASIS` (5 loại dự án) | loại dự án → câu ghi chú nối vào Layer 2 | Port nguyên văn | ⚠️ |
| 3 | `HORIZON_EMPHASIS` (3 khung thời gian) | khung thời gian → câu ghi chú nối vào Layer 5 | Port nguyên văn | ⚠️ |
| 4 | `CHAIN_META` (5 chain: c1/c2/c3/c4slow/c5) | chainId → icon 🔶/🔷 + label + tooltip + text | Port nguyên văn | ⚠️ |
| 5 | `hoSoQuocGia`/`hoSoLoaiDuAn`/`hoSoKhungThoiGian` (ref, mặc định ID/MFG/L) | — | Hồ sơ đang chọn — mặc định đúng SPEC §11 UAT-SIIF00-01 | ✅ |

---

# Method-02 — Computed derive khi đổi hồ sơ

## Lưu đồ

```mermaid
flowchart TD
  SEL[Đổi hoSoQuocGia/hoSoLoaiDuAn/hoSoKhungThoiGian] --> C1[bottleneckSeries computed]
  SEL --> C2[layers computed — 5 card, combineType riêng]
  SEL --> C3[activeChains computed — c.chains + luôn c5]
  SEL --> C4[bitNote computed]
  C1 --> UI[index.vue re-render tại chỗ]
  C2 --> UI
  C3 --> UI
  C4 --> UI
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `hoSoQuocGia`/`hoSoLoaiDuAn`/`hoSoKhungThoiGian` | `bottleneckSeries`, `layers[1..5]`, `activeChains[]`, `bitNote` (đều `computed`, client-side, không gọi API) |
| BE | 🔒 N/A | — |

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 6 | `bottleneckSeries` (computed) | `hoSoQuocGia` → 8 giá trị + note | Biến nút cổ chai, Time Series First (lịch sử trước hiện tại) | ✅ |
| 7 | `layers` (computed) | `hoSoQuocGia`(+`hoSoLoaiDuAn`/`hoSoKhungThoiGian` cho ghi chú L2/L5) → 5 object `{taxonomy, combineType, quantType, value, note}` | **Rule 1:** không cộng dồn thành 1 điểm tổng. **Rule 2:** Layer 4 không gắn `%`. **Rule 4:** Layer 2 ghi rõ "ước lượng chuyên gia" | ✅ — đây là phần rủi ro cao nhất, review kỹ |
| 8 | `activeChains` (computed) | `hoSoQuocGia` → danh sách chain (`c.chains` + luôn thêm `c5`), tra `CHAIN_META` | **Rule 3:** mọi chain kèm icon 🔶/🔷 + tooltip | ✅ |
| 9 | `bitNote` (computed) | `hoSoQuocGia` → text `COUNTRIES_DATA[x].bit` | Ghi chú Pháp lý (Taxonomy G — circuit breaker) | ✅ |

### 🔒 Không đụng

- `fn-screen/spa/MAIN-SIIF-00/index.html` — tài liệu mock tham khảo, chỉ đọc lại giá trị, không sửa.
- Bất kỳ `@RestController`/ctx module BE nào cho `siif` — chưa tồn tại, không được tạo trong task này.
- Không tạo file/route cho `MAIN-SIIF-01…05`/`SET-SIIF-01`.

---

# Method-03 — `goTo(screenId)`

## Lưu đồ

```mermaid
flowchart TD
  BTN[Bấm 1 trong 5 card quyết định / nút cấu hình] --> CHK{6 màn đích đã bootstrap?}
  CHK -->|Chưa — luôn đúng hiện tại| NOOP[No-op: toast hoặc disabled, không throw]
  CHK -->|Đã bootstrap sau này| NAV[navigateToScreenId thật — TODO tương lai]
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | `screenId: 'SIIF001_A'..'SIIF005_A' | 'SIIFSET001_A'` | No-op hiện tại (6 màn chưa bootstrap) |
| BE | 🔒 N/A | — |

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 10 | `Siif001A.goTo(screenId)` | `screenId` → no-op (toast "chưa dựng" hoặc console) | Điều hướng dự kiến, hiện tại luôn no-op vì 6 màn đích chưa tồn tại | ✅ |

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/siif/001/a/index.vue` | Method-01, 02, 03 |
| `view/siif/001/a/siif001.a.vm.ts` | Method-01, 02, 03 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6 (xác nhận chưa có BE riêng cho SIIF)
- [ ] Không tạo file Java/ctx module nào
- [ ] Không sửa `index.html` (chỉ đọc lại giá trị)
- [ ] Không rewrite method/class ngoài scope BA
- [ ] Implement đủ rule 1/2/3/4/5 (SPEC §8) — kiểm tra kỹ trước khi báo cáo
- [ ] Test FE-only PASS (test-matrix.md)
