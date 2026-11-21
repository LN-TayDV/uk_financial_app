/** Vue input — checkbox indeterminate（IntelliJ / tgrid DateFilterTree） */
import type {} from '@vue/runtime-dom';

declare module '@vue/runtime-dom' {
    interface InputHTMLAttributes {
        indeterminate?: boolean;
    }
}
