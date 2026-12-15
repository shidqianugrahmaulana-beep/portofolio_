function forceOpenPortfolio() {
    try {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            preloader.style.pointerEvents = 'none';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 300);
        }
    } catch (e) {
        console.error('Preloader error:', e);
    }

    try {
        if (typeof typeName === 'function' && !window.__typingStarted) {
            window.__typingStarted = true;
            typeName();
        }
    } catch (e) {
        console.error('Typing error:', e);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(forceOpenPortfolio, 600);
});

window.addEventListener('load', () => {
    setTimeout(forceOpenPortfolio, 300);
});

// Paksa terbuka maksimal 1 detik meskipun ada script lain yang bermasalah
setTimeout(forceOpenPortfolio, 1000);

// --- ANIMASI KETIK KEYBOARD ---
const nameToType = "Shidqi Anugrah Maulana";
const roles = [
    "Santri & Web Developer.",
    "Frontend Enthusiast.",
    "Python & Django Learner.",
    "Content Creator."
];

const typedNameElement = document.querySelector('.typed-name');
const typedRoleElement = document.querySelector('.typed-role');

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeName() {
    if (!typedNameElement) return;
    if (typedNameElement.textContent.length < nameToType.length) {
        typedNameElement.textContent += nameToType.charAt(typedNameElement.textContent.length);
        setTimeout(typeName, 65);
    } else {
        setTimeout(typeRole, 400);
    }
}

function typeRole() {
    if (!typedRoleElement) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typedRoleElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedRoleElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 45 : 75;

    if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 350;
    }

    setTimeout(typeRole, typeSpeed);
}

// --- LIGHT / DARK MODE ---
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

if (localStorage.getItem('portfolio-theme') === 'light') {
    document.body.classList.add('light-mode');
    if (themeIcon) {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        if (themeIcon) {
            if (isLight) {
                themeIcon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('portfolio-theme', 'light');
            } else {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('portfolio-theme', 'dark');
            }
        }
    });
}

// --- MENU HAMBURGER HP ---
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

if (menuToggle && navbar) {
    menuToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
    });

    navbar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
        });
    });
}

// --- DROPDOWN PROYEK ---
document.querySelectorAll('.dropbtn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const container = btn.parentElement;
        container.classList.toggle('open');
    });
});

document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-container').forEach(c => c.classList.remove('open'));
});

// --- TRANSISI SCROLL ---
document.addEventListener('DOMContentLoaded', () => {
    if (!('IntersectionObserver' in window)) return;

    const targets = document.querySelectorAll(
        '.section-title, .about-container, .skill-item, .gallery-item, .project-card, .contact-info-table, .contact-form'
    );
    targets.forEach((el) => el.classList.add('reveal-on-scroll'));

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    targets.forEach((el) => observer.observe(el));
});

// --- FORM KONTAK KE GMAIL ---
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nameVal = document.getElementById('name').value.trim();
        const emailVal = document.getElementById('email').value.trim();
        const subjectVal = document.getElementById('subject').value.trim();
        const messageVal = document.getElementById('message').value.trim();

        if (submitBtn) submitBtn.disabled = true;
        if (formStatus) {
            formStatus.style.color = 'var(--primary-color)';
            formStatus.textContent = 'Mengirim pesan...';
        }

        try {
            const response = await fetch('https://formsubmit.co/ajax/shidqianugrahmaulana@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    _subject: `Pesan Baru dari Portofolio: ${subjectVal}`,
                    Nama: nameVal,
                    Email: emailVal,
                    Subjek: subjectVal,
                    Pesan: messageVal
                })
            });

            const data = await response.json();

            if (response.ok && formStatus) {
                formStatus.style.color = '#22c55e';
                formStatus.textContent = 'Pesan terkirim ke Gmail! Cek kotak masuk atau folder Spam jika ini pengiriman pertama.';
                contactForm.reset();
            } else if (formStatus) {
                formStatus.style.color = '#ef4444';
                formStatus.textContent = data.message || 'Gagal mengirim pesan.';
            }
        } catch (err) {
            if (formStatus) {
                formStatus.style.color = '#ef4444';
                formStatus.textContent = 'Gagal mengirim karena jaringan atau diblokir browser.';
            }
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });
}