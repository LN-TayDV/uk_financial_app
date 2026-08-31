// @ts-check
/// <reference types="node" />
/**
 * Modal registerOnly — chuẩn bị / giải phóng VM trước và sau mỗi lần mở dialog.
 * Ý nghĩa: màn chính giữ singleton; modal phải sống đúng một phiên mở (state + params sạch).
 */
import { screenBeanRegistry } from '../registration/screen-bean.registry';
import { normalizeScreenPath } from '../../url/screen-paths';
import { recreateScreenVm, releaseScreenVmByPath } from './screen-vm-registry';

/** [Mở] Instance VM mới — gọi trước render index.vue (kể cả khi SFC đã cache). */
export function prepareModalScreenVm(viewPath: string): void {
    const reg = screenBeanRegistry.getByPath(normalizeScreenPath(viewPath));
    if (reg?.options.registerOnly) {
        recreateScreenVm(reg.BeanClass, reg.options);
    }
}

/** [Đóng] Gỡ khỏi registry — lần mở sau bắt buộc prepare lại. */
export function releaseModalScreenVm(viewPath: string): void {
    releaseScreenVmByPath(viewPath);
}
