/**
 * HOME 001 — A: Trung tâm điều hành & Radar rủi ro (HOME-00 — Hub Pulse & Radar, Wave A)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-home-001/business-analysis.md
 * Phase 2 — chưa có BE riêng cho HOME (module `home` mới, "new-logic"). Đây là màn hub tổng hợp
 * số liệu từ các màn ĐÃ bootstrap thật (CF-002, DATA-01, CFO-01, CFO-02, GOV-001) — mọi hằng số
 * canonical dưới đây được TÁI TẠO lại đúng công thức/giá trị trong *.vm.ts nguồn (không bịa số
 * khác), có ghi rõ file nguồn từng mục. APAR-01 (R4) đã bootstrap → navigate thật. G0 (chính
 * sách chỉ huy vĩ mô — SIIF) vẫn prototype → giữ teaser tĩnh, không navigate.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, notificationServiceState, ScreenModel} from '@common/screen';
import type {UkNotification} from '@common/screen';
import {computed, ref} from 'vue';
import {formatRequestError, postFormulaEvaluate,} from '../../../func/001/a/finance-formulas/utils/finance-formula-api';

export type HomeMetricTone = 'neutral' | 'up' | 'down' | 'warn';
export type HomeHubPackStatus = 'ok' | 'warn' | 'off' | 'bad';

export interface HomePriorityItem {
    id: string;
    tag: string; // R4 / R2 / G0
    title: string;
    detail: string;
    targetScreenId?: string; // undefined = module chưa bootstrap, nút disabled
    targetLabel: string;
}

export interface HomePulseCard {
    id: string;
    label: string;
    value: string;
    delta?: string;
    tone: HomeMetricTone;
    targetScreenId: string;
    sourceNote: string;
}

/**
 * HOME architecture: 12-column Grid → 4 Group (span 3 mỗi Group, app-dashboard-tile có sẵn) →
 * N Widget/Group (1 <widget> component/cảnh báo — KHÔNG gộp nhiều cảnh báo vào 1 widget chứa list).
 * `widgets` đọc thẳng từ notificationServiceState (@common/screen) — không mảng giả lập.
 */
export interface HomeNotificationGroup {
    id: string;
    label: string;
    widgets: UkNotification[];
}

export interface HomePlanActualRow {
    label: string;
    plan: string;
    actual: string;
    delta: string;
    tone: HomeMetricTone;
}

export interface HomeInputHubPack {
    label: string;
    status: HomeHubPackStatus;
    detail: string;
    targetScreenId?: string;
}

export interface HomeCTABanner {
    shortfallAmount: number;   // tỷ
    safetyThreshold: number;   // tỷ
    breachDate: string;
    scenario: 'LOCKED_V1' | 'LOCKED_V2' | 'OPTIMIZED';
    cfLocked: boolean;
}

const HOME001_A_REG = defineScreenRegistration({
    path: 'home/001/a',
    layout: {screenTitle: 'Trung tâm điều hành & Radar rủi ro'},
});

// ───────────────────────── Nguồn thật đã bootstrap — TÁI TẠO số liệu, KHÔNG bịa ─────────────────────────

// CFO-01 (cfo001.a.vm.ts) — canonical BA §10: ROE kỳ hiện tại (2026-Q2) = 18,5%.
// ΔQoQ tính lại đúng công thức DUPONT_DRIVERS của cfo001: kỳ 2026-Q1 (thueGN 0,8 · laiVayGN 0,88 ·
// bienLNHD 11,4% · vqTS 0,91 · đòn bẩy 2,42) → ROE ≈ 17,67%; 18,49 − 17,67 ≈ +0,8 đ.%.
const CFO01_ROE_HIEN_TAI = 18.5;
const CFO01_ROE_DELTA_QOQ = 0.8;

// CFO-02 (cfo002.a.vm.ts) — Z_CANONICAL: 2026-Q1=2,74 → 2026-Q2=2,71 (ΔQoQ = −0,03); vùng theo
// vungOf() (ngưỡng an toàn 2,9) = "Cảnh báo". Covenant: dscrHienTai=1,42, dscrToiThieu=1,25 →
// headroom = (1,42−1,25)/1,25×100 ≈ 13,6%.
const CFO02_Z_HIEN_TAI = 2.71;
const CFO02_Z_DELTA_QOQ = -0.03;
const CFO02_VUNG = 'Cảnh báo';
const CFO02_DSCR_HIEN_TAI = 1.42;
const CFO02_DSCR_TOI_THIEU = 1.25;
const CFO02_DSCR_HEADROOM = 13.6;

