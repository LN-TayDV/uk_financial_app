// @ts-check
/// <reference types="node" />
/**
 * SSOT spawn subprocess — ý nghĩa: dev Windows không thấy cửa sổ cmd nhấp nháy
 * khi script kill port, bật Vite, hay mở browser. Mọi module dev phải dùng file này.
 */
const { spawn, spawnSync } = require('child_process');
const { IS_WIN } = require('./paths.cjs');
const { RETIRED_MSG } = require('./retired-build-tool.cjs');

// [1] Không tạo cửa sổ console mới (Windows).
const CREATE_NO_WINDOW = 0x08000000;
// [2] Process con tách khỏi terminal cha — orchestrator thoát mà stack vẫn sống.
const DETACHED_PROCESS = 0x00000008;

/** Gắn cờ ẩn console — chỉ áp dụng Win; macOS/Linux giữ hành vi mặc định. */
function withHiddenWindowsFlags(options = {}) {
    if (!IS_WIN) {
        return options;
    }
    let flags = (options.creationFlags ?? 0) | CREATE_NO_WINDOW;
    if (options.detached === true) {
        flags |= DETACHED_PROCESS;
    }
    return { ...options, windowsHide: true, creationFlags: flags };
}

/** Process bất đồng bộ (Vite, proxy, browser). */
function spawnHidden(command, args, options = {}) {
    return spawn(command, args, withHiddenWindowsFlags(options));
}

/** Process đồng bộ (netstat, taskkill) — kill port trước khi bind. */
function spawnSyncHidden(command, args, options = {}) {
    return spawnSync(command, args, withHiddenWindowsFlags(options));
}

/** @returns {never} */
function spawnRetiredBuildTool() {
    throw new Error(RETIRED_MSG);
}

/** @returns {never} */
function spawnRetiredBuildToolSync() {
    throw new Error(RETIRED_MSG);
}

module.exports = {
    spawnHidden,
    spawnSyncHidden,
    spawnRetiredBuildTool,
    spawnRetiredBuildToolSync,
};
