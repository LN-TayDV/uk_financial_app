#!/usr/bin/env node
/**
 * Bulk AUDIT_ONE helper — emits docs/rebuild/_audit90_raw.json + seeds matrix.
 * Heuristic only; human FIX_ONE still required per OPEN.
 */
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../../../../../../..');
const VIEW = path.join(REPO, 'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view');
const ADR_PATH = path.join(REPO, 'docs/rebuild/html-table-adr-allowlist.json');
const ADR = new Set(
    fs.existsSync(ADR_PATH)
        ? JSON.parse(fs.readFileSync(ADR_PATH, 'utf8')).paths || []
        : [],
);

function walk(dir, out = []) {
    for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p, out);
        else if (e.name === 'index.vue') out.push(p);
    }
    return out;
}

function rel(p) {
    return path.relative(VIEW, p).replace(/\\/g, '/');
}

function dirOf(indexRel) {
    return indexRel.replace(/\/index\.vue$/, '/');
}

const CODE_RE =
    /\b(?:SET|MAIN|DATA|DEMO|FUNC|FORM|SYS|CFO|APAR|CBM|SIIF|GOV|HOME|CF)-\d{2,3}(?:-[A-Z0-9]+)?\b|\bDEMO001\b|\bG[0-9]\b/;
const ACTION_WORDS =
    /Xuất|Chốt|Lưu|Xóa|Publish|Import|Nạp|Tạo \/|Tải báo cáo|Hủy|Xác nhận|Mở lại|Export|Generate|Save|Delete/i;

const files = walk(VIEW)
    .map((abs) => ({abs, rel: rel(abs)}))
    .sort((a, b) => a.rel.localeCompare(b.rel));

if (files.length !== 90) {
    console.error('COUNT_MISMATCH', files.length);
    process.exit(2);
}

