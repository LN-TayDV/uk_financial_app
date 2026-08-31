# fn-cfo-101 — Coder Code Map (lưu đồ · input/output · ý nghĩa code)

> **Coder bắt buộc đọc trước khi sửa.** Barem: [bareme.md](../../../../framework/process/bareme.md)
> Bổ sung [workflow.md](./workflow.md) — quét nhanh → surgical fix, không phá cả màn.
>
> ⚠️ **Chưa có API thật** — mọi "API-0X" là placeholder cho VM method sẽ dùng mock data,
> KHÔNG phải endpoint BE có thể gọi. Coder Phase 2 chỉ viết `index.vue` + `*.vm.ts` với dữ liệu
> hard-code, không tạo route/@RestController nào.

---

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
  P[index.vue] --> V["cfo101.a.vm.ts — ScreenModel"]
  V --> MOCK[Mock data hard-code trong VM — dùng đúng số cross-reference BA §10]
  MOCK --> STATE[ref state theo field BA §2]
  STATE --> P
```

## Ý nghĩa khối code (dự kiến, Phase 2)

| # | Vị trí (class / method) | Input → Output | Nghiệp vụ | Sửa bug |
|---|--------------------------|----------------|-----------|---------|
| 1 | `mount()` | — → set mock field theo BA §2 | Khởi tạo dữ liệu demo | ✅ |
| 2 | action handlers (BA §2.3) | user input → cập nhật state client-side | Các nút hành động | ✅ |
| 3 | BE endpoint (BA §2.4) | — | — | 🔒 Cấm tạo |

### 🔒 Không đụng

- Bất kỳ `@RestController`/ctx module BE nào cho `cfo` — chưa tồn tại, không được tạo trong task này.

---

# Ma trận file → section

| File / class | Section |
|--------------|---------|
| `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/101/a/index.vue` | Method-01 |
| `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cfo/101/a/cfo101.a.vm.ts` | Method-01 |

---

# Checklist Coder

- [ ] Đã đọc BA + workflow.md §1.6 (xác nhận chưa có BE)
- [ ] Không tạo file Java/ctx module nào
- [ ] Không rewrite method/class ngoài scope BA
- [ ] Chỉ `.css`, không `.scss`; không tự tạo `*.prod-entry.ts`
- [ ] Golden pattern theo `view/cf/101/a/` hoặc `view/sys/101/a/`
- [ ] Số liệu mock khớp cross-reference BA §10 (không bịa độc lập)
- [ ] Test FE-only PASS (test-matrix.md)
