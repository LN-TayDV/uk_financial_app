/**
 * CBM 101 — A: SET-CBM-01 Wave 9 — full assumptions registry + live pilot apply
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {computed, reactive, ref} from 'vue';
import {
    CBM_ASSUMPTIONS_STORAGE_KEY,
    clearAssumptionValues,
    loadAssumptionValues,
    saveAssumptionValues,
} from '../../cbm-assumptions-bridge';
import {CbmPilotEngine, type PilotBundle} from '../../001/a/cbm-pilot-engine';
import {postFormulaEvaluate} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';
// @ts-ignore
import bundleJson from '../../001/a/pilot.bundle.json';
// @ts-ignore
import assumptionsJson from './assumptions.bundle.json';

/**
 * #520/#521 — build-up discount rate & cap-table dilution, promoted to the Python FormulaCatalog
 * from studying the CBM Excel model (docs/research/system_audit/T033_PHASE_A_CBM_EXCEL_MODEL.md).
 * The pilot engine keeps replaying the Excel cell formulas locally (client-side, synchronous) for
 * every other cell; these two are additionally cross-checked against the canonical backend
 * formula so this screen's valuation KPIs are backed by the registered catalog, not only by the
 * inline Excel-formula replay.
 */
const BUILDUP_ROW_START = 12;
const BUILDUP_ROW_END = 40;

const REG = defineScreenRegistration({
    path: 'cbm/101/a',
    layout: {screenTitle: 'SET-CBM-01 — Giả định mô hình CBM'},
});

export type AssumptionStatus = 'live' | 'frozen' | 'excluded';

export type Assumption = {
    id: string;
    registryId?: string | null;
    sheet: string;
    a1: string;
    name: string;
    value: number;
    unit?: string;
    group: string;
    section?: string;
    status: AssumptionStatus;
    liveInputId?: string | null;
    affects?: string[];
    note?: string;
};

export type AssumptionsBundle = {
    schemaVersion: string;
    groupOrder: string[];
    groupLabels: Record<string, string>;
    counts: { total: number; live: number; frozen: number; excluded: number };
    assumptions: Assumption[];
};

type FilterMode = 'all' | 'live' | 'frozen';

@Bean(REG)
export class Cbm101A extends ScreenModel {


    // Reads the module-level import directly (not `this.assumptions`) — class fields initialize
    // in declaration order, and `assumptions` is declared later in this class, so it isn't set yet
    // when this field runs.
    readonly values = reactive<Record<string, number>>(
        Object.fromEntries(
            (assumptionsJson as AssumptionsBundle).assumptions
                .filter((a) => a.status !== 'excluded')
                .map((a) => [a.id, a.value]),
        ),
    );
    readonly filter = ref<FilterMode>('all');
    readonly tick = ref(0);
    readonly persistNote = ref('');
    readonly sourceNote =
        'SET registry W11: 18 live drivers → topo DAG. Frozen = defaults (incl. 6 Excel formulas reclass E). Teaching excluded.';
    private readonly engine = new CbmPilotEngine(bundleJson as PilotBundle);
    private readonly pilot = bundleJson as PilotBundle;
    private readonly canonicalCapRate = ref<number | null>(null);
    private readonly canonicalSharesIssued = ref<number | null>(null);
    readonly preview = computed(() => {
        void this.tick.value;
        return {
            cash: this.engine.metricSeries('cf_ending_cash')[0],
            niM12: this.engine.metricSeries('pnl_m_net_income')[11],
            payrollM12: this.engine.metricSeries('pnl_m_payroll')[11],
            tripM8: this.engine.metricSeries('pnl_m_trip')[7],
            capRate: this.engine.metricSeries('val_cap_rate_r1')[0],
            npv: this.engine.metricSeries('val_npv_r1')[0],
            capRateCanonical: this.canonicalCapRate.value,
            sharesIssuedCanonical: this.canonicalSharesIssued.value,
            pilotSchema: this.pilot.schemaVersion ?? '—',
        };
    });
    private readonly assumptionsBundle = assumptionsJson as AssumptionsBundle;
    assumptions :Assumption[]  = this.assumptionsBundle.assumptions.filter((a) => a.status !== 'excluded');
    readonly counts = this.assumptionsBundle.counts;
    readonly schema = this.assumptionsBundle.schemaVersion;
    readonly groups = computed(() => {
        const mode = this.filter.value;
        const map = new Map<string, Assumption[]>();
        for (const a of this.assumptions) {
            if (mode === 'live' && a.status !== 'live') continue;
            if (mode === 'frozen' && a.status !== 'frozen') continue;
            if (!map.has(a.group)) map.set(a.group, []);
            map.get(a.group)!.push(a);
        }
        const order = this.assumptionsBundle.groupOrder;
        const labels = this.assumptionsBundle.groupLabels;
        return order
            .filter((g) => map.has(g))
            .map((g) => ({
                id: g,
                title: labels[g] ?? g,
                inputs: map.get(g)!,
                liveCount: map.get(g)!.filter((x) => x.status === 'live').length,
            }));
    });

