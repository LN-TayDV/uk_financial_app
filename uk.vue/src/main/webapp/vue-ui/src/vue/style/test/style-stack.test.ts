import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    SHIM_REGISTRY,
    STYLE_BUNDLE_ORDER,
    STYLE_CASCADE_ORDER,
    STYLE_L4_POLICY,
    STYLE_LAYERS,
    STYLE_TIERS,
} from '../style-stack';

describe('style-stack  Ecây CSS rềE�Elá', () => {
    it('STYLE_CASCADE_ORDER  EL3 sau L2, L4 cuối runtime', () => {
        const l2 = STYLE_CASCADE_ORDER.indexOf('l2-theme');
        const l3 = STYLE_CASCADE_ORDER.indexOf('l3-overrides');
        const l4 = STYLE_CASCADE_ORDER.indexOf('l4-post-base-inline');
        assert.ok(l2 >= 0 && l3 > l2, 'l3-overrides phải sau l2-theme');
        assert.ok(l4 > l3, 'l4 phải sau l3 trong cascade logic');
    });

    it('STYLE_BUNDLE_ORDER  EL3 sau L2, không có L4', () => {
        const l2 = STYLE_BUNDLE_ORDER.indexOf('l2-theme');
        const l3 = STYLE_BUNDLE_ORDER.indexOf('l3-overrides');
        assert.ok(l3 > l2);
        assert.ok(!STYLE_BUNDLE_ORDER.includes('l4-post-base-inline' as never));
    });

    it('STYLE_TIERS  Etgrid nằm ngoài Tier 3 detail', () => {
        assert.ok(STYLE_TIERS.detail.excludes.includes('tgrid/'));
        assert.match(STYLE_TIERS.base.rule, /uk-vue-app/);
        assert.match(STYLE_TIERS.app.rule, /geometry/i);
    });

    it('STYLE_L4_POLICY  Ecấm shell geometry', () => {
        for (const forbidden of STYLE_L4_POLICY.forbidden) {
            assert.ok(forbidden.length > 0);
        }
        assert.ok(STYLE_L4_POLICY.allowed.some((x) => x.includes('L0') || x.includes('#fff')));
    });

    it('SHIM_REGISTRY  Eframe-shim là thân cây geometry', () => {
        assert.ok(SHIM_REGISTRY.includes('frame-shim'));
        assert.ok(SHIM_REGISTRY.includes('shell-shim'));
    });

    it('STYLE_L4_POLICY  Epg-area layout thuộc L1 ui-header', () => {
        assert.ok(STYLE_L4_POLICY.forbidden.includes('pg-area layout'));
        assert.ok(STYLE_TIERS.base.sources.some((s) => s.includes('layout/')));
    });

    it('L1-layouts  Eui-screen-error-popup SCSS', () => {
        const layer = STYLE_CASCADE_ORDER.map((id) =>
            STYLE_LAYERS.find((l) => l.id === id),
        ).find((l) => l?.id === 'l1-layouts');
        assert.ok(layer?.sources.some((s) => s.includes('ui-screen-error-popup.layout.scss')));
    });
});
