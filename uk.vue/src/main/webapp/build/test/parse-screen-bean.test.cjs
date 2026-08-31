// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const { parseBeanScreen, screenIdFromPathJs } = require('../codegen/parse-screen-bean.cjs');

describe('parse-screen-bean', () => {
    it('screenIdFromPathJs — moduleKey_SCREEN', () => {
        assert.equal(screenIdFromPathJs('demo/001/a'), 'DEMO001_A');
        assert.equal(screenIdFromPathJs('ffr/001/b'), 'FFR001_B');
    });

    it('@Bean class — path + screenId 明示', () => {
        const code = `
@Bean({
    screenId: 'DEMO001_A',
    path: 'demo/001/a',
})
export class Demo001A extends ScreenModel {
    init() {}
}
`;
        const bean = parseBeanScreen(code);
        assert.ok(bean);
        assert.equal(bean.className, 'Demo001A');
        assert.equal(bean.screenId, 'DEMO001_A');
        assert.equal(bean.path, 'demo/001/a');
        assert.equal(bean.registerOnly, false);
    });

    it('screenId 省略 — path から導出', () => {
        const code = `
@Bean({ path: 'ffr/001/b' })
export class Ffr001B extends ScreenModel {}
`;
        const bean = parseBeanScreen(code);
        assert.ok(bean);
        assert.equal(bean.screenId, 'FFR001_B');
    });

    it('registerOnly: true を検出', () => {
        const code = `
@Bean({ path: 'sub/x/a', registerOnly: true })
export class SubXA extends ScreenModel {}
`;
        const bean = parseBeanScreen(code);
        assert.ok(bean);
        assert.equal(bean.registerOnly, true);
    });

    it('extends ScreenModal — modal 副画面', () => {
        const code = `
@Bean({ screenId: 'FFR001_B', path: 'ffr/001/b', registerOnly: true })
export class Ffr001B extends ScreenModal {}
`;
        const bean = parseBeanScreen(code);
        assert.ok(bean);
        assert.equal(bean.className, 'Ffr001B');
        assert.equal(bean.screenId, 'FFR001_B');
    });

    it('extends ScreenModal<TParams, TResult> — ジェネリック付き', () => {
        const code = `
@Bean({ screenId: 'FFR001_B', path: 'ffr/001/b', registerOnly: true })
export class Ffr001B extends ScreenModal<Ffr001BDialogParams, Ffr001BDialogResult> {}
`;
        const bean = parseBeanScreen(code);
        assert.ok(bean);
        assert.equal(bean.className, 'Ffr001B');
    });

    it('@Bean なし — null', () => {
        assert.equal(parseBeanScreen('export class X {}'), null);
    });

    it('defineScreenBean — path + registerOnly', () => {
        const { parseDefineScreenBean, parseScreenBeanEntry, screenIdFromPathJs } = require('../codegen/parse-screen-bean.cjs');
        const code = `
const x = defineScreenBean({
    path: 'demo/catalog/bean-functional',
    name: 'CatalogFunctionalBean',
    registerOnly: true,
    init() {},
    mount() {},
    destroy() {},
});
`;
        const viaDefine = parseDefineScreenBean(code);
        assert.ok(viaDefine);
        assert.equal(viaDefine.path, 'demo/catalog/bean-functional');
        assert.equal(viaDefine.registerOnly, true);
        assert.equal(viaDefine.screenId, screenIdFromPathJs('demo/catalog/bean-functional'));
        assert.ok(parseScreenBeanEntry(code));
    });
});
