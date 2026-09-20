import fs from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from '@vue/compiler-sfc';
import { parseVueRequest } from '@vitejs/plugin-vue';
import type { Plugin } from 'vite';

const EMPTY_STYLE_PREFIX = '\0vue-empty-style:';
const COMMON_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const WEBAPP_ROOT = resolve(COMMON_ROOT, '..');

function resolveVueFilePath(filename: string): string {
    const norm = filename.replace(/\\/g, '/');

    // Windows: Vite cÃ³ thá»ƒ resolve /common/... â†’ C:/common/... (absolute sai)
    const commonMarker = '/common/';
    const commonIdx = norm.indexOf(commonMarker);
    if (commonIdx !== -1) {
        return resolve(COMMON_ROOT, norm.slice(commonIdx + commonMarker.length));
    }

    const commonRootNorm = COMMON_ROOT.replace(/\\/g, '/');
    if (norm === commonRootNorm || norm.startsWith(`${commonRootNorm}/`)) {
        return filename;
    }

    if (norm.startsWith('/common/')) {
        return resolve(COMMON_ROOT, norm.slice('/common/'.length));
    }

    if (norm.startsWith('/view/')) {
        return resolve(WEBAPP_ROOT, norm.slice(1));
    }

    if (norm.startsWith('/')) {
        const underWebapp = resolve(WEBAPP_ROOT, norm.slice(1));
        if (fs.existsSync(underWebapp)) {
            return underWebapp;
        }
        const underCommon = resolve(COMMON_ROOT, norm.slice(1));
        if (fs.existsSync(underCommon)) {
            return underCommon;
        }
        return underWebapp;
    }

    const candidate = resolve(COMMON_ROOT, norm);
    if (fs.existsSync(candidate)) {
        return candidate;
    }
    const webappCandidate = resolve(WEBAPP_ROOT, norm);
    if (fs.existsSync(webappCandidate)) {
        return webappCandidate;
    }
    return filename;
}

/**
 * style block ãŒç„¡ã„ .vue ã« ?vue&type=style ãŒæ¥ãŸã¨ãã€
 * ç”Ÿ SFC å…¨ä½“ã‚’ Sass ã«æ¸¡ã—ã¦è½ã¡ã‚‹ã®ã‚’é˜²ãï¼ˆVite HMR ç­‰ï¼‰
 */
export function createVueMissingStyleGuardPlugin(): Plugin {
    return {
        name: 'vue-missing-style-guard',
        enforce: 'pre',
        resolveId(id) {
            const { filename, query } = parseVueRequest(id);
            if (!query.vue || query.type !== 'style') {
                return null;
            }

            const filePath = resolveVueFilePath(filename);
            // style src external (*.style.css) â€” plugin nÃ y chá»‰ guard SFC .vue
            if (!/\.vue$/i.test(filePath) || !fs.existsSync(filePath)) {
                return null;
            }

            const source = fs.readFileSync(filePath, 'utf-8');
            const { descriptor } = parse(source, { filename: filePath });
            const index = Number(query.index ?? 0);
            if (descriptor.styles[index]) {
                return null;
            }

            return `${EMPTY_STYLE_PREFIX}${filePath}:${index}`;
        },
        load(id) {
            if (!id.startsWith(EMPTY_STYLE_PREFIX)) {
                return null;
            }
            return '';
        },
    };
}
