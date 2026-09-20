/**
 * á»”n Ä‘á»‹nh kÃ­ch thÆ°á»›c popup help â€” láº·p Ä‘o/Ä‘áº·t Ä‘áº¿n khi width/height khÃ´ng Ä‘á»•i
 */
export async function stabilizeHelpPopupLayout(
    place: () => boolean,
    measure: () => { width: number; height: number },
    waitPaint: () => Promise<void>,
    maxAttempts = 8,
): Promise<void> {
    let lastW = 0;
    let lastH = 0;
    let stablePasses = 0;

    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
        await waitPaint();
        if (!place()) {
            continue;
        }

        const {width: w, height: h} = measure();
        if (w > 0 && h > 0 && w === lastW && h === lastH) {
            stablePasses += 1;
            if (stablePasses >= 2) {
                place();
                return;
            }
        } else {
            stablePasses = 0;
            lastW = w;
            lastH = h;
        }
    }

    place();
}

export const common_ui_controls_helpbutton_popup_layout = {
    stabilizeHelpPopupLayout,
} as const;
