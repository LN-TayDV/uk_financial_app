import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {CORE_TS_MANIFEST, coreByStatus} from '../core-manifest';

describe('core-manifest', () => {
    it('CORE_TS_MANIFEST ã¯ç©ºã§ãªã„', () => {
        assert.ok(CORE_TS_MANIFEST.length > 0);
    });

    it('å„ã‚¨ãƒ³ãƒˆãƒªã« source / vueTarget / status ãŒã‚ã‚‹', () => {
        for (const e of CORE_TS_MANIFEST) {
            assert.ok(e.source);
            assert.ok(e.vueTarget);
            assert.ok(e.status);
        }
    });

    it('coreByStatus ã§ãƒ•ã‚£ãƒ«ã‚¿', () => {
        const ported = coreByStatus('ported');
        assert.ok(ported.every((e) => e.status === 'ported'));
        assert.ok(ported.length > 0);
    });

    it('util.ts ã¯ ported', () => {
        const util = CORE_TS_MANIFEST.find((e) => e.source === 'util.ts');
        assert.equal(util?.status, 'ported');
    });
});
