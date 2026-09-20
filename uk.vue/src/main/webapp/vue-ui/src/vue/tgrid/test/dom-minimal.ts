/**
 * lightweight DOM mock â€EuseTGrid standalone (VertWheel
 */
export class MockElement {
    tagName: string;
    nodeType = 1;
    childNodes: MockElement[] = [];
    parentNode: MockElement | null = null;
    listeners = new Map<string, Set<(e: Event) => void>>();
    style: Record<string, string> = {};
    scrollTop = 0;
    scrollLeft = 0;
    scrollWidth = 480;
    clientWidth = 300;
    offsetWidth = 300;
    scrollHeight = 900;
    clientHeight = 200;
    id = '';
    className = '';
    classList = {
        contains: (cls: string) => this.className.split(/\s+/).filter(Boolean).includes(cls),
        add: (cls: string) => {
            if (!this.classList.contains(cls)) {
                this.className = this.className ? `${this.className} ${cls}` : cls;
            }
        },
        remove: (cls: string) => {
            this.className = this.className
                .split(/\s+/)
                .filter((c) => c && c !== cls)
                .join(' ');
        },
    };
    private attrs = new Map<string, string>();

    constructor(tag = 'div') {
        this.tagName = tag.toUpperCase();
    }

    get children(): MockElement[] {
        return this.childNodes.filter((n) => n.nodeType === 1) as MockElement[];
    }

    appendChild(child: MockElement | any) {
        child.parentNode = this;
        if (child.nodeType === 3 || child.nodeType === 8) {
            child.parentElement = this;
        }
        this.childNodes.push(child);
        return child;
    }

    insertBefore(newNode: MockElement, _ref: MockElement | null) {
        newNode.parentNode = this;
        this.childNodes.unshift(newNode);
        return newNode;
    }

    removeChild(child: MockElement) {
        const idx = this.childNodes.indexOf(child);
        if (idx >= 0) this.childNodes.splice(idx, 1);
        child.parentNode = null;
        return child;
    }

    setAttribute(name: string, value: string) {
        this.attrs.set(name, value);
        if (name === 'id') this.id = value;
        if (name === 'class') this.className = value;
    }

    removeAttribute(name: string) {
        this.attrs.delete(name);
        if (name === 'id') this.id = '';
        if (name === 'class') this.className = '';
    }

    getAttribute(name: string) {
        if (name === 'id') return this.id || this.attrs.get('id') || null;
        if (name === 'class') return this.className || this.attrs.get('class') || null;
        return this.attrs.has(name) ? this.attrs.get(name)! : null;
    }

    getBoundingClientRect() {
        return {left: 10, top: 20, bottom: 40, right: 110, width: 100, height: 20};
    }

    dispatchEvent(event: Event) {
        const path: MockElement[] = [];
        let node: MockElement | null = this;
        while (node) {
            path.push(node);
            node = node.parentNode;
        }
        Object.defineProperty(event, 'target', {value: this, configurable: true});
        for (const el of path) {
            const handlers = el.listeners.get(event.type);
            if (handlers) {
                for (const fn of handlers) fn.call(el, event);
            }
            if (!event.bubbles) break;
        }
        return true;
    }

    addEventListener(type: string, fn: (e: Event) => void) {
        if (!this.listeners.has(type)) this.listeners.set(type, new Set());
        this.listeners.get(type)!.add(fn);
    }

    removeEventListener(type: string, fn: (e: Event) => void) {
        this.listeners.get(type)?.delete(fn);
    }

    closest(selector: string) {
        const matches = (node: MockElement): boolean => {
            if (selector.startsWith('.')) {
                const classes = selector.slice(1).split('.').filter(Boolean);
                return classes.every((c) => node.classList.contains(c));
            }
            const [tag, ...classes] = selector.split('.').filter(Boolean);
            if (tag && node.tagName.toLowerCase() !== tag.toLowerCase()) {
                return false;
            }
            return classes.every((c) => node.classList.contains(c));
        };

        let node: MockElement | null = this;
        while (node) {
            if (matches(node)) return node;
            node = node.parentNode;
        }
        return null;
    }

    contains(other: Node | null): boolean {
        if (!other) return false;
        let n = other as unknown as MockElement | null;
        while (n) {
            if (n === this) return true;
            n = n.parentNode;
        }
        return false;
    }

