const STORAGE_CRATE = "crate.crate.v1";
const STORAGE_QUEUE = "crate.queue.v1";
const STORAGE_POS = "crate.pos.v1";

const RECORDS = [
  {
    id: "rec-01",
    title: "Songs in the Key of Life",
    artist: "Stevie Wonder",
    year: 1976,
    label: "Tamla",
    genre: "Soul / Funk",
    art: "linear-gradient(135deg, #c9a84c 0%, #8b7633 50%, #4a3d1f 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Love's in Need of Love Today", time: "7:08" }, { title: "Have a Talk with God", time: "3:22" }, { title: "Village Ghetto Land", time: "4:45" }, { title: "Contusion", time: "3:12" }, { title: "Sir Duke", time: "3:52" } ] },
      { side: "B", tracks: [ { title: "I Wish", time: "4:12" }, { title: "Knocks Me Off My Feet", time: "3:35" }, { title: "Pastime Paradise", time: "3:27" }, { title: "Summer Soft", time: "4:38" }, { title: "Ordinary Pain", time: "3:12" } ] },
      { side: "C", tracks: [ { title: "Isn't She Lovely", time: "6:34" }, { title: "Joy Inside My Tears", time: "5:12" }, { title: "Black Man", time: "8:28" }, { title: "Ngiculela - Es Una Historia - I Am Singing", time: "3:34" } ] },
      { side: "D", tracks: [ { title: "If It's Magic", time: "3:12" }, { title: "As", time: "7:08" }, { title: "Another Star", time: "8:27" }, { title: "Ebony Eyes", time: "3:35" } ] }
    ]
  },
  {
    id: "rec-02",
    title: "Rumours",
    artist: "Fleetwood Mac",
    year: 1977,
    label: "Warner Bros.",
    genre: "Soft Rock",
    art: "linear-gradient(135deg, #2c3e50 0%, #1a252f 50%, #0f1419 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Second Hand News", time: "2:43" }, { title: "Dreams", time: "4:14" }, { title: "Never Going Back Again", time: "2:14" }, { title: "Don't Stop", time: "3:12" }, { title: "Go Your Own Way", time: "3:40" }, { title: "Songbird", time: "3:20" } ] },
      { side: "B", tracks: [ { title: "The Chain", time: "4:28" }, { title: "You Make Loving Fun", time: "3:34" }, { title: "I Don't Want to Know", time: "3:12" }, { title: "Oh Daddy", time: "3:54" }, { title: "Gold Dust Woman", time: "4:52" } ] }
    ]
  },
  {
    id: "rec-03",
    title: "Aja",
    artist: "Steely Dan",
    year: 1977,
    label: "ABC Records",
    genre: "Jazz Rock",
    art: "linear-gradient(135deg, #8b6d3a 0%, #5d4528 50%, #2e1f12 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Black Cow", time: "5:08" }, { title: "Aja", time: "7:56" }, { title: "Deacon Blues", time: "7:26" } ] },
      { side: "B", tracks: [ { title: "Peg", time: "3:56" }, { title: "Home at Last", time: "5:31" }, { title: "I Got the News", time: "5:05" }, { title: "Josie", time: "4:30" } ] }
    ]
  },
  {
    id: "rec-04",
    title: "The Dark Side of the Moon",
    artist: "Pink Floyd",
    year: 1973,
    label: "Harvest",
    genre: "Progressive Rock",
    art: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0f0f23 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Speak to Me / Breathe", time: "3:56" }, { title: "On the Run", time: "3:32" }, { title: "Time", time: "7:06" }, { title: "The Great Gig in the Sky", time: "4:44" } ] },
      { side: "B", tracks: [ { title: "Money", time: "6:23" }, { title: "Us and Them", time: "7:49" }, { title: "Any Colour You Like", time: "3:26" }, { title: "Brain Damage", time: "3:50" }, { title: "Eclipse", time: "2:03" } ] }
    ]
  },
  {
    id: "rec-05",
    title: "Exodus",
    artist: "Bob Marley & The Wailers",
    year: 1977,
    label: "Island Records",
    genre: "Reggae",
    art: "linear-gradient(135deg, #1b4d2e 0%, #0d2b18 50%, #05150a 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Natural Mystic", time: "3:28" }, { title: "So Much Things to Say", time: "3:07" }, { title: "Guiltiness", time: "3:12" }, { title: "The Heathen", time: "3:40" }, { title: "Exodus", time: "7:40" } ] },
      { side: "B", tracks: [ { title: "Jamming", time: "3:31" }, { title: "Waiting in Vain", time: "4:16" }, { title: "Turn Your Lights Down Low", time: "4:39" }, { title: "Three Little Birds", time: "3:01" }, { title: "One Love / People Get Ready", time: "2:52" } ] }
    ]
  },
  {
    id: "rec-06",
    title: "Nevermind the Bollocks",
    artist: "Sex Pistols",
    year: 1977,
    label: "Virgin Records",
    genre: "Punk Rock",
    art: "linear-gradient(135deg, #ff3d00 0%, #cc2900 50%, #8b1a00 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Holidays in the Sun", time: "3:20" }, { title: "Bodies", time: "3:03" }, { title: "No Feelings", time: "2:53" }, { title: "Liar", time: "2:41" }, { title: "Problems", time: "4:11" } ] },
      { side: "B", tracks: [ { title: "God Save the Queen", time: "3:19" }, { title: "Seventeen", time: "2:03" }, { title: "Anarchy in the U.K.", time: "3:32" }, { title: "Submission", time: "4:12" }, { title: "EMI", time: "3:10" } ] }
    ]
  },
  {
    id: "rec-07",
    title: "Heroes",
    artist: "David Bowie",
    year: 1977,
    label: "RCA Records",
    genre: "Art Rock",
    art: "linear-gradient(135deg, #1a1a2e 0%, #0f3460 50%, #533483 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Beauty and the Beast", time: "5:05" }, { title: "Joe the Lion", time: "3:07" }, { title: "Heroes", time: "6:07" }, { title: "Sons of the Silent Age", time: "3:15" }, { title: "Blackout", time: "3:49" } ] },
      { side: "B", tracks: [ { title: "V-2 Schneider", time: "3:10" }, { title: "Sense of Doubt", time: "3:57" }, { title: "Moss Garden", time: "5:03" }, { title: "Neuköln", time: "4:34" }, { title: "The Secret Life of Arabia", time: "4:15" } ] }
    ]
  },
  {
    id: "rec-08",
    title: "Parallel Lines",
    artist: "Blondie",
    year: 1978,
    label: "Chrysalis Records",
    genre: "New Wave",
    art: "linear-gradient(135deg, #e8b4b8 0%, #d48a8f 50%, #a85c62 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Hanging on the Telephone", time: "2:17" }, { title: "One Way or Another", time: "3:30" }, { title: "Picture This", time: "2:52" }, { title: "Fade Away and Radiate", time: "3:58" }, { title: "Pretty Baby", time: "3:16" }, { title: "I Know but I Don't Know", time: "3:18" } ] },
      { side: "B", tracks: [ { title: "11:59", time: "2:20" }, { title: "Will Anything Happen?", time: "3:45" }, { title: "Sunday Girl", time: "3:07" }, { title: "Heart of Glass", time: "4:12" }, { title: "I'm Gonna Love You Too", time: "2:08" }, { title: "Just Go Away", time: "3:20" } ] }
    ]
  },
  {
    id: "rec-09",
    title: "London Calling",
    artist: "The Clash",
    year: 1979,
    label: "CBS Records",
    genre: "Punk / Post-Punk",
    art: "linear-gradient(135deg, #e63946 0%, #b8262f 50%, #7a1a22 100%)",
    sides: [
      { side: "A", tracks: [ { title: "London Calling", time: "3:20" }, { title: "Brand New Cadillac", time: "2:09" }, { title: "Jimmy Jazz", time: "3:52" }, { title: "Hateful", time: "2:43" }, { title: "Rudie Can't Fail", time: "3:26" } ] },
      { side: "B", tracks: [ { title: "Spanish Bombs", time: "3:19" }, { title: "The Right Profile", time: "3:57" }, { title: "Lost in the Supermarket", time: "3:47" }, { title: "Clampdown", time: "3:49" }, { title: "The Guns of Brixton", time: "3:50" } ] },
      { side: "C", tracks: [ { title: "Wrong 'Em Boyo", time: "3:15" }, { title: "Death or Glory", time: "3:55" }, { title: "Koka Kola", time: "1:46" }, { title: "The Card Cheat", time: "3:51" } ] },
      { side: "D", tracks: [ { title: "Lover's Rock", time: "4:01" }, { title: "Four Horsemen", time: "2:57" }, { title: "I'm Not Down", time: "3:00" }, { title: "Revolution Rock", time: "5:34" }, { title: "Train in Vain", time: "3:09" } ] }
    ]
  },
  {
    id: "rec-10",
    title: "Thriller",
    artist: "Michael Jackson",
    year: 1982,
    label: "Epic Records",
    genre: "Pop / R&B",
    art: "linear-gradient(135deg, #e8a838 0%, #c48722 50%, #8b5a12 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Wanna Be Startin' Somethin'", time: "6:03" }, { title: "Baby Be Mine", time: "4:20" }, { title: "The Girl Is Mine", time: "3:42" }, { title: "Thriller", time: "5:57" }, { title: "Beat It", time: "4:18" } ] },
      { side: "B", tracks: [ { title: "Billie Jean", time: "4:54" }, { title: "Human Nature", time: "4:06" }, { title: "P.Y.T. (Pretty Young Thing)", time: "3:59" }, { title: "The Lady in My Life", time: "4:59" } ] }
    ]
  },
  {
    id: "rec-11",
    title: "Purple Rain",
    artist: "Prince & The Revolution",
    year: 1984,
    label: "Warner Bros.",
    genre: "Funk / Rock / Pop",
    art: "linear-gradient(135deg, #6a1b9a 0%, #4a148c 50%, #2d0a4a 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Let's Go Crazy", time: "4:39" }, { title: "Take Me with U", time: "3:54" }, { title: "The Beautiful Ones", time: "5:13" }, { title: "Computer Blue", time: "3:59" }, { title: "Darling Nikki", time: "4:14" } ] },
      { side: "B", tracks: [ { title: "When Doves Cry", time: "5:52" }, { title: "I Would Die 4 U", time: "2:58" }, { title: "Baby I'm a Star", time: "4:24" }, { title: "Purple Rain", time: "8:41" } ] }
    ]
  },
  {
    id: "rec-12",
    title: "Born to Run",
    artist: "Bruce Springsteen",
    year: 1975,
    label: "Columbia Records",
    genre: "Heartland Rock",
    art: "linear-gradient(135deg, #2d3a4a 0%, #1a252f 50%, #0d151a 100%)",
    sides: [
      { side: "A", tracks: [ { title: "Thunder Road", time: "4:49" }, { title: "Tenth Avenue Freeze-Out", time: "3:11" }, { title: "Night", time: "3:00" }, { title: "Backstreets", time: "6:29" } ] },
      { side: "B", tracks: [ { title: "Born to Run", time: "4:31" }, { title: "She's the One", time: "4:30" }, { title: "Meeting Across the River", time: "3:18" }, { title: "Jungleland", time: "9:34" } ] }
    ]
  }
];

