/**
 * helpbutton DOM ãƒEï¿½ï¿½ãƒEâ€ENode ä¸Šï¿½Eæœ€å°EHTMLElement ãƒ¢ãƒEï¿½ï¿½
 */

type StyleMap = Record<string, string>;

export class MockHelpEl {
    tagName: string;
    style: StyleMap = {};
    parent: MockHelpEl | null = null;
    children: MockHelpEl[] = [];
    offsetWidth: number;
    offsetHeight: number;
    scrollWidth: number;
    scrollHeight: number;
    private absLeft: number;
    private absTop: number;

    constructor(
        tag: string,
        absLeft: number,
        absTop: number,
        width: number,
        height: number,
        parent: MockHelpEl | null = null,
    ) {
        this.tagName = tag.toUpperCase();
        this.absLeft = absLeft;
        this.absTop = absTop;
        this.offsetWidth = width;
        this.offsetHeight = height;
        this.scrollWidth = width;
        this.scrollHeight = height;
        if (parent) {
            parent.appendChild(this);
        }
    }

    get offsetParent(): MockHelpEl | null {
        return this.parent;
    }

    get parentElement(): MockHelpEl | null {
        return this.parent;
    }

    appendChild(child: MockHelpEl): void {
        child.parent = this;
        this.children.push(child);
    }

    getBoundingClientRect(): DOMRect {
        const left = this.absLeft + parseFloat(this.style.left || '0')
            + parseFloat(this.style.marginLeft || '0');
        const top = this.absTop + parseFloat(this.style.top || '0')
            + parseFloat(this.style.marginTop || '0');
        return {
            left,
            top,
            width: this.offsetWidth,
            height: this.offsetHeight,
            right: left + this.offsetWidth,
            bottom: top + this.offsetHeight,
            x: left,
            y: top,
            toJSON: () => ({}),
        } as DOMRect;
    }
}

/** è¦ª 100,80 / trigger 110,90 (22ÃE2) / popup 150ÃE0 */
export function createHelpButtonFixture() {
    const parent = new MockHelpEl('div', 100, 80, 200, 200);
    parent.style.position = 'relative';
    const trigger = new MockHelpEl('i', 110, 90, 22, 22, parent);
    const popup = new MockHelpEl('div', 100, 80, 150, 40, parent);
    const caret = new MockHelpEl('span', 100, 80, 0, 0, popup);
    caret.style.fontSize = '10px';
    return {parent, trigger, popup, caret};
}

/** getComputedStyle ã®æœ€å°Emock */
export function installHelpButtonComputedStyle(): void {
    const g = globalThis as any;
    g.getComputedStyle = (el: MockHelpEl) => ({
        fontSize: el.style.fontSize || '10px',
        getPropertyValue: (prop: string) => el.style[prop] ?? '',
    });
}
