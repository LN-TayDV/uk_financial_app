import { computed, type ComputedRef } from 'vue';
import { ScreenModel } from './screen-model';
import { resetModalRefs, type RefResetValues } from './screen-vm-reset';
import { useScreenModal } from '../../dialog/use-screen-modal';

/**
 * Lớp cơ sở màn hình phụ (registerOnly) — params/result có kiểu.
 *
 * Mỗi lần ntsModal mở → VM mới; đóng → destroy + releaseModalScreenVm.
 *
 * [1] init — resetModalRefs: ref về mặc định (trừ params từ cha)
 * [2] setupView — inject params qua useScreenModal (bắt buộc đầu index.vue)
 * [3] destroy — buildScreenLifecycle gọi releaseModalScreenVm
 */
export abstract class ScreenModal<TParams = unknown, TResult = unknown> extends ScreenModel {
    private modalApi: ReturnType<typeof useScreenModal<TParams, TResult>> | undefined;

    /** Override khi field cần giá trị khởi tạo khác inferResetValue */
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

    /** Params từ ntsModal(path, params) của màn cha */
    get params(): ComputedRef<TParams | undefined> {
        return this.modalApi!.params;
    }

    get hasParams(): ComputedRef<boolean> {
        return computed(() => {
            const p = this.params.value;
            return p != null && typeof p === 'object' && Object.keys(p as object).length > 0;
        });
    }

    /** Một field trong params — template: vm.getParam('name') */
    getParam<K extends keyof TParams & string>(key: K): TParams[K] | undefined {
        const p = this.params.value;
        if (p == null || typeof p !== 'object') {
            return undefined;
        }
        return (p as TParams)[key];
    }

    /** Đóng modal và trả data về màn cha (onClosed) */
    protected closeWith(data?: TResult): void {
        this.modalApi!.close(data);
    }

    protected cancelModal(): void {
        this.modalApi!.close(undefined);
    }

    /** Reset state giữa các thao tác trong cùng phiên mở */
    protected resetModalState(): void {
        resetModalRefs(this, this.modalResetOverrides());
    }
}

/** Trích TParams từ class ScreenModal (ScreenModel thuần → unknown) */
export type ScreenModalParamsOf<T> =
    T extends ScreenModal<infer P, unknown> ? P : unknown;

/** Trích TResult từ class ScreenModal */
export type ScreenModalResultOf<T> =
    T extends ScreenModal<unknown, infer R> ? R : unknown;

export const common_screen_screen_modal = {
    ScreenModal,
} as const;
