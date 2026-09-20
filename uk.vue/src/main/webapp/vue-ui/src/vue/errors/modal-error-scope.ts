/**
 * モーダル表示中のエラーリスチE E親画面と刁E���E�Eidebar タチEmemento と同型�E�E */
import {computed, ref} from 'vue';
import {
    clearAll,
    clearAllGridErrors,
    type ErrorViewModelMemento,
    hide,
    restoreFrom,
    stashMemento,
} from './error-service';
import {type ErrorListItemExt, getErrors, mementoHasLiveErrors} from './useErrors';

const mementoStack: ErrorViewModelMemento[] = [];

/** モーダル表示中  E親 / 子でエラー UI を�E岁E*/
export const modalErrorsActive = ref(false);

/** 親画面の error dialog  Eモーダル中は active VM と独竁E*/
export const parentErrorDialogOpen = ref(false);

/** 退避中の親エラー一覧�E�モーダル中の c-error 用�E�E*/
export function getParentDisplayErrors(): ErrorListItemExt[] {
    if (mementoStack.length === 0) {
        return [];
    }
    return mementoStack[mementoStack.length - 1]?.errors ?? [];
}

/** 親画面にエラーがあるか�E�モーダル表示中の退避刁E EDOM 丁Elive のみ�E�E*/
export const parentErrorsOccurs = computed(() => {
    if (!modalErrorsActive.value || mementoStack.length === 0) {
        return false;
    }
    const parent = mementoStack[mementoStack.length - 1];
    if (!parent) {
        return false;
    }
    return mementoHasLiveErrors(parent);
});

export function openParentErrorDialog(): void {
    parentErrorDialogOpen.value = true;
}

export function hideParentErrorDialog(): void {
    parentErrorDialogOpen.value = false;
}

/** モーダル open  E親のエラーを退避してリストを空にする */
export function beginModalErrors(): void {
    hide();
    hideParentErrorDialog();
    mementoStack.push(stashMemento());
    modalErrorsActive.value = true;
}

/** モーダル close  Eモーダル側エラーを破棁E��親を復允E*/
export function endModalErrors(): void {
    if (mementoStack.length === 0) {
        modalErrorsActive.value = false;
        hideParentErrorDialog();
        return;
    }
    hide();
    hideParentErrorDialog();
    clearAll();
    const parent = mementoStack.pop()!;
    restoreFrom(parent);
    modalErrorsActive.value = mementoStack.length > 0;
}

/** 画面 mount  Esingleton errors / 退避スタチE��を�E期化 */
export function resetModalErrorsScope(): void {
    hide();
    hideParentErrorDialog();
    mementoStack.length = 0;
    modalErrorsActive.value = false;
    clearAll();
    clearAllGridErrors();
    getErrors().forGrid.value = false;
}

export function isModalErrorsActive(): boolean {
    return modalErrorsActive.value;
}
