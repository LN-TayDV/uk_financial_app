# .claude GUIDE

> Map nhanh: "Tôi cần X" → "Đọc file này"

---

## 🔴 CẦN NGAY (Luôn đọc trước)

| Nhu cầu | File |
|----------|------|
| Bắt đầu task mới | `CLAUDE.md` |
| Sửa bug / thêm feature | `fn-router.md` → rồi dùng skill tương ứng |

---

## 🎯 SKILLS (Làm việc)

| Nhu cầu | Skill |
|----------|-------|
| Sửa màn hình Vue | `/fn-fix` → `fn-fix` skill |
| Thêm màn hình mới | `/screen` → `screen-agent` skill |
| Audit code | `/fn-audit` → `fn-audit` skill |
| Công thức tài chính | `/fn-formula` → `fn-formula` skill |

**Xem tất cả skills:** `.claude/skills/MAP.md`

---

## 📁 CẤU TRÚC .claude (DDD-aligned)

```
.claude/
│
├── screens/           # 🎯 SSOT cho màn hình (59 screens)
│   └── registry.md   # Master registry
│
├── domain/           # 🏗️ Domain model
│
├── skills/           # 🛠️ Skills cho Claude
│
├── framework/        # ⚙️ Quy trình & Standards
│
├── fn-sceen/        # 🎨 Screen Design System
│
├── research/        # 📚 Research artifacts
│
├── docs/            # 📄 Reference docs
│   ├── architecture/    # Kiến trúc
│   ├── ui-governance/   # UI rules
│   ├── ui-grammar/     # Grammar reference
│   └── IDE/            # Dev setup
│
├── fn-run/          # 🔄 FN artifacts
│
└── archive/         # ⚠️ CŨ (không đụng)
```

---

## ❓ CÂU HỎI THƯỜNG GẶP

| Câu hỏi | Trả lời |
|----------|----------|
| "Thêm màn mới" | Đọc `fn-sceen/ARCHITECTURE.md` §6, dùng `/screen` |
| "Sửa bug UI" | Dùng `/fn-fix` |
| "Công thức này ở đâu?" | Đọc `domain/` hoặc dùng `/fn-formula` |
| "Cấu trúc code?" | Đọc `fn-sceen/ARCHITECTURE.md` |
| "Quy trình test?" | Đọc `framework/README.md` |
| "Màn nào đang làm?" | Đọc `screens/registry.md` |

---

## 🚫 KHÔNG ĐỤNG

| Thư mục | Lý do |
|----------|-------|
| `archive/` | Cursor rules gốc, không còn dùng |

---

## 📝 GHI CHÚ

- `screens/` là **SSOT** cho tất cả màn hình
- `skills/` là nơi **tôi (Claude) đọc** để làm việc
- `domain/` là **source of truth** cho business logic
- `research/` là research artifacts một-lần

---

## 🆘 KHI BỊ LẠC

1. Đọc `CLAUDE.md` 
2. Đọc `fn-router.md`
3. Hoặc hỏi: "Tôi cần [mô tả] — file nào đọc?"

