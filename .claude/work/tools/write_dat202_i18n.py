import io
import json

VI = {
    'DAT202A_1': 'Trạng thái làm mới dữ liệu',
    'DAT202A_2': 'Quay lại',
    'DAT202A_3': 'Làm mới lại',
    'DAT202A_4': 'Xem log',
    'DAT202A_5': 'Tổng quan',
    'DAT202A_6': 'Tiến độ',
    'DAT202A_7': 'Logs',
    'DAT202A_8': 'Mã tác vụ',
    'DAT202A_9': 'Trạng thái',
    'DAT202A_10': 'Thời gian bắt đầu',
    'DAT202A_11': 'Thời gian kết thúc',
    'DAT202A_12': 'Đang tải...',
    'DAT202A_13': 'Làm mới thành công',
    'DAT202A_14': 'Làm mới thất bại',
    'DAT202A_15': 'Tác vụ làm mới không tồn tại.',
    'DAT202A_16': 'Thử lại',
    'DAT202A_17': 'Đã xảy ra lỗi',
    'DAT202A_18': 'Nguồn dữ liệu',
    'DAT202A_19': 'Tổng số dòng',
    'DAT202A_20': 'Đã xử lý',
    'DAT202A_21': 'Dòng lỗi',
    'DAT202A_22': 'Tiến độ xử lý',
    'DAT202A_23': 'Nhật ký thực thi',
    'DAT202A_24': 'Thông tin tác vụ',
    'DAT202A_25': 'Đang chờ',
    'DAT202A_26': 'Đang chạy',
    'DAT202A_27': 'Hoàn thành',
    'DAT202A_28': 'Thất bại',
    'DAT202A_29': 'Đang làm mới...',
    'DAT202A_30': 'Chưa có log.',
    'DAT202A_31': 'Thời lượng',
    'DAT202A_32': 'Đường dẫn log',
    'DAT202A_33': 'Không có',
    'DAT202A_34': 'Thông báo lỗi',
    'DAT202A_35': 'phút',
}

EN = {
    'DAT202A_1': 'Data Refresh Status',
    'DAT202A_2': 'Back',
    'DAT202A_3': 'Refresh Again',
    'DAT202A_4': 'View Log',
    'DAT202A_5': 'Overview',
    'DAT202A_6': 'Progress',
    'DAT202A_7': 'Logs',
    'DAT202A_8': 'Job Code',
    'DAT202A_9': 'Status',
    'DAT202A_10': 'Started At',
    'DAT202A_11': 'Finished At',
    'DAT202A_12': 'Loading...',
    'DAT202A_13': 'Refresh succeeded',
    'DAT202A_14': 'Refresh failed',
    'DAT202A_15': 'Refresh job does not exist.',
    'DAT202A_16': 'Retry',
    'DAT202A_17': 'Error occurred',
    'DAT202A_18': 'Data Source',
    'DAT202A_19': 'Total Rows',
    'DAT202A_20': 'Processed Rows',
    'DAT202A_21': 'Error Rows',
    'DAT202A_22': 'Progress',
    'DAT202A_23': 'Execution Log',
    'DAT202A_24': 'Job Information',
    'DAT202A_25': 'Pending',
    'DAT202A_26': 'Running',
    'DAT202A_27': 'Completed',
    'DAT202A_28': 'Failed',
    'DAT202A_29': 'Refreshing...',
    'DAT202A_30': 'No log yet.',
    'DAT202A_31': 'Duration',
    'DAT202A_32': 'Log Path',
    'DAT202A_33': 'N/A',
    'DAT202A_34': 'Error Message',
    'DAT202A_35': 'min',
}

assert set(VI) == set(EN), set(VI) ^ set(EN)

for lang, data in (('vi', VI), ('en', EN)):
    path = f'.claude/screens/DAT/202/a/i18n/{lang}.json'
    payload = {'screenId': 'DAT202A'}
    payload.update({k: data[k] for k in sorted(data)})
    with io.open(path, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=2)
        fh.write('\n')
    print(path, len(data))

with io.open('.claude/work/tools/_dat202_dicts.json', 'w', encoding='utf-8') as fh:
    json.dump({'vi': VI, 'en': EN}, fh, ensure_ascii=False, indent=2)