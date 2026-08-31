import type {PathInputSourceKind} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';
import {DATA_SOURCE_TAXONOMY} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';
import {hintForParamKey} from '@view/demo/001/a/pages/finance-formulas/data/formula-param-upstream-hints';

/** Giải thích badge cho user — không dùng thuật ngữ dev. */
const USER_KIND: Record<
    PathInputSourceKind | 'output',
    { full: string; explain: string }
> = {
    bctc: {
        full: 'Báo cáo tài chính',
        explain: 'Số liệu đã công bố trên Balance sheet, Income statement hoặc Cash flow.',
    },
    manual: {
        full: 'Báo cáo tài chính',
        explain: 'Nhập từ BCTC hoặc sổ kế toán công ty.',
    },
    market: {
        full: 'Thị trường',
        explain: 'Giá, lãi suất, chỉ số giao dịch — lấy từ sàn, Bloomberg, Reuters, ngân hàng CP.',
    },
    statistical: {
        full: 'Thống kê / xác suất',
        explain: 'Bảng kịch bản, chuỗi lợi suất, ma trận cov — ước lượng từ lịch sử hoặc model.',
    },
    assumption: {
        full: 'Giả định / dự báo',
        explain: 'Số do analyst hoặc model dự báo — chưa có sẵn trên BCTC/thị trường.',
    },
    reference: {
        full: 'Tham chiếu',
        explain: 'Tra cứu sách, database ngành, rating agency, Damodaran/CFA benchmark.',
    },
    flow_array: {
        full: 'Vector dòng tiền',
        explain: 'Bảng nhiều kỳ — trọng số danh mục, FCFF[], lãi suất theo kỳ.',
    },
    calculate: {
        full: 'Tính từ công thức khác',
        explain: 'Chạy công thức catalog trước, lấy output làm input bước này.',
    },
    chain: {
        full: 'Kết quả bước trước',
        explain: 'Đã tính trong cùng lộ trình — không mở nguồn ngoài, không nhập lại.',
    },
    output: {
        full: 'Kết quả công thức',
        explain: 'Output sau khi evaluate.',
    },
};

export type PathInputFetchNote = {
    kindShort: string;
    kindFull: string;
    kindExplain: string;
    paramLabel: string;
    what: string;
    whereToFetch: string;
    steps: string[];
};

export type FetchOriginInput = {
    id: string;
    label: string;
    meaning: string;
    sourceKind: PathInputSourceKind;
    dataOriginResolved: string;
    isExternal: boolean;
    fromFormulaNumber?: number;
    fromStepTitle?: string;
    sourceFormulaNumber?: number;
};

function kindShort(kind: PathInputSourceKind): string {
    if (kind === 'manual') return DATA_SOURCE_TAXONOMY.bctc.short;
    return DATA_SOURCE_TAXONOMY[kind]?.short ?? kind;
}

function labelFetchTemplate(label: string, id: string): string | undefined {
    const key = `${id} ${label}`.toLowerCase();
    if (/\bpi\b|prob|probability/.test(key)) {
        return 'Lập bảng kịch bản: mỗi dòng = một trạng thái (boom / bình thường / suy thoái…). Cột Pi = xác suất (%) — tổng Pi phải = 100%. Nguồn: dự báo vĩ mô nội bộ, tần suất lịch sử, hoặc Monte Carlo.';
    }
    if (/\bri\b|\brm\b|return/.test(key) && !/firm|form/.test(key)) {
        return 'Cùng bảng kịch bản với Pi[]: cột Ri (hoặc Rm) = lợi suất tài sản/thị trường trong từng trạng thái (%). Nguồn: lịch sử cổ phiếu/trái phiếu theo scenario, hoặc implied từ CAPM.';
    }
    if (/^e\(r\)|expectedreturn|er_in|er\b/.test(key)) {
        return undefined; // chain handled separately
    }
    if (/^rf\b|riskfree/.test(key)) {
        return 'Lấy lãi suất trái phiếu chính phủ cùng kỳ (vd. UST 10Y, JGB) — Bloomberg, Fed, ngân hàng CP. Hoặc chạy công thức bond yield #45–46.';
    }
    if (/^ca\b|currentassets/.test(key)) {
        return 'Mở BCTC → Balance sheet → dòng Current Assets (Tài sản ngắn hạn), cột kỳ báo cáo đang phân tích.';
    }
    if (/^cl\b|currentliab/.test(key)) {
        return 'Mở BCTC → Balance sheet → dòng Current Liabilities (Nợ ngắn hạn), cùng kỳ với CA.';
    }
    if (/ebit/.test(key)) {
        return 'Mở BCTC → Income statement → Operating profit / EBIT (Lợi nhuận hoạt động trước lãi vay & thuế).';
    }
    if (/dep|amort|d&a/.test(key)) {
        return 'Mở BCTC → Cash flow statement → add-back Depreciation & Amortization; hoặc notes P&L.';
    }
    if (/capex|cap ex/.test(key)) {
        return 'Mở BCTC → Cash flow investing (CFI) → chi mua TSCĐ (CapEx); thường lấy giá trị tuyệt đối.';
    }
    if (/cov|correlation|sigma|variance|std/.test(key)) {
        return 'Ước lượng từ chuỗi lợi suất lịch sử hoặc bảng Pi[]/Ri[]/Rm[] cùng kỳ — xem bước variance/covariance trong lộ trình.';
    }
    if (/weight|wi\b/.test(key)) {
        return 'Nhập trọng số danh mục Wi[] — tổng = 100%. Nguồn: allocation policy hoặc optimizer Markowitz.';
    }
    if (/beta|β/.test(key)) {
        return 'Regression lợi suất cổ phiếu lên index (60M daily/monthly) — hoặc chạy #80 Cov/Var trong lộ trình CAPM.';
    }
    return undefined;
}

