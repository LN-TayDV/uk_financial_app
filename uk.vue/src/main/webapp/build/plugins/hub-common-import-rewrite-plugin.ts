/// <reference types="node" />
/**
 * Rewrite import/@use/glob cÃ³ Ä‘Æ°á»ng dáº«n tÆ°Æ¡ng Ä‘á»‘i `../.../common/vue-ui|screen-runtime/...`
 * â†’ uk.vue hub (product webapp khÃ´ng cáº§n thÆ° má»¥c webapp/common).
 */
import fs from 'node:fs';
import { resolve } from 'node:path';
import { parse as parseSfc } from '@vue/compiler-sfc';
import type { Plugin } from 'vite';

const RELATIVE_COMMON = /\.\.\/[^'"]*?common\/(vue-ui|screen-runtime)\//;
const QUOTED_RELATIVE_COMMON = new RegExp(
    String.raw`(['"])([^'"]*?\.\./[^'"]*?common\/(vue-ui|screen-runtime)\/([^'"]*?))\1`,
    'g',
);

function hubPathFromMatch(commonRoot: string, pkg: string, rest: string): string {
    return resolve(commonRoot, pkg, rest).replace(/\\/g, '/');
}

function rewriteRelativeCommonPaths(source: string, commonRoot: string): string {
    return source.replace(
        QUOTED_RELATIVE_COMMON,
        (_full, quote, _path, pkg, rest) => {
            const hubPath = hubPathFromMatch(commonRoot, pkg, rest);
            return `${quote}${hubPath}${quote}`;
        },
    );
}

function sfcBlocksForRewrite(descriptor: ReturnType<typeof parseSfc>['descriptor']) {
    const scripts = [descriptor.script, descriptor.scriptSetup].filter(
        (block): block is NonNullable<typeof block> => block != null,
    );
    return [...descriptor.styles, ...scripts];
}

function rewriteVueSfc(source: string, filename: string, commonRoot: string): string | null {
    const { descriptor } = parseSfc(source, { filename });
    let changed = false;
    let result = source;

    for (const block of sfcBlocksForRewrite(descriptor)) {
        const next = rewriteRelativeCommonPaths(block.content, commonRoot);
        if (next !== block.content) {
            changed = true;
            result = result.replace(block.content, next);
        }
    }

    return changed ? result : null;
}

export function createHubCommonImportRewritePlugin(commonRoot: string): Plugin {
    return {
        name: 'hub-common-import-rewrite',
        enforce: 'pre',
        transform(code, id) {
            if (id.includes('node_modules')) {
                return null;
            }

            const cleanId = id.split('?')[0];

            if (/\.vue$/i.test(cleanId)) {
                if (!RELATIVE_COMMON.test(code)) {
                    return null;
                }
                const rewritten = rewriteVueSfc(code, cleanId, commonRoot);
                return rewritten ? { code: rewritten, map: null } : null;
            }

            if (!/\.(scss|sass|css|ts|tsx|js|jsx|mjs|cjs)$/i.test(cleanId)) {
                return null;
            }
            if (!RELATIVE_COMMON.test(code)) {
                return null;
            }
            const rewritten = rewriteRelativeCommonPaths(code, commonRoot);
            return rewritten !== code ? { code: rewritten, map: null } : null;
        },
        resolveId(source, importer) {
            if (!importer || !RELATIVE_COMMON.test(source)) {
                return null;
            }
            const match = source.replace(/\\/g, '/').match(/common\/(vue-ui|screen-runtime)\/(.+)$/);
            if (!match) {
                return null;
            }
            const abs = resolve(commonRoot, match[1], match[2]);
            if (fs.existsSync(abs) || source.includes('*')) {
                return abs;
            }
            return null;
        },
    };
}

export { rewriteRelativeCommonPaths, hubPathFromMatch };
