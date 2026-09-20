import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {describe, it} from 'node:test';

const runtimeRoot = path.join(__dirname, '..');
const appPageLayoutVue = path.join(runtimeRoot, 'src/layout/AppPageLayout.vue');
const fmtTs = path.join(runtimeRoot, 'src/format/fmt.ts');
const shellDialogVue = path.join(runtimeRoot, 'src/dialog/AppShellDialog.vue');
const registerTs = path.join(runtimeRoot, 'src/layout/register-screen-layouts.ts');

describe('AppPageLayout.vue â€” PROMPT 3 additive shell', () => {
    const src = fs.readFileSync(appPageLayoutVue, 'utf8');

    it('giá»¯ Teleport #functions-area .button-group + fallback footer', () => {
        assert.match(src, /#functions-area \.button-group/);
        assert.match(src, /app-form-layout__actions/);
        assert.match(src, /teleportToFunctionsArea/);
    });

    it('cÃ³ slots alert / actions + tabs + layout presets', () => {
        assert.match(src, /\$slots\.alert/);
        assert.match(src, /\$slots\.actions/);
        assert.match(src, /uk-app-page-tabs/);
        assert.match(src, /master-detail/);
        assert.match(src, /table-chart/);
        assert.match(src, /wizard/);
        assert.match(src, /defineModel<string>\('tab'/);
    });

    it('default props cÅ© khÃ´ng báº¯t buá»™c layout/tabs', () => {
        assert.match(src, /maxWidth: 960/);
        assert.match(src, /scrollHost: false/);
        assert.match(src, /align: 'center'/);
    });
});

describe('fmt.ts â€” column format gate', () => {
    it('export fmt* + ensureGridColumnFormats', () => {
        const src = fs.readFileSync(fmtTs, 'utf8');
        assert.match(src, /export function fmtNum/);
        assert.match(src, /export function fmtMoney/);
        assert.match(src, /export function fmtPct/);
        assert.match(src, /export function fmtRatio/);
        assert.match(src, /export function ensureGridColumnFormats/);
    });
});

describe('screen-runtime/index.ts â€” public surface re-exports', () => {
    const barrel = path.join(runtimeRoot, 'index.ts');

    it('re-exports fmtMoney (vÃ  fmt*) tá»« ./src/format/fmt', () => {
        const src = fs.readFileSync(barrel, 'utf8');
        assert.match(src, /from\s+['"]\.\/src\/format\/fmt['"]/);
        assert.match(src, /\bfmtMoney\b/);
        assert.match(src, /\bfmtNum\b/);
        assert.match(src, /\bfmtPct\b/);
        assert.match(src, /\bfmtRatio\b/);
    });

    it('re-exports useFitFormLabelWidth + business-code helpers', () => {
        const src = fs.readFileSync(barrel, 'utf8');
        assert.match(src, /\buseFitFormLabelWidth\b/);
        assert.match(src, /\bnewEntityId\b/);
        assert.match(src, /\bnextBusinessCode\b/);
    });
});

describe('AppShellDialog + register', () => {
    it('dialog cÃ³ title | content | #actions footer', () => {
        const src = fs.readFileSync(shellDialogVue, 'utf8');
        assert.match(src, /\$slots\.actions/);
        assert.match(src, /#footer/);
        assert.match(src, /NtsDialog/);
        assert.match(src, /min-width: 100px/);
    });

    it('Ä‘Äƒng kÃ½ app-shell-dialog', () => {
        const src = fs.readFileSync(registerTs, 'utf8');
        assert.match(src, /AppShellDialog/);
        assert.match(src, /'app-shell-dialog'/);
    });
});
