/// <reference types="node" />
/**
 * Dev â€” phá»¥c vá»¥ /common/.../common.bundle.js|css RAW (khÃ´ng Vite-transform).
 * TrÃ¡nh 500 khi bundle cÃ²n relative chunk, vÃ  trÃ¡nh crawl graph hÃ ng phÃºt.
 *
 * resolveId: map bare `nts.uk.vue.web` / `@common/screen` â†’ virtual re-export URL
 * (trá»« khi UK_VITE_SOURCE_PLATFORM=1 â€” dÃ¹ng alias source + optimizeDeps).
 */
import fs from 'node:fs';
import type {Plugin} from 'vite';
import {COMMON_PATHS} from '../paths/common-paths';

const VIRTUAL_PLATFORM = '\0uk-prebuilt-platform';
const BUNDLE_URL = '/common/screen-runtime/dist-runtime/common.bundle.js';
const BUNDLE_CSS_URL = '/common/screen-runtime/dist-runtime/common.bundle.css';

const MIME: Record<string, string> = {
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.map': 'application/json; charset=utf-8',
};

function absForBundlePath(pathOnly: string): string | null {
    const n = pathOnly.replace(/\\/g, '/');
    if (n.endsWith('/common.bundle.js')) return COMMON_PATHS.commonBundleJs;
    if (n.endsWith('/common.bundle.css')) return COMMON_PATHS.commonBundleCss;
    if (n.endsWith('/common.bundle.js.map')) return `${COMMON_PATHS.commonBundleJs}.map`;
    return null;
}

export function useViteSourcePlatform(): boolean {
    return process.env.UK_VITE_SOURCE_PLATFORM === '1';
}

export function createServePrebuiltCommonPlugin(): Plugin {
    return {
        name: 'serve-prebuilt-common-raw',
        enforce: 'pre',
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                const raw = req.url ?? '';
                const pathOnly = decodeURIComponent(raw.split('?')[0].split('#')[0]);
                let abs = absForBundlePath(pathOnly);
                if (!abs && pathOnly.startsWith('/@fs/')) {
                    const candidate = pathOnly.slice('/@fs/'.length);
                    if (candidate.replace(/\\/g, '/').includes('/dist-runtime/common.bundle.')) {
                        abs = candidate;
                    }
                }
                if (!abs || !fs.existsSync(abs)) {
                    next();
                    return;
                }
                const ext = abs.includes('.css') ? '.css' : abs.endsWith('.map') ? '.map' : '.js';
                res.statusCode = 200;
                res.setHeader('Content-Type', MIME[ext] ?? 'application/octet-stream');
                res.setHeader('Cache-Control', 'no-cache');
                fs.createReadStream(abs).pipe(res);
            });
        },
        resolveId(source) {
            if (useViteSourcePlatform()) {
                return null;
            }
            if (source === 'nts.uk.vue.web' || source === '@common/screen') {
                return VIRTUAL_PLATFORM;
            }
            if (source === 'nts.uk.vue.web/style.css') {
                return BUNDLE_CSS_URL;
            }
            return null;
        },
        load(id) {
            if (id === VIRTUAL_PLATFORM) {
                // Browser náº¡p bundle qua URL tÄ©nh (middleware raw) â€” khÃ´ng transform
                return `export * from ${JSON.stringify(BUNDLE_URL)};\n`;
            }
            return null;
        },
    };
}
