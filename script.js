var items = [
  { img:'files/21.webp',   name:'lila',           price:25,  original:null, badge:null,      stripe:'https://buy.stripe.com/aFaaEWfBp19q5vR5RRgIo02' },
  { img:'files/2077.webp', name:'petrol station', price:50,  original:null, badge:'limited', stripe:'https://buy.stripe.com/7sYaEWcpd6tK6zVa87gIo04' },
  { img:'files/l.webp',    name:'laika',          price:25,  original:90,   badge:'sale',    stripe:'https://buy.stripe.com/4gM7sK74TbO4gavcgfgIo05' },
  { img:'files/991.webp',  name:'irene',          price:50,  original:null, badge:null,      stripe:'https://buy.stripe.com/bJe5kCdth4lCbUf5RRgIo06' },
  { img:'files/305.webp',  name:'rumi 125',       price:25,  original:null, badge:'limited', stripe:'https://buy.stripe.com/5kQcN4ah5aK0f6r0xxgIo07' },
  { img:'files/th.webp',   name:'thorence',       price:25,  original:null, badge:null,      stripe:'https://buy.stripe.com/8x214mgFt7xO1fB0xxgIo08' },
  { img:'files/28.webp',   name:'amodeus',        price:25,  original:null, badge:null,      stripe:'https://buy.stripe.com/eVq14mbl9dWc7DZcgfgIo09' },
  { img:'files/15.webp',   name:'norway',         price:25,  original:null, badge:null,      stripe:'https://buy.stripe.com/4gM9ASbl9f0g1fB6VVgIo0a' },
  { img:'files/57.webp',   name:'anastassia',     price:50,  original:null, badge:null,      stripe:'https://buy.stripe.com/7sY5kC88XaK0gav0xxgIo0i' },
  { img:'files/a.webp',    name:'lisa',           price:25,  original:null, badge:null,      stripe:'https://buy.stripe.com/00w28q74Tf0gf6ra87gIo0d' },
  { img:'files/2001.webp', name:'elisa',          price:25,  original:null, badge:null,      stripe:'https://buy.stripe.com/9B66oGgFt8BS7DZ7ZZgIo0c' },
  { img:'files/8.webp',    name:'tenerife',       price:25,  original:70,   badge:'sale',    stripe:'https://buy.stripe.com/fZu4gygFtg4k2jF6VVgIo0g' },
  { img:'files/2016.webp', name:'iceland',        price:25,  original:null, badge:null,      stripe:'https://buy.stripe.com/14AaEW4WL8BS4rNcgfgIo0h' },
  { img:'files/e.webp',    name:'eliah',          price:25,  original:null, badge:'limited', stripe:'https://buy.stripe.com/5kQaEW1Kz9FW7DZ7ZZgIo0b' }
];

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

    // Flag set on touchstart so click handler knows it's a real touch
    var lastWasTouch = false;
    div.addEventListener('touchstart', function() {
      lastWasTouch = true;
    }, { passive: true });

    div.addEventListener('click', function(e) {
      // Always let buy-btn through to its href
      if (e.target.closest('.buy-btn')) return;

      if (lastWasTouch) {
        lastWasTouch = false;
        e.preventDefault(); // prevent any ghost click weirdness

        if (div.classList.contains('tapped')) {
          // Already showing overlay — open lightbox
          div.classList.remove('tapped');
          activeTapItem = null;
          currentIdx = index;
          openLightbox();
        } else {
          // Show overlay
          if (activeTapItem && activeTapItem !== div) {
            activeTapItem.classList.remove('tapped');
          }
          div.classList.add('tapped');
          activeTapItem = div;
        }
      } else {
        // Desktop — open lightbox directly
        currentIdx = index;
        openLightbox();
      }
    });

    gallery.appendChild(div);
  })(items[i], i);
}

// Tap outside dismisses active overlay
document.addEventListener('touchstart', function(e) {
  if (activeTapItem && !activeTapItem.contains(e.target)) {
    activeTapItem.classList.remove('tapped');
    activeTapItem = null;
  }
}, { passive: true });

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
