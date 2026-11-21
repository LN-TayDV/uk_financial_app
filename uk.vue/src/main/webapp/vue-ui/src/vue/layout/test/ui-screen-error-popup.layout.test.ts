import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join} from 'node:path';
import {describe, it} from 'node:test';

import {uiSrcRoot} from '../../../test/test-harness';
import {STYLE_CASCADE_ORDER} from '../../style/style-stack';

const UI_SRC = uiSrcRoot();

function resolvePath(...candidates: string[]): string {
    for (const candidate of candidates) {
        if (fs.existsSync(candidate)) {
            return candidate;
        }
    }
    throw new Error(`Path not found: ${candidates.join(' | ')}`);
}

const layoutScss = join(UI_SRC, 'vue/layout/ui-screen-error-popup.layout.scss');
const pillScss = join(UI_SRC, 'vue/style/shared/_error-button-pill.scss');
const indexScss = join(UI_SRC, 'vue/style/index.scss');
const styleStackTs = join(UI_SRC, 'vue/style/style-stack.ts');
const registryTs = join(UI_SRC, 'vue/components/registry.ts');

function readLayoutScss(): string {
    return fs.readFileSync(layoutScss, 'utf8');
}

describe('ui-screen-error-popup â€” layout CSS', () => {
    it('SCSS â€” fixed, left 50px, vá»‹ trÃ­ dÆ°á»›i pg-area', () => {
        const css = readLayoutScss();
        assert.match(css, /position:\s*fixed/);
        assert.match(css, /left:\s*50px/);
        assert.match(css, /\.with-pg-area[\s\S]*uk_header_pg_area_height/);
    });

    it('SCSS â€” pill chrome dÃ¹ng chung feedback-shim', () => {
        const feedbackShim = join(UI_SRC, 'vue/style/shims/feedback-shim.scss');
        const css = fs.readFileSync(feedbackShim, 'utf8');
        assert.match(css, /error-button-pill-host/);
        const pill = fs.readFileSync(pillScss, 'utf8');
        assert.match(pill, /linear-gradient/);
        assert.match(pill, /color:\s*#fff/);
        assert.match(pill, /border-radius:[\s\S]*hr-radius-pill/);
    });

    it('index.scss â€” gá»“m popup layout trọng bundle', () => {
        const index = fs.readFileSync(indexScss, 'utf8');
        assert.match(index, /ui-screen-error-popup\.layout\.scss/);
    });

    it('style-stack L1-layouts â€” Ä‘Äƒng kÃ½ popup SCSS', () => {
        const stack = fs.readFileSync(styleStackTs, 'utf8');
        assert.match(stack, /ui-screen-error-popup\.layout\.scss/);
        assert.ok(STYLE_CASCADE_ORDER.includes('l1-layouts'));
    });
});

describe('ui-screen-error-popup â€” component registry', () => {
    it('tag ui-screen-error-popup Ä‘Ã£ Ä‘Äƒng kÃ½', () => {
        const registry = fs.readFileSync(registryTs, 'utf8');
        assert.match(registry, /tags:\s*\['ui-screen-error-popup'\]/);
        assert.match(registry, /exportName:\s*'UiScreenErrorPopup'/);
    });
});
