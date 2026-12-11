
/* =========================================
   NOOR LUXE MOTORS
   CINEMATIC COLLECTION — 20 CARS
========================================= */

const cars = [
  {
    brand: "ROLLS-ROYCE",
    model: "PHANTOM",
    description: "A statement of presence. Discover the craftsmanship and timeless elegance of the Phantom."
  },
  {
    brand: "BENTLEY",
    model: "FLYING SPUR",
    description: "Handcrafted grand touring luxury with extraordinary attention to detail."
  },
  {
    brand: "MERCEDES-BENZ",
    model: "S-CLASS",
    description: "A new standard of comfort, innovation and executive luxury."
  },
  {
    brand: "BMW",
    model: "7 SERIES",
    description: "Progressive technology meets elegant executive design."
  },
  {
    brand: "MERCEDES-MAYBACH",
    model: "S-CLASS",
    description: "An exceptional expression of first-class automotive comfort."
  },
  {
    brand: "PORSCHE",
    model: "PANAMERA",
    description: "Sporting character combined with everyday refinement."
  },
  {
    brand: "FERRARI",
    model: "PUROSANGUE",
    description: "A distinctive Ferrari experience with breathtaking design."
  },
  {
    brand: "LAMBORGHINI",
    model: "REVUELTO",
    description: "Bold Italian design and electrified performance."
  },
  {
    brand: "ASTON MARTIN",
    model: "DB12",
    description: "British grand touring elegance and unmistakable character."
  },
  {
    brand: "MCLAREN",
    model: "750S",
    description: "Precision engineering and extraordinary performance."
  },
  {
    brand: "BUGATTI",
    model: "TOURBILLON",
    description: "A remarkable expression of automotive engineering."
  },
  {
    brand: "MASERATI",
    model: "QUATTROPORTE",
    description: "Italian elegance, performance and distinctive style."
  },
  {
    brand: "AUDI",
    model: "A8",
    description: "Progressive design and refined executive comfort."
  },
  {
    brand: "LEXUS",
    model: "LS",
    description: "Japanese craftsmanship and exceptional attention to detail."
  },
  {
    brand: "RANGE ROVER",
    model: "AUTOBIOGRAPHY",
    description: "A blend of luxury, capability and commanding presence."
  },
  {
    brand: "CADILLAC",
    model: "CELESTIQ",
    description: "A vision of modern electric luxury."
  },
  {
    brand: "GENESIS",
    model: "G90",
    description: "Modern design and exceptional passenger comfort."
  },
  {
    brand: "JAGUAR",
    model: "XJ",
    description: "A celebrated name in British luxury motoring."
  },
  {
    brand: "PAGANI",
    model: "UTOPIA",
    description: "Automotive artistry brought together with engineering."
  },
  {
    brand: "KOENIGSEGG",
    model: "JESKO",
    description: "Extreme performance and innovative engineering."
  }
];

let currentCar = 0;

const image = document.getElementById("featuredCarImage");
const name = document.getElementById("featuredCarName");
const description = document.getElementById("featuredCarDescription");
const progress = document.getElementById("sceneProgress");
const number = document.querySelector(".scene-copy .eyebrow");

const nextButton = document.getElementById("nextCar");
const previousButton = document.getElementById("previousCar");

function showCar(index) {
  currentCar = (index + cars.length) % cars.length;

  const car = cars[currentCar];

  name.innerHTML =
    car.brand + "<br><span>" + car.model + "</span>";

  description.textContent = car.description;

  number.textContent =
    String(currentCar + 1).padStart(2, "0") +
    " / 20 — THE COLLECTION";

  progress.style.width =
    ((currentCar + 1) / cars.length * 100) + "%";

  image.style.opacity = "0";

  setTimeout(() => {
    image.style.opacity = "1";
  }, 300);
}

if (nextButton && previousButton) {
  nextButton.addEventListener("click", () => {
    showCar(currentCar + 1);
  });

  previousButton.addEventListener("click", () => {
    showCar(currentCar - 1);
  });
}

showCar(0);


/* =========================================
   CINEMATIC WHITE SNOWFALL
========================================= */

const canvas = document.getElementById("snowCanvas");

if (canvas) {
  const ctx = canvas.getContext("2d");

  let flakes = [];

  function resizeSnow() {
    canvas.width = window.innerWidth;
    canvas.height = canvas.parentElement.offsetHeight;

    flakes = Array.from({ length: 100 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 1.2 + 0.4,
      drift: Math.random() * 0.5 - 0.25
    }));
  }

  function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    flakes.forEach(flake => {
      ctx.beginPath();

      ctx.arc(
        flake.x,
        flake.y,
        flake.size,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.fill();

      flake.y += flake.speed;
      flake.x += flake.drift;

      if (flake.y > canvas.height) {
        flake.y = -5;
        flake.x = Math.random() * canvas.width;
      }

      if (flake.x > canvas.width) flake.x = 0;
      if (flake.x < 0) flake.x = canvas.width;
    });

    requestAnimationFrame(drawSnow);
  }

  resizeSnow();
  window.addEventListener("resize", resizeSnow);
  drawSnow();
}


/* PAGE READY */

window.addEventListener("load", () => {
  document.body.classList.add("site-ready");
});
