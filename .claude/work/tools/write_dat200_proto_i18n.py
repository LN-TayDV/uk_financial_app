import io

P = '.claude/screens/prototype/src/views/dat/200/a/dat200.vm.ts'
MARK = 'export const i18n = {'

VI = {
    'DAT200A_1': 'Chi tiết tập dữ liệu',
    'DAT200A_2': 'Quay lại',
    'DAT200A_3': 'Xuất',
    'DAT200A_4': 'Làm mới',
    'DAT200A_5': 'Tổng quan',
    'DAT200A_6': 'Schema',
    'DAT200A_7': 'Mẫu dữ liệu',
    'DAT200A_8': 'Chất lượng',
    'DAT200A_9': 'Mã tập dữ liệu',
    'DAT200A_10': 'Tên tập dữ liệu',
    'DAT200A_11': 'Số dòng',
    'DAT200A_12': 'Ngày tạo',
    'DAT200A_13': 'Đang tải...',
    'DAT200A_14': 'Xuất thành công',
    'DAT200A_15': 'Xuất thất bại',
    'DAT200A_16': 'Làm mới thành công',
    'DAT200A_17': 'Tập dữ liệu không tồn tại.',
    'DAT200A_18': 'Thử lại',
    'DAT200A_19': 'Danh sách trường',
    'DAT200A_20': 'Tên trường',
    'DAT200A_21': 'Kiểu dữ liệu',
    'DAT200A_22': 'Bắt buộc',
    'DAT200A_23': 'Mẫu dữ liệu',
    'DAT200A_24': 'Chỉ số chất lượng',
    'DAT200A_25': 'Tỷ lệ điền',
    'DAT200A_26': 'Ô rỗng',
    'DAT200A_27': 'Bản ghi trùng',
    'DAT200A_28': 'Dòng hợp lệ',
    'DAT200A_29': 'Đang xuất...',
    'DAT200A_30': 'Cập nhật lúc',
    'DAT200A_31': 'Số cột',
    'DAT200A_32': 'Bắt buộc',
    'DAT200A_33': 'Không bắt buộc',
    'DAT200A_34': 'Đã xảy ra lỗi',
}

EN = {
    'DAT200A_1': 'Dataset Detail',
    'DAT200A_2': 'Back',
    'DAT200A_3': 'Export',
    'DAT200A_4': 'Refresh',
    'DAT200A_5': 'Overview',
    'DAT200A_6': 'Schema',
    'DAT200A_7': 'Sample Data',
    'DAT200A_8': 'Quality',
    'DAT200A_9': 'Dataset Code',
    'DAT200A_10': 'Dataset Name',
    'DAT200A_11': 'Row Count',
    'DAT200A_12': 'Created At',
    'DAT200A_13': 'Loading...',
    'DAT200A_14': 'Export succeeded',
    'DAT200A_15': 'Export failed',
    'DAT200A_16': 'Refresh succeeded',
    'DAT200A_17': 'Dataset does not exist.',
    'DAT200A_18': 'Retry',
    'DAT200A_19': 'Field List',
    'DAT200A_20': 'Field Name',
    'DAT200A_21': 'Data Type',
    'DAT200A_22': 'Required',
    'DAT200A_23': 'Sample Data',
    'DAT200A_24': 'Quality Metrics',
    'DAT200A_25': 'Fill Rate',
    'DAT200A_26': 'Empty Cells',
    'DAT200A_27': 'Duplicate Rows',
    'DAT200A_28': 'Valid Rows',
    'DAT200A_29': 'Exporting...',
    'DAT200A_30': 'Last Updated',
    'DAT200A_31': 'Column Count',
    'DAT200A_32': 'Required',
    'DAT200A_33': 'Optional',
    'DAT200A_34': 'Error occurred',
}


def block(lang, data):
    lines = [f"    {lang}: {{"]
    for k in sorted(data):
        lines.append(f"        '{k}': '{data[k]}',")
    lines.append('    }')
    return '\n'.join(lines)


src = io.open(P, encoding='utf-8').read()
start = src.index(MARK)
end = src.index('\n}\n', start) + len('\n}\n')

new_block = 'export const i18n = {\n' + block('vi', VI) + ',\n' + block('en', EN) + '\n}\n'
out = src[:start] + new_block + src[end:]
io.open(P, 'w', encoding='utf-8', newline='\n').write(out)
print('keys', len(VI), 'written', P)