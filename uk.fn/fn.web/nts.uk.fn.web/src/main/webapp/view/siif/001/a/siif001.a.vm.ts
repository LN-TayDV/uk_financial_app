/**
 * SIIF 001 — A: Hub Rủi ro Đầu tư Quốc gia (MAIN-SIIF-00)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-siif-001/business-analysis.md
 * Phase 2 — chưa có BE (module `siif` mới, domain "new-logic"). Module SIIF là **P-Explore** —
 * KHÔNG thuộc CFO Decision Analytics MVP, chỉ 1/7 màn tồn tại (MAIN-SIIF-00 — màn này). 6 màn còn
 * lại (MAIN-SIIF-01..05, SET-SIIF-01) CHƯA có SPEC.md/mock — không tạo, chỉ mock router no-op.
 *
 * Toàn bộ dữ liệu (COUNTRIES_DATA/PROJECT_EMPHASIS/HORIZON_EMPHASIS/CHAIN_META) PORT NGUYÊN VĂN từ
 * mock SPA `fn-screen/spa/MAIN-SIIF-00/index.html` — không tự nghĩ ra taxonomy/số liệu khác (SPEC
 * §12 "Taxonomy chưa chốt BA" là ghi chú cho thiết kế MỚI sau này, không áp dụng ở đây).
 *
 * 5 quy tắc SPEC §8 (bắt buộc):
 *  1. Không cộng 5 layer thành 1 điểm tổng hiển thị.
 *  2. Không hiện % cho Layer 4 (Địa kinh tế) — nguyên tắc Knightian.
 *  3. Mọi chuỗi nhân quả hiển thị phải kèm nhãn trạng thái 🔶 (giả thuyết) / 🔷 (định nghĩa kế toán).
 *  4. Layer 2 (Chính trị) ghi rõ "ước lượng chuyên gia" khi nguồn Delphi/khảo sát.
 *  5. Đổi hồ sơ (3 dropdown) phải thật sự đổi số liệu hiển thị — không phải nút trang trí.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export type Siif001CountryId = 'ID' | 'RS' | 'MX';
export type Siif001ProjectId = 'MFG' | 'EXT' | 'RE' | 'SVC' | 'FIN';
export type Siif001HorizonId = 'S' | 'M' | 'L';
export type Siif001ChainId = 'c1' | 'c2' | 'c3' | 'c4slow' | 'c5';
export type Siif001CombineType = 'nhan-dieutiet' | 'cong-don' | 'nhan-khuechdai';

export interface Siif001LayerCard {
    id: 1 | 2 | 3 | 4 | 5;
    title: string;
    combineType: Siif001CombineType;
    combineLabel: string;
    value: string;
    note: string;
    /** Layer 4 duy nhất — không được gán %, chỉ nhãn định tính (rule 2) */
    noPercent?: boolean;
}

export interface Siif001ChainItem {
    id: Siif001ChainId;
    icon: '🔶' | '🔷';
    label: string;
    tip: string;
    text: string;
}

export interface Siif001DecisionCard {
    code: string;
    title: string;
    detail: string;
    targetScreenId: string;
    targetLabel: string;
}

interface Siif001CountryDef {
    name: string;
    bottleneck: number[];
    bottleneckNote: string;
    l1: {val: string; note: string};
    l2: {val: string; note: string};
    l3: {val: string; note: string};
    l4: {scenario: string; likelihood: string; note: string};
    l5: {val: string; note: string};
    bit: string;
    chains: Siif001ChainId[];
}

const SIIF001_A_REG = defineScreenRegistration({
    path: 'siif/001/a',
    layout: {screenTitle: 'Hub Rủi ro Đầu tư Quốc gia'},
});

// ───────────────────────── Port nguyên văn từ index.html — KHÔNG tự bịa số/taxonomy khác ─────────────────────────

