// One-off UTF-8 repair after accidental PowerShell re-encoding.
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const REPLACEMENTS = [
    [/\u2001E/g, '\u2014'],
    [/⇁E/g, '=>'],
    [/ↁE/g, '\u2192'],
    [/ E/g, '\u2014'],
    [/΁E/g, '\u0394'],
    [/∁E/g, '\u221a'],
    [/ÁE/g, '\u00d7'],
    [/≁E/g, '\u2248'],
    [/Î£/g, '\u03a3'],
    [/TSCāE/g, 'TSCĐ'],
    [/\"Cơ sềE,/g, '"Cơ sở",'],
    [/cơ sềE,/g, 'cơ sở",'],
    [/Nợ cơ sềE,/g, 'Nợ cơ sở",'],
    [/Khấu hao trên đơn vềE,/g, 'Khấu hao trên đơn vị",'],
    [/Phần bù yếu tềE,/g, 'Phần bù yếu tố",'],
    [/Giá carbon nội bềE,/g, 'Giá carbon nội bộ",'],
    [/\"LềE,/g, '"Lỗ",'],
    [/giấy tềE,/g, 'giấy tờ",'],
    [/Trọng sềE,/g, 'Trọng số",'],
    [/Tốc đềEtăng trưởng nội bềE,/g, 'Tốc độ tăng trưởng nội bộ",'],
    [/Biên markup giá chuyển nhượng nội bềE,/g, 'Biên markup giá chuyển nhượng nội bộ",'],
    [/Stress đa yếu tềE,/g, 'Stress đa yếu tố",'],
    [/Lợi suất kỳ vọng đa yếu tềE,/g, 'Lợi suất kỳ vọng đa yếu tố",'],
    [/Fama-French 3 yếu tềE,/g, 'Fama-French 3 yếu tố",'],
    [/Fama-French 5 yếu tềE,/g, 'Fama-French 5 yếu tố",'],
    [/danh mục 2 tài sản tại w₁E,/g, 'danh mục 2 tài sản tại w₁",'],
    [/ĐềElệch chuẩn danh mục từ trọng sềE,/g, 'Độ lệch chuẩn danh mục từ trọng số",'],
    [/Đóng góp yếu tềE= β ÁEphần bù yếu tềE,/g, 'Đóng góp yếu tố = β × phần bù yếu tố",'],
    [/CềEtức kỳ tới \(D₁E"/g, 'Cổ tức kỳ tới (D₁)"'],
    [/HềEsềE/g, 'Hệ số '],
    [/SềE/g, 'Số '],
    [/Giá trềE/g, 'Giá trị '],
    [/Tỷ lềE/g, 'Tỷ lệ '],
    [/Tỷ sềE/g, 'Tỷ số '],
    [/Tốc đềE/g, 'Tốc độ '],
    [/ChềE/g, 'Chỉ '],
    [/chềE/g, 'chỉ '],
    [/cềE/g, 'cổ '],
    [/thềE/g, 'thị '],
    [/sềE/g, 'số '],
    [/vềE/g, 'vị '],
    [/bềE/g, 'bộ '],
    [/nềE/g, 'nội '],
    [/ĐềE/g, 'Độ '],
    [/phềE/g, 'phổ '],
    [/MiềE/g, 'Miền '],
    [/Phân bềE/g, 'Phân bổ '],
    [/sai sềE/g, 'sai số '],
    [/tham sềE/g, 'tham số '],
    [/xấp xềE/g, 'xấp xỉ '],
    [/đềE/g, 'để '],
    [/ềEcột/g, 'ở cột'],
    [/Enhập/g, ' nhập'],
    [/sềEvà/g, 'số và'],
    [/legacy  Ecơ sềE/g, 'legacy — cơ sở'],
    [/Baumol  EsềE/g, 'Baumol — số dư '],
    [/trái phiếu  EcềE/g, 'trái phiếu — cổ '],
    [/MM ĐềE/g, 'MM Đề '],
    [/ρE/g, '\u03c1'],
    [/javaClass: '\u2014,/g, "javaClass: '\u2014',"],
];

const FILES = [
    'data/finance-formula-full-catalog.ts',
    'data/formula-vi-titles.ts',
    'data/formula-param-vi.ts',
    'data/finance-formula-catalog-data.ts',
    'utils/formula-i18n-vi.ts',
    'utils/formula-equation-latex.ts',
    'utils/formula-desc-parser.ts',
    'utils/formula-calculator-routing.ts',
    'utils/finance-formula-api.ts',
    'composables/useFinanceFormulaCalculator.ts',
    'components/catalog/FormulaPhaseCalculatorPanel.vue',
    'scripts/generate-formula-catalog.mjs',
];

for (const rel of FILES) {
    const file = path.join(root, rel);
    if (!fs.existsSync(file)) {
        console.warn('skip (missing):', rel);
        continue;
    }
    let text = fs.readFileSync(file, 'utf8');
    const before = text;
    for (const [re, rep] of REPLACEMENTS) {
        text = text.replace(re, rep);
    }
    if (text !== before) {
        fs.writeFileSync(file, text, 'utf8');
        console.log('fixed:', rel);
    }
}
