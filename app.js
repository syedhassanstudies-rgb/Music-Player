/* ── Track Data ──────────────────────────────────────────────────────────── */
const TRACKS = [
  { id:1,  title:"Neon Drift",         artist:"Synthex",    genre:"Electronic", duration:214, emoji:"🌃", bg:"linear-gradient(135deg,#0d1b2a,#1b3a4b)", recent:true,  fav:true  },
  { id:2,  title:"Midnight Protocol",  artist:"HEXAGON",    genre:"Electronic", duration:183, emoji:"⬡",  bg:"linear-gradient(135deg,#1a0030,#3d0060)", recent:true,  fav:false },
  { id:3,  title:"Ghost City",         artist:"Vapor Trail",genre:"Synthwave",  duration:256, emoji:"👻", bg:"linear-gradient(135deg,#2a0a2e,#6b21a8)", recent:false, fav:true  },
  { id:4,  title:"Concrete Wave",      artist:"UrbanPulse", genre:"Hip-Hop",    duration:199, emoji:"🌊", bg:"linear-gradient(135deg,#0f0f0f,#2d2d2d)", recent:true,  fav:false },
  { id:5,  title:"Deep Focus",         artist:"MindState",  genre:"Ambient",    duration:312, emoji:"🧠", bg:"linear-gradient(135deg,#001628,#004466)", recent:false, fav:true  },
  { id:6,  title:"Solar Winds",        artist:"Cosmos",     genre:"Ambient",    duration:287, emoji:"☀️", bg:"linear-gradient(135deg,#1a1000,#5a3a00)", recent:false, fav:false },
  { id:7,  title:"Jazz Café 3AM",      artist:"Blue Note",  genre:"Jazz",       duration:241, emoji:"🎷", bg:"linear-gradient(135deg,#1a0a00,#4a2800)", recent:true,  fav:true  },
  { id:8,  title:"Street Level",       artist:"UrbanPulse", genre:"Hip-Hop",    duration:176, emoji:"🏙️", bg:"linear-gradient(135deg,#0a0a0a,#252525)", recent:false, fav:false },
  { id:9,  title:"Voltage",            artist:"Synthex",    genre:"Electronic", duration:203, emoji:"⚡", bg:"linear-gradient(135deg,#1a1a00,#4a4a00)", recent:false, fav:true  },
  { id:10, title:"Autumn Rain",        artist:"Lyra",       genre:"Ambient",    duration:334, emoji:"🍂", bg:"linear-gradient(135deg,#1a0800,#4a2000)", recent:true,  fav:false },
  { id:11, title:"Frequency 7",        artist:"HEXAGON",    genre:"Electronic", duration:228, emoji:"📡", bg:"linear-gradient(135deg,#001a1a,#004444)", recent:false, fav:false },
  { id:12, title:"Velvet Smoke",       artist:"Blue Note",  genre:"Jazz",       duration:263, emoji:"🎺", bg:"linear-gradient(135deg,#0a001a,#220044)", recent:false, fav:true  },
  { id:13, title:"Blade Runner Dreams",artist:"Vapor Trail",genre:"Synthwave",  duration:298, emoji:"🌆", bg:"linear-gradient(135deg,#1a001a,#500050)", recent:true,  fav:false },
  { id:14, title:"Cypher Season",      artist:"MindState",  genre:"Hip-Hop",    duration:212, emoji:"🔐", bg:"linear-gradient(135deg,#080808,#1e1e1e)", recent:false, fav:false },
  { id:15, title:"Deep Blue",          artist:"Cosmos",     genre:"Ambient",    duration:355, emoji:"🔵", bg:"linear-gradient(135deg,#000020,#000060)", recent:true,  fav:true  },
  { id:16, title:"Circuit Breaker",    artist:"Synthex",    genre:"Electronic", duration:191, emoji:"🔌", bg:"linear-gradient(135deg,#001a00,#004400)", recent:false, fav:false },
  { id:17, title:"Midnight Sax",       artist:"Blue Note",  genre:"Jazz",       duration:277, emoji:"🌙", bg:"linear-gradient(135deg,#001a1a,#003333)", recent:false, fav:false },
  { id:18, title:"Trap God",           artist:"UrbanPulse", genre:"Hip-Hop",    duration:185, emoji:"👑", bg:"linear-gradient(135deg,#1a0000,#440000)", recent:true,  fav:true  },
  { id:19, title:"Hyperspace",         artist:"HEXAGON",    genre:"Electronic", duration:222, emoji:"🚀", bg:"linear-gradient(135deg,#00001a,#000044)", recent:false, fav:false },
  { id:20, title:"Dreamscape",         artist:"Lyra",       genre:"Ambient",    duration:401, emoji:"💫", bg:"linear-gradient(135deg,#0a0020,#200040)", recent:true,  fav:true  },
];