const COUNTRIES_DATA: Record<Siif001CountryId, Siif001CountryDef> = {
    ID: {
        name: 'Indonesia',
        bottleneck: [7.4, 7.2, 7.1, 6.9, 6.8, 6.9, 6.8, 6.8],
        bottleneckNote: 'Ổn định quanh 6,8-7,4 tháng — an toàn, Chain 1 KHÔNG active',
        l1: {
            val: 'Trung bình (Pháp quyền ~45th pct WGI · Kiểm soát tham nhũng ~40th pct)',
            note: 'Phản ứng chính sách có xu hướng theo luật, còn độ trễ thực thi (Chain 2: gần mẫu Malaysia hơn Argentina).',
        },
        l2: {
            val: 'Thấp–Trung bình (ước lượng chuyên gia)',
            note: 'Trưng thu 10 năm ngành SX: 0 vụ · ISDS bị đơn: 3 vụ (khai khoáng, không phải SX) · Property Rights Index: trung bình.',
        },
        l3: {val: 'Ổn định', note: 'CA/GDP −0,5% · NPL 2,4% · Nợ công/GDP 39% (nội tệ chiếm đa số).'},
        l4: {
            scenario: 'Trung lập hoá chiến lược',
            likelihood: 'Trung bình',
            note: 'Indonesia chủ động cân bằng Mỹ–Trung, hưởng lợi vốn từ cả 2 khối; dễ tổn thương nếu bị ép chọn phe.',
        },
        l5: {
            val: 'Vật lý: Trung bình-cao · Chính sách: đang xây dựng',
            note: 'Phơi nhiễm lũ lụt/nước biển dâng khu công nghiệp ven biển Java (đường cấp tính); Net-Zero 2060 chưa rõ lộ trình định giá carbon (đường chậm).',
        },
        bit: 'Có BIT Việt Nam–Indonesia (khung ASEAN), có ISDS',
        chains: ['c2', 'c4slow'],
    },
    RS: {
        name: 'Serbia',
        bottleneck: [5.6, 5.3, 5.0, 4.6, 4.3, 4.0, 3.8, 3.6],
        bottleneckNote: 'Giảm liên tục 8 quý, đã dưới 4 tháng — Chain 1 ĐANG active (áp lực chuyển tiền)',
        l1: {
            val: 'Trung bình-thấp (Pháp quyền ~50th pct WGI, cải thiện chậm theo lộ trình EU)',
            note: 'Thể chế đang trong quá trình cải cách gia nhập EU nhưng thực thi chưa đồng đều — rủi ro phản ứng chính sách tuỳ tiện cao hơn Indonesia.',
        },
        l2: {
            val: 'Trung bình (ước lượng chuyên gia)',
            note: 'Trưng thu 10 năm: 0 vụ ghi nhận · ISDS bị đơn: 2 vụ (năng lượng) · hồi tố giấy phép ngành khai khoáng từng xảy ra 2021.',
        },
        l3: {val: 'Đang căng thẳng', note: 'CA/GDP −6,8% (thâm hụt kéo dài) · Dự trữ giảm liên tục (xem chart) · NPL 3,1%.'},
        l4: {
            scenario: 'Phân mảnh tăng tốc',
            likelihood: 'Đang tăng',
            note: 'Quan hệ đầu tư sâu với Trung Quốc (BRI — khai khoáng, hạ tầng) trong khi đàm phán gia nhập EU — rủi ro bị ép chọn phe nếu cạnh tranh Mỹ-Trung leo thang.',
        },
        l5: {
            val: 'Vật lý: Trung bình · Chính sách: theo lộ trình EU (rõ hơn Indonesia)',
            note: 'Ít phơi nhiễm cấp tính hơn; áp lực chuyển đổi carbon đến từ yêu cầu gia nhập EU (CBAM).',
        },
        bit: 'Chưa xác nhận có BIT Việt Nam–Serbia — cần G xác minh trước QĐ3',
        chains: ['c1', 'c2', 'c3', 'c4slow'],
    },
    MX: {
        name: 'Mexico',
        bottleneck: [4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.6, 4.7],
        bottleneckNote: 'Cải thiện đều 8 quý nhờ dòng vốn nearshoring — Chain 1 KHÔNG active',
        l1: {
            val: 'Trung bình (Pháp quyền ~40th pct WGI · Kiểm soát tham nhũng ~35th pct)',
            note: 'Thể chế liên bang mạnh hơn cấp bang — rủi ro thực thi khác nhau theo địa phương dự án.',
        },
        l2: {
            val: 'Trung bình (ước lượng chuyên gia)',
            note: 'ISDS bị đơn: 22 vụ tích luỹ (NAFTA/USMCA — nhiều nhất trong 3 nước so sánh, nhưng đa số về năng lượng/nước, không phải SX).',
        },
        l3: {val: 'Cải thiện', note: 'CA/GDP −0,8% · Dự trữ tăng đều (nearshoring) · Nợ công/GDP 46%.'},
        l4: {
            scenario: 'Hội nhập khu vực sâu hơn',
            likelihood: 'Trung bình-thấp',
            note: 'Hưởng lợi nearshoring theo USMCA, nhưng hiện thực hoá phụ thuộc tiến độ đàm phán rà soát hiệp định 2026.',
        },
        l5: {
            val: 'Vật lý: Trung bình (bão vùng Vịnh) · Chính sách: trung bình',
            note: 'Rủi ro cấp tính theo mùa bão; chính sách chuyển đổi gắn với cam kết USMCA về môi trường.',
        },
        bit: 'VN–Mexico cùng CPTPP — có cơ chế bảo hộ đầu tư/ISDS trong khung CPTPP',
        chains: ['c2', 'c4slow'],
    },
};

