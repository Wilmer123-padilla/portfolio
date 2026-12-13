const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// ---------- Mobile menu ----------
function setMenu(open) {
  navMenu.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

navToggle.addEventListener("click", () => {
  setMenu(navToggle.getAttribute("aria-expanded") !== "true");
});

// Close the menu after choosing a link
navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

// Close when tapping or clicking outside the menu
document.addEventListener("click", (e) => {
  if (!navMenu.classList.contains("open")) return;
  if (navMenu.contains(e.target) || navToggle.contains(e.target)) return;
  setMenu(false);
});

// Close with Escape and return focus to the toggle
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navMenu.classList.contains("open")) {
    setMenu(false);
    navToggle.focus();
  }
});

// Reset when resizing up to desktop
window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

// ---------- Active link on scroll ----------
const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isActive);
        if (isActive) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((section) => observer.observe(section));

// ---------- Optional images ----------
// If an image file is missing, hide its frame so no empty box is left behind.
document.querySelectorAll("img[data-optional]").forEach((img) => {
  const hide = () => {
    const frame = img.closest(".hero-photo, .project-shot, .gallery-shot, .cert-badge");
    if (frame) {
      frame.hidden = true;
      frame.parentElement.classList.add("no-media");
    } else {
      img.style.visibility = "hidden";
    }
  };
  img.addEventListener("error", hide);
  if (img.complete && img.naturalWidth === 0) hide();
});

// ---------- Placeholder links ----------
// Buttons still set to "#" are hidden until you add a real URL.
// If a project has no working links, its whole button row is hidden too.
document.querySelectorAll("a[data-placeholder]").forEach((a) => {
  if (a.getAttribute("href") === "#") a.hidden = true;
});

document.querySelectorAll(".project-links").forEach((group) => {
  if (!group.querySelector("a:not([hidden])")) group.hidden = true;
});

// ---------- Copy email ----------
const copyBtn = document.getElementById("copy-email");
const copyStatus = document.getElementById("copy-status");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = "Email copied: " + email;
    } catch {
      copyStatus.textContent = "Copy failed. My email is " + email;
    }
  });
}


// ---------- Scroll reveal ----------
if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  document.documentElement.classList.add("reveal-on");
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        reveal.unobserve(entry.target);
      });
    },
    { threshold: 0.05 }
  );
  document.querySelectorAll(".section .container").forEach((el) => {
    el.classList.add("reveal");
    reveal.observe(el);
  });
}


// ---------- Theme toggle ----------
const themeBtn = document.getElementById("theme-toggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
  themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}
applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch {}
});

// ---------- Count-up numbers ----------
if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const counter = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const end = Number(el.dataset.count);
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 900, 1);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counter.unobserve(el);
    });
  });
  document.querySelectorAll("[data-count]").forEach((el) => counter.observe(el));
}


// ---------- Map: load once it is near the screen, at its final size ----------
const mapFrame = document.querySelector("iframe[data-src]");
if (mapFrame) {
  const loadMap = () => { mapFrame.src = mapFrame.dataset.src; };
  if ("IntersectionObserver" in window) {
    const mapObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { loadMap(); mapObserver.disconnect(); }
    }, { rootMargin: "300px" });
    mapObserver.observe(mapFrame);
  } else {
    loadMap();
  }
}
