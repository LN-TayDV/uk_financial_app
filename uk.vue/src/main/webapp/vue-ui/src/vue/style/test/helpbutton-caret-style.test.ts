import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {describe, it} from 'node:test';

function resolveHelpbuttonShimPath(): string {
    const candidates = [
        path.join(__dirname, '../shims/helpbutton-shim.scss'),
        path.join(process.cwd(), 'vue-ui/src/vue/style/shims/helpbutton-shim.scss'),
    ];
    for (const candidate of candidates) {
        if (fs.existsSync(candidate)) {
            return candidate;
        }
    }
    throw new Error('helpbutton-shim.scss not found');
}

describe('helpbutton-shim â€” caret cÃ¹ng mÃ u tooltip', () => {
    const scss = fs.readFileSync(resolveHelpbuttonShimPath(), 'utf8');

    it('popup vÃ  caret dÃ¹ng biáº¿n --hr-help-popup-bg', () => {
        assert.match(scss, /--hr-help-popup-bg:\s*#\{\$help-popup-bg\}/);
        assert.match(scss, /background:\s*var\(--hr-help-popup-bg\)/);
        assert.match(scss, /color:\s*var\(--hr-help-popup-bg/);
    });

    it('caret ::after cÃ³ content â€” váº½ tam giÃ¡c fill', () => {
        const caretBlock = scss.slice(scss.indexOf('.caret-helpbutton'));
        assert.match(caretBlock, /&::after[\s\S]*content:\s*''/);
    });
});
