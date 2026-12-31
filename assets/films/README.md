# The effect films

The code that made `public/films`, kept so that a film can be changed later. The site does not use it. The paths inside point to a working folder.

One standard for all of them: pale ground #f3f1fb, white, black #17171b and four violets, simple solid shapes, one light, one soft shadow, one clear subject, no texture.

- `stagec.js` is the camera. It renders each frame several times with small changes of light and time, and averages them.
- `clean.js` and `clean2.js` have the video effects, `clean3.js` the website effects.
- `renderc.mjs` writes the frames with headless Chromium, `encodec.sh` turns them into loops and stills.
