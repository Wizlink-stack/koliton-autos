// Shared site JavaScript
const inventoryItems = [
  {
    name: '2023 Porsche 911 Carrera S',
    type: 'Sport',
    price: 'Ksh 19.5M',
    description: 'Iconic performance coupe with precision handling and premium finishes.',
    image: 'WhatsApp Image 2026-02-16 at 6.44.05 AM.jpeg'
  },
  {
    name: '2022 Mercedes-Benz GLE 53 AMG',
    type: 'SUV',
    price: 'Ksh 14.8M',
    description: 'Luxury SUV with strong acceleration and elegant cabin comfort.',
    image: 'WhatsApp Image 2026-02-16 at 6.44.06 AM (1).jpeg'
  },
  {
    name: '2020 BMW 7 Series',
    type: 'Sedan',
    price: 'Ksh 12.3M',
    description: 'Executive sedan delivering refined style, tech and comfort.',
    image: 'WhatsApp Image 2026-02-16 at 6.44.09 AM.jpeg'
  },
  {
    name: '2021 Range Rover Sport',
    type: 'SUV',
    price: 'Ksh 17.2M',
    description: 'Premium off-road capability with a luxury interior and commanding presence.',
    image: 'WhatsApp Image 2026-02-16 at 6.44.06 AM (2).jpeg'
  },
  {
    name: '2024 Audi RS 7',
    type: 'Sport',
    price: 'Ksh 21.4M',
    description: 'High-performance grand tourer with a sleek silhouette and dynamic power.',
    image: 'WhatsApp Image 2026-02-16 at 6.44.07 AM (1).jpeg'
  },
  {
    name: '2023 Tesla Model S Plaid',
    type: 'Sedan',
    price: 'Ksh 16.7M',
    description: 'Electric flagship sedan with instantaneous acceleration and cutting-edge tech.',
    image: 'WhatsApp Image 2026-02-16 at 6.44.07 AM (2).jpeg'
  },
  {
    name: '2022 Ferrari Portofino',
    type: 'Coupe',
    price: 'Ksh 26.0M',
    description: 'Luxury convertible with breathtaking performance and design.',
    image: 'WhatsApp Image 2026-02-16 at 6.44.09 AM (2).jpeg'
  },
  {
    name: '2023 Lamborghini Urus',
    type: 'SUV',
    price: 'Ksh 24.5M',
    description: 'Super SUV with razor-sharp style and extraordinary power.',
    image: 'WhatsApp Image 2026-02-16 at 6.44.14 AM.jpeg'
  }
];

const galleryImages = [
  'WhatsApp Image 2026-02-16 at 6.44.05 AM (1).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.05 AM.jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.06 AM (1).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.06 AM (2).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.06 AM (3).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.06 AM.jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.07 AM (1).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.07 AM (2).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.07 AM.jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.08 AM (1).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.08 AM.jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.09 AM (1).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.09 AM (2).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.09 AM (3).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.09 AM.jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.10 AM (1).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.10 AM.jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.11 AM (1).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.11 AM (2).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.11 AM.jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.12 AM (1).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.12 AM.jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.13 AM (1).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.13 AM (2).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.13 AM.jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.14 AM (1).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.14 AM (2).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.14 AM (3).jpeg',
  'WhatsApp Image 2026-02-16 at 6.44.14 AM.jpeg'
];

let currentMediaIndex = 0;
let mediaSlideInterval = null;

const mediaFiles = [
  'visual showcase (3).mp4',
  'visual showcase (4).mp4',
  'visual showcase (5).mp4',
  'visual showcase (6).mp4'
];

function checkSession() {
  const userArea = document.getElementById('user-area');
  if (!userArea) return;

  const user = sessionStorage.getItem('kolitonUser');
  if (user) {
    userArea.innerHTML = `<span class="greeting">Welcome, ${user}</span> <a href="#" id="logoutLink">Logout</a>`;
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) {
      logoutLink.addEventListener('click', logout);
    }
  } else {
    userArea.innerHTML = `<a href="login.html">Login</a>`;
  }
}

