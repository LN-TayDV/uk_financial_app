# UK VIEW COVERAGE

> **Proof of UK scan.** Every `.xhtml` under UK `view/` is listed and signal-classified.
>
> Source: `C:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.com\com.web\nts.uk.com.web\src\main\webapp\view`
>
> Machine table: `_coverage-raw.csv`. Deep anatomy: `ANALYZED` rows + `financial-ui/grammar/UK-*`.

## Gate status

```text
Total xhtml screens: 561
ANALYZED (deep anatomy):           9
PARTIALLY_ANALYZED (signal scan):  552
NOT_ANALYZED:                      0
```

**Coverage gate (inventory):** `NOT_ANALYZED = 0` — **PASS**.

**Deep grammar gate:** STRONG rules need multi-screen HIGH/MEDIUM frequency + deep exemplars. PARTIAL may upgrade during `/fn-ui` Phase 2.

**Final Review 2026-08-07:** Additional deep reads (`cas/001/a|d`, `cas/003/a`, `cmf/001/a`, `cli/001/a`, …) + focus **card-token audit 200/202 = none**. Formalized in `docs/ui-governance/CORE-RULES.md` · `UK-ARCHETYPE-MAP.md`.

## UK VIEW INVENTORY (corpus)

| Metric | Count |
|--------|------:|
| Total `.xhtml` | 561 |
| Total `.css` | 471 |
| Total `.ts` | 1383 |
| `#functions-area` | 404 |
| `#contents-area` | 465 |
| `ntsFormLabel` | 282 |
| `dialogSize` | 269 |
| `ntsGridList` | 141 |
| `igGrid` | 83 |
| `ntsSearchBox` | 78 |
| `fixed-flex-layout` | 66 |
| `proceed` | 373 |
| `ntsTabPanel` | 20 |
| `chart` string hits | 16 |
| `ntsWizard` | 7 |
| `ntsTree*` | 3 |
| `highcharts` | 0 |

## Pattern frequency

| Pattern | Occurrences | % | Confidence |
|---------|------------:|--:|------------|
| `UNCLASSIFIED` | 111 | 19.8% | NEEDS_DEEP |
| `DIALOG_FORM` | 100 | 17.8% | HIGH |
| `DIALOG` | 89 | 15.9% | HIGH |
| `FORM` | 63 | 11.2% | HIGH |
| `WIZARD` | 34 | 6.1% | MEDIUM |
| `MD_LIST_FORM` | 31 | 5.5% | MEDIUM |
| `TABLE_PRIMARY` | 29 | 5.2% | MEDIUM |
| `TABLE_FORM` | 28 | 5.0% | MEDIUM |
| `LEFT_RIGHT_MD` | 27 | 4.8% | MEDIUM |
| `SEARCH_LIST_DETAIL` | 24 | 4.3% | MEDIUM |
| `SEARCH_LIST` | 12 | 2.1% | WEAK |
| `MD_SELECTION_DETAIL` | 5 | 0.9% | WEAK |
| `TAB_PANEL` | 5 | 0.9% | WEAK |
| `HUB_TASK` | 2 | 0.4% | WEAK |
| `TREE` | 1 | 0.2% | WEAK |

## Layout frequency

| Layout | Count |
|--------|------:|
| OTHER | 111 |
| FORM_DIALOG | 100 |
| DIALOG | 89 |
| FORM | 63 |
| MASTER_DETAIL | 36 |
| MULTI_STEP | 34 |
| TABLE | 29 |
| TABLE_FORM | 28 |
| SPLIT_VIEW | 27 |
| SEARCH_DETAIL | 24 |
| SEARCH_LIST | 12 |
| TABBED | 5 |
| WORKFLOW_HUB | 2 |
| TREE | 1 |

## Module distribution

