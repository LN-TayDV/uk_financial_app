// @ts-check
const assert = require('node:assert/strict');
const { describe, it } = require('node:test');

const {
    transformVmI18n,
    hasHeavyNtsUkImport,
    screenBeanClassName,
    createProdScreenEntrySource,
    createModalScreenEntrySource,
    createImportMapJson,
} = require('../cli/lib/screen-prod-esbuild.cjs');

describe('screen-prod-esbuild', () => {
    it('screenBeanClassName', () => {
        assert.equal(screenBeanClassName('demo/001', 'a'), 'Demo001A');
        assert.equal(screenBeanClassName('ffr/001', 'b'), 'Ffr001B');
    });

    it('createProdScreenEntrySource', () => {
        const src = createProdScreenEntrySource('demo/001', 'a');
        assert.match(src, /import \{ Demo001A \}/);
        assert.match(src, /mountBean\(Demo001A, Index\)/);
        assert.match(src, /demo001\.a\.vm\.ts/);
    });

    it('createModalScreenEntrySource', () => {
        const src = createModalScreenEntrySource('demo/001', 'm');
        assert.match(src, /demo001\.m\.vm\.ts/);
        assert.match(src, /export default Index/);
        assert.doesNotMatch(src, /mountBean/);
    });

    it('createImportMapJson — required keys', () => {
        const map = createImportMapJson();
        assert.ok(map.imports['vue']);
        assert.ok(map.imports['@common/screen']);
        assert.ok(map.imports['nts.uk.vue.web']);
    });

    it('hasHeavyNtsUkImport — i18n only → light', () => {
        const code = `import { i18n, getMessage } from 'nts.uk.vue.web';`;
        assert.equal(hasHeavyNtsUkImport(code), false);
    });

    it('hasHeavyNtsUkImport — errors → heavy', () => {
        const code = `import { errors } from 'nts.uk.vue.web';`;
        assert.equal(hasHeavyNtsUkImport(code), true);
    });

    it('hasHeavyNtsUkImport — namespace import → heavy', () => {
        const code = `import * as uk from 'nts.uk.vue.web';`;
        assert.equal(hasHeavyNtsUkImport(code), true);
    });

    it('transformVmI18n — slot text', () => {
        const input = `<template><span>前i18n('Com_Save')後</span></template>`;
        const out = transformVmI18n(input);
        assert.match(out, /\{\{\s*i18n\('Com_Save'\)\s*\}\}/);
    });

    it('transformVmI18n — attribute', () => {
        const input = `<template><button text="i18n('Com_Close')"/></template>`;
        const out = transformVmI18n(input);
        assert.match(out, /:text="i18n\('Com_Close'\)"/);
    });

    it('transformVmI18n — adds i18n import in script setup', () => {
        const input = `<template><span>{{ i18n('X') }}</span></template>
<script setup lang="ts">
const x = 1;
</script>`;
        const out = transformVmI18n(input);
        assert.match(out, /import \{ i18n \} from 'nts\.uk\.vue\.web'/);
    });
});
