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
| Thiết kế decision | `/firde` → `firde` skill |
| Công thức tài chính | `/fn-formula` → `fn-formula` skill |

**Xem tất cả skills:** `.claude/skills/MAP.md`

---

## 📁 CẤU TRÚC .claude

```
.claude/
│
├── docs/                    # 📚 Tài liệu tham khảo
│   ├── cbm-research/       # Research CBM/Excel
│   ├── architecture/        # Kiến trúc hệ thống
│   ├── excel-analysis/     # Phân tích Excel
│   ├── rebuild/            # Kế hoạch rebuild (CẦN CẨN THẬN - nhiều script)
│   ├── recovery/           # Matrix khôi phục
│   └── reports/            # Báo cáo đã hoàn thành
│
├── domain/                 # 🏗️ Domain model
│   ├── 00-REFERENCE-DOMAIN-DESIGN.md
│   ├── entities/
│   ├── aggregates/
│   └── ...
│
├── fn-sceen/               # 🎨 Design screens
│   ├── ARCHITECTURE.md     # ← ĐỌC TRƯỚC KHI THÊM MÀN
│   ├── MASTER.md           # SSOT thiết kế màn
│   └── vue-ui-components/  # UI components
│
├── framework/              # ⚙️ Quy trình & process
│   ├── README.md           # Tổng quan quy trình
│   ├── process/            # Standard processes
│   └── quality/            # Quality standards
│
├── skills/                 # 🛠️ Skills cho Claude
│   ├── MAP.md             # Danh sách đầy đủ
│   ├── fn-fix/            # Sửa màn hình
│   ├── screen-agent/      # Thêm màn mới
│   └── ...
│
├── projects/               # 📋 Project state
│   └── financial-app/
│       └── registry.md    # Trạng thái các màn hình
│
├── fn-run/                # 🔄 FN artifacts (queue, done)
│
├── legacy/                # ⚠️ CŨ - Không đụng trừ khi cần reference
│   └── ARCHIVE.md
│
└── archive/               # ⚠️ CŨ - Cursor rules gốc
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
| "Màn nào đang làm?" | Đọc `projects/financial-app/registry.md` |

---

## 🚫 KHÔNG ĐỤNG

| Thư mục | Lý do |
|----------|-------|
| `legacy/` | Cũ, đã thay thế bởi `fn-sceen/` và `skills/` |
| `archive/` | Cursor rules gốc, không còn dùng |
| `docs/rebuild/*.cjs` | Script một-lần, có thể lỗi |
| `docs/rebuild/_*.py` | Script một-lần |

---

## 📝 GHI CHÚ

- `docs/` chủ yếu là **research** và **reference**
- `skills/` là nơi **tôi (Claude) đọc** để làm việc
- `projects/` track **trạng thái** các màn hình
- `domain/` là **source of truth** cho business logic

---

## 🆘 KHI BỊ LẠC

1. Đọc `CLAUDE.md` 
2. Đọc `fn-router.md`
3. Hoặc hỏi: "Tôi cần [mô tả] — file nào đọc?"

