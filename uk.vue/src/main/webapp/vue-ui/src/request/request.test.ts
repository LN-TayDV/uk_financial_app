/**
 * Unit test module request
 */
import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';

import {
    IS_FROM_MENU,
    DEFAULT_WEB_APP_ID,
    location,
    Locator,
    WEB_APP_NAME,
    buildWebApiUrl,
} from './locator';
import {QueryString} from './query-string';
import {getConstraintFromContext} from '../view-context';
import {installSessionStorageMock, resetViewContext} from '../test/test-harness';
import {resetPlatformSessionCache} from '../resource/platform-session-cache';

describe('Locator', () => {
    it('serialize — URL kèm query', () => {
        const loc = new Locator('/app/page?x=1');
        assert.equal(loc.rawUrl, '/app/page');
        assert.equal(loc.serialize(), '/app/page?x=1');
    });

    it('mergeRelativePath', () => {
        const loc = new Locator('http://host/app/root/page');
        const merged = loc.mergeRelativePath('../api/list');
        assert.ok(merged.rawUrl.includes('/app/root/api/list') || merged.rawUrl.includes('/app/api/list'));
    });

    it('isTimeoutPage', () => {
        assert.equal(new Locator('/sessiontimeout').isTimeoutPage(), true);
        assert.equal(new Locator('/home').isTimeoutPage(), false);
    });
});

describe('location', () => {
    beforeEach(() => {
        const g = globalThis as any;
        g.window = g.window ?? g;
        g.window.location = {
            href: 'http://localhost/nts.uk.fn.web/',
            pathname: '/nts.uk.fn.web/',
            origin: 'http://localhost',
        };
        g.window.__viewContext = {rootPath: '/fn/'};
        try {
            localStorage.removeItem(IS_FROM_MENU);
        } catch {
            /* private mode */
        }
    });

    it('current — là Locator', () => {
        assert.ok(location.current instanceof Locator);
    });

    it('isHcWeb — false (ứng dụng fn)', () => {
        assert.equal(location.isHcWeb(), false);
    });

    it('WEB_APP_NAME có fn', () => {
        assert.equal(WEB_APP_NAME.fn, 'nts.uk.fn.web');
    });

    it('currentAppId — fn view URL', () => {
        (globalThis as any).window.location = {
            href: 'http://localhost:8085/nts.uk.fn.web/view/ffr/001/a/',
            pathname: '/nts.uk.fn.web/view/ffr/001/a/',
            origin: 'http://localhost:8085',
        };
        assert.equal(location.currentAppId, 'fn');
    });

    it('buildWebApiUrl — fallback fn khi không detect được app', () => {
        (globalThis as any).window.location = {
            href: 'http://localhost:8085/view/ffr/001/a/',
            pathname: '/view/ffr/001/a/',
            origin: 'http://localhost:8085',
        };
        assert.equal(
            buildWebApiUrl('constraint/getlist'),
            'http://localhost:8085/nts.uk.fn.web/webapi/constraint/getlist',
        );
        assert.equal(DEFAULT_WEB_APP_ID, 'fn');
    });
});

describe('QueryString', () => {
    it('parseUrl', () => {
        const qs = QueryString.parseUrl('/path?a=1&b=2');
        assert.equal(qs.get('a'), '1');
        assert.equal(qs.get('b'), '2');
        assert.equal(qs.count(), 2);
    });

    it('build / set / remove', () => {
        const qs = QueryString.build({x: 1, y: 'z'});
        qs.set('z', null);
        assert.equal(qs.get('z'), '');
        qs.remove('x');
        assert.equal(qs.hasItems(), true);
        assert.equal(qs.serialize(), 'y=z&z=');
    });

    it('mergeFrom', () => {
        const a = QueryString.build({a: '1'});
        const b = QueryString.build({b: '2'});
        a.mergeFrom(b);
        assert.equal(a.get('b'), '2');
    });
});

type FetchHandler = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

let fetchHandler: FetchHandler | null = null;
let originalFetch: typeof fetch;

function installFetchMock(): void {
    originalFetch = globalThis.fetch;
    globalThis.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
        if (!fetchHandler) {
            return Promise.reject(new Error('fetch mock not set'));
        }
        return fetchHandler(input, init);
    }) as typeof fetch;
}

