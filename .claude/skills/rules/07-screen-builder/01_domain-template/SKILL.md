---
name: rules-07-domain-template
description: >-
  07.01 — Domain Screen Template. Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 07.01 — Domain Screen Template

## Mục lục (§1…§1)

1. [Domain template](#domain-template)

## §1 Domain template

# Domain Screen Template

**Document:** `DOMAIN-SCREEN-TEMPLATE.md`  
**Path:** `skills/07-screen-builder/DOMAIN-SCREEN-TEMPLATE.md`  
**Authority:** FINAL-CONSTITUTION · Continuous Validation · RULES  
**Date:** 2026-07-25  
**Status:** Mandatory for domain **content** — presentation chrome is `07-screen-builder/SKILL.md` (SPA archive)  

Also maintain: hypotheses via [`../../08-validation/01_gate/SKILL.md`](../../08-validation/01_gate/SKILL.md) § Accumulation (Lane E)  

**Freeze:** Do not expand AR/Credit while Accumulation Lock is active.  
**Reference:** CF-01/CF-02 principles only — do not copy-paste layouts.

---

## What this is

Shared product shape for **Cash · AR · Credit · Risk · Funding** (and any new domain).

This is a **Financial Decision Dashboard** — not a KPI museum and not a consulting slide.

| Forbidden | Required |
|-----------|----------|
| PowerPoint hero conclusion only | Conclusion + numbers that create it |
| Long prose without tables/charts | Metrics → trend → detail |
| Metric wall with no question | Business question first |
| Simulation without meaning | “Bạn muốn thử điều gì?” → impact |
| Fake approval language | Labeled illustration / rehearsal |

Reconciles with Constitution §6: *decision support first*; dashboard means **evidence-backed understanding**, not data dumping.

---

## Mandatory vertical structure

Every financial analysis screen MUST present, top → bottom:

```
1. Business Question
   Mục tiêu kinh doanh của màn hình

2. Current Situation
   Tình hình hiện tại (ngắn, có số)

3. Financial Metrics
   Các chỉ số tài chính quan trọng (3–6)

4. Trend Analysis
   Xu hướng theo thời gian (chart và/hoặc chuỗi)

5. Scenario Simulation   ← nếu màn có rehearsal
   Thử thay đổi giả định (hard wall Simulation ✕→ TruthStore)

6. Evidence Detail
   Bảng / breakdown chứng minh kết luận

7. Next Action
   Hướng xem tiếp theo (câu hỏi nghiệp vụ, không mã màn)
```

Support screens (GOV chốt kỳ, Period, Facility params) may omit Trend / Simulation but MUST still answer *why this screen exists* and show the controlling data.

---

## Five questions (gate)

A screen PASS only if a Vietnamese manager can answer:

1. Doanh nghiệp đang gặp vấn đề gì?  
2. Điều gì quan trọng cần chú ý?  
3. Những số liệu nào chứng minh điều đó?  
4. Xu hướng đang thay đổi như thế nào?  
5. Nên xem xét điều gì tiếp theo?  

If only (1)(2)(5) without (3)(4) → **FAIL Financial Evidence**.

---

## Evidence rule (per conclusion)

Example conclusion: *“Dòng tiền cần theo dõi”*

Must surface nearby:

| Evidence | Example |
|----------|---------|
| Current balance | Số dư khả dụng |
| Inflows / outflows | Thu · chi kỳ gần |
| Time series | Chuỗi tuần/tháng/quý |
| Extremum | Điểm thấp / cao nhất |
| Distance to threshold | Khoảng cách tới mức an toàn |

User must see **why** the system says what it says.

---

## Copy & language

Follow `skills/05-experience/VIETNAMESE-BUSINESS-DICTIONARY.md`.  
No internal codes, state names, or developer chrome on the product path.

---

## Registration

Before shipping:

1. Register story in Visual System `registry.js`  
2. Pass Constitution Gate (`08-validation/01_gate/SKILL.md`)  
3. Pass Product Readiness checks (`SPA-PRODUCT-READINESS-TEST.md`)  
4. Pass visual / experience / assistant gates  

---

## Domain inheritance checklist

| Domain | Inherits template | Reference pattern |
|--------|-------------------|-------------------|
| Cash | Yes | MAIN-CF-01 / CF-02 |
| AR | Yes | MAIN-APAR-01 (after density fix) |
| AP | Yes | MAIN-APAR-02 |
| Credit / Covenant | Yes | MAIN-CFO-02 |
| Funding / Facility | Yes | MAIN-CFO-05 + SET-CFO-03 |
| Growth / EFN | Yes | MAIN-CFO-08 |
| Risk (future) | Yes | — after Cash PASS density |
| New domain | Yes | Do not invent alternate IA |
