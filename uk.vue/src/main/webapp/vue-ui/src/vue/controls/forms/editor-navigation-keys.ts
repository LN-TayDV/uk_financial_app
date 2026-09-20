/**
 * PhÃ­m Ä‘iá»u hÆ°á»›ng / há»‡ thá»‘ng â€” bá» qua validate khi keyup trÃªn editor
 */
export const EDITOR_NAVIGATION_KEY_CODES: readonly number[] = [
    9, 13, 16, 17, 18, 20, 27, 33, 34, 35, 36, 37, 38, 39, 40, 45,
];

export function isEditorNavigationKey(keyCode: number): boolean {
    return EDITOR_NAVIGATION_KEY_CODES.includes(keyCode);
}

export const common_ui_controls_editor_navigation_keys = {
    EDITOR_NAVIGATION_KEY_CODES,
    isEditorNavigationKey,
} as const;
