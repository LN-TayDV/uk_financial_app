import type {InjectionKey} from 'vue';

/** ã‚¨ãƒ©ãƒ¼ UI ã®æ‰€å±Eâ€Eè¦ªç”»é¢ / ãƒ¢ãƒ¼ãƒ€ãƒ« */
export type ErrorScope = 'screen' | 'modal';

export const ERROR_SCOPE_KEY = Symbol('errorScope') as InjectionKey<ErrorScope>;
