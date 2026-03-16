/* ============================================================
   CGE IMMOBILIER - Main Application Script
   ============================================================ */

"use strict";

// ─── State ─────────────────────────────────────────────────────────────────
const state = {
  favorites: new Set(JSON.parse(localStorage.getItem('immo_favorites') || '[]')),
  activeFilter: 'all',
  searchParams: { type: 'all', city: '', maxPrice: 100000000, minRooms: 0 },
  filteredProperties: [],
  currentPage: 1,
  itemsPerPage: 6,
  modalProperty: null,
  mobileMenuOpen: false,
  currentSlide: 0,
  heroSlides: [
    {
      title: "Votre maison de rêve vous attend",
      subtitle: "Plus de 10 000 familles ont fait confiance à CGE Immobilier depuis 30 ans en Afrique de l'Ouest.",
      bg: "https://www.cgeimmobilier.com/assets/images/img_agence.jpg?1683012775"
    },
    {
      title: "Des logements pour toutes les familles",
      subtitle: "Du studio aux grandes villas, nous proposons des solutions adaptées à tous les budgets.",
      bg: "https://www.cgeimmobilier.com/assets/images/efficacite.jpg"
    },
    {
      title: "Bâtisseurs de votre avenir",
      subtitle: "CGE Immobilier s'engage sur la qualité, les délais et votre satisfaction totale.",
      bg: "https://www.cgeimmobilier.com/assets/images/equipe.jpg"
    }
  ]
};

// ─── Utils ─────────────────────────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function formatPrice(n) {
  return new Intl.NumberFormat('fr-FR').format(n) + ' XOF';
}

