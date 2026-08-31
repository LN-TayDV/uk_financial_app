/**
 * DATA 103 — A: Ngưỡng stale & cảnh báo thiếu field (SET-DATA-03)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-data-103/business-analysis.md
 * Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). Giá trị mặc định khớp SPEC §5:
 * BCTC 30 ngày (quý) / 7 ngày (tháng), NH 2 ngày, AR/AP 3 ngày — nhất quán với UAT-SETDATA03-01
 * và mock stale ở fn-data-003.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {ref} from 'vue';

export interface Data103Thresholds {
    soNgayStaleBctc: number;
    soNgayStaleBank: number;
    soNgayStaleArAp: number;
    nguongLechTienBctcNh: number; // %
    emailCanhBao: string;
}

const DATA103_A_REG = defineScreenRegistration({
    path: 'data/103/a',
    layout: {screenTitle: 'Ngưỡng stale & cảnh báo thiếu field'},
});

// TODO BE: nạp thật từ GET /settings/data/stale-thresholds khi có backend
const MOCK_THRESHOLDS: Data103Thresholds = {
    soNgayStaleBctc: 30, // quý — SPEC §5: mặc định 30 quý / 7 tháng
    soNgayStaleBank: 2,
    soNgayStaleArAp: 3,
    nguongLechTienBctcNh: 2,
    emailCanhBao: 'ktt@congtyabc.vn',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Bean(DATA103_A_REG)
export class Data103A extends ScreenModel {
    readonly form = ref<Data103Thresholds>({...MOCK_THRESHOLDS});
    readonly errorMessage = ref<string | null>(null);
    readonly testEmailSending = ref(false);
    private savedSnapshot: Data103Thresholds = {...MOCK_THRESHOLDS};

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    /** SPEC §8 rule 1/2: số ngày stale >= 1; email hợp lệ format */
    async saveThresholds(): Promise<void> {
        const form = this.form.value;
        if (form.soNgayStaleBctc < 1 || form.soNgayStaleBank < 1 || form.soNgayStaleArAp < 1) {
            this.errorMessage.value = 'Số ngày stale phải ≥ 1.';
            return;
        }
        if (!EMAIL_REGEX.test(form.emailCanhBao)) {
            this.errorMessage.value = 'Email cảnh báo không đúng định dạng.';
            return;
        }
        this.errorMessage.value = null;
        // TODO BE: gọi PUT /settings/data/stale-thresholds thật khi có backend
        this.savedSnapshot = {...form};
        // SPEC §8 rule 3: thay đổi -> re-evaluate ma trận DATA-01 (mock: chỉ thông báo, không gọi lại API)
        await getDialogService().info({message: 'Đã áp dụng ngưỡng stale — ma trận DATA-01 sẽ re-evaluate.'});
    }

    cancelEdit(): void {
        this.form.value = {...this.savedSnapshot};
        this.errorMessage.value = null;
    }

    /** SPEC §7 "Gửi email thử" — test notification (mock, không gọi API thật) */
    async sendTestEmail(): Promise<void> {
        if (!EMAIL_REGEX.test(this.form.value.emailCanhBao)) {
            this.errorMessage.value = 'Email cảnh báo không đúng định dạng.';
            return;
        }
        // TODO BE: gọi API gửi email thử thật khi có backend
        this.testEmailSending.value = true;
        await new Promise((resolve) => setTimeout(resolve, 500));
        this.testEmailSending.value = false;
        await getDialogService().info({message: `Đã gửi email thử tới ${this.form.value.emailCanhBao} (mô phỏng).`});
    }
}