function login(username) {
  sessionStorage.setItem('kolitonUser', username);
  const dest = sessionStorage.getItem('kolitonRedirect');
  if (dest) {
    sessionStorage.removeItem('kolitonRedirect');
    window.location.href = dest;
  } else {
    window.location.href = 'index.html';
  }
}

function logout(event) {
  event.preventDefault();
  sessionStorage.removeItem('kolitonUser');
  window.location.href = 'index.html';
}

function renderInventory(items) {
  const list = document.getElementById('inventoryList');
  const emptyState = document.getElementById('inventoryEmpty');
  if (!list || !emptyState) return;

  list.innerHTML = '';

  if (!items.length) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  items.forEach(vehicle => {
    const card = document.createElement('article');
    card.className = 'car-card';
    card.innerHTML = `
      <img src="images/${encodeURI(vehicle.image)}" alt="${vehicle.name}">
      <div class="card-body">
        <h3>${vehicle.name}</h3>
        <div class="car-meta"><span>${vehicle.type}</span><span>${vehicle.price}</span></div>
        <p>${vehicle.description}</p>
        <a href="contact.html" class="btn small-btn">Request Info</a>
      </div>
    `;
    list.appendChild(card);
  });
}

function applyInventoryFilters() {
  const searchInput = document.getElementById('inventorySearch');
  const filterInput = document.getElementById('inventoryFilter');
  if (!searchInput || !filterInput) return;

  const searchTerm = searchInput.value.trim().toLowerCase();
  const filterType = filterInput.value;

  const filtered = inventoryItems.filter(item => {
    const matchesTerm = `${item.name} ${item.description}`.toLowerCase().includes(searchTerm);
    const matchesType = filterType === 'all' || item.type === filterType;
    return matchesTerm && matchesType;
  });

  renderInventory(filtered);
}

function populateInventory() {
  const list = document.getElementById('inventoryList');
  if (!list) return;
  renderInventory(inventoryItems);

  const search = document.getElementById('inventorySearch');
  const filter = document.getElementById('inventoryFilter');

  if (search) {
    search.addEventListener('input', applyInventoryFilters);
  }
  if (filter) {
    filter.addEventListener('change', applyInventoryFilters);
  }
}

function populateGallery() {
  const galleryGrid = document.getElementById('galleryGrid');
  if (!galleryGrid) return;

  galleryGrid.innerHTML = '';
  galleryImages.forEach((filename, index) => {
    const figure = document.createElement('figure');
    figure.className = 'gallery-card';
    figure.innerHTML = `
      <img src="images/${encodeURI(filename)}" alt="Gallery image ${index + 1}">
      <figcaption>Luxury vehicle spotlight ${index + 1}</figcaption>
    `;
    galleryGrid.appendChild(figure);
  });
}

function populateMedia() {
  const mediaGrid = document.getElementById('animationGrid');
  if (!mediaGrid) return;

  mediaGrid.innerHTML = '';
  const indicatorWrapper = document.getElementById('slideIndicators');
  if (indicatorWrapper) {
    indicatorWrapper.innerHTML = '';
  }

  mediaFiles.forEach((file, index) => {
    const slide = document.createElement('article');
    slide.className = 'media-slide';
    slide.setAttribute('aria-hidden', 'true');
    slide.innerHTML = `
      <video controls muted playsinline preload="metadata">
        <source src="images/${encodeURI(file)}" type="video/mp4">
        Sorry, your browser does not support embedded videos.
      </video>
    `;
    mediaGrid.appendChild(slide);

    if (indicatorWrapper) {
      const indicator = document.createElement('button');
      indicator.type = 'button';
      indicator.className = 'slide-indicator';
      indicator.setAttribute('aria-label', `Show slide ${index + 1}`);
      indicator.addEventListener('click', () => {
        setActiveMediaSlide(index);
        restartMediaSlideshow();
      });
      indicatorWrapper.appendChild(indicator);
    }
  });

  const prevButton = document.getElementById('prevSlide');
  const nextButton = document.getElementById('nextSlide');

  if (prevButton) {
    prevButton.addEventListener('click', () => {
      showPrevMediaSlide();
      restartMediaSlideshow();
    });
  }

  if (nextButton) {
    nextButton.addEventListener('click', () => {
      showNextMediaSlide();
      restartMediaSlideshow();
    });
  }

  setActiveMediaSlide(0);
  restartMediaSlideshow();
}

