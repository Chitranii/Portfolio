// ================= THEME PERSISTENCE =================

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        document.body.classList.add('light');
        themeToggle.innerHTML = '🌙';
    } else {
        document.body.classList.remove('light');
        themeToggle.innerHTML = '☀️';
    }
}

const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    themeToggle.innerHTML = isLight ? '🌙' : '☀️';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Initialize theme on load
initTheme();


// ================= EXP CARD STAGGER ENTRANCE =================

const expCards = document.querySelectorAll('.exp-card');
const expObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }, i * 120);
            expObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

expCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px) scale(0.97)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.34,1.56,0.64,1)';
    expObserver.observe(card);
});


// ================= CERT CARD STAGGER ENTRANCE =================

const certCards = document.querySelectorAll('.cert-card');
const certObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }, i * 100);
            certObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

certCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(35px) scale(0.97)';
    card.style.transition = 'opacity 0.55s ease, transform 0.55s cubic-bezier(0.34,1.56,0.64,1)';
    certObserver.observe(card);
});


// ================= STAT COUNTER ANIMATION =================

const statCards = document.querySelectorAll('.stat-card h2');

const countObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const endVal = parseInt(target.innerText);
            const suffix = endVal < 100 ? '+' : '';
            let current = 0;
            const step = Math.ceil(endVal / 40);
            const timer = setInterval(() => {
                current += step;
                if (current >= endVal) {
                    target.innerText = endVal + suffix;
                    clearInterval(timer);
                } else {
                    target.innerText = current + suffix;
                }
            }, 40);
            countObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

statCards.forEach(card => countObserver.observe(card));


// ================= PROJECT FILTER TABS =================

const filterTabs = document.querySelectorAll('.filter-tab');
const projectCards = document.querySelectorAll('.project-card');

filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        filterTabs.forEach(t => {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        const filter = tab.getAttribute('data-filter');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });
    });
});

var typed = new Typed('#element', {
    strings: [
        'Frontend Developer',
        'Full Stack Intern',
        'Tech Enthusiast'
    ],
    typeSpeed: 60,
    backSpeed: 35,
    loop: true
});


// ================= AOS =================

AOS.init({
    duration: 1000,
    once: true
});


// ================= MOBILE NAVBAR =================

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
});


// ================= CLOSE MENU ON LINK CLICK =================

document.querySelectorAll('.nav-links a').forEach(link => {

    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
    });

});


// ================= ACTIVE NAVBAR =================

const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

    let current = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }

    });

    navItems.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }

    });

});


// ================= SCROLL TO TOP BUTTON =================

const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', () => {

    if (window.scrollY > 300) {
        topBtn.classList.add('visible');
    } else {
        topBtn.classList.remove('visible');
    }

});

topBtn.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


// ================= SCROLL PROGRESS BAR =================

const progressBar = document.getElementById('progress-bar');

window.addEventListener('scroll', () => {

    const scrollTop = window.scrollY;

    const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const scrollPercent = (scrollTop / docHeight) * 100;

    progressBar.style.width = scrollPercent + "%";

});




// ================= FADE IN ON LOAD =================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';

    const skills = document.querySelectorAll('.skill');
    skills.forEach((skill, i) => {
        skill.classList.add('skill-hidden');
        setTimeout(() => skill.classList.add('skill-visible'), 300 + i * 70);
    });
});


// ================= CONTACT FORM WITH TOAST =================

const contactForm = document.getElementById('contact-form');
const toastContainer = document.getElementById('toast-container');

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    toast.textContent = message;
    toastContainer.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => toast.classList.add('show'));

    // Auto-remove after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        toast.addEventListener('transitionend', () => toast.remove());
    }, 5000);
}

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    // Show loading state
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-flex';

    try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            showToast('Message sent successfully! 🎉', 'success');
            contactForm.reset();
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        showToast('Failed to send message. Please try again.', 'error');
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
});


// ================= GITHUB REPO STATS =================

async function fetchRepoStats() {
    const projectCards = document.querySelectorAll('.project-card[data-repo]');

    for (const card of projectCards) {
        const repo = card.getAttribute('data-repo');
        if (!repo) continue;

        const starsEl = card.querySelector('.stars-count');
        const forksEl = card.querySelector('.forks-count');

        if (!starsEl || !forksEl) continue;

        try {
            // Using GitHub API without auth (rate limited to 60/hr per IP)
            const response = await fetch(`https://api.github.com/repos/${repo}`);
            if (response.ok) {
                const data = await response.json();
                starsEl.textContent = formatNumber(data.stargazers_count);
                forksEl.textContent = formatNumber(data.forks_count);
            } else {
                starsEl.textContent = '—';
                forksEl.textContent = '—';
            }
        } catch (error) {
            starsEl.textContent = '—';
            forksEl.textContent = '—';
        }
    }
}

function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    }
    return num.toString();
}

// Fetch stats when DOM is loaded
document.addEventListener('DOMContentLoaded', fetchRepoStats);