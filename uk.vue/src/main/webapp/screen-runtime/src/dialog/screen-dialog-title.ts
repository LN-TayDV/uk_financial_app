import { resolveBeanLayout } from '../mvvm/registration/screen-bean.resolve';
import { screenBeanRegistry } from '../mvvm/registration/screen-bean.registry';
import { defaultScreenDialogTitle } from '../url/screen-paths';

/** Title tá»« @Bean layout.screenTitle â€” fallback defaultScreenDialogTitle */
export function resolveScreenDialogTitle(viewPath: string): string {
    const registration = screenBeanRegistry.getByPath(viewPath);
    if (registration) {
        const layout = resolveBeanLayout(registration.options);
        if (layout !== false) {
            const title = layout.screenTitle;
            if (typeof title === 'string' && title) {
                return title;
            }
        }
    }
    return defaultScreenDialogTitle(viewPath);
}
