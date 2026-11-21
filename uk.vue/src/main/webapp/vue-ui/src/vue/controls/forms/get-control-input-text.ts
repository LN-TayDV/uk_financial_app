/**
 * Read text for editor validation.
 * Uses DOM value when input is mounted; model fallback only before mount (immediateValidate).
 */
export function getControlInputText(
    inputEl: HTMLInputElement | null | undefined,
    modelFallback?: string | number | null,
): string {
    if (inputEl != null) {
        return inputEl.value ?? '';
    }
    if (modelFallback == null || modelFallback === '') {
        return '';
    }
    return String(modelFallback);
}
