/**
 * happy-dom â€Emount TGrid / component DOM tests
 */
import {Window} from 'happy-dom';

let installed = false;

export function installHappyDom(): void {
    if (installed) return;

    const window = new Window({
        innerWidth: 1280,
        innerHeight: 800,
        url: 'http://localhost/test',
    });
    const g = globalThis as typeof globalThis & {
        window?: Window;
        document?: Document;
        HTMLElement?: typeof HTMLElement;
        SVGElement?: typeof SVGElement;
        Element?: typeof Element;
        Node?: typeof Node;
        Text?: typeof Text;
        DocumentFragment?: typeof DocumentFragment;
        CustomEvent?: typeof CustomEvent;
        getComputedStyle?: typeof getComputedStyle;
        requestAnimationFrame?: typeof requestAnimationFrame;
        cancelAnimationFrame?: typeof cancelAnimationFrame;
    };

    g.window = window as unknown as Window & typeof globalThis.window;
    g.document = window.document as unknown as Document;
    g.HTMLElement = window.HTMLElement as unknown as typeof HTMLElement;
    g.SVGElement = window.SVGElement as unknown as typeof SVGElement;
    g.Element = window.Element as unknown as typeof Element;
    g.Node = window.Node as unknown as typeof Node;
    g.Text = window.Text as unknown as typeof Text;
    g.DocumentFragment = window.DocumentFragment as unknown as typeof DocumentFragment;
    g.CustomEvent = window.CustomEvent as unknown as typeof CustomEvent;
    g.getComputedStyle = window.getComputedStyle.bind(window) as unknown as typeof getComputedStyle;
    g.requestAnimationFrame = ((cb: FrameRequestCallback) => {
        cb(0);
        return 1;
    }) as any;
    g.cancelAnimationFrame = () => undefined;
    window.requestAnimationFrame = g.requestAnimationFrame as any;

    window.document.documentElement.classList.add('uk-vue-app');
    installed = true;
}

export function resetHappyDomBody(): void {
    if (typeof document !== 'undefined' && document.body) {
        document.body.innerHTML = '';
        return;
    }
    installHappyDom();
    document.body.innerHTML = '';
}
