# Chess Crush landing page

Static site (no build step) deployed on Vercel.

- `config.js` – store links, privacy policy URL, support email. **The only file to edit when links change.**
- `index.html`, `styles.css`, `main.js` – the page.
- `get/` – `/get` sends phones straight to their store (use it in social bios, ads and QR codes).
- `assets/` – images made from the game's real screens (see the game repo's `store/screenshots/make_panels.py`).

Preview locally: `python3 -m http.server 8000`, then open http://localhost:8000.

When Apple approves the app, paste its App Store link into `config.js` (`appStoreUrl`)
and push. The "Coming soon" labels disappear and `/get` starts sending iPhones to the App Store.
