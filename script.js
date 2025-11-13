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

// Touch swipe variables
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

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
  // Add slide-out animation
  lightboxImg.style.opacity = '0';
  lightboxImg.style.transform = 'translate(-50%, -50%) translateX(100px)';
  
  setTimeout(() => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : images.length - 1;
    lightboxImg.src = images[currentIndex].src;
    lightboxImg.style.transform = 'translate(-50%, -50%) translateX(-100px)';
    
    setTimeout(() => {
      lightboxImg.style.opacity = '1';
      lightboxImg.style.transform = 'translate(-50%, -50%) translateX(0)';
    }, 50);
  }, 200);
}

function showNext() {
  // Add slide-out animation
  lightboxImg.style.opacity = '0';
  lightboxImg.style.transform = 'translate(-50%, -50%) translateX(-100px)';
  
  setTimeout(() => {
    currentIndex = (currentIndex < images.length - 1) ? currentIndex + 1 : 0;
    lightboxImg.src = images[currentIndex].src;
    lightboxImg.style.transform = 'translate(-50%, -50%) translateX(100px)';
    
    setTimeout(() => {
      lightboxImg.style.opacity = '1';
      lightboxImg.style.transform = 'translate(-50%, -50%) translateX(0)';
    }, 50);
  }, 200);
}

images.forEach((img, index) => {
  img.addEventListener('click', () => {
    // If same image is clicked twice in a row → open lightbox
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

// Touch swipe handlers
lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
}, false);

lightbox.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  touchEndY = e.changedTouches[0].screenY;
  handleSwipe();
}, false);

function handleSwipe() {
  const swipeThreshold = 50; // Minimum distance for a swipe
  const horizontalSwipe = touchEndX - touchStartX;
  const verticalSwipe = Math.abs(touchEndY - touchStartY);
  
  // Only trigger if horizontal swipe is dominant
  if (verticalSwipe < 100) {
    if (horizontalSwipe > swipeThreshold) {
      // Swipe right - show previous
      showPrev();
    } else if (horizontalSwipe < -swipeThreshold) {
      // Swipe left - show next
      showNext();
    }
  }
}