const results = [];
for (const {abs, rel: r} of files) {
    const src = fs.readFileSync(abs, 'utf8');
    const tpl = src
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<!--[\s\S]*?-->/g, '');
    const bean = (src.match(/getModel\(['"]([^'"]+)['"]\)/) || [])[1] || '';
    const defects = [];
    const add = (code, sev, ev, note = '') => defects.push({code, sev, ev, note});

    if (/<table[\s>]/i.test(tpl)) {
        if (ADR.has(r)) add('C5', 'L', 'HTML table ADR allowlisted', 'ADR');
        else add('C5', 'H', 'HTML <table> without ADR', '');
    }

    for (const m of tpl.matchAll(
        /\b(?:text|title|label|aria-label|placeholder)\s*=\s*["']([^"']*)["']/gi,
    )) {
        if (CODE_RE.test(m[1])) add('C3', 'H', `attr: ${m[1].slice(0, 100)}`, '');
    }
    for (const m of tpl.matchAll(/>(\s*[A-Z]{2,6}-?\d{0,3}[A-Z0-9-]{0,12}\s*)</g)) {
        const t = m[1].trim();
        if (t && CODE_RE.test(t) && t.length <= 24) add('C3', 'M', `textnode: ${t}`, '');
    }
    for (const m of tpl.matchAll(/class="[^"]*badge[^"]*">([^<]*)</gi)) {
        if (CODE_RE.test(m[1])) add('C3', 'M', `badge: ${m[1].trim()}`, '');
    }

    if (/<nts-chart/i.test(tpl)) {
        const hasModal = /nts-modal|chartModalOpen|chart-modal/i.test(tpl);
        const hasPair = /app-pair-layout/i.test(tpl);
        const hasBiểuDoBtn = /text=["']Biểu đồ["']/i.test(tpl);
        const adrFile = path.join(path.dirname(abs), 'uk-design.md');
        const hasAdr = fs.existsSync(adrFile);
        const adrText = hasAdr ? fs.readFileSync(adrFile, 'utf8') : '';
        if (hasModal && hasBiểuDoBtn) {
            /* Pattern A/B OK */
        } else if (hasPair && /Pattern:\*\*\s*J|Pattern J|ANALYTICS PAIR/i.test(adrText)) {
            /* Pair J + ADR OK */
        } else if (hasAdr && /Pending Modal|Hub F|Pattern:\*\*\s*F/i.test(adrText)) {
            add('C6', 'L', 'chart ADR temporary/hub — WONTFIX until Modal wave', 'ADR');
        } else if (hasPair) {
            add('C6', 'M', 'Pair chart without local uk-design.md Pair J ADR', '');
        } else {
            add('C6', 'M', 'nts-chart inline without Modal+[Biểu đồ]', '');
        }
    }

    if (/class="[^"]*-hint[^"]*"/i.test(tpl) && !/<nts-help-button/i.test(tpl)) {
        add('C4', 'M', '*-hint class without nts-help-button', '');
    }

    const hasPageLayout = /<app-page-layout/i.test(tpl);
    const hasPageActions = /<template[^>]*#actions/i.test(src);
    const actionButtons = [
        ...tpl.matchAll(
            /<(?:nts-button|nts-button-link|nts-link-button)[^>]*\btext="([^"]+)"[^>]*>/gi,
        ),
    ];
    const bodyCmd = actionButtons.filter((m) => ACTION_WORDS.test(m[1]));

    if (
        /app-approval-layout[\s\S]{0,800}<template\s+#actions/i.test(src) ||
        (/app-approval-layout/i.test(tpl) &&
            /<template\s+#actions/i.test(src) &&
            !hasPageActions)
    ) {
        /* approval has actions — flag if those look like screen cmds */
        if (/app-approval-layout[\s\S]*?<template\s+#actions/i.test(src)) {
            add('C1', 'H', 'app-approval-layout owns #actions (screen cmds?)', '');
        }
    }

    if (hasPageLayout && !hasPageActions && bodyCmd.length >= 2) {
        add(
            'C1',
            'H',
            `page-layout missing #actions; body cmds: ${bodyCmd
                .map((m) => m[1])
                .slice(0, 5)
                .join('; ')}`,
            '',
        );
    }

    if (
        hasPageLayout &&
        hasPageActions &&
        /app-approval-layout[\s\S]*?<template\s+#actions/i.test(src)
    ) {
        add('C1', 'H', 'nested #actions on approval-layout while page may also have actions', '');
    }

    // C10: desk letterbox — max-width on page-layout WITHOUT align="center" (form ADR)
    const maxW = src.match(/<app-page-layout[^>]*:max-width=["']?(\d+)/i);
    const alignCenter = /<app-page-layout[^>]*align=["']center["']/i.test(src);
    if (maxW && !alignCenter) {
        const desk = /^(data|cf|cfo|apar|home|gov|siif|cbm|func)\//.test(r);
        if (desk) {
            add(
                'C10',
                'H',
                `desk app-page-layout :max-width=${maxW[1]} without align=center (letterbox)`,
                '',
            );
        }
    }
    if (r.startsWith('func/001/a/')) {
        const panel = path.join(
            path.dirname(abs),
            'finance-formulas/components/catalog/FormulaFullCatalogPanel.vue',
        );
        const ok =
            fs.existsSync(panel) &&
            /fin-calc__workspace-pair/.test(fs.readFileSync(panel, 'utf8'));
        if (!ok) add('C8', 'H', 'FormulaFullCatalogPanel missing workspace-pair', '');
    }

    const seen = new Set();
    const dedup = [];
    for (const d of defects) {
        const k = `${d.code}|${d.ev}`;
        if (seen.has(k)) continue;
        seen.add(k);
        dedup.push(d);
    }
    const open = dedup.filter((d) => d.note !== 'ADR');

    results.push({
        path: dirOf(r),
        indexRel: r,
        bean,
        hasPageLayout,
        hasPageActions,
        defects: dedup,
        open,
    });
}

const outJson = path.join(REPO, 'docs/rebuild/_audit90_raw.json');
fs.writeFileSync(outJson, JSON.stringify({count: results.length, results}, null, 2));

const byCode = {};
for (const r of results) {
    for (const d of r.open) {
        byCode[d.code] = byCode[d.code] || {screens: new Set(), n: 0};
        byCode[d.code].screens.add(r.path);
        byCode[d.code].n++;
    }
}
console.log(
    JSON.stringify(
        {
            count: results.length,
            open_screens: results.filter((r) => r.open.length).length,
            byCode: Object.fromEntries(
                Object.entries(byCode).map(([k, v]) => [
                    k,
                    {screens: v.screens.size, n: v.n},
                ]),
            ),
        },
        null,
        2,
    ),
);
