
const cars = [
  {
    brand: "ROLLS-ROYCE",
    model: "PHANTOM",
    name: "ROLLS-ROYCE PHANTOM",
    className: "ULTRA LUXURY",
    origin: "UNITED KINGDOM",
    description: "The Phantom represents exceptional craftsmanship, quiet comfort and timeless luxury."
  },
  {
    brand: "BENTLEY",
    model: "FLYING SPUR",
    name: "BENTLEY FLYING SPUR",
    className: "LUXURY PERFORMANCE",
    origin: "UNITED KINGDOM",
    description: "A luxury grand touring sedan combining handcrafted details and powerful performance."
  },
  {
    brand: "MERCEDES-BENZ",
    model: "S-CLASS",
    name: "MERCEDES-BENZ S-CLASS",
    className: "LUXURY SEDAN",
    origin: "GERMANY",
    description: "A flagship sedan known for advanced comfort, technology and elegant design."
  },
  {
    brand: "BMW",
    model: "7 SERIES",
    name: "BMW 7 SERIES",
    className: "LUXURY SEDAN",
    origin: "GERMANY",
    description: "A modern luxury sedan with distinctive design and technology-focused interiors."
  },
  {
    brand: "MERCEDES-MAYBACH",
    model: "S-CLASS",
    name: "MERCEDES-MAYBACH S-CLASS",
    className: "ULTRA LUXURY",
    origin: "GERMANY",
    description: "An exclusive interpretation of flagship luxury with exceptional passenger comfort."
  },
  {
    brand: "PORSCHE",
    model: "PANAMERA",
    name: "PORSCHE PANAMERA",
    className: "LUXURY SPORT",
    origin: "GERMANY",
    description: "A performance-focused luxury car blending sports-car character with everyday comfort."
  },
  {
    brand: "FERRARI",
    model: "PUROSANGUE",
    name: "FERRARI PUROSANGUE",
    className: "PERFORMANCE SUV",
    origin: "ITALY",
    description: "Ferrari's four-door performance model combines dramatic styling and sporting engineering."
  },
  {
    brand: "LAMBORGHINI",
    model: "REVUELTO",
    name: "LAMBORGHINI REVUELTO",
    className: "SUPERCAR",
    origin: "ITALY",
    description: "A V12 hybrid supercar with striking proportions and advanced performance technology."
  },
  {
    brand: "ASTON MARTIN",
    model: "DB12",
    name: "ASTON MARTIN DB12",
    className: "GRAND TOURER",
    origin: "UNITED KINGDOM",
    description: "A refined grand tourer with expressive design and a driver-focused character."
  },
  {
    brand: "MCLAREN",
    model: "750S",
    name: "MCLAREN 750S",
    className: "SUPERCAR",
    origin: "UNITED KINGDOM",
    description: "A lightweight supercar engineered around precision, aerodynamics and performance."
  },
  {
    brand: "BUGATTI",
    model: "TOURBILLON",
    name: "BUGATTI TOURBILLON",
    className: "HYPERCAR",
    origin: "FRANCE",
    description: "An extraordinary hypercar combining sculptural design and advanced engineering."
  },
  {
    brand: "MASERATI",
    model: "QUATTROPORTE",
    name: "MASERATI QUATTROPORTE",
    className: "LUXURY SEDAN",
    origin: "ITALY",
    description: "An elegant Italian luxury sedan with a distinctive design heritage."
  },
  {
    brand: "AUDI",
    model: "A8",
    name: "AUDI A8",
    className: "LUXURY SEDAN",
    origin: "GERMANY",
    description: "A flagship sedan focused on sophisticated technology and understated design."
  },
  {
    brand: "LEXUS",
    model: "LS",
    name: "LEXUS LS",
    className: "LUXURY SEDAN",
    origin: "JAPAN",
    description: "A flagship luxury sedan known for careful craftsmanship and passenger comfort."
  },
  {
    brand: "RANGE ROVER",
    model: "AUTOBIOGRAPHY",
    name: "RANGE ROVER AUTOBIOGRAPHY",
    className: "LUXURY SUV",
    origin: "UNITED KINGDOM",
    description: "A premium SUV combining a commanding presence with refined interior comfort."
  },
  {
    brand: "CADILLAC",
    model: "CELESTIQ",
    name: "CADILLAC CELESTIQ",
    className: "ELECTRIC LUXURY",
    origin: "UNITED STATES",
    description: "An electric flagship featuring dramatic styling and individually crafted details."
  },
  {
    brand: "GENESIS",
    model: "G90",
    name: "GENESIS G90",
    className: "LUXURY SEDAN",
    origin: "SOUTH KOREA",
    description: "A premium sedan with elegant proportions and a technology-rich cabin."
  },
  {
    brand: "JAGUAR",
    model: "XJ",
    name: "JAGUAR XJ",
    className: "LUXURY SEDAN",
    origin: "UNITED KINGDOM",
    description: "A celebrated luxury sedan with a long history of distinctive British design."
  },
  {
    brand: "PAGANI",
    model: "UTOPIA",
    name: "PAGANI UTOPIA",
    className: "HYPERCAR",
    origin: "ITALY",
    description: "A handcrafted hypercar where artistic details meet meticulous engineering."
  },
  {
    brand: "KOENIGSEGG",
    model: "JESKO",
    name: "KOENIGSEGG JESKO",
    className: "HYPERCAR",
    origin: "SWEDEN",
    description: "An advanced high-performance hypercar focused on aerodynamic engineering."
  }
];

