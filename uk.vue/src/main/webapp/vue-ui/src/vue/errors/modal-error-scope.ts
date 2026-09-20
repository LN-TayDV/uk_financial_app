/**
 * ãƒ¢ãƒ¼ãƒ€ãƒ«è¡¨ç¤ºä¸­ã®ã‚¨ãƒ©ãƒ¼ãƒªã‚¹ãƒEâ€Eè¦ªç”»é¢ã¨åˆEï¿½ï¿½ï¿½Eï¿½Eidebar ã‚¿ãƒEmemento ã¨åŒåž‹ï¿½Eï¿½E */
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

/** ãƒ¢ãƒ¼ãƒ€ãƒ«è¡¨ç¤ºä¸­ â€Eè¦ª / å­ã§ã‚¨ãƒ©ãƒ¼ UI ã‚’ï¿½Eå²E*/
export const modalErrorsActive = ref(false);

/** è¦ªç”»é¢ã® error dialog â€Eãƒ¢ãƒ¼ãƒ€ãƒ«ä¸­ã¯ active VM ã¨ç‹¬ç«E*/
export const parentErrorDialogOpen = ref(false);

/** é€€é¿ä¸­ã®è¦ªã‚¨ãƒ©ãƒ¼ä¸€è¦§ï¿½Eï¿½ãƒ¢ãƒ¼ãƒ€ãƒ«ä¸­ã® c-error ç”¨ï¿½Eï¿½E*/
export function getParentDisplayErrors(): ErrorListItemExt[] {
    if (mementoStack.length === 0) {
        return [];
    }
    return mementoStack[mementoStack.length - 1]?.errors ?? [];
}

/** è¦ªç”»é¢ã«ã‚¨ãƒ©ãƒ¼ãŒã‚ã‚‹ã‹ï¿½Eï¿½ãƒ¢ãƒ¼ãƒ€ãƒ«è¡¨ç¤ºä¸­ã®é€€é¿åˆEâ€EDOM ä¸Elive ã®ã¿ï¿½Eï¿½E*/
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

/** ãƒ¢ãƒ¼ãƒ€ãƒ« open â€Eè¦ªã®ã‚¨ãƒ©ãƒ¼ã‚’é€€é¿ã—ã¦ãƒªã‚¹ãƒˆã‚’ç©ºã«ã™ã‚‹ */
export function beginModalErrors(): void {
    hide();
    hideParentErrorDialog();
    mementoStack.push(stashMemento());
    modalErrorsActive.value = true;
}

/** ãƒ¢ãƒ¼ãƒ€ãƒ« close â€Eãƒ¢ãƒ¼ãƒ€ãƒ«å´ã‚¨ãƒ©ãƒ¼ã‚’ç ´æ£Eï¿½ï¿½è¦ªã‚’å¾©å…E*/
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

/** ç”»é¢ mount â€Esingleton errors / é€€é¿ã‚¹ã‚¿ãƒEï¿½ï¿½ã‚’ï¿½EæœŸåŒ– */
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
