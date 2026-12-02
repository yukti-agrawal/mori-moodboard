const pins = [...document.querySelectorAll('.pin')];
const filters = document.getElementById('filters');
const searchInput = document.getElementById('searchInput');
const savedFilter = document.getElementById('savedFilter');
const savedCount = document.getElementById('savedCount');
const emptyState = document.getElementById('emptyState');
const masonry = document.getElementById('masonry');
const toast = document.getElementById('toast');
let activeFilter = 'all';
let showSaved = false;
let toastTimer;

const getSaved = () => {
  try { return JSON.parse(localStorage.getItem('mori-saved') || '[]'); }
  catch { return []; }
};
let saved = getSaved();

function updateSavedUI() {
  savedCount.textContent = saved.length;
  pins.forEach(pin => {
    const title = pin.dataset.title;
    const button = pin.querySelector('.save-btn');
    if (!button) return;
    const isSaved = saved.includes(title);
    button.classList.toggle('saved', isSaved);
    button.textContent = isSaved ? '♥' : '♡';
    button.setAttribute('aria-pressed', String(isSaved));
  });
}
function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2100);
}
function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  pins.forEach(pin => {
    const matchesCategory = activeFilter === 'all' || pin.dataset.category === activeFilter;
    const matchesSearch = pin.dataset.title.includes(query) || pin.textContent.toLowerCase().includes(query);
    const matchesSaved = !showSaved || saved.includes(pin.dataset.title);
    const show = matchesCategory && matchesSearch && matchesSaved;
    pin.hidden = !show;
    if (show) visible++;
  });
  emptyState.hidden = visible !== 0;
  masonry.hidden = visible === 0;
}
filters.addEventListener('click', event => {
  const chip = event.target.closest('[data-filter]');
  if (!chip) return;
  activeFilter = chip.dataset.filter;
  filters.querySelectorAll('.filter-chip').forEach(item => item.classList.toggle('selected', item === chip));
  showSaved = false;
  savedFilter.setAttribute('aria-pressed', 'false');
  applyFilters();
});
searchInput.addEventListener('input', applyFilters);
savedFilter.addEventListener('click', () => {
  showSaved = !showSaved;
  savedFilter.setAttribute('aria-pressed', String(showSaved));
  savedFilter.style.background = showSaved ? 'var(--ink)' : 'transparent';
  savedFilter.style.color = showSaved ? 'var(--paper)' : 'var(--ink)';
  applyFilters();
  if (showSaved) notify('Your saved little things ♡');
});
masonry.addEventListener('click', event => {
  const saveButton = event.target.closest('.save-btn');
  const pin = event.target.closest('.pin');
  if (!pin) return;
  if (saveButton) {
    event.stopPropagation();
    const title = pin.dataset.title;
    saved = saved.includes(title) ? saved.filter(item => item !== title) : [...saved, title];
    localStorage.setItem('mori-saved', JSON.stringify(saved));
    updateSavedUI();
    applyFilters();
    notify(saved.includes(title) ? 'Saved to your collection ♥' : 'Removed from saved');
    return;
  }
  const image = pin.querySelector('img');
  if (!image) return;
  openModal(image.src, pin.querySelector('h3').textContent, pin.querySelector('.pin-meta p').textContent, image.alt);
});
function openModal(src, title, description, alt) {
  document.getElementById('modalImage').src = src;
  document.getElementById('modalImage').alt = alt;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalDescription').textContent = description;
  const modal = document.getElementById('imageModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const modal = document.getElementById('imageModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('imageModal').addEventListener('click', e => { if (e.target.id === 'imageModal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

document.getElementById('shuffleBtn').addEventListener('click', () => {
  for (let i = masonry.children.length; i >= 0; i--) masonry.appendChild(masonry.children[Math.random() * i | 0]);
  notify('A fresh arrangement ✳');
});
document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('mori-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});
if (localStorage.getItem('mori-theme') === 'dark') document.body.classList.add('dark');

document.getElementById('menuToggle').addEventListener('click', () => {
  document.querySelector('.desktop-nav').classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.desktop-nav').classList.remove('open');
}));

// Subtle pointer tilt gives each inspiration card a tactile, 3D feel on desktop.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  pins.forEach(pin => {
    pin.addEventListener('mousemove', e => {
      const rect = pin.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - .5;
      const y = (e.clientY - rect.top) / rect.height - .5;
      pin.style.transform = `perspective(850px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg) translateY(-3px)`;
    });
    pin.addEventListener('mouseleave', () => pin.style.transform = '');
  });
}
updateSavedUI();
applyFilters();
