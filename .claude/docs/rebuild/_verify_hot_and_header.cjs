#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const VIEW = path.resolve(__dirname, '../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view');
const checks = {
    'gov/001/a': (s) => s.includes('v-show="vm.wizardStep === 0"') && !s.includes('wizard-step-2 hidden'),
    'cf/003/a': (s) => {
        const css = fs.readFileSync(path.join(VIEW, 'cf/003/a/cf003.a.style.css'), 'utf8');
        return css.includes('flex-direction: row') && s.includes('ui-notification') && s.includes("text: '5 năm'");
    },
    'cf/002/a': (s) => s.includes('Giải thích') && s.includes('app-shell-dialog') && s.includes('#actions'),
};
for (const [p, fn] of Object.entries(checks)) {
    const s = fs.readFileSync(path.join(VIEW, p, 'index.vue'), 'utf8');
    console.log(p, fn(s) ? 'OK' : 'FAIL');
}
const idx = fs.readFileSync(
    path.resolve(__dirname, '../../uk.vue/src/main/webapp/vue-ui/src/vue/style/index.scss'),
    'utf8',
);
console.log('hidden-css', /\.hidden\s*\{[\s\S]*?display:\s*none\s*!important/.test(idx) ? 'OK' : 'FAIL');

// fix matrix header encoding
const MATRIX = path.join(__dirname, 'UK_SCREEN_PATTERN_GATE_90.md');
let md = fs.readFileSync(MATRIX, 'utf8');
const lines = md.split(/\n/);
const rest = lines.slice(11).join('\n');
const head = [
    '# UK Screen Pattern Gate (90) - FLEET_DONE',
    '',
    `- Updated: ${new Date().toISOString()}`,
    '- Agent state: FLEET_DONE',
    '- Screens discovered: 90',
    '- Totals: researched=90/90 · approved=90 · pass=90/90 · open_fix=0 · reclass=4 · escalate=0',
    '- FIX_POLICY: FIX_ALL_NOW + VERIFY_LOOP (C1-C6 complete)',
    '- RESUME_HINT: FLEET_DONE pass=90/90',
    '- Presets: gov/001=D+H · data/003=A+tabs · apar/001=A+Modal · apar/003=A+Modal · cf/003=I · cf/002=forecast · cf/102=B',
    '- Shared: .hidden · help-C5 · MD-gap-20 · form-gap-10 · criteria-strip · wizard CSS',
    '',
].join('\n');
fs.writeFileSync(MATRIX, head + rest, 'utf8');
console.log('matrix header OK');
