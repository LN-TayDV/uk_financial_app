import {onMounted, onUnmounted, type Ref} from 'vue';
import {applyStablePixelHeight, clearStablePixelHeight, createRafHeightScheduler,} from './layout-modal-lock';

const isLayoutFrozenForModal = (): boolean =>
    document.documentElement.classList.contains('uk-vue-modal-open') ||
    document.body.querySelector('.nts-dialog-layer, .nts-modal-layer') != null;

/**
 * app-workspace â€Efit chiá»u cao cÃ²n láº¡i trong #contents-area / #master-content.
 * Chá»EgÃ¡n height cho .app-workspace; cá»™t main/scroll dÃ¹ng flex CSS (khÃ´ng inline).
 */
export function useWorkspaceViewportFill(workspaceRef: Ref<HTMLElement | null>): void {
    const heightCache = {last: -1};

    const clearChildInlineHeights = (workspace: HTMLElement): void => {
        const main = workspace.querySelector<HTMLElement>('.app-workspace__main');
        const scroll = workspace.querySelector<HTMLElement>('.app-workspace__scroll');
        if (main) {
            main.style.height = '';
            main.style.minHeight = '';
        }
        if (scroll) {
            scroll.style.height = '';
            scroll.style.minHeight = '';
        }
    };

    const update = () => {
        const workspace = workspaceRef.value;
        if (!workspace) {
            return;
        }

        if (isLayoutFrozenForModal()) {
            return;
        }

        if (workspace.closest('.demo-shell-preview, .demo-floating-preview')) {
            clearStablePixelHeight(workspace, heightCache);
            clearChildInlineHeights(workspace);
            return;
        }

        const parent = workspace.parentElement as HTMLElement | null;
        if (!parent) {
            return;
        }

        const topOffset = workspace.offsetTop;
        const available = parent.clientHeight - topOffset;
        applyStablePixelHeight(workspace, available, heightCache);
        clearChildInlineHeights(workspace);
    };

    const scheduleUpdate = createRafHeightScheduler(update);

    let ro: ResizeObserver | undefined;

    onMounted(() => {
        scheduleUpdate();
        window.addEventListener('resize', scheduleUpdate);
        ro = new ResizeObserver(scheduleUpdate);
        const masterContent = document.getElementById('master-content');
        const header = document.getElementById('header');
        const contents = document.getElementById('contents-area');
        if (masterContent) ro.observe(masterContent);
        if (header) ro.observe(header);
        if (contents) ro.observe(contents);
    });

    onUnmounted(() => {
        window.removeEventListener('resize', scheduleUpdate);
        ro?.disconnect();
        const workspace = workspaceRef.value;
        if (workspace) {
            clearStablePixelHeight(workspace, heightCache);
            clearChildInlineHeights(workspace);
        }
    });
}
