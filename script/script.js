const loader = document.getElementById('loader');
window.addEventListener('load', () => {
  setTimeout(() => loader?.classList.add('hide'), 350);
});

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const pages = [...document.querySelectorAll('.page')];
const pageNumber = document.getElementById('pageNumber');
const prevButton = document.getElementById('prevPage');
const nextButton = document.getElementById('nextPage');
let currentPage = 0;

function updatePage(index) {
  currentPage = Math.max(0, Math.min(pages.length - 1, index));
  if (pageNumber) pageNumber.textContent = String(currentPage + 1).padStart(2, '0');
  if (prevButton) prevButton.disabled = currentPage === 0;
  if (nextButton) nextButton.disabled = currentPage === pages.length - 1;
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${pages[currentPage].id}`);
  });
}

function goToPage(index) {
  const target = pages[Math.max(0, Math.min(pages.length - 1, index))];
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  updatePage(pages.indexOf(target));
}

prevButton?.addEventListener('click', () => goToPage(currentPage - 1));
nextButton?.addEventListener('click', () => goToPage(currentPage + 1));

const pageObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) updatePage(pages.indexOf(entry.target));
  });
}, { threshold: 0.45 });
pages.forEach(page => pageObserver.observe(page));

document.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') goToPage(currentPage + 1);
  if (event.key === 'ArrowLeft') goToPage(currentPage - 1);
  if (event.key === 'Escape') closeLightbox();
});

// Galeria ampliada
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const galleryImages = [...document.querySelectorAll('.gallery-item img')];
let activeImage = 0;

function showLightbox(index) {
  activeImage = (index + galleryImages.length) % galleryImages.length;
  const selected = galleryImages[activeImage];
  lightboxImage.src = selected.src;
  lightboxImage.alt = selected.alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox?.classList.remove('open');
  lightbox?.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
galleryImages.forEach((img, index) => img.addEventListener('click', () => showLightbox(index)));
document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev')?.addEventListener('click', () => showLightbox(activeImage - 1));
document.getElementById('lightboxNext')?.addEventListener('click', () => showLightbox(activeImage + 1));
lightbox?.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