function showToast(msg, icon = '✅') {
  const t = $('#toast');
  $('#toast-icon').textContent = icon;
  $('#toast-text').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

function saveFavorites() {
  localStorage.setItem('immo_favorites', JSON.stringify([...state.favorites]));
}

// ─── Navbar ────────────────────────────────────────────────────────────────
function initNavbar() {
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobile-menu');
  const navLinks = $$('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      $('#back-to-top').classList.add('visible');
    } else {
      navbar.classList.remove('scrolled');
      $('#back-to-top').classList.remove('visible');
    }

    // Active nav link based on scroll
    const sections = ['hero','properties','programs','about','simulator','testimonials','contact'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 150) current = id;
    });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.dataset.section === current);
    });
  });

  hamburger.addEventListener('click', () => {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    mobileMenu.classList.toggle('hidden', !state.mobileMenuOpen);
    hamburger.innerHTML = state.mobileMenuOpen
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`;
  });

  // Nav link click → smooth scroll + close mobile menu
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.dataset.section);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      mobileMenu.classList.add('hidden');
      state.mobileMenuOpen = false;
    });
  });

  // Back to top
  $('#back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── Hero Slider ───────────────────────────────────────────────────────────
function initHeroSlider() {
  const slides = state.heroSlides;
  let idx = 0;
  const titleEl = $('#hero-title');
  const subtitleEl = $('#hero-subtitle');
  const dotsContainer = $('#hero-dots');

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = `w-2 h-2 rounded-full transition-all duration-300 ${i === 0 ? 'bg-yellow-400 w-6' : 'bg-white/30'}`;
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(i) {
    idx = i;
    titleEl.style.opacity = '0';
    subtitleEl.style.opacity = '0';
    setTimeout(() => {
      titleEl.textContent = slides[i].title;
      subtitleEl.textContent = slides[i].subtitle;
      titleEl.style.opacity = '1';
      subtitleEl.style.opacity = '1';
    }, 300);
    $$('#hero-dots button').forEach((dot, di) => {
      dot.className = `rounded-full transition-all duration-300 ${di === i ? 'bg-yellow-400 w-6 h-2' : 'bg-white/30 w-2 h-2'}`;
    });
  }

  titleEl.style.transition = 'opacity 0.3s ease';
  subtitleEl.style.transition = 'opacity 0.3s ease';

  setInterval(() => {
    idx = (idx + 1) % slides.length;
    goToSlide(idx);
  }, 5000);

  // Prev/Next
  $('#hero-prev')?.addEventListener('click', () => {
    idx = (idx - 1 + slides.length) % slides.length;
    goToSlide(idx);
  });
  $('#hero-next')?.addEventListener('click', () => {
    idx = (idx + 1) % slides.length;
    goToSlide(idx);
  });
}

// ─── Search ────────────────────────────────────────────────────────────────
function initSearch() {
  const form = $('#search-form');
  const priceInput = $('#price-range');
  const priceLabel = $('#price-label');

  if (priceInput) {
    priceInput.addEventListener('input', () => {
      const val = parseInt(priceInput.value);
      priceLabel.textContent = val >= 100000000 ? 'Illimité' : formatPrice(val);
    });
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const typeVal = $('#search-type')?.value || 'all';
    const cityVal = $('#search-city')?.value || '';
    const roomsVal = parseInt($('#search-rooms')?.value || '0');
    const priceVal = parseInt(priceInput?.value || '100000000');

    state.searchParams = { type: typeVal, city: cityVal, maxPrice: priceVal, minRooms: roomsVal };
    state.currentPage = 1;
    renderProperties();

    // Scroll to properties
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
    showToast('Recherche effectuée avec succès', '🔍');
  });
}

// ─── Properties ────────────────────────────────────────────────────────────
function filterProperties() {
  const { type, city, maxPrice, minRooms } = state.searchParams;

  return PROPERTIES.filter(p => {
    if (state.activeFilter !== 'all' && p.type !== state.activeFilter) return false;
    if (type !== 'all' && p.type !== type) return false;
    if (city && !p.city.toLowerCase().includes(city.toLowerCase()) && !p.neighborhood.toLowerCase().includes(city.toLowerCase())) return false;
    if (p.price > maxPrice) return false;
    if (p.rooms < minRooms) return false;
    return true;
  });
}

function renderPropertyCard(prop) {
  const isFav = state.favorites.has(prop.id);
  const badge = prop.badge ? `<div class="property-badge badge-${prop.badgeColor}">${prop.badge}</div>` : '';
  const surface = prop.land ? `<div class="property-stat"><svg viewBox="0 0 24 24" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>${prop.land} m² terrain</div>` : '';

  return `
    <article class="property-card reveal" data-id="${prop.id}" onclick="openModal(${prop.id})">
      <div class="property-img-wrapper">
        <img src="${prop.images[0]}" alt="${prop.title}" loading="lazy">
        ${badge}
        <button class="favorite-btn ${isFav ? 'active' : ''}" data-id="${prop.id}" onclick="toggleFavorite(event, ${prop.id})">
          <svg viewBox="0 0 24 24" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <div class="property-type-tag">${prop.type === 'neuf' ? 'Neuf' : 'Occasion'}</div>
      </div>
      <div class="property-info">
        <div class="property-price">${formatPrice(prop.price)} <sup>HAI</sup></div>
        <div class="property-title">${prop.title}</div>
        <div class="property-location">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${prop.neighborhood}, ${prop.city}
        </div>
      </div>
      <div class="property-stats">
        <div class="property-stat">
          <svg viewBox="0 0 24 24" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          ${prop.rooms} pièces
        </div>
        <div class="property-stat">
          <svg viewBox="0 0 24 24" stroke-width="2"><path d="M2 4v16"/><path d="M22 4v16"/><path d="M2 12h20"/><rect x="6" y="8" width="4" height="4" rx="1"/><rect x="14" y="8" width="4" height="4" rx="1"/></svg>
          ${prop.bedrooms} chambres
        </div>
        <div class="property-stat">
          <svg viewBox="0 0 24 24" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18"/></svg>
          ${prop.surface} m²
        </div>
        ${prop.garage ? `<div class="property-stat"><svg viewBox="0 0 24 24" stroke-width="2"><path d="M3 18v-6l3-3h12l3 3v6"/><path d="M3 18h18"/></svg> Garage</div>` : ''}
      </div>
    </article>
  `;
}

function renderProperties() {
  const grid = $('#properties-grid');
  const countEl = $('#properties-count');
  const loadMoreBtn = $('#load-more-btn');
  if (!grid) return;

  state.filteredProperties = filterProperties();
  const total = state.filteredProperties.length;
  const displayed = state.filteredProperties.slice(0, state.currentPage * state.itemsPerPage);

  countEl && (countEl.textContent = `${total} bien${total > 1 ? 's' : ''} trouvé${total > 1 ? 's' : ''}`);

  if (total === 0) {
    grid.innerHTML = `
      <div class="no-results" style="grid-column: 1/-1">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <p style="font-size:1.1rem;color:var(--text-light);margin-bottom:.5rem">Aucun bien trouvé</p>
        <p style="font-size:.85rem;color:var(--text-muted)">Modifiez vos critères de recherche</p>
      </div>`;
    if (loadMoreBtn) loadMoreBtn.style.display = 'none';
    return;
  }

  grid.innerHTML = displayed.map(renderPropertyCard).join('');

  // Trigger reveal animations
  setTimeout(() => {
    $$('.property-card.reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('revealed'), i * 80);
    });
  }, 50);

  if (loadMoreBtn) {
    const hasMore = displayed.length < total;
    loadMoreBtn.style.display = hasMore ? 'flex' : 'none';
    loadMoreBtn.textContent = `Voir plus (${total - displayed.length} restants)`;
  }
}

function initFilterTabs() {
  $$('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeFilter = tab.dataset.filter;
      state.currentPage = 1;
      renderProperties();
    });
  });

  $('#load-more-btn')?.addEventListener('click', () => {
    state.currentPage++;
    renderProperties();
  });
}

// ─── Favorites ─────────────────────────────────────────────────────────────
function toggleFavorite(e, id) {
  e.stopPropagation();
  const btn = e.currentTarget;
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
    btn.classList.remove('active');
    showToast('Retiré des favoris', '💔');
  } else {
    state.favorites.add(id);
    btn.classList.add('active');
    showToast('Ajouté aux favoris', '❤️');
  }
  saveFavorites();
  updateFavCount();
}

function updateFavCount() {
  const el = $('#fav-count');
  if (el) {
    el.textContent = state.favorites.size;
    el.style.display = state.favorites.size > 0 ? 'flex' : 'none';
  }
}

// ─── Modal ─────────────────────────────────────────────────────────────────
function openModal(id) {
  const prop = PROPERTIES.find(p => p.id === id);
  if (!prop) return;
  state.modalProperty = prop;

  const overlay = $('#modal-overlay');
  const content = $('#modal-content');
  let currentImg = 0;

  function renderImg() {
    return `<img src="${prop.images[currentImg] || prop.images[0]}" alt="${prop.title}" style="width:100%;height:340px;object-fit:cover;transition:opacity 0.3s">`;
  }

  content.innerHTML = `
    <div style="position:relative">
      <div id="modal-img-wrapper" style="position:relative;overflow:hidden;height:340px;border-radius:20px 20px 0 0">
        ${renderImg()}
        ${prop.images.length > 1 ? `
          <button onclick="modalPrevImg()" style="position:absolute;left:1rem;top:50%;transform:translateY(-50%);background:rgba(0,0,0,0.6);border:none;color:white;width:40px;height:40px;border-radius:50%;cursor:pointer;font-size:1.1rem">‹</button>
          <button onclick="modalNextImg()" style="position:absolute;right:1rem;top:50%;transform:translateY(-50%);background:rgba(0,0,0,0.6);border:none;color:white;width:40px;height:40px;border-radius:50%;cursor:pointer;font-size:1.1rem">›</button>
          <div style="position:absolute;bottom:1rem;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.6);color:white;font-size:0.75rem;padding:0.3rem 0.7rem;border-radius:100px">
            ${prop.images.length} photos
          </div>
        ` : ''}
      </div>
      <button onclick="closeModal()" style="position:absolute;top:1rem;right:1rem;background:rgba(0,0,0,0.7);border:none;color:white;width:36px;height:36px;border-radius:50%;cursor:pointer;font-size:1.1rem;display:flex;align-items:center;justify-content:center">✕</button>
    </div>
    <div style="padding:2rem">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;margin-bottom:1.5rem">
        <div>
          <div style="font-size:0.75rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.3rem">Réf. ${prop.ref}</div>
          <h2 style="font-family:'Playfair Display',serif;font-size:1.6rem;font-weight:700;margin-bottom:0.4rem">${prop.title}</h2>
          <div style="display:flex;align-items:center;gap:0.4rem;color:var(--text-muted);font-size:0.85rem">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${prop.neighborhood}, ${prop.city}
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-family:'Playfair Display',serif;font-size:2rem;font-weight:700;color:var(--gold)">${formatPrice(prop.price)}</div>
          <div style="font-size:0.75rem;color:var(--text-muted)">Honoraires inclus</div>
        </div>
      </div>
      
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:1rem;margin-bottom:1.5rem">
        ${[
          { label: 'Pièces', value: prop.rooms, icon: '🏠' },
          { label: 'Chambres', value: prop.bedrooms, icon: '🛏️' },
          { label: 'Salles de bain', value: prop.bathrooms, icon: '🚿' },
          { label: 'Surface', value: prop.surface + ' m²', icon: '📐' },
          prop.land ? { label: 'Terrain', value: prop.land + ' m²', icon: '🌿' } : null,
          prop.garage ? { label: 'Garage', value: 'Oui', icon: '🚗' } : null,
          prop.pool ? { label: 'Piscine', value: 'Oui', icon: '🏊' } : null,
        ].filter(Boolean).map(item => `
          <div style="background:rgba(255,255,255,0.05);border:1px solid var(--dark-border);border-radius:12px;padding:0.9rem;text-align:center">
            <div style="font-size:1.3rem;margin-bottom:0.4rem">${item.icon}</div>
            <div style="font-weight:700;font-size:1rem;color:var(--gold-light)">${item.value}</div>
            <div style="font-size:0.72rem;color:var(--text-muted);margin-top:0.15rem">${item.label}</div>
          </div>
        `).join('')}
      </div>
      
      <div style="margin-bottom:1.5rem">
        <h3 style="font-size:1rem;font-weight:600;margin-bottom:0.75rem">Description</h3>
        <p style="color:var(--text-light);font-size:0.9rem;line-height:1.7">${prop.description}</p>
      </div>
      
      <div style="margin-bottom:2rem">
        <h3 style="font-size:1rem;font-weight:600;margin-bottom:0.75rem">Équipements & Services</h3>
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem">
          ${prop.features.map(f => `<span class="tag">✓ ${f}</span>`).join('')}
        </div>
      </div>
      
      <div style="display:flex;gap:1rem;flex-wrap:wrap">
        <button class="btn-primary" onclick="contactForProperty('${prop.title}')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.12 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.5a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z"/></svg>
          Nous contacter
        </button>
        <button class="btn-outline" onclick="toggleFavorite({stopPropagation:()=>{}}, ${prop.id}); updateModalFav(${prop.id})">
          ${state.favorites.has(prop.id) ? '❤️ Dans mes favoris' : '🤍 Ajouter aux favoris'}
        </button>
        <button class="btn-ghost" onclick="shareProperty('${prop.title}', ${prop.id})">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          Partager
        </button>
      </div>
    </div>
  `;

  window._currentModalProp = prop;
  window._currentModalImgIdx = 0;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

window.modalPrevImg = function() {
  const prop = window._currentModalProp;
  window._currentModalImgIdx = (window._currentModalImgIdx - 1 + prop.images.length) % prop.images.length;
  const img = $('#modal-img-wrapper img');
  if (img) { img.style.opacity = '0'; setTimeout(() => { img.src = prop.images[window._currentModalImgIdx]; img.style.opacity = '1'; }, 200); }
};
window.modalNextImg = function() {
  const prop = window._currentModalProp;
  window._currentModalImgIdx = (window._currentModalImgIdx + 1) % prop.images.length;
  const img = $('#modal-img-wrapper img');
  if (img) { img.style.opacity = '0'; setTimeout(() => { img.src = prop.images[window._currentModalImgIdx]; img.style.opacity = '1'; }, 200); }
};

function closeModal() {
  $('#modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

$('#modal-overlay')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

window.openModal = openModal;
window.closeModal = closeModal;
window.toggleFavorite = toggleFavorite;
window.updateModalFav = function(id) {};

function contactForProperty(title) {
  closeModal();
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    const msgArea = $('#contact-message');
    if (msgArea) msgArea.value = `Bonjour, je suis intéressé(e) par le bien "${title}". Pouvez-vous me contacter ?`;
  }, 600);
}
window.contactForProperty = contactForProperty;

function shareProperty(title, id) {
  const url = window.location.href.split('#')[0] + '#property-' + id;
  if (navigator.share) {
    navigator.share({ title: `CGE Immobilier — ${title}`, url });
  } else {
    navigator.clipboard?.writeText(url).then(() => showToast('Lien copié !', '📋'));
  }
}
window.shareProperty = shareProperty;

// ─── Programs ──────────────────────────────────────────────────────────────
function renderPrograms() {
  const grid = $('#programs-grid');
  if (!grid) return;

  grid.innerHTML = PROGRAMS.map((p, i) => `
    <div class="program-card reveal" style="animation-delay:${i*0.1}s">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="program-overlay">
        <div class="program-status">${p.status}</div>
        <h3 style="font-family:'Playfair Display',serif;font-size:1.2rem;font-weight:700;margin-bottom:0.4rem">${p.name}</h3>
        <p style="font-size:0.8rem;color:rgba(255,255,255,0.8);line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${p.description}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1rem">
          <div style="display:flex;align-items:center;gap:0.4rem;font-size:0.78rem;color:rgba(255,255,255,0.6)">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            ${p.location}
          </div>
          <div style="background:rgba(201,162,39,0.2);color:var(--gold);font-size:0.72rem;font-weight:700;padding:0.2rem 0.6rem;border-radius:100px">${p.count} biens</div>
        </div>
      </div>
    </div>
  `).join('');

  triggerReveal();
}

// ─── Stats Counter ─────────────────────────────────────────────────────────
function animateCounter(el, target, suffix) {
  const start = 0;
  const duration = 2000;
  const startTime = performance.now();
  const numTarget = parseFloat(target.replace(/[^0-9.]/g, ''));

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * numTarget);
    el.textContent = (target.includes('+') ? current.toLocaleString('fr-FR') + '+' : current.toLocaleString('fr-FR')) + (suffix || '');
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

function initStats() {
  const grid = $('#stats-grid');
  if (!grid) return;

  grid.innerHTML = STATS.map(s => `
    <div class="stat-card reveal">
      <div class="stat-number" data-target="${s.value}">${s.value}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');

  // Animate on visibility
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$('.stat-number').forEach(el => {
          animateCounter(el, el.dataset.target, '');
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const statsSection = $('#stats-section');
  if (statsSection) observer.observe(statsSection);
}

// ─── Testimonials ──────────────────────────────────────────────────────────
function renderTestimonials() {
  const grid = $('#testimonials-grid');
  if (!grid) return;

  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card reveal">
      <div class="quote-icon">"</div>
      <div class="stars">
        ${[1,2,3,4,5].map(i => `<svg class="star ${i <= t.rating ? '' : 'empty'}" viewBox="0 0 24 24"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>`).join('')}
      </div>
      <p style="color:var(--text-light);font-size:0.9rem;line-height:1.7;margin-bottom:1.5rem;flex:1">"${t.text}"</p>
      <div style="display:flex;align-items:center;gap:0.75rem;margin-top:auto">
        <div class="avatar-circle">${t.avatar}</div>
        <div>
          <div style="font-weight:600;font-size:0.9rem">${t.name}</div>
          <div style="font-size:0.78rem;color:var(--text-muted)">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');

  triggerReveal();
}

// ─── Simulator ─────────────────────────────────────────────────────────────
function initSimulator() {
  const form = $('#simulator-form');
  if (!form) return;

  function calculate() {
    const price = parseFloat($('#sim-price')?.value || 0);
    const apport = parseFloat($('#sim-apport')?.value || 0);
    const rate = parseFloat($('#sim-rate')?.value || 5) / 100 / 12;
    const years = parseInt($('#sim-duration')?.value || 20);
    const months = years * 12;
    const principal = price - apport;

    if (principal <= 0 || rate === 0) {
      $('#sim-result-monthly').textContent = '—';
      return;
    }

    const monthly = principal * (rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    const totalPayment = monthly * months;
    const totalInterest = totalPayment - principal;

    $('#sim-result-monthly').textContent = formatPrice(Math.round(monthly));
    $('#sim-result-total').textContent = formatPrice(Math.round(totalPayment));
    $('#sim-result-interest').textContent = formatPrice(Math.round(totalInterest));
    $('#sim-result-principal').textContent = formatPrice(Math.round(principal));

    // Progress bar
    const apportPct = Math.min((apport / price) * 100, 100) || 0;
    const apportBar = $('#sim-apport-bar');
    const loanBar = $('#sim-loan-bar');
    if (apportBar) apportBar.style.width = apportPct + '%';
    if (loanBar) loanBar.style.width = (100 - apportPct) + '%';
  }

  $$('#simulator-form input, #simulator-form select').forEach(el => {
    el.addEventListener('input', calculate);
  });

  calculate();
}

// ─── Contact Form ──────────────────────────────────────────────────────────
function initContact() {
  const form = $('#contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Envoi en cours...';
    btn.disabled = true;
    setTimeout(() => {
      showToast('Message envoyé avec succès !', '✅');
      form.reset();
      btn.textContent = 'Envoyer le message';
      btn.disabled = false;
    }, 1500);
  });
}

// ─── Intersection Observer (reveal) ────────────────────────────────────────
function triggerReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('revealed'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  $$('.reveal').forEach(el => observer.observe(el));
}

// ─── Values Section ─────────────────────────────────────────────────────────
const VALUES = [
  { icon: `<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>`, title: "Satisfaction Client", text: "Nous visons l'objectif « Zéro Plainte ». Le client est au cœur de chacune de nos décisions et actions." },
  { icon: `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`, title: "Qualité & Délais", text: "La qualité est non négociable et chaque logement est livré dans les délais convenus. C'est notre engagement." },
  { icon: `<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>`, title: "Innovation", text: "Nous explorons sans cesse de nouvelles idées pour améliorer nos produits et anticiper les tendances de demain." },
  { icon: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`, title: "Esprit d'Équipe", text: "La collaboration et la diversité des idées sont les moteurs de notre croissance et de notre culture d'entreprise." },
  { icon: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>`, title: "Intégrité", text: "La transparence et l'honnêteté guident toutes nos relations, avec nos clients comme avec nos partenaires." },
  { icon: `<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`, title: "Impact Africain", text: "Bâtisseurs de l'Afrique de demain, nous œuvrons pour un développement urbain durable et inclusif." }
];

function renderValues() {
  const grid = $('#values-grid');
  if (!grid) return;
  grid.innerHTML = VALUES.map(v => `
    <div class="value-card reveal">
      <div class="value-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2">${v.icon}</svg>
      </div>
      <h3 style="font-weight:700;font-size:1rem;margin-bottom:0.5rem">${v.title}</h3>
      <p style="color:var(--text-light);font-size:0.875rem;line-height:1.6">${v.text}</p>
    </div>
  `).join('');
  triggerReveal();
}

// ─── Init ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroSlider();
  initSearch();
  renderProperties();
  initFilterTabs();
  renderPrograms();
  initStats();
  renderValues();
  renderTestimonials();
  initSimulator();
  initContact();
  updateFavCount();
  triggerReveal();

  // Global intersection observer for all .reveal elements
  const globalObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        globalObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  $$('.reveal').forEach(el => globalObserver.observe(el));
});
