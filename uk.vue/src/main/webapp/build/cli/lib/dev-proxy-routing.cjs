// @ts-check
/**
 * Gateway routing helpers — tách khỏi dev-proxy.cjs để unit test.
 */

/**
 * Django BE (uk.core) — /webapi/ (gồm i18n/resources/screen + nts.uk.fn.web/webapi).
 * Không match source FE trong view/.../catalog/i18n/...
 * Không proxy JVM.
 *
 * @param {string} pathOnly
 */
function isBackendSpringApiPath(pathOnly) {
    return pathOnly.includes('/webapi/');
}

module.exports = {
    isBackendSpringApiPath,
};
