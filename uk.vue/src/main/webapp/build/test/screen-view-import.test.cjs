// @ts-check
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
    injectScreenViewImports,
    injectSetupViewCall,
    isScreenIndexVue,
} = require('../plugins/screen-view-import.cjs');

describe('screen-view-import', () => {
    it('isScreenIndexVue — view/.../index.vue only', () => {
        assert.equal(isScreenIndexVue('view/ffr/001/a/index.vue'), true);
        assert.equal(isScreenIndexVue('view/ffr/001/a/foo.vue'), false);
    });

    it('injectSetupViewCall — sau getModel', () => {
        const src = `<script setup lang="ts">\nconst vm = getModel('FFR001_A');\n</script>`;
        const out = injectSetupViewCall(src);
        assert.match(out, /const vm = getModel\('FFR001_A'\);\nvm\.setupView\(\);/);
    });

    it('injectSetupViewCall — bỏ qua khi đã có setupView', () => {
        const src = `const vm = getModel('X');\nvm.setupView();`;
        assert.equal(injectSetupViewCall(src), src);
    });

    it('injectScreenViewImports — import + setupView', () => {
        const src = `<script setup lang="ts">
const vm = getModel('DEMO001_A');
</script>
<template><div /></template>`;
        const out = injectScreenViewImports(
            src,
            'view/demo/001/a/index.vue',
        );
        assert.match(out, /import \{ getModel \} from '@common\/screen';/);
        assert.match(out, /vm\.setupView\(\);/);
    });
});