/* ── App State ───────────────────────────────────────────────────────────── */
let state = {
  currentIdx: -1,
  isPlaying: false,
  isShuffle: false,
  isRepeat: false,
  volume: 80,
  progress: 0,
  elapsed: 0,
  filter: 'all',
  genreFilter: 'all',
  searchQuery: '',
  sort: 'default',
  filteredTracks: [...TRACKS],
  timer: null,
};

/* ── Utilities ───────────────────────────────────────────────────────────── */
function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

function getCurrentTrack() {
  return state.currentIdx >= 0 ? TRACKS[state.currentIdx] : null;
}

/* ── Filtering & Sorting ─────────────────────────────────────────────────── */
function applyFilters() {
  let tracks = [...TRACKS];
  if (state.genreFilter !== 'all')       tracks = tracks.filter(t => t.genre === state.genreFilter);
  if (state.filter === 'favorites')      tracks = tracks.filter(t => t.fav);
  if (state.filter === 'recent')         tracks = tracks.filter(t => t.recent);
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    tracks = tracks.filter(t =>
      t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)
    );
  }
  if (state.sort === 'title')    tracks.sort((a, b) => a.title.localeCompare(b.title));
  else if (state.sort === 'artist')   tracks.sort((a, b) => a.artist.localeCompare(b.artist));
  else if (state.sort === 'duration') tracks.sort((a, b) => a.duration - b.duration);
  state.filteredTracks = tracks;
}

/* ── Rendering ───────────────────────────────────────────────────────────── */
function renderTracks() {
  applyFilters();
  const list      = document.getElementById('trackList');
  const noResults = document.getElementById('noResults');

  if (state.filteredTracks.length === 0) {
    list.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }
  noResults.style.display = 'none';

  list.innerHTML = state.filteredTracks.map((t, i) => {
    const isActive   = t === getCurrentTrack();
    const activeClass = isActive ? 'active' : '';
    const barsClass   = (isActive && !state.isPlaying) ? 'paused' : '';
    return `
      <div class="track-item ${activeClass}" onclick="selectTrack(${TRACKS.indexOf(t)})">
        <div class="track-num">
          <span class="track-num-text">${i + 1}</span>
          <div class="playing-bars ${barsClass}">
            <div class="bar"></div><div class="bar"></div><div class="bar"></div>
          </div>
        </div>
        <div class="track-art" style="background:${t.bg}">${t.emoji}</div>
        <div class="track-info">
          <div class="track-name">${t.title}</div>
          <div class="track-artist">${t.artist}</div>
        </div>
        <div class="track-genre">${t.genre}</div>
        <div class="track-duration">${formatTime(t.duration)}</div>
      </div>`;
  }).join('');
}

function renderQueue() {
  const list   = document.getElementById('queueList');
  const upNext = TRACKS.filter((t, i) => i > state.currentIdx).slice(0, 8);

  if (upNext.length === 0) {
    list.innerHTML = '<div style="color:var(--muted);font-size:0.8rem;text-align:center;padding:20px">Queue is empty</div>';
    return;
  }
  list.innerHTML = upNext.map(t => {
    const isActive = t === getCurrentTrack();
    return `
      <div class="queue-item ${isActive ? 'active' : ''}" onclick="selectTrack(${TRACKS.indexOf(t)})">
        <div class="queue-art" style="background:${t.bg}">${t.emoji}</div>
        <div class="queue-info">
          <div class="queue-name">${t.title}</div>
          <div class="queue-artist">${t.artist}</div>
        </div>
        <div class="queue-dur">${formatTime(t.duration)}</div>
      </div>`;
  }).join('');
}

function updateNowPlaying() {
  const t = getCurrentTrack();
  if (!t) return;

  const artEl = document.getElementById('npArt');
  artEl.style.background  = t.bg;
  artEl.textContent        = t.emoji;

  document.getElementById('npTitle').textContent       = t.title;
  document.getElementById('npArtist').textContent      = t.artist;
  document.getElementById('totalTime').textContent     = formatTime(t.duration);
  document.getElementById('progressFill').style.width  = '0%';
  document.getElementById('currentTime').textContent   = '0:00';

  if (state.isPlaying) artEl.classList.add('spinning');
  else                 artEl.classList.remove('spinning');

  syncPlayIcon();
}

function syncPlayIcon() {
  const icon = document.getElementById('playIcon');
  if (state.isPlaying) {
    icon.innerHTML = '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>';
  } else {
    icon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"/>';
  }
}

/* ── Playback ────────────────────────────────────────────────────────────── */
function selectTrack(idx) {
  state.currentIdx = idx;
  state.elapsed    = 0;
  state.progress   = 0;
  state.isPlaying  = true;
  updateNowPlaying();
  startTimer();
  renderTracks();
  renderQueue();
}

