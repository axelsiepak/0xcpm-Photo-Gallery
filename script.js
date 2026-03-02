var currentIdx = 0;
var gallery = document.getElementById('gallery');
var activeTapItem = null;

// ── BUILD GALLERY ──────────────────────────────────────────────────────────
for (var i = 0; i < items.length; i++) {
  (function(item, index) {
    var div = document.createElement('div');
    div.className = 'gallery-item';
    div.setAttribute('data-i', index);

    var priceHtml = item.original
      ? '<span class="original">&pound;' + item.original + '</span> &pound;' + item.price
      : '&pound;' + item.price;

    var badgeHtml = item.badge ? '<span class="item-badge">' + item.badge + '</span>' : '';

    var img = document.createElement('img');
    img.src = item.img;
    img.alt = item.name;
    img.loading = 'lazy';

    var overlay = document.createElement('div');
    overlay.className = 'item-overlay';
    overlay.innerHTML =
      '<div class="item-meta">' +
        '<div class="item-name">' + item.name + '</div>' +
        '<div class="item-price">' + priceHtml + '</div>' +
        badgeHtml +
      '</div>' +
      '<a class="buy-btn" href="' + item.stripe + '">buy &mdash; &pound;' + item.price + '</a>';

    div.appendChild(img);
    div.appendChild(overlay);

    div.addEventListener('click', function(e) {
      if (e.target.closest('.buy-btn')) return;
      if (div.classList.contains('tapped')) {
        div.classList.remove('tapped');
        activeTapItem = null;
        currentIdx = index;
        openLightbox();
      } else {
        if (activeTapItem) activeTapItem.classList.remove('tapped');
        div.classList.add('tapped');
        activeTapItem = div;
      }
    });

    gallery.appendChild(div);
  })(items[i], i);
}


// ── LIGHTBOX ───────────────────────────────────────────────────────────────
var lightbox = document.getElementById('lightbox');
var lightboxContent = document.querySelector('.lightbox-content');

function openLightbox() {
  var item = items[currentIdx];
  document.getElementById('lightboxImg').src = item.img;
  var btn = document.getElementById('lightboxBuy');
  btn.textContent = 'buy \u2014 \u00a3' + item.price;
  btn.onclick = function() { window.location.href = item.stripe; };
  lightbox.style.opacity = 0;
  lightbox.style.display = 'flex';
  requestAnimationFrame(function() {
    lightbox.style.transition = 'opacity 0.25s';
    lightbox.style.opacity = 1;
  });
}

function closeLightbox() {
  lightbox.style.transition = 'opacity 0.25s';
  lightbox.style.opacity = 0;
  setTimeout(function() { lightbox.style.display = 'none'; }, 250);
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);

lightbox.addEventListener('click', function(e) {
  if (!lightboxContent.contains(e.target)) closeLightbox();
});

document.getElementById('lightboxPrev').addEventListener('click', function() {
  currentIdx = (currentIdx - 1 + items.length) % items.length;
  openLightbox();
});

document.getElementById('lightboxNext').addEventListener('click', function() {
  currentIdx = (currentIdx + 1) % items.length;
  openLightbox();
});

document.addEventListener('keydown', function(e) {
  if (lightbox.style.display !== 'flex') return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft')  { currentIdx = (currentIdx - 1 + items.length) % items.length; openLightbox(); }
  if (e.key === 'ArrowRight') { currentIdx = (currentIdx + 1) % items.length; openLightbox(); }
});

// ── SMOOTH SCROLL ──────────────────────────────────────────────────────────
document.getElementById('aboutLink').addEventListener('click', function(e) {
  e.preventDefault();
  document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('contactLink').addEventListener('click', function(e) {
  e.preventDefault();
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});
