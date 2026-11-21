#!/usr/bin/env bash
# Cài Node LTS vào .tools/node/ — macOS / Linux, không cần npm (chỉ curl + tar).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
PKG_JSON="$ROOT/package.json"
VERSION="20.19.0"
if [[ -f "$PKG_JSON" ]]; then
  if command -v python3 >/dev/null 2>&1; then
    VERSION="$(python3 -c "import json; print(json.load(open('$PKG_JSON')).get('volta',{}).get('node','20.19.0'))")"
  elif command -v node >/dev/null 2>&1; then
    VERSION="$(node -e "const p=require('$PKG_JSON'); console.log(p.volta?.node||'20.19.0');")"
  fi
fi

OS="$(uname -s | tr '[:upper:]' '[:lower:]')"
case "$(uname -m)" in
  x86_64|amd64) ARCH="x64" ;;
  arm64|aarch64) ARCH="arm64" ;;
  *) echo "[node:install] Unsupported arch: $(uname -m)" >&2; exit 1 ;;
esac
case "$OS" in
  darwin) SLUG="darwin-$ARCH" ;;
  linux) SLUG="linux-$ARCH" ;;
  *) echo "[node:install] Unsupported OS: $OS" >&2; exit 1 ;;
esac

INSTALL_ROOT="$ROOT/.tools/node/$VERSION"
NODE_BIN="$INSTALL_ROOT/bin/node"
NPM_BIN="$INSTALL_ROOT/bin/npm"
if [[ -x "$NODE_BIN" && -x "$NPM_BIN" ]]; then
  if "$NODE_BIN" -v >/dev/null 2>&1; then
    echo "[node:install] Already installed: $("$NODE_BIN" -v) at $NODE_BIN"
    exit 0
  fi
  echo "[node:install] node exists but cannot execute — clearing quarantine…"
  if [[ "$OS" == "darwin" ]]; then
    xattr -cr "$INSTALL_ROOT" 2>/dev/null || true
  fi
  chmod -R u+rx "$INSTALL_ROOT/bin" 2>/dev/null || true
  if "$NODE_BIN" -v >/dev/null 2>&1; then
    echo "[node:install] OK after fix → $("$NODE_BIN" -v)"
    exit 0
  fi
fi
if [[ -x "$NODE_BIN" ]]; then
  echo "[node:install] node exists but npm missing — reinstalling full dist…"
fi

TGZ="node-v${VERSION}-${SLUG}.tar.gz"
URL="https://nodejs.org/dist/v${VERSION}/${TGZ}"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "[node:install] Download $URL"
curl -fsSL "$URL" -o "$TMP/$TGZ"
tar -xzf "$TMP/$TGZ" -C "$TMP"
INNER="$TMP/node-v${VERSION}-${SLUG}"
rm -rf "$INSTALL_ROOT"
mkdir -p "$(dirname "$INSTALL_ROOT")"
mv "$INNER" "$INSTALL_ROOT"
if [[ "$OS" == "darwin" ]]; then
  xattr -cr "$INSTALL_ROOT" 2>/dev/null || true
fi
chmod -R u+rx "$INSTALL_ROOT/bin" 2>/dev/null || true
if ! "$NODE_BIN" -v >/dev/null 2>&1; then
  echo "[node:install] node không chạy được tại $NODE_BIN" >&2
  echo "[node:install] macOS — thử: xattr -cr \"$INSTALL_ROOT\" && chmod +x \"$NODE_BIN\"" >&2
  exit 1
fi
echo "[node:install] OK → $NODE_BIN ($("$NODE_BIN" -v))"
