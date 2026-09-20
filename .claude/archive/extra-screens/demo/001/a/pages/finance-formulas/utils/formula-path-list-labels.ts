import type {CalculationPathDef} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths';

/** Nhãn sidebar tab Lộ trình — văn phòng, không ký hiệu dev (#, →, …) */
export type PathListLabel = {
    title: string;
    note: string;
    /** Thay `path.domain` trên panel chi tiết */
    domain?: string;
    /** Thay `path.summary` — một câu mô tả lộ trình */
    summary?: string;
    /** Thay `path.targetMeaning` — giải thích mục tiêu cuối */
    targetMeaning?: string;
};

/** Tiêu đề nhóm — thay label gốc có (#71–82) */
export const PATH_GROUP_LIST_LABELS: Record<string, string> = {
    'p1-statements': 'Báo cáo tài chính, tỷ số và dòng tiền',
    'p1-valuation-basics': 'Giá trị thời gian tiền, trái phiếu và cổ phiếu',
    'p1-managerial': 'Phân tích quản trị và điểm hòa vốn',
    'p2-risk': 'Rủi ro, CAPM và Sharpe',
    'p2-capital': 'Chi phí vốn và cơ cấu vốn',
    'p2-cashflow': 'Dòng tiền và quản trị giá trị',
    'p2-performance': 'Hiệu suất đầu tư và thuế',
    'p2-analysis-ext': 'FCFE, thuế APV và hiệu suất mở rộng',
    'p3-valuation': 'Danh mục và định giá doanh nghiệp',
    'p3-valuation-ext': 'DCF và giá trị terminal (mở rộng)',
    'p4-academic': 'Mô hình định giá tài sản và phương pháp số',
    'p5-scenario': 'Kịch bản tích hợp',
    'p5-structure-ext': 'Cơ cấu vốn và stress danh mục',
};

