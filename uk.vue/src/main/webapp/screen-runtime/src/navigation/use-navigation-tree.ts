/**
 * Navigation tree â€” fetch API má»™t láº§n cho toÃ n app (nhiá»u HeaderNavigationMenu dÃ¹ng chung).
 */
import { ref, shallowRef } from 'vue';
import { fetchNavigationTree } from './fetch-navigation-tree';
import { resolveActiveMasterIdFromLocation } from './resolve-active-master';
import type { ScreenNavigationTree } from './screen-navigation.types';

const tree = shallowRef<ScreenNavigationTree | null>(null);
const activeMasterId = ref('');
const loadError = ref(false);
let inflight: Promise<ScreenNavigationTree | null> | null = null;
let locationListenerInstalled = false;

function syncActiveMaster(data: ScreenNavigationTree): void {
    const resolved = resolveActiveMasterIdFromLocation(data);
    if (resolved) {
        activeMasterId.value = resolved;
        return;
    }
    if (!activeMasterId.value) {
        activeMasterId.value = data.masters[0]?.id ?? '';
    }
}

function installLocationListener(): void {
    if (locationListenerInstalled || typeof window === 'undefined') {
        return;
    }
    locationListenerInstalled = true;
    window.addEventListener('popstate', () => {
        if (tree.value) {
            syncActiveMaster(tree.value);
        }
    });
}

/** State dÃ¹ng chung â€” má»i instance HeaderNavigationMenu inject cÃ¹ng ref */
export function useNavigationTree() {
    const ensureLoaded = async (): Promise<void> => {
        installLocationListener();

        if (tree.value) {
            syncActiveMaster(tree.value);
            return;
        }

        if (!inflight) {
            inflight = fetchNavigationTree()
                .then((data) => {
                    tree.value = data;
                    loadError.value = false;
                    syncActiveMaster(data);
                    return data;
                })
                .catch(() => {
                    tree.value = null;
                    loadError.value = true;
                    return null;
                })
                .finally(() => {
                    inflight = null;
                });
        }
        const data = await inflight;
        if (data) {
            syncActiveMaster(data);
        }
    };

    return {
        tree,
        activeMasterId,
        loadError,
        ensureLoaded,
    };
}

/** Soft nav â€” Ä‘á»“ng bá»™ tab master menu theo URL mÃ n hiá»‡n táº¡i */
export function syncNavigationMasterForCurrentScreen(): void {
    if (tree.value) {
        syncActiveMaster(tree.value);
    }
}
