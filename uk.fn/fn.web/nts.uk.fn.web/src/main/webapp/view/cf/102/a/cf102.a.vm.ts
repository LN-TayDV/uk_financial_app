/**
 * CF 102 — A: Kịch bản Dự báo Dòng tiền (SET-CF-02)
 *
 * SET: id = random PK; code = Mã kịch bản (00001…). UI chỉ hiện code.
 */
import {
    Bean,
    defineScreenRegistration,
    navigateToScreenId,
    newEntityId,
    nextBusinessCode,
    ScreenModel,
} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, ref} from 'vue';

export interface Cf102Scenario {
    id: string;
    code: string;
    tenKichBan: string;
    heSoGiamDoanhThu: number;
    soNgayTreThu: number;
    bienDongLaiSuat: number;
    nguongTienMatAnToan: number;
    nguongGoiYMillerOrr: number;
    nguongGoiYBaumol: number;
    macDinh: boolean;
}

const CF102_A_REG = defineScreenRegistration({
    path: 'cf/102/a',
    layout: {screenTitle: 'Kịch bản Dự báo Dòng tiền'},
});

export const CF102_CODE_LABEL = 'Mã kịch bản';
export const CF102_CODE_PAD = 5;

const MOCK_SCENARIOS: Cf102Scenario[] = [
    {
        id: 'b2c3d4e5-f6a7-8901-bcde-f10200000001',
        code: '00001',
        tenKichBan: 'Cơ sở',
        heSoGiamDoanhThu: 0,
        soNgayTreThu: 0,
        bienDongLaiSuat: 0,
        nguongTienMatAnToan: 8_000_000_000,
        nguongGoiYMillerOrr: 8_200_000_000,
        nguongGoiYBaumol: 7_900_000_000,
        macDinh: true,
    },
    {
        id: 'b2c3d4e5-f6a7-8901-bcde-f10200000002',
        code: '00002',
        tenKichBan: 'Lạc quan',
        heSoGiamDoanhThu: -10,
        soNgayTreThu: 0,
        bienDongLaiSuat: -1,
        nguongTienMatAnToan: 6_000_000_000,
        nguongGoiYMillerOrr: 6_100_000_000,
        nguongGoiYBaumol: 5_900_000_000,
        macDinh: false,
    },
    {
        id: 'b2c3d4e5-f6a7-8901-bcde-f10200000003',
        code: '00003',
        tenKichBan: 'Thận trọng',
        heSoGiamDoanhThu: 15,
        soNgayTreThu: 15,
        bienDongLaiSuat: 1.5,
        nguongTienMatAnToan: 9_500_000_000,
        nguongGoiYMillerOrr: 9_800_000_000,
        nguongGoiYBaumol: 9_400_000_000,
        macDinh: false,
    },
];

function emptyForm(): Cf102Scenario {
    return {
        id: '',
        code: '',
        tenKichBan: '',
        heSoGiamDoanhThu: 0,
        soNgayTreThu: 0,
        bienDongLaiSuat: 0,
        nguongTienMatAnToan: 0,
        nguongGoiYMillerOrr: 0,
        nguongGoiYBaumol: 0,
        macDinh: false,
    };
}

@Bean(CF102_A_REG)
export class Cf102A extends ScreenModel {
    readonly codeLabel = CF102_CODE_LABEL;
    readonly scenarios = ref<Cf102Scenario[]>(MOCK_SCENARIOS);
    readonly selectedId = ref<string | null>(null);
    readonly form = ref<Cf102Scenario>(emptyForm());
    readonly isNew = ref(false);
    readonly errorMessage = ref<string | null>(null);

    readonly canDelete = computed(() => !!this.selectedId.value && !this.isNew.value);
    readonly formOpen = computed(() => this.isNew.value || !!this.selectedId.value);
    readonly codeReadonly = computed(() => !this.isNew.value);

    init(): void {
    }

    mount(): void {
        this.ensureListSelection();
    }

    destroy(): void {
    }

