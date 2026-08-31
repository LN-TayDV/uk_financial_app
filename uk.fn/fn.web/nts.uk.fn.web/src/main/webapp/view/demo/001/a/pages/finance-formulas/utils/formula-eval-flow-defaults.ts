import type {FormulaEvalSpecDto} from '@view/demo/001/a/pages/finance-formulas/utils/finance-formula-api';

const PROB = '0.25,0.25,0.25,0.25';
const RET = '0.10,0.12,0.08,0.14';
const MKT = '0.08,0.10,0.06,0.12';
const NPV = '-100,30,40,50';

/** Fallback when backend spec has no defaultCashFlows (older FN build). */
const TWO_FLOW_FALLBACK: Record<number, [string, string]> = {
    68: ['100,120', '80,90'],
    78: ['0.6,0.4', '0.10,0.12'],
    206: ['0.6,0.4', '1.2,0.8'],
    207: ['0.6,0.4', '0.10,0.12'],
    214: ['0.6,0.4', '0.18,0.12'],
    270: ['100000,50000', '-0.02,0.01'],
    286: ['0.5,0.3,0.2', '0.05,0.06,0.04'],
    287: ['0.5,0.3,0.2', '2,5,7'],
    316: ['1,2,3,4', '2.1,3.2,3.8,4.5'],
    317: ['1,2,3,4', '2.1,3.2,3.8,4.5'],
    318: ['1,2,3,4', '2.1,3.2,3.8,4.5'],
    388: ['0.6,0.4', '0.04,0.02'],
    454: ['0.6,0.4', '0.04,0.02'],
    455: ['0.6,0.4', '0.04,0.02'],
};

function flowArrayLength(raw: string): number {
    return parseFlowCsv(raw)?.length ?? 0;
}

/** True when all non-empty CF strings parse to the same length (>0). */
function apiFlowDefaultsAligned(spec: FormulaEvalSpecDto, fromApi: {
    cashFlows: string;
    cashFlows2: string;
    cashFlows3: string
}): boolean {
    const lengths: number[] = [];
    if (spec.requiresCashFlows && fromApi.cashFlows.trim()) {
        lengths.push(flowArrayLength(fromApi.cashFlows));
    }
    if (spec.requiresCashFlows2 && fromApi.cashFlows2.trim()) {
        lengths.push(flowArrayLength(fromApi.cashFlows2));
    }
    if (spec.requiresCashFlows3 && fromApi.cashFlows3.trim()) {
        lengths.push(flowArrayLength(fromApi.cashFlows3));
    }
    if (lengths.length === 0) return false;
    const first = lengths[0]!;
    return first > 0 && lengths.every((n) => n === first);
}

function computeFlowFallback(formulaNumber: number, spec: FormulaEvalSpecDto): {
    cashFlows: string;
    cashFlows2: string;
    cashFlows3: string;
} {
    let cashFlows = '';
    let cashFlows2 = '';
    let cashFlows3 = '';
    if (spec.requiresCashFlows3) {
        cashFlows = PROB;
        cashFlows2 = RET;
        cashFlows3 = MKT;
    } else if (spec.requiresCashFlows2) {
        const pair = TWO_FLOW_FALLBACK[formulaNumber];
        cashFlows = pair?.[0] ?? PROB;
        cashFlows2 = pair?.[1] ?? RET;
        // Portfolio-style 2-asset: if generic PROB+RET lengths differ from pair, prefer equal generic pair
        if (!pair && flowArrayLength(cashFlows) !== flowArrayLength(cashFlows2)) {
            cashFlows = '0.6,0.4';
            cashFlows2 = '0.10,0.12';
        }
    } else if (spec.requiresCashFlows) {
        cashFlows = NPV;
    }
    return {cashFlows, cashFlows2, cashFlows3};
}

export type FlowField = 'cashFlows' | 'cashFlows2' | 'cashFlows3';

export type FlowSemantics = Partial<Record<FlowField, { en: string; vi: string; hint: string }>>;

