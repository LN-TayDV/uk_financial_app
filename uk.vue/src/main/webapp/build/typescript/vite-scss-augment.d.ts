/**
 * Bổ sung kiểu cho tùy chọn SCSS của Vite (IDE / tsc).
 * Augment Vite SCSS preprocessor options for IDE type-checking.
 */
import 'vite';

declare module 'vite' {
    interface SassPreprocessorOptions {
        /** Tắt cảnh báo deprecate của Sass legacy API */
        silenceDeprecations?: string[];
    }
}
