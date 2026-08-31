# Module map — SoT

| Role           | Path                                                               |
|----------------|--------------------------------------------------------------------|
| Common lib     | `uk.core/nts/arc/**`, `application/**`                             |
| Host entry     | `uk.core/manage.py`, `config/`, `pathsetup.py` (mount `*.ws` only) |
| FN feature DDD | `uk.fn/fn.ctx/{ffr\|func}/nts.uk.ctx.*.{dom,app,infra,ws}/…`       |
| FE             | `uk.fn/fn.web` · shell `uk.vue`                                    |

**CẤM:** `backend/` · `uk.be/` · feature apps (`cashflow`, `insight`, …) trong `uk.core`.

Packages: `uk-core` · `uk-fn-ctx` → depends on `uk-core`.
