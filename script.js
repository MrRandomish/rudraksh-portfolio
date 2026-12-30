// ---------- Interactive Three.js 3D Backdrop ----------
async function init3D() {
  const canvas = document.getElementById("bg3d");
  if (!canvas) return;
  try {
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    // Core group positioned to the right in the hero
    const core = new THREE.Group();
    core.position.set(2.8, 0.2, 0);
    scene.add(core);

    const isLight = () => document.documentElement.getAttribute("data-theme") === "light";

    // Wireframe AI icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const icoMat = new THREE.MeshBasicMaterial({ color: 0xa78bfa, wireframe: true, transparent: true, opacity: 0.52 });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    core.add(icoMesh);

    // Inner glowing octahedron
    const innerGeo = new THREE.OctahedronGeometry(0.78, 0);
    const innerMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.68 });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    core.add(innerMesh);

    // Orbital gyroscope rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.015, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.65 })
    );
    ring1.rotation.x = Math.PI * 0.36;
    core.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.012, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
    );
    ring2.rotation.y = Math.PI * 0.28;
    ring2.rotation.x = -Math.PI * 0.22;
    core.add(ring2);

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(3.0, 0.008, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0xc4b5fd, transparent: true, opacity: 0.28 })
    );
    ring3.rotation.x = Math.PI * 0.5;
    core.add(ring3);

    // Floating orbital satellites
    const satMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const sats = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), satMat);
      core.add(m);
      sats.push({ mesh: m, radius: 2.15 + (i % 3) * 0.42, speed: 0.45 + i * 0.14, offset: (i * Math.PI * 2) / 6 });
    }

    // Starfield particles
    const count = 900;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xc4b5fd, size: 0.042, transparent: true, opacity: 0.6 });
    const stars = new THREE.Points(pGeo, pMat);
    scene.add(stars);

    function syncTheme() {
      const light = isLight();
      icoMat.color.setHex(light ? 0x6d28d9 : 0xa78bfa);
      icoMat.opacity = light ? 0.32 : 0.52;
      innerMat.color.setHex(light ? 0x0284c7 : 0x38bdf8);
      ring1.material.opacity = light ? 0.32 : 0.65;
      ring2.material.opacity = light ? 0.25 : 0.45;
      ring3.material.opacity = light ? 0.18 : 0.28;
      pMat.color.setHex(light ? 0x5b21b6 : 0xc4b5fd);
      pMat.opacity = light ? 0.32 : 0.6;
    }
    syncTheme();
    window.addEventListener("themechange", syncTheme);

    let mx = 0, my = 0, scrollPct = 0;
    window.addEventListener("mousemove", (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
    window.addEventListener("scroll", () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollPct = window.scrollY / max;
    }, { passive: true });

    function layoutCore() {
      const mobile = window.innerWidth < 900;
      core.scale.setScalar(mobile ? 0.68 : 1);
      core.position.x = mobile ? 0.4 : 2.9;
    }
    layoutCore();

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      layoutCore();
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const t = reduce ? 0 : clock.getElapsedTime();
      icoMesh.rotation.y = t * 0.18 + mx * 0.25;
      icoMesh.rotation.x = t * 0.12 + my * 0.18;
      innerMesh.rotation.y = -t * 0.42;
      innerMesh.rotation.z = t * 0.28;
      ring1.rotation.z = t * 0.22;
      ring2.rotation.z = -t * 0.16;
      ring3.rotation.z = t * 0.08;

      for (const s of sats) {
        const a = t * s.speed + s.offset;
        s.mesh.position.set(Math.cos(a) * s.radius, Math.sin(a * 0.8) * 0.9, Math.sin(a) * s.radius);
      }

      // Smoothly drift core & camera as user scrolls
      const targetX = window.innerWidth < 900 ? 0.3 : 2.9 - Math.sin(scrollPct * Math.PI) * 5.2;
      const targetY = Math.sin(scrollPct * Math.PI * 2) * 0.55;
      core.position.x += (targetX - core.position.x) * 0.05;
      core.position.y += (targetY - core.position.y) * 0.05;
      camera.position.x += (mx * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (-my * 0.4 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      stars.rotation.y = t * 0.018 + scrollPct * 0.6;
      renderer.render(scene, camera);
    }
    animate();
  } catch {
    // Graceful fallback if WebGL/CDN is blocked
  }
}
init3D();

// ---------- 3D Card Tilt & Spotlight ----------
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".tilt").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const rx = ((y / r.height) - 0.5) * -6;
      const ry = ((x / r.width) - 0.5) * 6;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// ---------- Scroll Progress ----------
const scrollLine = document.getElementById("scrollLine");
window.addEventListener("scroll", () => {
  if (!scrollLine) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollLine.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
}, { passive: true });

// ---------- Theme Toggle ----------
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
  window.dispatchEvent(new Event("themechange"));
}
try {
  const saved = localStorage.getItem("theme");
  if (saved) applyTheme(saved);
} catch { /* ignore */ }

themeToggle?.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch { /* ignore */ }
});

// ---------- Mobile Nav ----------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));

// ---------- Copy Email ----------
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

// ---------- Reveal + Animated Counters ----------
function runCounter(el) {
  const target = Number(el.dataset.count || 0);
  if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const dur = 1100;
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString("en-IN");
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("in-view");
        e.target.querySelectorAll("[data-count]").forEach(runCounter);
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.1 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in-view"));
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
