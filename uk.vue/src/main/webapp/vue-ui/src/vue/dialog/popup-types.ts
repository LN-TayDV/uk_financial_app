/** ntsPopup â€EÄ‘á»‹nh nghÄ©a kiá»ƒu (triá»ƒn khai Vue/DOM) */

export interface PopupPosition {
    /** Äiá»ƒm neo trÃªn popup â€Evd: left top */
    my?: string;
    /** Äiá»ƒm neo trÃªn trigger â€Evd: left bottom */
    at?: string;
    /** Element neo (selector hoáº·c HTMLElement) */
    of?: string | HTMLElement;
    collision?: string;
}

export interface PopupSetting {
    trigger?: string | HTMLElement;
    position?: PopupPosition;
    showOnStart?: boolean;
    dismissible?: boolean;
}

export interface PopupOpenOptions {
    width?: number;
    height?: number;
    /** true = modal giá»¯a mÃ n / false = bÃ¡m trigger (hÃ nh vi gá»‘c popup) */
    modal?: boolean;
    /** ÄÃ­ch bÃ¡m theo â€EdÃ¹ng khi modal:false */
    anchor?: string | HTMLElement;
    position?: PopupPosition;
    title?: string;
    dismissible?: boolean;
    onClose?: () => void;
}
