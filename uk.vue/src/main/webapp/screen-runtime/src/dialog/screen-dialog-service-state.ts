/**
 * State dÃ¹ng chung cho ScreenDialogServiceHost â€” tÃ¡ch khá»i component Ä‘á»ƒ dá»… gá»i tá»«
 * register-screen-dialog-service.ts (implementation tháº­t cá»§a DialogService).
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

/** Má»Ÿ dialog service â€” resolve khi user báº¥m OK (true) / Há»§y hoáº·c Ä‘Ã³ng (false) */
export function openScreenServiceDialog(level: DialogLevel, text: string): Promise<boolean> {
    return new Promise((resolve) => {
        // Dialog trÆ°á»›c Ä‘Ã³ (náº¿u cÃ²n treo) coi nhÆ° bá»‹ huá»· khi cÃ³ dialog má»›i Ä‘Ã¨ lÃªn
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
