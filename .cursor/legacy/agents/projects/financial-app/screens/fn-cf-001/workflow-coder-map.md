# fn-cf-001 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md) — quét nhanh → surgical fix, không phá cả màn.
>
> ⚠️ **Chưa có API thật** — mọi "API-0X" dưới đây là placeholder cho VM method sẽ dùng mock data,
> KHÔNG phải endpoint BE có thể gọi. Coder Phase 2 chỉ viết `index.vue` + `*.vm.ts` với dữ liệu
> hard-code (pattern `fov001.a.vm.ts`), không tạo route/@RestController nào.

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
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại — không được tạo) |

---

# Method-01 — `mount()` / load mock data

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V[cf001.a.vm.ts — ScreenModel]
  V --> MOCK[Mock data hard-code trong VM]
  MOCK --> STATE[ref state: accounts, summary, transactions]
  STATE --> P
```

## Input / Output

| Tầng | Input | Output |
|------|-------|--------|
| FE (VM) | Không có — mock const trong file | `accounts[]`, `summary{}`, `transactions[]` (ref) |
| BE | 🔒 N/A — chưa tồn tại | — |

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `Cf001A.mount()` | — → set mock `accounts`/`transactions` | Khởi tạo dữ liệu demo | ✅ |
| 2 | `Cf001A.selectAccount(id)` | `accountId` → filter transactions | Đổi tab tài khoản | ✅ |
| 3 | `Cf001A.exportExcel()` | mock data hiện tại → file | Xuất Excel client-side | ✅ |
| 4 | BE endpoint `/cf/position*` | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Bất kỳ `@RestController`/ctx module BE nào cho `cf` — chưa tồn tại, không được tạo trong task này.
- `uk.fn/fn.ctx/ffr` hiện có — user đã quyết không tái sử dụng cho module CF mới.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `view/cf/001/a/index.vue` | Method-01 |
| `view/cf/001/a/cf001.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6 (xác nhận chưa có BE)
- [ ] Không tạo file Java/ctx module nào
- [ ] Không đụng `uk.fn/fn.ctx/ffr`
- [ ] Không rewrite method/class ngoài scope BA
- [ ] Test FE-only PASS (test-matrix.md)
