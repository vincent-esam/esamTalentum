// Loader elements
const loader = document.getElementById("loader");
const app = document.getElementById("app");
const progressBar = document.getElementById("progress-bar");
const progressPercent = document.getElementById("progress-percent");
const loaderTaskLabel = document.getElementById("loader-task-label");

const steps = [
  { label: "Cargando imágenes del hero y recursos visuales…", weight: 0.25 },
  { label: "Sincronizando postulaciones y BD…", weight: 0.3 },
  { label: "Consultando APIs externas de empresas…", weight: 0.25 },
  { label: "Calibrando motor de recomendaciones…", weight: 0.2 },
];

let currentStep = 0;
let progress = 0;

function setActiveStep(index) {
  const stepEls = document.querySelectorAll(".loader-step");
  stepEls.forEach((el) => el.classList.remove("active"));
  const active = document.querySelector(`.loader-step[data-step="${index}"]`);
  if (active) active.classList.add("active");
}

function animateLoading() {
  if (currentStep >= steps.length) {
    progress = 100;
    progressBar.style.width = progress + "%";
    progressPercent.textContent = progress + "%";
    loaderTaskLabel.textContent = "Listo. Renderizando dashboard…";

    setTimeout(() => {
      loader.classList.add("hidden");
      app.classList.remove("hidden");
      requestAnimationFrame(() => {
        app.classList.add("visible");
        // animar barras de perfil
        const profile = document.getElementById("profile-progress");
        const match = document.getElementById("match-progress");
        if (profile) profile.style.width = "86%";
        if (match) match.style.width = "88%";
      });
    }, 500);
    return;
  }

  const step = steps[currentStep];
  setActiveStep(currentStep);
  loaderTaskLabel.textContent = step.label;

  const target = progress + step.weight * 100;
  const stepDuration = 700 + Math.random() * 900;
  const start = performance.now();
  const startProgress = progress;

  function tick(now) {
    const elapsed = now - start;
    const t = Math.min(elapsed / stepDuration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
    progress = Math.floor(startProgress + (target - startProgress) * eased);
    progressBar.style.width = progress + "%";
    progressPercent.textContent = progress + "%";

    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      currentStep++;
      setTimeout(animateLoading, 200 + Math.random() * 200);
    }
  }

  requestAnimationFrame(tick);
}

window.addEventListener("load", () => {
  animateLoading();
});

// Navegación lateral: estado activo simple
const navButtons = document.querySelectorAll(".nav-item-btn");
navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    // Aquí podrías disparar lógica según data-section si luego quieres vistas dinámicas
  });
});
