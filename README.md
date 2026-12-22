<p align="center">
  <img src="icons/icon512.png" width="128" alt="Scroll Reel logo">
</p>

<h1 align="center">Scroll Reel</h1>

<p align="center">
  A one-click browser extension that smoothly scrolls any web page from top to bottom, with every animation playing.<br>
  Made for screen recordings, product demos and social clips.
</p>

---

## Features

- **Smooth scrolling:** the scroll eases in and out instead of jumping, at about 300px per second. It always lasts between 4 and 40 seconds.
- **Animations play:** videos play muted and on loop, CSS and Web Animations restart from the beginning, and animations that start when an element scrolls into view play as the page moves.
- **No blank gaps:** lazy-loaded images load before the scroll starts.
- **Clean picture:** the scrollbar and mouse cursor are hidden while it runs.
- **Pages that grow:** if more content loads during the scroll (infinite scroll, late images), it carries on to the new bottom.
- **App-style pages:** if the page scrolls inside a panel rather than the whole window, it finds that panel and scrolls it.
- **Timed for recording:** there's a 0.8s pause before the scroll starts and a 1.5s hold on the last frame, so your clip starts and ends cleanly.
- **Tiny and private:** about 50 lines of code, no tracking, no network requests. It only runs on the tab you click it on.

## Install

Scroll Reel isn't on the Chrome Web Store, so you load it from this folder. It works in Chrome, Edge, Brave, Arc and other Chromium browsers.

1. Download this repo (**Code → Download ZIP** and unzip it, or `git clone`).
2. Open `chrome://extensions` (or `edge://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the `smooth-scroll-reel` folder.
5. Pin **Scroll Reel** to your toolbar.

## Usage

1. Open the page you want to record and scroll to where you want to start.
2. Start your screen recorder.
3. Click the **Scroll Reel** icon.
4. To stop early, press **Esc** or click the icon again.

### Tips for good recordings

- Record at a fixed window size (for example 1920×1080) so pages lay out the same way each time.
- Move the mouse outside the window. The cursor is hidden anyway, but this stops hover effects from triggering.
- For best results, reload the page first so animations that only run once start fresh.

## Configuration

The settings are at the top of the scroll logic in [`background.js`](background.js):

| Setting | Default | Where |
| --- | --- | --- |
| Scroll speed | `300` px/s | `/ 300) * 1000` |
| Minimum / maximum duration | `4000` / `40000` ms | `Math.min(Math.max(…, 4000), 40000)` |
| Pause before scrolling | `800` ms | last `setTimeout` |
| Hold at the bottom | `1500` ms | `setTimeout(stop, 1500)` |
| Easing curve | easeInOutCubic | `ease` function |

After editing, click the reload button on the extension's card in `chrome://extensions`.

## How it works

Clicking the toolbar icon runs a single function in the current tab using `chrome.scripting.executeScript`. The function:

1. Adds a style tag that hides the scrollbar and cursor.
2. Plays videos, restarts animations from `document.getAnimations()`, and switches lazy images to eager loading.
3. Finds the element that actually scrolls: the document, or failing that the biggest scrollable container.
4. Scrolls it with `requestAnimationFrame`, reading the page height again on every frame so content that loads late is included.
5. Removes everything it added when it finishes or you stop it.

### Permissions

| Permission | Why |
| --- | --- |
| `activeTab` | Gives access to the current tab only, and only when you click the icon |
| `scripting` | Lets it run the scroll script in that tab |

## Limitations

- Browsers don't allow extensions to run on `chrome://` pages or the Chrome Web Store.
- Sites that take over scrolling with their own smooth-scroll library may fight the extension or ignore it.
- Animations started by JavaScript timers (rather than CSS or Web Animations) can't be restarted. Reload the page instead.

## License

[MIT](LICENSE)
