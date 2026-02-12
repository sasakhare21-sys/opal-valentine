// ✨ Customized ✨
const HER_NAME = "Opal";
const YOUR_NAME = "Sid";

const SPOTIFY_URL =
  "https://open.spotify.com/track/5cF0dROlMOK5uNZtivgu50?si=FeiNjKlsQLaNn3jNeJFVIw";

// NOTE (exactly as provided)
const NOTE_HTML = `Hey Opal,<br><br>
Happy Valentine’s Day ❤️<br><br>
I know we’re still figuring things out, but I’ve been enjoying getting to know you — the conversations, the laughs, and the little moments.<br><br>
No pressure, no grand declarations — just a small reminder that I’m glad we crossed paths 🙂<br><br>
— Sid`;

// Started talking: May 30, 2025 at 9:45 PM IST
// Use explicit IST offset to avoid timezone surprises
const START_TALKING_ISO = "2025-05-30T21:45:00+05:30";

// --- Helpers ---
const qs = (s) => document.querySelector(s);

// --- Set content ---
qs("#herName").textContent = HER_NAME;
qs("#yourName").textContent = YOUR_NAME;
qs("#spotifyBtn").href = SPOTIFY_URL;
qs("#letterBody").innerHTML = NOTE_HTML;

// --- Personality Modes ---
let isFlirty = false;

const copy = {
  normal: {
    subtitle: "Not a big speech — just a small, sweet note to say I’m really enjoying this.",
    noteBtn: "Open your note 💖",
    question: "Want to be my Valentine (low-pressure edition)? 😄",
    creditsStatus: "Ongoing 😌",
    modeHint: "Mode: Normal"
  },
  flirty: {
    subtitle: "Okay… not a big speech. Just a small reminder that I’m kinda enjoying us 😌",
    noteBtn: "Open your note (careful) 😏",
    question: "Want to be my Valentine (no pressure… but I’m hoping yes)? 😄",
    creditsStatus: "Ongoing (with extra spice) 😌✨",
    modeHint: "Mode: Flirty"
  }
};

function applyMode() {
  const m = isFlirty ? copy.flirty : copy.normal;
  qs("#subtitle").textContent = m.subtitle;
  qs("#openLetter").textContent = m.noteBtn;
  qs("#questionText").textContent = m.question;
  qs("#creditsStatus").textContent = m.creditsStatus;
  qs("#modeHint").textContent = m.modeHint;
}

applyMode();

// Toggle UI
const toggleBtn = qs("#modeToggle");
toggleBtn.addEventListener("click", () => {
  isFlirty = !isFlirty;
  toggleBtn.classList.toggle("on", isFlirty);
  toggleBtn.setAttribute("aria-pressed", String(isFlirty));
  applyMode();
  showToast(isFlirty ? "Flirty Mode: ON 😌" : "Normal Mode: ON 🙂");
});

// --- Live "Since we started talking" timer ---
const sinceEl = qs("#sinceTimer");
const startDate = new Date(START_TALKING_ISO);

function pad2(n){ return String(n).padStart(2, "0"); }

function updateSinceTimer() {
  const now = new Date();
  let diffMs = now.getTime() - startDate.getTime();
  if (diffMs < 0) diffMs = 0;

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  sinceEl.textContent = `${days} days, ${pad2(hours)} hours, ${pad2(minutes)} minutes, ${pad2(seconds)} seconds`;
}

updateSinceTimer();
setInterval(updateSinceTimer, 1000);

// --- Note modal ---
const modal = qs("#modal");
const toast = qs("#toast");
const result = qs("#result");

qs("#openLetter").addEventListener("click", () => {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
});

qs("#closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeRatingModal();
  }
});

function closeModal(){
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

// --- Future Plans (fake under maintenance) ---
qs("#futurePlans").addEventListener("click", () => {
  showToast("Loading Future Memories!! Requires couple more dates to unlock!! 😌");
  burstHearts(14);
});

// --- Surprise + compliments ---
qs("#surprise").addEventListener("click", () => {
  burstHearts();
  showToast("Okay wow. That looked cool. That’s the surprise 😄");
});

qs("#loveButton").addEventListener("click", () => {
  const msgs = [
    "You have a really nice presence.",
    "Talking to you is genuinely easy.",
    "Your smile is dangerously effective.",
    "You’re effortlessly cool.",
    "You make things feel less serious (in a good way)."
  ];
  showToast(msgs[Math.floor(Math.random() * msgs.length)]);
  burstHearts();
});

// --- Valentine question ---
qs("#yesBtn").addEventListener("click", () => {
  result.textContent = "Nice 🙂 Then I owe you a Valentine’s Dinner at Barbeque Nation.";
  burstHearts(26);
});

qs("#noBtn").addEventListener("mouseover", moveNoButton);
qs("#noBtn").addEventListener("click", () => {
  result.textContent = "Fair 😄 We’ll take it slow. Still… Happy Valentine’s Day ❤️";
  burstHearts(12);
});

function moveNoButton(){
  const btn = qs("#noBtn");
  const pad = 12;
  const maxX = window.innerWidth - btn.offsetWidth - pad;
  const maxY = window.innerHeight - btn.offsetHeight - pad;

  btn.style.position = "fixed";
  btn.style.left = Math.max(pad, Math.random() * maxX) + "px";
  btn.style.top  = Math.max(pad, Math.random() * maxY) + "px";

  showToast("Not yet button is feeling shy 🙃");
}

// --- Toast ---
let toastTimer = null;
function showToast(message){
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.textContent = ""), 2800);
}

