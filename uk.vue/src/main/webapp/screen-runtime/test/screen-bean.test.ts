import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {clearScreenBeanRegistry, screenBeanRegistry} from '../src/mvvm/registration/screen-bean.registry';
import {resolveBeanScreenId} from '../src/mvvm/registration/resolve-bean-screen-id';
import type {ScreenViewConstructor} from '../src/mvvm/registration/screen-bean.types';

class Demo001A {}
class Ffr001B {}

describe('resolveBeanScreenId', () => {
    it('Æ°u tiÃªn screenId khai bÃ¡o trong @Bean', () => {
        assert.equal(
            resolveBeanScreenId({ path: 'ffr/001/a', screenId: 'CUSTOM_ID' }),
            'CUSTOM_ID',
        );
    });

    it('path cÃ³ trong routing catalog â€” láº¥y screenId tá»« sync', () => {
        assert.equal(resolveBeanScreenId({ path: 'ffr/001/a' }), 'FFR001_A');
    });

    it('path khÃ´ng cÃ³ trong catalog â€” throw (khÃ´ng suy runtime)', () => {
        assert.throws(
            () => resolveBeanScreenId({ path: 'foo/bar/baz' }),
            /routing catalog/,
        );
    });
});

describe('screenBeanRegistry', () => {
    beforeEach(() => {
        clearScreenBeanRegistry();
    });

    it('register / getByPath â€” path æ­£è¦åŒ–', () => {
        screenBeanRegistry.register(Demo001A as ScreenViewConstructor, {
            path: 'demo/001/a',
            registerOnly: true,
        });
        assert.ok(screenBeanRegistry.has('demo/001/a'));
        assert.ok(screenBeanRegistry.getByPath('view/demo/001/a'));
        assert.equal(screenBeanRegistry.getByClass(Demo001A as ScreenViewConstructor)?.path, 'demo/001/a');
    });

    it('list â€” path æ˜‡é †', () => {
        screenBeanRegistry.register(Ffr001B as ScreenViewConstructor, {path: 'ffr/001/b'});
        screenBeanRegistry.register(Demo001A as ScreenViewConstructor, {path: 'demo/001/a'});
        const paths = screenBeanRegistry.list().map((r) => r.path);
        assert.deepEqual(paths, ['demo/001/a', 'ffr/001/b']);
    });

    it('clear â€” ç©ºã«ãªã‚‹', () => {
        screenBeanRegistry.register(Demo001A as ScreenViewConstructor, {path: 'demo/001/a'});
        clearScreenBeanRegistry();
        assert.equal(screenBeanRegistry.list().length, 0);
    });
});
