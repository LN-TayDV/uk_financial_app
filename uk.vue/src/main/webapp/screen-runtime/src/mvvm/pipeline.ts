/**
 * Pipeline MVVM — mọi màn hình product đi cùng một đường (main + modal).
 *
 * Ý nghĩa với dev:
 * - *.vm.ts chỉ khai báo @Bean + logic; index.vue chỉ bind template.
 * - Modal (registerOnly) không auto-mount — mở qua ntsModal, VM mới mỗi lần.
 *
 * ```
 * *.vm.ts (@Bean)
 *   ▼ REGISTRATION  — đăng ký path, screenId, lifecycle
 *   ▼ VIEW LOAD     — index.vue (Component)
 *   ▼ VIEW-MODEL    — getModel(screenId)
 *   ▼ SHELL         — layout + dialog host (main screen)
 *   ▼ LIFECYCLE     — init → mount → unmounted → destroy
 * ```
 */

/** Các tầng pipeline — dùng doc/debug, không phải state machine runtime */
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

/** Artifact theo tầng — dev biết file nào thuộc vai trò nào */
export type MvvmArtifacts = {
    registration: 'screen-registration.ts';
    view: 'index.vue';
    viewModel: '*.vm.ts class body';
    shell: 'ScreenLayout.vue';
};
