// @ts-check
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { describe, it } = require('node:test');

const { syncCodegen } = require('../cli/lib/sync-codegen.cjs');

describe('sync-codegen', () => {
    it('temp view — sinh types có screenId', () => {
        const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'uk-sync-'));
        const viewRoot = path.join(tmp, 'view', 'tst', '001', 'a');
        fs.mkdirSync(viewRoot, { recursive: true });
        fs.writeFileSync(
            path.join(viewRoot, 'tst001.a.vm.ts'),
            `@Bean({ path: 'tst/001/a', screenId: 'TST001_A' })
export class Tst001A extends ScreenModel {
    init() {}
    mount() {}
    destroy() {}
}
`,
            'utf8',
        );

        const typesOut = path.join(tmp, 'out', 'screen-bean-ids.d.ts');
        const result = syncCodegen({
            viewRoot: path.join(tmp, 'view'),
            typesOutFile: typesOut,
            refreshManifest: false,
        });

        assert.equal(result.types.written, 1);
        assert.ok(fs.existsSync(typesOut));
        const content = fs.readFileSync(typesOut, 'utf8');
        assert.ok(content.includes('TST001_A'));
        assert.ok(content.includes('Tst001A'));
        assert.ok(content.includes("@view/"));
        assert.ok(!/interface\s+UkScreenBeanPathMap/.test(content));

        fs.rmSync(tmp, { recursive: true, force: true });
    });

    it('refreshManifest: false — không ghi manifest', () => {
        const result = syncCodegen({ refreshManifest: false });
        assert.equal(result.manifest.written, 0);
    });
});
