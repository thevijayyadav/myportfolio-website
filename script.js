window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    setTimeout(() => { preloader.style.display = 'none'; initTypewriter(); }, 500);
});

// 3D TILT EFFECT
const tiltElements = document.querySelectorAll('[data-tilt]');
tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
        const elRect = el.getBoundingClientRect();
        const x = e.clientX - elRect.left;
        const y = e.clientY - elRect.top;
        const centerX = elRect.width / 2;
        const centerY = elRect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;
        el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    el.addEventListener('mouseleave', () => {
        el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
    });
});

// THEME SWITCHER
const themeBtn = document.getElementById('theme-btn');
const body = document.body;
const themes = ['theme-dark', 'theme-blue', 'theme-light'];
let themeIndex = 0;
themeBtn.addEventListener('click', () => {
    body.classList.remove(themes[themeIndex]);
    themeIndex = (themeIndex + 1) % themes.length;
    body.classList.add(themes[themeIndex]);
});

// PROJECT FILTER
const filterBtns = document.querySelectorAll('.btn-3d-filter');
const projects = document.querySelectorAll('.project-card-3d');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        projects.forEach(project => {
            if(filter === 'all' || project.dataset.category === filter) {
                project.style.display = 'block';
                setTimeout(() => project.style.opacity = '1', 100);
            } else {
                project.style.opacity = '0';
                setTimeout(() => project.style.display = 'none', 300);
            }
        });
    });
});

// SCROLL ANIMATION
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal-3d, .fade-in-3d, .fade-in-right').forEach(el => observer.observe(el));

// TYPING EFFECT
const typedSpan = document.querySelector(".typing-text");
const roles = ["Python Developer", "Backend Engineer", "Web Developer"];
let roleIndex = 0, charIndex = 0;
function initTypewriter() { type(); }
function type() {
    if (charIndex < roles[roleIndex].length) {
        typedSpan.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 100);
    } else { setTimeout(erase, 2000); }
}
function erase() {
    if (charIndex > 0) {
        typedSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 50);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 1000);
    }
}

// BACKEND CONNECTION
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const status = document.getElementById('formStatus');
        const btn = contactForm.querySelector('button span');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'Sending...';
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());
        try {
            const response = await fetch('http://127.0.0.1:5000/submit_contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            if(response.ok) {
                status.innerHTML = '<span style="color:#27c93f">Message Sent Successfully!</span>';
                contactForm.reset();
            } else {
                status.innerHTML = '<span style="color:#ff5f56">Error Sending Message.</span>';
            }
        } catch (error) {
            status.innerHTML = '<span style="color:#ff5f56">Server Offline. Check Python.</span>';
        } finally { btn.innerHTML = originalText; }
    });
}