| Module | xhtml |
|--------|------:|
| cmm | 101 |
| ccg | 96 |
| cps | 70 |
| cmf | 69 |
| cdl | 40 |
| elm | 32 |
| cas | 30 |
| wizard | 27 |
| kcp | 19 |
| link | 15 |
| cli | 9 |
| cdb | 7 |
| cpg | 7 |
| common | 5 |
| oem | 5 |
| csp | 4 |
| kal | 4 |
| oew | 4 |
| ktg | 3 |
| assy | 2 |
| com | 2 |
| mjm | 2 |
| qam | 2 |
| smm | 2 |
| ctg | 1 |
| hlc | 1 |
| qdl | 1 |
| spr | 1 |

## Deep ANALYZED exemplars

| File | Pattern | Reusable grammar |
|------|---------|------------------|
| cmm/001/a | MD_LIST_FORM | PG-MD-001, ACT, SRCH, TAB, FORM |
| cas/001/a | LEFT_RIGHT_MD | PG-MD-001 (~310/850) |
| cps/001/a | LEFT_RIGHT_MD | employee list → layout (~280/870) |
| cps/016/a | MD_LIST_FORM | New/Register/Delete + search/grid |
| cps/017/a | nested MD | nested selection rails |
| cmm/011/a | TREE+HISTORY | history above tree selection |
| cmf/001/a | HUB_TASK | large task buttons, not KPI wall |
| kcp/001 | CATALOG | shared selection controls |
| cps/020/a | LEFT_RIGHT_MD | dense profile MD |

## Full file registry (561)

