#!/bin/bash
set -e

# Always use paths relative to this script (repo root), not the caller's cwd.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Local default matches Makefile (beta beside release). CI/release: APP_NAME=ProxiMeeting ./build.sh
APP_NAME="${APP_NAME:-ProxiMeetingBeta}"
APP="${APP_NAME}.app"

# ── Check for Swift compiler ──────────────────────────────────────────────────
if ! command -v swiftc &> /dev/null; then
    echo "Error: Swift compiler not found."
    echo "Install Xcode Command Line Tools and try again:"
    echo "  xcode-select --install"
    exit 1
fi

make build APP_NAME="$APP_NAME"

# ── Optional: install to /Applications ───────────────────────────────────────
read -r -p "Install to /Applications? [y/N] " answer
if [[ "$answer" =~ ^[Yy]$ ]]; then
    echo "==> Installing to /Applications..."
    pkill -x "$APP_NAME" 2>/dev/null || true
    pkill -x ProxiMeeting 2>/dev/null || true
    pkill -x MeetingTrayTest 2>/dev/null || true
    cp -r "$APP" /Applications/
    echo "Installed. Launching..."
    open "/Applications/$APP_NAME.app"
else
    echo "To install manually:"
    echo "  cp -r $APP /Applications/"
    echo "  open /Applications/$APP_NAME.app"
fi
