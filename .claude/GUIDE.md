# .claude GUIDE

> Map nhanh: "Tôi cần X" → "Đọc file này"

---

## 🔴 CẦN NGAY (Luôn đọc trước)

| Nhu cầu | File |
|----------|------|
| Bắt đầu task mới | [`CLAUDE.md`](../CLAUDE.md) (repo root) |
| Sửa bug / thêm feature | [`fn-router.md`](./fn-router.md) → rồi `uk-design` |

---

## 🎯 SKILLS (Làm việc)

> `.claude/skills/` có **đúng một** skill: **`uk-design`** — SoT cho toàn bộ UI/UX + screen design + layout + responsive + UI QA.

| Nhu cầu | Đi tới |
|----------|--------|
| Entry point | [`skills/uk-design/SKILL.md`](./skills/uk-design/SKILL.md) |
| Luật bắt buộc / cấm | [`skills/uk-design/RULES.md`](./skills/uk-design/RULES.md) |
| Sửa màn hình Vue | `/fn-fix` → `skills/uk-design/workflow/implementation.md` |
| Thêm màn hình mới | `/screen` → `skills/uk-design/workflow/discovery.md` |
| Thiết kế lại màn/group | `/fn-ui` → `skills/uk-design/workflow/design.md` |
| Audit UI (read-only) | `/fn-audit` → `skills/uk-design/qa/audit.md` |
| Nâng viewport giống UK | `skills/uk-design/responsive/viewport.md` |
| Review UI | `skills/uk-design/qa/review.md` |
| Test UI | `skills/uk-design/qa/testing.md` |
| Công thức tài chính | [`fn-formula.md`](./fn-formula.md) — **không** thuộc UI skill |

**Lịch sử hợp nhất:** [`skills/uk-design/MAP.md`](./skills/uk-design/MAP.md)

---

## 📁 CẤU TRÚC .claude

```
.claude/
│
├── skills/uk-design/   # 🛠️ Skill DUY NHẤT — UI/UX + screen + layout + responsive + QA
│
├── screens/            # 🎯 SSOT cho màn hình + registry + _MASTER_SCREEN_INDEX
│
├── rules/              # 📜 Corpus FIRDE / SPA Lane B·E (không phải UI authority)
│
├── LAW.md              # 🔴 Living UI SoT — thắng uk-design
├── fn-router.md        # Lane + slash routing
├── fn-uk-constitution.md  # Path-scoped: uk.fn/**/view/**
├── fn-be-python-ddd.md    # Path-scoped: uk.core/**, uk.fn/fn.ctx/**
├── fn-formula.md         # Công thức Python (BE)
│
└── archive/            # ⚠️ Tài liệu cũ — tra cứu, KHÔNG phải SoT
    ├── fn-sceen/       # Screen design system, vue-ui-components (U0/U1)
    ├── framework/      # Quy trình & standards
    ├── docs/           # ui-grammar, ui-governance, architecture
    ├── fn-run/         # FN artifacts (queue / done / report / VALIDATE)
    └── fn-screen/      # Lane E SPA prototype
```

---

## ❓ CÂU HỎI THƯỜNG GẶP

| Câu hỏi | Trả lời |
|----------|----------|
| "Thêm màn mới" | `uk-design/workflow/discovery.md` (Phase 0 + BA) |
| "Sửa bug UI" | `uk-design/workflow/implementation.md` |
| "Thiết kế lại màn này" | `uk-design/workflow/design.md` |
| "Công thức này ở đâu?" | [`fn-formula.md`](./fn-formula.md) |
| "Cấu trúc code / component có sẵn?" | `archive/fn-sceen/vue-ui-components/README.md` |
| "Quy trình test?" | `archive/framework/README.md` + `uk-design/qa/testing.md` |
| "Màn nào đang làm?" | [`screens/registry.md`](./screens/registry.md) |

---

## ❌ KHÔNG ĐỤNG

| Thư mục | Lý do |
|---------|-------|
| `archive/` | Tài liệu lịch sử — tra cứu, không phải SoT |

---

## 📝 GHI CHÚ

- `LAW.md` là **SoT tuyệt đối** cho routine screen edit (Lane C)
- `skills/uk-design/` là **SoT skill** cho toàn bộ UI/UX + screen design
- `screens/` là **SSOT** cho tất cả màn hình
- `rules/` là corpus Lane B/E — **không** phải UI authority
- `archive/` là reference; **không** được override LAW hay uk-design

---

## 🆘 KHI BỊ LẠC

1. Đọc [`CLAUDE.md`](../CLAUDE.md)
2. Đọc [`fn-router.md`](./fn-router.md)
3. Đọc [`skills/uk-design/SKILL.md`](./skills/uk-design/SKILL.md) — có bảng "Bạn đang cần… → mở file này"
4. Hoặc hỏi: "Tôi cần [mô tích] — file nào đọc?"
