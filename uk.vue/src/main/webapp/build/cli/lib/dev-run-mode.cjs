// @ts-check
/**
 * Hợp đồng tách BE / FE — mọi script dev đọc từ đây, không hard-code port hay mode riêng.
 * Doc: .claude/skills/screen-agent/SKILL.md § Dev local
 */
const { DEV_PROXY_PORT } = require('./paths.cjs');

// [1] Cổng Spring uk.core — terminal T1 (runBe); T2 không được kill cổng này.
const BE_PORT = 8082;

// [2] Cổng gateway browser mở — dev-proxy gom Vite + API một URL.
const GATEWAY_PORT = Number(process.env.DEV_PROXY_PORT ?? DEV_PROXY_PORT);

// [3] Dải Vite HMR — mỗi webapp một port; killFePorts quét dải này khi reset FE.
const VITE_PORT_MIN = 5200;
const VITE_PORT_MAX = 5999;

/** runFe: Node không khởi động JVM, chỉ giả định dev đã chạy T1. */
function isFeOnlyMode() {
    return process.env.UK_SKIP_SPRING_START === '1';
}

/** wait-dev-stack: Spring do terminal khác quản lý — timeout ngắn hơn, message gợi ý runBe. */
function isExternalSpring() {
    return isFeOnlyMode();
}

module.exports = {
    BE_PORT,
    GATEWAY_PORT,
    VITE_PORT_MIN,
    VITE_PORT_MAX,
    isFeOnlyMode,
    isExternalSpring,
};
