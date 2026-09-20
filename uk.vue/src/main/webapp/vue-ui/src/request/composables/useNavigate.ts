import {onMounted, ref} from 'vue';
import {
    clearTransferData,
    navigateTo,
    navigateToApp,
    readTransferData,
    resolvePath,
    STORAGE_KEY_TRANSFER_DATA,
} from '../navigate';
import type {WebAppId} from '../locator';

/** MÃ n hÃ¬nh Vue â€” chuyá»ƒn mÃ n + transfer data */
export function useNavigate<TTransfer = unknown>() {
    const transferData = ref<TTransfer | null>(null);

    onMounted(() => {
        transferData.value = readTransferData<TTransfer>();
    });

    function go(path: string, data?: unknown): void {
        navigateTo(path, data);
    }

    function goApp(webAppId: WebAppId, path: string, data?: unknown): void {
        navigateToApp(webAppId, path, data);
    }

    function resolve(path: string): string {
        return resolvePath(path);
    }

    function consumeTransferData(): TTransfer | null {
        const value = readTransferData<TTransfer>();
        transferData.value = value;
        return value;
    }

    function clearTransfer(): void {
        clearTransferData();
        transferData.value = null;
    }

    return {
        STORAGE_KEY_TRANSFER_DATA,
        transferData,
        go,
        goApp,
        resolve,
        consumeTransferData,
        clearTransfer,
    };
}
