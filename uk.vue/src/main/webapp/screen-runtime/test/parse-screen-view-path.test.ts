import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    defaultScreenDialogTitle,
    normalizeScreenPath,
    normalizeViewPath,
    parseScreenBeanTsUrl,
    parseScreenViewPath,
    viewPathFromPathname,
} from '../src/url/screen-paths';
import { viewModuleDevUrl } from '../src/url/screen-path-routing';

describe('parseScreenViewPath', () => {
    it('ffr/001/b â†’ vmUrl vÃ  moduleKey', () => {
        const parsed = parseScreenViewPath('ffr/001/b');
        assert.equal(parsed.modulePath, 'ffr/001');
        assert.equal(parsed.screenId, 'b');
        assert.equal(parsed.moduleKey, 'ffr001');
        assert.equal(parsed.vmUrl, '/view/ffr/001/b/index.vue');
    });

    it('view/ prefix ã¨ backslash ã‚’æ­£è¦åŒ–', () => {
        const parsed = parseScreenViewPath('view\\demo\\001\\a\\');
        assert.equal(parsed.modulePath, 'demo/001');
        assert.equal(parsed.screenId, 'a');
    });

    it('path 1 segment â€” throw', () => {
        assert.throws(() => parseScreenViewPath('only'), /Invalid screen path/);
    });
});

describe('viewModuleDevUrl', () => {
    it('webApp prefix tá»« registry â€” fn ffr/001/a', () => {
        assert.equal(
            viewModuleDevUrl('ffr/001/a', 'index.vue'),
            '/nts.uk.fn.web/view/ffr/001/a/index.vue',
        );
    });

    it('webApp prefix tá»« registry â€” fn demo/001/a (com Ä‘Ã£ gá»™p vÃ o fn 2026-07-27)', () => {
        assert.equal(
            viewModuleDevUrl('demo/001/a', 'demo001.a.vm.ts'),
            '/nts.uk.fn.web/view/demo/001/a/demo001.a.vm.ts',
        );
    });
});

describe('parseScreenBeanTsUrl', () => {
    it('*.vm.ts URL theo moduleKey.screenId', () => {
        assert.equal(
            parseScreenBeanTsUrl('demo/001/a'),
            '/view/demo/001/a/demo001.a.vm.ts',
        );
    });
});

describe('defaultScreenDialogTitle', () => {
    it('module label uppercase + screen id', () => {
        assert.equal(defaultScreenDialogTitle('ffr/001/b'), 'FFR 001 â€” B');
    });
});

describe('normalizeScreenPath', () => {
    it('view/ prefix ã‚’é™¤åŽ»ã—ã¦ module/screen', () => {
        assert.equal(normalizeScreenPath('view/demo/001/a'), 'demo/001/a');
        assert.equal(normalizeScreenPath('demo/001/a'), 'demo/001/a');
    });
});

describe('normalizeViewPath', () => {
    it('bá» view/ prefix vÃ  slash thá»«a', () => {
        assert.equal(normalizeViewPath('/view/ffr/001/a/'), 'ffr/001/a');
    });
});

describe('viewPathFromPathname', () => {
    it('trÃ­ch path tá»« nts.uk.*.web pathname', () => {
        assert.equal(
            viewPathFromPathname('/nts.uk.fn.web/view/ffr/001/a/'),
            'ffr/001/a',
        );
    });

    it('pathname khÃ´ng cÃ³ /view/ â€” undefined', () => {
        assert.equal(viewPathFromPathname('/fn/web/home'), undefined);
    });
});
