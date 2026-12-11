
/* ==========================================
   NOOR LUXE MOTORS
   Interactive showroom experience
========================================== */

const canvas = document.getElementById("carCanvas");
const lightBtn = document.getElementById("lightBtn");
const rotateBtn = document.getElementById("rotateBtn");
const exploreBtn = document.getElementById("exploreBtn");
const soundToggle = document.getElementById("soundToggle");

let headlightsOn = false;
let autoRotate = true;
let selectedCar = "Rolls-Royce Phantom";

/* INTRO */

window.addEventListener("load", () => {
  document.body.classList.add("site-ready");
});

/* HEADLIGHT CONTROL */

lightBtn.addEventListener("click", () => {
  headlightsOn = !headlightsOn;

  lightBtn.textContent = headlightsOn
    ? "HEADLIGHTS OFF"
    : "HEADLIGHTS ON";

  document.body.classList.toggle("lights-active", headlightsOn);
});

/* ROTATION CONTROL */

rotateBtn.addEventListener("click", () => {
  autoRotate = !autoRotate;

  rotateBtn.textContent = autoRotate
    ? "360° ROTATE"
    : "ROTATION PAUSED";
});

/* COLLECTION NAVIGATION */

exploreBtn.addEventListener("click", () => {
  document.getElementById("collection").scrollIntoView({
    behavior: "smooth"
  });
});

/* CAR SELECTION */

document.querySelectorAll(".view-car").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".car-card");
    selectedCar = card.dataset.car;

    document.querySelector(".hero-footer span:nth-child(2)")
      .textContent = selectedCar.toUpperCase();

    document.getElementById("home").scrollIntoView({
      behavior: "smooth"
    });

    document.querySelector(".hero-description").textContent =
      "Now presenting " + selectedCar +
      ". Discover its design, engineering and luxury.";
  });
});

/* SOUND CONTROL - MUTED BY DEFAULT */

let soundEnabled = false;

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  soundToggle.textContent = soundEnabled
    ? "SOUND ON"
    : "SOUND OFF";
});
