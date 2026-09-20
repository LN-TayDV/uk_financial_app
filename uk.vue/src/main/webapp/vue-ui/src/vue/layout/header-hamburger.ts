/** Nút menu header UK — SSOT thay querySelector rải rác */

export function getHeaderHamburgerElement(): HTMLElement | null {
    return (
        document.querySelector<HTMLElement>('#master-wrapper #header .hamberger')
        ?? document.querySelector<HTMLElement>('#header .hamberger')
    );
}

export function isNodeInsideHeaderHamburger(node: Node | null | undefined): boolean {
    if (!node) {
        return false;
    }
    const hamburger = getHeaderHamburgerElement();
    return !!hamburger?.contains(node);
}
