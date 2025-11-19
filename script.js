document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.getElementById("menu-icon");
  const navLinks = document.getElementById("nav-links");

  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
});

const gallery = document.querySelector('.gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let currentIndex;
const images = Array.from(gallery.querySelectorAll('img'));

// Track click state for each image
let lastClickedIndex = null;
let clickTimeout = null;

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

images.forEach((img, index) => {
  img.addEventListener('click', () => {
    // If same image is clicked twice in a row â†’ open lightbox
    if (lastClickedIndex === index) {
      openLightbox(index);
      lastClickedIndex = null; // reset
      clearTimeout(clickTimeout);
    } else {
      // First click: just show info (CSS handles hover/toggle)
      lastClickedIndex = index;

      // Reset if no second click within 2 seconds
      clearTimeout(clickTimeout);
      clickTimeout = setTimeout(() => {
        lastClickedIndex = null;
      }, 1000000);
    }
  });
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

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
    lightboxImg.src = '';
  }

});

document.querySelectorAll('.gallery-item img').forEach(img => {
  if (img.complete) {
    img.classList.add('loaded');
  } else {
    img.addEventListener('load', () => {
      img.classList.add('loaded');
    });
  }
});





