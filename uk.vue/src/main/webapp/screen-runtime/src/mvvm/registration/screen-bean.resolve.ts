import type { ScreenLayoutOptions } from '../../layout/screen-layout.types';
import type { ScreenRegistration } from './screen-bean.types';

/** Chuyá»ƒn ScreenRegistration â†’ tham sá»‘ layout cá»§a mountScreen */
export function resolveBeanLayout(options: ScreenRegistration): ScreenLayoutOptions | false {
    if (options.layout !== undefined) {
        return options.layout;
    }

    if (options.shell === false) {
        return false;
    }

    const layout: ScreenLayoutOptions = {};

    if (options.title !== undefined) {
        layout.screenTitle = options.title;
    }

    if (options.fixedHeight !== undefined) {
        layout.fixedHeight = options.fixedHeight;
    }

    if (options.showErrorButton !== undefined) {
        layout.showErrorButton = options.showErrorButton;
    }

    return layout;
}
