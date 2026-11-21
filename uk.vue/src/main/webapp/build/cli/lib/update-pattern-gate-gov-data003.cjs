#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const p = path.resolve(
    __dirname,
    '../../../../../../../docs/rebuild/UK_SCREEN_PATTERN_GATE_90.md',
);
let md = fs.readFileSync(p, 'utf8');

// Fix accidental VT char before "iew"
md = md.replace(/### \u000biew\//g, '### `view/');
md = md.replace(/### \\iew\//g, '### `view/');

const now = new Date().toISOString();
md = md.replace(
    /- Updated:.*\r?\n- Agent state:.*\r?\n- Screens discovered: 90\r?\n- Totals:.*\r?\n- RESUME_HINT:.*/,
    [
        `- Updated: ${now}`,
        '- Agent state: ASK_USER',
        '- Screens discovered: 90',
        '- Totals: researched=2/90 · awaiting_user=1 · approved=1 · pass=0 · open_fix=0',
        '- RESUME_HINT: STATE=ASK_USER path=data/003/a · gov/001/a APPROVED D+H fix=PENDING_USER_FIX_CMD',
    ].join('\n'),
);

md = md.replace(
    '| 81 | gov/001/a | AWAITING_USER | D+H (tabs) | — | |',
    '| 81 | gov/001/a | APPROVED | D+H | D+H | fix=PENDING_USER_FIX_CMD |',
);
md = md.replace(
    '| 38 | data/003/a | PENDING_RESEARCH | — | — | |',
    '| 38 | data/003/a | AWAITING_USER | A | — | research done |',
);

const govBlock = `### \`view/gov/001/a/\`
- Bean: GOV001_A · UI: Chốt số kỳ phân tích
- gate: **APPROVED**
- user_decision: A) APPROVE D+H
- approved_pattern: **D+H**
- laws: L1–L4 apply; L5 N/A chart; matrix in H-step only; C11 N/A
- fix_status: PENDING_USER_FIX_CMD (chờ lệnh \`FIX gov/001/a ngay\`)
- Q1–Q5: combo kỳ = context; không MD entity; không chart; #actions page
- notes: Tab1=D một kỳ; Tab2=H wizard; không B/A/K-as-screen/I

`;

const dataBlock = `### \`view/data/003/a/\`
- Bean: DATA003_A · UI: Tiền mặt & Sao kê ngân hàng
- gate: **AWAITING_USER**
- Q1: Có — nhiều TK / giao dịch / lịch sử (list N bản ghi). Không chọn 1 dòng → form detail entity trên cùng màn.
- Q2: Không form thuộc tính theo selection — chỉ filter combo trên tab giao dịch.
- Q3: N/A detail entity; filter giao dịch phụ thuộc TK.
- Q4: Không chart.
- Q5: Import / Feed / Publish + link nav đã ở app-page-layout #actions.
- proposed: **A** (TABLE/INQUIRY) + tabs = 3 inquiry surfaces
- alternatives: F nếu coi KPI strip là hub (yếu); E không khớp (không sidebar nav nghiệp vụ)
- user_decision: (chờ)
- approved_pattern: —
- laws after approve: L1 L2 L3 L4 L5 (nts-grid-list → nts-t-grid)

`;

function replaceSection(mdText, pathKey, block) {
    const re = new RegExp(
        `### \\\`view/${pathKey}/\\\`[\\s\\S]*?(?=\\n### \\\`view/)`,
    );
    if (re.test(mdText)) return mdText.replace(re, block);
    // corrupted heading without backtick
    const re2 = new RegExp(
        `### .*view/${pathKey}/[\\s\\S]*?(?=\\n### )`,
    );
    if (re2.test(mdText)) return mdText.replace(re2, block);
    console.warn('section not found', pathKey);
    return mdText;
}

md = replaceSection(md, 'gov/001/a', govBlock);
md = replaceSection(md, 'data/003/a', dataBlock);

fs.writeFileSync(p, md);
console.log('written', p);
console.log({
    approved: md.includes('gov/001/a | APPROVED'),
    awaitData: md.includes('data/003/a | AWAITING_USER'),
});
