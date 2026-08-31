# API Registry — UI fixtures ↔ BE contract

**Nguyên tắc:** Mock = shape ổn định cho BE. Không invent số ngoài schema. Publish nháp ≠ GOV CERT.

| Method | Path | Mock file | Screens | BE owner |
|--------|------|-----------|---------|----------|
| GET | `/api/v1/cf/baselines/min-cash` | `mock/api/cf-baselines-min-cash.json` | SET-CF-02, MAIN-CF-02 | TBD |
| POST | `/api/v1/cf/scenarios` | `mock/api/cf-scenarios-post.json` | SET-CF-02 | TBD |
| GET | `/api/v1/data/bank/recon-queue` | `mock/api/data-bank-recon-queue.json` | MAIN-DATA-03, SET-DATA-03, MAIN-CF-01 | TBD |
| GET | `/api/v1/data/sources` | `mock/api/data-sources-connections.json` | SET-DATA-01, MAIN-DATA-01 | TBD |
| GET | `/api/v1/data/field-maps` | `mock/api/data-field-maps.json` | SET-DATA-02, MAIN-DATA-02 | TBD |
| GET | `/api/v1/data/quality/thresholds` | `mock/api/data-quality-thresholds.json` | SET-DATA-03, MAIN-DATA-03, MAIN-CF-01 | TBD |
| GET | `/api/v1/apar/credit-limits/baselines` | `mock/api/apar-credit-limits-baselines.json` | SET-APAR-01, MAIN-APAR-01/02 | TBD |
| PUT | `/api/v1/apar/credit-limits/{partnerId}` | `mock/api/apar-credit-limits-put.json` | SET-APAR-01 | TBD |
| GET | `/api/v1/cf/bank-links` | `mock/api/cf-bank-links.json` | SET-CF-01, MAIN-CF-01 | TBD |
| PUT | `/api/v1/cf/bank-links/{linkId}` | `mock/api/cf-bank-links.json` | SET-CF-01 | TBD |
| GET | `/api/v1/cf/fx-policy` | `mock/api/cf-fx-policy.json` | SET-CF-03, MAIN-CF-04 | TBD |
| PUT | `/api/v1/cf/fx-policy` | `mock/api/cf-fx-policy.json` | SET-CF-03 | TBD |
| GET | `/api/v1/cfo/wacc-params` | `mock/api/cfo-wacc-params.json` | SET-CFO-01, MAIN-CFO-01/03 | TBD |
| PUT | `/api/v1/cfo/wacc-params` | `mock/api/cfo-wacc-params.json` | SET-CFO-01 | TBD |
| GET | `/api/v1/cfo/covenant-floors` | `mock/api/cfo-covenant-floors.json` | SET-CFO-02, MAIN-CFO-02 | TBD |
| PUT | `/api/v1/cfo/covenant-floors/{bankCode}` | `mock/api/cfo-covenant-floors.json` | SET-CFO-02 | TBD |
| GET | `/api/v1/cfo/facility-book` | `mock/api/cfo-facility-book.json` | SET-CFO-03, MAIN-CFO-05 | TBD |
| PUT | `/api/v1/cfo/facility-book` | `mock/api/cfo-facility-book.json` | SET-CFO-03 | TBD |
| GET | `/api/v1/cfo/vb15-params` | `mock/api/cfo-vb15-params.json` | SET-CFO-04, MAIN-CFO-06 | TBD |
| PUT | `/api/v1/cfo/vb15-params` | `mock/api/cfo-vb15-params.json` | SET-CFO-04 | TBD |
| GET | `/api/v1/sys/enterprise` | `mock/api/sys-enterprise-profile.json` | SET-SYS-01 | TBD |
| PUT | `/api/v1/sys/enterprise` | *(PublishedDraft)* | SET-SYS-01 | TBD |
| GET | `/api/v1/sys/tax` | `mock/api/sys-tax-params.json` | SET-SYS-02, SET-CFO-01 | TBD |
| PUT | `/api/v1/sys/tax` | *(PublishedDraft)* | SET-SYS-02 | TBD |
| GET | `/api/v1/sys/coa-defaults` | `mock/api/sys-coa-defaults.json` | SET-SYS-03, SET-CF-01 | TBD |
| PUT | `/api/v1/sys/coa-defaults` | *(PublishedDraft)* | SET-SYS-03 | TBD |
| GET | `/api/v1/sys/rbac` | `mock/api/sys-rbac.json` | SET-SYS-04, HOME-00 | TBD |
| PUT | `/api/v1/sys/rbac` | *(PublishedDraft)* | SET-SYS-04 | TBD |
| GET | `/api/v1/sys/period` | `mock/api/sys-period.json` | SET-SYS-05, * | TBD |
| PUT | `/api/v1/sys/period` | *(PublishedDraft)* | SET-SYS-05 | TBD |
| GET | `/api/v1/sys/locale` | `mock/api/sys-locale.json` | SET-SYS-07, HOME-00, MAIN-GOV-01 | TBD |
| PUT | `/api/v1/sys/locale` | *(PublishedDraft)* | SET-SYS-07 | TBD |
| GET | `/api/v1/form/metrics` | `mock/api/form-metric-catalog.json` | MAIN-FORM-01, UI-EXPLAIN | TBD |
| GET | `/api/v1/form/formulas/{id}` | `mock/api/form-formula-draft.json` | MAIN-FORM-02, SET-FORM-02 | TBD |
| PUT | `/api/v1/form/formulas/{id}` | `mock/api/form-formula-draft.json` | MAIN-FORM-02 | TBD |
| GET | `/api/v1/form/variables` | `mock/api/form-variables.json` | SET-FORM-01, MAIN-FORM-02 | TBD |
| PUT | `/api/v1/form/variables` | *(PublishedDraft)* | SET-FORM-01 | TBD |

**Badge E (Override CFO)** chỉ sau khi response có `baseline` class A–D.  
**NUÔI N1–N6:** mỗi Setting phải có nguồn A–D · publish draft · `links.feedsDecision[]`.
