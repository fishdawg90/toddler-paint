# Toddler Paint

Finger paint, smudge colours and place emoji stickers. The app runs offline after its first online visit. It stores one current picture in this browser on this device.

- **Paint** switches to painting. Use the colours, brush, or rainbow button at the bottom.
- **Stickers** opens animals, vehicles and magic. Pick an emoji and tap the paper.
- Hold **↻** for a fresh page. Hold the lock in the top right for grown-up controls, including Undo, more brush settings and PNG download. You can optionally enter a name for the signature. Tap the closed lock to return to play.
- For a stronger lock on a Galaxy device, enable app pinning in Settings. Open the installed app, open Recents, tap its icon, then choose **Pin this app**.

## Publish and install

Publish the root of the default branch under **Settings → Pages → Deploy from a branch**. On Android, open the published URL in Chrome and choose **Install app** from the menu. Installation and offline caching use the HTTPS GitHub Pages URL. You can also open `index.html` directly for drawing and stickers.

For changes to files cached offline, increment the version in `sw.js`. Chrome applies updates when the existing app windows have closed.
