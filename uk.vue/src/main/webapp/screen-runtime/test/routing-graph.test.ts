import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    isNavigableViewPath,
    requireNavigableViewPath,
    resolveRoutingByPath,
    resolveRoutingByProgramId,
    resolveRoutingByProgramPath,
    resolveViewPathFromProgramPath,
    ROUTING_BUILD_MODULES,
    viewScreenUrlForProgramId,
} from '../src/url/routing-graph';

describe('routing-graph â€” SSOT (@Bean + ProgramsManager)', () => {
    it('program DEMO001A â†” path demo/001/a (FN â€” com Ä‘Ã£ gá»™p vÃ o fn 2026-07-27)', () => {
        const entry = resolveRoutingByProgramId('DEMO001A');
        assert.ok(entry);
        assert.equal(entry.path, 'demo/001/a');
        assert.equal(entry.programPath, '/view/demo/001/a');
        assert.equal(entry.screenId, 'DEMO001_A');
        assert.equal(entry.webAppId, 'fn');
        assert.equal(entry.navigable, true);
        assert.equal(resolveRoutingByProgramPath('/view/demo/001/a')?.programId, 'DEMO001A');
        assert.equal(resolveViewPathFromProgramPath('/view/demo/001/a'), 'demo/001/a');
    });

    it('program FFR001A â†” path ffr/001/a (FN)', () => {
        const entry = resolveRoutingByProgramId('FFR001A');
        assert.ok(entry);
        assert.equal(entry.path, 'ffr/001/a');
        assert.equal(entry.webAppId, 'fn');
    });

    it('program FFR003A â†” path ffr/003/a (FN)', () => {
        const entry = resolveRoutingByProgramId('FFR003A');
        assert.ok(entry);
        assert.equal(entry.path, 'ffr/003/a');
        assert.equal(entry.webAppId, 'fn');
    });

    it('unknown programId â€” undefined (DEMO001B khÃ´ng pháº£i program menu)', () => {
        assert.equal(resolveRoutingByProgramId('DEMO001B'), undefined);
        assert.equal(resolveRoutingByProgramId('UNKNOWN'), undefined);
    });

    it('modal ffr/001/b â€” known nhÆ°ng khÃ´ng navigable (registerOnly)', () => {
        const entry = resolveRoutingByPath('ffr/001/b');
        assert.ok(entry);
        assert.equal(entry.registerOnly, true);
        assert.equal(isNavigableViewPath('ffr/001/b'), false);
        assert.throws(() => requireNavigableViewPath('ffr/001/b'), /registerOnly/);
    });

    it('unknown path â€” reject', () => {
        assert.equal(resolveRoutingByPath('foo/bar/baz'), undefined);
        assert.throws(() => requireNavigableViewPath('foo/bar/baz'), /unknown view path/);
    });

    it('viewScreenUrlForProgramId â€” dÃ¹ng webAppId tá»« graph', () => {
        const url = viewScreenUrlForProgramId('DEMO001A');
        assert.ok(url.includes('nts.uk.fn.web'));
        assert.ok(url.includes('view/demo/001/a'));
    });

    it('ROUTING_BUILD_MODULES â€” khá»›p catalog sync', () => {
        const modules = ROUTING_BUILD_MODULES.map((m) => `${m.webAppId}/${m.modulePath}`).sort();
        // com/at Ä‘Ã£ gá»™p vÃ o fn (2026-07-27) â€” toÃ n bá»™ 58 module hiá»‡n Ä‘á»u webAppId=fn.
        // (64 â†’ 58 sau khi xÃ³a 19 mÃ n cÅ© frp/001{a,b,c},frs/001a,frs/002{a,b,c},frs/003{a,b},
        // frs/004a,fst/001a,fst/002a,fst/003{a,b},fst/004{a,b},fse/001{a,b},fse/002a â€”
        // 6 module fully xÃ³a: frp/001, frs/002, frs/003, fse/001, fst/003, fst/004.)
        assert.deepEqual(modules, [
            'fn/apar/001',
            'fn/apar/002',
            'fn/apar/101',
            'fn/cf/001',
            'fn/cf/002',
            'fn/cf/003',
            'fn/cf/004',
            'fn/cf/101',
            'fn/cf/102',
            'fn/cf/103',
            'fn/cfo/001',
            'fn/cfo/002',
            'fn/cfo/003',
            'fn/cfo/004',
            'fn/cfo/005',
            'fn/cfo/006',
            'fn/cfo/007',
            'fn/cfo/008',
            'fn/cfo/009',
            'fn/cfo/101',
            'fn/cfo/102',
            'fn/cfo/103',
            'fn/cfo/104',
            'fn/data/001',
            'fn/data/002',
            'fn/data/003',
            'fn/data/004',
            'fn/data/005',
            'fn/data/006',
            'fn/data/101',
            'fn/data/102',
            'fn/data/103',
            'fn/demo/001',
            'fn/ffr/001',
            'fn/ffr/003',
            'fn/form/001',
            'fn/form/002',
            'fn/form/101',
            'fn/form/102',
            'fn/fov/001',
            'fn/frp/002',
            'fn/frp/003',
            'fn/frs/001',
            'fn/frs/004',
            'fn/fse/002',
            'fn/fst/001',
            'fn/fst/002',
            'fn/func/001',
            'fn/gov/001',
            'fn/hbm/001',
            'fn/home/001',
            'fn/siif/001',
            'fn/sys/101',
            'fn/sys/102',
            'fn/sys/103',
            'fn/sys/104',
            'fn/sys/105',
            'fn/sys/106',
        ]);
    });
});
