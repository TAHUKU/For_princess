const storyEl = document.getElementById("story");
const buttons = document.querySelector(".buttons");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

const cerita = [
  "Hallo princess",
  "hehe, gabut jadi aku bikin ini",
  "Gimana semester 2 ini?",
  "masi aman? apa udah tepar😹",
  "Semangat ya... kita sama sama Semester 2",
  "jangan ngerasa sendiri ya, kan udah ada AI dan I😹",
  "ayoo kita bareng bareng menerobos ga masuk akalnya matkul ini...",
  "Aku tau kalau kamu capek, tapi ingat",
  "Capek boleh nyerah jangan",
  "janji ya S.Kom bareng bareng",
  "Apakah kamu masi semangat untuk semseter",
  "Berikutnya, masi ada 3,4,5,6,7,8?"
];

let i = 0;

function tampilCerita() {
  if (i < cerita.length) {
    let p = document.createElement("p");
    p.textContent = cerita[i];
    storyEl.appendChild(p);

    i++;
    setTimeout(tampilCerita, 1500);
  } else {
    // munculin tombol
    buttons.classList.remove("hidden");
  }
}

tampilCerita();

// tombol YES
yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="text-align:center; margin-top:100px; font-family:cursive;">
      <h1> YEAAAY </h1>
      <p>Nah gitu dong Semangat</p>
    </div>
  `;
});

// tombol NO (HP: hilang setelah 2x)
let count = 0;

function moveNo() {
  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;

  noBtn.style.position = "fixed";
  noBtn.style.left = Math.random() * maxX + "px";
  noBtn.style.top = Math.random() * maxY + "px";
}

noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  count++;

  if (count > 2) {
    noBtn.style.display = "none";
    return;
  }

  moveNo();
});

noBtn.addEventListener("mouseover", moveNo);
