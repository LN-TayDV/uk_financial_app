/**
 * DATA 101 — A: Kết nối nguồn & lịch nạp (SET-DATA-01)
 *
 * BA: .claude/legacy/agents/projects/financial-app/screens/fn-data-101/business-analysis.md
 * Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). BA §9: SPEC §4 wire tối giản
 * nhưng §12 xác nhận mock HTML thật có bảng "Nguồn đã kết nối" (CRUD list) + form thêm/sửa —
 * theo đúng mock CRUD thật (golden pattern `view/cf/101/a/`), không theo wire tối giản §4.
 * Mock ≥2 kênh đã kết nối (BA §10) để bảng CRUD có ý nghĩa.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {ref} from 'vue';

export type Data101KenhNap = 'File' | 'API' | 'Email';

export interface Data101Channel {
    id: string;
    kenhNap: Data101KenhNap;
    lichNhac: string;
    ownerKTT: string;
    allowedSourceSystems: string[];
    trangThai: 'Hoạt động' | 'Lỗi';
}

const DATA101_A_REG = defineScreenRegistration({
    path: 'data/101/a',
    layout: {screenTitle: 'Kết nối nguồn & lịch nạp'},
});

export const SOURCE_SYSTEM_OPTIONS = ['MISA', 'Excel', 'SAP', 'Oracle ERP', 'Fast Accounting'];

// TODO BE: nạp thật từ GET /settings/data/intake khi có backend
const MOCK_CHANNELS: Data101Channel[] = [
    {
        id: 'ch-1',
        kenhNap: 'File',
        lichNhac: '0 0 1 */3 *',
        ownerKTT: 'Nguyễn Văn A (KTT)',
        allowedSourceSystems: ['MISA', 'Excel'],
        trangThai: 'Hoạt động',
    },
    {
        id: 'ch-2',
        kenhNap: 'API',
        lichNhac: '',
        ownerKTT: 'Trần Thị B (QTV)',
        allowedSourceSystems: ['SAP'],
        trangThai: 'Lỗi',
    },
];

function emptyForm(): Data101Channel {
    return {id: '', kenhNap: 'File', lichNhac: '', ownerKTT: '', allowedSourceSystems: [], trangThai: 'Lỗi'};
}

@Bean(DATA101_A_REG)
export class Data101A extends ScreenModel {
    readonly channels = ref<Data101Channel[]>(MOCK_CHANNELS);
    readonly selectedId = ref<string | null>(null);
    readonly form = ref<Data101Channel>(emptyForm());
    readonly isNew = ref(false);
    readonly testingConnection = ref(false);
    readonly errorMessage = ref<string | null>(null);

    readonly sourceSystemOptions = SOURCE_SYSTEM_OPTIONS;

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    addNew(): void {
        this.selectedId.value = null;
        this.isNew.value = true;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
    }

    editChannel(id: string): void {
        const channel = this.channels.value.find((c) => c.id === id);
        if (!channel) return;
        this.selectedId.value = id;
        this.isNew.value = false;
        this.form.value = {...channel, allowedSourceSystems: [...channel.allowedSourceSystems]};
        this.errorMessage.value = null;
    }

    cancelEdit(): void {
        this.selectedId.value = null;
        this.isNew.value = false;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
    }

    toggleSourceSystem(system: string): void {
        const list = this.form.value.allowedSourceSystems;
        const idx = list.indexOf(system);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(system);
    }

    /** OP-04: Kiểm tra kết nối API — test stub, không gọi API thật */
    async testConnection(): Promise<void> {
        // TODO BE: gọi POST /settings/data/intake/test-connection thật khi có backend
        this.testingConnection.value = true;
        this.errorMessage.value = null;
        await new Promise((resolve) => setTimeout(resolve, 600));
        this.testingConnection.value = false;
        if (!this.form.value.ownerKTT) {
            this.errorMessage.value = 'Không kết nối được — kiểm tra token.';
            return;
        }
        this.form.value.trangThai = 'Hoạt động';
        await getDialogService().info({message: 'Kết nối thành công (mô phỏng).'});
    }

    /** SPEC §8: OwnerKTT bắt buộc khi bật LichNhac; ít nhất 1 AllowedSourceSystems */
    async saveChannel(): Promise<void> {
        const form = this.form.value;
        if (form.lichNhac && !form.ownerKTT) {
            this.errorMessage.value = 'Cần nhập Người nhận cảnh báo khi đã bật Lịch nhắc nạp.';
            return;
        }
        if (form.allowedSourceSystems.length === 0) {
            this.errorMessage.value = 'Chọn ít nhất 1 hệ thống nguồn cho phép.';
            return;
        }
        this.errorMessage.value = null;
        if (this.isNew.value) {
            const id = `ch-${Date.now()}`;
            this.channels.value.push({...form, id});
        } else if (this.selectedId.value) {
            const idx = this.channels.value.findIndex((c) => c.id === this.selectedId.value);
            if (idx >= 0) this.channels.value[idx] = {...form, id: this.selectedId.value};
        }
        await getDialogService().info({message: 'Đã lưu cấu hình kênh nạp.'});
        this.cancelEdit();
    }

    async deleteChannel(id: string): Promise<void> {
        const ok = await getDialogService().confirm({message: 'Xóa kênh nạp này?'});
        if (!ok) return;
        this.channels.value = this.channels.value.filter((c) => c.id !== id);
        if (this.selectedId.value === id) this.cancelEdit();
    }
}