const PROJECT_EMPHASIS: Record<Siif001ProjectId, string> = {
    MFG: 'Loại dự án Sản xuất/Nhà máy — tài sản cố định vật lý cao, khó di dời → nhạy nhất với rủi ro Trưng thu tài sản.',
    EXT: 'Loại dự án Khai khoáng/Tài nguyên — lịch sử trưng thu cao nhất theo ngành (thực nghiệm) → xem kỹ nhóm ISDS/hồi tố giấy phép ngành.',
    RE: 'Loại dự án Bất động sản/Hạ tầng — gắn đất đai, vòng đời dài → cộng hưởng trực tiếp với Layer 5 (khí hậu, đường chậm).',
    SVC: 'Loại dự án Dịch vụ/Văn phòng/Công nghệ — tài sản vô hình cao, ít rủi ro trưng thu vật lý → nhạy Hạn chế chuyển tiền hơn Trưng thu.',
    FIN: 'Loại dự án Góp vốn tài chính/M&A thiểu số — không kiểm soát vận hành → nhạy Hạn chế chuyển tiền + Kiểm soát vốn (Chain 1) nhất trong 5 loại.',
};

const HORIZON_EMPHASIS: Record<Siif001HorizonId, string> = {
    S: 'Khung thời gian Ngắn hạn (<3 năm) — Layer 5 (Khí hậu) gần như chỉ còn đường cấp tính (sự kiện thiên tai cụ thể), đường chậm ít liên quan.',
    M: 'Khung thời gian Trung hạn (3-7 năm) — Layer 5 bắt đầu có trọng số đường chậm (structural), nhưng chưa phải yếu tố quyết định.',
    L: 'Khung thời gian Dài hạn (>7 năm) — Layer 5 đường chậm (structural) trở thành yếu tố cộng dồn đáng kể, ngang tầm quan trọng với Layer 3.',
};

const CHAIN_META: Record<Siif001ChainId, Omit<Siif001ChainItem, 'id'>> = {
    c1: {
        icon: '🔶',
        label: 'Chain 1 — Bất ổn vĩ mô → tầng chính trị',
        tip: 'Giả thuyết, dựa trên literature 25+ năm (Kaminsky-Reinhart-Végh), chưa fit trực tiếp cho tập biến của framework này.',
        text: 'Cán cân vãng lai âm kéo dài + dự trữ giảm → áp lực phá giá → nguy cơ kiểm soát vốn kích hoạt.',
    },
    c2: {
        icon: '🔶',
        label: 'Chain 2 — Thể chế là bộ điều tiết (moderator)',
        tip: 'Giả thuyết, 2 case study minh hoạ (Malaysia 1998, Argentina/Venezuela), chưa kiểm định thống kê.',
        text: 'Cùng 1 mức sốc vĩ mô, thể chế mạnh → phản ứng có trật tự; thể chế yếu → phản ứng tuỳ tiện/trưng thu.',
    },
    c3: {
        icon: '🔶',
        label: 'Chain 3 — Địa chính trị là bộ khuếch đại (amplifier)',
        tip: 'Giả thuyết, lý luận cơ chế hợp lý nhưng chưa đo lường trực tiếp.',
        text: 'Quốc gia đã căng vĩ mô mà thêm bị cuốn vào cạnh tranh cường quốc/trừng phạt sẽ leo thang kiểm soát vốn nhanh và nặng hơn.',
    },
    c4slow: {
        icon: '🔶',
        label: 'Chain 4 (đường chậm) — Khí hậu xói mòn cán cân vãng lai',
        tip: 'Giả thuyết cơ chế — phơi nhiễm vật lý mãn tính làm gián đoạn xuất khẩu/tăng chi phí tái thiết, nhập vào Chain 1.',
        text: 'Phơi nhiễm khí hậu mãn tính → xói mòn CA theo thời gian → cộng dồn áp lực Chain 1.',
    },
    c5: {
        icon: '🔷',
        label: 'Chain 5 — Pháp lý là bộ ngắt mạch hậu-sự-kiện',
        tip: 'Định nghĩa kế toán tổn thất, không phải quan hệ nhân quả cần kiểm định.',
        text: 'Tổn thất kỳ vọng = Xác suất sự kiện × Mức độ tổn thất × (1 − Hệ số bảo hộ pháp lý).',
    },
};

