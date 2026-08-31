export {};

declare module '@vue/runtime-core' {
    interface ComponentCustomProperties {
        i18n: (messageId: string, ...params: unknown[]) => string;
    }
}

declare module 'vue' {
    interface ComponentCustomProperties {
        i18n: (messageId: string, ...params: unknown[]) => string;
    }
}