const byId = (id) => document.getElementById(id);

const flipInner = byId("flipInner");
const frontArt = byId("frontArt");
const frontMeta = byId("frontMeta");
const backArt = byId("backArt");
const backMeta = byId("backMeta");
const flipHint = byId("flipHint");
const queueList = byId("queueList");
const queueEmpty = byId("queueEmpty");
const queueSummary = byId("queueSummary");
const queueCount = byId("queueCount");
const queueTime = byId("queueTime");
const clearQueue = byId("clearQueue");
const playSession = byId("playSession");
const crateIndex = byId("crateIndex");
const prevBtn = byId("prevBtn");
const nextBtn = byId("nextBtn");
const shuffleBtn = byId("shuffleBtn");
const resetBtn = byId("resetBtn");
const live = byId("live");

let crate = [];
let queue = [];
let pos = 0;
let flipped = false;

function readStored(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw === null ? fallback : JSON.parse(raw); }
  catch { return fallback; }
}

function writeStored(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { return false; }
}

function initCrate() {
  const stored = readStored(STORAGE_CRATE, null);
  if (Array.isArray(stored) && stored.length === RECORDS.length) {
    crate = stored;
  } else {
    crate = RECORDS.map(r => ({ ...r }));
    writeStored(STORAGE_CRATE, crate);
  }
  queue = readStored(STORAGE_QUEUE, []);
  pos = readStored(STORAGE_POS, 0);
  if (pos < 0 || pos >= crate.length) pos = 0;
}

