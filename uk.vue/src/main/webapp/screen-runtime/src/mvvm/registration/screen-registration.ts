import type { ScreenLayoutOptions } from '../../layout/screen-layout.types';
import type { ConstraintsDefShape } from '../constraints/define-constraints';

/**
 * Screen registration metadata â€” **khÃ´ng pháº£i ViewModel**.
 *
 * Khai bÃ¡o path mÃ n hÃ¬nh, shell, constraints, modal flag.
 * **Program routing** (programId, pPath, webAppId) â€” chá»‰ trong ProgramsManager.java;
 * sync (`npm run uk -- sync`) tá»± link khi screenId khá»›p program (vd. FFR001_A â†” FFR001A).
 * Logic/state náº±m trong class `ScreenModel`.
 * `@Bean(options)` nháº­n cÃ¹ng shape `ScreenRegistration`.
 */
export type ScreenRegistration = {
    /**
     * ID mÃ n hÃ¬nh â€” `getModel('FFR001_A')` trong index.vue.
     * Bá» qua â†’ tá»± sinh tá»« path (`ffr/001/a` â†’ `FFR001_A`).
     */
    screenId?: string;
    /** Path mÃ n hÃ¬nh â€” vÃ­ dá»¥: `ffr/003/a` */
    path: string;
    /** TÃªn registry / debug */
    name?: string;
    /** Catalog / tÃ i liá»‡u */
    description?: string;
    /** Shell ScreenLayout â€” `false` = tá»± layout (catalog hub) */
    layout?: ScreenLayoutOptions | false;
    /** RÃºt gá»n `layout.screenTitle` */
    title?: string | boolean;
    /** `false` = khÃ´ng shell */
    shell?: boolean;
    fixedHeight?: boolean;
    showErrorButton?: boolean;
    selector?: string;
    /** Modal phá»¥ â€” khÃ´ng auto-mount main route */
    registerOnly?: boolean;
    /** Auto bootstrap tá»« HTML entry *.vm.ts (máº·c Ä‘á»‹nh main = true) */
    autoMount?: boolean;
    /** BE constraints â†’ view-context trÆ°á»›c init */
    constraints?: string[] | ConstraintsDefShape;
};

/**
 * SSOT const á»Ÿ Ä‘áº§u `*.vm.ts` â€” tÃ¡ch registration khá»i class ViewModel.
 *
 * @example
 * const FFR001_A = defineScreenRegistration({ path: 'ffr/001/a', layout: { screenTitle: 'â€¦' } });
 * @Bean(FFR001_A)
 * export class Ffr001A extends ScreenModel { â€¦ }
 */
export function defineScreenRegistration(meta: ScreenRegistration): Readonly<ScreenRegistration> {
    if (!meta.path?.trim()) {
        throw new Error('[ScreenRegistration] path is required');
    }
    return Object.freeze({ ...meta });
}

/** Kiá»ƒm tra object cÃ³ field registration tá»‘i thiá»ƒu */
export function isScreenRegistration(value: unknown): value is ScreenRegistration {
    return (
        typeof value === 'object'
        && value !== null
        && typeof (value as ScreenRegistration).path === 'string'
        && (value as ScreenRegistration).path.length > 0
    );
}
