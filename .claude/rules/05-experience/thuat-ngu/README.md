# Từ điển thuật ngữ nghiệp vụ (SSOT)

**Path:** `.claude/rules/05-experience/thuat-ngu/`  
**Authority:** Gate #27 · R16 · FINAL §6  
**Nguyên tắc:** Mỗi mục có nguồn Việt (pháp quy / phần mềm / NH / CTCK). Màn hình chỉ dùng `label_vi` (+ `symbol` trong ngoặc nếu cần).

## Cấu trúc

| File | Vai trò |
|------|---------|
| `dictionary.json` | Máy đọc: mã · nhãn · ký hiệu · cấm · nguồn |
| `NGUON.md` | Bảng chứng minh nguồn theo nhóm A/B |
| `README.md` | Luật dùng từ điển (file này) |

## Luật dùng

1. Thiếu mục → bổ sung JSON + nguồn trong `NGUON.md` **trước** khi đưa chữ lên màn.
2. Trên màn: `label_vi` đầy đủ; nếu thị trường quen ký hiệu → `label_vi (symbol)`.
3. Giải thích dài → `UI-EXPLAIN` / nơi tra cứu, không nhồi L1.
4. Máy quét `fn-screen/_tools/gate-vn-terms.py` fail build khi còn từ cấm trần.

## Không thuộc từ điển (được phép)

- Mã kỳ `2026-Q2` trên badge nhỏ
- Đường dẫn API trong `<code>`
- `id` / `class` / `data-*` / tên biến JS
- Tên riêng sản phẩm (MISA, Vietcombank…) khi là tên nguồn