function persistAll() {
  writeStored(STORAGE_CRATE, crate);
  writeStored(STORAGE_QUEUE, queue);
  writeStored(STORAGE_POS, pos);
}

function announce(msg) {
  live.textContent = "";
  setTimeout(() => { live.textContent = msg; }, 30);
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function parseTime(t) {
  const parts = t.split(":");
  return parseInt(parts[0]) * 60 + parseInt(parts[1]);
}

function renderRecord() {
  const record = crate[pos];
  const sideA = record.sides[0];
  const sideB = record.sides[1];

  frontArt.style.background = record.art;
  backArt.style.background = record.art;

  frontMeta.innerHTML = `
    <h2 class="sleeve-title">${record.title}</h2>
    <p class="sleeve-artist">${record.artist}</p>
    <dl class="sleeve-meta-grid">
      <dt>Year</dt><dd>${record.year}</dt>
      <dt>Label</dt><dd>${record.label}</dt>
      <dt>Genre</dt><dd>${record.genre}</dt>
      <dt>Sides</dt><dd>${record.sides.length}</dd>
    </dl>
    <div class="tracklist">
      ${record.sides.map((s, si) => `
        <div class="side">Side ${s.side}</div>
        ${s.tracks.map((t, ti) => `
          <div class="track">
            <span class="track-num">${si * 10 + ti + 1}.</span>
            <span class="track-title">${t.title}</span>
            <span class="track-time">${t.time}</span>
          </div>
        `).join("")}
      `).join("")}
    </div>
  `;

  backMeta.innerHTML = `
    <h2 class="sleeve-title">${record.title}</h2>
    <p class="sleeve-artist">${record.artist} · Liner Notes</p>
    <dl class="sleeve-meta-grid">
      <dt>Catalog</dt><dd>${record.id.toUpperCase()}</dd>
      <dt>Pressed</dt><dd>${record.year}</dd>
      <dt>Speed</dt><dd>33⅓ RPM</dd>
      <dt>Format</dt><dd>Vinyl LP</dd>
    </dl>
    <div class="tracklist">
      <p style="margin:0 0 12px; font-style:italic; color:var(--ink-dim);">"${record.title} remains a touchstone of ${record.genre.toLowerCase()} — every groove a memory."</p>
      ${record.sides.map((s, si) => `
        <div class="side">Side ${s.side} · ${s.tracks.reduce((sum, t) => sum + parseTime(t.time), 0)}s total</div>
        ${s.tracks.map((t, ti) => `
          <div class="track">
            <span class="track-num">${ti + 1}.</span>
            <span class="track-title">${t.title}</span>
            <span class="track-time">${t.time}</span>
          </div>
        `).join("")}
      `).join("")}
    </div>
  `;

  crateIndex.textContent = `${pos + 1} / ${crate.length}`;
  prevBtn.disabled = pos === 0;
  nextBtn.disabled = pos === crate.length - 1;

  if (flipped) {
    flipInner.classList.add("flipped");
    flipHint.textContent = "Click to flip back · ← → to dig";
  } else {
    flipInner.classList.remove("flipped");
    flipHint.textContent = "Click sleeve to flip · ← → to dig";
  }
}

function renderQueue() {
  queueList.innerHTML = "";
  if (queue.length === 0) {
    queueEmpty.hidden = false;
    queueSummary.hidden = true;
    clearQueue.hidden = true;
    playSession.disabled = true;
    return;
  }
  queueEmpty.hidden = true;
  queueSummary.hidden = false;
  clearQueue.hidden = false;
  playSession.disabled = false;

  let totalSeconds = 0;
  queue.forEach((item, index) => {
    const record = crate.find(r => r.id === item.recordId);
    if (!record) return;
    const side = record.sides.find(s => s.side === item.side);
    if (!side) return;
    const sideSeconds = side.tracks.reduce((sum, t) => sum + parseTime(t.time), 0);
    totalSeconds += sideSeconds;

    const li = document.createElement("li");
    li.className = "queue-item";
    li.dataset.index = index;
    li.innerHTML = `
      <span class="queue-num">${index + 1}.</span>
      <div class="queue-info">
        <p class="queue-title">${record.title} — ${record.artist}</p>
        <p class="queue-meta">Side ${item.side} · ${side.tracks.length} tracks · ${formatTime(sideSeconds)}</p>
      </div>
      <span class="queue-side">Side ${item.side}</span>
      <span class="queue-time">${formatTime(sideSeconds)}</span>
      <button type="button" class="queue-remove" aria-label="Remove from queue">×</button>
    `;
    li.querySelector(".queue-remove").addEventListener("click", () => removeFromQueue(index));
    queueList.appendChild(li);
  });
  queueCount.textContent = queue.length;
  queueTime.textContent = formatTime(totalSeconds);
}

function toggleFlip() {
  flipped = !flipped;
  flipInner.classList.toggle("flipped", flipped);
  flipHint.textContent = flipped ? "Click to flip back · ← → to dig" : "Click sleeve to flip · ← → to dig";
  announce(flipped ? "Sleeve flipped to liner notes." : "Sleeve flipped to cover.");
}

function goTo(index) {
  if (index < 0 || index >= crate.length) return;
  pos = index;
  flipped = false;
  renderRecord();
  persistAll();
  announce(`Record ${pos + 1}: ${crate[pos].title} by ${crate[pos].artist}.`);
}

function addToQueue(side) {
  const record = crate[pos];
  const exists = queue.some(q => q.recordId === record.id && q.side === side);
  if (exists) {
    announce(`Side ${side} of "${record.title}" already queued.`);
    return;
  }
  queue.push({ recordId: record.id, side });
  persistAll();
  renderQueue();
  announce(`Queued Side ${side} of "${record.title}".`);
}

function removeFromQueue(index) {
  const removed = queue.splice(index, 1)[0];
  const record = crate.find(r => r.id === removed.recordId);
  persistAll();
  renderQueue();
  announce(record ? `Removed Side ${removed.side} of "${record.title}".` : "Removed from queue.");
}

function clearQueueAll() {
  queue = [];
  persistAll();
  renderQueue();
  announce("Queue cleared.");
}

function shuffleCrate() {
  for (let i = crate.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [crate[i], crate[j]] = [crate[j], crate[i]];
  }
  pos = 0;
  flipped = false;
  persistAll();
  renderRecord();
  announce("Crate shuffled.");
}

function resetCrate() {
  crate = RECORDS.map(r => ({ ...r }));
  queue = [];
  pos = 0;
  flipped = false;
  persistAll();
  renderRecord();
  renderQueue();
  announce("Crate reset to factory order.");
}

function playSessionHandler() {
  if (queue.length === 0) return;
  const items = queue.map(q => {
    const r = crate.find(rec => rec.id === q.recordId);
    const s = r?.sides.find(side => side.side === q.side);
    return `${r?.title} — Side ${q.side} (${s?.tracks.length} tracks)`;
  }).join(" → ");
  announce(`Playing session: ${items}`);
}

flipInner.addEventListener("click", toggleFlip);
prevBtn.addEventListener("click", () => goTo(pos - 1));
nextBtn.addEventListener("click", () => goTo(pos + 1));
shuffleBtn.addEventListener("click", shuffleCrate);
resetBtn.addEventListener("click", resetCrate);
clearQueue.addEventListener("click", clearQueueAll);
playSession.addEventListener("click", playSessionHandler);

document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.key === "ArrowLeft") { e.preventDefault(); goTo(pos - 1); }
  if (e.key === "ArrowRight") { e.preventDefault(); goTo(pos + 1); }
  if (e.key === " " || e.key === "Enter") {
    if (e.target === flipInner || e.target.closest(".flip-inner")) {
      e.preventDefault();
      toggleFlip();
    }
  }
  if (e.key === "a" || e.key === "A") { addToQueue("A"); }
  if (e.key === "b" || e.key === "B") { addToQueue("B"); }
  if (e.key === "c" || e.key === "C") { addToQueue("C"); }
  if (e.key === "d" || e.key === "D") { addToQueue("D"); }
});

initCrate();
renderRecord();
renderQueue();