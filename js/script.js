/* ==========================================================================
   Shree Sanwariya Hospital — behaviour & content rendering
   Edit js/content-data.js to change text/images; this file just renders it.
   ========================================================================== */

// ---- Inline icon set (no external icon library / network request needed) ----
const ICONS = {
  stethoscope: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M18 3v4a2 2 0 0 1-2 2h-1"/><circle cx="18" cy="14" r="3"/><path d="M10 13v1a5 5 0 0 0 5 5"/>',
  bed: '<path d="M3 11v7"/><path d="M3 14h18"/><path d="M21 14v4"/><path d="M3 18h18"/><path d="M7 11V8a2 2 0 0 1 2-2h3"/><circle cx="7" cy="9" r="1"/>',
  flask: '<path d="M9 3h6"/><path d="M10 3v6l-5.2 9a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7.5 15h9"/>',
  pulse: '<path d="M3 12h4l2-7 4 14 2-7h6"/>',
  "home-heart": '<path d="M3 11l9-7 9 7"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9"/>',
  doctor: '<circle cx="12" cy="7" r="3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  pill: '<rect x="3" y="10" width="18" height="7" rx="3.5" transform="rotate(-20 12 13)"/><path d="M9 9l2 7"/>',
  nutrition: '<path d="M12 3c2 2 3 4 3 7a5 5 0 0 1-10 0c0-1.5.6-2.7 1.4-3.8"/><path d="M12 10v11"/>',
  emergency: '<path d="M12 2l2.2 4.6L19 8l-3.6 3.3L16.2 16 12 13.6 7.8 16l.8-4.7L5 8l4.8-1.4z"/>',
  ambulance: '<path d="M3 17V9a1 1 0 0 1 1-1h8v9"/><path d="M12 11h4l3 3v3"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M7 8V5h3v3"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 3a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c1 .3 2 .5 3 .7a2 2 0 0 1 1.7 2.1z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 6 10-6"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  whatsapp: '<path d="M20.5 3.5A10 10 0 0 0 3.2 16.2L2 22l5.9-1.2A10 10 0 1 0 20.5 3.5z" fill="currentColor" stroke="none"/><path d="M8.3 7.8c.3-.6.6-.6 1-.6h.7c.2 0 .5 0 .7.5s.8 2 .9 2.1c.1.2.1.4 0 .6-.1.2-.2.3-.4.5-.2.2-.4.4-.5.5-.2.2-.3.4-.1.7.2.3.9 1.4 1.9 2.3 1.3 1.2 2.4 1.5 2.7 1.7.3.2.5.1.6-.1.2-.2.8-1 1-1.3.2-.3.4-.2.7-.1.3.1 2 1 2.3 1.1.3.1.5.2.6.3.1.2.1 1-.3 1.9-.4.9-2.1 1.7-2.9 1.7-.8 0-1.4.1-4.7-1.9-3.1-1.9-5-5.3-5.2-5.5-.2-.3-1.3-1.8-1.3-3.4 0-1.6.9-2.4 1.2-2.7z" fill="#fff" stroke="none"/>',
  menu: '<path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/>',
  close: '<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',
};

