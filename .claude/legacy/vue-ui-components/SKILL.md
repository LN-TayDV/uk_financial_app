---
name: vue-ui-components
description: >-
  Catalog toàn bộ Vue component & layout dùng chung của financial-app (vue-ui +
  screen-runtime) — dùng BẮT BUỘC trước khi viết bất kỳ .vue/.vm.ts nào, để tái sử dụng
  component có sẵn thay vì tạo mới. Kích hoạt khi code màn hình mới, thêm form/grid/dialog,
  chọn layout cho màn, hoặc khi cần biết "đã có component nào làm việc X chưa".
---

# vue-ui-components — redirect stub

> Đây chỉ là stub. Catalog đầy đủ (luật dùng lại, cấu trúc 2 tầng screen-layout/component,
> 7 file chi tiết, bảng tra cực nhanh) sống tại
> [`.claude/legacy/fn-sceen/vue-ui-components/README.md`](../fn-sceen/vue-ui-components/README.md)
> — **luôn bắt đầu đọc từ đó**, không lấy nội dung ở file này (chuyển từ `.claude/docs/vue-ui-components/`
> ngày 15/07/2026, xem [`fn-sceen/MASTER.md`](../fn-sceen/MASTER.md) §8).

## Tra nhanh

| Cần | Đọc |
|---|---|
| Luật dùng lại + cấu trúc 2 tầng (screen layout vs UI component) | Đầu [README.md](../fn-sceen/vue-ui-components/README.md) |
| 7 file chi tiết (layout/form/grid/dialog/composables/program-manager/dashboard) | Mục lục cùng README |
| Tra cực nhanh theo nhu cầu ("cần gì → dùng gì") | [README.md](../fn-sceen/vue-ui-components/README.md) § Bảng tra cực nhanh |
| Layout gợi ý sẵn cho từng màn `fn-*` (skill `fn-financial-screens`) | [01-screen-layouts.md](../fn-sceen/vue-ui-components/01-screen-layouts.md) § "Áp cho các màn `fn-*`" |

## Khi tài liệu lệch code thật

SSOT luôn là code, không phải tài liệu — kiểm tra `registry.ts` (`vue-ui`),
`register-screen-layouts.ts` và `financial-layout-guide.ts` (`screen-runtime`), chi tiết
đường dẫn ở cuối README trên.