function setActiveMediaSlide(index) {
  const slides = document.querySelectorAll('.media-slide');
  const indicators = document.querySelectorAll('.slide-indicator');
  if (!slides.length) return;

  currentMediaIndex = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    const active = slideIndex === currentMediaIndex;
    slide.classList.toggle('active', active);
    slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    if (active) {
      const video = slide.querySelector('video');
      if (video) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    } else {
      const video = slide.querySelector('video');
      if (video) {
        video.pause();
      }
    }
  });

  indicators.forEach((indicator, indicatorIndex) => {
    indicator.classList.toggle('active', indicatorIndex === currentMediaIndex);
  });
}

function showNextMediaSlide() {
  setActiveMediaSlide(currentMediaIndex + 1);
}

function showPrevMediaSlide() {
  setActiveMediaSlide(currentMediaIndex - 1);
}

function restartMediaSlideshow() {
  if (mediaSlideInterval) {
    clearInterval(mediaSlideInterval);
  }
  mediaSlideInterval = setInterval(showNextMediaSlide, 8000);
}

function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  const currentTheme = localStorage.getItem('kolitonTheme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  toggle.checked = currentTheme === 'dark';

  toggle.addEventListener('change', () => {
    const theme = toggle.checked ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('kolitonTheme', theme);
  });
}

function setActiveNavLink() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function initMobileNavigation() {
  const button = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (!button || !nav) return;

  nav.setAttribute('aria-hidden', 'true');

  const closeNav = () => {
    button.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
    nav.setAttribute('aria-hidden', 'true');
  };

  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
    nav.setAttribute('aria-hidden', String(expanded));
  });

  document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  window.addEventListener('click', event => {
    if (!nav.contains(event.target) && !button.contains(event.target) && nav.classList.contains('open')) {
      closeNav();
    }
  });

  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeNav();
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const success = document.getElementById('contactSuccess');

  form.addEventListener('submit', event => {
    event.preventDefault();

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) {
      if (success) {
        success.textContent = 'Please fill in all required fields.';
        success.className = 'contact-error';
        success.style.display = 'block';
      }
      return;
    }

    if (success) {
      success.textContent = 'Thank you, your message has been received. We will contact you shortly.';
      success.className = 'contact-success';
      success.style.display = 'block';
    }
    form.reset();
  });
}

function initLoginForm() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  const error = document.getElementById('loginError');

  form.addEventListener('submit', event => {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === 'password') {
      login(username);
    } else if (error) {
      error.style.display = 'block';
      error.textContent = 'Invalid credentials. Use admin / password.';
    }
  });
}

function initHeaderAnimation() {
  const videoSource = document.querySelector('.site-header .bg-video source');
  if (!videoSource) return;
  const path = 'images/background clip.mp4';
  videoSource.src = encodeURI(path);
  const video = videoSource.closest('video');
  if (video) {
    video.load();
    video.play().catch(() => {});
  }
}

function initHeroSlideshow() {
  const slideshow = document.getElementById('heroSlideshow');
  if (!slideshow) return;

  const slides = slideshow.querySelectorAll('.car-slide');
  if (slides.length < 2) return;

  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  // Start with first slide active
  showSlide(0);

  // Auto-advance every 3 seconds
  setInterval(nextSlide, 3000);
}

function initPage() {
  checkSession();
  initThemeToggle();
  setActiveNavLink();
  initMobileNavigation();
  initHeaderAnimation();
  initHeroSlideshow();
  populateInventory();
  populateGallery();
  populateMedia();
  initContactForm();
  initLoginForm();
}

window.addEventListener('DOMContentLoaded', initPage);
