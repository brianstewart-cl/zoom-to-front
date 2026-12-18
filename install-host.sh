#!/bin/sh
# Registers the helper with Chrome so this folder's unpacked extension can call it.
set -eu
dir=$(cd "$(dirname "$0")" && pwd -P)
# Chrome derives an unpacked extension's ID from its folder path.
id=$(printf %s "$dir" | shasum -a 256 | cut -c1-32 | tr 0-9a-f a-p)
target="$HOME/Library/Application Support/Google/Chrome/NativeMessagingHosts"
mkdir -p "$target"
cat > "$target/zoom_app_launcher.json" <<JSON
{
  "name": "zoom_app_launcher",
  "description": "Opens Zoom meeting links and brings Zoom to the front",
  "path": "$dir/host/zoom_app_launcher_host.py",
  "type": "stdio",
  "allowed_origins": ["chrome-extension://$id/"]
}
JSON
echo "Registered helper for extension ID $id"
