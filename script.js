const musicContainer = document.getElementById("music-container");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const audio = document.getElementById("audio");
const progress = document.getElementById("progress");
const progressThumb = document.getElementById("progress-thumb");
const progressContainer = document.getElementById("progress-container");
const title = document.getElementById("title");
const cover = document.getElementById("cover");
const icon = document.getElementById("icon");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const songIndexEl = document.getElementById("song-index");

const songs = [
  "Gold Experience Réquiem  Flash Beats",
  "Feel So Close (Official Video)",
  "โลกทแบกไว",
];
let index = 0;

function fmt(s) {
  if (isNaN(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

function loadSongs(song) {
  title.innerText = song;
  cover.src = `./cover/${song}.jpg`;
  audio.src = `./music/${song}.mp3`;
  songIndexEl.textContent = `${index + 1} / ${songs.length}`;
  currentTimeEl.textContent = "0:00";
  durationEl.textContent = "0:00";
  progress.style.width = "0%";
  progressThumb.style.left = "0%";
  updateNavButtons();
}

function updateNavButtons() {
  prevBtn.disabled = index <= 0;
  nextBtn.disabled = index >= songs.length - 1;
}

function pauseSong() {
  musicContainer.classList.remove("play");
  icon.classList.replace("fa-pause", "fa-play");
  audio.pause();
}

function playSong() {
  musicContainer.classList.add("play");
  icon.classList.replace("fa-play", "fa-pause");
  audio.play();
}

loadSongs(songs[index]);

playBtn.addEventListener("click", () => {
  if (musicContainer.classList.contains("play")) {
    pauseSong();
  } else {
    playSong();
  }
});

prevBtn.addEventListener("click", () => {
  if (index <= 0) return;
  index--;
  loadSongs(songs[index]);
  playSong();
});

nextBtn.addEventListener("click", () => {
  if (index >= songs.length - 1) return;
  index++;
  loadSongs(songs[index]);
  playSong();
});

audio.addEventListener("timeupdate", () => {
  const { duration, currentTime } = audio;
  const pct = duration ? (currentTime / duration) * 100 : 0;
  progress.style.width = `${pct}%`;
  progressThumb.style.left = `${pct}%`;
  currentTimeEl.textContent = fmt(currentTime);
  if (!isNaN(duration)) durationEl.textContent = fmt(duration);
});

progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  audio.currentTime = (clickX / width) * audio.duration;
});
