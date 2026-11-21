// @ts-check
/**
 * Chuẩn hóa view path — dùng chung codegen + build CLI (mirror screen-path-routing.ts).
 * @param {string} raw
 */
function normalizeViewPath(raw) {
    return raw
        .replace(/\\/g, '/')
        .replace(/^\/+/, '')
        .replace(/^view\//, '')
        .replace(/\/+$/, '');
}

/** @param {string} viewPath */
function modulePathFromViewPath(viewPath) {
    const normalized = normalizeViewPath(viewPath);
    const parts = normalized.split('/').filter(Boolean);
    if (parts.length < 2) {
        return '';
    }
    return parts.slice(0, -1).join('/');
}

/** Folder screen id — segment cuối (ffr/001/a → a), khớp esbuild entryNames */
function folderScreenIdFromViewPath(viewPath) {
    const parts = normalizeViewPath(viewPath).split('/').filter(Boolean);
    return parts[parts.length - 1] || '';
}

module.exports = {
    normalizeViewPath,
    modulePathFromViewPath,
    folderScreenIdFromViewPath,
};
