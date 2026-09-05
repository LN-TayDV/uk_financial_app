/**
 * CFO 006 — A: Thẩm định M&A (MAIN-CFO-06)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-006/business-analysis.md
 * Phase 0 — chưa có BE/API `/cfo/ma/evaluate` thật. DCF 2 giai đoạn công ty mục tiêu (mock tĩnh,
 * chưa dựng model DCF đầy đủ) + Synergy NPV 4 cấu phần + ngưỡng tập trung kinh tế (VB-15, đọc theo
 * số liệu đã "chốt" ở `fn-cfo-104`/SET-CFO-04) + Accretion/Dilution EPS (#237).
 *
 * SỐ LIỆU CANONICAL (BA §10) — KHÔNG bịa lại: Giá đề xuất 185,0 tỷ; Standalone 163,8 tỷ; Premium
 * tuyệt đối 21,2 tỷ (=185,0−163,8); Synergy tổng 48,4 tỷ; NPV thương vụ 27,2 tỷ (=48,4−21,2 —
 * KHÔNG cộng Standalone vào NPV, đây là bug đã sửa 2 lần trong lịch sử SPEC).
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type CauTrucThanhToan = 'Tiền mặt' | 'Cổ phiếu' | 'Hỗn hợp';

export interface Cfo006Deal {
    congTyMucTieu: string;
    giaDeXuat: number;
    npvThuongVu: number;
    premium: number;
}

const CFO006_A_REG = defineScreenRegistration({
    path: 'cfo/006/a',
    layout: {screenTitle: 'Thẩm định M&A'},
});

// WACC BA freeze — evaluate #88 chỉ nhận nếu ≈11.15%; synergy NPV giữ BA (không ép #238)
const WACC_MAC_DINH = 11.15;
/** TODO: catalog #238 synergyNpv = PV(synergies)−premium; nếu ≠ NPV BA 27.2 tỷ thì GIỮ số BA. */

// CANONICAL — PHẢI khớp fn-cfo-104 (SET-CFO-04), KHÔNG hard-code lệch (BA §10)
const NGUONG_THI_PHAN = 20; // %
const NGUONG_TONG_TAI_SAN = 800_000_000_000; // ₫
const NGUONG_TONG_DOANH_THU = 1_000_000_000_000; // ₫
const DO_TRE_XIN_PHEP = 45; // ngày
const CHI_PHI_TUAN_THU = 800_000_000; // ₫

// Giá trị standalone mục tiêu — DCF 2 giai đoạn (#230), mock tĩnh Phase 0 (chưa dựng model DCF đầy đủ)
const GIA_TRI_STANDALONE = 163_800_000_000;

// Mock "công ty mẹ" (chính DN đang phân tích trong toàn module CFO) — đơn giản hoá cho Accretion/Dilution
const LNST_CONG_TY_ME = 19_600_000_000; // khớp LNST canonical CFO (238,9 tỷ × 8,2%)
const SO_LUONG_CP_HIEN_TAI = 19_600_000; // CP — chọn để EpsTruoc tròn 1.000₫/CP
const GIA_THI_TRUONG_CP = 15_000; // ₫/CP — mock, P/E ≈ 15x
const LNST_MUC_TIEU_MOCK = 12_000_000_000; // ₫ — mock LNST công ty mục tiêu (ngụ ý P/E ≈ 13,65x trên Standalone)

// Đòn bẩy riêng lẻ 2 bên & hợp nhất dự kiến — mock cho banner đồng bảo hiểm (rule #6)
const DON_BAY_CONG_TY_ME = 35; // % D/V — khớp fn-cfo-101 canonical
const DON_BAY_MUC_TIEU = 45; // % D/V — mock, đòn bẩy cao hơn
const DON_BAY_HOP_NHAT_DU_KIEN = 32; // % D/V — mock, thấp hơn cả 2 bên riêng lẻ

const SAVED_DEALS: Cfo006Deal[] = [
    {
        congTyMucTieu: 'Công ty CP ABC Manufacturing',
        giaDeXuat: 185_000_000_000,
        npvThuongVu: 27_200_000_000,
        premium: 21_200_000_000
    },
];

@Bean(CFO006_A_REG)
export class Cfo006A extends ScreenModel {
    readonly congTyMucTieu = ref('Công ty CP ABC Manufacturing');
    readonly giaDeXuat = ref(185_000_000_000);
    readonly cauTrucThanhToan = ref<CauTrucThanhToan>('Hỗn hợp');
    readonly laiSuatChietKhau = ref(WACC_MAC_DINH);
    readonly beWaccNote = ref('');

