# UK Viewport Review — fn-home-001 (Pulse Hub)

> **Status:** READY  
> **FN path:** `view/home/001/a/`  
> **UK twin:** スケジュールの設定 / 打刻カードの設定 (hub cards)  
> **Archetype:** D-Hub · ADR-FE-06 dashboard allowed · Priority P0  
> **Skill:** `Skill(uk-viewport-upgrade)`

## 0. Twin mapping

| | UK hub | FN home/001 |
|--|--------|-------------|
| Layout | 2–3 cột cards | `app-dashboard-layout` tiles span-4 |
| Card | Header xám đậm + title trắng; body text; CTA xám + ▲ xanh phải | Tile title + content; thiếu mũi tên UK |
| Grid phụ | Ít / không | tGrid plan trong tile |
| Branding | Header xanh Kinjiro | **Cấm port** — chỉ grammar card |

## 1. Anatomy (UK target)

```
[pg-name]
[#actions: xuất / settings nếu có]
[optional info banner mỏng]
[grid cards 3-col]
  mỗi card:
    header bar xám + title
    1–2 dòng mô tả
    footer button full-ish + green triangle right
```

## 2. Rules

- R-Hub-01 Không ép master-detail.  
- R-Hub-02 CTA = nút hàng + mũi tên (component UK style qua token FN — không copy logo).  
- R-Hub-03 ADR-FE-06 cho phép dashboard; vẫn cấm soft SaaS shadow quá mức nếu lệch UK flat card.

## 3. Gap audit

| # | UK | FN | Sev | Fix |
|---|----|----|-----|-----|
| G1 | Card header charcoal | Tile chrome khác | P0 | Restyle tile ≈ UK hub card |
| G2 | Nút + mũi tên xanh phải | Thiếu | P0 | Thêm affordance mũi tên |
| G3 | 3 cột đều | Span-4 stack dọc | P1 | Grid 3-col cho nhóm link |
| G4 | Ít KPI trong hub | Pulse/Radar nhiều block | P1 | Giữ BA nội dung; siết hierarchy 1 job/section |

## 5. Checklist PASS

- [ ] Nhìn hub UK (không logo)  
- [ ] CTA mũi tên  
- [ ] ADR-FE-06 vẫn hợp lệ  
- [ ] Screenshot

## CHANGELOG

- 2026-08-07 — READY GOLD Hub.
