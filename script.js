const songs = [
  { title: "Chartbuster",       artist: "New hindi song",                 src: "songs/song1.mp3.mp3" },
  { title: "Boom Shaka",        artist: "Released new indian song",       src: "songs/song2 .mp3.mp3" },
  { title: "Raksha Badhan",     artist: "Raksha bandhan indian famous song", src: "songs/song3.mp3.mp3" },
  { title: "Main vapas",        artist: "Irshad kamil, A.R....",           src: "songs/song4.mp3.mp3" },
  { title: "Cocktail 2",        artist: "Pritam, new song",                src: "songs/song5.mp3.mp3" },
  { title: "Awarapan 2",        artist: "Mitoon, pritam",                  src: "songs/song6.mp3.mp3" },
  { title: "Musafir Cafe",      artist: "Various, artist",                 src: "songs/song7.mp3.mp3" }
];

const audio = new Audio();
let currentIndex = 0;

const cards = document.querySelectorAll(".card");
const songInfoDiv = document.querySelector(".songinfo");
const songTimeDiv = document.querySelector(".songtime");
const barButtons = document.querySelectorAll(".playbutton button");
const prevBtn = barButtons[0];
const playBarBtn = barButtons[1];
const nextBtn = barButtons[2];
const seekbar = document.getElementById("seekbar");
const songTimeText = document.getElementById("songTimeText");

const playIconSrc = "assets/play button/play-button.svg";
const pauseIconSrc = "assets/play button/pause.png";

function loadSong(index) {
  const song = songs[index];
  if (!song) return;

  currentIndex = index;
  audio.src = song.src;
  const cardImgSrc = cards[index].querySelector("img").src;

  songInfoDiv.innerHTML = `
    <img src="${cardImgSrc}" alt="${song.title} cover">
    <div class="song-details">
      <p class="song-title">${song.title}</p>
      <p class="song-artist">${song.artist}</p>
    </div>
  `;

  cards.forEach((card, cardIndex) => {
    card.classList.toggle("is-active", cardIndex === index);
  });

  seekbar.value = 0;
  songTimeText.textContent = `0:00 / 0:00`;
  document.title = `${song.title} - Spotify`;
}

async function playAudio() {
  try {
    await audio.play();
  } catch (error) {
    console.error("Unable to play audio:", error);
    setPlayIcon(false);
  }
}

function setPlayIcon(isPlaying) {
  const icon = playBarBtn.querySelector("img");
  icon.src = isPlaying ? pauseIconSrc : playIconSrc;
  playBarBtn.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
}

async function togglePlay() {
  if (!audio.src) loadSong(currentIndex);

  if (audio.paused) {
    await playAudio();
  } else {
    audio.pause();
  }
}

function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  playAudio();
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  playAudio();
}

cards.forEach((card, i) => {
  card.addEventListener("click", () => {
    currentIndex = i;
    loadSong(i);
    playAudio();
  });

  card.querySelector(".play-btn").addEventListener("click", (event) => {
    event.stopPropagation();
    currentIndex = i;
    loadSong(i);
    playAudio();
  });
});

playBarBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

function formatTime(sec) {
  if (!Number.isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

audio.addEventListener("timeupdate", () => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    seekbar.value = ((audio.currentTime / audio.duration) * 100).toString();
  }
  songTimeText.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
});

seekbar.addEventListener("input", () => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    audio.currentTime = (Number(seekbar.value) / 100) * audio.duration;
  }
});

audio.addEventListener("play", () => setPlayIcon(true));
audio.addEventListener("pause", () => setPlayIcon(false));
audio.addEventListener("loadedmetadata", () => {
  songTimeText.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
});

audio.addEventListener("ended", nextSong);
loadSong(0);

// ==========================================
// DUMMY INTERACTIONS (Navbar, Search, Sidebar)
// ==========================================

const navLinks = document.querySelectorAll(".navflex li a:not(.btn)");
navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const linkText = link.innerText;
    alert(`🚧 The "${linkText}" page is under construction!`);
  });
});

const signupBtn = document.querySelector(".btn-signup");
const loginBtn = document.querySelector(".btn-login");

signupBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const email = prompt("Enter your email to Sign Up:");
  if (email) alert(`Success! Verification link sent to ${email}. (Dummy)`);
});

loginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const user = prompt("Enter your username:");
  if (user) alert(`Welcome back, ${user}! (Dummy Login)`);
});

const searchInput = document.getElementById("input");
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();

  cards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    card.hidden = query !== "" && !text.includes(query);
  });
});

const createPlaylistBtn = document.querySelector(".box:not(.box2) button");
createPlaylistBtn.addEventListener("click", () => {
  const playlistName = prompt("Name your new playlist:");
  if (playlistName) {
    alert(`✅ Playlist "${playlistName}" created successfully! (Dummy)`);
  }
});

const browsePodcastBtn = document.querySelector(".box2 button");
browsePodcastBtn.addEventListener("click", () => {
  alert("🎙️ Loading the top podcasts for you... (Dummy feature)");
});

const libraryPlusBtn = document.querySelector(".library button");
libraryPlusBtn.addEventListener("click", () => {
  alert("➕ Add to Library feature coming soon!");
});

const footerLinks = document.querySelectorAll(".leftfooter span");
footerLinks.forEach(link => {
  link.addEventListener("click", () => {
    alert(`📄 Opening the ${link.innerText} document...`);
  });
});

const langBtn = document.querySelector(".engbutton button");
langBtn.addEventListener("click", () => {
  alert("🌐 Language settings will be available soon!");
});

const homeBtn = document.querySelector(".icon-btn");
homeBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});




