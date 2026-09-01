/**
 * CBM 001 — A: Wave 12 — STAFF Exec FTE + COSM/DEV/OPEX + valuation live
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {computed, ref, shallowRef} from 'vue';
import {
    liveInputPatchFromAssumptions,
    loadAssumptionValues,
} from '../../cbm-assumptions-bridge';
import {chartToOption, chartsForScreen, overlayEngineSeries} from '../../cbm-charts';
import {fmtMetric, fmtMoney, fmtPct} from '../../cbm-format';
import assumptionsJson from '../../101/a/assumptions.bundle.json';
import {CbmPilotEngine, type PilotBundle} from './cbm-pilot-engine';
import bundleJson from './pilot.bundle.json';

const CBM001_A_REG = defineScreenRegistration({
    path: 'cbm/001/a',
    layout: {screenTitle: 'CBM Pilot — P&L / CF / BS / Valuation (Excel→Web)'},
});

@Bean(CBM001_A_REG)
export class Cbm001A extends ScreenModel {
    private readonly engine = new CbmPilotEngine(bundleJson as PilotBundle);
    private readonly bundle = bundleJson as PilotBundle;

    readonly inputMeta = this.bundle.editableInputs;
    /** 18 true live SET drivers only — calculated cells (rent/AP/AR/Inv/CAPEX/TechOps) excluded */
    readonly capacity = ref(this.engine.getInputValue('inp_fcast_capacity'));
    readonly mixM10 = ref(this.engine.getInputValue('inp_mix_m10'));
    readonly mixM11 = ref(this.engine.getInputValue('inp_mix_m11'));
    readonly mixM12 = ref(this.engine.getInputValue('inp_mix_m12'));
    readonly opexPatentM1 = ref(this.engine.getInputValue('inp_opex_patent_m1'));
    readonly cosmTradeM10 = ref(this.engine.getInputValue('inp_cosm_trade_m10'));
    readonly cosmHostM1 = ref(this.engine.getInputValue('inp_cosm_host_m1'));
    readonly devHostM12 = ref(this.engine.getInputValue('inp_dev_host_m12'));
    readonly devSoftM1 = ref(this.engine.getInputValue('inp_dev_soft_m1'));
    readonly rfR1 = ref(this.engine.getInputValue('inp_rf_r1'));
    readonly sizePremR1 = ref(this.engine.getInputValue('inp_size_prem_r1'));
    readonly founderRiskR1 = ref(this.engine.getInputValue('inp_founder_risk_r1'));
    readonly staffCeoAnnual = ref(this.engine.getInputValue('inp_staff_ceo_annual'));
    readonly staffCeoFteM12 = ref(this.engine.getInputValue('inp_staff_ceo_fte_m12'));
    readonly staffCeoAdj = ref(this.engine.getInputValue('inp_staff_ceo_adj'));
    readonly staffCioAdj = ref(this.engine.getInputValue('inp_staff_cio_adj'));
    readonly tripAirfare = ref(this.engine.getInputValue('inp_trip_ds_airfare'));
    readonly tripCountM8 = ref(this.engine.getInputValue('inp_trip_ds_count_m8'));
    readonly parityLog = shallowRef(this.engine.parityReport());
    readonly tick = ref(0);

    readonly annualLabels = this.bundle.annualPeriodLabels;
    readonly monthlyLabels =
        this.bundle.monthlyPeriodLabels ?? Array.from({length: 12}, (_, i) => `M${i + 1}`);

    private rowsOfKind(kind: string) {
        void this.tick.value;
        return this.engine.metricsByKind(kind).map((m) => {
            const values = this.engine.metricSeries(m.id);
            const row: Record<string, string | number> = {id: m.id, metric: m.label};
            for (let i = 0; i < m.series.length; i++) {
                row[m.series[i].periodLabel] = values[i];
            }
            return row;
        });
    }

    readonly annualRows = computed(() => this.rowsOfKind('annual'));
    readonly cfRows = computed(() => this.rowsOfKind('annual-cf'));
    readonly valuationRows = computed(() => this.rowsOfKind('valuation'));
    readonly ratioRows = computed(() => this.rowsOfKind('annual-ratio'));
    readonly bsRows = computed(() => {
        void this.tick.value;
        const cached = this.rowsOfKind('annual-bs');
        const live = this.engine.metricsByKind('annual-bs-live').map((m) => {
            const values = this.engine.metricSeries(m.id);
            const row: Record<string, string | number> = {id: m.id, metric: m.label};
            for (const p of this.annualLabels) row[p] = NaN;
            row['YR 1'] = values[0];
            return row;
        });
        return [...cached, ...live];
    });

    readonly monthlyRows = computed(() => {
        void this.tick.value;
        const keep = new Set([
            'rev_units',
            'pnl_m_revenue',
            'pnl_m_marketing',
            'pnl_m_techops',
            'pnl_m_payroll',
            'pnl_m_trip',
            'pnl_m_net_income',
            'wc_ar_delta',
            'wc_inv_delta',
            'wc_ap_delta',
            'capex_spend',
        ]);
        const fromMonthly = this.engine
            .metricsByKind('monthly-yr1')
            .filter((m) => keep.has(m.id));
        const fromWc = this.engine.metricsByKind('monthly-wc');
        const fromCx = this.engine.metricsByKind('monthly-capex');
        return [...fromMonthly, ...fromWc, ...fromCx]
            .filter((m) => keep.has(m.id))
            .map((m) => {
                const values = this.engine.metricSeries(m.id);
                const row: Record<string, string | number> = {id: m.id, metric: m.label};
                for (let i = 0; i < m.series.length; i++) {
                    row[m.series[i].periodLabel] = values[i];
                }
                return row;
            });
    });

    readonly marginChartOption = computed(() => {
        void this.tick.value;
        return {
            grid: {left: 56, right: 16, top: 40, bottom: 36, containLabel: true},
            tooltip: {trigger: 'axis'},
            legend: {top: 4, data: ['Gross Margin %'], textStyle: {fontSize: 11}},
            xAxis: {type: 'category', data: this.annualLabels},
            yAxis: {
                type: 'value',
                name: '%',
                nameGap: 8,
                axisLabel: {formatter: (v: number) => `${(v * 100).toFixed(0)}%`},
            },
            series: [
                {
                    name: 'Gross Margin %',
                    type: 'line',
                    data: this.engine.metricSeries('gross_margin_pct'),
                    smooth: true,
                },
            ],
        };
    });

    readonly cashChartOption = computed(() => {
        void this.tick.value;
        return {
            grid: {left: 64, right: 16, top: 40, bottom: 36, containLabel: true},
            tooltip: {trigger: 'axis'},
            legend: {top: 4, data: ['Cash — ending'], textStyle: {fontSize: 11}},
            xAxis: {type: 'category', data: this.annualLabels},
            yAxis: {type: 'value', name: 'USD', nameGap: 8},
            series: [
                {
                    name: 'Cash — ending',
                    type: 'line',
                    data: this.engine.metricSeries('cf_ending_cash'),
                    smooth: true,
                    areaStyle: {opacity: 0.06},
                },
            ],
        };
    });

    readonly niChartOption = computed(() => {
        void this.tick.value;
        return {
            grid: {left: 64, right: 16, top: 40, bottom: 36, containLabel: true},
            tooltip: {trigger: 'axis'},
            legend: {top: 4, data: ['Revenue', 'Net Income'], textStyle: {fontSize: 11}},
            xAxis: {type: 'category', data: this.monthlyLabels},
            yAxis: {type: 'value', name: 'USD', nameGap: 8},
            series: [
                {
                    name: 'Revenue',
                    type: 'line',
                    data: this.engine.metricSeries('pnl_m_revenue'),
                    smooth: true,
                },
                {
                    name: 'Net Income',
                    type: 'line',
                    data: this.engine.metricSeries('pnl_m_net_income'),
                    smooth: true,
                },
            ],
        };
    });

    readonly liveSummary = computed(() => {
        void this.tick.value;
        const ni = this.engine.metricSeries('pnl_m_net_income');
        return {
            e10: this.engine.metricSeries('product_revenue')[0],
            d9: this.engine.metricSeries('cf_ar_adj')[0],
            d18: this.engine.metricSeries('cf_capex')[0],
            d28: this.engine.metricSeries('cf_ending_cash')[0],
            niM12: ni[ni.length - 1],
            payrollM12: (() => {
                const p = this.engine.metricSeries('pnl_m_payroll');
                return p[p.length - 1];
            })(),
            capRate: this.engine.metricSeries('val_cap_rate_r1')[0],
            npv: this.engine.metricSeries('val_npv_r1')[0],
            own: this.engine.metricSeries('val_ownership_r1')[0],
            bsBal: (() => {
                const a = this.engine.metricSeries('bs_total_assets')[0];
                const le = this.engine.metricSeries('bs_total_l_and_e')[0];
                return Number.isFinite(a) && Number.isFinite(le) && Math.abs(a - le) < 1e-2;
            })(),
        };
    });

    readonly kpiItems = computed(() => {
        const s = this.liveSummary.value;
        return [
            {label: 'Cash YR1', cell: fmtMoney(s.d28), hint: 'CF ending'},
            {label: 'NI M12', cell: fmtMoney(s.niM12), hint: 'tháng'},
            {label: 'CAP RATE', cell: fmtPct(s.capRate), hint: 'R1'},
            {label: 'NPV', cell: fmtMoney(s.npv), hint: 'First Round'},
            {label: 'Ownership', cell: fmtPct(s.own), hint: 'R1'},
        ];
    });

    readonly catalogChartOptions = computed(() => {
        void this.tick.value;
        return chartsForScreen('cbm/001/a').map((c) => ({
            id: c.id,
            title: c.title,
            sheet: c.sheet,
            excelName: c.excelName,
            option: chartToOption(
                overlayEngineSeries(c, (id) => this.engine.chartSeries(id).values),
            ),
        }));
    });

    readonly sourceNote =
        'W11: 19 CHARTDAT packs · 18 live drivers · L3–L5 validated. Calculated cells not editable.';

    readonly setBridgeNote = ref('');

    fmtCell(metricId: unknown, v: unknown) {
        return fmtMetric(metricId, v);
    }

    /** Apply live inputs saved on SET-CBM-01 (cbm/101). */
    applyFromSet(): number {
        const assumptions = (
            assumptionsJson as {
                assumptions: Array<{
                    id: string;
                    status: string;
                    liveInputId?: string | null;
                    value: number;
                }>;
            }
        ).assumptions;
        const saved = loadAssumptionValues();
        const patch = liveInputPatchFromAssumptions(assumptions, {
            ...Object.fromEntries(assumptions.map((a) => [a.id, a.value])),
            ...saved,
        });
        const n = Object.keys(patch).length;
        if (n) {
            this.engine.setInputs(patch);
            this.syncInputRefsFromEngine();
            this.parityLog.value = this.engine.parityReport();
            this.tick.value++;
        }
        this.setBridgeNote.value = n
            ? `Đã áp ${n} giả định live từ SET (cbm/101)`
            : 'Chưa có giả định live từ SET — dùng baseline bundle';
        return n;
    }

    private syncInputRefsFromEngine(): void {
        this.capacity.value = this.engine.getInputValue('inp_fcast_capacity');
        this.mixM10.value = this.engine.getInputValue('inp_mix_m10');
        this.mixM11.value = this.engine.getInputValue('inp_mix_m11');
        this.mixM12.value = this.engine.getInputValue('inp_mix_m12');
        this.opexPatentM1.value = this.engine.getInputValue('inp_opex_patent_m1');
        this.cosmTradeM10.value = this.engine.getInputValue('inp_cosm_trade_m10');
        this.cosmHostM1.value = this.engine.getInputValue('inp_cosm_host_m1');
        this.devHostM12.value = this.engine.getInputValue('inp_dev_host_m12');
        this.devSoftM1.value = this.engine.getInputValue('inp_dev_soft_m1');
        this.rfR1.value = this.engine.getInputValue('inp_rf_r1');
        this.sizePremR1.value = this.engine.getInputValue('inp_size_prem_r1');
        this.founderRiskR1.value = this.engine.getInputValue('inp_founder_risk_r1');
        this.staffCeoAnnual.value = this.engine.getInputValue('inp_staff_ceo_annual');
        this.staffCeoFteM12.value = this.engine.getInputValue('inp_staff_ceo_fte_m12');
        this.staffCeoAdj.value = this.engine.getInputValue('inp_staff_ceo_adj');
        this.staffCioAdj.value = this.engine.getInputValue('inp_staff_cio_adj');
        this.tripAirfare.value = this.engine.getInputValue('inp_trip_ds_airfare');
        this.tripCountM8.value = this.engine.getInputValue('inp_trip_ds_count_m8');
    }

    applyInput(): void {
        this.engine.setInputs({
            inp_fcast_capacity: Number(this.capacity.value),
            inp_mix_m10: Number(this.mixM10.value),
            inp_mix_m11: Number(this.mixM11.value),
            inp_mix_m12: Number(this.mixM12.value),
            inp_opex_patent_m1: Number(this.opexPatentM1.value),
            inp_cosm_trade_m10: Number(this.cosmTradeM10.value),
            inp_cosm_host_m1: Number(this.cosmHostM1.value),
            inp_dev_host_m12: Number(this.devHostM12.value),
            inp_dev_soft_m1: Number(this.devSoftM1.value),
            inp_rf_r1: Number(this.rfR1.value),
            inp_size_prem_r1: Number(this.sizePremR1.value),
            inp_founder_risk_r1: Number(this.founderRiskR1.value),
            inp_staff_ceo_annual: Number(this.staffCeoAnnual.value),
            inp_staff_ceo_fte_m12: Number(this.staffCeoFteM12.value),
            inp_staff_ceo_adj: Number(this.staffCeoAdj.value),
            inp_staff_cio_adj: Number(this.staffCioAdj.value),
            inp_trip_ds_airfare: Number(this.tripAirfare.value),
            inp_trip_ds_count_m8: Number(this.tripCountM8.value),
        });
        this.parityLog.value = this.engine.parityReport();
        this.tick.value++;
    }

    resetInput(): void {
        this.engine.resetInputs();
        this.syncInputRefsFromEngine();
        this.parityLog.value = this.engine.parityReport();
        this.tick.value++;
        this.setBridgeNote.value = 'Reset baseline bundle (SET bridge chưa áp lại)';
    }

    openHub(): void {
        navigateToScreenId('CBM000_A');
    }

    openSet(): void {
        navigateToScreenId('CBM101_A');
    }

    init(): void {}
    mount(): void {
        this.applyFromSet();
        this.parityLog.value = this.engine.parityReport();
        this.tick.value++;
    }
}
