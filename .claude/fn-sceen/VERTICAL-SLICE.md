# VERTICAL-SLICE — DATA → GOV → CFO → HOME (+ CF / APAR stub)

> **Stub tầng App only** — `InsightAppService` in-memory **+ JSON file persist** (`InsightFileStore`). **Chưa Dom · chưa Infra DB.**  
> WS thin: `InsightWebService` → forward. FE: `view/_shared/insight-api.ts`.

## Persist (App file)

| | |
|--|--|
| Default path | `<user.dir>/.fn-insight/insight-store.json` |
| Config | `insight.store.enabled=true` (default) · `insight.store.path=` · env `INSIGHT_STORE_PATH` |
| Ghi khi | `import` · `import-demo` · `certify` · `reopen` · `cf/lock` · `store/reset` |
| Unit test | `new InsightAppService()` = memory-only (không đụng disk) |

## Luồng

```
[Excel/JSON BCTC bulk]
    → POST ctx/func/insight/bctc/import
    → POST ctx/func/insight/bctc/import-demo   (mẫu Decision Pack schema 1.1)
    → periods[] (+ ghi JSON nếu persist bật)
[GOV]
    → POST ctx/func/insight/certify
[CFO-01]
    → POST ctx/func/insight/dupont | roic | explain
[HOME]
    → POST ctx/func/insight/home-pulse  (CTA E1 + CF alert E2 + #11/#12 + ROE/Z/covenant)
[CF-01]
    → POST ctx/func/insight/liquidity   (#11 Current / #12 Quick)
[CF-02]
    → POST ctx/func/insight/cf/forecast | cf/lock
[APAR-01]
    → POST ctx/func/insight/apar/aging
[Store]
    → POST ctx/func/insight/store/status | store/reset
```

## Endpoints (toàn bộ POST)

| Path | Body | Response |
|------|------|----------|
| `ctx/func/insight/bctc/import` | schema 1.1 periods[] | imported / skippedCertified / gaps |
| `ctx/func/insight/bctc/import-demo` | `{ orgTaxId? }` | nạp mẫu 6Q Decision Pack |
| `ctx/func/insight/periods` | `{ orgTaxId? }` | readiness + cert |
| `ctx/func/insight/certify` | `{ periodIds, actor }` | succeeded / failed |
| `ctx/func/insight/reopen` | `{ periodId, actor, note }` | `{ ok }` |
| `ctx/func/insight/dupont` | `{ from?, to? }` | ROE 3-factor rows |
| `ctx/func/insight/home-pulse` | `{ orgTaxId? }` | ROE + CTA + E2 + liquidity + `stubApp` |
| `ctx/func/insight/liquidity` | `{ orgTaxId? }` | Current #11 / Quick #12 / cash |
| `ctx/func/insight/cf/forecast` | `{ orgTaxId? }` | 13w stub + lock |
| `ctx/func/insight/cf/lock` | `{ locked }` | forecast sau lock |
| `ctx/func/insight/apar/aging` | `{ orgTaxId? }` | DSO/DPO/buckets + openItems |
| `ctx/func/insight/zscore` | `{ from?, to? }` | Z″ rows (X1–X5, vung) |
| `ctx/func/insight/covenant` | `{ orgTaxId? }` | DSCR/ICR/Debt-EBITDA + headroom |
| `ctx/func/insight/roic` | `{ from?, to? }` | #234 ROIC / #233 spread / #141 EVA |
| `ctx/func/insight/explain` | `{ formulaCode, periodId? }` | Explain-the-number (#30/#234/…) |
| `ctx/func/insight/store/status` | `{}` | persist path / mode |
| `ctx/func/insight/store/reset` | `{}` | seed lại + ghi file |

Decision pack: [`DECISION-PACK-P0-P1.md`](./DECISION-PACK-P0-P1.md)

## Quy tắc

- Metric gắn `periodId`; thiếu field → `missing` / `—`, không nội suy.
- CERT → import cùng kỳ bị skip.
- Restart JVM = mất data (MVP).
- Z″ dùng hệ số sổ sách (CFO-02) — **cấm #236** cho DN chưa niêm yết.

## Khi thay Dom/Infra

Giữ path + DTO; thay body `InsightAppService` bằng repository — **không đổi FE contract**.
