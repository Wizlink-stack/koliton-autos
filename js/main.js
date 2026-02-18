// shared JavaScript for Koliton Autos multi-page site

// ---------- session handling ----------
function checkSession() {
    const userArea = document.getElementById('user-area');
    const user = sessionStorage.getItem('kolitonUser');
    if (user && userArea) {
        userArea.innerHTML = `<span class="greeting">Welcome, ${user}</span> <a href="#" id="logoutLink">Logout</a>`;
        document.getElementById('logoutLink').addEventListener('click', logout);
    } else if (userArea) {
        userArea.innerHTML = `<a href="login.html">Login</a>`;
    }
}

function login(username) {
    sessionStorage.setItem('kolitonUser', username);
    // redirect to previous page if we stored one
    const dest = sessionStorage.getItem('kolitonRedirect');
    if (dest) {
        sessionStorage.removeItem('kolitonRedirect');
        window.location.href = dest;
    } else {
        window.location.href = 'index.html';
    }
}

function logout(e) {
    e.preventDefault();
    sessionStorage.removeItem('kolitonUser');
    window.location.href = 'index.html';
}

// ---------- dynamic content ----------
function populateInventory() {
    const inventoryList = document.getElementById('inventoryList');
    if (!inventoryList) return;

    const galleryFiles = [
        // same list as before, trimmed for brevity
        "WhatsApp Image 2026-02-16 at 6.44.05 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.05 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.06 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.06 AM (2).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.06 AM (3).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.06 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.07 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.07 AM (2).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.07 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.08 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.08 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.09 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.09 AM (2).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.09 AM (3).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.09 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.10 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.10 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.11 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.11 AM (2).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.11 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.12 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.12 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.13 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.13 AM (2).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.13 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.14 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.14 AM (2).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.14 AM (3).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.14 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.15 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.15 AM (2).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.15 AM (3).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.15 AM (4).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.15 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.16 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.17 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.17 AM (2).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.17 AM (3).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.17 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.18 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.18 AM (2).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.18 AM (3).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.18 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.19 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.19 AM.jpeg"
    ];

    const inventoryFiles = galleryFiles.slice(0, 8);
    inventoryList.innerHTML = '';
    inventoryFiles.forEach((name, index) => {
        const card = document.createElement('div');
        card.className = 'car-card';
        card.innerHTML = `
            <img src="${encodeURI('images/' + name)}" alt="Car ${index + 1}">
            <h3>Model ${index + 1}</h3>
            <p>Luxury vehicle with custom features.</p>
            <a href="#" class="btn small-btn">View Details</a>
        `;
        inventoryList.appendChild(card);
    });
}

function populateGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    const galleryFiles = [
        // same list as above
        "WhatsApp Image 2026-02-16 at 6.44.05 AM (1).jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.05 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.06 AM (1).jpeg",
        // ... truncated for brevity; in a real app you might fetch this list
    ];
    galleryGrid.innerHTML = '';
    galleryFiles.forEach(name => {
        const img = document.createElement('img');
        img.src = encodeURI(`images/${name}`);
        img.alt = name;
        img.loading = 'lazy';
        galleryGrid.appendChild(img);
    });
}

