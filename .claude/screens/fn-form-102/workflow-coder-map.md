# fn-form-102 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
> ⚠️ **Chưa có API thật** — mọi "API-0X" là placeholder cho VM method mock.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại) |

---

# Method-01 — Chọn công thức & nạp biến mặc định

```mermaid
flowchart TD
  P[index.vue] --> V["form102.a.vm.ts — ScreenModel"]
  V --> LIST["buildFormulas() — 5 công thức mẫu"]
  LIST --> STATE["ref formulas / congThucChonId"]
  STATE --> SEL["chonCongThuc(maCongThuc)"]
  SEL --> DEF["defaultValuesFor(formula) → giaTriBien"]
  DEF --> P
```

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|----------------|-----------|---------|
| 1 | `buildFormulas()` | — → `Form102Formula[]` | Seed 5 công thức mẫu (tập con `form001.a.vm.ts`) | ✅ |
| 2 | `chonCongThuc()` | `maCongThuc` → reset `giaTriBien`/`ketQuaKyVong`/`ketQuaThucTe`/`logTungBuoc`/`daChayThu`/`errorMessage` | Đổi công thức reset toàn bộ trạng thái cũ | ✅ |
| 3 | `defaultValuesFor()` | `Form102Formula` → `Record<string, number>` | Giá trị biến mặc định khớp `data002.a.vm.ts` | ✅ |

---

# Method-02 — Chạy thử & PASS/FAIL

```mermaid
flowchart TD
  BTN["Chạy thử"] --> M["chayThu()"]
  M --> CHK{"Thiếu biến?"}
  CHK -->|Có| ERR["errorMessage = 'Nhập đủ biến đầu vào.'"]
  CHK -->|Không| COMP["formula.compute(giaTriBien) → ketQuaThucTe"]
  COMP --> LOG["formula.buoc(giaTriBien, ketQua) → logTungBuoc"]
  LOG --> PF["passFail computed — so ketQuaThucTe vs ketQuaKyVong, epsilon 0.5%"]
```

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|----------------|-----------|---------|
| 4 | `chayThu()` | `giaTriBien` → `ketQuaThucTe` + `logTungBuoc` | SPEC §7 evaluate + log | ✅ |
| 5 | `passFail` computed | `ketQuaThucTe`, `ketQuaKyVong` → `'PASS' \| 'FAIL' \| null` | SPEC §8 rule 1, `EPSILON_PERCENT = 0.5` | ✅ |
| 6 | `formula.compute()` / `formula.buoc()` (trong `buildFormulas()`) | biến → kết quả/log | Phải khớp `form001.a.vm.ts` cùng mã công thức | ✅ |

---

# Method-03 — Lưu test case

```mermaid
flowchart TD
  BTN2["Lưu test case"] --> M2["luuTestCase()"]
  M2 --> CHK2{"daChayThu && passFail?"}
  CHK2 -->|Không| STOP["return — không làm gì"]
  CHK2 -->|Có| PUSH["testCases.unshift(testCase)"]
  PUSH --> DLG["getDialogService().info('Đã lưu test case.')"]
```

| # | Vị trí | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------|----------------|-----------|---------|
| 7 | `luuTestCase()` | state hiện tại → `testCases[]` (mock, local) | Persist test case regression | ✅ |
| 8 | BE endpoint (BA §2.4) | — | — | 🔒 Cấm tạo |

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/.../view/form/102/a/index.vue` | Method-01, 02, 03 |
| `uk.fn/.../view/form/102/a/form102.a.vm.ts` | Method-01, 02, 03 |
| `uk.fn/.../view/form/102/a/form102.a.style.css` | Method-01, 02, 03 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6
- [ ] Không tạo file Java/ctx module nào
- [ ] 5 công thức + `compute()`/`buoc()` khớp `form001.a.vm.ts` cùng mã công thức
- [ ] Giá trị mặc định khớp `data002.a.vm.ts PERIOD_VALUES['2026-Q2']`
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] `npm run uk -- sync` + Test FE-only PASS
