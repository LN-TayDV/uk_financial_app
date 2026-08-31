/**
 * L4 窶・ch盻・vﾃ｡ leak t盻ｫ L0 base.css・・ﾆｰ盻嫩 10 ﾂｷ sau khi parse base.css・・ * Khﾃｴng ﾄ黛ｻ杵h nghﾄｩa shell 窶・geometry: L1 frame-shim ﾂｷ mﾃu: L2 uk-app-shell
 */

export const UK_APP_ROOT = 'html.uk-vue-app';

/** L0 base.css ghi #fff lﾃｪn contents-area / one-panel 窶・c蘯ｧn !important sau L0 */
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

/** L0 leak 縺ｮ縺ｿ 窶・shell 繝ｫ繝ｼ繝ｫ縺ｯ縺薙％縺ｫ霑ｽ蜉縺励↑縺・*/
export function buildUkAppL0LeakCss(): string {
    const contents = UK_APP_L0_LEAK_CONTENTS_SELECTORS.join(',');
    const panels = UK_APP_L0_LEAK_PANEL_SELECTORS.join(',');

    return [
        `${contents}{background:var(--uk-app-canvas,#f5f5f5)!important}`,
        `${panels}{background:var(--uk-app-canvas,#f5f5f5)!important}`,
    ].join('\n');
}

export const HR_UK_APP_L0_LEAK_CSS = buildUkAppL0LeakCss();