/** Tiêu đề + mô tả ngắn từng lộ trình */
export const PATH_LIST_LABELS: Record<string, PathListLabel> = {
    'p2-probability-capm': {
        title: 'Luồng tính rủi ro, CAPM và chỉ số Sharpe',
        note: 'CAPM (mô hình định giá tài sản) · Sharpe (hiệu suất điều chỉnh rủi ro)',
    },
    'p2-portfolio-sharpe': {
        title: 'Danh mục Markowitz và chỉ số Sharpe',
        note: 'Wi (trọng số) · E(Rp) (lợi suất kỳ vọng) · σ (độ lệch chuẩn)',
    },
    'capm-wacc': {
        title: 'Chi phí vốn từ CAPM đến WACC',
        note: 'β (beta) · Ke (chi phí vốn cổ phần) · WACC (chi phí vốn bình quân gia quyền)',
    },
    'p2-wacc-stack': {
        title: 'Lắp ghép WACC theo từng thành phần',
        note: 'Kd (chi phí nợ) · Ke (chi phí vốn cổ phần) · WACC (chi phí vốn bình quân)',
    },
    'p2-hamada': {
        title: 'Điều chỉnh beta theo cơ cấu vốn',
        note: 'βL / βU (beta có và không đòn bẩy) · D/E (tỷ số nợ trên vốn chủ)',
    },
    'p2-leverage-eps': {
        title: 'Đòn bẩy hoạt động và lợi nhuận trên cổ phiếu',
        note: 'DOL (hệ số đòn bẩy hoạt động) · EPS (lợi nhuận trên cổ phiếu)',
    },
    'p2-tax-wacc': {
        title: 'Thuế hiệu dụng và chi phí vốn bình quân',
        note: 'T (thuế suất hiệu dụng) · NOPAT (lợi nhuận sau thuế hoạt động) · WACC',
    },
    'ocf-reinvest': {
        title: 'Tỷ lệ tái đầu tư từ báo cáo tài chính',
        note: 'OCF (dòng tiền hoạt động) · ΔNWC (thay đổi vốn lưu động ròng) · Capex',
    },
    'p2-fcff-bridge': {
        title: 'Chuyển đổi EBIT sang dòng tiền tự do',
        note: 'EBIT · EBITDA · NOPAT · FCFF (dòng tiền tự do cho firm)',
    },
    'p2-cash-runway': {
        title: 'Tốc độ tiêu hao tiền mặt và thời gian còn đủ dùng',
        note: 'Tiền mặt chia cho mức chi hàng tháng · số tháng còn lại',
    },
    'p2-eva': {
        title: 'Giá trị kinh tế gia tăng',
        note: 'EVA (giá trị kinh tế gia tăng) · WACC · NOPAT',
    },
    'p2-jensen-alpha': {
        title: 'Hệ số alpha Jensen',
        note: 'α (alpha Jensen) · CAPM (lợi suất kỳ vọng theo mô hình)',
    },
    'portfolio-sharpe': {
        title: 'Danh mục hai tài sản và chỉ số Sharpe',
        note: 'βp (beta danh mục) · E(Rp) · Sharpe ratio',
    },
    'dcf-wacc': {
        title: 'Định giá doanh nghiệp theo chiết khấu dòng tiền',
        note: 'FCFF (dòng tiền tự do) · WACC · DCF (chiết khấu dòng tiền)',
    },
    'apv-chain': {
        title: 'Định giá theo phương pháp APV',
        note: 'APV (giá trị hiện tại điều chỉnh) · VL (giá trị không đòn bẩy) · hiệu ứng nợ',
    },
    'integrated-p5': {
        title: 'Phân tích kịch bản tích hợp',
        note: 'WACC · APV · cơ cấu vốn · danh mục — một kịch bản thống nhất',
    },
    'p1-ross-fcf-chain': {
        title: 'Từ báo cáo tài chính đến dòng tiền tự do',
        note: 'NWC · OCF · CapEx · FCF — Ross và CFA',
    },
    'p1-liquidity-triangle': {
        title: 'Tam giác tỷ số thanh khoản',
        note: 'Current · Quick · Cash ratio',
    },
    'p1-cash-conversion': {
        title: 'Chu kỳ chuyển đổi tiền mặt',
        note: 'DIO · DSO · DPO — quản trị vốn lưu động',
    },
    'p1-dupont-roe': {
        title: 'Phân tích DuPont ROE ba nhân tố',
        note: 'Biên lợi nhuận · vòng quay tài sản · đòn bẩy vốn chủ',
    },
    'p1-tvm-npv-irr': {
        title: 'Giá trị thời gian tiền đến NPV và IRR',
        note: 'PV · chiết khấu dòng tiền · quyết định ngân sách vốn',
    },
    'p1-bond-ytm': {
        title: 'Định giá trái phiếu và lợi suất đáo hạn',
        note: 'Coupon · giá trái phiếu · YTM',
    },
    'p1-gordon-ddm': {
        title: 'Mô hình cổ tức Gordon',
        note: 'D₁ · P₀ · k — định giá cổ phiếu tăng trưởng',
    },
    'p1-eps-pe-chain': {
        title: 'EPS, P/E và tỷ số giá trên sổ sách',
        note: 'Lợi nhuận trên cổ phiếu · định giá tương đối thị trường',
    },
    'p3-gordon-tv-fcff': {
        title: 'Giá trị cuối Gordon và giá trị doanh nghiệp FCFF',
        note: 'TV · WACC · EV — Damodaran và McKinsey',
    },
    'p3-academic-tv': {
        title: 'Giá trị cuối FCFF₁ theo lý thuyết',
        note: 'TV · định giá WACC — kiểm chéo DCF',
    },
    'p4-fama-french5': {
        title: 'Mô hình Fama-French năm yếu tố',
        note: 'SMB · HML · RMW · CMA — mở rộng CAPM',
    },
    'p4-fama-french6-carhart': {
        title: 'Mô hình sáu yếu tố với momentum Carhart',
        note: 'FF5 · UMD · momentum',
    },
    'p4-irr-newton': {
        title: 'IRR bằng phương pháp Newton-Raphson',
        note: 'NPV · giải số · so sánh với IRR cổ điển',
    },
    'p5-capital-structure-opt': {
        title: 'Tối ưu cơ cấu vốn theo WACC',
        note: 'D/E · Hamada · mức nợ tối thiểu WACC',
    },
    'p5-apv-wacc-compare': {
        title: 'So sánh nợ tối ưu APV và WACC',
        note: 'APV · WACC · nhất quán định giá',
    },
    'p5-portfolio-rebalance': {
        title: 'So sánh GMVP và danh mục Sharpe cao nhất',
        note: 'Phương sai tối thiểu · Sharpe tối đa · tái cân bằng',
        domain: 'Danh mục — tái cân bằng kịch bản',
        summary:
            'So sánh hai cách tái cân bằng: GMVP (phương sai thấp nhất) và danh mục Sharpe cao nhất trên cùng tập tài sản.',
        targetMeaning: 'Chọn chiến lược rebalance theo ưu tiên rủi ro hay lợi suất điều chỉnh rủi ro.',
    },
    'p5-volatility-stress': {
        title: 'Thử chịu sốc biến động danh mục',
        note: 'Tăng phương sai · Sharpe sau kịch bản xấu',
        domain: 'Danh mục — stress biến động',
        summary: 'Tăng phương sai danh mục theo kịch bản xấu, đo lại Sharpe sau shock.',
        targetMeaning: 'Đánh giá danh mục khi biến động tăng đột biến — bổ sung VaR tham số.',
    },
    'p1-debt-coverage': {
        title: 'Đòn bẩy và khả năng trả nợ',
        note: 'Tỷ số nợ · TIE · khả năng trả lãi bằng tiền mặt',
    },
    'p1-roa-roe-bridge': {
        title: 'Liên kết ROA và ROE',
        note: 'ROA · vòng quay tài sản · hệ số nhân vốn chủ',
    },
    'p1-ear-apr': {
        title: 'Quy đổi EAR và APR',
        note: 'Lãi suất hiệu dụng · lãi suất danh nghĩa · ghép lãi',
    },
    'p1-bond-duration': {
        title: 'Duration và convexity trái phiếu',
        note: 'Macaulay · modified duration · rủi ro lãi suất',
    },
    'p1-capital-budget-suite': {
        title: 'Bộ công cụ ngân sách vốn',
        note: 'NPV · MIRR · thời gian hoàn vốn',
    },
    'p1-sustainable-growth': {
        title: 'Tăng trưởng bền vững',
        note: 'Tỷ lệ giữ lại · ROE · tốc độ tăng g',
    },
    'p1-break-even-cm': {
        title: 'Điểm hòa vốn và biên đóng góp',
        note: 'Biên đóng góp · sản lượng hòa vốn',
    },
    'p2-fcfe-bridge': {
        title: 'Chuyển FCFF sang FCFE',
        note: 'Dòng tiền firm · dòng tiền cổ đông · định giá equity',
    },
    'p2-tax-shield-apv': {
        title: 'Lá chắn thuế và thành phần APV',
        note: 'Lá chắn thuế · giá trị hiện tại · Modigliani–Miller',
    },
    'p2-cml-sml': {
        title: 'Đường CML và SML',
        note: 'Thị trường vốn · thị trường chứng khoán · CAPM',
    },
    'p2-sortino-downside': {
        title: 'Tỷ số Sortino và rủi ro phía giảm',
        note: 'Độ lệch phía dưới · hiệu suất điều chỉnh rủi ro',
    },
    'p2-quality-reinvest': {
        title: 'Chất lượng lợi nhuận và tái đầu tư',
        note: 'OCF trên NI · tỷ lệ tái đầu tư · CFA',
    },
    'p3-ev-ebitda-multiple': {
        title: 'Định giá theo hệ số EV/EBITDA',
        note: 'EBITDA · hệ số nhân · vốn hóa thị trường',
    },
    'p3-mm-proposition': {
        title: 'Định lý Modigliani–Miller có thuế',
        note: 'Giá trị có đòn bẩy · tax shield · cơ cấu vốn',
    },
    'p4-var-parametric': {
        title: 'VaR tham số hóa',
        note: 'VaR · phân vị · quản trị rủi ro danh mục',
        domain: 'Quản trị rủi ro — VaR',
        summary:
            'VaR tham số = μ − z×σ — ước lượng tổn thất tối đa ở mức tin cậy cho danh mục (giả định phân phối chuẩn).',
        targetMeaning: 'Đặt giới hạn rủi ro và phân bổ vốn — kết hợp kịch bản stress ở Phase 5.',
    },
    'p4-diversification-hhi': {
        title: 'Đa dạng hóa và chỉ số HHI',
        note: 'Tập trung danh mục · tỷ số đa dạng hóa',
    },
    'p5-apv-max-debt': {
        title: 'Mức nợ tối đa theo APV',
        note: 'Quét mức nợ · APV lớn nhất · cân bằng lá chắn thuế',
        domain: 'Cơ cấu vốn — APV tối đa',
        summary: 'Quét mức nợ D, tính APV(D), tìm D* sao cho APV lớn nhất — đối chiếu với WACC tối thiểu.',
        targetMeaning: 'Cân bằng lá chắn thuế và chi phí khó khăn tài chính trong khung APV.',
    },
    'p5-ebit-eps-indiff': {
        title: 'Mức EBIT cho EPS bằng nhau',
        note: 'So sánh hai phương án cơ cấu vốn · EBIT · EPS',
        domain: 'Cơ cấu vốn — so sánh phương án',
        summary: 'EPS của hai phương án tài trợ khác nhau — tìm mức EBIT* khi EPS bằng nhau.',
        targetMeaning: 'EBIT cao hơn ngưỡng thì chọn phương án đòn bẩy có lợi hơn (khi DFL thuận lợi).',
    },
    'p5-repurchase-accretion': {
        title: 'Mua lại cổ phiếu và EPS tăng thêm',
        note: 'Thu hồi cổ phiếu · EPS sau mua lại',
        domain: 'Cơ cấu vốn — mua lại cổ phiếu',
        summary: 'Mua lại cổ phiếu → giảm số cổ lưu hành → đo mức EPS tăng hoặc giảm sau mua lại.',
        targetMeaning: 'Mua lại làm EPS tăng khi P/E thấp hơn 1/Ke và công ty có tiền mặt hoặc dư nợ.',
    },
};