function startTimer() {
  clearInterval(state.timer);
  const t = getCurrentTrack();
  if (!t || !state.isPlaying) return;

  state.timer = setInterval(() => {
    state.elapsed++;
    if (state.elapsed >= t.duration) {
      state.elapsed = t.duration;
      clearInterval(state.timer);
      if (state.isRepeat) { state.elapsed = 0; startTimer(); }
      else                { nextTrack(); }
      return;
    }
    state.progress = (state.elapsed / t.duration) * 100;
    document.getElementById('progressFill').style.width  = state.progress + '%';
    document.getElementById('currentTime').textContent   = formatTime(state.elapsed);
  }, 1000);
}

function togglePlay() {
  if (state.currentIdx === -1) {
    if (TRACKS.length > 0) selectTrack(0);
    return;
  }
  state.isPlaying = !state.isPlaying;
  const artEl = document.getElementById('npArt');
  if (state.isPlaying) { startTimer(); artEl.classList.add('spinning'); }
  else                 { clearInterval(state.timer); artEl.classList.remove('spinning'); }
  syncPlayIcon();
  renderTracks();
}

function nextTrack() {
  state.currentIdx = state.isShuffle
    ? Math.floor(Math.random() * TRACKS.length)
    : (state.currentIdx + 1) % TRACKS.length;
  state.elapsed   = 0;
  state.isPlaying = true;
  updateNowPlaying();
  startTimer();
  renderTracks();
  renderQueue();
}

function prevTrack() {
  if (state.elapsed > 3) {
    state.elapsed  = 0;
    state.progress = 0;
    startTimer();
    updateNowPlaying();
    return;
  }
  state.currentIdx = (state.currentIdx - 1 + TRACKS.length) % TRACKS.length;
  state.elapsed    = 0;
  state.isPlaying  = true;
  updateNowPlaying();
  startTimer();
  renderTracks();
  renderQueue();
}

function seekTo(e) {
  const t = getCurrentTrack();
  if (!t) return;
  const rect     = e.currentTarget.getBoundingClientRect();
  const pct      = (e.clientX - rect.left) / rect.width;
  state.elapsed  = Math.floor(pct * t.duration);
  state.progress = pct * 100;
  document.getElementById('progressFill').style.width = state.progress + '%';
  document.getElementById('currentTime').textContent  = formatTime(state.elapsed);
  if (state.isPlaying) startTimer();
}

/* ── Controls ────────────────────────────────────────────────────────────── */
function toggleShuffle() {
  state.isShuffle = !state.isShuffle;
  document.getElementById('shuffleBtn').classList.toggle('active', state.isShuffle);
}

function toggleRepeat() {
  state.isRepeat = !state.isRepeat;
  document.getElementById('repeatBtn').classList.toggle('active', state.isRepeat);
}

function setVolume(v) {
  state.volume = v;
  document.getElementById('volumeSlider').style.background =
    `linear-gradient(to right, var(--accent) ${v}%, var(--surface2) ${v}%)`;
}

/* ── Search, Sort & Filter ───────────────────────────────────────────────── */
function handleSearch() {
  state.searchQuery = document.getElementById('searchInput').value;
  renderTracks();
}

function handleSort() {
  state.sort = document.getElementById('sortSelect').value;
  renderTracks();
}

function filterAll() {
  state.filter      = 'all';
  state.genreFilter = 'all';
  document.getElementById('sectionTitle').textContent = 'All Tracks';
  document.querySelectorAll('.nav-item').forEach((el, i)       => el.classList.toggle('active', i === 0));
  document.querySelectorAll('.category-chip').forEach((el, i)  => el.classList.toggle('active', i === 0));
  renderTracks();
}

function filterFavorites() {
  state.filter = 'favorites';
  document.getElementById('sectionTitle').textContent = 'Favorites';
  document.querySelectorAll('.nav-item').forEach((el, i) => el.classList.toggle('active', i === 1));
  renderTracks();
}

function filterRecent() {
  state.filter = 'recent';
  document.getElementById('sectionTitle').textContent = 'Recently Played';
  document.querySelectorAll('.nav-item').forEach((el, i) => el.classList.toggle('active', i === 2));
  renderTracks();
}

function filterGenre(genre, el) {
  state.genreFilter = genre;
  state.filter      = 'all';
  document.getElementById('sectionTitle').textContent = genre === 'all' ? 'All Tracks' : genre;
  document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.nav-item').forEach((c, i) => c.classList.toggle('active', i === 0));
  renderTracks();
}

/* ── Init ────────────────────────────────────────────────────────────────── */
setVolume(80);
renderTracks();
renderQueue();
