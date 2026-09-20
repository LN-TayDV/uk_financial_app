import { computed, type ComputedRef } from 'vue';
import { ScreenModel } from './screen-model';
import { resetModalRefs, type RefResetValues } from './screen-vm-reset';
import { useScreenModal } from '../../dialog/use-screen-modal';

/**
 * Lá»›p cÆ¡ sá»Ÿ mÃ n hÃ¬nh phá»¥ (registerOnly) â€” params/result cÃ³ kiá»ƒu.
 *
 * Má»—i láº§n ntsModal má»Ÿ â†’ VM má»›i; Ä‘Ã³ng â†’ destroy + releaseModalScreenVm.
 *
 * [1] init â€” resetModalRefs: ref vá» máº·c Ä‘á»‹nh (trá»« params tá»« cha)
 * [2] setupView â€” inject params qua useScreenModal (báº¯t buá»™c Ä‘áº§u index.vue)
 * [3] destroy â€” buildScreenLifecycle gá»i releaseModalScreenVm
 */
export abstract class ScreenModal<TParams = unknown, TResult = unknown> extends ScreenModel {
    private modalApi: ReturnType<typeof useScreenModal<TParams, TResult>> | undefined;

    /** Override khi field cáº§n giÃ¡ trá»‹ khá»Ÿi táº¡o khÃ¡c inferResetValue */
    protected modalResetOverrides(): RefResetValues {
        return {};
    }

    init(): void | Promise<void> {
        resetModalRefs(this, this.modalResetOverrides());
        return this.onModalInit();
    }

    protected onModalInit(): void | Promise<void> {}

    override setupView(): void {
        this.modalApi = useScreenModal<TParams, TResult>();
        this.onModalViewSetup();
    }

    protected onModalViewSetup(): void | Promise<void> {}

    /** Params tá»« ntsModal(path, params) cá»§a mÃ n cha */
    get params(): ComputedRef<TParams | undefined> {
        return this.modalApi!.params;
    }

    get hasParams(): ComputedRef<boolean> {
        return computed(() => {
            const p = this.params.value;
            return p != null && typeof p === 'object' && Object.keys(p as object).length > 0;
        });
    }

    /** Má»™t field trong params â€” template: vm.getParam('name') */
    getParam<K extends keyof TParams & string>(key: K): TParams[K] | undefined {
        const p = this.params.value;
        if (p == null || typeof p !== 'object') {
            return undefined;
        }
        return (p as TParams)[key];
    }

    /** ÄÃ³ng modal vÃ  tráº£ data vá» mÃ n cha (onClosed) */
    protected closeWith(data?: TResult): void {
        this.modalApi!.close(data);
    }

    protected cancelModal(): void {
        this.modalApi!.close(undefined);
    }

    /** Reset state giá»¯a cÃ¡c thao tÃ¡c trong cÃ¹ng phiÃªn má»Ÿ */
    protected resetModalState(): void {
        resetModalRefs(this, this.modalResetOverrides());
    }
}

/** TrÃ­ch TParams tá»« class ScreenModal (ScreenModel thuáº§n â†’ unknown) */
export type ScreenModalParamsOf<T> =
    T extends ScreenModal<infer P, unknown> ? P : unknown;

/** TrÃ­ch TResult tá»« class ScreenModal */
export type ScreenModalResultOf<T> =
    T extends ScreenModal<unknown, infer R> ? R : unknown;

export const common_screen_screen_modal = {
    ScreenModal,
} as const;
