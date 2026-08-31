#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const p = path.resolve(
    __dirname,
    '../../../../../../../docs/rebuild/UK_SCREEN_PATTERN_GATE_90.md',
);
let md = fs.readFileSync(p, 'utf8');

const aparBlock = `### \`view/apar/001/a/\`
- Bean: APAR001_A · UI: Phân tích Phải thu & Tuổi nợ
- gate: **AWAITING_USER**
- Q1: Có — nhiều HĐ phải thu (aging) + chuỗi DSO 24 tháng (list đồng cấp).
- Q2: Không form thuộc tính theo dòng chọn trên cùng màn.
- Q3: N/A detail entity; bucket tab = filter tập dòng.
- Q4: Có chart (aging pie/bar + DSO trend) — hiện \`app-pair-layout\` chart‖chart dưới bảng; không table‖chart cố định.
- Q5: Xuất Excel / ? DSO / Lọc quá hạn + link trên #actions (Lọc/? có thể thuộc criteria/help — ghi chú FIX).
- proposed: **A** (+ metric strip; bucket filter; chart → Modal A/B theo L5)
- alternatives: **J** nếu giữ pair table‖chart cố định cho cùng data aging/DSO; **F** nếu coi metric strip là hub (yếu).
- user_decision: (chờ)
- approved_pattern: —
- laws after approve: L1–L5 (nts-t-grid; chart Modal trừ khi CHOOSE J)

`;

md = md.replace(
    /### \`view\/apar\/001\/a\/\`[\s\S]*?(?=\n### \`view\/)/,
    aparBlock,
);
md = md.replace(
    '| 1 | apar/001/a | AWAITING_USER | J? / A | — | research done |',
    '| 1 | apar/001/a | AWAITING_USER | A (alt J) | — | research done |',
);

fs.writeFileSync(p, md);
console.log('apar section updated');