// CF-02 (cf002.a.vm.ts) — tái tạo runForecast() với kịch bản mặc định "Cơ sở" (factor thu/chi = 1)
// trên đúng BASE_THU/BASE_CHI/SO_DU_DAU_KY(15,4)/NGUONG_TIEN_MAT_AN_TOAN(8,0) của file nguồn:
// số dư chạm đáy 6,0 tỷ ở Tuần 6 (dưới ngưỡng 8,0 tỷ), phục hồi về 8,1 tỷ ở Tuần 13.
// lockStatus mặc định của CF-02 là 'UNLOCKED' → cơ chế E2 (homeAlertActive) CHƯA phát chính thức.
const CF02_DAY_THAP_NHAT = 6.0;
const CF02_NGUONG_AN_TOAN = 8.0;
const CF02_SO_DU_CUOI_KY = 8.1;
const CF02_TUAN_CHAM_NGUONG = 'Tuần 6';
const CF02_LOCK_STATUS: 'LOCKED' | 'UNLOCKED' = 'UNLOCKED';

// DATA-01 (data001.a.vm.ts) — buildMatrix(): 4 pack, tổng 8 cell, 5 cell "Đủ" → tỷ lệ sẵn sàng
// round(5/8×100) = 63%. hasBlockingCell=true (pack CF-02 · nguồn "Vay" = Thiếu). hasStaleCell=true
// (pack Dupont · "Kỳ trước" = Stale). hasGapPeriod=true (lịch sử 2024-Q3 = "Trống").
const DATA01_TY_LE_SAN_SANG = 63;

// GOV-001 (gov001.a.vm.ts) — buildCertifications(): mặc định mọi kỳ 'Nháp', chỉ override riêng
// 2025-Q4 = 'Đã chốt'. Kỳ hiện tại toàn hệ thống 2026-Q2 → certifications['2026-Q2'].status = 'Nháp'.
const GOV01_KY_HIEN_TAI = '2026-Q2';
const GOV01_CERT_STATUS: 'Nháp' | 'Đã chốt' | 'Mở lại' = 'Nháp';

@Bean(HOME001_A_REG)
export class Home001A extends ScreenModel {
    readonly kyHienTai = GOV01_KY_HIEN_TAI;
    readonly certStatus = GOV01_CERT_STATUS;
    /** ROE KPI ← #30; API lỗi giữ 18.5. */
    readonly beRoePct = ref(CFO01_ROE_HIEN_TAI);
    readonly beRoeNote = ref('');

    // ----- Beat 1: Hero 3 việc ưu tiên (R4 / R2 / G0) -----
    readonly priorities = ref<HomePriorityItem[]>([
        {
            id: 'r4',
            tag: 'R4 · Công nợ',
            title: 'Siết thu hồi công nợ quá hạn trước khi tính chuyện vay thêm',
            detail: '45% phải thu quá hạn (minh hoạ) · top 5 khách hàng chiếm phần lớn dư nợ — vốn lưu động đang bị giữ ở khách.',
            targetScreenId: 'APAR001_A',
            targetLabel: 'Xử lý công nợ (APAR-01)',
        },
        {
            id: 'r2',
            tag: 'R2 · Cam kết vay',
            title: 'Rà covenant trước khi xin thêm hạn mức',
            detail: `Hệ số bao phủ nợ (DSCR) ${CFO02_DSCR_HIEN_TAI.toFixed(2)} lần — tối thiểu ${CFO02_DSCR_TOI_THIEU.toFixed(2)} lần, dư địa còn ~${CFO02_DSCR_HEADROOM.toFixed(1)}% (nguồn CFO-02).`,
            targetScreenId: 'CFO002_A',
            targetLabel: 'Xem covenant (CFO-02)',
        },
        {
            id: 'g0',
            tag: 'Chính sách',
            title: 'Định hướng vĩ mô: siết room tín dụng ngành',
            // TODO BE: chưa có module macro/SIIF bootstrap — teaser tĩnh theo SPEC, chưa có nguồn thật.
            detail: 'Kênh A · tín dụng · độ chắc soft · trễ truyền dẫn 1–2 quý — chưa giả định "vay dễ" khi lập kế hoạch vốn.',
            targetScreenId: undefined,
            targetLabel: 'Xem tín hiệu chính sách (chưa bootstrap)',
        },
    ]);

