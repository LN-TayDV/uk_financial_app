/**
 * L4 â€Einject sau khi base.css parse (cuá»‘i head)
 * scrollbar-bullet: ghi Ä‘Ã¨ L0 base.css (mÅ©i tÃªn Windows) â€EÄ‘á»“ng bá»EL1 pill MSN
 */
import {HR_OVERFLOW_Y_AUTO_HOSTS, HR_SCROLL_INSET_EDGE_HOSTS_BY_SHIM} from './overflow-policy';
import {buildUkAppL0LeakCss} from './uk-app-l0-leaks';
import {POST_BASE_INLINE_RULE_IDS} from './style-stack';

/** L4: overflow-y-auto-hosts â€Ethá»‘ng nháº¥t inline overflow-scroll thÃ nh auto */
export const HR_OVERFLOW_Y_AUTO_HOSTS_CSS = `
${HR_OVERFLOW_Y_AUTO_HOSTS.join(',')}{overflow-y:auto!important}
`.trim();

/** L4: dialog-error-footer-border â€EL0 .ui-dialog-error buttonpane border:none */
export const HR_DIALOG_ERROR_FOOTER_BORDER_CSS = `
.ui-dialog.ui-widget.ui-dialog-error.ui-widget-content>.ui-dialog-buttonpane,
.nts-dialog-layer>.ui-dialog.ui-dialog-error>.ui-dialog-buttonpane{
border-top:1px solid var(--hr-border-pale,#e8eaed)!important;
border-left:none!important;border-right:none!important;border-bottom:none!important}
`.trim();

/** L4: scrollbar pill 10px â€Eghi Ä‘Ã¨ base.css (áº©n mÅ©i tÃªn Chrome/Edge) */
export const HR_SCROLLBAR_BULLET_CSS = `
html,body,*{scrollbar-width:thin!important;scrollbar-color:var(--hr-scrollbar-thumb,#c4c4c4) var(--hr-scrollbar-track,#f0f0f0)!important}
::-webkit-scrollbar,*::-webkit-scrollbar{width:var(--hr-scrollbar-size,10px)!important;height:var(--hr-scrollbar-size,10px)!important;-webkit-appearance:none!important;appearance:none!important}
::-webkit-scrollbar-button,*::-webkit-scrollbar-button,::-webkit-scrollbar-button:single-button,*::-webkit-scrollbar-button:single-button,::-webkit-scrollbar-button:vertical:start:decrement,*::-webkit-scrollbar-button:vertical:start:decrement,::-webkit-scrollbar-button:vertical:end:increment,*::-webkit-scrollbar-button:vertical:end:increment,::-webkit-scrollbar-button:horizontal:start:decrement,*::-webkit-scrollbar-button:horizontal:start:decrement,::-webkit-scrollbar-button:horizontal:end:increment,*::-webkit-scrollbar-button:horizontal:end:increment,::-webkit-scrollbar-button:single-button:vertical:decrement,*::-webkit-scrollbar-button:single-button:vertical:decrement,::-webkit-scrollbar-button:single-button:vertical:increment,*::-webkit-scrollbar-button:single-button:vertical:increment,::-webkit-scrollbar-button:single-button:horizontal:decrement,*::-webkit-scrollbar-button:single-button:horizontal:decrement,::-webkit-scrollbar-button:single-button:horizontal:increment,*::-webkit-scrollbar-button:single-button:horizontal:increment,::-webkit-scrollbar-button:decrement,*::-webkit-scrollbar-button:decrement,::-webkit-scrollbar-button:increment,*::-webkit-scrollbar-button:increment{-webkit-appearance:none!important;appearance:none!important;display:none!important;width:0!important;height:0!important;max-width:0!important;max-height:0!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;background-image:none!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important}
::-webkit-scrollbar-button:vertical,*::-webkit-scrollbar-button:vertical,::-webkit-scrollbar-button:horizontal,*::-webkit-scrollbar-button:horizontal{height:0!important;width:0!important;max-height:0!important;max-width:0!important}
::-webkit-scrollbar-track,*::-webkit-scrollbar-track{background:var(--hr-scrollbar-track,#f0f0f0)!important;border-radius:999px!important;margin:4px 2px!important}
::-webkit-scrollbar-track-piece:start,*::-webkit-scrollbar-track-piece:end,*::-webkit-scrollbar-track-piece:start,*::-webkit-scrollbar-track-piece:end{margin:0!important;background:transparent!important}
::-webkit-scrollbar-thumb,*::-webkit-scrollbar-thumb{background:var(--hr-scrollbar-thumb,#c4c4c4)!important;border-radius:999px!important;border:none!important;min-height:32px!important;min-width:32px!important;box-shadow:none!important}
::-webkit-scrollbar-thumb:hover,*::-webkit-scrollbar-thumb:hover{background:var(--hr-scrollbar-thumb-hover,#a8a8a8)!important}
::-webkit-scrollbar-thumb:active,*::-webkit-scrollbar-thumb:active{background:var(--hr-scrollbar-neutral-active,#909090)!important}
::-webkit-scrollbar-corner,*::-webkit-scrollbar-corner{background:var(--hr-scrollbar-track,#f0f0f0)!important}
`.trim();

