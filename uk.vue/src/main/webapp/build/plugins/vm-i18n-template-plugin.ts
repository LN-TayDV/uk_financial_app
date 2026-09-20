import type { Plugin } from 'vite';

/** Text trong slot `i18n('KEY')` â†’ `{{ i18n('KEY') }}` */
const SLOT_I18N_TEXT =
    />([^<]*?)i18n\(\s*(['"])([^'"]+)\2\s*\)([^<]*?)</g;

/** Attribute `text="i18n('KEY')"` â†’ `:text="i18n('KEY')"` (khá»›p esbuild prod) */
const ATTR_I18N_TEXT =
    /(\s)(:?)([\w-]+)="i18n\(\s*(['"])([^'"]+)\4\s*\)"/g;

/** Chuyá»ƒn Ä‘á»•i cÃº phÃ¡p i18n cho template index.vue mÃ n hÃ¬nh */
export function createVmI18nTemplatePlugin(): Plugin {
    return {
        name: 'vm-i18n-template',
        enforce: 'pre',
        transform(code, id) {
            const isScreenView =
                /\/view\/.+\/index\.vue(\?|$)/.test(id) || /\.vm\.vue(\?|$)/.test(id);
            if (!isScreenView) {
                return null;
            }

            const replaced = code.replace(
                /(<template[^>]*>)([\s\S]*?)(<\/template>)/i,
                (_all, open: string, body: string, close: string) => {
                    const nextBody = body
                        .replace(
                            SLOT_I18N_TEXT,
                            (match, before: string, quote: string, key: string, after: string) => {
                                if (before.includes('{{') || after.includes('}}')) {
                                    return match;
                                }
                                return `>${before}{{ i18n(${quote}${key}${quote}) }}${after}<`;
                            },
                        )
                        .replace(
                            ATTR_I18N_TEXT,
                            (match, sp: string, bind: string, attr: string, quote: string, key: string) => {
                                if (bind === ':') {
                                    return match;
                                }
                                return `${sp}:${attr}="i18n(${quote}${key}${quote})"`;
                            },
                        );
                    return `${open}${nextBody}${close}`;
                },
            );

            if (replaced === code) {
                return null;
            }
            return { code: replaced, map: null };
        },
    };
}
