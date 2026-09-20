/** DÃ¹ng cho shell ScreenLayout â€” API cáº¥p tháº¥p. MÃ n hÃ¬nh nghiá»‡p vá»¥ dÃ¹ng title / shell cá»§a @Bean */
export type ScreenLayoutOptions = {
    /** TÃªn mÃ n hÃ¬nh trÃªn header. false Ä‘á»ƒ áº©n */
    screenTitle?: string | boolean;
    /** Tá»« session (khÃ´ng khai bÃ¡o trong Bean) */
    userName?: string;
    /** Tá»« session (khÃ´ng khai bÃ¡o trong Bean) */
    companyName?: string;
    /** NÃºt lá»—i trÃªn function-bar â€” click má»Ÿ error dialog (vá»‹ trÃ­ legacy) */
    showErrorButton?: boolean;
    /** Cháº¿ Ä‘á»™ chiá»u cao cá»‘ Ä‘á»‹nh cho ui-contents */
    fixedHeight?: boolean;
};
