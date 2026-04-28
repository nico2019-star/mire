const intro = document.getElementById("intro");
const main = document.getElementById("main");
const music = document.getElementById("music");
const msg = document.getElementById("msg");

setTimeout(() => {
  intro.style.display = "none";
  main.style.display = "flex";
  type();
}, 4000);

// ✨ texto tipo película
const text = "Desde que llegaste, todo tiene más sentido 💖";
let i = 0;

function type() {
  const el = document.getElementById("text");
  if (i < text.length) {
    el.innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 50);
  }
}

// 🎶 música
function playMusic() {
  music.play();
}

// 💌 secreto
function secret() {
  msg.style.display = "block";
}

// ✨ partículas suaves
function particle() {
  const p = document.createElement("div");
  p.classList.add("p");
  p.innerHTML = Math.random() > 0.5 ? "💖" : "✨";

  p.style.left = Math.random() * 100 + "vw";
  p.style.animationDuration = (Math.random() * 3 + 3) + "s";

  document.getElementById("particles").appendChild(p);

  setTimeout(() => p.remove(), 6000);
}

setInterval(particle, 250);