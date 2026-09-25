# Commands — router & workflow entry

> Nguồn: `fn-commands/SKILL.md` + `RULES.md` cũ + `CONSOLIDATION.md` cũ.
> Canonical rule: [`../RULES.md`](../RULES.md).

---

## 1. Router (`/fn`)

Skill này **chỉ điều hướng**. Sau khi route, đọc [`../../../LAW.md`](../../../LAW.md) rồi section đích.

| User nói | Chạy | Section |
|----------|------|---------|
| `/fn` · `/fn-fix <target>` | fix màn | [`../workflow/implementation.md`](../workflow/implementation.md) |
| `/fn-set <screen\|group>` | SET master-detail | [`../screen/form.md`](../screen/form.md) |
| `/fn-main <screen\|group>` | Main analysis | [`../screen/dashboard.md`](../screen/dashboard.md) |
| `/fn-audit <path>` | scan residual (read-only) | [`../qa/audit.md`](../qa/audit.md) |
| `/fn-ui <group>` | group reconstruct | [`../workflow/design.md`](../workflow/design.md) |
| `/screen <id>` | pipeline screen | [`../workflow/discovery.md`](../workflow/discovery.md) → design → implementation → review |
| "nâng cấp viewport" · "giống UK" | UK viewport | [`../responsive/viewport.md`](../responsive/viewport.md) |
| "review" | review | [`../workflow/review.md`](../workflow/review.md) |
| "test" | test | [`../qa/testing.md`](../qa/testing.md) |
| Công thức / WACC / catalog #1–510 | **không thuộc skill này** | `.claude/fn-formula.md` |
| FIRDE / decision graph | **không thuộc skill này** — KHÔNG ACTIVE, corpus đã archive  |
| "đệ quy" · SPA | **không thuộc skill này** | Lane E —  |

`<target>` = `view/cf/102/a` · `form/101` · `fleet` · hoặc đọc `queue.yaml`.

---

## 2. Hard rules của router

1. Default path `uk.fn/**/view/**` → **Lane C** (không SPA Gate)
2. **Không** commit trừ khi user hỏi
3. **Không** invent ontology/UI ngoài `LAW.md`; không đọc mọi tài liệu
4. Queue/resume:  (`queue.example.yaml`, `VALIDATE.md`)
5. **Không** chạy `npm run dev` trừ khi user yêu cầu

---

## 3. Lane

| Lane | Path | Skill | Sản phẩm |
|------|------|-------|----------|
| **A** Product BA | `fn-screen/MASTER.md` · `SPEC` | — | Scope, decision pack |
| **B** Research FIRDE | **KHÔNG ACTIVE** (đã archive 2026-09-25) | — | — |
| **C** Vue FE | `uk.fn/**/view/**` | **uk-design** | Màn chạy được |
| **D** Screen Agent | registry BA→coder→test | **uk-design** | Màn + test |
| **E** Archive SPA |  | — | Prototype — **không** SoT Vue |

---

## 4. Sau khi route

```text
1. Đọc LAW.md
2. Đọc section đích
3. Chạy workflow end-to-end
4. Báo cáo ngắn: screens touched · residual · validate
```

**Cấm:** đọc hết `FINAL-UI-CONSTITUTION.md` / 15 constitution /  mỗi task.
Chỉ mở **một** file khi skill chỉ định tên cụ thể.

---

## 5. Cấm chung

- `spa.html` / FIN* làm SoT UI **mới**
- Copy JSF từ [`UniversalK-UI-Design-Constitution.md`] vào `.vue` (evidence chỉ để đối chiếu, **không** copy markup)
- Gate SPA #0–29 ở Lane C/D
- Hand-edit `spa.html`
- Nhầm **P0/P1 product** với rule UI cấp M/R/O

