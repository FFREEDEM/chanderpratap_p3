// ====== Yahan apni details badlo ======
const CONFIG = {
  herName: "Madam Ji",      // unka naam / nickname
  yourName: "Aapka apna",   // aapka naam
  promises: [
    { icon: "👂", front: "Pehli promise", back: "Aj k baad kabhi deactivate nhi" },
    { icon: "🍫", front: "Doosri promise", back: " chocolate meri taraf se" },
    { icon: "🤝", front: "Teesri promise", back: "apka bhi sochuga ab " }
  ]
};
// =====================================

const $ = (s) => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// names
$("#herName").textContent = CONFIG.herName;
document.querySelectorAll(".nm").forEach(e => e.textContent = CONFIG.herName);
$("#fromName").textContent = CONFIG.yourName;
document.title = `Sorry, ${CONFIG.herName} 🧸`;

// floating hearts background
if (!reduce) {
  const emojis = ["💗","🌸","✨","🌷","💖","🧸"];
  const box = $("#floaters");
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    s.textContent = emojis[i % emojis.length];
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = 1 + Math.random() * 1.6 + "rem";
    s.style.animationDuration = 9 + Math.random() * 10 + "s";
    s.style.animationDelay = -Math.random() * 15 + "s";
    box.appendChild(s);
  }
}

// bear reacts on tap
$("#bear").addEventListener("click", (e) => {
  e.currentTarget.classList.remove("sad");
  void e.currentTarget.offsetWidth;
  e.currentTarget.classList.add("sad");
});

// promise cards
const cards = $("#cards");
CONFIG.promises.forEach((p) => {
  const b = document.createElement("button");
  b.className = "card";
  b.setAttribute("aria-label", p.front);
  b.innerHTML = `<div class="card-in">
    <div class="face front">${p.icon} ${p.front}</div>
    <div class="face back">${p.back}</div></div>`;
  b.addEventListener("click", () => b.classList.toggle("flip"));
  cards.appendChild(b);
});

// the "No" button runs away, "Yes" grows
const yes = $("#yes"), no = $("#no"), hint = $("#hint");
const lines = [
  "Arre, pakad ke dikhao 😜",
  "Itna gussa? 🥺",
  "Please na…",
  "Main chocolate dunga 🍫",
  "Dekho, Yes bada ho raha hai 👀",
  "Bas ek baar maaf kar do 🙏",
  "No button thak gaya hai 😭"
];
let dodges = 0;

function dodge() {
  dodges++;
  no.classList.add("run");
  const pad = 12;
  const maxX = innerWidth - no.offsetWidth - pad;
  const maxY = innerHeight - no.offsetHeight - pad;
  no.style.left = pad + Math.random() * Math.max(0, maxX - pad) + "px";
  no.style.top = pad + Math.random() * Math.max(0, maxY - pad) + "px";
  yes.style.transform = `scale(${Math.min(1 + dodges * 0.12, 2.2)})`;
  hint.textContent = lines[Math.min(dodges - 1, lines.length - 1)];
}
["mouseenter", "touchstart", "click"].forEach(ev =>
  no.addEventListener(ev, (e) => { e.preventDefault(); dodge(); }, { passive: false })
);

// yes -> confetti + result
yes.addEventListener("click", () => {
  $("#result").hidden = false;
  if (!reduce) burst();
  $("#again").focus();
});

$("#again").addEventListener("click", () => {
  $("#result").hidden = true;
  dodges = 0;
  yes.style.transform = "";
  no.classList.remove("run");
  no.style.left = no.style.top = "";
  hint.textContent = "";
  scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
});

function burst() {
  const set = ["💖","💗","🌸","✨","🍫","🧸","🌷"];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.textContent = set[Math.floor(Math.random() * set.length)];
    c.style.left = Math.random() * 100 + "vw";
    c.style.fontSize = 1.2 + Math.random() * 1.6 + "rem";
    c.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
    c.style.animationDelay = Math.random() * 0.8 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6500);
  }
}
