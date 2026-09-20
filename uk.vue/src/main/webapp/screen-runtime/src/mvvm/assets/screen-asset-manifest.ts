import { prefetchScreenAssets } from './screen-cache';
import { normalizeScreenPath } from '../../url/screen-paths';

/**
 * Prod modal asset map â€” RUNTIME chá»‰ fetch JSON, khÃ´ng discovery.
 * Sinh bá»Ÿi build/codegen/generate-screen-asset-manifest.cjs (infra, cÃ¹ng nguá»“n @Bean parse).
 * Prod modal: screen-asset-manifest.json. Dev modal: screen-dev-loaders.generated.ts (sync catalog).
 */
export type ScreenAssetEntry = {
    js: string;
    css?: string;
    registerOnly: boolean;
    screenId: string;
    modulePath: string;
    folderScreenId?: string;
};

export type ScreenAssetManifest = Record<string, ScreenAssetEntry>;

const MANIFEST_URL = '/common/screen-runtime/dist/screen-asset-manifest.json';
const STORAGE_MANIFEST = 'nts.uk.platform.cache.manifest.v1';

let manifestPromise: Promise<ScreenAssetManifest> | null = null;
let manifestMemory: ScreenAssetManifest | null = null;

function readManifestSession(): ScreenAssetManifest | null {
    if (typeof sessionStorage === 'undefined') {
        return null;
    }
    try {
        const raw = sessionStorage.getItem(STORAGE_MANIFEST);
        if (!raw) {
            return null;
        }
        const parsed = JSON.parse(raw) as ScreenAssetManifest;
        return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
        return null;
    }
}

function persistManifestSession(manifest: ScreenAssetManifest): void {
    if (typeof sessionStorage === 'undefined') {
        return;
    }
    try {
        sessionStorage.setItem(STORAGE_MANIFEST, JSON.stringify(manifest));
    } catch {
        /* quota */
    }
}

/** Prod â€” táº£i manifest má»™t láº§n (session hydrate â†’ networkï¼‰ */
export async function loadScreenAssetManifest(): Promise<ScreenAssetManifest> {
    if (manifestMemory) {
        return manifestMemory;
    }

    const sessionHit = readManifestSession();
    if (sessionHit && !manifestPromise) {
        manifestMemory = sessionHit;
    }

    if (!manifestPromise) {
        manifestPromise = fetch(MANIFEST_URL)
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`[ntsModal] Manifest HTTP ${res.status}: ${MANIFEST_URL}`);
                }
                return res.json() as Promise<ScreenAssetManifest>;
            })
            .then((manifest) => {
                manifestMemory = manifest;
                persistManifestSession(manifest);
                return manifest;
            })
            .catch((error) => {
                manifestPromise = null;
                if (manifestMemory) {
                    return manifestMemory;
                }
                throw error;
            });
    }
    return manifestPromise;
}

/** Test / deploy â€” xÃ³a cache manifest trong memory vÃ  sessionStorage */
export function resetScreenAssetManifestCache(): void {
    manifestPromise = null;
    manifestMemory = null;
    if (typeof sessionStorage !== 'undefined') {
        try {
            sessionStorage.removeItem(STORAGE_MANIFEST);
        } catch {
            /* ignore */
        }
    }
}

/** Prod â€” entry theo path chuáº©n `ffr/001/b` */
export async function getScreenAssetEntry(viewPath: string): Promise<ScreenAssetEntry | undefined> {
    const manifest = await loadScreenAssetManifest();
    return manifest[normalizeScreenPath(viewPath)];
}

export type PrefetchPriority = 'idle' | 'eager';

/** idle = requestIdleCallback; eager = ngay (hover / trÆ°á»›c soft-nav / modal) */
export function prefetchScreenAssetsForPath(
    viewPath: string,
    priority: PrefetchPriority = 'idle',
    options?: { includeRegisterOnly?: boolean },
): void {
    if (typeof window === 'undefined') {
        return;
    }
    const run = () => {
        void getScreenAssetEntry(viewPath).then((entry) => {
            if (entry) {
                prefetchScreenAssets(entry, {
                    includeRegisterOnly: options?.includeRegisterOnly ?? entry.registerOnly,
                });
            }
        });
    };
    if (priority === 'eager') {
        run();
        return;
    }
    if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(run, { timeout: 500 });
    } else {
        window.setTimeout(run, 0);
    }
}
