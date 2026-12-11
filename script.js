/* ============================
   NOOR LUXE MOTORS - SCRIPT
   ============================ */

// ===== PRELOADER =====
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("hide");
  }, 2600);
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ===== PART 1 ENDS HERE ===== //
// ===== SCROLL REVEAL ANIMATION =====
// This watches elements and adds "reveal" class when they enter the screen

const revealElements = document.querySelectorAll(
  ".section-header, .car-card, .about-content, .founder-content"
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
      }
    });
  },
  {
    threshold: 0.2, // 20% of the element must be visible
  }
);

revealElements.forEach((el) => {
  revealObserver.observe(el);
});

// ===== STAGGERED CARD REVEAL (one after another) =====
const carCards = document.querySelectorAll(".car-card");

carCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.15}s`;
});

// ===== PART 2 ENDS HERE ===== //
// ===== CAR DATA (for modal popup) =====
const carData = {
  phantom: {
    brand: "Rolls-Royce",
    name: "Phantom",
    specs: "563 HP  |  0-100 in 5.1s  |  V12 Engine",
    desc: "The pinnacle of automotive luxury. Hand-crafted interiors, whisper-quiet cabin, and a presence that commands every road it travels on.",
    img: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1200&q=80",
  },
  bmw7: {
    brand: "BMW",
    name: "7 Series",
    specs: "536 HP  |  0-100 in 4.5s  |  V8 Engine",
    desc: "A masterpiece of German engineering, blending cutting-edge technology with executive comfort and bold, modern design.",
    img: "https://images.unsplash.com/photo-1655812826706-9b7c6c6a1c3d?auto=format&fit=crop&w=1200&q=80",
  },
  sclass: {
    brand: "Mercedes-Benz",
    name: "S-Class",
    specs: "429 HP  |  0-100 in 4.9s  |  V6 Engine",
    desc: "The benchmark of luxury sedans. Effortless power meets refined elegance, setting the standard for the world's finest automobiles.",
    img: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80",
  },
  flyingspur: {
    brand: "Bentley",
    name: "Flying Spur",
    specs: "626 HP  |  0-100 in 3.8s  |  W12 Engine",
    desc: "British craftsmanship at its finest. A grand tourer that delivers thunderous performance wrapped in handmade luxury.",
    img: "https://images.unsplash.com/photo-1631295868223-7e4d9c3c9b0a?auto=format&fit=crop&w=1200&q=80",
  },
     lambo: {
    brand: "Lamborghini",
    name: "Huracán",
    specs: "630 HP  |  0-100 in 2.9s  |  V10 Engine",
    desc: "A raging bull on wheels. Aggressive styling meets a screaming V10 soundtrack for an unforgettable supercar experience.",
    img: "https://source.unsplash.com/1200x800/?lamborghini",
  },
  ferrari: {
    brand: "Ferrari",
    name: "Roma",
    specs: "612 HP  |  0-100 in 3.4s  |  V8 Engine",
    desc: "Elegant Italian grand touring. The Roma blends timeless style with Maranello's racing heritage in perfect harmony.",
    img: "https://source.unsplash.com/1200x800/?ferrari",
  },
  porsche: {
    brand: "Porsche",
    name: "911 Turbo S",
    specs: "640 HP  |  0-100 in 2.7s  |  Flat-6 Engine",
    desc: "The benchmark sports car. Precision German engineering delivering blistering speed with everyday usability.",
    img: "https://source.unsplash.com/1200x800/?porsche,911",
  },
  astonmartin: {
    brand: "Aston Martin",
    name: "DB12",
    specs: "671 HP  |  0-100 in 3.6s  |  V8 Engine",
    desc: "British elegance with real muscle. The DB12 is a super tourer built for both grace and ferocious pace.",
    img: "https://source.unsplash.com/1200x800/?astonmartin",
  },
  maserati: {
    brand: "Maserati",
    name: "Quattroporte",
    specs: "424 HP  |  0-100 in 4.9s  |  V6 Engine",
    desc: "Italian flair in sedan form. A perfect blend of sporting soul and executive comfort, wrapped in unmistakable design.",
    img: "https://source.unsplash.com/1200x800/?maserati",
  },
  audia8: {
    brand: "Audi",
    name: "A8",
    specs: "453 HP  |  0-100 in 4.9s  |  V6 Engine",
    desc: "Progressive luxury redefined. Cutting-edge tech and quattro all-wheel drive in a beautifully understated package.",
    img: "https://source.unsplash.com/1200x800/?audi,sedan",
  },
  lexusls: {
    brand: "Lexus",
    name: "LS",
    specs: "416 HP  |  0-100 in 5.4s  |  V6 Hybrid",
    desc: "Japanese craftsmanship at its peak. Whisper-quiet, impeccably built, and effortlessly refined flagship luxury.",
    img: "https://source.unsplash.com/1200x800/?lexus,sedan",
  },
  rangerover: {
    brand: "Land Rover",
    name: "Range Rover",
    specs: "523 HP  |  0-100 in 4.6s  |  V8 Engine",
    desc: "The ultimate luxury SUV. Commands any terrain while cocooning passengers in first-class comfort.",
    img: "https://source.unsplash.com/1200x800/?rangerover",
  },
     bugatti: {
    brand: "Bugatti",
    name: "Chiron",
    specs: "1479 HP  |  0-100 in 2.4s  |  W16 Engine",
    desc: "Automotive engineering at its most extreme. A quad-turbo W16 hypercar built to shatter every speed record.",
    img: "https://source.unsplash.com/1200x800/?bugatti",
  },
  mclaren: {
    brand: "McLaren",
    name: "720S",
    specs: "710 HP  |  0-100 in 2.8s  |  V8 Engine",
    desc: "British supercar brilliance. Featherweight carbon construction meets ferocious twin-turbo power.",
    img: "https://source.unsplash.com/1200x800/?mclaren",
  },
  maybach: {
    brand: "Mercedes",
    name: "Maybach S-Class",
    specs: "496 HP  |  0-100 in 4.9s  |  V8 Engine",
    desc: "The pinnacle of Mercedes luxury. Chauffeur-driven elegance with first-class rear cabin comfort.",
    img: "https://source.unsplash.com/1200x800/?maybach",
  },
  jaguar: {
    brand: "Jaguar",
    name: "XJ",
    specs: "444 HP  |  0-100 in 5.0s  |  V6 Engine",
    desc: "British sophistication. A sleek, driver-focused luxury sedan with unmistakable Jaguar character.",
    img: "https://source.unsplash.com/1200x800/?jaguar,car",
  },
  cadillac: {
    brand: "Cadillac",
    name: "Escalade",
    specs: "420 HP  |  0-100 in 5.9s  |  V8 Engine",
    desc: "American luxury, full-size presence. A bold SUV loaded with tech and commanding road presence.",
    img: "https://source.unsplash.com/1200x800/?cadillac,escalade",
  },
  genesis: {
    brand: "Genesis",
    name: "G90",
    specs: "409 HP  |  0-100 in 5.5s  |  V6 Engine",
    desc: "Korean luxury's rising star. Understated elegance with world-class comfort and craftsmanship.",
    img: "https://source.unsplash.com/1200x800/?genesis,sedan",
  },
  veyron: {
    brand: "Bugatti",
    name: "Veyron",
    specs: "1001 HP  |  0-100 in 2.5s  |  W16 Engine",
    desc: "The car that redefined hypercars forever. A legendary quad-turbo icon of speed and engineering.",
    img: "https://source.unsplash.com/1200x800/?bugatti,veyron",
  },
  cullinan: {
    brand: "Rolls-Royce",
    name: "Cullinan",
    specs: "563 HP  |  0-100 in 4.9s  |  V12 Engine",
    desc: "The Rolls-Royce of SUVs. Supreme off-road capability wrapped in uncompromising luxury.",
    img: "https://source.unsplash.com/1200x800/?rollsroyce,suv",
  },
};

// ===== MODAL ELEMENTS =====
const carModal = document.getElementById("carModal");
const modalClose = document.getElementById("modalClose");
const modalImg = document.getElementById("modalImg");
const modalBrand = document.getElementById("modalBrand");
const modalName = document.getElementById("modalName");
const modalSpecs = document.getElementById("modalSpecs");
const modalDesc = document.getElementById("modalDesc");

// ===== OPEN MODAL ON "VIEW DETAILS" CLICK =====
document.querySelectorAll(".car-card").forEach((card) => {
  const detailsBtn = card.querySelector(".car-details-btn");
  const carKey = card.getAttribute("data-car");

  detailsBtn.addEventListener("click", () => {
    const data = carData[carKey];
    if (!data) return;

    modalImg.src = data.img;
    modalImg.alt = data.name;
    modalBrand.textContent = data.brand;
    modalName.textContent = data.name;
    modalSpecs.textContent = data.specs;
    modalDesc.textContent = data.desc;

    carModal.classList.add("active");
  });
});

// ===== CLOSE MODAL =====
modalClose.addEventListener("click", () => {
  carModal.classList.remove("active");
});

// Close modal when clicking outside the content box
carModal.addEventListener("click", (e) => {
  if (e.target === carModal) {
    carModal.classList.remove("active");
  }
});

// ===== PART 3 ENDS HERE ===== //
// ===== THREE.JS 3D HERO BACKGROUND =====

let scene, camera, renderer, torusKnot, particles;

function initHeroScene() {
  const canvasContainer = document.getElementById("hero-canvas");

  // Scene
  scene = new THREE.Scene();

  // Camera
  camera = new THREE.PerspectiveCamera(
    60,
    canvasContainer.clientWidth / canvasContainer.clientHeight,
    0.1,
    1000
  );
  camera.position.z = 8;

  // Renderer
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  canvasContainer.appendChild(renderer.domElement);

  // ===== GOLD WIREFRAME SHAPE (abstract luxury emblem) =====
  const geometry = new THREE.TorusKnotGeometry(1.8, 0.4, 150, 16);
  const material = new THREE.MeshBasicMaterial({
    color: 0xc9a24b,
    wireframe: true,
    transparent: true,
    opacity: 0.35,
  });
  torusKnot = new THREE.Mesh(geometry, material);
  scene.add(torusKnot);

  // ===== FLOATING LIGHT PARTICLES =====
  const particleCount = 300;
  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 20;
  }

  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const particleMaterial = new THREE.PointsMaterial({
    color: 0xe8cd8a,
    size: 0.03,
    transparent: true,
    opacity: 0.7,
  });

  particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);

  animateHeroScene();
}

// ===== ANIMATION LOOP =====
function animateHeroScene() {
  requestAnimationFrame(animateHeroScene);

  // slow continuous rotation - gives "motion" feel
  torusKnot.rotation.x += 0.0025;
  torusKnot.rotation.y += 0.004;

  particles.rotation.y += 0.0008;

  renderer.render(scene, camera);
}

// ===== HANDLE WINDOW RESIZE =====
window.addEventListener("resize", () => {
  const canvasContainer = document.getElementById("hero-canvas");
  if (!camera || !renderer) return;

  camera.aspect = canvasContainer.clientWidth / canvasContainer.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
});

// Start the 3D scene once everything is ready
initHeroScene();

// ===== PART 4 ENDS HERE ===== //
// ===== 3D TILT EFFECT ON CAR CARDS (mouse move) =====
// Only works on devices with a mouse (desktop). On mobile touch, this is skipped automatically.

const tiltCards = document.querySelectorAll(".car-card");

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6; // max 6deg tilt
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });
});

// ===== PART 5 ENDS HERE — script.js COMPLETE ===== //
// ===== PERFORMANCE SECTION: WIREFRAME DRAW + GAUGE COUNT-UP =====

const performanceSection = document.getElementById("performance");
const carOutline = document.querySelector(".car-outline");
const gaugeRings = document.querySelectorAll(".gauge-ring");
const gaugeNumbers = document.querySelectorAll(".gauge-number");

let performanceAnimated = false; // runs only once

function animateGaugeNumber(el) {
  const target = parseFloat(el.getAttribute("data-target"));
  const isDecimal = el.getAttribute("data-decimal") === "true";
  let current = 0;
  const duration = 2000; // 2 seconds
  const stepTime = 25;
  const steps = duration / stepTime;
  const increment = target / steps;

  const counter = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(counter);
    }
    el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
  }, stepTime);
}

const performanceObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !performanceAnimated) {
        performanceAnimated = true;

        // 1. Draw the car wireframe
        carOutline.classList.add("drawn");

        // 2. Fill the gauge rings (after a short delay, so it feels sequential)
        setTimeout(() => {
          gaugeRings.forEach((ring) => ring.classList.add("filled"));
        }, 800);

        // 3. Count up the numbers (same time as gauges filling)
        setTimeout(() => {
          gaugeNumbers.forEach((num) => animateGaugeNumber(num));
        }, 800);
      }
    });
  },
  { threshold: 0.3 }
);

if (performanceSection) {
  performanceObserver.observe(performanceSection);
}

// ===== PERFORMANCE SECTION LOGIC ENDS HERE =====
