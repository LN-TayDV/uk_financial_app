/** ntsPopup  Eđịnh nghĩa kiểu (triển khai Vue/DOM) */

export interface PopupPosition {
    /** Điểm neo trên popup  Evd: left top */
    my?: string;
    /** Điểm neo trên trigger  Evd: left bottom */
    at?: string;
    /** Element neo (selector hoặc HTMLElement) */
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
    /** true = modal giữa màn / false = bám trigger (hành vi gốc popup) */
    modal?: boolean;
    /** Đích bám theo  Edùng khi modal:false */
    anchor?: string | HTMLElement;
    position?: PopupPosition;
    title?: string;
    dismissible?: boolean;
    onClose?: () => void;
}
