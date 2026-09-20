import { mountBean } from '@common/screen';
import { Cbm002A } from './cbm002.a.vm.ts';
import Index from './index.vue';

/** Soft-nav gọi lại được (dynamic import không re-run side effects). */
export async function mountScreen() {
    return mountBean(Cbm002A, Index);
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
        console.error('[Bean] mount failed (cbm/002/a)', err);
    });
}
