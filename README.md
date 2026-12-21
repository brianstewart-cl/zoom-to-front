# Zoom to Front

A Chrome extension that opens Zoom meeting links (`zoom.us/j/...`) straight in the Zoom app, skipping the "Join meeting" page, and brings Zoom to the front. The tab stays open, so you can see which link it opened.

Requires macOS and Python 3.

## Install

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose this folder.
3. Run `./install-host.sh`. It registers a small helper (`host/`) that opens the meeting and brings Zoom to the front, which an extension can't do itself. It runs the helper with the `python3` on your `PATH`, so rerun it if that Python moves or is removed. Check that the ID it prints matches the one on the extension's card.

Without the helper, the extension still opens Zoom through Chrome: the first time, tick **Always allow** and click **Open**. Zoom then may not come to the front if it was already running.

## Test

```sh
node --test
cd host && python3 -m unittest
```
