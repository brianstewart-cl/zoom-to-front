# Zoom to Front

Click a Zoom meeting link and Zoom comes to the front, ready to join.

## The problem

Your important meeting is about to start. You click the Zoom link, but nothing happens. What? Zoom has silently opened the pre-meeting window for your meeting--but it's hidden away _behind_ all of your open, fullscreened apps.

When you click an app link, you expect the app to come to the front--especially if your meeting is about to start! `Zoom-to-front` makes Zoom do that, the way we all expect applications to behave.

In Zoom's case, when you click a link, it also opens a new browser tab, asking whether you want to open in the app or with the browser. This utility obviates that extra step, always opening in the app.

## What it does

Zoom to Front is a Chrome extension for macOS. With it, clicking a meeting link (`zoom.us/j/...`) does two things at once:

- **Skips the join page.** The link goes straight to the Zoom app, with no second click.
- **Brings Zoom to the front.** The pre-meeting window appears on top of your other apps. If you have it turned off in Zoom, the meeting window does.

The join page's tab stays open, so you can see which link was opened. You can [change that](#options).

## Requirements

- macOS
- Google Chrome
- Zoom
- Python 3

## Install

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose this folder.
3. Run `./install.sh`.
4. Check that the ID the script prints matches the ID on the extension's card.

Step 3 registers a small helper with Chrome. The helper is what brings Zoom to the front, because an extension can't do that itself. It runs with the `python3` on your `PATH`, so rerun the script if that Python moves or is removed.

### Without the helper

The extension still works if you skip step 3, with two differences:

- Chrome asks before opening Zoom. The first time, tick **Always allow** and click **Open**.
- Zoom may stay behind other apps.

## Options

To close the join page's tab once Zoom opens, tick **Close the tab after Zoom opens** in the extension's options. It is off by default.

To reach the options, do either of these:

- Right-click the extension's icon and choose **Options**.
- Click **Details** on its card in `chrome://extensions`, then **Extension options**.

## Uninstall

1. Run `./uninstall.sh`. It removes the helper's registration with Chrome and the launcher that the install wrote.
2. In `chrome://extensions`, click **Remove** on the extension's card.
3. Optionally, delete this folder.

## How it works

The tool has two parts:

- **The extension** runs on the join page. It turns the page's address into a `zoommtg://` link, which is the kind of link the Zoom app opens.
- **The helper** (`host/`) is a small Python script that Chrome starts on request. It opens that link, then tells macOS to bring Zoom to the front.

If the helper is missing or fails, the extension opens the link through Chrome.

Two diagrams show the flow: an [overview](docs/flowchart.svg) and a [step-by-step sequence](docs/sequence.svg).

## Development

Run the tests:

```sh
node --test
cd host && python3 -m unittest
```

## License

MIT. See [LICENSE](LICENSE).
