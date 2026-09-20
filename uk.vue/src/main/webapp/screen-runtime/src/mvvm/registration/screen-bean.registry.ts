import { normalizeScreenPath } from '../../url/screen-paths';
import type { ScreenBeanRegistration, ScreenRegistration, ScreenViewConstructor } from './screen-bean.types';

/**
 * Registry Bean mÃ n hÃ¬nh â€” tra cá»©u @Bean Ä‘Ã£ Ä‘Äƒng kÃ½ khi module *.vm.ts Ä‘Æ°á»£c evaluate.
 *
 * KHÃ”NG quÃ©t filesystem â€” chá»‰ Map in-memory (Spring ApplicationContext nháº¹).
 * Danh sÃ¡ch Ä‘áº§y Ä‘á»§ screenId/path cho routing & IDE: types/*.generated.ts (infra sync).
 * Registry runtime = bean Ä‘Ã£ import trong session hiá»‡n táº¡i (main screen + modal Ä‘Ã£ má»Ÿ).
 */
class ScreenBeanRegistry {
    private readonly byPath = new Map<string, ScreenBeanRegistration>();
    private readonly byClass = new WeakMap<ScreenViewConstructor, ScreenBeanRegistration>();

    register(BeanClass: ScreenViewConstructor, options: ScreenRegistration): ScreenBeanRegistration {
        const registration: ScreenBeanRegistration = {
            path: normalizeScreenPath(options.path),
            name: options.name ?? BeanClass.name,
            description: options.description,
            options,
            BeanClass,
        };
        this.byPath.set(registration.path, registration);
        this.byClass.set(BeanClass, registration);
        return registration;
    }

    list(): ScreenBeanRegistration[] {
        return [...this.byPath.values()].sort((a, b) => a.path.localeCompare(b.path));
    }

    getByPath(path: string): ScreenBeanRegistration | undefined {
        return this.byPath.get(normalizeScreenPath(path));
    }

    getByClass(BeanClass: ScreenViewConstructor): ScreenBeanRegistration | undefined {
        return this.byClass.get(BeanClass);
    }

    has(path: string): boolean {
        return this.byPath.has(normalizeScreenPath(path));
    }

    clear(): void {
        this.byPath.clear();
    }

    removeByPath(path: string): void {
        this.byPath.delete(normalizeScreenPath(path));
    }
}

export const screenBeanRegistry = new ScreenBeanRegistry();

/** DÃ¹ng cho test */
export function clearScreenBeanRegistry(): void {
    screenBeanRegistry.clear();
}
