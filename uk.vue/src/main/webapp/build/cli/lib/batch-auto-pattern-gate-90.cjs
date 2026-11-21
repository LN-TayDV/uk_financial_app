#!/usr/bin/env node
/**
 * BATCH_AUTO Pattern Gate — classify + auto-APPROVE 90 screens.
 * FIX_POLICY: PENDING_USER_FIX_CMD (no code edit) until user says FIX.
 */
const fs = require('fs');
const path = require('path');

const REPO = path.resolve(__dirname, '../../../../../../..');
const VIEW = path.join(REPO, 'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view');
const MATRIX = path.join(REPO, 'docs/rebuild/UK_SCREEN_PATTERN_GATE_90.md');
const OUT_JSON = path.join(REPO, 'docs/rebuild/_pattern_gate_batch_auto.json');

const PRESET = {
    'gov/001/a': {pattern: 'D+H', note: 'preset user APPROVE D+H'},
    'data/003/a': {pattern: 'A+tabs', note: 'preset user APPROVE A+tabs×3', modifiers: ['+tabs×3']},
    'apar/001/a': {
        pattern: 'A',
        note: 'BATCH: A +metric-strip; bucket=filter; chart→Modal; no J',
        modifiers: ['+metric-strip', '+bucket-filter', 'chart→Modal'],
    },
};

function walk(dir, out = []) {
    for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) walk(p, out);
        else if (e.name === 'index.vue') out.push(p);
    }
    return out;
}

function relDir(abs) {
    return path.relative(VIEW, abs).replace(/\\/g, '/').replace(/\/index\.vue$/, '');
}

function tplOf(src) {
    return src.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
}

