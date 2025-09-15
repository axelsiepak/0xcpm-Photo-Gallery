document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.getElementById("menu-icon");
  const navLinks = document.getElementById("nav-links");

  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
});

document.addEventListener("touchstart", function() {}, true);

// ===== Lightbox =====
const gallery = document.querySelector('.gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let currentIndex;
const images = Array.from(gallery.querySelectorAll('img'));

function openLightbox(index) {
  currentIndex = index;
  lightboxImg.src = images[currentIndex].src;
  lightbox.style.display = 'block';
}

function closeLightbox() {
  lightbox.style.display = 'none';
}

function showPrev() {
  currentIndex = (currentIndex > 0) ? currentIndex - 1 : images.length - 1;
  lightboxImg.src = images[currentIndex].src;
}

function showNext() {
  currentIndex = (currentIndex < images.length - 1) ? currentIndex + 1 : 0;
  lightboxImg.src = images[currentIndex].src;
}

// === Long press detection for mobile ===
images.forEach((img, index) => {
  let pressTimer;

  // Start timer on touch
  img.addEventListener('touchstart', (e) => {
    pressTimer = setTimeout(() => {
      openLightbox(index);
    }, 600); // hold for 600ms
  });

  // Cancel if released early
  img.addEventListener('touchend', () => {
    clearTimeout(pressTimer);
  });

  img.addEventListener('touchmove', () => {
    clearTimeout(pressTimer); // cancel if finger moves
  });

  // Optional: desktop users still use double click
  img.addEventListener('dblclick', () => openLightbox(index));
});

closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', showPrev);
nextBtn.addEventListener('click', showNext);

document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'block') {
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'Escape') closeLightbox();
  }
});

// Close when clicking outside the image
lightbox.addEventListener('click', function (e) {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
  }
});

