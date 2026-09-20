/// <reference types="node" />
/**
 * Dev â€” map hub static URLs â†’ disk (khÃ´ng phá»¥ thuá»™c Vite publicDir / webapp root).
 *
 *   /common/* â†’ {commonRoot}/*
 *   /lib/*    â†’ {commonRoot}/vue-ui/public/lib/*
 */
import fs from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';

const COMMON_PREFIX = '/common/';
const LIB_PREFIX = '/lib/';

function normalizePosix(p: string): string {
    return p.replace(/\\/g, '/');
}

export function toViteFsUrl(absPath: string): string {
    return `/@fs/${normalizePosix(absPath)}`;
}

export function createHubCommonDevPlugin(commonRoot: string): Plugin {
    const commonRootNorm = normalizePosix(resolve(commonRoot));
    const publicLibRoot = normalizePosix(resolve(commonRoot, 'vue-ui/public/lib'));

    return {
        name: 'hub-common-dev',
        enforce: 'pre',
        configureServer(server) {
            server.middlewares.use((req, _res, next) => {
                const raw = req.url ?? '';
                const pathOnly = raw.split('?')[0].split('#')[0];

                let abs: string | null = null;

                if (pathOnly.startsWith(COMMON_PREFIX)) {
                    const rel = pathOnly.slice(COMMON_PREFIX.length);
                    const candidate = normalizePosix(resolve(commonRoot, rel));
                    if (candidate.startsWith(commonRootNorm)) {
                        abs = candidate;
                    }
                } else if (pathOnly.startsWith(LIB_PREFIX)) {
                    const rel = pathOnly.slice(LIB_PREFIX.length);
                    const candidate = normalizePosix(resolve(publicLibRoot, rel));
                    if (candidate.startsWith(publicLibRoot)) {
                        abs = candidate;
                    }
                }

                if (!abs || !fs.existsSync(abs)) {
                    next();
                    return;
                }

                const suffix = raw.slice(pathOnly.length);
                req.url = `${toViteFsUrl(abs)}${suffix}`;
                next();
            });
        },
    };
}
