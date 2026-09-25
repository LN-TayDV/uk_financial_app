---
name: rules-08-skill-firde
description: >-
  08.06 — FIRDE. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 08.06 — FIRDE

## Mục lục (§1…§3)

1. [Skill](#skill)
2. [Levels](#levels)
3. [Liên kết](#liên-kết)

## §1 Skill

# FIRDE — research before UI (Lane B)

> **Router:** `.claude/fn-router.md` · **Ops:** `.claude/skills/uk-design/RULES.md`  
> User charter: `~/.claude/skills/firde/SKILL.md` (bind paths Round 2.1 → `.claude/fn-sceen` + `03_decision-spine`).  
> **Không** mặc định Lane E SPA. Vue ship = Lane C (U0+U1).

**Binds under:** `.claude/skills/uk-design/RULES.md` · `rules/01-constitution/01_final/SKILL.md`

| | |
|--|--|
| Decision spine / graph | [`../../09-product-ba/03_decision-spine/SKILL.md`](../../09-product-ba/03_decision-spine/SKILL.md) |
| Product BA index | [`../../09-product-ba/SKILL.md`](../../09-product-ba/SKILL.md) |
| Research memos (project) | `.claude/rules/09-product-ba/03_decision-spine/` |
| SPA Gate (Lane E only) | [`../01_gate/SKILL.md`](../01_gate/SKILL.md) |

**Not** a second constitution · **Not** a UI generator.

## §2 Levels

# Recursive Knowledge Expansion — Levels 1–12

Work these levels in order for the scoped **decision** (not page).  
After LEVEL 12, if a better design exists, return to LEVEL 1.

Questions below are the project’s verbatim framework.

---

# LEVEL 1 - BẢN CHẤT

```
Tại sao module này tồn tại?

Nếu module này biến mất thì ai bị ảnh hưởng?

Nó giải quyết quyết định nào?

Đây là quyết định chiến thuật hay chiến lược?

Ai là người chịu trách nhiệm cuối cùng cho quyết định này?

Người dùng thực sự muốn biết điều gì?

Người dùng đang sợ điều gì?

Điều gì khiến họ không thể ra quyết định?

Thông tin nào đang thiếu?

Thông tin nào đang dư thừa?

Nếu chỉ được giữ lại một chức năng thì đó là gì?

Giá trị kinh doanh cốt lõi của module là gì?

Module này có còn đúng sau 10 năm không?
```

---

# LEVEL 2 - KIẾN THỨC

```
Kiến thức nền của module là gì?

Nó dựa trên học thuyết nào?

Có paper nào mô tả vấn đề này?

Có tiêu chuẩn quốc tế nào?

Có ISO?

Có IFRS?

Có Basel?

Có COSO?

Có OECD?

Có IMF?

Có BIS?

Có World Bank?

Có FRED?

Có nguồn học thuật nào khác?

Có mô hình toán học nào?

Có mô hình thống kê nào?

Có heuristic nào?

Có AI nào đang giải bài toán tương tự?

Có startup nào làm tốt hơn?

Có mã nguồn mở nào?

Có bài báo nào phản biện?

Có cách tiếp cận hoàn toàn khác không?
```

---

# LEVEL 3 - NGUỒN DỮ LIỆU

```
Thông tin lấy từ đâu?

Có bao nhiêu nguồn?

Nguồn nào đáng tin nhất?

Nguồn nào cập nhật nhanh nhất?

Nguồn nào miễn phí?

Nguồn nào trả phí?

Nguồn nào có API?

Nguồn nào Open Data?

Nguồn nào có lịch sử?

Nguồn nào có realtime?

Nguồn nào bị thiên lệch?

Nguồn nào có sai số?

Có thể kết hợp nhiều nguồn không?

Có thể AI tự tổng hợp không?
```

---

# LEVEL 4 - ĐỘ TIN CẬY

```
Thông tin này đúng bao nhiêu %?

Có dữ liệu đối chứng không?

Có xác minh chéo không?

Nếu nguồn sai thì sao?

Nếu dữ liệu bị thiếu?

Nếu dữ liệu trễ?

Nếu dữ liệu bị thao túng?

Có confidence score không?

Có uncertainty không?

Có nên hiển thị mức tin cậy?

Có nên giải thích vì sao AI tin như vậy?
```

---

# LEVEL 5 - QUYẾT ĐỊNH

```
Quyết định nào được cải thiện?

Quyết định nào chưa được hỗ trợ?

Quyết định nào đang sai?

Thông tin nào làm thay đổi quyết định?

Điểm nào gây nhầm lẫn?

Có cần mô phỏng nhiều kịch bản?

Nếu chính sách thay đổi?

Nếu lãi suất thay đổi?

Nếu tỷ giá thay đổi?

Nếu ngành suy giảm?

Nếu doanh nghiệp phá sản?

Nếu chiến tranh?

Nếu thiên tai?

Nếu khủng hoảng tài chính?

Nếu AI sai?
```

---

# LEVEL 6 - NGƯỜI DÙNG

```
CEO nhìn gì đầu tiên?

CFO nhìn gì đầu tiên?

Ngân hàng nhìn gì?

Nhà đầu tư nhìn gì?

Cơ quan quản lý nhìn gì?

Nhà nghiên cứu nhìn gì?

Giảng viên nhìn gì?

Sinh viên nhìn gì?

Người mới nhìn gì?

Chuyên gia nhìn gì?

Thông tin nào nên ẩn?

Thông tin nào nên nổi bật?

Thông tin nào gây nhiễu?
```

---

# LEVEL 7 - UX

```
Trang này có quá nhiều thông tin?

Có thiếu thông tin?

Có bị trùng?

Có thể bỏ widget nào?

Có thể gộp?

Có thể chia?

Có thể dùng timeline?

Có nên dùng graph?

Có nên dùng Sankey?

Có nên dùng Knowledge Graph?

Có nên dùng Decision Tree?

Có nên dùng AI Chat?

Có nên dùng Explainable AI?

Có cần Storytelling?

Có cần Drill Down?

Có cần Drill Through?

Có cần Natural Language Query?

Có cần Voice?
```

---

# LEVEL 8 - KIẾN TRÚC

```
Module này có vi phạm SRP?

Có thể tách Domain?

Có thể gom Aggregate?

Entity nào dư?

Value Object nào thiếu?

Domain Service nào quá lớn?

Có Event?

Có CQRS?

Có Event Sourcing?

Có Rule Engine?

Có Decision Engine?

Có Knowledge Graph?

Có Ontology?

Có Vector Database?

Có cần AI Agent?

Có cần MCP?

Có cần RAG?

Có cần Semantic Search?

Có cần Cache?

Có cần Stream?
```

---

# LEVEL 9 - AI

```
AI có thể tự làm gì?

AI có thể dự đoán gì?

AI có thể giải thích gì?

AI có thể tự học gì?

AI có thể phát hiện bất thường?

AI có thể cảnh báo?

AI có thể sinh báo cáo?

AI có thể sinh dashboard?

AI có thể đề xuất KPI?

AI có thể phát hiện rủi ro?

AI có thể mô phỏng?

AI có thể tự đánh giá?

AI có thể phản biện chính mình?

AI có thể tìm bằng chứng ngược?

AI có hallucination không?

AI cần evidence thế nào?
```

---

# LEVEL 10 - VIỆT NAM

```
Module này có phù hợp Việt Nam?

Có copy Mỹ không?

Có copy Bloomberg không?

Có hiểu cơ chế điều hành Việt Nam không?

Có xét Nghị quyết?

Có xét Luật?

Có xét Thông tư?

Có xét Nghị định?

Có xét Quy hoạch?

Có xét Đầu tư công?

Có xét Room tín dụng?

Có xét NHNN?

Có xét Thuế?

Có xét Hải quan?

Có xét FDI?

Có xét Doanh nghiệp Nhà nước?

Có xét Chính sách ngành?

Có xét Địa phương?

Có xét Quy hoạch vùng?

Có xét Chuỗi cung ứng trong nước?

Có xét Chính sách xuất khẩu?

Có xét EVFTA?

Có xét CPTPP?

Có xét RCEP?

Có xét biến động địa chính trị tác động tới Việt Nam?
```

---

# LEVEL 11 - SO SÁNH TOÀN CẦU

```
Bloomberg làm gì?

FactSet làm gì?

Refinitiv làm gì?

Capital IQ làm gì?

OpenBB làm gì?

Trading Economics làm gì?

Wind làm gì?

Choice làm gì?

Điểm mạnh?

Điểm yếu?

Có thể kết hợp ý tưởng?

Có ý tưởng nào mâu thuẫn?

Có cách mới chưa ai làm?

Nếu thiết kế lại từ đầu thì sao?

Nếu dùng AI hoàn toàn thì sao?
```

---

# LEVEL 12 - TỰ PHẢN BIỆN

```
Điểm yếu lớn nhất của thiết kế hiện tại là gì?

Nếu mình là đối thủ mình sẽ chê gì?

Có đang over-engineering?

Có đang under-engineering?

Có đang copy?

Có đang thiên vị nguồn?

Có đang thiếu bằng chứng?

Có đang thiếu dữ liệu?

Có đang thiếu góc nhìn?

Có giả định nào chưa được kiểm chứng?

Có điều gì mình chưa biết?

Cần nghiên cứu thêm ở đâu?

Cần đọc thêm paper nào?

Cần xem thêm mã nguồn mở nào?

Có framework nào đáng học?

Có thuật toán nào đáng áp dụng?

Có mô hình tài chính nào còn thiếu?

Có thể thiết kế tốt hơn nữa không?

Nếu có, quay lại LEVEL 1 và tiếp tục đệ quy.
```

## §3 Liên kết

Memos/corpus: `fn-screen/research/` · Gate: [`../../01_gate/SKILL.md`](../../01_gate/SKILL.md)