// --- Floating hearts ---
function burstHearts(count = 18){
  for (let i = 0; i < count; i++){
    const el = document.createElement("div");
    el.textContent = Math.random() > 0.5 ? "💖" : "✨";
    el.style.position = "fixed";
    el.style.left = (Math.random() * 100) + "vw";
    el.style.top = "105vh";
    el.style.fontSize = (16 + Math.random() * 22) + "px";
    el.style.filter = "drop-shadow(0 10px 18px rgba(0,0,0,.35))";
    el.style.transition = "transform 1.6s ease, opacity 1.6s ease";
    el.style.zIndex = 9999;
    document.body.appendChild(el);

    requestAnimationFrame(() => {
      el.style.opacity = "0";
      el.style.transform = `translateY(-120vh) translateX(${(Math.random()*2-1)*18}vw) rotate(${(Math.random()*2-1)*40}deg)`;
    });

    setTimeout(() => el.remove(), 1700);
  }
}

// --- Easter Egg: secret rating popup ---
let badgeTaps = 0;
const badge = qs("#secretBadge");

const ratingModal = qs("#ratingModal");
const closeRating = qs("#closeRating");
const ratingGrid = qs("#ratingGrid");
const ratingResult = qs("#ratingResult");

// Gift claim elements
const claimWrap = qs("#claimWrap");
const claimBtn = qs("#claimBtn");
const claimText = qs("#claimText");

badge.addEventListener("click", () => {
  badgeTaps++;
  if (badgeTaps === 7) {
    badgeTaps = 0;
    openRatingModal();
  } else {
    showToast(`👀 (${badgeTaps}/7)`);
  }
});

closeRating.addEventListener("click", closeRatingModal);
ratingModal.addEventListener("click", (e) => {
  if (e.target === ratingModal) closeRatingModal();
});

function openRatingModal(){
  ratingResult.textContent = "";
  ratingGrid.innerHTML = "";
  claimWrap.style.display = "none";
  claimText.textContent = "";
  claimText.className = "muted";

  for (let i = 1; i <= 10; i++){
    const b = document.createElement("button");
    b.className = "rating-btn";
    b.textContent = String(i);
    b.addEventListener("click", () => handleRating(i));
    ratingGrid.appendChild(b);
  }

  ratingModal.classList.add("show");
  ratingModal.setAttribute("aria-hidden", "false");
}

function closeRatingModal(){
  ratingModal.classList.remove("show");
  ratingModal.setAttribute("aria-hidden", "true");
}

// claim button behavior
claimBtn.addEventListener("click", () => {
  claimText.textContent = "Redeemable in person only.";
  burstHearts(18);
});

function handleRating(score){
  // reset claim UI each time
  claimWrap.style.display = "none";
  claimText.textContent = "";

  if (score === 10){
    const card = ratingModal.querySelector(".modal-card");
    card.classList.remove("ten-wiggle");
    void card.offsetWidth;
    card.classList.add("ten-wiggle");

    ratingResult.innerHTML =
      `Okay wow 😌 <br><span class="gift-badge">10/10 APPROVED ✅</span><br><br>
       Sid unlocked bonus charm mode.<br>
       Gift eligibility: <b>Highly recommended</b> 🎁`;

    // show claim button for 10
    claimWrap.style.display = "block";

    burstHearts(40);
    tenShower();
  } else if (score >= 8){
    ratingResult.innerHTML =
      `Ooo nice 😄 <b>${score}/10</b> — that’s solid.<br>
       <b>Sid unlocked bonus charm mode.</b> 😌✨`;
    burstHearts(18);
  } else if (score >= 5){
    ratingResult.innerHTML =
      `Fair 🤝 <b>${score}/10</b> — room to improve.<br>
       Bonus charm mode: <b>Locked</b> (for now) 😌`;
    burstHearts(10);
  } else {
    ratingResult.innerHTML =
      `Brutal 😭 <b>${score}/10</b>.<br>
       Sid will take this feedback and return stronger.`;
    showToast("Sid will remember this 🙃");
  }
}

function tenShower(){
  const emojis = ["🎁","💐","🍫","✨","💖","🏆"];
  for (let i = 0; i < 26; i++){
    const el = document.createElement("div");
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.position = "fixed";
    el.style.left = (Math.random() * 100) + "vw";
    el.style.top = "-5vh";
    el.style.fontSize = (18 + Math.random() * 18) + "px";
    el.style.zIndex = 10000;
    el.style.transition = "transform 1.7s ease, opacity 1.7s ease";
    el.style.filter = "drop-shadow(0 10px 18px rgba(0,0,0,.35))";
    document.body.appendChild(el);

    requestAnimationFrame(() => {
      el.style.opacity = "0";
      el.style.transform =
        `translateY(110vh) translateX(${(Math.random()*2-1)*10}vw) rotate(${(Math.random()*2-1)*60}deg)`;
    });

    setTimeout(() => el.remove(), 1800);
  }
}
