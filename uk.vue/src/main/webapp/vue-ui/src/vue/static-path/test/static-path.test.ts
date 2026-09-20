import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {numberedIconUrl, rewriteStaticPrefix, staticUrl, VUE_WEB_STATIC,} from '../../static-path';

describe('static-path', () => {
    it('staticUrl', () => {
        assert.equal(staticUrl('generic/jquery/jquery.min.js'), '/lib/generic/jquery/jquery.min.js');
    });

    it('rewriteStaticPrefix', () => {
        assert.equal(rewriteStaticPrefix('/lib/foo.js', '/cdn'), '/cdn/foo.js');
        assert.equal(rewriteStaticPrefix('/lib/foo.js', '/cdn/'), '/cdn/foo.js');
    });

    it('numberedIconUrl', () => {
        assert.ok(numberedIconUrl(12).endsWith('/12.svg'));
        assert.ok(numberedIconUrl('99', '.png').endsWith('/99.png'));
        assert.ok(numberedIconUrl('162').includes('162.svg?v=1'));
    });

    it('VUE_WEB_STATIC å®šæ•°', () => {
        assert.equal(VUE_WEB_STATIC, '/lib');
    });
});
