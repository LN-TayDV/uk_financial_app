/**
 * Demo catalog — routing qua screenRoutingCatalog (không hardcode path / ROUTING_GRAPH).
 */
import {listAllScreenRoutes, viewScreenUrlForScreenId} from '@common/screen';

/** URL màn từ screenId — tra sync catalog (ProgramsManager + @Bean). */
export function catalogScreenUrl(screenId: string): string {
    return viewScreenUrlForScreenId(screenId);
}

/** Nav item — màn UK có @Bean trong catalog (preview modal / link ngoài SPA). */
export function catalogLinkedScreen(screenId: string): { linkedScreenId: string } {
    return {linkedScreenId: screenId};
}

/** Danh sách program menu — demo Util Request. */
export function catalogProgramRows() {
    return listAllScreenRoutes()
        .filter((e) => e.isProgram && e.programId && e.programPath)
        .map((e) => ({
            programId: e.programId!,
            programPath: e.programPath!,
            path: e.path,
            screenId: e.screenId,
        }));
}

/** Path chỉ dùng trong trang catalog Vue — không có trong ROUTING_GRAPH. */
export function isCatalogOnlyBeanPath(path: string): boolean {
    return path.startsWith('demo/catalog/');
}
