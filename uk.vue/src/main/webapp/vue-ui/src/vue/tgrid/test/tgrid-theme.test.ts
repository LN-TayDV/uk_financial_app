import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {describe, it} from 'node:test';

import {uiSrcRoot} from '../../../test/test-harness';
import {getTGridThemeMetrics, TGRID_LEGACY_METRICS, TGRID_UK_APP_METRICS,} from '../theme-defaults';

const TGRID_SRC = join(uiSrcRoot(), 'vue/tgrid');
const themeDir = join(TGRID_SRC, 'theme');
const indexScss = join(uiSrcRoot(), 'vue/style/index.scss');

describe('tgrid uk-app theme', () => {
    it('theme-defaults  â€” uk-app metrics ã¯ spacing ã¨ legacy å¯¸æ³•ã«åŒæœŸ', () => {
        assert.equal(TGRID_UK_APP_METRICS.bodyRowHeight, 30);
        assert.equal(TGRID_UK_APP_METRICS.headerHeight, 40);
        assert.equal(TGRID_UK_APP_METRICS.sumHeight, 27);
        assert.equal(TGRID_UK_APP_METRICS.gridDistance, 1);
        assert.deepEqual(TGRID_UK_APP_METRICS, TGRID_LEGACY_METRICS);
    });

    it('getTGridThemeMetrics  â€” document ãªã—ï¿½E legacy', () => {
        assert.deepEqual(getTGridThemeMetrics(), TGRID_LEGACY_METRICS);
    });

    it('tgrid-uk-app.scss  â€” ä¸»è¦EUI ã‚»ã‚¯ã‚·ãƒ§ãƒ³', () => {
        const css = readFileSync(join(themeDir, 'tgrid-uk-app.scss'), 'utf8');
        assert.match(css, /html\.uk-vue-app/);
        assert.match(css, /--tg-row-height/);
        assert.match(css, /\.mgrid-paging/);
        assert.match(css, /\.mgrid-sheet-button/);
        assert.match(css, /\.mgrid-col-filter-content/);
        assert.match(css, /\.mcombo/);
        assert.match(css, /var\(--uk-app-/);
    });

    it('tgrid-uk-app.scss  â€” filter popup compact tokens', () => {
        const css = readFileSync(join(themeDir, 'tgrid-uk-app.scss'), 'utf8');
        const compact = readFileSync(join(themeDir, '_tgrid-filter-popup-compact.scss'), 'utf8');
        const spacing = readFileSync(join(themeDir, '_tgrid-spacing.scss'), 'utf8');
        assert.match(spacing, /--tg-filter-row-height:\s*30px/);
        assert.match(spacing, /--tg-filter-item-height:\s*30px/);
        assert.match(css, /tgrid-filter-popup-compact/);
        assert.match(compact, /filter-sort-item/);
        assert.match(compact, /btn-clear-current/);
    });

    it('style index  â€” tgrid theme ã‚Ehr-base-overrides å¾Œã« import', () => {
        const src = readFileSync(indexScss, 'utf8');
        assert.match(src, /tgrid\/theme\/tgrid-uk-app/);
        const themePos = src.indexOf('tgrid/theme/tgrid-uk-app');
        const hrThemePos = src.indexOf('uk-app-theme');
        const hrOverridePos = src.indexOf('hr-base-overrides');
        assert.ok(themePos > hrThemePos, 'tgrid theme must load after uk-app-theme');
        assert.ok(themePos > hrOverridePos, 'tgrid theme must load after hr-base-overrides');
    });
});