/** Per-formula CF field semantics (risk / portfolio / regression). */
const FLOW_SEMANTICS: Record<number, FlowSemantics> = {
    72: {
        cashFlows: {en: 'Probabilities Pi', vi: 'Xác suất Pi', hint: 'Xác suất từng trạng thái, tổng = 1'},
        cashFlows2: {en: 'Returns Ri', vi: 'Lợi suất Ri', hint: 'Lợi suất tài sản theo từng trạng thái'},
    },
    73: {
        cashFlows: {en: 'Probabilities Pi', vi: 'Xác suất Pi', hint: 'Xác suất từng trạng thái, tổng = 1'},
        cashFlows2: {en: 'Returns Ri', vi: 'Lợi suất Ri', hint: 'Lợi suất tài sản theo từng trạng thái'},
    },
    76: {
        cashFlows: {en: 'Probabilities Pi', vi: 'Xác suất Pi', hint: 'Xác suất từng trạng thái, tổng = 1'},
        cashFlows2: {en: 'Asset returns Ri', vi: 'Lợi suất Ri', hint: 'Lợi suất tài sản theo trạng thái'},
        cashFlows3: {en: 'Market returns Rm', vi: 'Lợi suất Rm', hint: 'Lợi suất thị trường theo trạng thái'},
    },
    78: {
        cashFlows: {en: 'Weights Wi', vi: 'Trọng số Wi', hint: 'Trọng số danh mục, tổng = 1'},
        cashFlows2: {en: 'Returns Ri', vi: 'Lợi suất Ri', hint: 'Lợi suất từng tài sản'},
    },
    206: {
        cashFlows: {en: 'Weights Wi', vi: 'Trọng số Wi', hint: 'Trọng số danh mục'},
        cashFlows2: {en: 'Betas βi', vi: 'Beta βi', hint: 'Beta từng tài sản'},
    },
    207: {
        cashFlows: {en: 'Weights Wi', vi: 'Trọng số Wi', hint: 'Trọng số danh mục'},
        cashFlows2: {en: 'Returns Ri', vi: 'Lợi suất Ri', hint: 'Lợi suất kỳ vọng từng tài sản'},
    },
    214: {
        cashFlows: {en: 'Weights Wi', vi: 'Trọng số Wi', hint: 'Trọng số danh mục'},
        cashFlows2: {en: 'Std dev σi', vi: 'Độ lệch chuẩn σi', hint: 'Độ lệch chuẩn từng tài sản'},
    },
    388: {
        cashFlows: {en: 'Factor betas', vi: 'Beta nhân tố', hint: 'Beta từng nhân tố (CSV)'},
        cashFlows2: {en: 'Factor premiums', vi: 'Phần bù nhân tố', hint: 'Phần bù rủi ro nhân tố (CSV)'},
    },
    454: {
        cashFlows: {en: 'Factor betas', vi: 'Beta nhân tố', hint: 'Beta từng nhân tố (CSV)'},
        cashFlows2: {en: 'Factor premiums', vi: 'Phần bù nhân tố', hint: 'Phần bù rủi ro nhân tố (CSV)'},
    },
    455: {
        cashFlows: {en: 'Factor betas', vi: 'Beta nhân tố', hint: 'Beta từng nhân tố (CSV)'},
        cashFlows2: {en: 'Factor premiums', vi: 'Phần bù nhân tố', hint: 'Phần bù rủi ro nhân tố (CSV)'},
    },
    270: {
        cashFlows: {en: 'Sensitivities', vi: 'Độ nhạy', hint: 'Độ nhạy từng yếu tố (CSV)'},
        cashFlows2: {en: 'Shocks', vi: 'Cú sốc', hint: 'Cú sốc từng yếu tố (CSV)'},
    },
    286: {
        cashFlows: {en: 'Tranche weights', vi: 'Trọng số tranche', hint: 'Trọng số từng tranche'},
        cashFlows2: {en: 'Coupons', vi: 'Coupon', hint: 'Coupon từng tranche (CSV)'},
    },
    287: {
        cashFlows: {en: 'Tranche weights', vi: 'Trọng số tranche', hint: 'Trọng số từng tranche'},
        cashFlows2: {en: 'Maturities', vi: 'Kỳ hạn', hint: 'Kỳ hạn từng tranche (năm)'},
    },
    316: {
        cashFlows: {en: 'X values', vi: 'Giá trị X', hint: 'Biến độc lập (hồi quy)'},
        cashFlows2: {en: 'Y values', vi: 'Giá trị Y', hint: 'Biến phụ thuộc (hồi quy)'},
    },
    317: {
        cashFlows: {en: 'X values', vi: 'Giá trị X', hint: 'Biến độc lập (hồi quy)'},
        cashFlows2: {en: 'Y values', vi: 'Giá trị Y', hint: 'Biến phụ thuộc (hồi quy)'},
    },
    318: {
        cashFlows: {en: 'X values', vi: 'Giá trị X', hint: 'Biến độc lập (hồi quy)'},
        cashFlows2: {en: 'Y values', vi: 'Giá trị Y', hint: 'Biến phụ thuộc (hồi quy)'},
    },
};

