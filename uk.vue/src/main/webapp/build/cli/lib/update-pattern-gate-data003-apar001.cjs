#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const p = path.resolve(
    __dirname,
    '../../../../../../../docs/rebuild/UK_SCREEN_PATTERN_GATE_90.md',
);
let md = fs.readFileSync(p, 'utf8');
const now = new Date().toISOString();

md = md.replace(
    /- Updated:.*\r?\n- Agent state:.*\r?\n- Screens discovered: 90\r?\n- Totals:.*\r?\n- RESUME_HINT:.*/,
    [
        `- Updated: ${now}`,
        '- Agent state: ASK_USER',
        '- Screens discovered: 90',
        '- Totals: researched=3/90 · awaiting_user=1 · approved=2 · pass=0 · open_fix=0',
        '- RESUME_HINT: STATE=ASK_USER path=apar/001/a · approved: gov/001/a D+H, data/003/a A+tabs · fix=PENDING_USER_FIX_CMD',
    ].join('\n'),
);

md = md.replace(
    '| 38 | data/003/a | AWAITING_USER | A | — | research done |',
    '| 38 | data/003/a | APPROVED | A+tabs | A+tabs | fix=PENDING_USER_FIX_CMD |',
);
md = md.replace(
    '| 1 | apar/001/a | PENDING_RESEARCH | — | — | |',
    '| 1 | apar/001/a | AWAITING_USER | J? / A | — | research done |',
);

const dataBlock = `### \`view/data/003/a/\`
- Bean: DATA003_A · UI: Tiền mặt & Sao kê ngân hàng
- gate: **APPROVED**
- user_decision: A) APPROVE A (+tabs×3)
- approved_pattern: **A+tabs**
- laws: L1–L5 apply; C11 N/A; KPI≠F
- fix_status: PENDING_USER_FIX_CMD (chờ \`FIX data/003/a ngay\`)
- notes: 3 inquiry tabs; filter trên tab; dialog DATA003_B GATE riêng

`;

const aparBlock = `### \`view/apar/001/a/\`
- Bean: APAR001_A · UI: (research)
- gate: **AWAITING_USER**
- Q1–Q5: (điền trong chat ASK)
- proposed: (điền)
- user_decision: (chờ)
- approved_pattern: —

`;

function replaceSection(mdText, pathKey, block) {
    const re = new RegExp(
        `### \\\`view/${pathKey}/\\\`[\\s\\S]*?(?=\\n### \\\`view/)`,
    );
    if (re.test(mdText)) return mdText.replace(re, block);
    const re2 = new RegExp(`### .*view/${pathKey}/[\\s\\S]*?(?=\\n### )`);
    if (re2.test(mdText)) return mdText.replace(re2, block);
    console.warn('section not found', pathKey);
    return mdText + '\n' + block;
}

md = replaceSection(md, 'data/003/a', dataBlock);
md = replaceSection(md, 'apar/001/a', aparBlock);

fs.writeFileSync(p, md);
console.log('ok');
