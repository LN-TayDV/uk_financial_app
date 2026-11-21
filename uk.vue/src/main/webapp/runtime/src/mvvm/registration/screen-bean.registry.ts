import { normalizeScreenPath } from '../../url/screen-paths';
import type { ScreenBeanRegistration, ScreenRegistration, ScreenViewConstructor } from './screen-bean.types';

/**
 * Registry Bean màn hình — tra cứu @Bean đã đăng ký khi module *.vm.ts được evaluate.
 *
 * KHÔNG quét filesystem — chỉ Map in-memory (Spring ApplicationContext nhẹ).
 * Danh sách đầy đủ screenId/path cho routing & IDE: types/*.generated.ts (infra sync).
 * Registry runtime = bean đã import trong session hiện tại (main screen + modal đã mở).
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

/** Dùng cho test */
export function clearScreenBeanRegistry(): void {
    screenBeanRegistry.clear();
}
