#!/bin/sh
# Registers the helper with Chrome so this folder's unpacked extension can call it.
set -eu
dir=$(cd "$(dirname "$0")" && pwd -P)
# Chrome derives an unpacked extension's ID from its folder path.
id=$(printf %s "$dir" | shasum -a 256 | cut -c1-32 | tr 0-9a-f a-p)

# Chrome started from the Dock sees only the system PATH, so find Python here,
# in the user's shell, and resolve shims (such as mise's) to the real interpreter.
if ! found=$(command -v python3); then
  echo "error: no python3 on PATH; install Python 3 and rerun" >&2
  exit 1
fi
if ! python=$("$found" -c 'import sys; assert sys.version_info[0] == 3; print(sys.executable)' 2>/dev/null) || [ -z "$python" ]; then
  echo "error: $found is not a working Python 3" >&2
  exit 1
fi

launcher="$dir/host/zoom_to_front_launcher"
cat > "$launcher" <<SH
#!/bin/sh
# Written by install-host.sh; rerun it if this Python moves or is removed.
exec "$python" "$dir/host/zoom_to_front_host.py" "\$@"
SH
chmod +x "$launcher"

target="$HOME/Library/Application Support/Google/Chrome/NativeMessagingHosts"
mkdir -p "$target"
cat > "$target/zoom_to_front.json" <<JSON
{
  "name": "zoom_to_front",
  "description": "Opens Zoom meeting links and brings Zoom to the front",
  "path": "$launcher",
  "type": "stdio",
  "allowed_origins": ["chrome-extension://$id/"]
}
JSON
echo "Using Python at $python"
echo "Registered helper for extension ID $id"