    // Synergy NPV — 4 cấu phần (BA §10: tổng 48,4 tỷ); không evaluate #238 (giữ BA)
    readonly synergyDoanhThu = ref(20_000_000_000);
    readonly synergyChiPhi = ref(15_000_000_000);
    readonly synergyThue = ref(8_000_000_000);
    readonly synergyTaiChinh = ref(5_400_000_000);

    // 3 tiêu chí VB-15 của riêng thương vụ này (nhập/BCTC) — chỉ 1 tiêu chí vượt để test rule OR
    readonly thiPhanKetHop = ref(22);
    readonly tongTaiSanKetHop = ref(650_000_000_000);
    readonly tongDoanhThuKetHop = ref(900_000_000_000);

    readonly errorMessage = ref<string | null>(null);
    readonly savedDeals = ref<Cfo006Deal[]>(SAVED_DEALS);

    readonly giaTriStandalone = GIA_TRI_STANDALONE;
    readonly nguongThiPhan = NGUONG_THI_PHAN;
    readonly nguongTongTaiSan = NGUONG_TONG_TAI_SAN;
    readonly nguongTongDoanhThu = NGUONG_TONG_DOANH_THU;
    readonly doTreXinPhep = DO_TRE_XIN_PHEP;
    readonly chiPhiTuanThu = CHI_PHI_TUAN_THU;

    readonly synergyTong = computed(
        () => this.synergyDoanhThu.value + this.synergyChiPhi.value + this.synergyThue.value + this.synergyTaiChinh.value,
    );

    // Premium trả thêm — tuyệt đối & % (mốc nền GiaTriStandalone, KHÔNG phải số hạng của NPV)
    readonly premium = computed(() => this.giaDeXuat.value - this.giaTriStandalone);
    readonly premiumPct = computed(() => (this.giaDeXuat.value / this.giaTriStandalone - 1) * 100);
    readonly premiumWarning = computed(() => this.premiumPct.value > 20);

    // NPV thương vụ = Tổng Synergy − Premium (BA §9 — KHÔNG cộng Standalone, đã sửa bug 2 lần trong SPEC)
    readonly npvThuongVu = computed(() => this.synergyTong.value - this.premium.value);

    // Ngưỡng tập trung kinh tế VB-15 — vượt bất kỳ 1/3 (rule OR)
    readonly vuotThiPhan = computed(() => this.thiPhanKetHop.value > this.nguongThiPhan);
    readonly vuotTongTaiSan = computed(() => this.tongTaiSanKetHop.value > this.nguongTongTaiSan);
    readonly vuotTongDoanhThu = computed(() => this.tongDoanhThuKetHop.value > this.nguongTongDoanhThu);
    readonly vuotNguongTapTrung = computed(() => this.vuotThiPhan.value || this.vuotTongTaiSan.value || this.vuotTongDoanhThu.value);

    // Tỷ lệ thanh toán bằng CP theo cấu trúc — số CP phát hành mới = phần thanh toán CP / giá thị trường
    readonly tyLeThanhToanCP = computed(() => {
        if (this.cauTrucThanhToan.value === 'Tiền mặt') return 0;
        if (this.cauTrucThanhToan.value === 'Cổ phiếu') return 1;
        return 0.5; // Hỗn hợp
    });
    readonly soLuongCPPhatHanhMoi = computed(() => {
        const phanCP = this.giaDeXuat.value * this.tyLeThanhToanCP.value;
        return Math.round(phanCP / GIA_THI_TRUONG_CP);
    });

    // Accretion/Dilution EPS (#237) — mô hình đơn giản hoá Phase 0, không phải merger model đầy đủ
    readonly epsTruoc = computed(() => LNST_CONG_TY_ME / SO_LUONG_CP_HIEN_TAI);
    readonly lnstHopNhat = computed(() => LNST_CONG_TY_ME + LNST_MUC_TIEU_MOCK);
    readonly epsSau = computed(() => this.lnstHopNhat.value / (SO_LUONG_CP_HIEN_TAI + this.soLuongCPPhatHanhMoi.value));
    readonly accretionDilutionPct = computed(() => (this.epsSau.value / this.epsTruoc.value - 1) * 100);
    readonly laAccretive = computed(() => this.accretionDilutionPct.value > 0);

