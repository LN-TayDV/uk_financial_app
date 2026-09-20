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

describe('style-stack â€EcÃ¢y CSS rá»Eï¿½ElÃ¡', () => {
    it('STYLE_CASCADE_ORDER â€EL3 sau L2, L4 cuá»‘i runtime', () => {
        const l2 = STYLE_CASCADE_ORDER.indexOf('l2-theme');
        const l3 = STYLE_CASCADE_ORDER.indexOf('l3-overrides');
        const l4 = STYLE_CASCADE_ORDER.indexOf('l4-post-base-inline');
        assert.ok(l2 >= 0 && l3 > l2, 'l3-overrides pháº£i sau l2-theme');
        assert.ok(l4 > l3, 'l4 pháº£i sau l3 trong cascade logic');
    });

    it('STYLE_BUNDLE_ORDER â€EL3 sau L2, khÃ´ng cÃ³ L4', () => {
        const l2 = STYLE_BUNDLE_ORDER.indexOf('l2-theme');
        const l3 = STYLE_BUNDLE_ORDER.indexOf('l3-overrides');
        assert.ok(l3 > l2);
        assert.ok(!STYLE_BUNDLE_ORDER.includes('l4-post-base-inline' as never));
    });

    it('STYLE_TIERS â€Etgrid náº±m ngoÃ i Tier 3 detail', () => {
        assert.ok(STYLE_TIERS.detail.excludes.includes('tgrid/'));
        assert.match(STYLE_TIERS.base.rule, /uk-vue-app/);
        assert.match(STYLE_TIERS.app.rule, /geometry/i);
    });

    it('STYLE_L4_POLICY â€Ecáº¥m shell geometry', () => {
        for (const forbidden of STYLE_L4_POLICY.forbidden) {
            assert.ok(forbidden.length > 0);
        }
        assert.ok(STYLE_L4_POLICY.allowed.some((x) => x.includes('L0') || x.includes('#fff')));
    });

    it('SHIM_REGISTRY â€Eframe-shim lÃ  thÃ¢n cÃ¢y geometry', () => {
        assert.ok(SHIM_REGISTRY.includes('frame-shim'));
        assert.ok(SHIM_REGISTRY.includes('shell-shim'));
    });

    it('STYLE_L4_POLICY â€Epg-area layout thuá»™c L1 ui-header', () => {
        assert.ok(STYLE_L4_POLICY.forbidden.includes('pg-area layout'));
        assert.ok(STYLE_TIERS.base.sources.some((s) => s.includes('layout/')));
    });

    it('L1-layouts â€Eui-screen-error-popup SCSS', () => {
        const layer = STYLE_CASCADE_ORDER.map((id) =>
            STYLE_LAYERS.find((l) => l.id === id),
        ).find((l) => l?.id === 'l1-layouts');
        assert.ok(layer?.sources.some((s) => s.includes('ui-screen-error-popup.layout.scss')));
    });
});
