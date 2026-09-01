/**
 * SBIZ 009 — A: Điểm hòa vốn (break-even analysis)
 *
 * Phase D of SMALL_BUSINESS_IMPLEMENTATION_PLAN.md's recommended first slice — proves the full
 * stack (entry on sbiz/001/a → localStorage → real Formula Evaluate call → display) using formulas
 * already registered and dispatched, zero backend change (SMALL_BUSINESS_FORMULA_MODEL.md):
 *   #137 breakEvenQuantity(fixedCost, price, variableCost)
 *   #138 contributionMargin(price, variableCost)
 *   #396 breakevenRevenue(fixedCost, variableCostRatio)   [variableCostRatio = 1 - CMR]
 * Calculation is button-triggered (`calculate()`), never auto-run on mount, per the brief's
 * "không tự động chạy tất cả mọi calculation khi mở màn hình" rule. Chart follows the
 * table→button→modal pattern (TableChartModal), sharing the exact same result the KPI/table show —
 * never a second, hardcoded dataset.
 *
 * Day 9 extension (SMALL_BUSINESS_IMPLEMENTATION_PROGRESS.md) — the fuller G01 spec additionally
 * wants: a current-quantity input, margin of safety, units-above-break-even, and a
 * PROFITABLE/AT_BREAK_EVEN/LOSS/INVALID status. `#138` (CM) is fetched and checked BEFORE #137/#396
 * are ever called: when price <= variableCost (CM <= 0), break-even is economically meaningless
 * (dividing fixed cost by a non-positive contribution gives a negative/infinite/nonsensical
 * quantity) — the screen must say NO ECONOMIC BREAK-EVEN, not compute and display that nonsense
 * number, per the brief's explicit edge-case rule.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';
import {postFormulaEvaluate} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';
import {loadProducts, type SbizProduct} from '../../sbiz-products';
import {fmtMoney, fmtPct, fmtUnits} from '../../sbiz-format';

const REG = defineScreenRegistration({
    path: 'sbiz/009/a',
    layout: {screenTitle: 'SBIZ — Điểm hòa vốn'},
});

export type BreakEvenStatus = 'PROFITABLE' | 'AT_BREAK_EVEN' | 'LOSS' | 'INVALID';

/**
 * Pure, exported (not a class method) so the edge case the brief explicitly calls out — no
 * observation entered (qty<=0) reads as neutral AT_BREAK_EVEN, not a false LOSS/PROFITABLE claim —
 * is directly unit-testable without a VM instance or network mock.
 */
export function breakEvenStatusOf(currentQuantity: number, breakEvenUnits: number): BreakEvenStatus {
    if (currentQuantity <= 0) return 'AT_BREAK_EVEN';
    const diff = currentQuantity - breakEvenUnits;
    if (Math.abs(diff) < 1e-9) return 'AT_BREAK_EVEN';
    return diff > 0 ? 'PROFITABLE' : 'LOSS';
}

type BreakEvenResult = {
    productId: string;
    cmPerUnit: number;
    cmr: number;
    breakEvenUnits: number | null;
    breakEvenRevenue: number | null;
    currentQuantity: number;
    unitsAboveBreakEven: number | null;
    marginOfSafety: number | null; // ratio, e.g. 0.25 = 25% above break-even
    status: BreakEvenStatus;
    invalidReason: string | null;
};

@Bean(REG)
export class Sbiz009A extends ScreenModel {
    readonly products = ref<SbizProduct[]>(loadProducts());
    readonly selectedProductId = ref<string>(this.products.value[0]?.id ?? '');
    readonly currentQuantity = ref<number>(0);
    readonly loading = ref(false);
    readonly errorMessage = ref('');
    readonly result = ref<BreakEvenResult | null>(null);
    readonly chartModalOpen = ref(false);

    readonly productOptions = computed(() =>
        this.products.value.map((p) => ({id: p.id, title: p.name || '(chưa đặt tên)'})),
    );

    readonly selectedProduct = computed(
        () => this.products.value.find((p) => p.id === this.selectedProductId.value) ?? null,
    );

    readonly statusLabel = computed(() => {
        const s = this.result.value?.status;
        if (s === 'PROFITABLE') return 'CÓ LÃI (trên điểm hòa vốn)';
        if (s === 'AT_BREAK_EVEN') return 'ĐÚNG ĐIỂM HÒA VỐN';
        if (s === 'LOSS') return 'LỖ (dưới điểm hòa vốn)';
        if (s === 'INVALID') return 'KHÔNG CÓ ĐIỂM HÒA VỐN KINH TẾ';
        return '';
    });

    readonly kpiItems = computed(() => {
        const r = this.result.value;
        if (!r) return [];
        if (r.status === 'INVALID') {
            return [{label: 'Contribution margin / sp', cell: fmtMoney(r.cmPerUnit), hint: 'Formula #138'}];
        }
        const items = [
            {label: 'Contribution margin / sp', cell: fmtMoney(r.cmPerUnit), hint: 'Formula #138'},
            {label: 'Tỷ lệ CM (CMR)', cell: fmtPct(r.cmr), hint: 'CM / Giá bán'},
            {label: 'Sản lượng hòa vốn', cell: fmtUnits(r.breakEvenUnits), hint: 'Formula #137'},
            {label: 'Doanh thu hòa vốn', cell: fmtMoney(r.breakEvenRevenue), hint: 'Formula #396'},
        ];
        if (r.currentQuantity > 0) {
            items.push(
                {label: 'Sản lượng hiện tại', cell: fmtUnits(r.currentQuantity), hint: 'Nhập tay'},
                {
                    label: 'Trên/dưới hòa vốn',
                    cell: fmtUnits(r.unitsAboveBreakEven),
                    hint: 'Sản lượng hiện tại − hòa vốn',
                },
                {
                    label: 'Biên an toàn (margin of safety)',
                    cell: fmtPct(r.marginOfSafety),
                    hint: '(Hiện tại − hòa vốn) / hiện tại',
                },
            );
        }
        return items;
    });

