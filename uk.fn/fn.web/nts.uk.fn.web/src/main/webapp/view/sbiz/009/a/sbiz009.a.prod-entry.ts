import { mountBean } from '@common/screen';
import { Sbiz009A } from './sbiz009.a.vm.ts';
import Index from './index.vue';

/** Soft-nav gọi lại được (dynamic import không re-run side effects). */
export async function mountScreen() {
    return mountBean(Sbiz009A, Index);
}

/** Full page load — chỉ auto-mount khi file này là &lt;script type=module src&gt; trong HTML. */
const __ukHtmlEntry =
    typeof document !== 'undefined' &&
    [...document.querySelectorAll('script[type="module"][src]')].some((el) => {
        const src = el.getAttribute('src');
        if (!src) return false;
        try {
            const abs = new URL(src, document.baseURI).href;
            return abs === import.meta.url || import.meta.url.endsWith(new URL(src, document.baseURI).pathname);
        } catch {
            return false;
        }
    });
if (__ukHtmlEntry) {
    void mountScreen().catch((err) => {
        console.error('[Bean] mount failed (sbiz/009/a)', err);
    });
}
