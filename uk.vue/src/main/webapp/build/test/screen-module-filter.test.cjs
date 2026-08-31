// @ts-check
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {
    parseScreenModuleFilterEnv,
    filterModuleRefs,
} = require('../cli/lib/screen-module-filter.cjs');

test('parseScreenModuleFilterEnv — single module', () => {
    process.env.UK_SCREEN_MODULE = 'ffr/001';
    delete process.env.UK_SCREEN_MODULES;
    assert.deepEqual(parseScreenModuleFilterEnv(), ['ffr/001']);
    delete process.env.UK_SCREEN_MODULE;
});

test('parseScreenModuleFilterEnv — multiple modules', () => {
    delete process.env.UK_SCREEN_MODULE;
    process.env.UK_SCREEN_MODULES = 'ffr/001,demo/001';
    assert.deepEqual(parseScreenModuleFilterEnv(), ['ffr/001', 'demo/001']);
    delete process.env.UK_SCREEN_MODULES;
});

test('filterModuleRefs — match subset', () => {
    const refs = [
        { webAppId: 'fn', modulePath: 'ffr/001', webappRoot: '/a' },
        { webAppId: 'fn', modulePath: 'ffr/003', webappRoot: '/a' },
    ];
    const filtered = filterModuleRefs(refs, ['ffr/001']);
    assert.equal(filtered.length, 1);
    assert.equal(filtered[0].modulePath, 'ffr/001');
});

test('filterModuleRefs — empty filter keeps all', () => {
    const refs = [{ webAppId: 'com', modulePath: 'demo/001', webappRoot: '/b' }];
    assert.equal(filterModuleRefs(refs, null).length, 1);
});
