/**
 * Sửa lỗi dính chữ / thiếu khoảng trắng trong formula-vi-titles.ts & formula-param-vi.ts
 * Chạy: node .../scripts/fix-formula-vi-spelling.mjs
 *
 * Lưu ý: các rule hoàn thiện ngoặc phải idempotent — prefix replacement lặp pipeline
 * sẽ nhân suffix (vd. (tham số hóa)hóa)hóa)...).
 */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../data');

/** Gom suffix lặp do pipeline chạy nhiều lần */
const CORRUPTION_REPAIRS = [
    [/\(tham số hóa\)(?:hóa\))+/g, '(tham số hóa)'],
    [/\(sai số ≈ 0\)(?:≈ 0\))+/g, '(sai số ≈ 0)'],
    [/\(5 yếu tố\)\)+/g, '(5 yếu tố)'],
];

const REPLACEMENTS = [
    ['CềEtức', 'Cổ tức'],
    ['CềE', 'Cổ'],
    ['TSCĐròng', 'TSCĐ ròng'],
    ['giá trịsố', 'giá trị số'],
    ['giá trịcòn', 'giá trị còn'],
    ['giá trịcuối', 'giá trị cuối'],
    ['giá trịthấp', 'giá trị thấp'],
    ['giá trịthị', 'giá trị thị'],
    ['giá trịfirm', 'giá trị firm'],
    ['giá trịgiao', 'giá trị giao'],
    ['lỗkịch', 'lỗ kịch'],
    ['Lãi/lỗkịch', 'Lãi/lỗ kịch'],
    ['khe hởlãi', 'khe hở lãi'],
    ['mởrộng', 'mở rộng'],
    ['legacy —cơ', 'legacy — cơ'],
    ['Baumol —số', 'Baumol — số'],
    ['quỹ phòng hộ(2', 'quỹ phòng hộ (2'],
    ['Miền  dịch', 'Miền dịch'],
    ['tham số  lỗ', 'tham số, lỗ'],
    ['Expected Shortfall (CVaR) từ mô phỏng', 'Mức sụt giảm kỳ vọng (CVaR) từ mô phỏng'],
    ['Expected Shortfall (xấp xỉ chuẩn)', 'Mức sụt giảm kỳ vọng (xấp xỉ chuẩn)'],
    ['P1": "Giá cuối kỳ (P₁E', 'P1": "Giá cuối kỳ (P₁)'],
    ['Cường để phát thải', 'Cường độ phát thải'],
    ['Spread kinh tế (ROIC √WACC)', 'Spread kinh tế (ROIC − WACC)'],
    ['Trôi trọng số |hiện tại √mục tiêu|', 'Trôi trọng số |hiện tại − mục tiêu|'],
    ['Phí tập sớm = Mỹ √Châu Âu', 'Phí tập sớm = Mỹ − Châu Âu'],
    ['Phương sai mẫu (n√)', 'Phương sai mẫu (n−1)'],
    ['Dòng tiền hoạt động (cơ số tiền mặt, legacy): EBIT + Khấu hao √Thuế', 'Dòng tiền hoạt động (cơ số tiền mặt, legacy): EBIT + Khấu hao − Thuế'],
    ['quỹ phòng hộ(2/20', 'quỹ phòng hộ (2/20'],
    ['Chỉ số tổng giá trị(TVPI)', 'Chỉ số tổng giá trị (TVPI)'],
    ['Chỉ số giá trị còn lại (RVPI)', 'Chỉ số giá trị còn lại (RVPI)'],
];

/** Hoàn thiện ngoặc — chỉ khi chuỗi cắt cụt trước dấu `"` (idempotent) */
const IDEMPOTENT_PREFIX_FIXES = [
    [/Dòng tiền rủi ro \(tham số (?=")/g, 'Dòng tiền rủi ro (tham số hóa)'],
    [/Kiểm tra đẳng thức dòng tiền \(sai số (?=")/g, 'Kiểm tra đẳng thức dòng tiền (sai số ≈ 0)'],
    [/Spread tín dụng hòa vốn \(xấp xỉ (?=")/g, 'Spread tín dụng hòa vốn (xấp xỉ)'],
    [/VaR tín dụng \(tham số (?=")/g, 'VaR tín dụng (tham số hóa)'],
    [/Phân vị VaR lợi suất \(tham số (?=")/g, 'Phân vị VaR lợi suất (tham số hóa)'],
    [/Lãi suất Fisher \(xấp xỉ (?=")/g, 'Lãi suất Fisher (xấp xỉ)'],
    [/ROE DuPont mở rộng \(5 yếu tố(?=")/g, 'ROE DuPont mở rộng (5 yếu tố)'],
];

/** Regex — bắt các mẫu dính chữ còn sót */
const REGEX_REPLACEMENTS = [
    [/giá trị([a-zàáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ])/gi, 'giá trị $1'],
    [/lỗ([a-zàá])/gi, 'lỗ $1'],
    [/khe hở([a-zàá])/gi, 'khe hở $1'],
    [/mở([a-zàá])/gi, 'mở $1'],
    [/—([a-zàá])/g, '— $1'],
    [/quỹ phòng hộ\(/g, 'quỹ phòng hộ ('],
];

function repairCorruption(content) {
    let out = content;
    let count = 0;
    for (const [re, rep] of CORRUPTION_REPAIRS) {
        const next = out.replace(re, rep);
        if (next !== out) {
            count += (out.match(re) ?? []).length;
            out = next;
        }
    }
    return {out, count};
}

function applyFixes(content) {
    let out = content;
    let count = 0;

    const repaired = repairCorruption(out);
    out = repaired.out;
    count += repaired.count;

    for (const [from, to] of REPLACEMENTS) {
        if (out.includes(from)) {
            const n = out.split(from).length - 1;
            out = out.split(from).join(to);
            count += n;
        }
    }
    for (const [re, rep] of IDEMPOTENT_PREFIX_FIXES) {
        const next = out.replace(re, rep);
        if (next !== out) {
            count += (out.match(re) ?? []).length;
            out = next;
        }
    }
    for (const [re, rep] of REGEX_REPLACEMENTS) {
        const next = out.replace(re, rep);
        if (next !== out) {
            count += 1;
            out = next;
        }
    }
    return {out, count};
}

for (const file of ['formula-vi-titles.ts', 'formula-param-vi.ts']) {
    const fp = path.join(dataDir, file);
    const before = fs.readFileSync(fp, 'utf8');
    const {out, count} = applyFixes(before);
    if (out !== before) {
        fs.writeFileSync(fp, out, 'utf8');
        console.log(`${file}: ${count} replacements`);
    } else {
        console.log(`${file}: no changes`);
    }
}
