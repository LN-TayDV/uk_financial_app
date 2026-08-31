/**
 * FFR 001 — 画面 B（副画面ダイアログ）
 *
 * Mẫu modal: ScreenModal<TParams, TResult> + registerOnly.
 * @see uk.vue/docs/flowcharts/xem-luu-do.html#m04 — mẫu modal (FFR001_B)
 */
import { Bean, ScreenModal } from '@common/screen';
import { ref } from 'vue';

/** Params — ntsModal<..., Ffr001BDialogParams>(path, params) */
export type Ffr001BDialogParams = {
    name?: string;
};

/** Result — closeWith / onClosed */
export type Ffr001BDialogResult = {
    amount: number | null;
};

@Bean({
    screenId: 'FFR001_B',
    path: 'ffr/001/b',
    layout: { screenTitle: 'FFR 001 — B' },
    registerOnly: true,
})
export class Ffr001B extends ScreenModal<Ffr001BDialogParams, Ffr001BDialogResult> {
    readonly amount = ref<number | null>(null);

    mount(): void {}

    destroy(): void {}

    closeDialog(): void {
        this.closeWith({ amount: this.amount.value });
    }

    cancelDialog(): void {
        this.cancelModal();
    }
}
