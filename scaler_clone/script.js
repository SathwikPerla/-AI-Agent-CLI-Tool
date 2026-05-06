// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add click event to CTA button
document.querySelector('.cta-btn').addEventListener('click', function() {
    alert('Welcome to Scaler Academy! Redirecting to courses...');
    document.querySelector('#courses').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// Add click event to course buttons
document.querySelectorAll('.course-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const courseName = this.parentElement.querySelector('h3').textContent;
        alert(`You clicked on: ${courseName}\nEnroll now to get started!`);
    });
});

// Add click event to login button
document.querySelector('.login-btn').addEventListener('click', function() {
    alert('Login functionality would be implemented here!');
});

// Add animation on scroll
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

// Observe course cards, blog cards, and feature cards
document.querySelectorAll('.course-card, .blog-card, .feature').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// Add active state to navigation links on scroll
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#1F41CB';
            link.style.fontWeight = '700';
        } else {
            link.style.fontWeight = '500';
        }
    });
});

// Blog card click event
document.querySelectorAll('.blog-card').forEach(card => {
    card.addEventListener('click', function() {
        const title = this.querySelector('h4').textContent;
        alert(`Reading article: ${title}`);
    });
});

// Add hover effect to cards
document.querySelectorAll('.course-card, .blog-card, .feature').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});

// Console message
console.log('%cWelcome to Scaler Academy!', 'color: #1F41CB; font-size: 20px; font-weight: bold;');
console.log('%cYour learning journey starts here.', 'color: #1F41CB; font-size: 14px;');