    // Hiệu ứng đồng bảo hiểm (rule #6) — đòn bẩy hợp nhất dự kiến thấp hơn cả 2 bên riêng lẻ
    readonly showCoInsuranceBanner = computed(
        () => DON_BAY_HOP_NHAT_DU_KIEN < DON_BAY_CONG_TY_ME && DON_BAY_HOP_NHAT_DU_KIEN < DON_BAY_MUC_TIEU,
    );
    readonly donBayCongTyMe = DON_BAY_CONG_TY_ME;
    readonly donBayMucTieu = DON_BAY_MUC_TIEU;
    readonly donBayHopNhatDuKien = DON_BAY_HOP_NHAT_DU_KIEN;

    init(): void {
    }

    mount(): void {
        void this.refreshWaccFromFormula88();
    }

    destroy(): void {
    }

    /** WACC discount ← #88 nếu ≈ BA 11.15%; không thì freeze. Synergy NPV: giữ BA (TODO #238). */
    async refreshWaccFromFormula88(): Promise<void> {
        try {
            const res = await postFormulaEvaluate({
                formulaNumber: 88,
                params: {
                    weightDebt: 0.35,
                    costDebt: 0.098,
                    taxRate: 0.2,
                    weightPreferred: 0,
                    costPreferred: 0,
                    weightEquity: 0.65,
                    costEquity: 0.12825,
                },
            });
            const raw = res.result ?? (res as { value?: number }).value;
            if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                const pct = raw * 100;
                if (Math.abs(pct - WACC_MAC_DINH) < 0.05) {
                    this.laiSuatChietKhau.value = pct;
                    this.beWaccNote.value = 'WACC ← tính theo công thức #88';
                    return;
                }
                this.laiSuatChietKhau.value = WACC_MAC_DINH;
                this.beWaccNote.value = `tính theo công thức #88=${pct.toFixed(2)}% — giữ freeze BA`;
                return;
            }
            this.laiSuatChietKhau.value = WACC_MAC_DINH;
            this.beWaccNote.value = res.message || 'tính theo công thức #88 lỗi — giữ freeze';
        } catch (e) {
            this.laiSuatChietKhau.value = WACC_MAC_DINH;
            this.beWaccNote.value = formatRequestError(e);
        }
    }

    /** OP-05: validate cơ bản trước khi cho phép "tính toán"/lưu thương vụ */
    tinhToan(): void {
        if (!this.congTyMucTieu.value.trim()) {
            this.errorMessage.value = 'Vui lòng nhập tên công ty mục tiêu.';
            return;
        }
        if (this.giaDeXuat.value <= 0) {
            this.errorMessage.value = 'Giá đề xuất phải lớn hơn 0.';
            return;
        }
        this.errorMessage.value = null;
    }

    /** Lưu thương vụ hiện tại vào danh sách đã lưu (SavedDeals[]) — pattern chung list+compare CFO-03/04 */
    luuThuongVu(): void {
        this.tinhToan();
        if (this.errorMessage.value) return;
        this.savedDeals.value.push({
            congTyMucTieu: this.congTyMucTieu.value,
            giaDeXuat: this.giaDeXuat.value,
            npvThuongVu: this.npvThuongVu.value,
            premium: this.premium.value,
        });
    }

    /** OP-03: xuất Excel client-side từ mock hiện tại — chưa phải blob BE thật */
    exportExcel(): void {
        // TODO BE: thay bằng gọi API export Excel thật (blob response) khi có backend
        const header = 'Cấu phần Synergy,Giá trị (₫)\n';
        const rows = [
            `Doanh thu,${this.synergyDoanhThu.value}`,
            `Chi phí,${this.synergyChiPhi.value}`,
            `Thuế,${this.synergyThue.value}`,
            `Tài chính,${this.synergyTaiChinh.value}`,
            `Tổng,${this.synergyTong.value}`,
            `NPV thương vụ,${this.npvThuongVu.value}`,
        ].join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv;charset=utf-8;'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `tham-dinh-ma-${this.congTyMucTieu.value || 'deal'}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    }

    /** → SET-CFO-01 (đã bootstrap) — xem/đổi WACC */
    goToWacc(): void {
        navigateToScreenId('CFO101_A');
    }

    /** → MAIN-CFO-04 — chưa bootstrap (chỉ 101-104 đã build trong module CFO), no-op Phase 2 */
    goToCapitalStructure(): void {
        // TODO: kích hoạt navigateToScreenId('CFO004_A') khi fn-cfo-004 bootstrap
    }

    /** → MAIN-CFO-07 (đã bootstrap cùng batch) — reciprocal link Premium (BA §13) */
    goToBenchmark(): void {
        navigateToScreenId('CFO007_A');
    }
}
