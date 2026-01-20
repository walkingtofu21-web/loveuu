const audio = document.getElementById("global-audio");
const playBtn = document.getElementById("playToggle");

// restore waktu lagu
const savedTime = localStorage.getItem("musicTime");
if (savedTime) {
  audio.currentTime = parseFloat(savedTime);
}

// restore status play
const isPlaying = localStorage.getItem("musicPlaying");
if (isPlaying === "true") {
  audio.volume = 0.5;
  audio.play().catch(() => {});
  playBtn.textContent = "⏸";
}

// simpan waktu lagu tiap 1 detik
setInterval(() => {
  localStorage.setItem("musicTime", audio.currentTime);
}, 1000);

// toggle play
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.volume = 0.5;
    audio.play();
    localStorage.setItem("musicPlaying", "true");
    playBtn.textContent = "⏸";
  } else {
    audio.pause();
    localStorage.setItem("musicPlaying", "false");
    playBtn.textContent = "▶";
  }
});
audio.volume = 0.5; // aman
