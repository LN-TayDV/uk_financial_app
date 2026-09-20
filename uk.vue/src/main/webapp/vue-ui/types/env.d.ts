/// <reference types="vite/client" />
/// <reference path="../public/lib/generic/jquery/jquery.d.ts" />
/// <reference path="../src/jquery-shims/jquery-ui.d.ts" />

/** Vue 3 script setup â€” IDEï¼ˆIntelliJ / vue-tscï¼‰ç”¨ */
/// <reference types="vue/macros-global" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  /** Volar suy luáº­n props tá»« SFC â€” fallback cho phÃ©p attr/slot khÃ´ng khai bÃ¡o cá»©ng */
  const component: DefineComponent<
    Record<string, unknown>,
    Record<string, unknown>,
    unknown
  >;
  export default component;
}

declare module '*.scss' {
  const content: string;
  export default content;
}

declare module '*.sass' {
  const content: string;
  export default content;
}

declare module '*.css' {
  const content: string;
  export default content;
}

/** UK ã‚°ãƒ­ãƒ¼ãƒãƒ«ã‚³ãƒ³ãƒ†ã‚­ã‚¹ãƒˆï¼ˆå®Ÿè¡Œæ™‚ã«ãƒ›ã‚¹ãƒˆã‚¢ãƒ—ãƒªãŒæ³¨å…¥ï¼‰ */
declare const __viewContext: {
  user: {
    employeeId?: string;
    userId: string;
    companyId: string;
    isEmployee?: boolean;
    isSpecialUser?: boolean;
  };
  env: Record<string, string>;
};

declare namespace nts {
  namespace uk {
    /** registerNtsUkGlobals() ã§æ³¨å…¥ â€” åž‹ã¯ vue-ui/src ã¨åŒæœŸ */
    const util: typeof import('../src/util');
    const text: typeof import('../src/text');
    const ntsNumber: typeof import('../src/number');
    const request: typeof import('../src/request');
    const time: typeof import('../src/time');
    const ui: {
      validation: typeof import('../src/vue/validation');
      errors: typeof import('../src/vue/errors/error-service');
      DATA_HAS_ERROR: string;
      DATA_SET_ERROR_STYLE: string;
      DATA_CLEAR_ERROR_STYLE: string;
    };
    namespace resource {
      function getText(key: string, params?: unknown[]): string;
      function getMessage(key: string, params?: unknown[]): string;
    }
    namespace sessionStorage {
      function getItem(key: string): { orElse(defaultValue: string): string; ifPresent(fn: (v: string) => void): void; ifEmpty(fn: () => void): void };
      function setItem(key: string, value: string): void;
      function removeItem(key: string): void;
    }
    /** wireLegacyGlobals â€” base.web äº’æ› */
    let localStorage: unknown;
    let cookie: unknown;
  }
}

declare type JQueryPromise<T> = Promise<T>;

interface Window {
    $: JQueryStatic;
    jQuery: JQueryStatic;
    /** S6æ¤œè¨¼ â€” trueã§base-lite.cssã‚’èª­è¾¼ */
    __UK_FN_S6_LITE_BASE__?: boolean;
}
