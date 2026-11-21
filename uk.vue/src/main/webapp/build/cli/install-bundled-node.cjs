// @ts-check
/// <reference types="node" />
/**
 * Cài Node 20 vào `.tools/node/<version>/` — Win / macOS / Linux (full dist: node + npm).
 * Chạy: `npm run node:install` hoặc Gradle `:uk.vue:feEnsureBundledNode`
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const https = require('https');
const {
    BUNDLED_NODE_VERSION,
    bundledNodeBinDir,
    bundledNodeExe,
    bundledNodeRoot,
    extractedNodeDirName,
    isWindows,
    nodeBinaryName,
    nodeDistSlug,
    npmBinaryName,
} = require('./lib/bundled-node.cjs');

const ROOT = path.join(__dirname, '../..');
const INSTALL_ROOT = bundledNodeRoot(ROOT);
const NODE_EXE = bundledNodeExe(ROOT) ?? path.join(INSTALL_ROOT, 'bin', nodeBinaryName());

function download(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        const cleanup = (err) => {
            file.close(() => {
                fs.unlink(dest, () => reject(err));
            });
        };
        const req = https.get(url, { rejectUnauthorized: false }, (res) => {
            if (res.statusCode === 302 || res.statusCode === 301) {
                const next = res.headers.location;
                if (!next) {
                    cleanup(new Error(`Redirect without location: ${url}`));
                    return;
                }
                file.close(() => {
                    fs.unlink(dest, () => download(next, dest).then(resolve).catch(reject));
                });
                return;
            }
            if (res.statusCode !== 200) {
                cleanup(new Error(`HTTP ${res.statusCode} for ${url}`));
                return;
            }
            res.pipe(file);
            file.on('finish', () => file.close(() => resolve(dest)));
        });
        req.on('error', cleanup);
        file.on('error', cleanup);
    });
}

function extractArchive(archivePath, destDir) {
    const result = spawnSync('tar', ['-xf', archivePath, '-C', destDir], { stdio: 'inherit' });
    if (result.status !== 0) {
        process.exit(result.status ?? 1);
    }
}

function chmodBinDir(installRoot) {
    if (isWindows()) {
        return;
    }
    const binDir = path.join(installRoot, 'bin');
    if (!fs.existsSync(binDir)) {
        return;
    }
    for (const name of fs.readdirSync(binDir)) {
        const p = path.join(binDir, name);
        try {
            fs.chmodSync(p, 0o755);
        } catch {
            /* ignore */
        }
    }
}

/** macOS Gatekeeper — bỏ quarantine sau khi tải tarball */
function clearMacQuarantine(installRoot) {
    if (process.platform !== 'darwin' || !fs.existsSync(installRoot)) {
        return;
    }
    spawnSync('xattr', ['-cr', installRoot], { stdio: 'ignore' });
}

function installExtractedTree(innerPath) {
    if (fs.existsSync(INSTALL_ROOT)) {
        fs.rmSync(INSTALL_ROOT, { recursive: true, force: true });
    }
    fs.mkdirSync(path.dirname(INSTALL_ROOT), { recursive: true });
    fs.renameSync(innerPath, INSTALL_ROOT);
    clearMacQuarantine(INSTALL_ROOT);
    chmodBinDir(INSTALL_ROOT);
}

/** Sửa layout Windows nếu node/npm bị chuyển nhầm vào bin/ (npm.cmd cần node_modules cùng cấp) */
function repairWindowsBinLayout(installRoot) {
    if (!isWindows()) {
        return;
    }
    const binDir = path.join(installRoot, 'bin');
    const rootNode = path.join(installRoot, nodeBinaryName());
    if (!fs.existsSync(binDir) || fs.existsSync(rootNode)) {
        return;
    }
    if (!fs.existsSync(path.join(binDir, nodeBinaryName()))) {
        return;
    }
    for (const name of fs.readdirSync(binDir)) {
        fs.renameSync(path.join(binDir, name), path.join(installRoot, name));
    }
    fs.rmdirSync(binDir);
}

async function main() {
    if (process.env.UK_FE_GRADLE_NODE === '1') {
        const nodeExe = bundledNodeExe(ROOT);
        if (nodeExe && fs.existsSync(nodeExe)) {
            return;
        }
    }
    repairWindowsBinLayout(INSTALL_ROOT);
    clearMacQuarantine(INSTALL_ROOT);
    chmodBinDir(INSTALL_ROOT);
    const binDir = bundledNodeBinDir(ROOT);
    const npmExe = path.join(binDir, npmBinaryName());
    const nodeExe = bundledNodeExe(ROOT) ?? path.join(binDir, nodeBinaryName());
    if (fs.existsSync(nodeExe) && fs.existsSync(npmExe)) {
        const probe = spawnSync(nodeExe, ['-v'], { encoding: 'utf8' });
        if ((probe.status ?? 1) === 0) {
            console.log(`[node:install] Đã có sẵn: ${nodeExe} (${(probe.stdout || '').trim()})`);
            return;
        }
        console.log('[node:install] node có nhưng không chạy được — cài lại…');
    }
    if (fs.existsSync(nodeExe)) {
        console.log('[node:install] Có node nhưng thiếu npm — cài lại full dist…');
    }

    const slug = nodeDistSlug();
    const tmpDir = path.join(ROOT, '.tools', 'tmp');
    const innerName = extractedNodeDirName();

    fs.mkdirSync(tmpDir, { recursive: true });

    if (isWindows()) {
        const zip = `node-v${BUNDLED_NODE_VERSION}-${slug}.zip`;
        const zipUrl = `https://nodejs.org/dist/v${BUNDLED_NODE_VERSION}/${zip}`;
        const zipPath = path.join(tmpDir, zip);
        console.log(`[node:install] Windows — download ${zipUrl}`);
        await download(zipUrl, zipPath);
        extractArchive(zipPath, tmpDir);
        installExtractedTree(path.join(tmpDir, innerName));
    } else {
        const tgz = `node-v${BUNDLED_NODE_VERSION}-${slug}.tar.gz`;
        const url = `https://nodejs.org/dist/v${BUNDLED_NODE_VERSION}/${tgz}`;
        const tgzPath = path.join(tmpDir, tgz);
        console.log(`[node:install] ${process.platform}-${process.arch} — download ${url}`);
        await download(url, tgzPath);
        extractArchive(tgzPath, tmpDir);
        installExtractedTree(path.join(tmpDir, innerName));
    }

    const installed = bundledNodeExe(ROOT) ?? path.join(bundledNodeBinDir(ROOT), nodeBinaryName());
    const probe = spawnSync(installed, ['-v'], { encoding: 'utf8' });
    if ((probe.status ?? 1) !== 0) {
        console.error(`[node:install] node không chạy được: ${installed}`);
        if (process.platform === 'darwin') {
            console.error(`[node:install] macOS — thử: xattr -cr "${INSTALL_ROOT}"`);
        }
        process.exit(1);
    }
    console.log(`[node:install] OK → ${installed} (${(probe.stdout || '').trim()})`);
}

main().catch((e) => {
    console.error('[node:install]', e);
    process.exit(1);
});
