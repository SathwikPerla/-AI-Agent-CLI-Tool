// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// CTA Button click handler
document.querySelector('.cta-btn').addEventListener('click', function() {
    const coursesSection = document.querySelector('#courses');
    coursesSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// Card button click handlers
document.querySelectorAll('.card-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const courseTitle = this.parentElement.querySelector('h3').textContent;
        alert(`You clicked on ${courseTitle}. Enrollment coming soon!`);
    });
});

// Login button click handler
document.querySelector('.login-btn').addEventListener('click', function() {
    alert('Login page will redirect here soon!');
});

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all course cards and about items
document.querySelectorAll('.course-card, .about-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add active state to navbar links on scroll
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.color = '#333';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#1F41CB';
        }
    });
});

// Mobile menu toggle (for future mobile menu implementation)
function handleResponsive() {
    if (window.innerWidth <= 768) {
        document.querySelector('.nav-links').style.display = 'none';
    } else {
        document.querySelector('.nav-links').style.display = 'flex';
    }
}

window.addEventListener('resize', handleResponsive);
handleResponsive();