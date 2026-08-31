/** Load merged canonical map (generated + manual overrides). */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../data');

export function parseCanonicalBlock(text, exportName) {
    const blockRe = new RegExp(`export const ${exportName}[\\s\\S]*?= \\{([\\s\\S]*?)\\n\\};`);
    const block = text.match(blockRe)?.[1] ?? '';
    return Object.fromEntries(
        [...block.matchAll(/^\s*(\d+):\s*'((?:\\'|[^'])*)',/gm)].map((m) => [
            +m[1],
            m[2].replace(/\\'/g, "'"),
        ]),
    );
}

export function loadMergedCanonical() {
    const genText = fs.readFileSync(path.join(dataDir, 'formula-equation-canonical.generated.ts'), 'utf8');
    const supText = fs.readFileSync(path.join(dataDir, 'formula-equation-canonical.supplement.ts'), 'utf8');
    const manualText = fs.readFileSync(path.join(dataDir, 'formula-equation-canonical.ts'), 'utf8');
    const generated = parseCanonicalBlock(genText, 'FORMULA_EQUATION_CANONICAL_GENERATED');
    const supplement = parseCanonicalBlock(supText, 'FORMULA_EQUATION_CANONICAL_SUPPLEMENT');
    const overrides = parseCanonicalBlock(manualText, 'FORMULA_EQUATION_CANONICAL_OVERRIDES');
    return {...generated, ...supplement, ...overrides};
}