    destroy(): void | Promise<void> {
        throw new Error("Method not implemented.");
    }

    setFilter(mode: FilterMode): void {
        this.filter.value = mode;
    }

    onEdit(id: string): void {
        const a = this.assumptions.find((x) => x.id === id);
        if (!a) return;
        if (a.status === 'live') this.apply();
        else this.persist();
    }

    apply(): void {
        const patch: Record<string, number> = {};
        for (const a of this.assumptions) {
            if (a.status !== 'live' || !a.liveInputId) continue;
            const n = Number(this.values[a.id]);
            if (Number.isFinite(n)) patch[a.liveInputId] = n;
        }
        this.engine.setInputs(patch);
        this.persist();
        this.tick.value++;
        void this.refreshCanonicalValuation();
    }

    reset(): void {
        this.engine.resetInputs();
        for (const a of this.assumptions) {
            if (a.status === 'live' && a.liveInputId) {
                this.values[a.id] = this.engine.getInputValue(a.liveInputId);
            } else {
                this.values[a.id] = a.value;
            }
        }
        try {
            clearAssumptionValues();
        } catch {
            /* ignore */
        }
        this.persistNote.value = 'Đã reset Excel baseline';
        this.tick.value++;
        void this.refreshCanonicalValuation();
    }

    persist(): void {
        try {
            const payload: Record<string, number> = {};
            for (const a of this.assumptions) {
                const n = Number(this.values[a.id]);
                if (Number.isFinite(n)) payload[a.id] = n;
            }
            saveAssumptionValues(payload);
            this.persistNote.value = `Đã lưu ${Object.keys(payload).length} giá trị → ${CBM_ASSUMPTIONS_STORAGE_KEY}`;
        } catch {
            this.persistNote.value = 'Không lưu được localStorage';
        }
    }

    openLive(): void {
        navigateToScreenId('CBM001_A');
    }

    openHub(): void {
        navigateToScreenId('CBM000_A');
    }

    openStaffTrip(): void {
        navigateToScreenId('CBM006_A');
    }

    init(): void {
    }

    mount(): void {
        this.restore();
        this.apply();
    }

    /** Rows FIN-VALUE_DB!C12:C40 — the discount-rate build-up column, live inputs substituted. */
    private buildBuildUpComponents(): number[] {
        const values: number[] = [];
        for (let row = BUILDUP_ROW_START; row <= BUILDUP_ROW_END; row++) {
            const a1 = `C${row}`;
            const liveInput = this.pilot.editableInputs.find(
                (i) => i.sheet === 'FIN-VALUE_DB' && i.a1 === a1,
            );
            if (liveInput) {
                values.push(this.engine.getInputValue(liveInput.id));
            } else {
                const cached = this.pilot.cells[`FIN-VALUE_DB!${a1}`];
                values.push(typeof cached === 'number' ? cached : 0);
            }
        }
        return values;
    }

    /**
     * Cross-checks the discount-rate build-up (#520) and cap-table dilution (#521) against the
     * canonical Python FormulaCatalog, so the valuation KPIs are backed by the registered catalog
     * formula rather than only by the pilot engine's inline Excel-formula replay. Best-effort:
     * failures leave the canonical KPI as "—" without blocking the (already-applied) live preview.
     */
    private async refreshCanonicalValuation(): Promise<void> {
        try {
            const components = this.buildBuildUpComponents();
            const rateRes = await postFormulaEvaluate({formulaNumber: 520, cashFlows: components});
            this.canonicalCapRate.value =
                rateRes.supported && typeof rateRes.result === 'number' ? rateRes.result : null;
        } catch {
            this.canonicalCapRate.value = null;
        }

        try {
            const existingShares =
                (this.pilot.cells['FIN-VALUE_CWS!D45'] ?? 0) + (this.pilot.cells['FIN-VALUE_CWS!D46'] ?? 0);
            const targetPct = this.pilot.cells['FIN-VALUE_CWS!G52'];
            if (typeof targetPct === 'number' && targetPct > 0 && targetPct < 1) {
                const sharesRes = await postFormulaEvaluate({
                    formulaNumber: 521,
                    params: {existingShares, newInvestorOwnershipPct: targetPct},
                });
                this.canonicalSharesIssued.value =
                    sharesRes.supported && typeof sharesRes.result === 'number' ? sharesRes.result : null;
            } else {
                this.canonicalSharesIssued.value = null;
            }
        } catch {
            this.canonicalSharesIssued.value = null;
        }
        this.tick.value++;
    }

    private restore(): void {
        try {
            const data = loadAssumptionValues();
            if (!Object.keys(data).length) return;
            for (const a of this.assumptions) {
                if (typeof data[a.id] === 'number') this.values[a.id] = data[a.id];
            }
            this.persistNote.value = 'Đã khôi phục từ localStorage (đồng bộ cbm/001)';
        } catch {
            /* ignore */
        }
    }
}