    querySelector(selector: string) {
        const walk = (node: MockElement): MockElement | null => {
            if (selector.startsWith('.')) {
                const classes = selector.slice(1).split('.').filter(Boolean);
                if (classes.every((c) => node.classList.contains(c))) return node;
            } else if (selector === 'span' && node.tagName === 'SPAN') {
                return node;
            } else if (node.tagName.toLowerCase() === selector.toLowerCase()) {
                return node;
            }
            for (const child of node.childNodes) {
                const hit = walk(child);
                if (hit) return hit;
            }
            return null;
        };
        for (const child of this.childNodes) {
            const hit = walk(child);
            if (hit) return hit;
        }
        if (selector.startsWith('.')) {
            const classes = selector.slice(1).split('.').filter(Boolean);
            if (classes.every((c) => this.classList.contains(c))) return this;
        }
        return null;
    }

    querySelectorAll(selector: string): MockElement[] {
        const hit = this.querySelector(selector);
        return hit ? [hit] : [];
    }

    focus() {
    }
}

const elementById = new Map<string, MockElement>();

const docCaptureListeners = new Map<string, Set<(e: Event) => void>>();

function patchDocument(doc: Record<string, unknown>): void {
    if (!doc.createComment) {
        doc.createComment = (_text: string) => {
            const n = new MockElement('#comment');
            n.nodeType = 8;
            return n;
        };
    }
    if (!doc.createTextNode) {
        doc.createTextNode = (text: string) => {
            const n = new MockElement('#text');
            n.nodeType = 3;
            (n as { textContent?: string }).textContent = text;
            return n;
        };
    }
    if (!doc.createElement) {
        doc.createElement = (tag: string) => new MockElement(tag);
    }
    if (!doc.createElementNS) {
        doc.createElementNS = (_ns: string, tag: string) => new MockElement(tag);
    }
    if (!doc.getElementById) {
        doc.getElementById = (id: string) => elementById.get(id) ?? null;
    }
    if (!doc.dispatchEvent) {
        doc.addEventListener = (type: string, fn: (e: Event) => void, capture?: boolean) => {
            if (capture) {
                if (!docCaptureListeners.has(type)) docCaptureListeners.set(type, new Set());
                docCaptureListeners.get(type)!.add(fn);
            }
        };
        doc.removeEventListener = (type: string, fn: (e: Event) => void, capture?: boolean) => {
            if (capture) docCaptureListeners.get(type)?.delete(fn);
        };
        doc.dispatchEvent = (event: Event) => {
            const handlers = docCaptureListeners.get(event.type);
            if (handlers) {
                for (const fn of handlers) fn(event);
            }
            return true;
        };
    }
}

export function setupMinimalDom(): void {
    const g: any = globalThis;
    if (g.__tgridDomInstalled) {
        patchDocument(g.document);
        return;
    }

    const body = new MockElement('body');
    const doc = {
        body,
        documentElement: body,
        createElement: (tag: string) => new MockElement(tag),
        createElementNS: (_ns: string, tag: string) => new MockElement(tag),
        createComment: (_text: string) => {
            const n = new MockElement('#comment');
            n.nodeType = 8;
            return n;
        },
        createTextNode: (text: string) => {
            const n = new MockElement('#text');
            n.nodeType = 3;
            (n as { textContent?: string }).textContent = text;
            return n;
        },
        getElementById: (id: string) => elementById.get(id) ?? null,
        addEventListener: () => {
        },
        removeEventListener: () => {
        },
    };
    patchDocument(doc);
    const win = {
        document: doc,
        scrollX: 0,
        scrollY: 0,
        innerWidth: 1024,
        innerHeight: 768,
    };
    g.document = doc;
    g.window = win;
    g.Element = MockElement;
    g.HTMLElement = MockElement;
    g.SVGElement = MockElement;
    g.Node = {
        ELEMENT_NODE: 1,
        TEXT_NODE: 3,
        COMMENT_NODE: 8,
    };
    if (!g.Event) {
        g.Event = class Event {
            type: string;
            bubbles: boolean;

            constructor(type: string, init?: { bubbles?: boolean }) {
                this.type = type;
                this.bubbles = init?.bubbles ?? false;
            }
        };
    }
    if (!g.MouseEvent) {
        g.MouseEvent = class MouseEvent extends g.Event {
            relatedTarget: EventTarget | null = null;

            constructor(type: string, init?: { bubbles?: boolean; relatedTarget?: EventTarget | null }) {
                super(type, {bubbles: init?.bubbles ?? false});
                this.relatedTarget = init?.relatedTarget ?? null;
            }
        };
    }
    g.__tgridDomInstalled = true;

    const contents = new MockElement('div');
    contents.id = 'contents-area';
    elementById.set('contents-area', contents);
    body.appendChild(contents);
}

export function createScrollPane(overrides: Partial<MockElement> = {}): MockElement {
    const el = new MockElement('div');
    Object.assign(el, overrides);
    return el;
}
