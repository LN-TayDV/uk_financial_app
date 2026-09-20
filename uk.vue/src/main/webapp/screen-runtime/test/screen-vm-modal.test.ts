import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';

import { clearScreenBeanRegistry, screenBeanRegistry } from '../src/mvvm/registration/screen-bean.registry';
import type { ScreenViewConstructor } from '../src/mvvm/registration/screen-bean.types';
import {
    clearScreenVmRegistry,
    createScreenVm,
    getModel,
    recreateScreenVm,
    releaseScreenVmByPath,
} from '../src/mvvm/view-model/screen-vm-registry';
import { prepareModalScreenVm, releaseModalScreenVm } from '../src/mvvm/view-model/prepare-modal-screen-vm';

class ModalB {
    marker = 0;
    init() {}
    mount() {}
    destroy() {}
}

class MainA {
    init() {}
    mount() {}
    destroy() {}
}

describe('modal screen VM â€” recreate / release', () => {
    beforeEach(() => {
        clearScreenBeanRegistry();
        clearScreenVmRegistry();
    });

    it('recreateScreenVm â€” instance má»›i má»—i láº§n prepare', () => {
        screenBeanRegistry.register(ModalB as ScreenViewConstructor, {
            path: 'ffr/001/b',
            registerOnly: true,
            screenId: 'FFR001_B',
        });
        createScreenVm(ModalB as ScreenViewConstructor, {
            path: 'ffr/001/b',
            registerOnly: true,
            screenId: 'FFR001_B',
        });

        prepareModalScreenVm('ffr/001/b');
        const first = getModel('FFR001_B') as ModalB;
        first.marker = 1;

        prepareModalScreenVm('ffr/001/b');
        const second = getModel('FFR001_B') as ModalB;
        assert.notEqual(first, second);
        assert.equal(second.marker, 0);

        releaseModalScreenVm('ffr/001/b');
        assert.throws(() => getModel('FFR001_B'), /not registered/);
    });

    it('releaseScreenVmByPath â€” xÃ³a registry vÃ  WeakMap', () => {
        screenBeanRegistry.register(ModalB as ScreenViewConstructor, {
            path: 'ffr/001/b',
            registerOnly: true,
            screenId: 'FFR001_B',
        });
        const options = { path: 'ffr/001/b', registerOnly: true, screenId: 'FFR001_B' };
        recreateScreenVm(ModalB as ScreenViewConstructor, options);
        const first = getModel('FFR001_B') as ModalB;

        releaseScreenVmByPath('ffr/001/b');
        assert.throws(() => getModel('FFR001_B'), /not registered/);

        recreateScreenVm(ModalB as ScreenViewConstructor, options);
        const second = getModel('FFR001_B') as ModalB;
        assert.notEqual(first, second);
    });

    it('releaseScreenVmByPath â€” bá» qua main screen', () => {
        screenBeanRegistry.register(MainA as ScreenViewConstructor, {
            path: 'demo/001/a',
            screenId: 'DEMO001_A',
        });
        createScreenVm(MainA as ScreenViewConstructor, {
            path: 'demo/001/a',
            screenId: 'DEMO001_A',
        });

        releaseScreenVmByPath('demo/001/a');
        assert.ok(getModel('DEMO001_A'));
    });

    it('recreateScreenVm â€” direct API', () => {
        const options = { path: 'ffr/001/b', registerOnly: true, screenId: 'FFR001_B' };
        screenBeanRegistry.register(ModalB as ScreenViewConstructor, options);
        const a = recreateScreenVm(ModalB as ScreenViewConstructor, options);
        const b = recreateScreenVm(ModalB as ScreenViewConstructor, options);
        assert.notEqual(a, b);
    });
});
