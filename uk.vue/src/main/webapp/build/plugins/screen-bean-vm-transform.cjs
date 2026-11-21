// @ts-check
/**
 * *.vm.ts có @Bean — inject markScreenVmHtmlEntry(import.meta.url) trước class
 * để auto-bootstrap nhận đúng entry HTML (getModel sau @Bean evaluate).
 */

/** @param {string} code */
function transformScreenBeanVm(code) {
    if (!/@Bean\s*\(/.test(code)) {
        return null;
    }
    if (code.includes('markScreenVmHtmlEntry')) {
        return null;
    }

    const lines = code.split('\n');
    let insertAt = 0;
    let lastImportLine = 0;

    for (let i = 0; i < lines.length; i++) {
        const trimmed = lines[i].trim();
        if (trimmed.startsWith('import ') || trimmed.startsWith('} from ')) {
            lastImportLine = i + 1;
        }
        if (trimmed.startsWith('@Bean') || /\bexport\s+(default\s+)?class\b/.test(trimmed)) {
            insertAt = lastImportLine;
            break;
        }
    }

    const injection = [
        "import { markScreenVmHtmlEntry } from '@common/screen';",
        'markScreenVmHtmlEntry(import.meta.url);',
        '',
    ];

    lines.splice(insertAt, 0, ...injection);
    return lines.join('\n');
}

module.exports = { transformScreenBeanVm };
