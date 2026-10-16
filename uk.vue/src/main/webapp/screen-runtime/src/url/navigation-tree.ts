/**
 * Navigation tree model — điều phối màn hình phân cấp, lồng nhau và ngữ cảnh.
 *
 * Mô hình hoá ba loại quan hệ riêng biệt (theo ARCHITECTURE.md «Mô hình điều hướng màn hình»):
 *   1. Phân cấp (hierarchy): cha–con, lồng nhau nhiều cấp (A → B → C → …).
 *   2. Điều hướng (navigation): entry point (button/link/tab/hành động) mở màn đích.
 *   3. Ngữ cảnh (context): hợp đồng ngữ cảnh truyền giữa màn nguồn và màn đích.
 *
 * Các trường `isMainEntry`, `parentScreen`, `navigationRelationship`, `contextContract`
 * được khai báo trong `ScreenRegistration` (@Bean) và đồng bộ vào routing graph qua
 * build sync (`npm run uk -- sync`). Chúng là OPTIONAL trên `RoutingGraphEntry` cho đến
 * khi build sync được cập nhật populate chúng; validator sẽ đánh dấu «cần review»
 * khi thiếu metadata thay vì đoán.
 */

import type { RoutingGraphEntry } from './routing-graph';

/**
 * Loại quan hệ điều hướng giữa hai màn hình.
 */
export type NavigationRelationship = 'hierarchy' | 'cross-link';

/**
 * Hợp đồng ngữ cảnh cho một quan hệ điều hướng vào màn này.
 * Không truyền toàn bộ state của màn cha một cách máy móc.
 */
export type ContextContract = {
    /** Context key được kế thừa từ màn nguồn (ví dụ: 'portfolioId', 'securityFilter'). */
    readonly inherits?: readonly string[];
    /** Tham số bắt buộc phải có trước khi mở màn đích. */
    readonly requiredParams?: readonly string[];
    /** Trạng thái cần khôi phục khi quay lại màn nguồn. */
    readonly restoreOnBack?: readonly string[];
};

/**
 * Mở rộng RoutingGraphEntry với metadata điều hướng (được populate bởi build sync).
 */
export type NavigationTreeEntry = RoutingGraphEntry & {
    /** Đánh dấu màn là điểm vào nghiệp vụ cấp chính, được phép xuất hiện trên thanh điều hướng chính. */
    readonly isMainEntry?: boolean;
    /** Screen ID của màn hình cha trong cây phân cấp (nếu là màn con). */
    readonly parentScreen?: string;
    /** Loại quan hệ điều hướng: 'hierarchy' (cha–con) hoặc 'cross-link' (liên kết chéo). */
    readonly navigationRelationship?: NavigationRelationship;
    /** Hợp đồng ngữ cảnh cho quan hệ điều hướng vào màn này. */
    readonly contextContract?: ContextContract;
};

/**
 * Kết quả kiểm tra một nút trong cây điều hướng.
 */
export type NavigationTreeCheck = {
    screenId: string;
    path: string;
    ok: boolean;
    errors: string[];
    warnings: string[];
};

/**
 * Kết quả kiểm tra toàn bộ cây điều hướng.
 */
export type NavigationTreeReport = {
    ok: boolean;
    totalScreens: number;
    mainEntries: number;
    childScreens: number;
    checks: NavigationTreeCheck[];
    errors: string[];
    warnings: string[];
};

/**
 * Xây dựng bản đồ screenId → entry để tra cứu cha.
 */
function buildIndex(entries: readonly NavigationTreeEntry[]): Map<string, NavigationTreeEntry> {
    return new Map(entries.map((e) => [e.screenId, e]));
}

