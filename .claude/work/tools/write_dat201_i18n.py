import io
import json

VI = {
    'DAT201A_1': 'Chi tiết kiểm tra dữ liệu',
    'DAT201A_2': 'Quay lại',
    'DAT201A_3': 'Sửa lỗi',
    'DAT201A_4': 'Bỏ qua',
    'DAT201A_5': 'Tóm tắt',
    'DAT201A_6': 'Danh sách lỗi',
    'DAT201A_7': 'Sửa lỗi',
    'DAT201A_8': 'Mã kiểm tra',
    'DAT201A_9': 'Tổng lỗi',
    'DAT201A_10': 'Lỗi nghiêm trọng',
    'DAT201A_11': 'Lỗi cảnh báo',
    'DAT201A_12': 'Đang tải...',
    'DAT201A_13': 'Sửa thành công',
    'DAT201A_14': 'Sửa thất bại',
    'DAT201A_15': 'Bỏ qua thành công',
    'DAT201A_16': 'Kết quả kiểm tra không tồn tại.',
    'DAT201A_17': 'Thử lại',
    'DAT201A_18': 'Đã xảy ra lỗi',
    'DAT201A_19': 'Mã lỗi',
    'DAT201A_20': 'Trường dữ liệu',
    'DAT201A_21': 'Mô tả',
    'DAT201A_22': 'Mức độ',
    'DAT201A_23': 'Giá trị hiện tại',
    'DAT201A_24': 'Giá trị gợi ý',
    'DAT201A_25': 'Trạng thái',
    'DAT201A_26': 'Nghiêm trọng',
    'DAT201A_27': 'Cảnh báo',
    'DAT201A_28': 'Đã xử lý',
    'DAT201A_29': 'Chưa xử lý',
    'DAT201A_30': 'Áp dụng',
    'DAT201A_31': 'Dùng gợi ý',
    'DAT201A_32': 'Tóm tắt kết quả kiểm tra',
    'DAT201A_33': 'Danh sách lỗi',
    'DAT201A_34': 'Sửa lỗi dữ liệu',
    'DAT201A_35': 'Không có lỗi nào.',
    'DAT201A_36': 'Nguồn dữ liệu',
    'DAT201A_37': 'Thời điểm chạy',
    'DAT201A_38': 'Đang chờ xử lý',
    'DAT201A_39': 'Đã sửa',
    'DAT201A_40': 'Đã bỏ qua',
}

EN = {
    'DAT201A_1': 'Validation Detail',
    'DAT201A_2': 'Back',
    'DAT201A_3': 'Fix Errors',
    'DAT201A_4': 'Skip',
    'DAT201A_5': 'Summary',
    'DAT201A_6': 'Error List',
    'DAT201A_7': 'Fix Errors',
    'DAT201A_8': 'Validation Code',
    'DAT201A_9': 'Total Errors',
    'DAT201A_10': 'Critical Errors',
    'DAT201A_11': 'Warning Errors',
    'DAT201A_12': 'Loading...',
    'DAT201A_13': 'Fix succeeded',
    'DAT201A_14': 'Fix failed',
    'DAT201A_15': 'Skip succeeded',
    'DAT201A_16': 'Validation result does not exist.',
    'DAT201A_17': 'Retry',
    'DAT201A_18': 'Error occurred',
    'DAT201A_19': 'Error Code',
    'DAT201A_20': 'Data Field',
    'DAT201A_21': 'Description',
    'DAT201A_22': 'Severity',
    'DAT201A_23': 'Current Value',
    'DAT201A_24': 'Suggested Value',
    'DAT201A_25': 'Status',
    'DAT201A_26': 'Critical',
    'DAT201A_27': 'Warning',
    'DAT201A_28': 'Handled',
    'DAT201A_29': 'Pending',
    'DAT201A_30': 'Apply',
    'DAT201A_31': 'Use Suggestion',
    'DAT201A_32': 'Validation Summary',
    'DAT201A_33': 'Error List',
    'DAT201A_34': 'Fix Data Errors',
    'DAT201A_35': 'No errors.',
    'DAT201A_36': 'Data Source',
    'DAT201A_37': 'Run At',
    'DAT201A_38': 'Pending',
    'DAT201A_39': 'Fixed',
    'DAT201A_40': 'Skipped',
}

assert set(VI) == set(EN), set(VI) ^ set(EN)

for lang, data in (('vi', VI), ('en', EN)):
    path = f'.claude/screens/DAT/201/a/i18n/{lang}.json'
    payload = {'screenId': 'DAT201A'}
    payload.update({k: data[k] for k in sorted(data)})
    with io.open(path, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    print(path, len(data))