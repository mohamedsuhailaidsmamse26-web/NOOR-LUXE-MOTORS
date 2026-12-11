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
