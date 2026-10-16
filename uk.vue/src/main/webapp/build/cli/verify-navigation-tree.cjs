// @ts-check
/// <reference types="node" />
/**
 * Kiểm tra cây điều hướng màn hình (navigation tree) — cấp cấu hình.
 *
 * Phát hiện (theo ARCHITECTURE.md «Mô hình điều hướng màn hình»):
 *   - Màn con (có parentScreen) xuất hiện sai trên menu chính (isMainEntry === true).
 *   - Vòng lặp trong cây phân cấp (parentScreen chain).
 *   - Màn con bị gán sai cha (parentScreen không tồn tại).
 *   - Liên kết chéo bị hiểu nhầm thành quan hệ phân cấp (navigationRelationship=hierarchy thiếu parentScreen).
 *   - Màn thiếu metadata điều hướng → đánh dấu cần review (không tự suy đoán).
 *
 * Đọc `screen-runtime/types/routing-graph.generated.ts` (routing SSOT).
 * Các trường isMainEntry / parentScreen / navigationRelationship / contextContract
 * được populate bởi build sync từ ScreenRegistration (@Bean); cho đến khi có,
 * validator báo WARNING «cần review» thay vì thoát lỗi.
 */

const fs = require('fs');
const path = require('path');

const { COMMON_ROOT } = require('./lib/paths.cjs');

const GRAPH_PATH = path.join(
    COMMON_ROOT,
    'screen-runtime/types/routing-graph.generated.ts',
);

const errors = [];
const warnings = [];

function read(file) {
    return fs.readFileSync(file, 'utf8');
}

/**
 * Trích xuất mảng ROUTING_GRAPH từ file generated TypeScript mà không cần ts-node.
 * Strip type annotations rồi dùng regex để lấy các object literal.
 */
