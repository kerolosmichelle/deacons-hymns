# deacons-hymns

A hymns player I built for our second-year deacons class (أسرة سنة تانية شمامسة) at the Deacons' School of Archangel Sourial and St. Mina, Omrania. The class needed one place to find the hymns for each term, and the phone signal inside the church is bad, so it had to work offline.

Live: https://deacons-hymns.vercel.app

## What it does

- Three terms of hymns: 10 for the first term, 13 for the second, 9 for the third.
- Each term has its own page and its own download button.
- Audio is embedded in the JS files, so a hymn plays without any network.
- A service worker caches the page and the audio after the first visit, so it opens from the home screen like an app.
- Installable as a PWA (manifest + icon).

## How it is built

Plain HTML, CSS and JavaScript, no framework and no build step.

- `index.html` holds the markup, the styles and the screen logic.
- `h_<term>.js` holds the hymn list and audio for one term (`h_tenousht.js`, `h_geef.js`, `h_khetam.js`, `h_tai.js`, `h_barak.js`, `h_maren.js`, `h_tengosht.js`).
- `assets.js` holds shared assets.
- `sw.js` is the service worker that caches everything.
- `capacitor.config.json` and `package.json` are there so the same page can be packaged as an Android APK with Capacitor.

## Running it

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

For the APK:

```bash
npm install
npx cap add android
npx cap sync
```

## Notes

The hymn content is specific to our class, so the text and the recordings are what we use in the service. The code is the part that is reusable.