const DECISION_CARDS: Siif001DecisionCard[] = [
    {
        code: 'QĐ1 · MAIN-SIIF-01',
        title: 'Sàng lọc thị trường',
        detail: 'Loại ngay nước nào trong danh sách N nước? — Thể chế + xu hướng Macro, nhịp năm',
        targetScreenId: 'SIIF001_A',
        targetLabel: 'Sàng lọc thị trường',
    },
    {
        code: 'QĐ2 · MAIN-SIIF-02',
        title: 'Go/no-go dự án cụ thể',
        detail: 'Đầu tư vào nước X, dự án Y không? — Chính trị (MIGA) trung tâm, nhịp quý',
        targetScreenId: 'SIIF002_A',
        targetLabel: 'Go/no-go dự án cụ thể',
    },
    {
        code: 'QĐ3 · MAIN-SIIF-03',
        title: 'Cấu trúc giảm thiểu',
        detail: 'Nên cấu trúc thế nào để giảm rủi ro? — Tài chính + Pháp lý (BIT/ISDS)',
        targetScreenId: 'SIIF003_A',
        targetLabel: 'Cấu trúc giảm thiểu',
    },
    {
        code: 'QĐ4 · MAIN-SIIF-04',
        title: 'Thời điểm đầu tư',
        detail: 'Bây giờ có phải lúc tốt? — Macro-EWS + Địa kinh tế, nhịp quý',
        targetScreenId: 'SIIF004_A',
        targetLabel: 'Thời điểm đầu tư',
    },
    {
        code: 'QĐ5 · MAIN-SIIF-05',
        title: 'Giám sát / thoái vốn',
        detail: 'Có tín hiệu nên rút/mua thêm bảo hiểm? — cả 5 lớp, ngưỡng cảnh báo liên tục',
        targetScreenId: 'SIIF005_A',
        targetLabel: 'Giám sát / thoái vốn',
    },
];

const SETTING_CARD: Siif001DecisionCard = {
    code: 'Cài đặt · SET-SIIF-01',
    title: 'Danh mục nước & ngưỡng cảnh báo',
    detail: 'Nước đang theo dõi, nguồn dữ liệu, ngưỡng kích hoạt cảnh báo QĐ5',
    targetScreenId: 'SIIFSET001_A',
    targetLabel: 'Cấu hình danh mục nước',
};

function bottleneckBarColor(v: number): string {
    if (v < 4) return '#b42318';
    if (v < 5) return '#b54708';
    return '#0a5c45';
}

@Bean(SIIF001_A_REG)
export class Siif001A extends ScreenModel {
    // SPEC §11 UAT-SIIF00-01: mặc định Indonesia × Sản xuất/Nhà máy × Dài hạn
    readonly hoSoQuocGia = ref<Siif001CountryId>('ID');
    readonly hoSoLoaiDuAn = ref<Siif001ProjectId>('MFG');
    readonly hoSoKhungThoiGian = ref<Siif001HorizonId>('L');

    readonly decisionCards = DECISION_CARDS;
    readonly settingCard = SETTING_CARD;

    private readonly currentCountry = computed(() => COUNTRIES_DATA[this.hoSoQuocGia.value]);

