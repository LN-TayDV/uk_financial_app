/**
 * Há»£p Ä‘á»“ng lifecycle mÃ n hÃ¬nh cho Modalâ€“Viewâ€“ViewModel.
 *
 * MÃ n hÃ¬nh nghiá»‡p vá»¥ káº¿ thá»«a `ScreenModel` vÃ  override init / mount / destroy.
 * useScreenLifecycle lÃ  API cáº¥p tháº¥p â€” product code dÃ¹ng ScreenModel + mountScreen pipeline.
 *
 * | Phase     | Thá»i Ä‘iá»ƒm                          | VÃ­ dá»¥ dÃ¹ng                          |
 * |-------------|-------------------------------------|---------------------------------|
 * | init        | Ngay sau setup (trÆ°á»›c DOM)                | Khá»Ÿi táº¡o state Â· Ä‘Äƒng kÃ½ rÃ ng buá»™c            |
 * | mount       | Sau khi mount DOM                      | Gá»i API Â· khá»Ÿi táº¡o grid        |
 * | unmounted   | Ngay trÆ°á»›c gá»¡ DOM (tÃ¹y chá»n)                | Dá»«ng watcher Â· Ä‘Ã³ng dialog  |
 * | destroy     | Sau khi gá»¡ DOM (báº¯t buá»™c override)         | Há»§y popup/grid rÃµ rÃ ng           |
 */
export type ScreenLifecyclePhase = 'init' | 'mount' | 'unmounted' | 'destroy';

export type ScreenLifecycleHook = () => void | Promise<void>;

/** Ba phase báº¯t buá»™c trong ScreenModel / *.vm.ts entry (cÃ³ thá»ƒ Ä‘á»ƒ rá»—ng) */
export type ScreenMainLifecycle = {
    init: ScreenLifecycleHook;
    mount: ScreenLifecycleHook;
    destroy: ScreenLifecycleHook;
    unmounted?: ScreenLifecycleHook;
};

export interface ScreenLifecycle {
    /** TrÆ°á»›c khi mount DOM â€” cháº¡y ngay trong setup */
    init?: ScreenLifecycleHook;
    /** Sau khi mount DOM */
    mount?: ScreenLifecycleHook;
    /** Ngay trÆ°á»›c khi gá»¡ DOM */
    unmounted?: ScreenLifecycleHook;
    /** Sau khi gá»¡ DOM â€” giáº£i phÃ³ng tÃ i nguyÃªn (khuyáº¿n nghá»‹ Â· tá»‘i thiá»ƒu chá»‰ cáº§n phase nÃ y) */
    destroy?: ScreenLifecycleHook;
}
