# fn-apar-101 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md) — quét nhanh → surgical fix, không phá cả màn.
>
> ⚠️ **Chưa có API thật** — mọi "API-0X" là placeholder cho VM method sẽ dùng mock data,
> KHÔNG phải endpoint BE có thể gọi.

---

## Nguyên tắc

| Ký hiệu | Ý nghĩa |
|---------|---------|
| ✅ | Sửa được nếu trong BA scope |
| ⚠️ | Sửa được — test kỹ, dễ regression |
| 🔒 | **Cấm đụng** — BE thật (chưa tồn tại — không được tạo) |

---

# Method-01 — `mount()` / load master 9 đối tác

## Lưu đồ

```mermaid
flowchart TD
  P[index.vue] --> V["apar101.a.vm.ts — ScreenModel"]
  V --> MOCK["Mock 9 đối tác (5 KH + 4 NCC, tên khớp data004.a.vm.ts)"]
  MOCK --> STATE[ref state: partners, form, activeTab]
  STATE --> P
```

## Ý nghĩa khối code

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `mount()` | — → set mock 9 đối tác | Khởi tạo dữ liệu demo | ✅ |
| 2 | `addNew()`/`editPartner()`/`savePartner()`/`deletePartner()`/`cancelEdit()` | user input → CRUD local state | CRUD master (giống `cf101.a.vm.ts`) | ✅ |
| 3 | `setTab()` | tab id → `activeTab` | Chuyển tab Hạn mức/Chuẩn aging | ✅ |
| 4 | BE endpoint (BA §2.6) | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Bất kỳ `@RestController`/ctx module BE nào cho `apar` — chưa tồn tại, không được tạo trong task này.
- Tên đối tác trong `data004.a.vm.ts` — chỉ đọc lại (giữ khớp tên), không sửa file đó.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/index.vue` | Method-01 |
| `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/apar101.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6 (xác nhận chưa có BE)
- [ ] Không tạo file Java/ctx module nào
- [ ] Không rewrite method/class ngoài scope BA
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern CRUD theo `view/cf/101/a/`
- [ ] Test FE-only PASS (test-matrix.md)
