# Zoom App Launcher

A Chrome extension that opens Zoom meeting links (`zoom.us/j/...`) straight in the Zoom app, skipping the "Join meeting" page, and closes the tab once Zoom comes to the front (once Chrome loses focus).

## Install

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose this folder.

The first time, Chrome may ask to open zoom.us.app: tick **Always allow** and click **Open**.

## Test

```sh
node --test
```
