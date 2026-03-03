/* ═══════════════════════════════════════════════
   GALLERY DATA
   To add a new piece, copy one object and fill in your details.
   detailImages can have as many images as you like.
═══════════════════════════════════════════════ */
const pieces = [
  {
    id: '1',
    title: { en: 'Winter', ka: 'ზამთარი' },
    coverImage: 'images/image11.jpg',
    detailImages: [
      'images/image11.jpg',
      'images/image2.jpg',
      'images/image3.jpg',
    ],
    dimensions: { en: '12" × 16" (30 × 40 cm)', ka: '30 × 40 სმ' },
    materials: { en: 'Cotton thread on linen, framed', ka: 'ბამბის ძაფი სელზე, ჩარჩოში' },
    price: '€180',
  },
  {
    id: '2',
    title: { en: 'Woman', ka: 'ქალი' },
    coverImage: 'images/image4.jpg',
    detailImages: [
      'images/image4.jpg',
    ],
    dimensions: { en: '8" diameter (20 cm)', ka: '20 სმ დიამეტრი' },
    materials: { en: 'Silk and cotton thread on cotton, bamboo hoop', ka: 'აბრეშუმისა და ბამბის ძაფი ბამბაზე, ბამბუკის წრე' },
    price: '€120',
  },
  {
    id: '3',
    title: { en: 'Portrait Study', ka: 'პორტრეტის ესკიზი' },
    coverImage: 'https://images.unsplash.com/photo-1617804148450-ae41d0f6b94d?w=800&q=80',
    detailImages: [
      'https://images.unsplash.com/photo-1617804148450-ae41d0f6b94d?w=1080&q=80',
      'https://images.unsplash.com/photo-1742137745499-34954ce3f1bc?w=1080&q=80',
    ],
    dimensions: { en: '10" × 14" (25 × 35 cm)', ka: '25 × 35 სმ' },
    materials: { en: 'Mixed thread on linen, unframed', ka: 'შერეული ძაფი სელზე, ჩარჩოს გარეშე' },
    price: '€220',
  },
  {
    id: '4',
    title: { en: 'Geometric Harmony', ka: 'გეომეტრიული ჰარმონია' },
    coverImage: 'https://images.unsplash.com/photo-1726406569600-f189ff1b3157?w=800&q=80',
    detailImages: [
      'https://images.unsplash.com/photo-1726406569600-f189ff1b3157?w=1080&q=80',
      'https://images.unsplash.com/photo-1657470036063-c7e49da31393?w=1080&q=80',
    ],
    dimensions: { en: '14" × 14" (35 × 35 cm)', ka: '35 × 35 სმ' },
    materials: { en: 'Cotton thread on cotton, wooden frame', ka: 'ბამბის ძაფი ბამბაზე, ხის ჩარჩო' },
    price: '€160',
  },
  {
    id: '5',
    title: { en: 'Texture Study', ka: 'ტექსტურის ესკიზი' },
    coverImage: 'https://images.unsplash.com/photo-1657470036063-c7e49da31393?w=800&q=80',
    detailImages: [
      'https://images.unsplash.com/photo-1657470036063-c7e49da31393?w=1080&q=80',
      'https://images.unsplash.com/photo-1681061660434-b3110df2b6b3?w=1080&q=80',
    ],
    dimensions: { en: '6" diameter (15 cm)', ka: '15 სმ დიამეტრი' },
    materials: { en: 'Wool and cotton thread on linen, bamboo hoop', ka: 'მატყლისა და ბამბის ძაფი სელზე, ბამბუკის წრე' },
    price: '€95',
  },
  {
    id: '6',
    title: { en: 'Wildflower Meadow', ka: 'ველური ყვავილების მინდორი' },
    coverImage: 'https://images.unsplash.com/photo-1716450782571-47252f723bc3?w=800&q=80',
    detailImages: [
      'https://images.unsplash.com/photo-1716450782571-47252f723bc3?w=1080&q=80',
      'https://images.unsplash.com/photo-1768943366478-3a39b2862505?w=1080&q=80',
    ],
    dimensions: { en: '18" × 24" (45 × 60 cm)', ka: '45 × 60 სმ' },
    materials: { en: 'Silk thread on linen, custom frame', ka: 'აბრეშუმის ძაფი სელზე, მორგებული ჩარჩო' },
    price: '€280',
  },
];

