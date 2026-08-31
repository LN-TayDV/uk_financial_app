/**
 * Ổn định kích thước popup help — lặp đo/đặt đến khi width/height không đổi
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
