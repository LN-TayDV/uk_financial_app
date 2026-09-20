/**
 * Bá»• sung kiá»ƒu cho tÃ¹y chá»n SCSS cá»§a Vite (IDE / tsc).
 * Augment Vite SCSS preprocessor options for IDE type-checking.
 */
import 'vite';

declare module 'vite' {
    interface SassPreprocessorOptions {
        /** Táº¯t cáº£nh bÃ¡o deprecate cá»§a Sass legacy API */
        silenceDeprecations?: string[];
    }
}
