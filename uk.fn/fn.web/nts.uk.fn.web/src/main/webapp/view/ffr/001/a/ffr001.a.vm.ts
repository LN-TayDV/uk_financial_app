/**
 * FFR 001 — 画面 A（Primitive constraint 試験）
 */
import {
    Bean,
    defineConstraints,
    ntsModal,
    ScreenModel,
} from '@common/screen';
import {ref} from 'vue';

/** SimpleName → FQCN（この 1 オブジェクトだけ定義） */
export const FFR001_CONSTRAINTS = defineConstraints({
    Year: 'nts.arc.time.calendar.Year',
    RetirementAge: 'application.domain.primitive.RetirementAge',
    DepartmentCode: 'application.domain.primitive.DepartmentCode',
    BonusAmount: 'application.domain.primitive.BonusAmount',
    WorkRate: 'application.domain.primitive.WorkRate',
});

@Bean({
    screenId: 'FFR001_A',
    path: 'ffr/001/a',
    layout: {
        screenTitle: 'FFR 001 — A',
    },
    constraints: FFR001_CONSTRAINTS,
})
export class Ffr001A extends ScreenModel {
    readonly name = ref('');
    readonly year = ref<number | null>(null);
    readonly retirementAge = ref<number | null>(null);
    readonly departmentCode = ref('');
    readonly bonusAmount = ref<number | null>(null);
    readonly workRate = ref<number | null>(null);

    init(): void {
    }

    mount(): void {
    }

    destroy(): void {
    }

    /** [Modal] Mở B — param `name` chỉ đọc; kết quả ghi `bonusAmount`, không nối vào `name`. */
    openDialogB(): void {
        ntsModal('ffr/001/b', {name: this.name.value}).onClosed((data :any) => {
            if (data?.amount == null) {
                return;
            }
            this.bonusAmount.value = data.amount;
        });
    }
}