function icon(name, extra = "") {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="${extra}">${ICONS[name] || ""}</svg>`;
}

// ---- Fill in hospital info everywhere it's referenced ----
function hydrateHospitalInfo() {
  document.querySelectorAll("[data-info]").forEach((el) => {
    const key = el.getAttribute("data-info");
    if (HOSPITAL_INFO[key] !== undefined) el.textContent = HOSPITAL_INFO[key];
  });

  const wa = HOSPITAL_INFO.whatsappNumber;
  const phonePrimary = HOSPITAL_INFO.phones[0].replace(/\s+/g, "");

  document.querySelectorAll("[data-call-link]").forEach((el) => {
    el.setAttribute("href", `tel:${phonePrimary}`);
  });
  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const msg = encodeURIComponent(
      "Hello Shree Sanwariya Hospital, I would like to book an appointment."
    );
    el.setAttribute("href", `https://wa.me/${wa}?text=${msg}`);
  });
  document.querySelectorAll("[data-mail-link]").forEach((el) => {
    el.setAttribute("href", `mailto:${HOSPITAL_INFO.email}`);
  });

  const mapEl = document.getElementById("map-embed");
  if (mapEl) {
    mapEl.src = `https://www.google.com/maps?q=${encodeURIComponent(HOSPITAL_INFO.mapQuery)}&output=embed`;
  }

  const phoneList = document.getElementById("footer-phones");
  if (phoneList) {
    phoneList.innerHTML = HOSPITAL_INFO.phones
      .map((p) => `<a class="fphone" href="tel:${p.replace(/\s+/g, "")}">${p}</a>`)
      .join("");
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

// ---- Render services grid ----
function renderServices() {
  const el = document.getElementById("services-grid");
  if (!el) return;
  el.innerHTML = SERVICES.map(
    (s) => `
    <div class="card service-card reveal">
      <div class="icon-badge">${icon(s.icon)}</div>
      <h3>${s.title}</h3>
      <div class="hi">${s.titleHi}</div>
      <p>${s.desc}</p>
    </div>`
  ).join("");
}

// ---- Render facility/equipment cards ----
function renderFacilities() {
  const el = document.getElementById("facilities-grid");
  if (!el) return;
  el.innerHTML = FACILITIES.map(
    (f) => `
    <div class="card facility-card reveal">
      <img src="${f.image}" alt="${f.title}" loading="lazy">
      <div class="facility-body">
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
      </div>
    </div>`
  ).join("");
}

// ---- Render highlight strip ----
function renderHighlights() {
  const el = document.getElementById("hero-stats");
  if (!el) return;
  el.innerHTML = HIGHLIGHTS.map(
    (h) => `<div class="hero-stat">${icon(h.icon)}<span>${h.label}</span></div>`
  ).join("");
}

// ---- Render "why choose us" ----
function renderWhyUs() {
  const el = document.getElementById("why-grid");
  if (!el) return;
  el.innerHTML = WHY_US.map(
    (w) => `
    <div class="card why-card reveal">
      <div class="icon-badge">${icon(w.icon)}</div>
      <div>
        <h3>${w.title}</h3>
        <p>${w.desc}</p>
      </div>
    </div>`
  ).join("");
}

// ---- Render gallery ----
function renderGallery() {
  const el = document.getElementById("gallery-grid");
  if (!el) return;
  el.innerHTML = GALLERY.map(
    (g) => `
    <div class="gallery-item reveal">
      <img src="${g.image}" alt="${g.caption}" loading="lazy">
      <div class="gallery-caption">${g.caption}</div>
    </div>`
  ).join("");
}

// ---- Render doctors placeholder cards ----
function renderDoctors() {
  const el = document.getElementById("doctors-grid");
  if (!el) return;
  const slots = 4;
  el.innerHTML = Array.from({ length: slots })
    .map(
      () => `
    <div class="card doctor-card reveal">
      <div class="doctor-avatar">${icon("doctor")}</div>
      <h3>Doctor profile</h3>
      <p>Coming soon — add name, speciality &amp; visiting hours here.</p>
    </div>`
    )
    .join("");
}

// ---- Mobile nav ----
function setupMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const closeBtn = document.getElementById("mobile-nav-close");
  const nav = document.getElementById("mobile-nav");
  if (!toggle || !nav) return;
  const open = () => nav.classList.add("open");
  const close = () => nav.classList.remove("open");
  toggle.addEventListener("click", open);
  closeBtn && closeBtn.addEventListener("click", close);
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}

// ---- Reveal-on-scroll ----
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((i) => i.classList.add("in-view"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((i) => obs.observe(i));
}

// ---- Appointment form -> WhatsApp handoff (no backend/database needed) ----
function setupAppointmentForm() {
  const form = document.getElementById("appointment-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const date = form.date.value;
    const message = form.message.value.trim();

    const lines = [
      "New appointment request:",
      `Name: ${name}`,
      `Phone: ${phone}`,
      date ? `Preferred date: ${date}` : null,
      message ? `Message: ${message}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${text}`, "_blank");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateHospitalInfo();
  renderServices();
  renderFacilities();
  renderHighlights();
  renderWhyUs();
  renderGallery();
  renderDoctors();
  setupMobileNav();
  setupAppointmentForm();
  setupReveal();
});
