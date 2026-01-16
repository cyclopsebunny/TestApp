const steps = document.querySelectorAll(".step");
const panels = document.querySelectorAll(".panel");
const slots = document.querySelectorAll(".slot");

const summary = {
  shipment: document.getElementById("summary-shipment"),
  vendor: document.getElementById("summary-vendor"),
  time: document.getElementById("summary-time"),
  driver: document.getElementById("summary-driver"),
  carrier: document.getElementById("summary-carrier"),
  trailer: document.getElementById("summary-trailer"),
};

const shipmentIdInput = document.querySelector(
  "[data-panel='shipment'] input[type='text']"
);
const vendorInput = document.querySelector(
  "[data-panel='shipment'] input[placeholder='Tillamook']"
);
const driverFirst = document.querySelector(
  "[data-panel='driver'] input[placeholder='John']"
);
const driverLast = document.querySelector(
  "[data-panel='driver'] input[placeholder='Smith']"
);
const carrierSelect = document.querySelector(
  "[data-panel='trailer'] select"
);
const trailerInput = document.querySelector(
  "[data-panel='trailer'] input[placeholder='T-12345']"
);

const updateSummary = () => {
  summary.shipment.textContent = shipmentIdInput.value || "--";
  summary.vendor.textContent = vendorInput.value || "--";

  const driverName = `${driverFirst.value} ${driverLast.value}`.trim();
  summary.driver.textContent = driverName || "--";
  summary.carrier.textContent = carrierSelect.value || "--";
  summary.trailer.textContent = trailerInput.value || "--";
};

const setActiveStep = (stepName) => {
  steps.forEach((step) => {
    step.classList.toggle("active", step.dataset.step === stepName);
  });
  panels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== stepName;
  });
};

steps.forEach((step) => {
  step.addEventListener("click", () => {
    setActiveStep(step.dataset.step);
  });
});

[shipmentIdInput, vendorInput, driverFirst, driverLast, carrierSelect, trailerInput].forEach(
  (input) => input.addEventListener("input", updateSummary)
);

carrierSelect.addEventListener("change", updateSummary);

slots.forEach((slot) => {
  slot.addEventListener("click", () => {
    slots.forEach((item) => item.classList.remove("selected"));
    slot.classList.add("selected");
    summary.time.textContent = slot.textContent;
  });
});

updateSummary();
