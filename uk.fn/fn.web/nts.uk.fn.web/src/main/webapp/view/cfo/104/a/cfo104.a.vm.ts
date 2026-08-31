/**
 * CFO 104 — A: Ngưỡng tập trung kinh tế — VB-15 (SET-CFO-04)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-cfo-104/business-analysis.md
 * Phase 0 — chưa có BE/API `/settings/cfo/concentration-thresholds` thật. 2 card (Ngưỡng thông
 * báo / Chi phí & độ trễ tuân thủ) + Lưu (xác nhận)/Hủy (revert snapshot).
 *
 * SỐ LIỆU CANONICAL — PHẢI khớp `fn-cfo-006` khi màn đó build (BA §10): thị phần 20%, tổng tài
 * sản 800.000.000.000₫, tổng doanh thu 1.000.000.000.000₫, độ trễ 45 ngày, chi phí 800.000.000₫.
 */
import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export interface Cfo104Thresholds {
    nguongThiPhanKetHop: number; // % — mặc định 20
    nguongTongTaiSanKetHop: number; // ₫ — mặc định 800.000.000.000
    nguongTongDoanhThuKetHop: number; // ₫ — mặc định 1.000.000.000.000
    doTreXinPhepUocTinh: number; // ngày — mặc định 45
    chiPhiTuanThuUocTinh: number; // ₫ — mặc định 800.000.000
}

const CFO104_A_REG = defineScreenRegistration({
    path: 'cfo/104/a',
    layout: {screenTitle: 'Ngưỡng tập trung kinh tế (VB-15)'},
});

// CANONICAL — khớp fn-cfo-006 (MAIN-CFO-06), nguồn NĐ hướng dẫn Luật Cạnh tranh 2018
function buildDefaultThresholds(): Cfo104Thresholds {
    return {
        nguongThiPhanKetHop: 20,
        nguongTongTaiSanKetHop: 800_000_000_000,
        nguongTongDoanhThuKetHop: 1_000_000_000_000,
        doTreXinPhepUocTinh: 45,
        chiPhiTuanThuUocTinh: 800_000_000,
    };
}

@Bean(CFO104_A_REG)
export class Cfo104A extends ScreenModel {
    readonly form = ref<Cfo104Thresholds>(buildDefaultThresholds());
    readonly errorMessage = ref<string | null>(null);

    private savedForm: Cfo104Thresholds = buildDefaultThresholds();

    readonly isDirty = computed(() => JSON.stringify(this.form.value) !== JSON.stringify(this.savedForm));

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    /** SPEC §8: tất cả field bắt buộc (✓), giá trị không âm; % trong [0,100] */
    async save(): Promise<void> {
        const f = this.form.value;
        if (f.nguongThiPhanKetHop < 0 || f.nguongThiPhanKetHop > 100) {
            this.errorMessage.value = 'Ngưỡng thị phần kết hợp phải trong khoảng 0–100%.';
            return;
        }
        if (
            f.nguongTongTaiSanKetHop < 0 ||
            f.nguongTongDoanhThuKetHop < 0 ||
            f.doTreXinPhepUocTinh < 0 ||
            f.chiPhiTuanThuUocTinh < 0
        ) {
            this.errorMessage.value = 'Các ngưỡng và chi phí/độ trễ phải là số không âm.';
            return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi API PUT /settings/cfo/concentration-thresholds thật khi có backend
        this.savedForm = {...f};
        await getDialogService().info({message: 'Đã lưu ngưỡng tập trung kinh tế (VB-15).'});
    }

    /** SPEC "Sửa 19/07/2026": Hủy bỏ thay đổi — revert về snapshot đã lưu gần nhất */
    async cancel(): Promise<void> {
        if (this.isDirty.value) {
            const ok = await getDialogService().confirm({message: 'Bỏ các thay đổi chưa lưu trên ngưỡng tập trung kinh tế?'});
            if (!ok) return;
        }
        this.form.value = {...this.savedForm};
        this.errorMessage.value = null;
    }

    /** "→ Xem MAIN-CFO-06" — fn-cfo-006 đã fe-built (SPEC §7 deep-link) */
    goToMainCfo06(): void {
        navigateToScreenId('CFO006_A');
    }
}
