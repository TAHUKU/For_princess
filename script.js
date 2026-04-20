const storyEl = document.getElementById("story");
const buttons = document.querySelector(".buttons");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const intro = document.getElementById("intro");
const startBtn = document.getElementById("start");
const main = document.querySelector(".card");
const music = document.getElementById("bgMusic");

const cerita = [
  "Hallo princess",
  "hehe, gabut jadi aku bikin ini",
  "Gimana semester 2 ini?",
  "masih aman? apa udah tepar 😹",
  "Semangat ya... kita sama sama semester 2",
  "Jangan ngerasa sendiri ya, kan udah ada AI dan I",
  "Ayoo kita bareng-bareng menerobos ga masuk akalnya matkul ini...",
  "Aku tau kalau kamu capek, tapi ingat...",
  "Capek boleh, nyerah jangan",
  "Janji ya S.Kom bareng-bareng",
  "Masih semangat untuk semester berikutnya?",
  "Masih ada 3,4,5,6,7,8..."
];

let index = 0;
let noCount = 0;

/* ======================
   START INTRO
====================== */
startBtn.addEventListener("click", () => {
  // mulai musik
  music.volume = 0.5;
  music.play().catch(() => {});

  // animasi intro hilang
  intro.classList.add("fade-out");

  setTimeout(() => {
    intro.style.display = "none";
    main.classList.remove("hidden");
    tampilCerita();
  }, 600);
});

/* ======================
   STORY
====================== */
function tampilCerita() {
  if (index < cerita.length) {
    const p = document.createElement("p");
    p.textContent = cerita[index];
    storyEl.appendChild(p);

    index++;
    setTimeout(tampilCerita, 1500);
  } else {
    setTimeout(() => {
      const q = document.createElement("p");
      q.textContent = "Jadi... masih semangat? ✨";
      q.classList.add("question");
      storyEl.appendChild(q);

      setTimeout(() => {
        buttons.classList.remove("hidden");
      }, 1000);
    }, 1000);
  }
}

/* ======================
   YES BUTTON
====================== */
yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="text-align:center; padding:40px; font-family:'Poppins',sans-serif;">
      <h1>✨ Mantap ✨</h1>
      <p>Gitu dong, semangat terus ya 💛</p>
    </div>
  `;
});

/* ======================
   NO BUTTON MOVE
====================== */
function moveNoButton() {
  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

// desktop
noBtn.addEventListener("mouseover", moveNoButton);

// mobile
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  noCount++;

  if (noCount > 2) {
    noBtn.style.display = "none";
    return;
  }

  moveNoButton();
});

// fallback
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
});