function installMinimalWindow(): void {
    const g = globalThis as Record<string, unknown>;
    const w = (g.window ?? g) as Record<string, unknown>;
    g.window = w;
    w.location = {
        href: 'http://localhost/nts.uk.fn.web/',
        pathname: '/nts.uk.fn.web/',
        origin: 'http://localhost',
    };
    w.__viewContext = {rootPath: '/fn/'};
}

describe('loadPrimitiveConstraints', () => {
    beforeEach(() => {
        resetViewContext();
        resetPlatformSessionCache();
        installSessionStorageMock();
        installMinimalWindow();
        installFetchMock();
    });

    afterEach(() => {
        globalThis.fetch = originalFetch;
        fetchHandler = null;
        resetViewContext();
    });

    it('FQCN list — gọi API và writeConstraints', async () => {
        const {loadPrimitiveConstraints} = await import('./load-primitive-constraints');

        fetchHandler = async (_input, init) => {
            const body = JSON.parse(String(init?.body ?? '[]')) as string[];
            assert.deepEqual(body, ['application.domain.primitive.RetirementAge']);
            return new Response(
                JSON.stringify([
                    {
                        itemCode: 'application.domain.primitive.RetirementAge',
                        simpleName: 'RetirementAge',
                        valueType: 'Integer',
                        min: 0,
                        max: 99,
                        messageId: 'Msg_88888',
                    },
                ]),
                {status: 200, headers: {'content-type': 'application/json'}},
            );
        };

        const list = await loadPrimitiveConstraints(['application.domain.primitive.RetirementAge']);

        assert.equal(list.length, 1);
        assert.equal(getConstraintFromContext('RetirementAge')?.max, 99);
        assert.equal(getConstraintFromContext('RetirementAge')?.messageId, 'Msg_88888');
    });

    it('SimpleName — bỏ qua, không gọi API', async () => {
        const {loadPrimitiveConstraints} = await import('./load-primitive-constraints');
        let called = false;

        fetchHandler = async () => {
            called = true;
            return new Response('[]', {status: 200, headers: {'content-type': 'application/json'}});
        };

        const list = await loadPrimitiveConstraints(['RetirementAge']);

        assert.deepEqual(list, []);
        assert.equal(called, false);
    });

    it('empty list — không gọi API', async () => {
        const {loadPrimitiveConstraints} = await import('./load-primitive-constraints');
        let called = false;

        fetchHandler = async () => {
            called = true;
            return new Response('[]', {status: 200});
        };

        await loadPrimitiveConstraints([]);
        assert.equal(called, false);
    });

    it('response không phải array — []', async () => {
        const {loadPrimitiveConstraints} = await import('./load-primitive-constraints');

        fetchHandler = async () =>
            new Response(JSON.stringify({error: 'x'}), {
                status: 200,
                headers: {'content-type': 'application/json'},
            });

        const list = await loadPrimitiveConstraints(['application.domain.primitive.Year']);
        assert.deepEqual(list, []);
    });

    it('FQCN đã cache — không gọi API', async () => {
        const {loadPrimitiveConstraints, resetPrimitiveConstraintsLoadState} = await import(
            './load-primitive-constraints'
            );
        const {persistConstraintsToSessionCache, resetPlatformSessionCache: resetCache} = await import(
            '../resource/platform-session-cache'
            );

        resetCache();
        resetPrimitiveConstraintsLoadState();

        persistConstraintsToSessionCache([
            {
                itemCode: 'application.domain.primitive.RetirementAge',
                simpleName: 'RetirementAge',
                valueType: 'Integer',
                max: 99,
            },
        ]);

        let called = false;
        fetchHandler = async () => {
            called = true;
            return new Response('[]', {status: 200, headers: {'content-type': 'application/json'}});
        };

        const list = await loadPrimitiveConstraints(['application.domain.primitive.RetirementAge']);

        assert.equal(list.length, 1);
        assert.equal(getConstraintFromContext('RetirementAge')?.max, 99);
        assert.equal(called, false);

        resetCache();
        resetPrimitiveConstraintsLoadState();
    });
});
