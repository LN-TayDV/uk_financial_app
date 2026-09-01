/**
 * CBM 005 — A: Valuation & Ratios (catalog desk)
 *
 * P0-1 (EXCEL_TO_UK_MIGRATION_PLAN.md §F) — the 7 ratio rows (FIN-STMT-ANALYSIS_DB rows 5/6/9/10/11/
 * 14/15) are re-derived live via func/001/a's canonical Formula Evaluate (#11/12/14/16/18/22/25)
 * instead of read frozen from catalog.wave3.json. Inputs (CA/CL/Cash/AR/Inventory/AP/Equity/revenue/
 * COGS/Net Income) are the SAME already-extracted rows this screen already renders elsewhere in this
 * block — no new data source, just re-deriving 7 rows from the other rows via the canonical path.
 * Eliminates the one confirmed clean TRUE_DUPLICATION found in the Excel/CBM architecture re-audit.
 * On API failure: keep the frozen catalog rows (never fabricate/interpolate a live-looking result).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';
import {catalog, type CatalogBlock, type CatalogRow, resolveBlocks} from '../../cbm-catalog';
import {postFormulaEvaluate} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

// The routing codegen extracts `path:` via regex on this exact literal — keep it a plain string
// here (not the SCREEN_PATH const below), or `parse-screen-bean.cjs` silently produces an empty path.
const REG = defineScreenRegistration({
    path: 'cbm/005/a',
    layout: {screenTitle: 'CBM — Định giá & Tỷ số'},
});

const SCREEN_PATH = 'cbm/005/a';

const RATIO_SHEET = 'FIN-STMT-ANALYSIS_DB';

function rowByNumber(rows: CatalogRow[], n: number): Array<number | null> | undefined {
    return rows.find((r) => r.row === n)?.values;
}

/**
 * Excel's own averaging rule for turnover/ROE denominators (verified against the workbook's actual
 * formulas, e.g. row 15 ROE: `D15=D113/(D180/2)` for the first period, `E15=E113/((D180+E180)/2)`
 * for every period after — asymmetric, NOT a uniform "average with the previous column." Only
 * coincides with a uniform average when the row's period-0 value happens to be exactly 0 (true for
 * Inventory/AP, which legitimately start at 0 — but NOT for Equity, which starts at the founding
 * contribution). #11 currentRatio / #12 quickRatio / #16 receivableTurnover / #22 profitMargin take
 * no averaging at all (single-period, Excel's own shape) and don't call this helper.
 */
function avgForRatio(arr: Array<number | null>, i: number): number | null {
    if (i < 1 || arr[i] == null) return null;
    if (i === 1) return arr[1]! / 2;
    if (arr[i - 1] == null) return null;
    return (arr[i]! + arr[i - 1]!) / 2;
}

async function evalOrNull(
    formulaNumber: number,
    params: Record<string, number> | null,
): Promise<number | null> {
    if (!params) return null;
    try {
        const res = await postFormulaEvaluate({formulaNumber, params});
        return res.supported && typeof res.result === 'number' && Number.isFinite(res.result)
            ? res.result
            : null;
    } catch {
        return null;
    }
}

@Bean(REG)
export class Cbm005A extends ScreenModel {
    readonly meta = computed(() => catalog.screens.find((s) => s.path === SCREEN_PATH));
    readonly ratioProvenanceNote = ref('Tỷ số — tính bằng Formula Evaluate (#11/12/14/16/18/22/25).');
    private readonly liveRatioRows = ref<Record<number, Array<number | null>> | null>(null);
    readonly blocks = computed((): CatalogBlock[] => {
        const base = resolveBlocks(SCREEN_PATH);
        const live = this.liveRatioRows.value;
        if (!live) return base;
        return base.map((b) => {
            if (b.sheet !== RATIO_SHEET || !b.rows) return b;
            return {
                ...b,
                rows: b.rows.map((r) => (live[r.row] ? {...r, values: live[r.row]!} : r)),
            };
        });
    });

    init(): void {
    }

    async mount(): Promise<void> {
        await this.refreshRatiosFromFormulaRegistry();
    }

    destroy(): void {
    }

    private async refreshRatiosFromFormulaRegistry(): Promise<void> {
        const sheet = resolveBlocks(SCREEN_PATH).find((b) => b.sheet === RATIO_SHEET);
        const rows = sheet?.rows;
        if (!rows) return;

        const ca = rowByNumber(rows, 153);
        const cl = rowByNumber(rows, 168);
        const inv = rowByNumber(rows, 152);
        const ap = rowByNumber(rows, 166);
        const ar = rowByNumber(rows, 151);
        const equity = rowByNumber(rows, 180);
        const netIncome = rowByNumber(rows, 113);
        const productRev = rowByNumber(rows, 20);
        const swRev = rowByNumber(rows, 28);
        const svcRev = rowByNumber(rows, 33);
        const cogs = rowByNumber(rows, 21);
        if (!ca || !cl || !inv || !ap || !ar || !equity || !netIncome || !productRev || !swRev || !svcRev || !cogs) {
            return;
        }

        const sales = (i: number): number | null =>
            productRev[i] == null || swRev[i] == null || svcRev[i] == null
                ? null
                : productRev[i]! + swRev[i]! + svcRev[i]!;

        const out: Record<number, Array<number | null>> = {5: [], 6: [], 9: [], 10: [], 11: [], 14: [], 15: []};
        try {
            for (let i = 0; i < ca.length; i++) {
                if (ca[i] == null || cl[i] == null) {
                    for (const rowNum of Object.keys(out)) out[Number(rowNum)].push(null);
                    continue;
                }
                const s = sales(i);
                const avgInv = avgForRatio(inv, i);
                const avgAp = avgForRatio(ap, i);
                const avgEq = avgForRatio(equity, i);
                const [curR, quickR, arT, invT, apT, pm, roe] = await Promise.all([
                    evalOrNull(11, {currentAssets: ca[i]!, currentLiabilities: cl[i]!}),
                    evalOrNull(12, inv[i] != null ? {
                        currentAssets: ca[i]!,
                        inventory: inv[i]!,
                        currentLiabilities: cl[i]!
                    } : null),
                    evalOrNull(16, s != null && ar[i] != null ? {sales: s, accountsReceivable: ar[i]!} : null),
                    evalOrNull(14, avgInv != null && cogs[i] != null ? {cogs: cogs[i]!, inventory: avgInv} : null),
                    evalOrNull(18, avgAp != null && cogs[i] != null ? {cogs: cogs[i]!, accountsPayable: avgAp} : null),
                    evalOrNull(22, s != null && netIncome[i] != null ? {netIncome: netIncome[i]!, sales: s} : null),
                    evalOrNull(25, avgEq != null && netIncome[i] != null ? {
                        netIncome: netIncome[i]!,
                        equity: avgEq
                    } : null),
                ]);
                out[5].push(curR);
                out[6].push(quickR);
                out[9].push(arT);
                out[10].push(invT);
                out[11].push(apT);
                out[14].push(pm);
                out[15].push(roe);
            }
            this.liveRatioRows.value = out;
        } catch (e) {
            // API failure mid-loop — keep whatever the frozen catalog already renders, never a
            // partially-live/partially-fabricated mix.
            this.ratioProvenanceNote.value = `Tỷ số — vẫn hiển thị dữ liệu Excel gốc (Formula Evaluate lỗi: ${String(e)}).`;
        }
    }
}
