/**
 * Vá»‹ trÃ­ popup help â€” port helpbutton-ko-ext (caret, margin, text width)
 */
import {countHalf} from '../../../text/count-half';
import {reverseDirection} from '../../../text/string-ops';

export const HELP_CARET_FONT_SIZE_PX = 10;

export interface HelpButtonPositionConfig {
    my: [string, string];
    at: [string, string];
    caretDirection: string;
    /** Vá»‹ trÃ­ caret trÃªn cáº¡nh popup */
    caretEdge: 'left' | 'top';
    marginCss: 'margin-top' | 'margin-left';
    marginSign: number;
}

/** KO init â€” tÃ¡ch position (khÃ´ng filter, swap giá»‘ng nhau) */
export function parseHelpButtonPosition(position: string): HelpButtonPositionConfig {
    const myPositions = position.replace(/[^a-zA-Z ]/gim, '').split(' ');
    const atPositions = position.split(' ');

    let marginSign = 1;
    if (myPositions[0]?.search(/(top|left)/i) !== -1) {
        marginSign = -1;
    }

    let caretDirection = '';
    let caretEdge: 'left' | 'top';
    let marginCss: 'margin-top' | 'margin-left';

    if (myPositions[0]?.search(/(left|right)/i) === -1) {
        atPositions[0] = atPositions.splice(1, 1, atPositions[0])[0];
        myPositions[0] = myPositions.splice(1, 1, myPositions[0])[0];
        caretDirection = myPositions[1] = reverseDirection(myPositions[1] ?? '');
        caretEdge = 'left';
        marginCss = 'margin-top';
    } else {
        caretDirection = myPositions[0] = reverseDirection(myPositions[0] ?? '');
        caretEdge = 'top';
        marginCss = 'margin-left';
    }

    return {
        my: [myPositions[0] ?? '', myPositions[1] ?? ''],
        at: [atPositions[0] ?? '', atPositions[1] ?? ''],
        caretDirection,
        caretEdge,
        marginCss,
        marginSign,
    };
}

/** Sau khi hiá»‡n popup â€” Ã©p layout Ä‘á»ƒ Ä‘o width/height (left/right cáº§n kÃ­ch thÆ°á»›c tháº­t) */
export function ensurePopupMeasurable(popup: HTMLElement): void {
    popup.style.display = 'block';
    void popup.offsetWidth;
    void popup.offsetHeight;
}

/** Äo há»™p popup â€” Æ°u tiÃªn offsetWidth, fallback scrollWidth */
export function measureHelpButtonPopupBox(popup: HTMLElement): { width: number; height: number } {
    ensurePopupMeasurable(popup);
    const rect = popup.getBoundingClientRect();
    const width = popup.offsetWidth > 0
        ? popup.offsetWidth
        : Math.max(popup.scrollWidth, rect.width);
    const height = popup.offsetHeight > 0
        ? popup.offsetHeight
        : Math.max(popup.scrollHeight, rect.height);
    return {
        width: Math.ceil(width),
        height: Math.ceil(height),
    };
}

function alignEdge(size: number, token: string): number {
    const t = token.toLowerCase();
    if (t === 'left' || t === 'top') return 0;
    if (t === 'center') return size / 2;
    if (t === 'right' || t === 'bottom') return size;
    return 0;
}

/** CÄƒn caret theo cáº¡nh popup hoáº·c giá»¯a trigger */
function alignHelpButtonCaret(
    popup: HTMLElement,
    trigger: HTMLElement,
    caret: HTMLElement | null,
    config: HelpButtonPositionConfig,
): void {
    if (!caret) return;

    caret.style.left = '';
    caret.style.top = '';

    const edge = config.caretEdge;
    const edgeVal = parseFloat(getComputedStyle(popup).getPropertyValue(edge));
    if (Number.isFinite(edgeVal) && edgeVal !== 0) {
        caret.style[edge] = `${edgeVal * -1}px`;
        return;
    }

    const triggerRect = trigger.getBoundingClientRect();
    const popupRect = popup.getBoundingClientRect();
    if (edge === 'left') {
        const midX = triggerRect.left + triggerRect.width / 2;
        caret.style.left = `${midX - popupRect.left}px`;
        return;
    }
    const midY = triggerRect.top + triggerRect.height / 2;
    caret.style.top = `${midY - popupRect.top}px`;
}

/**
 * Äáº·t popup tuyá»‡t Ä‘á»‘i so vá»›i offset parent â€” margin caret giá»‘ng KO/jQuery UI
 */
export function applyHelpButtonPopupPosition(
    popup: HTMLElement,
    trigger: HTMLElement,
    caret: HTMLElement | null,
    config: HelpButtonPositionConfig,
): boolean {
    const {width: popupW, height: popupH} = measureHelpButtonPopupBox(popup);
    if (!popupW || !popupH) {
        return false;
    }

    const offsetParent = (popup.offsetParent as HTMLElement | null)
        ?? popup.parentElement
        ?? document.body;
    const parentRect = offsetParent.getBoundingClientRect();
    const triggerRect = trigger.getBoundingClientRect();

    const anchorX = triggerRect.left - parentRect.left + alignEdge(triggerRect.width, config.at[0]);
    const anchorY = triggerRect.top - parentRect.top + alignEdge(triggerRect.height, config.at[1]);
    const left = anchorX - alignEdge(popupW, config.my[0]);
    const top = anchorY - alignEdge(popupH, config.my[1]);

    popup.style.position = 'absolute';
    popup.style.right = 'auto';
    popup.style.bottom = 'auto';
    popup.style.transform = 'none';
    popup.style.marginTop = '0';
    popup.style.marginLeft = '0';
    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;

    const caretWidth = caret
        ? parseFloat(getComputedStyle(caret).fontSize) * 2
        : HELP_CARET_FONT_SIZE_PX * 2;
    const margin = caretWidth * config.marginSign;

    if (config.marginCss === 'margin-top') {
        popup.style.marginTop = `${margin}px`;
        popup.style.marginLeft = '0';
    } else {
        popup.style.marginLeft = `${margin}px`;
        popup.style.marginTop = '0';
    }

    alignHelpButtonCaret(popup, trigger, caret, config);
    return true;
}

/** Popup text â€” countHalf * 7 + 5, tá»‘i Ä‘a 300px */
export function calcHelpButtonTextWidth(text: string): number {
    const lines = text.split(/\r\n/g);
    let maxHalf = 0;
    for (const line of lines) {
        maxHalf = Math.max(maxHalf, countHalf(line));
    }
    const w = 7 * maxHalf + 5;
    return w > 300 ? 300 : w;
}
