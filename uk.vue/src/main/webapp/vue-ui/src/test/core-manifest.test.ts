import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {CORE_TS_MANIFEST, coreByStatus} from '../core-manifest';

describe('core-manifest', () => {
    it('CORE_TS_MANIFEST は空でない', () => {
        assert.ok(CORE_TS_MANIFEST.length > 0);
    });

    it('各エントリに source / vueTarget / status がある', () => {
        for (const e of CORE_TS_MANIFEST) {
            assert.ok(e.source);
            assert.ok(e.vueTarget);
            assert.ok(e.status);
        }
    });

    it('coreByStatus でフィルタ', () => {
        const ported = coreByStatus('ported');
        assert.ok(ported.every((e) => e.status === 'ported'));
        assert.ok(ported.length > 0);
    });

    it('util.ts は ported', () => {
        const util = CORE_TS_MANIFEST.find((e) => e.source === 'util.ts');
        assert.equal(util?.status, 'ported');
    });
});
