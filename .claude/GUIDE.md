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
├── screens/                    # 🎯 SCREENS - SSOT cho màn hình
│   ├── registry.md           # Master registry
│   └── {screen-id}/         # Mỗi màn 1 folder
│       ├── AGENT.md         # Entry point
│       ├── SPEC.md         # Screen spec
│       └── ...
│
├── domain/                   # 🏗️ Domain model
│   ├── 00-REFERENCE-DOMAIN-DESIGN.md
│   ├── entities/
│   ├── aggregates/
│   └── services/
│
├── skills/                   # 🛠️ Skills cho Claude
│   ├── MAP.md              # Danh sách đầy đủ
│   ├── fn-fix/             # Sửa màn hình
│   ├── screen-agent/       # Thêm màn mới
│   └── ...
│
├── framework/                # ⚙️ Quy trình & Standards
│   ├── README.md           # Tổng quan
│   ├── process/           # Standard processes
│   └── quality/           # Quality standards
│
├── fn-sceen/               # 🎨 Screen Design System
│   ├── ARCHITECTURE.md    # ← ĐỌC TRƯỚC KHI THÊM MÀN
│   └── vue-ui-components/  # UI components
│
├── research/               # 📚 Research artifacts
│   ├── system_audit/
│   ├── excel/
│   └── ...
│
├── docs/                   # 📄 Reference docs
│   ├── architecture/
│   ├── ui-governance/
│   └── ui-grammar/
│
├── fn-run/                # 🔄 FN artifacts
│
└── archive/               # ⚠️ CŨ - Cursor rules gốc (không đụng)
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

