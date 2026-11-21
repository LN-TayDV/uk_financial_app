// @ts-check
/// <reference types="node" />
/** Mở URL demo — không dùng cmd.exe start (tránh flash console trên Windows). */
const { spawnHidden } = require('./spawn-hidden.cjs');

/** Sau runFe SUCCESS — đưa dev tới màn smoke mặc định trên gateway :8085. */
function openBrowser(url) {
    if (process.platform === 'win32') {
        spawnHidden('rundll32', ['url.dll,FileProtocolHandler', url], {
            detached: true,
            stdio: 'ignore',
        }).unref();
        return;
    }
    if (process.platform === 'darwin') {
        spawnHidden('open', [url], { detached: true, stdio: 'ignore' }).unref();
        return;
    }
    spawnHidden('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
}

module.exports = { openBrowser };
