/**
 * L4 â€Echá»EvÃ¡ leak tá»« L0 base.cssEEÆ°á»›c 10 Â· sau khi parse base.cssEE * KhÃ´ng Ä‘á»‹nh nghÄ©a shell â€Egeometry: L1 frame-shim Â· mÃ u: L2 uk-app-shell
 */

export const UK_APP_ROOT = 'html.uk-vue-app';

/** L0 base.css ghi #fff lÃªn contents-area / one-panel â€Ecáº§n !important sau L0 */
export const UK_APP_L0_LEAK_CONTENTS_SELECTORS = [
    `${UK_APP_ROOT} div#master-wrapper div#master-content>#contents-area`,
    `${UK_APP_ROOT} div#master-wrapper div#master-content>.contents-area`,
    `${UK_APP_ROOT} div#master-wrapper div#master-content>div[id^="contents-area"]`,
] as const;

export const UK_APP_L0_LEAK_PANEL_SELECTORS = [
    `${UK_APP_ROOT} div#master-wrapper div#master-content div[id^="contents-area"]>.one-panel`,
    `${UK_APP_ROOT} div#master-wrapper div#master-content>#contents-area>.one-panel`,
    `${UK_APP_ROOT} div#master-wrapper div#master-content>.contents-area>.one-panel`,
    `${UK_APP_ROOT} #contents-area .one-panel`,
    `${UK_APP_ROOT} .contents-area .one-panel`,
    `${UK_APP_ROOT} .uk-app-screen-body`,
] as const;

/** L0 leak ã®ã¿ â€Eshell ãƒ«ãƒ¼ãƒ«ã¯ã“ã“ã«è¿½åŠ ã—ãªãE*/
export function buildUkAppL0LeakCss(): string {
    const contents = UK_APP_L0_LEAK_CONTENTS_SELECTORS.join(',');
    const panels = UK_APP_L0_LEAK_PANEL_SELECTORS.join(',');

    return [
        `${contents}{background:var(--uk-app-canvas,#f5f5f5)!important}`,
        `${panels}{background:var(--uk-app-canvas,#f5f5f5)!important}`,
    ].join('\n');
}

export const HR_UK_APP_L0_LEAK_CSS = buildUkAppL0LeakCss();
