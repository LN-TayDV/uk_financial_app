/**
 * State dùng chung cho ScreenDialogServiceHost — tách khỏi component để dễ gọi từ
 * register-screen-dialog-service.ts (implementation thật của DialogService).
 */
import {reactive} from 'vue';
import type {DialogLevel} from 'nts.uk.vue.web';

export interface ScreenDialogServiceState {
    open: boolean;
    level: DialogLevel;
    text: string;
    resolve: ((value: boolean) => void) | null;
}

export const screenDialogServiceState = reactive<ScreenDialogServiceState>({
    open: false,
    level: 'info',
    text: '',
    resolve: null,
});

/** Mở dialog service — resolve khi user bấm OK (true) / Hủy hoặc đóng (false) */
export function openScreenServiceDialog(level: DialogLevel, text: string): Promise<boolean> {
    return new Promise((resolve) => {
        // Dialog trước đó (nếu còn treo) coi như bị huỷ khi có dialog mới đè lên
        screenDialogServiceState.resolve?.(false);
        screenDialogServiceState.level = level;
        screenDialogServiceState.text = text;
        screenDialogServiceState.open = true;
        screenDialogServiceState.resolve = resolve;
    });
}

export function closeScreenServiceDialog(result: boolean): void {
    screenDialogServiceState.open = false;
    const resolve = screenDialogServiceState.resolve;
    screenDialogServiceState.resolve = null;
    resolve?.(result);
}