function populateMedia() {
    const animationGrid = document.getElementById('animationGrid');
    if (!animationGrid) return;
    
    const mp4Files = [
        "visual showcase (3).mp4",
        "visual showcase (4).mp4",
        "visual showcase (5).mp4",
        "visual showcase (6).mp4"
    ];
    const imageFiles = [
        "visual showcase.jpg",
        "WhatsApp Image 2026-02-16 at 6.44.05 AM.jpeg",
        "WhatsApp Image 2026-02-16 at 6.44.06 AM (1).jpeg"
    ];

    animationGrid.innerHTML = '';
    const showcase = document.createElement('div');
    showcase.className = 'showcase';

    const slides = [];

    mp4Files.forEach(name => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        const inner = document.createElement('div');
        inner.className = 'media-inner';
        const vid = document.createElement('video');
        vid.className = 'show-video';
        vid.src = encodeURI(`images/${name}`);
        vid.muted = true;
        vid.playsInline = true;
        vid.preload = 'metadata';
        vid.setAttribute('aria-hidden', 'true');
        inner.appendChild(vid);
        slide.appendChild(inner);
        showcase.appendChild(slide);
        slides.push(slide);
    });

    imageFiles.forEach(name => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        const inner = document.createElement('div');
        inner.className = 'media-inner';
        const img = document.createElement('img');
        img.className = 'show-image';
        img.src = encodeURI(`images/${name}`);
        img.alt = name;
        inner.appendChild(img);
        slide.appendChild(inner);
        showcase.appendChild(slide);
        slides.push(slide);
    });

    animationGrid.appendChild(showcase);

    if (slides.length === 0) return;

    // Advanced slideshow with perfect sync
    let current = 0;
    const TRANSITION_TIME = 1400; // matches CSS transition time
    const DISPLAY_DURATION = 7600; // display each slide for this long
    const TOTAL_CYCLE = TRANSITION_TIME + DISPLAY_DURATION;
    
    function showSlide(idx) {
        slides.forEach((s, i) => {
            const mediaVid = s.querySelector('video');
            const mediaImg = s.querySelector('img');
            
            if (i === idx) {
                s.classList.add('active');
                if (mediaVid) {
                    mediaVid.currentTime = 0;
                    mediaVid.play().catch(()=>{});
                }
                if (mediaImg) {
                    mediaImg.style.animation = 'none';
                    setTimeout(() => {
                        mediaImg.style.animation = '';
                    }, 10);
                }
            } else {
                s.classList.remove('active');
                if (mediaVid) {
                    try { mediaVid.pause(); } catch(e) {}
                }
            }
        });
    }

    showSlide(0);
    
    // Synchronized interval for perfect transitions
    setInterval(() => {
        current = (current + 1) % slides.length;
        showSlide(current);
    }, TOTAL_CYCLE);
}

// theme toggle code moved here as utility
function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') toggle.checked = true;

    toggle.addEventListener('change', () => {
        const theme = toggle.checked ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    });
}

// probe for the edited background clip in preferred locations and set the header video src
async function setBackgroundVideo() {
    const bgVideo = document.querySelector('.bg-animation video');
    if (!bgVideo) return;
    const candidates = [
        'media/background-clip.mp4',
        'images/background clip.mp4'
    ];
    for (const path of candidates) {
        try {
            // try HEAD first to avoid downloading the file
            const res = await fetch(encodeURI(path), { method: 'HEAD' });
            if (res.ok) { bgVideo.src = encodeURI(path); try { bgVideo.load(); bgVideo.play().catch(()=>{}); } catch(e){}; return; }
        } catch (e) {
            // HEAD may fail in some environments; try a small GET as fallback
            try {
                const res2 = await fetch(encodeURI(path), { method: 'GET' });
                if (res2.ok) { bgVideo.src = encodeURI(path); try { bgVideo.load(); bgVideo.play().catch(()=>{}); } catch(e){}; return; }
            } catch (e2) {
                // ignore and continue
            }
        }
    }
}

// set a mobile-optimized fallback image if available
async function setFallbackImage() {
    const img = document.querySelector('.bg-animation .bg-fallback');
    if (!img) return;
    const candidates = [
        'images/visual-showcase-mobile.webp',
        'images/visual showcase.jpg'
    ];
    for (const path of candidates) {
        try {
            const res = await fetch(encodeURI(path), { method: 'HEAD' });
            if (res.ok) { img.src = encodeURI(path); return; }
        } catch (e) {
            try {
                const res2 = await fetch(encodeURI(path), { method: 'GET' });
                if (res2.ok) { img.src = encodeURI(path); return; }
            } catch (e2) {}
        }
    }
}

// mark current navigation link as active
function highlightNav() {
    const links = document.querySelectorAll('.main-nav a');
    const path = window.location.pathname.split('/').pop();
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === path || (href === 'index.html' && path === '')) {
            link.classList.add('active');
        }
    });
}

// initialize mobile nav toggle
function initNavToggle() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.main-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open);
    });
    // close when clicking outside
    document.addEventListener('click', (e) => {
        if (!nav.classList.contains('open')) return;
        if (!nav.contains(e.target) && !toggle.contains(e.target)) {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// call appropriate routines on DOM load
window.addEventListener('DOMContentLoaded', () => {
    // start background/video probes but don't block page initialization
    setBackgroundVideo();
    setFallbackImage();
    checkSession();
    initThemeToggle();
    initNavToggle();
    // protect inventory page - require login
    const path = window.location.pathname.split('/').pop();
    if (path === 'inventory.html') {
        const user = sessionStorage.getItem('kolitonUser');
        if (!user) {
            // redirect to login, record where to return
            sessionStorage.setItem('kolitonRedirect', path);
            window.location.href = 'login.html';
            return;
        }
    }
    populateInventory();
    populateGallery();
    populateMedia();
    highlightNav();
});