    readonly bottleneckTitle = computed(
        () => `Biến nút cổ chai — Dự trữ NH/tháng nhập khẩu · ${this.currentCountry.value.name} (8 quý gần nhất)`,
    );
    readonly bottleneckLegend = computed(() => this.currentCountry.value.bottleneckNote);

    // Rule 5: đổi hồ sơ (đổi hoSoQuocGia) phải đổi thật số liệu chart — client-side, không gọi API
    readonly bottleneckChartOption = computed(() => {
        const series = this.currentCountry.value.bottleneck;
        return {
            grid: {left: 40, right: 16, top: 16, bottom: 32},
            tooltip: {trigger: 'axis' as const},
            xAxis: {type: 'category' as const, data: series.map((_, i) => `Q${i + 1}`)},
            yAxis: {type: 'value' as const, name: 'tháng NK'},
            series: [
                {
                    name: 'Dự trữ NH/tháng NK',
                    type: 'bar' as const,
                    data: series.map((v) => ({value: v, itemStyle: {color: bottleneckBarColor(v)}})),
                },
            ],
        };
    });

    // 5 card lớp rủi ro — KHÔNG cộng dồn thành 1 điểm tổng (rule 1)
    readonly layers = computed<Siif001LayerCard[]>(() => {
        const c = this.currentCountry.value;
        const projectNote = PROJECT_EMPHASIS[this.hoSoLoaiDuAn.value];
        const horizonNote = HORIZON_EMPHASIS[this.hoSoKhungThoiGian.value];
        return [
            {
                id: 1,
                title: '1 · Thể chế',
                combineType: 'nhan-dieutiet',
                combineLabel: 'nhân — điều tiết',
                value: c.l1.val,
                note: c.l1.note,
            },
            {
                id: 2,
                title: '2 · Chính trị (MIGA)',
                combineType: 'cong-don',
                combineLabel: 'cộng dồn — lõi',
                value: c.l2.val, // rule 4: "(ước lượng chuyên gia)" đã có sẵn trong val — port từ index.html
                note: `${c.l2.note} ${projectNote}`,
            },
            {
                id: 3,
                title: '3 · Macro-EWS',
                combineType: 'cong-don',
                combineLabel: 'cộng dồn — root cause',
                value: c.l3.val,
                note: c.l3.note,
            },
            {
                id: 4,
                title: '4 · Địa kinh tế',
                combineType: 'nhan-khuechdai',
                combineLabel: 'nhân — khuếch đại',
                // Rule 2: TUYỆT ĐỐI không gán % — chỉ nhãn định tính (kịch bản + khả năng)
                value: `Kịch bản: ${c.l4.scenario} · Khả năng: ${c.l4.likelihood}`,
                note: c.l4.note,
                noPercent: true,
            },
            {
                id: 5,
                title: '5 · Khí hậu & Chuyển đổi',
                combineType: 'cong-don',
                combineLabel: 'cộng dồn — 2 đường dẫn',
                value: c.l5.val,
                note: `${c.l5.note} ${horizonNote}`,
            },
        ];
    });

    // Chuỗi nhân quả active — luôn kèm nhãn 🔶/🔷 (rule 3), luôn có thêm Chain 5
    readonly activeChains = computed<Siif001ChainItem[]>(() => {
        const ids: Siif001ChainId[] = [...this.currentCountry.value.chains, 'c5'];
        return ids.map((id) => ({id, ...CHAIN_META[id]}));
    });

    readonly bitNote = computed(() => `Taxonomy G (Pháp lý — circuit breaker): ${this.currentCountry.value.bit}`);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    /**
     * 5 card quyết định (SIIF001..005_A) + 1 nút cấu hình (SIIFSET001_A) — CHƯA có màn nào trong 6
     * đích này bootstrap (registry.md: module SIIF chỉ 1/7 màn tồn tại). Luôn no-op, KHÔNG gọi
     * navigateToScreenId thật — chỉ báo cho user biết màn chưa dựng (giống pattern toast() của mock).
     */
    async goTo(targetScreenId: string, targetLabel: string): Promise<void> {
        await getDialogService().info({
            message: `Màn ${targetScreenId} — ${targetLabel} — chưa dựng (Hub mới xong bước đầu tiên).`,
        });
    }
}
