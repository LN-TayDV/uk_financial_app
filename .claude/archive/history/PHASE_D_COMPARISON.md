# PHASE D - BEFORE / AFTER COMPARISON

generated: 2026-09-25

## .claude files
| metric                     |     before |      after |        delta |
|---|---|---|---|
| files                      |       2500 |        583 |        -1917 |
| size (KB)                  |      24591 |       5831 |       -18760 |
| deleted                    |          - |       2372 |              |
| moved (path changed, same sha) |          - |        453 |              |
| modified (content changed) |          - |          4 |              |
| new (manifests/reports)    |          - |        455 |              |

bytes removed by deletion : 21711 KB
reduction                 : 76.7% files, 76.3% size

## target metrics
| metric | before | after |
|---|---|---|
| duplicate sha256 groups | 369 | 0 |
| screens/ | 352 files | 453 files (reference/screens/) |
| archive/research/ | 106 files | 0 |
| archive/fn-screen/spa/_src/ | 363 files | 15 files (REVIEW: SPA shell) |
| broken links (active runtime) | 86 (screens) | 0 |
| invalid UTF-8 | 0 | 0 |
| mojibake files (pre-existing) | - | 53 (VIETNAMESE_REVIEW_REQUIRED) |

## files kept at .claude root (runtime entry)
  fn-be-python-ddd.md          1215 B
  fn-formula.md                1294 B
  fn-router.md                 3028 B
  fn-uk-constitution.md        1190 B
  launch.json                   331 B
  LAW.md                       3363 B
  settings.local.json           568 B

## top-level layout after
  archive/       files=101    KB=3249
  reference/     files=453    KB=2577
  skills/        files=26     KB=167