/* ═══════════════════════════════════════════════
   LANGUAGE
═══════════════════════════════════════════════ */
let lang = 'ka';

function toggleLang() {
  lang = lang === 'en' ? 'ka' : 'en';
  document.body.classList.toggle('ka', lang === 'ka');
  document.getElementById('langLabel').textContent = lang === 'en' ? 'ქართ' : 'ENG';
  document.getElementById('heroCta').textContent = lang === 'ka' ? 'ნახეთ ნამუშევრები' : 'See My Work';
  if (activePiece) renderLbDetails(activePiece);
}

/* ═══════════════════════════════════════════════
   MOBILE MENU
═══════════════════════════════════════════════ */
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}

function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

/* ═══════════════════════════════════════════════
   GALLERY — build cards from data
═══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('ka');
  document.getElementById('langLabel').textContent = 'ENG';
  document.getElementById('heroCta').textContent = 'ნახეთ ნამუშევრები';

  const grid = document.getElementById('galleryGrid');

  pieces.forEach(p => {
    const btn = document.createElement('button');
    btn.className = 'gallery-card';
    btn.innerHTML = `
      <div class="gallery-card-img">
        <img src="${p.coverImage}" alt="${p.title.en}" loading="lazy" />
      </div>
      <div class="gallery-card-overlay">
        <div class="gallery-card-info">
          <h3>${p.title.en}</h3>
          <span>${p.price}</span>
        </div>
      </div>
    `;
    btn.addEventListener('click', () => openLightbox(p));
    grid.appendChild(btn);
  });
});

/* ═══════════════════════════════════════════════
   LIGHTBOX
═══════════════════════════════════════════════ */
let activePiece = null;
let activeImg = 0;

function openLightbox(piece) {
  activePiece = piece;
  activeImg = 0;
  renderLbDetails(piece);
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderLbDetails(piece) {
  document.getElementById('lbTitle').textContent = piece.title[lang];
  document.getElementById('lbDimensions').textContent = piece.dimensions[lang];
  document.getElementById('lbMaterials').textContent = piece.materials[lang];
  document.getElementById('lbPrice').textContent = piece.price;
  document.getElementById('lbMainImg').src = piece.detailImages[activeImg];

  // Rebuild thumbnails
  const thumbs = document.getElementById('lbThumbs');
  thumbs.innerHTML = '';
  if (piece.detailImages.length > 1) {
    piece.detailImages.forEach((img, i) => {
      const t = document.createElement('button');
      t.className = 'lb-thumb' + (i === activeImg ? ' active' : '');
      t.innerHTML = `<img src="${img}" alt="" loading="lazy" />`;
      t.onclick = () => setLbImg(i);
      thumbs.appendChild(t);
    });
  }

  // Show/hide nav arrows
  const showNav = piece.detailImages.length > 1;
  document.querySelector('.lb-prev').style.display = showNav ? '' : 'none';
  document.querySelector('.lb-next').style.display = showNav ? '' : 'none';
}

function setLbImg(i) {
  activeImg = i;
  document.getElementById('lbMainImg').src = activePiece.detailImages[i];
  document.querySelectorAll('.lb-thumb').forEach((t, j) => t.classList.toggle('active', j === i));
}

function lbPrev() {
  setLbImg((activeImg - 1 + activePiece.detailImages.length) % activePiece.detailImages.length);
}

function lbNext() {
  setLbImg((activeImg + 1) % activePiece.detailImages.length);
}

function closeLightbox(e) {
  if (e.target === document.getElementById('lightbox')) closeLightboxBtn();
}

function closeLightboxBtn() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
  activePiece = null;
}

// Keyboard navigation: arrows to browse, Escape to close
document.addEventListener('keydown', e => {
  if (!activePiece) return;
  if (e.key === 'Escape') closeLightboxBtn();
  if (e.key === 'ArrowLeft') lbPrev();
  if (e.key === 'ArrowRight') lbNext();
});