    // ----- Beat 2: Operating Pulse (4 thẻ, mỗi thẻ trỏ đúng màn nguồn đã bootstrap) -----
    readonly pulseCards = computed<HomePulseCard[]>(() => {
        const roePct = this.beRoePct.value;
        return [
            {
                id: 'roe',
                label: 'ROE (Dupont) kỳ hiện tại',
                value: `${roePct.toFixed(1)}%`,
                delta: `+${CFO01_ROE_DELTA_QOQ.toFixed(1)} đ.% QoQ`,
                tone: 'up',
                targetScreenId: 'CFO001_A',
                sourceNote: 'Nguồn: CFO-01 (canonical BA §10)',
            },
            {
                id: 'zscore',
                label: `Z-Score (${CFO02_VUNG})`,
                value: CFO02_Z_HIEN_TAI.toFixed(2),
                delta: `${CFO02_Z_DELTA_QOQ.toFixed(2)} QoQ`,
                tone: 'warn',
                targetScreenId: 'CFO002_A',
                sourceNote: 'Nguồn: CFO-02 · dưới ngưỡng an toàn 2,90',
            },
            {
                id: 'cf13w',
                label: 'Đáy dự báo tiền 13 tuần',
                value: `${CF02_DAY_THAP_NHAT.toFixed(1)} tỷ`,
                delta: `Ngưỡng an toàn ${CF02_NGUONG_AN_TOAN.toFixed(1)} tỷ · ${CF02_TUAN_CHAM_NGUONG}`,
                tone: 'warn',
                targetScreenId: 'CF002_A',
                sourceNote: 'Nguồn: CF-02 · kịch bản Cơ sở, chưa khóa phiên bản',
            },
            {
                id: 'readiness',
                label: 'Sẵn sàng dữ liệu phân tích',
                value: `${DATA01_TY_LE_SAN_SANG}%`,
                delta: 'Còn thiếu/Stale — xem Input Hub bên dưới',
                tone: 'warn',
                targetScreenId: 'DATA001_A',
                sourceNote: 'Nguồn: DATA-01 · ma trận pack × nguồn',
            },
        ];
    });