function extractRoutingGraph(src) {
    let body = src
        // xóa comment dòng
        .replace(/\/\/[^\n]*/g, '')
        // xóa comment block
        .replace(/\/\*[\s\S]*?\*\//g, '')
        // xóa từ khóa readonly và export
        .replace(/\breadonly\s+/g, '')
        .replace(/\bexport\b/g, '')
        // xóa type annotation ngay trước dấu '=' trong khai báo const (vd: ROUTING_GRAPH: Type[] = → ROUTING_GRAPH = )
        .replace(/([A-Za-z_$][\w$]*)\s*:\s*[A-Za-z_$][\w$]*(?:\s*\|\s*[A-Za-z_$][\w$]*)*(?:\s*\[\s*\])?\s*=/g, '$1 = ')
        // xóa type annotations : TypeName, : TypeName[], : 'literal', : boolean ở các field khác
        .replace(/:\s*[A-Za-z_$][\w$]*(?:\s*\|\s*[A-Za-z_$][\w$]*)*(?:\s*\[\s*\])?/g, ': ""')
        // xóa as const
        .replace(/\bas const\b/g, '');

    // Lấy phần mảng ROUTING_GRAPH = [ ... ]
    const arrMatch = body.match(/ROUTING_GRAPH\s*=\s*(\[[\s\S]*?\])/);
    if (!arrMatch) {
        const idx = body.indexOf('ROUTING_GRAPH');
        throw new Error(
            'Không tìm thấy ROUTING_GRAPH array trong routing-graph.generated.ts. ' +
            (idx >= 0 ? 'Đoạn xung quanh: ' + JSON.stringify(body.slice(Math.max(0, idx - 60), idx + 120)) : 'không có chuỗi ROUTING_GRAPH'),
        );
    }
    const arrSrc = arrMatch[1];

    const entries = [];
    // Mỗi entry là object literal { ... }, không lồng object khác bên trong.
    const objRe = /\{[^{}]*\}/g;
    let m;
    while ((m = objRe.exec(arrSrc)) !== null) {
        const objText = m[0];
        const entry = {};
        const fRe = /([a-zA-Z_$][\w$]*)\s*:\s*(['"`](?:[^'"`\\]|\\.)*['"`]|true|false|\d+|null|undefined)/g;
        let fm;
        while ((fm = fRe.exec(objText)) !== null) {
            let key = fm[1];
            let raw = fm[2];
            if ((raw.startsWith("'") && raw.endsWith("'")) ||
                (raw.startsWith('"') && raw.endsWith('"')) ||
                (raw.startsWith('`') && raw.endsWith('`'))) {
                raw = raw.slice(1, -1);
            }
            entry[key] = raw;
        }
        if (entry.screenId) {
            entries.push(entry);
        }
    }
    return entries;
}

function buildIndex(entries) {
    return new Map(entries.map((e) => [e.screenId, e]));
}

function validateNavigationTree(entries) {
    const index = buildIndex(entries);
    const checks = [];
    const errs = [];
    const warns = [];

    let mainEntries = 0;
    let childScreens = 0;

    for (const entry of entries) {
        const check = {
            screenId: entry.screenId,
            path: entry.path,
            ok: true,
            errors: [],
            warnings: [],
        };

        // Quy tắc 1: màn con KHÔNG được là điểm vào cấp chính.
        if (entry.parentScreen && entry.isMainEntry === 'true') {
            check.ok = false;
            check.errors.push(
                `Màn con (parentScreen=${entry.parentScreen}) không được đánh dấu isMainEntry: true — chỉ màn điểm vào cấp chính mới xuất hiện trên menu chính.`,
            );
            errs.push(`${entry.screenId}: màn con được đánh là main entry (việc quy tắc thanh điều hướng chính)`);
        }

        // Quy tắc 2: navigationRelationship === 'hierarchy' phải đi kèm parentScreen.
        if (entry.navigationRelationship === 'hierarchy' && !entry.parentScreen) {
            check.ok = false;
            check.errors.push(
                `navigationRelationship='hierarchy' nhưng không có parentScreen — không xác định được màn cha trong cây phân cấp.`,
            );
            errs.push(`${entry.screenId}: navigationRelationship=hierarchy thiếu parentScreen`);
        }

        // Quy tắc 3: nếu có parentScreen thì cha phải tồn tại.
        if (entry.parentScreen && !index.has(entry.parentScreen)) {
            check.ok = false;
            check.errors.push(
                `parentScreen='${entry.parentScreen}' không tồn tại trong routing graph — màn con bị gán sai cha.`,
            );
            errs.push(`${entry.screenId}: parentScreen '${entry.parentScreen}' không tồn tại`);
        }

        // Quy tắc 4: phát hiện vòng lặp trong chuỗi parentScreen.
        if (entry.parentScreen) {
            const visited = new Set();
            let parent = entry.parentScreen;
            while (parent && !visited.has(parent)) {
                visited.add(parent);
                const p = index.get(parent);
                if (!p) break;
                parent = p.parentScreen;
                if (parent === entry.screenId) {
                    check.ok = false;
                    check.errors.push(
                        `Vòng lặp trong cây phân cấp: ${entry.screenId} → ... → ${entry.screenId}`,
                    );
                    errs.push(`${entry.screenId}: vòng lặp cây phân cấp`);
                    break;
                }
            }
        }

        if (entry.parentScreen) childScreens += 1;
        if (entry.isMainEntry === 'true') mainEntries += 1;

        // Cảnh báo thiếu metadata điều hướng — cần review.
        if (!entry.parentScreen && entry.isMainEntry === undefined) {
            check.warnings.push(
                'Thiếu isMainEntry và parentScreen — không thể xác định vai trò trong cây điều hướng; cần review domain/SPEC.',
            );
            warns.push(
                `${entry.screenId}: thiếu metadata điều hướng (isMainEntry/parentScreen) — cần review`,
            );
        }

        if (check.errors.length > 0) check.ok = false;
        checks.push(check);
    }

    return {
        ok: errs.length === 0,
        totalScreens: entries.length,
        mainEntries,
        childScreens,
        checks,
        errors: errs,
        warnings: warns,
    };
}

try {
    if (!fs.existsSync(GRAPH_PATH)) {
        errors.push(`routing-graph.generated.ts missing — run npm run uk -- sync`);
    } else {
        const src = read(GRAPH_PATH);
        const entries = extractRoutingGraph(src);
        const report = validateNavigationTree(entries);

        if (!report.ok) {
            report.errors.forEach((e) => errors.push(`  ✗ ${e}`));
        }
        report.warnings.forEach((w) => warnings.push(`  ⚠ ${w}`));

        console.log('[verify-navigation-tree]');
        console.log(`  Tổng màn hình: ${report.totalScreens}`);
        console.log(`  Điểm vào cấp chính (isMainEntry): ${report.mainEntries}`);
        console.log(`  Màn con (có parentScreen): ${report.childScreens}`);
        console.log(`  Kết quả: ${report.ok ? 'OK' : 'CÓ LỖI'}`);
    }
} catch (e) {
    errors.push(`verify-navigation-tree failed: ${e instanceof Error ? e.message : String(e)}`);
}

if (errors.length) {
    console.error('[verify-navigation-tree] FAILED');
    errors.forEach((e) => console.error(e));
    process.exit(1);
}

if (warnings.length) {
    console.warn('[verify-navigation-tree] warnings (cần review):');
    warnings.forEach((w) => console.warn(w));
}

console.log('[verify-navigation-tree] OK');