const parts = [
  ["ENGINE", "The power unit that produces the vehicle's driving force."],
  ["TRANSMISSION", "Transfers power from the engine or motor to the wheels."],
  ["SUSPENSION", "Helps maintain stability and ride comfort."],
  ["BRAKES", "Help slow and stop the vehicle safely."],
  ["WHEELS", "Connect the vehicle to the road through the tyres."],
  ["BODY FRAME", "The structural foundation supporting the vehicle."]
];

let currentCar = 0;

const carList = document.getElementById("carList");
const carCount = document.getElementById("carCount");
const stageIndex = document.getElementById("stageIndex");
const stageBrand = document.getElementById("stageBrand");
const stageModel = document.getElementById("stageModel");
const vehicleName = document.getElementById("vehicleName");
const vehicleDescription = document.getElementById("vehicleDescription");
const vehicleClass = document.getElementById("vehicleClass");
const vehicleOrigin = document.getElementById("vehicleOrigin");
const modelStatus = document.getElementById("modelStatus");
const modeMessage = document.getElementById("modeMessage");
const partsList = document.getElementById("partsList");
const carViewer = document.getElementById("carViewer");
const vehicleFallback = document.getElementById("vehicleFallback");

function renderCarList() {
  carList.innerHTML = "";

  cars.forEach((car, index) => {
    const button = document.createElement("button");
    button.className = "car-item";
    button.innerHTML = `
      <span>NO. ${String(index + 1).padStart(2, "0")}</span>
      ${car.name}
    `;

    button.addEventListener("click", () => {
      selectCar(index);
    });

    carList.appendChild(button);
  });
}

function selectCar(index) {
  currentCar = (index + cars.length) % cars.length;

  const car = cars[currentCar];
  const number = String(currentCar + 1).padStart(2, "0");

  carCount.textContent = `${number} / 20`;
  stageIndex.textContent = `${number} — 20`;

  stageBrand.textContent = car.brand;
  stageModel.textContent = car.model;
  vehicleName.innerHTML = `${car.brand}<br><em>${car.model}</em>`;

  vehicleDescription.textContent = car.description;
  vehicleClass.textContent = car.className;
  vehicleOrigin.textContent = car.origin;

  carViewer.removeAttribute("src");
  carViewer.style.display = "none";
  vehicleFallback.style.display = "flex";
  modelStatus.textContent = "MODEL STATUS: PENDING";

  document.querySelectorAll(".car-item").forEach((button, i) => {
    button.classList.toggle("active", i === currentCar);
  });

  document.querySelectorAll(".mode-button").forEach(button => {
    button.classList.remove("active");
  });

  document.querySelector('[data-mode="exterior"]').classList.add("active");

  modeMessage.textContent =
    "Exterior profile selected. Connect this car's 3D model to enable real model interaction.";

  partsList.hidden = true;
}

function showParts() {
  partsList.innerHTML = "";

  parts.forEach(([name, description]) => {
    const item = document.createElement("div");
    item.className = "part-item";
    item.innerHTML = `<strong>${name}</strong><br>${description}`;
    partsList.appendChild(item);
  });

  partsList.hidden = false;
}

document.getElementById("prevCar").addEventListener("click", () => {
  selectCar(currentCar - 1);
});

document.getElementById("nextCar").addEventListener("click", () => {
  selectCar(currentCar + 1);
});

document.querySelectorAll(".mode-button").forEach(button => {
  button.addEventListener("click", () => {
    const mode = button.dataset.mode;

    document.querySelectorAll(".mode-button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    partsList.hidden = true;

    if (mode === "exterior") {
      modeMessage.textContent =
        "Exterior mode selected. A real vehicle model is required to display the car.";
    }

    if (mode === "scan") {
      modeMessage.textContent =
        "X-Ray scan interface selected. A detailed 3D vehicle model with component materials is required for a genuine X-Ray view.";
    }

    if (mode === "parts") {
      modeMessage.textContent =
        "Vehicle component guide. These are general component explanations, not a model-specific parts diagram.";
      showParts();
    }
  });
});

renderCarList();
selectCar(0);

console.log("NOOR LUXE MOTORS — 20 vehicle collection loaded.");