/** L4: component inset scroll â€Etá»«ng shim má»™t block (ghi Ä‘Ã¨ margin pill global) */
function buildScrollbarEdgeBlock(hosts: readonly string[]): string {
    if (!hosts.length) {
        return '';
    }
    const track = hosts.map((h) => `${h}::-webkit-scrollbar-track`).join(',');
    const thumb = hosts.map((h) => `${h}::-webkit-scrollbar-thumb`).join(',');
    const thumbH = hosts.map((h) => `${h}::-webkit-scrollbar-thumb:horizontal`).join(',');
    const thumbHover = hosts.map((h) => `${h}::-webkit-scrollbar-thumb:hover`).join(',');
    const thumbActive = hosts.map((h) => `${h}::-webkit-scrollbar-thumb:active`).join(',');
    const bar = hosts.map((h) => `${h}::-webkit-scrollbar`).join(',');
    const corner = hosts.map((h) => `${h}::-webkit-scrollbar-corner`).join(',');
    const joined = hosts.join(',');
    return [
        `${joined}{scrollbar-gutter:auto!important;scrollbar-width:thin!important;scrollbar-color:var(--hr-scrollbar-thumb,#c4c4c4) transparent!important}`,
        `${bar}{width:10px!important;height:10px!important;-webkit-appearance:none!important;appearance:none!important}`,
        `${track}{background:transparent!important;border-radius:0!important;margin:0!important}`,
        `${thumb}{background:var(--hr-scrollbar-thumb,#c4c4c4)!important;border-radius:4px 0 0 4px!important;border:none!important;min-height:24px!important;min-width:24px!important;box-shadow:none!important}`,
        `${thumbH}{border-radius:4px 4px 0 0!important}`,
        `${thumbHover}{background:var(--hr-scrollbar-thumb-hover,#a8a8a8)!important}`,
        `${thumbActive}{background:var(--hr-scrollbar-neutral-active,#909090)!important}`,
        `${corner}{background:transparent!important}`,
    ].join('\n');
}

function buildScrollbarInsetEdgeCss(): string {
    return Object.entries(HR_SCROLL_INSET_EDGE_HOSTS_BY_SHIM)
        .map(([shim, hosts]) => `/* ${shim}-shim */\n${buildScrollbarEdgeBlock(hosts)}`)
        .filter(Boolean)
        .join('\n');
}

export const HR_SCROLLBAR_INSET_EDGE_CSS = buildScrollbarInsetEdgeCss();

/** L4: help button â€Esticky note #E0F59E (legacy base-lite) */
export const HR_HELP_BUTTON_POPUP_CSS = `
.ntsHelpButton .nts-help-button-image{
--hr-help-popup-bg:#e0f59e!important;
background:var(--hr-help-popup-bg)!important;
border:1px solid rgba(0,0,0,.12)!important;
box-shadow:1px 1px 1px 2px rgba(0,0,0,.12)!important;
border-radius:5px!important;
color:var(--uk-app-text,#1f2937)!important;
max-width:300px!important}
.ntsHelpButton .nts-help-button-image .caret-helpbutton{font-size:10px!important}
.ntsHelpButton .nts-help-button-image .caret-helpbutton:after{
content:""!important;
color:var(--hr-help-popup-bg,#e0f59e)!important}
.ntsHelpButton .nts-help-button-image .caret-helpbutton:before{
color:rgba(0,0,0,.15)!important}
`.trim();

/** L4: L0 base.css leak â€E#fff trÃªn contents-areaï¿½Eï¿½Ehell å®šç¾©ã¯ L1/L2ï¿½Eï¿½E*/
export const HR_UK_APP_L0_LEAK_CSS = buildUkAppL0LeakCss();

const POST_BASE_BLOCKS: Record<(typeof POST_BASE_INLINE_RULE_IDS)[number], string> = {
    'scrollbar-bullet': HR_SCROLLBAR_BULLET_CSS,
    'scrollbar-inset-edge': HR_SCROLLBAR_INSET_EDGE_CSS,
    'overflow-y-auto-hosts': HR_OVERFLOW_Y_AUTO_HOSTS_CSS,
    'dialog-error-footer-border': HR_DIALOG_ERROR_FOOTER_BORDER_CSS,
    'help-button-popup': HR_HELP_BUTTON_POPUP_CSS,
    'uk-app-l0-leaks': HR_UK_APP_L0_LEAK_CSS,
};

/** Gá»™p toÃ n bá»Eblock L4 (thá»© tá»± inject = POST_BASE_INLINE_RULE_IDS) */
export function buildPostBaseInlineCss(): string {
    return POST_BASE_INLINE_RULE_IDS.map((id) => POST_BASE_BLOCKS[id]).join('\n');
}

export const HR_POST_BASE_INLINE_CSS = buildPostBaseInlineCss();