    ensureListSelection(): void {
        const list = this.scenarios.value;
        if (list.length === 0) {
            this.selectedId.value = null;
            this.isNew.value = false;
            this.form.value = emptyForm();
            this.errorMessage.value = null;
            return;
        }
        if (this.isNew.value) return;
        const id = this.selectedId.value;
        const stillThere = id != null && list.some((s) => s.id === id);
        if (!stillThere) this.selectScenario(list[0].id);
    }

    addScenario(): void {
        this.selectedId.value = null;
        this.isNew.value = true;
        this.form.value = {
            ...emptyForm(),
            id: newEntityId(),
            code: nextBusinessCode(
                this.scenarios.value.map((s) => s.code),
                CF102_CODE_PAD,
            ),
            tenKichBan: 'Kịch bản mới',
        };
        this.errorMessage.value = null;
    }

    selectScenario(id: string): void {
        const scenario = this.scenarios.value.find((s) => s.id === id);
        if (!scenario) return;
        this.selectedId.value = id;
        this.isNew.value = false;
        this.form.value = {...scenario};
        this.errorMessage.value = null;
    }

    /** @deprecated use selectScenario */
    editScenario(id: string): void {
        this.selectScenario(id);
    }

    cancelEdit(): void {
        this.errorMessage.value = null;
        this.isNew.value = false;
        this.ensureListSelection();
        if (this.selectedId.value) {
            const scenario = this.scenarios.value.find((s) => s.id === this.selectedId.value);
            if (scenario) this.form.value = {...scenario};
        }
    }

    async saveScenario(): Promise<void> {
        const form = this.form.value;
        if (!form.code) {
            this.errorMessage.value = `Vui lòng có ${CF102_CODE_LABEL}.`;
            return;
        }
        if (!form.tenKichBan) {
            this.errorMessage.value = 'Vui lòng nhập tên kịch bản.';
            return;
        }
        if (!form.nguongTienMatAnToan || form.nguongTienMatAnToan <= 0) {
            this.errorMessage.value = 'Ngưỡng tiền mặt an toàn phải lớn hơn 0.';
            return;
        }
        const selfId = this.isNew.value ? form.id : this.selectedId.value;
        if (this.scenarios.value.some((s) => s.code === form.code && s.id !== selfId)) {
            this.errorMessage.value = `${CF102_CODE_LABEL} đã tồn tại — không được trùng.`;
            return;
        }
        if (this.scenarios.value.some((s) => s.tenKichBan === form.tenKichBan && s.id !== selfId)) {
            this.errorMessage.value = 'Tên kịch bản đã tồn tại — không được trùng.';
            return;
        }
        this.errorMessage.value = null;

        const id = this.isNew.value ? form.id || newEntityId() : this.selectedId.value!;
        const saved: Cf102Scenario = {...form, id};

        if (saved.macDinh) {
            this.scenarios.value.forEach((s) => (s.macDinh = false));
        }

        if (this.isNew.value) {
            this.scenarios.value.push(saved);
        } else {
            const idx = this.scenarios.value.findIndex((s) => s.id === id);
            if (idx >= 0) this.scenarios.value[idx] = saved;
        }
        this.selectedId.value = id;
        this.isNew.value = false;
        this.form.value = {...saved};
        await getDialogService().info({message: 'Đã lưu kịch bản.'});
    }

    async deleteScenario(id: string): Promise<void> {
        const target = this.scenarios.value.find((s) => s.id === id);
        const message =
            target?.macDinh ?
                'Kịch bản này đang là MẶC ĐỊNH. Xoá sẽ khiến hệ thống KHÔNG còn kịch bản mặc định nào. Vẫn xoá?'
                : 'Xóa kịch bản này?';
        const ok = await getDialogService().confirm({message});
        if (!ok) return;
        this.scenarios.value = this.scenarios.value.filter((s) => s.id !== id);
        this.isNew.value = false;
        this.selectedId.value = null;
        this.form.value = emptyForm();
        this.errorMessage.value = null;
        this.ensureListSelection();
    }

    goToForecast(): void {
        navigateToScreenId('CF002_A');
    }
}
