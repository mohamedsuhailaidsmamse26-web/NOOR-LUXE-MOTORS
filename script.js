
/* NOOR LUXE MOTORS — 20 CAR COLLECTION */

const cars = [
  ["ROLLS-ROYCE", "PHANTOM", "A symbol of timeless luxury."],
  ["BENTLEY", "FLYING SPUR", "Handcrafted grand touring luxury."],
  ["MERCEDES-BENZ", "S-CLASS", "A new standard of comfort."],
  ["BMW", "7 SERIES", "Innovation meets executive luxury."],
  ["MERCEDES-MAYBACH", "S-CLASS", "First-class automotive experience."],
  ["PORSCHE", "PANAMERA", "Sporting spirit and everyday refinement."],
  ["FERRARI", "PUROSANGUE", "A distinctive performance experience."],
  ["LAMBORGHINI", "REVUELTO", "Bold design and electrified performance."],
  ["ASTON MARTIN", "DB12", "British grand touring excellence."],
  ["MCLAREN", "750S", "Precision engineering and performance."],
  ["BUGATTI", "TOURBILLON", "A remarkable hypercar experience."],
  ["MASERATI", "QUATTROPORTE", "Italian elegance and character."],
  ["AUDI", "A8", "Progressive executive luxury."],
  ["LEXUS", "LS", "Japanese craftsmanship and comfort."],
  ["RANGE ROVER", "AUTOBIOGRAPHY", "Luxury with all-terrain capability."],
  ["CADILLAC", "CELESTIQ", "A vision of electric luxury."],
  ["GENESIS", "G90", "Modern design and refinement."],
  ["JAGUAR", "XJ", "A celebrated British luxury name."],
  ["PAGANI", "UTOPIA", "Automotive artistry and engineering."],
  ["KOENIGSEGG", "JESKO", "Extreme performance engineering."]
];

let currentCar = 0;

const image = document.getElementById("featuredCarImage");
const name = document.getElementById("featuredCarName");
const description = document.getElementById("featuredCarDescription");
const progress = document.getElementById("sceneProgress");
const number = document.querySelector(".scene-copy .eyebrow");

function showCar(index) {
  currentCar = (index + cars.length) % cars.length;

  const car = cars[currentCar];

  name.innerHTML = car[0] + "<br><span>" + car[1] + "</span>";
  description.textContent = car[2];

  number.textContent =
    String(currentCar + 1).padStart(2, "0") + " / 20 — THE COLLECTION";

  progress.style.width =
    ((currentCar + 1) / cars.length * 100) + "%";

  image.style.opacity = "0";

  setTimeout(() => {
    image.style.opacity = "1";
  }, 250);
}

document.getElementById("nextCar").addEventListener("click", () => {
  showCar(currentCar + 1);
});

document.getElementById("previousCar").addEventListener("click", () => {
  showCar(currentCar - 1);
});

/* WHITE SNOW EFFECT */

const canvas = document.getElementById("snowCanvas");

if (canvas) {
  const ctx = canvas.getContext("2d");
  let flakes = [];

  function resizeSnow() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    flakes = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 1.2 + 0.4
    }));
  }

  function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    flakes.forEach(flake => {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.fill();

      flake.y += flake.speed;
      flake.x += 0.2;

      if (flake.y > canvas.height) {
        flake.y = -5;
        flake.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(drawSnow);
  }

  resizeSnow();
  window.addEventListener("resize", resizeSnow);
  drawSnow();
}

window.addEventListener("load", () => {
  document.body.classList.add("site-ready");
});