const GENERIC_TWO_FLOW: FlowSemantics = {
    cashFlows: {en: 'Series 1', vi: 'Chuỗi 1', hint: 'Chuỗi giá trị thứ nhất (CSV, cùng số phần tử với CF2)'},
    cashFlows2: {en: 'Series 2', vi: 'Chuỗi 2', hint: 'Chuỗi giá trị thứ hai (CSV)'},
};

const GENERIC_THREE_FLOW: FlowSemantics = {
    ...GENERIC_TWO_FLOW,
    cashFlows3: {en: 'Series 3', vi: 'Chuỗi 3', hint: 'Chuỗi giá trị thứ ba (CSV, cùng độ dài CF/CF2)'},
};

export function flowSemantics(formulaNumber: number, spec: FormulaEvalSpecDto): FlowSemantics | null {
    if (spec.requiresCashFlows3) {
        return FLOW_SEMANTICS[formulaNumber] ?? GENERIC_THREE_FLOW;
    }
    if (spec.requiresCashFlows2) {
        return FLOW_SEMANTICS[formulaNumber] ?? GENERIC_TWO_FLOW;
    }
    return null;
}

export function resolveFlowDefaults(
    formulaNumber: number,
    spec: FormulaEvalSpecDto,
): { cashFlows: string; cashFlows2: string; cashFlows3: string } {
    const fallback = computeFlowFallback(formulaNumber, spec);
    const fromApi = {
        cashFlows: spec.defaultCashFlows ?? '',
        cashFlows2: spec.defaultCashFlows2 ?? '',
        cashFlows3: spec.defaultCashFlows3 ?? '',
    };
    const hasApi = fromApi.cashFlows || fromApi.cashFlows2 || fromApi.cashFlows3;
    if (hasApi && apiFlowDefaultsAligned(spec, fromApi)) {
        return fromApi;
    }
    return fallback;
}

export function parseFlowCsv(raw: string): number[] | undefined {
    const trimmed = raw.trim();
    if (!trimmed) return undefined;
    const parts = trimmed.split(',').map((s) => s.trim());
    if (parts.some((p) => p === '' || Number.isNaN(Number(p)))) {
        return undefined;
    }
    return parts.map(Number);
}

export function validateEvaluateFlows(
    spec: FormulaEvalSpecDto,
    raw: { cashFlows: string; cashFlows2: string; cashFlows3: string },
): string | null {
    const fields: FlowField[] = ['cashFlows', 'cashFlows2', 'cashFlows3'];
    const required: FlowField[] = [];
    if (spec.requiresCashFlows) required.push('cashFlows');
    if (spec.requiresCashFlows2) required.push('cashFlows2');
    if (spec.requiresCashFlows3) required.push('cashFlows3');

    const parsed: Partial<Record<FlowField, number[]>> = {};
    for (const f of fields) {
        if (!required.includes(f)) continue;
        const arr = parseFlowCsv(raw[f]);
        if (!arr?.length) {
            return `Nhập ${fieldLabel(f)} — chuỗi số CSV, phân tách bằng dấu phẩy.`;
        }
        parsed[f] = arr;
    }

    if (required.length >= 2) {
        const len0 = parsed[required[0]!]!.length;
        for (let i = 1; i < required.length; i++) {
            const len = parsed[required[i]!]!.length;
            if (len !== len0) {
                return `Các chuỗi ${required.map(fieldLabel).join(', ')} phải có cùng số phần tử (hiện: ${required.map((f) => parsed[f]!.length).join(' / ')}).`;
            }
        }
    }
    return null;
}

function fieldLabel(field: FlowField): string {
    switch (field) {
        case 'cashFlows':
            return 'CF';
        case 'cashFlows2':
            return 'CF2';
        case 'cashFlows3':
            return 'CF3';
    }
}
