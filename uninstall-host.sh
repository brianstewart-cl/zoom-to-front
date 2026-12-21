#!/bin/sh
# Undoes install-host.sh: removes Chrome's registration and the launcher.
# Leaves the extension and this folder alone. Safe to run more than once.
set -eu
dir=$(cd "$(dirname "$0")" && pwd -P)

for file in \
  "$HOME/Library/Application Support/Google/Chrome/NativeMessagingHosts/zoom_to_front.json" \
  "$dir/host/zoom_to_front_launcher"
do
  if [ -e "$file" ]; then
    rm -f "$file"
    echo "Removed $file"
  else
    echo "Already gone: $file"
  fi
done
