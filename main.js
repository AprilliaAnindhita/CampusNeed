/**
 * main.js — CampusNeed
 * ============================================================
 * File ini berisi semua logika JavaScript:
 * 1. Fungsi render (mengisi HTML dari data.js)
 * 2. Interaksi UI (smooth scroll, navbar scroll effect, dll)
 *
 * CATATAN: File ini bergantung pada data.js.
 * Pastikan data.js di-load SEBELUM main.js di index.html.
 * ============================================================
 */

// ===========================================================
// BAGIAN 1 — FUNGSI RENDER
// Fungsi-fungsi ini membaca variabel dari data.js dan
// mengisi elemen HTML yang sudah ada di index.html.
// ===========================================================

/**
 * Render daftar listing di hero card kanan
 */
function renderHeroListings() {
  const container = document.getElementById("hero-listings");
  if (!container) return;

  container.innerHTML = heroListings.map(item => `
    <div class="item-card">
      <div class="item-icon ${item.type}">${item.icon}</div>
      <div class="item-info">
        <div class="item-name">${item.name}</div>
        <div class="item-sub">${item.sub}</div>
      </div>
      <div>
        <div class="item-price">${item.price}</div>
        <span class="item-tag ${item.tagClass}">${item.tag}</span>
      </div>
    </div>
  `).join("");
}

/**
 * Render mini statistik di bawah hero card
 */
function renderHeroStats() {
  const container = document.getElementById("hero-stats");
  if (!container) return;

  container.innerHTML = heroStats.map(stat => `
    <div class="stat-mini">
      <span class="stat-mini-num">${stat.num}</span>
      <div class="stat-mini-label">${stat.label}</div>
    </div>
  `).join("");
}

/**
 * Render card-card masalah
 */
function renderProblems() {
  const container = document.getElementById("problem-grid");
  if (!container) return;

  container.innerHTML = problems.map(item => `
    <div class="problem-card">
      <div class="problem-icon ${item.iconClass}">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    </div>
  `).join("");
}

/**
 * Render daftar fitur modul Rent
 */
function renderRentFeatures() {
  const container = document.getElementById("rent-features");
  if (!container) return;

  container.innerHTML = rentFeatures.map(f => `
    <li><span class="check">✓</span>${f}</li>
  `).join("");
}

/**
 * Render daftar fitur modul Sell
 */
function renderSellFeatures() {
  const container = document.getElementById("sell-features");
  if (!container) return;

  container.innerHTML = sellFeatures.map(f => `
    <li><span class="check">✓</span>${f}</li>
  `).join("");
}

/**
 * Render card-card keamanan
 */
function renderSecurity() {
  const container = document.getElementById("security-grid");
  if (!container) return;

  container.innerHTML = securityFeatures.map(item => `
    <div class="security-card">
      <div class="security-icon">${item.icon}</div>
      <div>
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>
    </div>
  `).join("");
}

/**
 * Render card-card USP
 */
function renderUSP() {
  const container = document.getElementById("usp-grid");
  if (!container) return;

  container.innerHTML = uspItems.map(item => `
    <div class="usp-card">
      <div class="usp-num">${item.num}</div>
      <span class="usp-icon">${item.icon}</span>
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
    </div>
  `).join("");
}

/**
 * Render langkah-langkah alur / cara kerja
 */
function renderFlow() {
  const container = document.getElementById("flow-steps");
  if (!container) return;

  container.innerHTML = flowSteps.map(step => `
    <div class="flow-step">
      <div class="step-circle">${step.icon}</div>
      <h4>${step.title}</h4>
      <p>${step.desc}</p>
    </div>
  `).join("");
}

/**
 * Render card anggota tim
 */
function renderTeam() {
  const container = document.getElementById("team-grid");
  if (!container) return;

  container.innerHTML = teamMembers.map(member => {
    const avatarStyle = member.avatarColor
      ? `style="background: ${member.avatarColor};"`
      : "";
    return `
      <div class="team-card">
        <div class="avatar" ${avatarStyle}>${member.initials}</div>
        <h4>${member.name}</h4>
        <div class="nim">${member.nim}</div>
        <div class="uni">
          ${member.prodi}<br>
          ${member.fakultas}<br>
          ${member.univ}
        </div>
      </div>
    `;
  }).join("");
}

/**
 * Render teks footer dari data
 */
function renderFooter() {
  const el = document.getElementById("footer-text");
  if (!el) return;

  el.innerHTML = `
    <p>© ${footerInfo.year} <span>${footerInfo.brandName}</span> — ${footerInfo.tagline}</p>
    <p style="margin-top: 6px;">Dosen Pengampu: <span>${footerInfo.dosen}</span> | ${footerInfo.institusi}</p>
  `;
}

// ===========================================================
// BAGIAN 2 — INTERAKSI UI
// ===========================================================

/**
 * Smooth scroll untuk semua link anchor (#section)
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId.length > 1) {
        e.preventDefault();
        document.querySelector(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

/**
 * Efek navbar: tambah shadow saat scroll ke bawah
 * (opsional tapi bagus untuk UX)
 */
function initNavbarScrollEffect() {
  const nav = document.querySelector("nav");
  if (!nav) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      nav.style.boxShadow = "0 2px 16px rgba(0,0,0,0.08)";
    } else {
      nav.style.boxShadow = "none";
    }
  });
}

// ===========================================================
// BAGIAN 3 — INIT
// Panggil semua fungsi saat halaman selesai dimuat
// ===========================================================
document.addEventListener("DOMContentLoaded", () => {
  // Render semua konten dari data.js
  renderHeroListings();
  renderHeroStats();
  renderProblems();
  renderRentFeatures();
  renderSellFeatures();
  renderSecurity();
  renderUSP();
  renderFlow();
  renderTeam();
  renderFooter();

  // Aktifkan interaksi UI
  initSmoothScroll();
  initNavbarScrollEffect();
});