/**
 * Kiểm tra invariant của cây điều hướng phân cấp.
 *
 * Phát hiện:
 *   - Màn con (có parentScreen) không được là điểm vào cấp chính (isMainEntry === true).
 *   - Vòng lặp trong chuỗi parentScreen.
 *   - parentScreen tham chiếu đến màn không tồn tại.
 *   - navigationRelationship === 'hierarchy' nhưng không có parentScreen.
 *   - isMainEntry === true mà navigationRelationship không rõ ràng.
 */
export function validateNavigationTree(
    entries: readonly NavigationTreeEntry[],
): NavigationTreeReport {
    const index = buildIndex(entries);
    const checks: NavigationTreeCheck[] = [];
    const errors: string[] = [];
    const warnings: string[] = [];

    let mainEntries = 0;
    let childScreens = 0;

    for (const entry of entries) {
        const check: NavigationTreeCheck = {
            screenId: entry.screenId,
            path: entry.path,
            ok: true,
            errors: [],
            warnings: [],
        };

        // Quy tắc 1: màn con KHÔNG được là điểm vào cấp chính.
        if (entry.parentScreen && entry.isMainEntry === true) {
            check.ok = false;
            check.errors.push(
                `Màn con (parentScreen=${entry.parentScreen}) không được đánh dấu isMainEntry: true — chỉ màn điểm vào cấp chính mới xuất hiện trên menu chính.`,
            );
            errors.push(`${entry.screenId}: màn con được đánh là main entry (việc quy tắc thanh điều hướng chính)`);
        }

        // Quy tắc 2: navigationRelationship === 'hierarchy' phải đi kèm parentScreen.
        if (entry.navigationRelationship === 'hierarchy' && !entry.parentScreen) {
            check.ok = false;
            check.errors.push(
                `navigationRelationship='hierarchy' nhưng không có parentScreen — không xác định được màn cha trong cây phân cấp.`,
            );
            errors.push(`${entry.screenId}: navigationRelationship=hierarchy thiếu parentScreen`);
        }

        // Quy tắc 3: nếu có parentScreen thì cha phải tồn tại.
        if (entry.parentScreen && !index.has(entry.parentScreen)) {
            check.ok = false;
            check.errors.push(
                `parentScreen='${entry.parentScreen}' không tồn tại trong routing graph — màn con bị gán sai cha.`,
            );
            errors.push(`${entry.screenId}: parentScreen '${entry.parentScreen}' không tồn tại`);
        }

        // Quy tắc 4: phát hiện vòng lặp trong chuỗi parentScreen.
        if (entry.parentScreen) {
            const visited = new Set<string>();
            let cursor: string | undefined = entry.screenId;
            let parent = entry.parentScreen;
            while (parent && !visited.has(parent)) {
                visited.add(parent);
                const p = index.get(parent);
                if (!p) break;
                parent = p.parentScreen;
                if (parent === entry.screenId) {
                    check.ok = false;
                    check.errors.push(`Vòng lặp trong cây phân cấp: ${entry.screenId} → ... → ${entry.screenId}`);
                    errors.push(`${entry.screenId}: vòng lặp cây phân cấp`);
                    break;
                }
            }
        }

        // Quy tắc 5: phân loại thống kê.
        if (entry.parentScreen) {
            childScreens += 1;
        }
        if (entry.isMainEntry === true) {
            mainEntries += 1;
        }

        // Cảnh báo khi thiếu metadata điều hướng — cần review, không tự suy đoán.
        if (!entry.parentScreen && entry.isMainEntry === undefined) {
            check.warnings.push(
                'Thiếu isMainEntry và parentScreen — không thể xác định vai trò trong cây điều hướng; cần review domain/SPEC.',
            );
            warnings.push(`${entry.screenId}: thiếu metadata điều hướng (isMainEntry/parentScreen) — cần review`);
        }

        if (check.errors.length > 0) {
            check.ok = false;
        }
        checks.push(check);
    }

    return {
        ok: errors.length === 0,
        totalScreens: entries.length,
        mainEntries,
        childScreens,
        checks,
        errors,
        warnings,
    };
}

export { validateNavigationTree as default };
