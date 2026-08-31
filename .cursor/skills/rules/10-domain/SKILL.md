---
name: rules-10-domain
description: >-
  10 — Domain (mục lục). Numbered rules leaf — single SKILL.md.
  Do not use for Vue CSS/layout polish.
disable-model-invocation: true

---

# 10 — Domain (mục lục)

## Mục lục (§1…§3)

1. [Nhánh con](#nhánh-con)
2. [Index](#index)
3. [UI runtime](#ui-runtime)

## §1 Nhánh con

- [`01_nguyen-tac/SKILL.md`](./01_nguyen-tac/SKILL.md)
- [`02_time-series-tables/SKILL.md`](./02_time-series-tables/SKILL.md)
- [`03_home/SKILL.md`](./03_home/SKILL.md) — HOME
- [`04_gov/SKILL.md`](./04_gov/SKILL.md) — GOV
- [`05_data/SKILL.md`](./05_data/SKILL.md) — DATA
- [`06_cfo/SKILL.md`](./06_cfo/SKILL.md) — CFO
- [`07_cf/SKILL.md`](./07_cf/SKILL.md) — CF
- [`08_apar/SKILL.md`](./08_apar/SKILL.md) — APAR
- [`09_form/SKILL.md`](./09_form/SKILL.md) — FORM
- [`10_sys/SKILL.md`](./10_sys/SKILL.md) — SYS

## §2 Index

# Tài liệu đặc tả màn hình — Decision Observatory (VN)

> **Law:** [`../RULES.md`](../../RULES.md) · [`../MAP.md`](../../MAP.md) · Gate [`../08-validation/01_gate/SKILL.md`](../08-validation/01_gate/SKILL.md)  
> **Product BA:** [`../09-product-ba/`](../09-product-ba/) · **SPA:** [`../fn-screen/spa/`](../../fn-screen/spa/)

## Cách dùng

1. [`00-nguyen-tac-chung.md`](./00-nguyen-tac-chung.md)  
2. [`00-quy-tac-bang-time-series-da-ky.md`](./00-quy-tac-bang-time-series-da-ky.md)  
3. Module README (`CF/`, `APAR/`, …)  
4. Per-screen: [`screens/README.md`](../../fn-screen/spa/README.md) + `SPEC.md`

| | |
|--|--|
| **SSOT UI** | [`screens/_src/`](../../fn-screen/src/{FIN} (+ spa/_src mirror)/) → `build-spa.ps1` |
| **Artifact** | [`screens/spa.html`](../../fn-screen/spa/spa.html) — không sửa tay |
| **Kiến trúc SPA** | [`screens/SPA.md`](../../fn-screen/spa/SPA.md) |
| **Mock / catalog** | [`09-product-ba/mock/`](../09-product-ba/mock/) · [`catalog/`](../09-product-ba/catalog/) |

Mỗi màn: `SPEC.md` + stub `index.html` → `spa.html#{MÃ}`.

## Phân hệ

| Folder | Nội dung |
|--------|----------|
| [HOME](./HOME/README.md) | Hub |
| [CF](./CF/README.md) | Dòng tiền & thanh khoản |
| [APAR](./APAR/README.md) | Công nợ |
| [DATA](./DATA/README.md) | Nguồn dữ liệu |
| [CFO](./CFO/README.md) | Phân tích CFO |
| [FORM](./FORM/README.md) | Công thức |
| [SYS](./SYS/README.md) | Cài đặt |
| [GOV](./GOV/README.md) | Chốt số · Explain |
| [TS](./TS/README.md) | Deprecated → `Desktop/.cursor/_skills-archive/…/TS` |

**Không** mở rộng domain khi Accumulation Lock đang freeze. Junction cũ: `rules/10-domain/{CF,…}` → đây.

## §3 UI runtime

`fn-screen/src/{FIN}/` — Screen Detail · không nhét HTML vào rules/.
