const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Slide panel handling (About / Contact)
const overlay = document.getElementById("overlay");
const openBtns = document.querySelectorAll(".open-panel");
const closeBtns = document.querySelectorAll(".panel-close");

function openPanel(id) {
  const panel = document.getElementById(id);
  if (!panel) return;
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  if (overlay) overlay.classList.add("visible");
}

function closePanel(id) {
  const panel = document.getElementById(id);
  if (!panel) return;
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden", "true");
  if (overlay) overlay.classList.remove("visible");
}

openBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const target = btn.dataset.target;
    if (target) openPanel(target);
  });
});

closeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;
    if (target) closePanel(target);
  });
});

if (overlay) {
  overlay.addEventListener("click", () => {
    document.querySelectorAll(".slide-panel.open").forEach((p) => {
      p.classList.remove("open");
      p.setAttribute("aria-hidden", "true");
    });
    overlay.classList.remove("visible");
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".slide-panel.open").forEach((p) => {
      p.classList.remove("open");
      p.setAttribute("aria-hidden", "true");
    });
    if (overlay) overlay.classList.remove("visible");
  }
});
