/**
 * tsxMetricDetailState — **state dùng chung** của Metric Detail Workspace cho 8 màn TSX.
 *
 * Vì sao có module này
 * --------------------
 * Workspace là **một** màn hình dùng chung cho 8 màn TSX. State của nó (đang mở, chỉ tiêu
 * đang xem, kỳ đang xem, tab đang mở) phải **thống nhất** — nếu mỗi màn tự tạo một bản
 * riêng thì việc mở workspace từ màn A rồi điều hướng sang màn B sẽ mất trạng thái.
 *
 * ⇒ Một **singleton** cho cả nhóm TSX: các màn import cùng một bộ ref ở đây.
 *
 * ⚠ Component `MetricDetailWorkspace.vue` **chỉ hiển thị** — không gọi API, không tính toán.
 *   Mọi I/O nằm trong `useMetricDetailWorkspace()` (`./tsxMetricDetail`).
 */

import {useMetricDetailWorkspace} from './tsxMetricDetail'

const workspace = useMetricDetailWorkspace()

/** Workspace đang mở hay không. */
export const detailOpen = workspace.isOpen
/** `metric` (mở thẳng 1 chỉ tiêu) | `picker` (chọn chỉ tiêu trước). */
export const detailMode = workspace.mode
/** Trạng thái I/O: INITIAL · LOADING · LOADED · ERROR. */
export const detailState = workspace.state
/** Thông báo lỗi (đã dịch). */
export const detailError = workspace.error
/** Hợp đồng `MetricDetailDto` của chỉ tiêu đang xem — `null` khi chưa tải / ở chế độ picker. */
export const detailData = workspace.detail
/** Danh sách chỉ tiêu hỗ trợ (chế độ picker). */
export const detailDefinitions = workspace.definitions
/** Tab đang mở trong workspace. */
export const detailTab = workspace.activeTab
/** Mã chỉ tiêu đang xem. */
export const detailMetricCode = workspace.selectedMetric
/** Kỳ đang xem. */
export const detailPeriodId = workspace.selectedPeriod

/** Mở workspace cho 1 chỉ tiêu cụ thể. */
export const openMetricDetail = workspace.openDetail
/** Mở workspace cho 1 chỉ tiêu cụ thể tại 1 kỳ (ô ma trận · dòng đầu vào bên trong workspace). */
export const openMetricAt = workspace.openDetail
/** Mở workspace ở chế độ chọn chỉ tiêu (màn không hiển thị giá trị chỉ tiêu). */
export const openMetricPicker = workspace.openPicker
/** Đóng workspace và xoá trạng thái. */
export const closeMetricDetail = workspace.closeDetail
/** Chọn 1 chỉ tiêu trong chế độ picker. */
export const pickMetric = workspace.pickMetric
/** Đổi kỳ đang xem. */
export const changeDetailPeriod = workspace.changePeriod
/** Tải lại sau khi lỗi. */
export const retryMetricDetail = workspace.retry
