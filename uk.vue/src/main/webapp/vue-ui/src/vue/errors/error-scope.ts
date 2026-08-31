import type {InjectionKey} from 'vue';

/** エラー UI の所屁E E親画面 / モーダル */
export type ErrorScope = 'screen' | 'modal';

export const ERROR_SCOPE_KEY = Symbol('errorScope') as InjectionKey<ErrorScope>;
