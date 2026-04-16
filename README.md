# Music Player

A minimal browser-based music player built with vanilla HTML, CSS, and JavaScript.

## Features

- Play / pause, previous, and next track controls
- Rotating album art with animated ring while playing
- Seek bar with live progress and time display (current / duration)
- Glassmorphism UI with animated background orbs
- Fully responsive — works on desktop, tablet, and mobile

## Project Structure

```
Music API/
├── index.html
├── style.css
├── script.js
├── cover/          # Album art (.jpg) — filename must match song name
│   ├── Gold Experience Réquiem  Flash Beats.jpg
│   ├── Feel So Close (Official Video).jpg
│   └── โลกทแบกไว.jpg
└── music/          # Audio files (.mp3) — filename must match song name
    ├── Gold Experience Réquiem  Flash Beats.mp3
    ├── Feel So Close (Official Video).mp3
    └── โลกทแบกไว.mp3
```

## Adding Songs

1. Drop the `.mp3` file into `music/` and the cover `.jpg` into `cover/`.
2. The filenames (without extension) **must match exactly**.
3. Add the song name to the `songs` array in `script.js`:

```js
const songs = [
  "Gold Experience Réquiem  Flash Beats",
  "Feel So Close (Official Video)",
  "โลกทแบกไว",
  "Your New Song Title",   // ← add here
];
```

## Running Locally

Open `index.html` directly in a browser, or serve it with any static file server to avoid CORS issues with local audio files:

```bash
# Node.js
npx serve .

# Python
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Tech Stack

- HTML5 Audio API
- CSS custom properties, `backdrop-filter`, `@keyframes`
- Vanilla JavaScript (no frameworks or build tools)
- [Font Awesome](https://fontawesome.com/) for icons
- [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
