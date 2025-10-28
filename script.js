// Initialize AOS (Animate On Scroll) with mobile optimization
AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-out-cubic',
    disable: function() {
        return window.innerWidth < 768;
    }
});

// Mobile Menu Toggle
document.querySelector('.mobile-menu').addEventListener('click', function() {
    document.querySelector('nav ul').classList.toggle('active');
    this.querySelector('i').classList.toggle('fa-bars');
    this.querySelector('i').classList.toggle('fa-times');
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            document.querySelector('nav ul').classList.remove('active');
            document.querySelector('.mobile-menu i').classList.add('fa-bars');
            document.querySelector('.mobile-menu i').classList.remove('fa-times');
        }
    });
});

// Add animation classes to elements when they come into view
function checkAnimation() {
    const elements = document.querySelectorAll('.cert-logo, .trusted-badge, .scope-category, .product-card, .feature, .gallery-item, .contact-info, .service-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animated');
        }
    });
}

window.addEventListener('scroll', checkAnimation);
window.addEventListener('load', checkAnimation);

// Optimize animations for mobile
function optimizeForMobile() {
    if (window.innerWidth < 768) {
        // Reduce animation intensity on mobile
        document.querySelectorAll('.service-card, .product-card, .feature, .scope-category').forEach(card => {
            card.style.transition = 'all 0.3s ease';
        });
    }
}

window.addEventListener('resize', optimizeForMobile);
window.addEventListener('load', optimizeForMobile);