export function buildUserFetchNote(input: FetchOriginInput): PathInputFetchNote {
    const kind = input.sourceKind;
    const meta = USER_KIND[kind] ?? USER_KIND.reference;
    const what = input.meaning?.trim() || input.label;
    const steps: string[] = [];

    let whereToFetch: string;

    if (!input.isExternal) {
        const stepRef = input.fromFormulaNumber
            ? `#${input.fromFormulaNumber}${input.fromStepTitle ? ` (${input.fromStepTitle})` : ''}`
            : 'bước trước';
        whereToFetch = `Không lấy từ BCTC/thị trường — dùng kết quả đã tính ở bước ${stepRef} trong lộ trình này.`;
        steps.push(`Mở lộ trình → xem kết quả bước ${stepRef}.`);
        steps.push(`Copy giá trị output \`${input.label}\` — không gõ lại từ nguồn ngoài.`);
    } else if (kind === 'calculate' && input.sourceFormulaNumber) {
        whereToFetch = `Chạy công thức #${input.sourceFormulaNumber} trước → lấy output làm \`${input.label}\`. ${input.dataOriginResolved}`;
        steps.push(`Mở calculator hoặc lộ trình → chạy #${input.sourceFormulaNumber}.`);
        steps.push(`Copy output vào param \`${input.label}\` của bước hiện tại.`);
    } else {
        const template = labelFetchTemplate(input.label, input.id);
        const hint = hintForParamKey(input.id) ?? hintForParamKey(input.label);
        const hintFetch = hint?.userFetch;

        if (input.dataOriginResolved && input.dataOriginResolved.length > 24 && !/output bước|evaluate #/i.test(input.dataOriginResolved)) {
            whereToFetch = input.dataOriginResolved.startsWith('Mở') || input.dataOriginResolved.startsWith('Lấy')
                ? input.dataOriginResolved
                : `Lấy dữ liệu: ${input.dataOriginResolved}`;
        } else if (hintFetch) {
            whereToFetch = hintFetch;
        } else if (template) {
            whereToFetch = template;
        } else if (hint?.dataOrigin) {
            whereToFetch = fetchFromKind(kind, hint.dataOrigin);
        } else {
            whereToFetch = fetchFromKind(kind, input.dataOriginResolved || what);
        }

        if (kind === 'bctc' || kind === 'manual') {
            steps.push('Mở báo cáo tài chính công ty (PDF/Excel/ERP).');
            steps.push(`Tìm dòng tương ứng → ghi số vào \`${input.label}\`.`);
        } else if (kind === 'market') {
            steps.push('Tra cứu terminal thị trường hoặc báo giá nội bộ.');
            steps.push(`Lấy giá trị kỳ phù hợp → nhập \`${input.label}\`.`);
        } else if (kind === 'statistical') {
            steps.push('Chuẩn bị bảng scenario hoặc chuỗi lịch sử.');
            steps.push(`Điền vector/matrix cho \`${input.label}\`.`);
        }
    }

    return {
        kindShort: kindShort(kind),
        kindFull: meta.full,
        kindExplain: meta.explain,
        paramLabel: input.label,
        what,
        whereToFetch,
        steps,
    };
}

function fetchFromKind(kind: PathInputSourceKind, detail: string): string {
    switch (kind) {
        case 'bctc':
        case 'manual':
            return `Mở báo cáo tài chính → ${detail}`;
        case 'market':
            return `Tra cứu thị trường → ${detail}`;
        case 'statistical':
            return `Chuẩn bị dữ liệu thống kê → ${detail}`;
        case 'assumption':
            return `Nhập giả định / dự báo → ${detail}`;
        case 'reference':
            return `Tra cứu tham chiếu → ${detail}`;
        case 'flow_array':
            return `Lập bảng vector → ${detail}`;
        default:
            return detail;
    }
}
