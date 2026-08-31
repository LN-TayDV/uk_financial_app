// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const { isBackendSpringApiPath } = require('../cli/lib/dev-proxy-routing.cjs');

describe('dev-proxy-routing', () => {
    it('isBackendSpringApiPath — BE i18n qua webapi', () => {
        assert.equal(
            isBackendSpringApiPath('/nts.uk.com.web/webapi/i18n/resources/screen'),
            true,
        );
        assert.equal(
            isBackendSpringApiPath('/nts.uk.fn.web/webapi/i18n/resources/screen'),
            true,
        );
    });

    it('isBackendSpringApiPath — không chặn catalog i18n source (Vite)', () => {
        assert.equal(
            isBackendSpringApiPath('/view/demo/001/a/catalog/i18n/catalog-i18n-vi.ts'),
            false,
        );
        assert.equal(
            isBackendSpringApiPath('/nts.uk.com.web/view/demo/001/a/catalog/i18n/catalog-i18n-vi.ts'),
            false,
        );
    });
});
