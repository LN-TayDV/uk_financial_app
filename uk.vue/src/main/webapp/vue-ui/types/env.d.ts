/// <reference types="vite/client" />
/// <reference path="../public/lib/generic/jquery/jquery.d.ts" />
/// <reference path="../src/jquery-shims/jquery-ui.d.ts" />

/** Vue 3 script setup — IDE（IntelliJ / vue-tsc）用 */
/// <reference types="vue/macros-global" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  /** Volar suy luận props từ SFC — fallback cho phép attr/slot không khai báo cứng */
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

/** UK グローバルコンテキスト（実行時にホストアプリが注入） */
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
    /** registerNtsUkGlobals() で注入 — 型は vue-ui/src と同期 */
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
    /** wireLegacyGlobals — base.web 互換 */
    let localStorage: unknown;
    let cookie: unknown;
  }
}

declare type JQueryPromise<T> = Promise<T>;

interface Window {
    $: JQueryStatic;
    jQuery: JQueryStatic;
    /** S6検証 — trueでbase-lite.cssを読込 */
    __UK_FN_S6_LITE_BASE__?: boolean;
}
