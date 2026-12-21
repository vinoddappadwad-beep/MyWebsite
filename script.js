// 1. Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a, .hero-buttons a').forEach(link => {
    link.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// 2. Navbar active link on scroll
const sections = document.querySelectorAll('header[id], section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});


// 3. Reveal animation while scrolling
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    '.section, .project, .about-card, .contact-card'
).forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
});


// 4. Typing animation
const roles = [
    'Python Developer',
    'Full Stack Developer',
    'Web Developer'
];

const roleElement = document.querySelector('.hero h2');

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (!roleElement) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {
        roleElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        roleElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();


// 5. Footer current year
const footer = document.querySelector('footer p');

if (footer) {
    footer.textContent =
        © ${new Date().getFullYear()} Vinod Dappadwad. All Rights Reserved.;
}


// 6. Console welcome message
console.log('Welcome to Vinod Dappadwad Portfolio!');
