/**
 * Pipeline MVVM â€” má»i mÃ n hÃ¬nh product Ä‘i cÃ¹ng má»™t Ä‘Æ°á»ng (main + modal).
 *
 * Ã nghÄ©a vá»›i dev:
 * - *.vm.ts chá»‰ khai bÃ¡o @Bean + logic; index.vue chá»‰ bind template.
 * - Modal (registerOnly) khÃ´ng auto-mount â€” má»Ÿ qua ntsModal, VM má»›i má»—i láº§n.
 *
 * ```
 * *.vm.ts (@Bean)
 *   â–¼ REGISTRATION  â€” Ä‘Äƒng kÃ½ path, screenId, lifecycle
 *   â–¼ VIEW LOAD     â€” index.vue (Component)
 *   â–¼ VIEW-MODEL    â€” getModel(screenId)
 *   â–¼ SHELL         â€” layout + dialog host (main screen)
 *   â–¼ LIFECYCLE     â€” init â†’ mount â†’ unmounted â†’ destroy
 * ```
 */

/** CÃ¡c táº§ng pipeline â€” dÃ¹ng doc/debug, khÃ´ng pháº£i state machine runtime */
export type MvvmPipelineStage =
    | 'registration'
    | 'view-load'
    | 'view-model'
    | 'shell'
    | 'lifecycle';

export const MVVM_PIPELINE_ORDER: readonly MvvmPipelineStage[] = [
    'registration',
    'view-load',
    'view-model',
    'shell',
    'lifecycle',
] as const;

/** Artifact theo táº§ng â€” dev biáº¿t file nÃ o thuá»™c vai trÃ² nÃ o */
export type MvvmArtifacts = {
    registration: 'screen-registration.ts';
    view: 'index.vue';
    viewModel: '*.vm.ts class body';
    shell: 'ScreenLayout.vue';
};
