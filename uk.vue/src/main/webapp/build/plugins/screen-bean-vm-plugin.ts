import type { Plugin } from 'vite';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { transformScreenBeanVm } = require('../codegen/transform-screen-bean-vm.cjs') as {
    transformScreenBeanVm: (code: string) => string | null;
};

/** *.vm.ts â€” @Bean táº¡o vm, tá»± Ä‘á»™ng inject export const vm */
export function createScreenBeanVmPlugin(): Plugin {
    return {
        name: 'screen-bean-vm-export',
        enforce: 'pre',
        transform(code, id) {
            const cleanId = id.split('?')[0];
            if (!/\/view\/.+\.vm\.ts$/.test(cleanId.replace(/\\/g, '/'))) {
                return null;
            }
            const next = transformScreenBeanVm(code);
            if (!next || next === code) {
                return null;
            }
            return { code: next, map: null };
        },
    };
}