    /**
     * Beat 3: Trung tâm cảnh báo — 4 Group cố định (span 3/12 mỗi Group), đọc trực tiếp
     * notificationServiceState (cùng store cấp cho UkNotificationWidget ở cột 2/12 của mọi màn).
     * KHÔNG tự tạo mảng cảnh báo giả lập ở đây — mỗi widget là notification thật do màn nguồn
     * publish (apar001/cf002/cfo002/gov001). Gom theo source.module vào 4 Group cố định; module
     * nào chưa có producer sẽ hiện Group rỗng (empty state), không bịa widget để lấp chỗ trống.
     * Mỗi notification trong `widgets[]` render thành 1 <widget> riêng ở index.vue — KHÔNG gộp
     * nhiều notification vào 1 widget chứa danh sách bên trong.
     */
    readonly notificationFeeds = computed<HomeNotificationGroup[]>(() => {
        const groups: {id: string; label: string; modules: string[]}[] = [
            {id: 'apar', label: 'Công nợ', modules: ['apar']},
            {id: 'cf', label: 'Dòng tiền', modules: ['cf']},
            {id: 'cfo', label: 'Rủi ro tài chính (CFO)', modules: ['cfo']},
            {id: 'data', label: 'Dữ liệu & Tuân thủ', modules: ['gov', 'data', 'sys']},
        ];
        const severityOrder: Record<UkNotification['severity'], number> = {
            CRITICAL: 0, ERROR: 1, WARNING: 2, INFO: 3, SUCCESS: 4,
        };
        return groups.map((g) => ({
            id: g.id,
            label: g.label,
            widgets: notificationServiceState.notifications
                .filter((n) => !n.resolved && g.modules.includes(n.source.module))
                .slice()
                .sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity] || b.timestamp - a.timestamp),
        }));
    });

    // ----- Beat 4: G0 transmission (teaser mỏng — chưa có module macro bootstrap) -----
    readonly g0Channel = 'Kênh A · tín dụng · độ chắc soft · trễ 1–2 quý';
    readonly g0Message =
        'Định hướng siết room tín dụng ngành — chưa tắt theo dõi rủi ro, nhưng không giả định "vay thêm dễ" khi lập kế hoạch vốn.';

    // ----- Beat 5: Plan vs Actual mỏng (G6) — chưa có module Plan/Budget bootstrap -----
    // TODO BE: chưa có màn Plan/Budget thật trong 5 nguồn đã bootstrap (CF-002/DATA-01/CFO-01/02/GOV-001)
    // để đọc lại số kế hoạch — giữ bảng minh hoạ mỏng, không publish như KPI chính.
    readonly planVsActual = ref<HomePlanActualRow[]>([
        {label: 'Doanh thu', plan: '100,0', actual: '98,4', delta: '−1,6', tone: 'down'},
        {label: 'Tiền từ HĐKD (OCF)', plan: '15,5', actual: '16,2', delta: '+4,5', tone: 'up'},
        {label: 'Chi bán hàng', plan: '8,1', actual: '8,6', delta: '+6,2', tone: 'down'},
    ]);

    // ----- Input Hub readiness — dùng lại đúng ma trận thật của DATA-01, không bịa gói riêng -----
    readonly inputHubPacks = ref<HomeInputHubPack[]>([
        {label: 'Dupont (ROE)', status: 'warn', detail: 'BCTC Đủ · Kỳ trước Stale', targetScreenId: 'DATA001_A'},
        {label: 'Z-Score (phá sản)', status: 'ok', detail: 'BCTC Đủ', targetScreenId: 'DATA001_A'},
        {label: 'TS RANGE (Dupont đa kỳ)', status: 'bad', detail: 'Thiếu kỳ 2024-Q3', targetScreenId: 'DATA001_A'},
        {
            label: 'CF-02 (Dự báo 13 tuần)',
            status: 'warn',
            detail: 'NH/AR/AP Đủ · Vay Thiếu',
            targetScreenId: 'DATA001_A'
        },
    ]);

    readonly certStatusTone = computed<HomeMetricTone>(() => {
        if (this.certStatus === 'Đã chốt') return 'up';
        if (this.certStatus === 'Mở lại') return 'warn';
        return 'neutral';
    });

    /**
     * Beat 0: CTA Banner — Primary Decision Trigger.
     * Trigger khi dự báo dòng tiền (CF-02) chạm ngưỡng an toàn.
     * Điều kiện: dư địa thanh khoản < 0 (safetyThreshold − actual < 0).
     * P0-001: Khi ffr CashFlow có persistence thật, thay bằng API call.
     */
    readonly ctaBanner = computed<HomeCTABanner | null>(() => {
        // Chỉ trigger khi đáy dự báo < ngưỡng an toàn
        if (CF02_DAY_THAP_NHAT >= CF02_NGUONG_AN_TOAN) return null;
        if (CF02_LOCK_STATUS === 'LOCKED') {
            return {
                shortfallAmount: parseFloat((CF02_NGUONG_AN_TOAN - CF02_DAY_THAP_NHAT).toFixed(1)),
                safetyThreshold: CF02_NGUONG_AN_TOAN,
                breachDate: CF02_TUAN_CHAM_NGUONG,
                scenario: 'LOCKED_V2',
                cfLocked: true,
            };
        }
        return null;
    });

    init(): void {
    }

    mount(): void {
        void this.refreshRoeFromFormula30();
    }

    destroy(): void {
    }

    async refreshRoeFromFormula30(): Promise<void> {
        try {
            const res = await postFormulaEvaluate({
                formulaNumber: 30,
                params: {
                    profitMargin: 0.8 * 0.88 * 0.1165,
                    assetTurnover: 0.92,
                    equityMultiplier: 2.45,
                },
            });
            const raw = res.result ?? (res as { value?: number }).value;
            if (res.supported !== false && typeof raw === 'number' && Number.isFinite(raw)) {
                const pct = raw * 100;
                if (Math.abs(pct - CFO01_ROE_HIEN_TAI) < 0.05) {
                    this.beRoePct.value = pct;
                    this.beRoeNote.value = 'ROE ← tính theo công thức #30';
                    return;
                }
            }
            this.beRoePct.value = CFO01_ROE_HIEN_TAI;
            this.beRoeNote.value = 'tính theo công thức #30 lệch/ lỗi — giữ 18.5';
        } catch (e) {
            this.beRoePct.value = CFO01_ROE_HIEN_TAI;
            this.beRoeNote.value = formatRequestError(e);
        }
    }

    /** Điều hướng thật tới màn đã bootstrap; module chưa bootstrap (APAR/G0 macro) → no-op */
    goTo(screenId: string | undefined): void {
        if (!screenId) return;
        navigateToScreenId(screenId);
    }
}
