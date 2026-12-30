// Theme toggle (persisted)
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
  if (theme === "light") {
    root.setAttribute("data-theme", "light");
    if (themeIcon) themeIcon.textContent = "☀";
  } else {
    root.removeAttribute("data-theme");
    if (themeIcon) themeIcon.textContent = "☾";
  }
}

try {
  const saved = localStorage.getItem("theme");
  if (saved) applyTheme(saved);
} catch {
  // ignore
}

themeToggle?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch { /* ignore */ }
});

// Reading progress hairline
const progressBar = document.getElementById("progressBar");
window.addEventListener("scroll", () => {
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
  progressBar.style.width = pct + "%";
}, { passive: true });

// Mobile nav
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

// Copy email
const copyBtn = document.getElementById("copyEmail");
copyBtn?.addEventListener("click", async () => {
  const email = copyBtn.getAttribute("data-email") || "rudrakshpu8@gmail.com";
  const orig = copyBtn.textContent;
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = "Copied!";
  } catch {
    copyBtn.textContent = email;
  }
  setTimeout(() => { copyBtn.textContent = orig; }, 1800);
});

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
    }
  }, { threshold: 0.08 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in-view"));
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