    readonly chartOption = computed(() => {
        const p = this.selectedProduct.value;
        const r = this.result.value;
        if (!p || !r || r.status === 'INVALID' || r.breakEvenUnits == null || r.breakEvenUnits <= 0) return {};
        const maxQ = Math.ceil(Math.max(r.breakEvenUnits, r.currentQuantity) * 2);
        const step = Math.max(1, Math.round(maxQ / 20));
        const qs: number[] = [];
        for (let q = 0; q <= maxQ; q += step) qs.push(q);
        const profits = qs.map((q) => r.cmPerUnit * q - p.fixedCost);
        return {
            grid: {left: 64, right: 16, top: 40, bottom: 36, containLabel: true},
            tooltip: {trigger: 'axis'},
            legend: {top: 4, data: ['Lợi nhuận'], textStyle: {fontSize: 11}},
            xAxis: {type: 'category', name: 'Sản lượng (Q)', data: qs},
            yAxis: {type: 'value', name: '₫'},
            series: [
                {
                    name: 'Lợi nhuận',
                    type: 'line',
                    data: profits,
                    smooth: true,
                    markLine: {
                        symbol: 'none',
                        label: {formatter: 'Hòa vốn'},
                        data: [{xAxis: String(Math.round(r.breakEvenUnits))}],
                    },
                },
            ],
        };
    });

    init(): void {
    }

    mount(): void {
        this.products.value = loadProducts();
        if (!this.selectedProductId.value) this.selectedProductId.value = this.products.value[0]?.id ?? '';
    }

    destroy(): void {
    }

    selectProduct(id: string): void {
        this.selectedProductId.value = id;
        this.result.value = null;
        this.errorMessage.value = '';
    }

    async calculate(): Promise<void> {
        const p = this.selectedProduct.value;
        if (!p) return;
        this.loading.value = true;
        this.errorMessage.value = '';
        const qty = Number.isFinite(this.currentQuantity.value) ? this.currentQuantity.value : 0;
        try {
            const cmRes = await postFormulaEvaluate({
                formulaNumber: 138,
                params: {price: p.price, variableCost: p.variableCost},
            });
            if (!cmRes.supported || cmRes.result == null) {
                this.errorMessage.value = 'Formula Evaluate không trả kết quả hợp lệ (#138).';
                return;
            }
            const cmPerUnit = cmRes.result;
            const cmr = p.price !== 0 ? cmPerUnit / p.price : NaN;

            // NO ECONOMIC BREAK-EVEN: price <= variable cost — do not call #137/#396, which would
            // divide fixedCost by a non-positive number and produce a negative/infinite quantity.
            if (cmPerUnit <= 0) {
                this.result.value = {
                    productId: p.id,
                    cmPerUnit,
                    cmr,
                    breakEvenUnits: null,
                    breakEvenRevenue: null,
                    currentQuantity: qty,
                    unitsAboveBreakEven: null,
                    marginOfSafety: null,
                    status: 'INVALID',
                    invalidReason: `Giá bán (${p.price.toLocaleString('vi-VN')} ₫) không lớn hơn chi phí biến đổi (${p.variableCost.toLocaleString('vi-VN')} ₫/sp) — mỗi sản phẩm bán ra lỗ thêm, không có sản lượng nào bù được chi phí cố định.`,
                };
                return;
            }

            const [beRes, revRes] = await Promise.all([
                postFormulaEvaluate({
                    formulaNumber: 137,
                    params: {fixedCost: p.fixedCost, price: p.price, variableCost: p.variableCost},
                }),
                postFormulaEvaluate({
                    formulaNumber: 396,
                    params: {fixedCost: p.fixedCost, variableCostRatio: 1 - cmr},
                }),
            ]);
            if (!beRes.supported || beRes.result == null || !revRes.supported || revRes.result == null) {
                this.errorMessage.value = 'Formula Evaluate không trả kết quả hợp lệ (#137/#396).';
                return;
            }
            const breakEvenUnits = beRes.result;
            const unitsAboveBreakEven = qty > 0 ? qty - breakEvenUnits : null;
            const marginOfSafety = qty > 0 ? (qty - breakEvenUnits) / qty : null;
            this.result.value = {
                productId: p.id,
                cmPerUnit,
                cmr,
                breakEvenUnits,
                breakEvenRevenue: revRes.result,
                currentQuantity: qty,
                unitsAboveBreakEven,
                marginOfSafety,
                status: breakEvenStatusOf(qty, breakEvenUnits),
                invalidReason: null,
            };
        } catch (e) {
            this.errorMessage.value = e instanceof Error ? e.message : 'Lỗi gọi Formula Evaluate.';
        } finally {
            this.loading.value = false;
        }
    }

    openChart(): void {
        this.chartModalOpen.value = true;
    }
}