function stripDevNoise(text: string): string {
    return text
        .replace(/\s*\([^)]*#\d+[^)]*\)\s*/gu, ' ')
        .replace(/#\d+(?:\s*[–-]\s*#?\d+)?/gu, ' ')
        .replace(/\s*→\s*/gu, ' đến ')
        .replace(/\s*Dev\s+[^.]*\.?/giu, ' ')
        .replace(/\[\]/gu, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function firstSentence(text: string): string {
    const m = text.match(/^[^.!?…]+[.!?…]?/u);
    return (m?.[0] ?? text).trim();
}

function pathListMeta(path: CalculationPathDef): string {
    const n = path.steps.length;
    const nums = path.formulaNumbers;
    if (nums.length >= 2) {
        return `${n} bước · công thức ${nums[0]} đến ${nums[nums.length - 1]}`;
    }
    if (nums.length === 1) {
        return `${n} bước · công thức ${nums[0]}`;
    }
    return `${n} bước`;
}

export function pathGroupListLabel(groupId: string, fallbackLabel: string): string {
    return PATH_GROUP_LIST_LABELS[groupId] ?? stripDevNoise(fallbackLabel);
}

export function pathListLabel(path: CalculationPathDef): PathListLabel {
    const mapped = PATH_LIST_LABELS[path.id];
    if (mapped) {
        return mapped;
    }
    const title = stripDevNoise(path.name);
    const note = firstSentence(stripDevNoise(path.summary));
    return {
        title: title || path.name,
        note: note || pathListMeta(path),
    };
}

/** Copy hiển thị panel chi tiết — ưu tiên SSOT `PATH_LIST_LABELS` */
export function pathDetailCopy(path: CalculationPathDef) {
    const mapped = pathListLabel(path);
    return {
        title: mapped.title,
        summary: mapped.summary ?? stripDevNoise(path.summary),
        domain: mapped.domain ?? path.domain,
        targetMeaning: mapped.targetMeaning ?? path.targetMeaning,
    };
}

/** Số công thức đích — không dùng ký hiệu # trên UI */
export function pathListBadge(path: CalculationPathDef): string {
    const last = path.steps.at(-1)?.formulaNumber;
    return last != null ? String(last) : '—';
}

export function pathListStepHint(path: CalculationPathDef): string {
    return pathListMeta(path);
}
