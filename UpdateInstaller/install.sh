#!/bin/sh
# Usage: install.sh <zip> <sha256> <version> <app>
# Replaces <app> with the verified ProxiMeeting.app inside <zip>. Runs as root for administrator installs.
set -eu
zip=$1 sha=$2 version=$3 app=$4

# /private/tmp is sticky, so nobody else can swap the copy between the checksum and the install.
work=$(mktemp -d /private/tmp/ProxiMeeting.XXXXXX)
trap 'rm -rf "$work"' EXIT

cp "$zip" "$work/update.zip"
echo "$sha  $work/update.zip" | shasum -a 256 -c - >/dev/null
ditto -x -k "$work/update.zip" "$work/new"
new="$work/new/ProxiMeeting.app"
[ "$(plutil -extract CFBundleShortVersionString raw "$new/Contents/Info.plist")" = "$version" ]

# Keep the current owner, so a root install does not block later unprivileged updates.
if [ "$(id -u)" = 0 ]; then
	chown -R "$(stat -f %u:%g "$app")" "$new"
fi

mv "$app" "$work/old"
if ! mv "$new" "$app"; then
	# Never delete the only remaining copy if it cannot be put back.
	mv "$work/old" "$app" || trap - EXIT
	exit 1
fi
