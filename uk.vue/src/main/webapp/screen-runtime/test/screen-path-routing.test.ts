import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
    registerInAppViewPathNavigator,
    resetInAppViewPathNavigatorForTests,
} from '../src/navigation/view-path-navigate';
import {
    navigateToViewPath,
    viewPathFromScreenHref,
} from '../src/url/screen-path-routing';

describe('view-path navigation', () => {
    it('viewPathFromScreenHref â€” legacy pathname khÃ´ng cÃ³ nts.uk.*.web', () => {
        assert.equal(viewPathFromScreenHref('/fn/web/view/demo/001/a'), 'demo/001/a');
    });

    it('navigateToViewPath â€” cÃ¹ng fn â†’ in-app navigator', () => {
        let called: string | null = null;
        registerInAppViewPathNavigator((path) => {
            called = path;
        });

        const g = globalThis as typeof globalThis & { window?: Window };
        const prevWindow = g.window;
        g.window = {
            location: {
                origin: 'http://localhost',
                href: 'http://localhost/nts.uk.fn.web/view/ffr/003/a/',
                pathname: '/nts.uk.fn.web/view/ffr/003/a/',
                port: '',
                assign: () => {},
            },
        } as unknown as Window;

        try {
            navigateToViewPath('ffr/001/a');
            assert.equal(called, 'ffr/001/a');
        } finally {
            g.window = prevWindow;
            resetInAppViewPathNavigatorForTests();
        }
    });

    it('navigateToViewPath â€” com â†’ fn â†’ navigateToApp', () => {
        let called: string | null = null;
        registerInAppViewPathNavigator((path) => {
            called = path;
        });

        let assignedHref = '';
        const storage = { removeItem: () => {} };
        const g = globalThis as typeof globalThis & {
            window?: Window;
            sessionStorage?: typeof storage;
        };
        const prevWindow = g.window;
        const prevStorage = g.sessionStorage;
        const location = {
            origin: 'http://localhost',
            href: 'http://localhost/nts.uk.com.web/view/demo/001/a/',
            pathname: '/nts.uk.com.web/view/demo/001/a/',
            port: '',
            protocol: 'http:',
            hostname: 'localhost',
            assign: () => {},
            get href() {
                return assignedHref || 'http://localhost/nts.uk.com.web/view/demo/001/a/';
            },
            set href(value: string) {
                assignedHref = value;
            },
        };
        g.window = { location } as unknown as Window;
        g.sessionStorage = storage;

        try {
            navigateToViewPath('ffr/001/a');
            assert.equal(called, null);
            assert.ok(assignedHref.includes('nts.uk.fn.web'));
            assert.ok(assignedHref.includes('view/ffr/001/a'));
        } finally {
            g.window = prevWindow;
            g.sessionStorage = prevStorage;
            resetInAppViewPathNavigatorForTests();
        }
    });

    it('navigateToViewPath â€” tá»« chá»‘i path khÃ´ng cÃ³ trong ROUTING_GRAPH', () => {
        const g = globalThis as typeof globalThis & { window?: Window };
        const prevWindow = g.window;
        g.window = {
            location: {
                origin: 'http://localhost',
                href: 'http://localhost/nts.uk.fn.web/view/demo/001/a/',
                pathname: '/nts.uk.fn.web/view/demo/001/a/',
                assign: () => {},
            },
        } as unknown as Window;

        const warn = console.warn;
        const warnings: unknown[] = [];
        console.warn = (...args: unknown[]) => {
            warnings.push(args[0]);
        };

        try {
            navigateToViewPath('foo/bar/baz');
            assert.ok(String(warnings[0]).includes('unknown view path'));
        } finally {
            console.warn = warn;
            g.window = prevWindow;
            resetInAppViewPathNavigatorForTests();
        }
    });
});
