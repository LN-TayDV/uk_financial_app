// @ts-check
/**
 * uk-build — transform cho *.vm.ts
 * Tự gắn `export const vm` cho ScreenModel có @Bean (không viết trong source)
 */
const { transformScreenBeanVm } = require('../plugins/screen-bean-vm-transform.cjs');

module.exports = { transformScreenBeanVm };
