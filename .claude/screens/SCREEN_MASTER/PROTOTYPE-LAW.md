# PROTOTYPE-LAW — Quy ước UI & domain cho prototype Finora (`.claude/screens/prototype`)

> Bản nháp tối thiểu theo T12 §E-4 + §D-4. Áp dụng **chỉ** cho cây `.claude/screens/prototype`.
> `LAW.md` (`.claude/governance/LAW.md`) path-scoped `uk.fn/**/view/**` → **không auto-attach** prototype
> (T12 F-12). Các nguyên tắc dưới đây kế thừa LAW.md nơi vẫn đúng và ghi rõ điểm khác biệt.
>
> Nguyên tắc trên cùng: domain correctness > UI completeness (T12 Nguyên tắc #8).

---

## 1. Phạm vi & precedence

| Thứ tự | Nguồn | Áp dụng cho prototype |
|--------|-------|----------------------|
| 1 | Yêu cầu user phiên này | Cao nhất |
| 2 | `PROTOTYPE-LAW.md` (file này) | SSOT UI/domain cho prototype |
| 3 | `LAW.md` | Áp dụng những quy tắc UI chung còn đúng (đơn vị, chart pair, i18n, không eval) |
| 4 | `uk-design/RULES.md` | Canonical rule UI ngoài phạm vi LAW |

**Không sửa** `LAW.md`, `fn-uk-constitution.md`, `AGENTS.md`. Đề xuất thay đổi ghi vào `DECISIONS_AND_LIMITATIONS.md` để owner quyết.

---

## 2. Ranh giới domain (E-2) — VERIFIED qua SPEC.md (`Bounded Context`)

| Nhóm domain | Context prototype | Rành ranh | Nguồn |
|-------------|-------------------|-----------|-------|
| Investment Portfolio Management | `pfl`, `anl`, `sec`, `ord` | ✅ | SPEC `Bounded Context` |
| Corporate Financial Management | `cas`, `cfn`, `tax`, `frm` | ✅ | SPEC `Bounded Context` |
| Shared Platform | `dat`, `gov`, `sys`, `set`, `acc` | ✅ | SPEC `Bounded Context` |

**Không hợp nhất hai domain chỉ để tái sử dụng UI, service hoặc calculation engine.** Năng lực dùng chung ≠ ngữ nghĩa nghiệp vụ dùng chung.
`src/domain/formula/` là **shared code công thức tài chính** (dùng chung hợp lệ), KHÔNG chứa ngữ nghĩa nghiệp vụ của một domain riêng.

Mọi kháng định nghiệp vụ phải gắn nhãn bằng chứng (E-3): `VERIFIED` / `DERIVED` / `FINANCIAL_REFERENCE` / `MOCK` / `UNVERIFIED` / `DOMAIN_GAP`. Thiếu căn cứ → ghi vào `DECISIONS_AND_LIMITATIONS.md`, KHÔNG tự sáng tạo nghiệp vụ.

---

## 3. Quy tắc i18n

- Mọi chuỗi hiển thị UI phải qua `t(key)`; **không hardcode** chuỗi UI trong template.
- Key mới phải thêm đủ cả `vi` và `en` trong cùng block registry (`.vm.ts` / i18n json).
- Parity vi/en phải giữ 0 lệch (không được thêm key chỉ một ngôn ngữ).
- Không đổi tên key đã tồn tại để che khác biệt ngữ nghĩa.

---

## 4. Quy tắc đơn vị đo

- Đơn vị **TRONG ô number** (`symbol-char`, phải), bọc `.uk-app-value-cell`.
- **CẤM span đơn vị ngoài editor / ngoài ô nhập** (vi phạm LAW C-09, bản gốc prototype `acc/002/b`, `acc/002/c`).
- Table: đơn vị trên header, không nhét chuỗi vào cell.

---

## 5. Quy tắc chart

- Chart container `min-height: 320px` (trừ khi SPEC/LAW ghi rõ ngoại lệ — phải báo trong bản cáo bản).
- Chart luôn đi kèm table (pair table‖chart 2 pane cùng lúc). **Cấm toggle XOR** (chart hay table, không phải cả hai).
- Chart không full-bleed trừ khi BA ghi rõ.
- Chỉ tạo chart khi đã xác định được nhiệm vụ nghiệp vụ (T12 §4.3). Màn nào SPEC không nói chart thể hiện gì → **không thêm chart**, ghi hỏi vào `DECISIONS_AND_LIMITATIONS.md`.

---

## 6. Quy tắc công thức (formula) — A-2 / A-3

- **Canonical formula ref** (`#N`): thuộc Python `FormulaCatalog` (read-only). Dùng để **tra cứu**, KHÔNG định nghĩa lại trong VM.
- **FKB formula** (`FM-*-001`): `phase6_4_formula_registry.json`, giữ nguyên.
- **Frontend derived** (`ts-*` hoặc `DERIVED-*`): namespace riêng, **không dùng `#N`**, kèm `provenance` + trỏ về nguồn đã kiểm chứng.
- VM **không nhân bản** công thức canonical. Công thức dẫn xuất ở frontend phải namespace riêng + provenance.
- Cấm `eval` / `new Function` (đã có trong `engine.ts` — giữ nguyên, INV-006).

---

## 7. Quy tắc biên & hiệu năng

- Không `@ts-ignore` / `eslint-disable` (baseline 0 — giữ nguyên).
- Một màn = một lần chạy kiểm chứng; không gộp 10 màn rồi báo PASS.
- Build `vite build` + `vue-tsc` phải PASS sau mỗi nhóm thay đổi.
- Không thêm route mới; 0 nav orphan, 0 link gãy (giữ baseline).

---

## 8. Sự khác biệt vs `LAW.md` (ghi rõ vì sao)

| Quy tắc LAW.md | Áp dụng prototype? | Lý do |
|----------------|-------------------|-------|
| Path-scope `uk.fn/**/view/**` | **Không** | Prototype nằm ngoài path-scope (F-12) |
| `programs.json` = Runtime screen SoT | **Không** | File đã bị xoá (F-10); prototype sở hữu registry riêng trong `.claude/screens` |
| Generator production | **Không sửa** | Ngoài phạm vi (D-5); chỉ ghi blocker |

---

Lưu ý: File này là tài liệu chuẩn bị cho promotion, KHÔNG tự động cho phép promotion. Chỉ promote sau khi chủ dự án xác nhận `OK PROMOTE TO PRODUCTION`.