| File | Type | Layout | Pattern | Role | Signals | Status |
|------|------|--------|---------|------|---------|--------|
| assy/addhist/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| assy/updhist/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/001/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid+search+form | ANALYZED |
| cas/001/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/001/d/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/003/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| cas/004/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+search+form | PARTIALLY_ANALYZED |
| cas/004/b/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| cas/005/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cas/005/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/005/c/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/006/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cas/007/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cas/009/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cas/009/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/011/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+form | PARTIALLY_ANALYZED |
| cas/011/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/012/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid | PARTIALLY_ANALYZED |
| cas/012/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/013/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid | PARTIALLY_ANALYZED |
| cas/013/b/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/014/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| cas/014/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/015/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cas/016/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cas/017/a/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/018/a/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/019/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cas/019/b/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/019/c/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cas/020/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cas/021/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+form | PARTIALLY_ANALYZED |
| ccg/001/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/003/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/003/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/005/b/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| ccg/005/d/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| ccg/005/e/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/007/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/007/b/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/007/d/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/007/e/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/007/f/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/007/g/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/007/h/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/007/i/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/007/j/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/007/k/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/007/saml/saml.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/007/sso/adsso.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/007/urlerror/urlerror.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/008/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/008/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/008/c/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| ccg/008/d/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/008/e/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/008/test/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/013/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+form | PARTIALLY_ANALYZED |
| ccg/013/b/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| ccg/013/c/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| ccg/013/e/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/013/i/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/013/k/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/013/l/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | SUB_OR_DIALOG | grid+search | PARTIALLY_ANALYZED |
| ccg/013/m/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/014/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| ccg/014/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/015/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/015/b/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| ccg/015/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/015/com/cmt/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/015/com/dashboard/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/015/com/dashboard2/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/015/com/icon/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/015/com/portal/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/015/d/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| ccg/015/e/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/015/f/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/015/g/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/015/h/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| ccg/015/j/detail/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/015/j/dialog/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| ccg/015/j/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| ccg/015/j/preview/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/015/k/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| ccg/015/l/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/015/m/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| ccg/015/o/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| ccg/015/p/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/015/q/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/018/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/018/a1/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/018/b/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| ccg/020/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/022/a/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/025/component/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | MAIN | grid+search+form | PARTIALLY_ANALYZED |
| ccg/025/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| ccg/026/component/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/026/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| ccg/027/a/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/027/template/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/029/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/030/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| ccg/030/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/031/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/031/b/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| ccg/031/c/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/033/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/033/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/034/a/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | MAIN | grid+search+form | PARTIALLY_ANALYZED |
| ccg/034/b/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/034/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/034/d/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/034/e/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/034/f/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| ccg/034/g/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/034/h/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/034/i/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/034/j/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/034/k/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/034/l/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| ccg/063/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/065/b/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form+tab | PARTIALLY_ANALYZED |
| ccg/common/flowmenu.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ccg/common/previewWidget/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/share/c/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/share/dialog/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ccg/share/e/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdb/001/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+form | PARTIALLY_ANALYZED |
| cdb/001/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdb/001/c/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+form+tab | PARTIALLY_ANALYZED |
| cdb/001/d/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cdb/001/e/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cdb/001/f/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdb/001/g/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/002/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/002/demo/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/003/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/003/demo/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/004/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/004/demo/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/008/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/008/demo/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/009/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/009/demo/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/010/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/010/test/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/011/a/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/014/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/014/test/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | MAIN | grid | PARTIALLY_ANALYZED |
| cdl/015/a/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/017/a/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | SUB_OR_DIALOG | grid+search | PARTIALLY_ANALYZED |
| cdl/017/test/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | MAIN | grid | PARTIALLY_ANALYZED |
| cdl/022/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/023/a/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/023/demo/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/024/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/024/test/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/025/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/025/test/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/027/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/027/demo/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | MAIN | grid | PARTIALLY_ANALYZED |
| cdl/028/a/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/028/test/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/029/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/030/a/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/031/a/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | MAIN | grid+search | PARTIALLY_ANALYZED |
| cdl/032/a/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/032/demo/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/033/a/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/033/test/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cdl/034/a/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/034/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/034/c/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cdl/034/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cli/001/a/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | MAIN | grid+search | PARTIALLY_ANALYZED |
| cli/001/b/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cli/002/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid+search | PARTIALLY_ANALYZED |
| cli/003/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cli/003/b/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cli/003/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cli/003/f/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cli/003/g/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cli/003/h/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/001/a/index.xhtml | IMPORT_EXPORT | WORKFLOW_HUB | HUB_TASK | MAIN |  | ANALYZED |
| cmf/001/b/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| cmf/001/c/index.xhtml | LIST_DETAIL | MASTER_DETAIL | MD_SELECTION_DETAIL | SUB_OR_DIALOG | flex+grid+search | PARTIALLY_ANALYZED |
| cmf/001/d/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | SUB_OR_DIALOG | grid+search | PARTIALLY_ANALYZED |
| cmf/001/e/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| cmf/001/f/index.xhtml | LIST_DETAIL | MASTER_DETAIL | MD_SELECTION_DETAIL | SUB_OR_DIALOG | flex+grid | PARTIALLY_ANALYZED |
| cmf/001/g/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/001/h/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/001/i/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/001/x/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/a/index.xhtml | IMPORT_EXPORT | WORKFLOW_HUB | HUB_TASK | MAIN |  | PARTIALLY_ANALYZED |
| cmf/002/b/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| cmf/002/c/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cmf/002/d/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cmf/002/f/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| cmf/002/g/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| cmf/002/h/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/h/testpopup.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/i/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/j/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/k/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/l/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/m/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/n/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/o/index.xhtml | WIZARD | MULTI_STEP | WIZARD | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/o/o.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/o/p.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cmf/002/o/q.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/o/r.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmf/002/s/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/t/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/v1/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cmf/002/v2/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cmf/002/w/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/002/x/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmf/002/y/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmf/003/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cmf/003/b/b.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| cmf/003/b/d.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmf/003/b/e.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+form | PARTIALLY_ANALYZED |
| cmf/003/b/index.xhtml | WIZARD | MULTI_STEP | WIZARD | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/003/c/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| cmf/003/f/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/003/i/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmf/004/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cmf/004/b/b.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cmf/004/b/e.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/004/b/f.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/004/b/g.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/004/b/h.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmf/004/b/index.xhtml | WIZARD | MULTI_STEP | WIZARD | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/004/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/004/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/004/i/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/004/j/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmf/004/k/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/005/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cmf/005/b/b.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| cmf/005/b/d.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmf/005/b/e.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+form | PARTIALLY_ANALYZED |
| cmf/005/b/index.xhtml | WIZARD | MULTI_STEP | WIZARD | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/005/c/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | PARTIALLY_ANALYZED |
| cmf/005/f/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/005/i/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmf/005/k/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/006/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cmf/006/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/007/a/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmf/008/a/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | MAIN | grid | PARTIALLY_ANALYZED |
| cmm/001/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+search+form+tab | ANALYZED |
| cmm/001/aold/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid+search+form+tab | PARTIALLY_ANALYZED |
| cmm/001/e/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/001/eold/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | MAIN | grid | PARTIALLY_ANALYZED |
| cmm/001/f/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/002/a/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | MAIN | grid | PARTIALLY_ANALYZED |
| cmm/004/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cmm/004/b/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/004/c/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/007/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cmm/007/b/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmm/007/c/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmm/007/d/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/007/e/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmm/007/g/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmm/007/i/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmm/008/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cmm/011/a/index.xhtml | LIST_DETAIL | MASTER_DETAIL | MD_SELECTION_DETAIL | MAIN | flex | ANALYZED |
| cmm/011/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmm/011/c/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/011/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/013/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| cmm/013/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/013/c/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/013/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/013/e/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/013/f/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/013/h/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/013/i/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | SUB_OR_DIALOG | grid+search | PARTIALLY_ANALYZED |
| cmm/014/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cmm/015/a/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | MAIN | grid | PARTIALLY_ANALYZED |
| cmm/018/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid | PARTIALLY_ANALYZED |
| cmm/018/i/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/018/j/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/018/k/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/018/l/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/018/m/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/018/n/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/018/q/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/018/r/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/018/s/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmm/018/t/index.xhtml | LIST_DETAIL | MASTER_DETAIL | MD_SELECTION_DETAIL | SUB_OR_DIALOG | flex+grid | PARTIALLY_ANALYZED |
| cmm/018/u/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/018/v/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/018/x/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/020/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+form | PARTIALLY_ANALYZED |
| cmm/021/a/b.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cmm/021/a/index.xhtml | LIST_DETAIL | MASTER_DETAIL | MD_SELECTION_DETAIL | MAIN | flex+grid | PARTIALLY_ANALYZED |
| cmm/022/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+search+form | PARTIALLY_ANALYZED |
| cmm/022/b/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cmm/022/c/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cmm/023/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid+search+form | PARTIALLY_ANALYZED |
| cmm/024/a/a.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid | PARTIALLY_ANALYZED |
| cmm/024/a/b.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid | PARTIALLY_ANALYZED |
| cmm/024/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cmm/024/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/024/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/024/f/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/028/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid | PARTIALLY_ANALYZED |
| cmm/028/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/028/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/028/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/029/a/index.xhtml | TABBED | TABBED | TAB_PANEL | MAIN |  | PARTIALLY_ANALYZED |
| cmm/030/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cmm/030/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/030/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/030/f/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/030/g/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/031/a/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | MAIN | grid+search+form | PARTIALLY_ANALYZED |
| cmm/031/b/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+form | PARTIALLY_ANALYZED |
| cmm/031/c/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/031/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/040/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | grid+search+form+tab | PARTIALLY_ANALYZED |
| cmm/040/b/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cmm/042/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid+search+form | PARTIALLY_ANALYZED |
| cmm/042/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/042/d/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | SUB_OR_DIALOG | grid+search | PARTIALLY_ANALYZED |
| cmm/042/e/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/042/f/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/044/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+form+tab | PARTIALLY_ANALYZED |
| cmm/044/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/044/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/048/a/index.xhtml | TABBED | TABBED | TAB_PANEL | MAIN |  | PARTIALLY_ANALYZED |
| cmm/048/e/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/048/f/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/049/a/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/049/b/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cmm/050/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| cmm/050/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/051/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| cmm/051/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/051/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/051/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/051/e/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/051/f/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cmm/052/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cmm/053/a/index.xhtml | FORM | FORM | FORM | MAIN | flex | PARTIALLY_ANALYZED |
| cmm/053/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cmm/055/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| cmm/058/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| cmm/059/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| com/002/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| com/003/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| common/error/sessiontimeout/evalue/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| common/error/sessiontimeout/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| common/error/stopuse/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| common/error/system/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| common/error/systeminfo/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cpg/002/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cpg/003/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cpg/004/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cpg/005/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cpg/008/b/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cpg/009/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cpg/009/c/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/001/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | ANALYZED |
| cps/001/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/001/c/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cps/001/d/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/001/e/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/001/f/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/001/g/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cps/001/h/hParentTest.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/001/h/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cps/001/i/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cps/001/j/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/001/q/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | SUB_OR_DIALOG | grid+search | PARTIALLY_ANALYZED |
| cps/001/r/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/002/a/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | MAIN | grid+search+form | PARTIALLY_ANALYZED |
| cps/002/e/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/002/f/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cps/002/g/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/002/h/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/002/i/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/002/j/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/003/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| cps/003/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/003/c/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/003/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/003/e/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/003/f/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cps/003/g/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/003/h/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/003/i/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/005/a/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | MAIN | grid+search+form | PARTIALLY_ANALYZED |
| cps/005/b/index.xhtml | SEARCH_DETAIL | SEARCH_DETAIL | SEARCH_LIST_DETAIL | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cps/006/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid+search+form | PARTIALLY_ANALYZED |
| cps/006/b/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cps/007/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cps/007/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/008/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid+search+form | PARTIALLY_ANALYZED |
| cps/008/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/008/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/008/d/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/009/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN | grid+search+form | PARTIALLY_ANALYZED |
| cps/009/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/009/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/009/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/010/a/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | MAIN |  | PARTIALLY_ANALYZED |
| cps/010/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/010/c/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/013/a/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | MAIN |  | PARTIALLY_ANALYZED |
| cps/013/e/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cps/016/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | ANALYZED |
| cps/017/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | SUB_OR_DIALOG | flex+grid+search+form | ANALYZED |
| cps/017/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/017/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/017/d/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/017/e/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cps/017/f/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/018/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| cps/019/a/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | MAIN | grid | PARTIALLY_ANALYZED |
| cps/020/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | ANALYZED |
| cps/020/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/020/c/index.xhtml | SELECTION_DETAIL | SPLIT_VIEW | LEFT_RIGHT_MD | SUB_OR_DIALOG | grid+search+form | PARTIALLY_ANALYZED |
| cps/020/d/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/020/e/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/020/f/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/020/g/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cps/020/h/hParentTest.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/020/h/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| cps/020/i/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| cps/020/j/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| cps/020/q/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | SUB_OR_DIALOG | grid+search | PARTIALLY_ANALYZED |
| cps/020/r/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| csp/001/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| csp/001/b/component025/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| csp/001/b/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG | flex | PARTIALLY_ANALYZED |
| csp/001/c/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| ctg/001/b/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/001/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| elm/001/b/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/001/c/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/002/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| elm/002/b/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/003/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| elm/004/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| elm/004/b/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/e/e.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/e/f.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/e/g.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/e/h.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/e/index.xhtml | WIZARD | MULTI_STEP | WIZARD | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/i/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/j/index.xhtml | WIZARD | MULTI_STEP | WIZARD | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/j/j.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/j/k.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/j/l.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/m/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/n/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/o/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/p/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/004/q/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/005/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| elm/005/b/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/005/c/c.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/005/c/d.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/005/c/e.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/005/c/index.xhtml | WIZARD | MULTI_STEP | WIZARD | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/005/f/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/005/g/index.xhtml | FORM | FORM | FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| elm/005/h/index.xhtml | MODAL | DIALOG | DIALOG | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| hlc/003/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| kal/003/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+form+tab | PARTIALLY_ANALYZED |
| kal/004/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+form+tab | PARTIALLY_ANALYZED |
| kal/005/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+form+tab | PARTIALLY_ANALYZED |
| kal/005/a/periodSetting/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| kcp/001/index.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | ANALYZED |
| kcp/001/index2.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/002/index.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/003/index.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/004/index.xhtml | TREE | TREE | TREE | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/005/index.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/009/index.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/009/kcp009.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/009v2/index.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/009v2/kcp009.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/010/index.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/010/kcp010.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/011/test/index.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/011/test2/index.xhtml | MODAL | DIALOG | DIALOG | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/012/index.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/012/kcp012.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| kcp/016/index.xhtml | FORM | FORM | FORM | CATALOG_OR_SAMPLE | flex | PARTIALLY_ANALYZED |
| kcp/017/index.xhtml | FORM | FORM | FORM | CATALOG_OR_SAMPLE | flex | PARTIALLY_ANALYZED |
| kcp/1-5/index.xhtml | OTHER | OTHER | UNCLASSIFIED | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| ktg/001/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ktg/002/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| ktg/031/b/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| link/ccg/005/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/ccg/062/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/cpg/002/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/cpg/003/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/kaf/000/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/kdp/001/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/kpg/002/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/kpg/003/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/ktg/001/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/ktg/004/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/ktg/005/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/ktg/026/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/ktg/027/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/ktg/031/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| link/ktg/033/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| mjm/001/a/index.xhtml | TABBED | TABBED | TAB_PANEL | MAIN |  | PARTIALLY_ANALYZED |
| mjm/001/b/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| oem/001/a/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| oem/002/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+search+form | PARTIALLY_ANALYZED |
| oem/002/b/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | SUB_OR_DIALOG | grid+search | PARTIALLY_ANALYZED |
| oem/003/a/index.xhtml | LIST_TABLE | TABLE | TABLE_PRIMARY | MAIN | flex | PARTIALLY_ANALYZED |
| oem/004/a/index.xhtml | MASTER_LIST_FORM | MASTER_DETAIL | MD_LIST_FORM | MAIN | flex+grid+search+form | PARTIALLY_ANALYZED |
| oew/001/a/index.xhtml | FORM | FORM | FORM | MAIN |  | PARTIALLY_ANALYZED |
| oew/001/b/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| oew/001/c/index.xhtml | MODAL_FORM | FORM_DIALOG | DIALOG_FORM | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| oew/001/d/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | SUB_OR_DIALOG | grid+search | PARTIALLY_ANALYZED |
| qam/001/a/index.xhtml | TABBED | TABBED | TAB_PANEL | MAIN |  | PARTIALLY_ANALYZED |
| qam/001/b/index.xhtml | OTHER | OTHER | UNCLASSIFIED | SUB_OR_DIALOG |  | PARTIALLY_ANALYZED |
| qdl/007/a/index.xhtml | SEARCH_RESULT | SEARCH_LIST | SEARCH_LIST | SUB_OR_DIALOG | grid+search | PARTIALLY_ANALYZED |
| smm/001/a/index.xhtml | TABBED | TABBED | TAB_PANEL | MAIN |  | PARTIALLY_ANALYZED |
| smm/001/b/index.xhtml | TABLE_FORM | TABLE_FORM | TABLE_FORM | SUB_OR_DIALOG | grid | PARTIALLY_ANALYZED |
| spr/index.xhtml | OTHER | OTHER | UNCLASSIFIED | MAIN |  | PARTIALLY_ANALYZED |
| wizard/component/category10/index10.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category11/index11.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category12/index12.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category13/index13.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category14/index14.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category15/index15.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category16/index16.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category17/index17.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category18/index18.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category19/index19.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category20/index20.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category21/index21.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category22/index22.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category3/index3.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category4/index4.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category5/index5.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category6/index6.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category7/index7.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category8/index8.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/category9/index9.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/ctg1clockinout/index.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/ctg2overtimeoperaconfirm/index2.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/component/progressbar/index.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/dialog/confirm/index.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/dialog/error/index.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/dialog/explanation/index.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |
| wizard/index.xhtml | WIZARD | MULTI_STEP | WIZARD | CATALOG_OR_SAMPLE |  | PARTIALLY_ANALYZED |

## Method honesty

- Every xhtml path listed (561/561).
- Classification = deterministic markers, not sampling 5–10 screens.
- `UNCLASSIFIED` = scanned without strong combo (portal/SSO/chrome/utility); not claimed as MD evidence.
- FORBIDDEN claim: “I analyzed UK” without this file and `NOT_ANALYZED=0`.