function titleOf(src, fallback) {
    const m = src.match(/screenTitle:\s*['"]([^'"]+)['"]/) || src.match(/\btitle=["']([^"']+)['"]/);
    return (m && m[1]) || fallback;
}

function beanOf(src) {
    const m = src.match(/getModel\(['"]([^'"]+)['"]\)/);
    return (m && m[1]) || '';
}

function classify(pathKey, src, tpl) {
    const q5 = /#actions/.test(src) ? '#actions' : 'body/unknown';

    if (PRESET[pathKey]) {
        const pr = PRESET[pathKey];
        return {
            pattern: pr.pattern,
            modifiers: pr.modifiers || [],
            escalate: false,
            reason: pr.note,
            q1: 'preset',
            q2: 'preset',
            q3: 'preset',
            q4: 'preset',
            q5,
        };
    }

    const letter = (pathKey.match(/\/([a-z])$/) || [])[1];
    if (letter && letter !== 'a') {
        return {
            pattern: 'G',
            modifiers: ['+dialog-child'],
            escalate: false,
            reason: 'sub-letter = dialog/modal child',
            q1: 'N',
            q2: 'dialog form',
            q3: 'N/A',
            q4: 'N',
            q5: 'dialog footer',
        };
    }

    if (pathKey === 'cbm/000/a' || pathKey.startsWith('home/001')) {
        return {
            pattern: 'F',
            modifiers: [],
            escalate: false,
            reason: 'hub — tiles/links SoT',
            q1: 'N',
            q2: 'N',
            q3: 'N',
            q4: 'N',
            q5,
        };
    }

    if (pathKey.startsWith('ffr/') || pathKey.startsWith('hbm/')) {
        return {
            pattern: 'D',
            modifiers: ['+legacy-demo'],
            escalate: false,
            reason: 'legacy/demo detail form or stub',
            q1: 'N',
            q2: 'Y',
            q3: 'N/A',
            q4: 'N',
            q5,
        };
    }

    if (/^(frp|frs|fse|fst|fov)\//.test(pathKey)) {
        if (/app-master-detail/.test(tpl) && /(nts-t-grid|nts-grid-list|<table)/.test(tpl)) {
            return {pattern: 'B', modifiers: ['+legacy'], escalate: false, reason: 'legacy AT MD', q1: 'Y', q2: 'Y', q3: 'Y', q4: 'N', q5};
        }
        if (/(nts-t-grid|nts-grid-list|<table)/.test(tpl)) {
            return {pattern: 'A', modifiers: ['+legacy'], escalate: false, reason: 'legacy AT inquiry', q1: 'Y', q2: 'N', q3: 'N', q4: 'N', q5};
        }
        return {pattern: 'D', modifiers: ['+legacy'], escalate: false, reason: 'legacy AT form/stub', q1: 'N', q2: 'Y/weak', q3: 'N/A', q4: 'N', q5};
    }

    if (pathKey.startsWith('demo/001/a')) {
        return {pattern: 'E', modifiers: ['+catalog'], escalate: false, reason: 'demo catalog workspace', q1: 'N', q2: 'N', q3: 'N', q4: 'N', q5};
    }
    if (pathKey.startsWith('demo/001/')) {
        return {pattern: 'G', modifiers: ['+demo-sample'], escalate: false, reason: 'demo linked sample screen', q1: 'N', q2: 'N', q3: 'N', q4: 'N', q5};
    }
    if (pathKey.startsWith('func/001')) {
        return {pattern: 'B', modifiers: ['+tabs'], escalate: false, reason: 'formula catalog list|detail', q1: 'Y', q2: 'Y', q3: 'Y', q4: 'N', q5};
    }

    const hasMD = /app-master-detail-layout/.test(tpl);
    const hasList = /nts-t-grid|nts-grid-list|<table[\s>]/.test(tpl);
    const hasChart = /nts-chart/.test(tpl);
    const hasPair = /app-pair-layout/.test(tpl);
    const hasWizard = /nts-wizard/.test(tpl);
    const hasTabs = /nts-tab-panel/.test(tpl);
    const hasWS = /app-workspace-layout/.test(tpl);
    const hasDash = /app-dashboard|app-dashboard-tile|app-metric-strip/.test(tpl);
    const hasApproval = /app-approval-layout/.test(tpl);
    const hasForm = /app-form-layout/.test(tpl);
    const formHeavy = hasForm && !hasMD && (tpl.match(/nts-form-label/g) || []).length >= 3;

    let pattern = 'A';
    let modifiers = [];
    let reason = '';

    if (hasWizard) {
        pattern = hasApproval || /chốt|certify/i.test(src) ? 'D+H' : 'H';
        reason = pattern === 'D+H' ? 'wizard + workbench/cert' : 'wizard multi-step';
        if (hasTabs) modifiers.push('+tabs');
    } else if (hasMD && hasList) {
        // C chỉ path settings */101–109 hoặc sys/form — không keyword lung tung trong src
        const settings = /\/10[1-9]\//.test(pathKey) || pathKey.startsWith('sys/') || pathKey.startsWith('form/101');
        pattern = settings ? 'C' : 'B';
        reason = settings ? 'MD settings' : 'MD table+detail';
        if (hasTabs) modifiers.push('+tabs');
    } else if (hasWS) {
        pattern = 'E';
        reason = 'workspace sidebar';
    } else if (hasDash && !hasList) {
        pattern = 'F';
        reason = 'metric/dashboard hub';
    } else if (hasApproval) {
        pattern = 'D';
        reason = 'approval workbench';
    } else if (formHeavy && !hasList) {
        pattern = 'D';
        reason = 'detail form no master list';
    } else if (hasList && /matrix|ma trận|readiness|permission/i.test(src + tpl) && !hasMD) {
        pattern = 'K';
        reason = 'matrix central';
    } else if (
        hasList &&
        !hasMD &&
        (/báo cáo|report|biên bản|B0[123]|dự báo|forecast/i.test(src + tpl) ||
            pathKey === 'cf/002/a' ||
            pathKey === 'cf/003/a')
    ) {
        pattern = 'I';
        reason = 'report/forecast inquiry';
        if (hasChart) modifiers.push('chart→Modal');
    } else if (pathKey.startsWith('sys/102') || pathKey.startsWith('sys/104')) {
        pattern = 'K';
        reason = 'sys tax/permission matrix';
    } else if (hasList) {
        pattern = 'A';
        reason = 'list/inquiry central';
        if (hasChart) modifiers.push('chart→Modal');
        if (hasTabs) modifiers.push('+tabs');
        if (hasDash) modifiers.push('+metric-strip');
        if (hasPair && hasChart) modifiers.push('pair→Modal');
    } else if (hasForm || formHeavy) {
        pattern = 'D';
        reason = 'form-centric';
    } else if (pathKey.startsWith('sys/')) {
        pattern = 'D';
        reason = 'sys settings form';
    } else {
        pattern = 'D';
        reason = 'sparse UI default D';
    }

    return {
        pattern,
        modifiers,
        escalate: false,
        reason,
        q1: hasList || hasMD ? 'Y' : 'N',
        q2: hasMD || formHeavy ? 'Y' : 'N/weak',
        q3: hasMD ? 'Y' : 'N/A',
        q4: hasChart ? 'Y→Modal' : 'N',
        q5,
    };
}

const files = walk(VIEW)
    .map((abs) => ({abs, key: relDir(abs)}))
    .sort((a, b) => a.key.localeCompare(b.key));

if (files.length !== 90) {
    console.error('COUNT', files.length);
    process.exit(2);
}

const results = [];
for (const {abs, key} of files) {
    const src = fs.readFileSync(abs, 'utf8');
    const c = classify(key, src, tplOf(src));
    results.push({
        path: key,
        bean: beanOf(src),
        title: titleOf(src, key),
        gate: c.escalate ? 'ESCALATE' : 'APPROVED',
        pattern: c.pattern,
        modifiers: c.modifiers,
        reason: c.reason,
        q1: c.q1,
        q2: c.q2,
        q3: c.q3,
        q4: c.q4,
        q5: c.q5,
        fix: c.escalate ? 'BLOCKED_ESCALATE' : 'PENDING_USER_FIX_CMD',
    });
}

fs.writeFileSync(OUT_JSON, JSON.stringify({count: results.length, results}, null, 2));

const approved = results.filter((r) => r.gate === 'APPROVED');
const escalate = results.filter((r) => r.gate === 'ESCALATE');
const now = new Date().toISOString();

const byPat = {};
for (const r of results) {
    byPat[r.pattern] = (byPat[r.pattern] || 0) + 1;
}

let md = `# UK Screen Pattern Gate (90) — BATCH_AUTO

- Updated: ${now}
- Agent state: BATCH_AUTO_DONE_APPROVALS
- Screens discovered: 90
- Totals: researched=90/90 · awaiting_user=0 · approved=${approved.length} · escalate=${escalate.length} · pass=0 · open_fix=${approved.length}
- FIX_POLICY: **PENDING_USER_FIX_CMD** — không sửa code đến \`FIX <path> ngay\` hoặc \`FIX ALL APPROVED\`
- RESUME_HINT: STATE=BATCH_AUTO approved=${approved.length}/90 escalate=${escalate.length} · chờ lệnh FIX
- Presets giữ: gov/001/a=D+H · data/003/a=A+tabs · apar/001/a=A (chart→Modal)

## Pattern distribution
| Pattern | N |
|---------|---|
${Object.entries(byPat)
    .sort((a, b) => b[1] - a[1])
    .map(([k, n]) => `| ${k} | ${n} |`)
    .join('\n')}

## Escalate list
${escalate.length ? escalate.map((r) => `- ${r.path}: ${r.pattern} — ${r.reason}`).join('\n') : '_Không có._'}

## Screen index
| # | path | gate | approved_pattern | fix | reason |
|---|------|------|------------------|-----|--------|
`;

results.forEach((r, i) => {
    const mod = r.modifiers.length ? ` ${r.modifiers.join(' ')}` : '';
    md += `| ${i + 1} | ${r.path} | ${r.gate} | ${r.pattern}${mod} | ${r.fix} | ${r.reason.replace(/\|/g, '/').slice(0, 72)} |\n`;
});

md += `\n---\n\n## Screen sections\n\n`;
for (const r of results) {
    md += `### \`view/${r.path}/\`` + `\n`;
    md += `- Bean: \`${r.bean || '?'}\` · UI: ${r.title}\n`;
    md += `- gate: **${r.gate}**\n`;
    md += `- approved_pattern: **${r.pattern}**${r.modifiers.length ? ` · ${r.modifiers.join(', ')}` : ''}\n`;
    md += `- user_decision: BATCH_AUTO\n`;
    md += `- Q1: ${r.q1} · Q2: ${r.q2} · Q3: ${r.q3} · Q4: ${r.q4} · Q5: ${r.q5}\n`;
    md += `- reason: ${r.reason}\n`;
    md += `- laws: L1–L5 khi FIX\n`;
    md += `- fix_status: ${r.fix}\n\n`;
}

fs.writeFileSync(MATRIX, md);
console.log(
    JSON.stringify(
        {
            approved: approved.length,
            escalate: escalate.length,
            byPat,
            presets: ['gov/001/a', 'data/003/a', 'apar/001/a'].map((k) => {
                const r = results.find((x) => x.path === k);
                return `${k}=${r.pattern}`;
            }),
        },
        null,
        2,
    ),
);
