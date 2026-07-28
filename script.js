// ========== DOM ELEMENTS ==========
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
const scrollTopBtn = document.getElementById('scrollTop');

// ========== HAMBURGER MENU ==========
hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
    hamburger.classList.toggle('active');
});

// Close nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        hamburger.classList.remove('active');
    });
});

// ========== ACTIVE NAV LINK ==========
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// ========== SCROLL EFFECTS ==========
window.addEventListener('scroll', () => {
    // Header shadow
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }

    // Scroll to top button
    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

// Scroll to top
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== OCCASIONS SLIDER ==========
const occasionsSlider = document.getElementById('occasions-slider');
const occasionsPrev = document.getElementById('occasions-prev');
const occasionsNext = document.getElementById('occasions-next');
let occasionIndex = 0;

function getOccasionCardsPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
}

function updateOccasionsSlider() {
    const cards = occasionsSlider.querySelectorAll('.occasion-card');
    const cardsPerView = getOccasionCardsPerView();
    const maxIndex = Math.max(0, cards.length - cardsPerView);
    if (occasionIndex > maxIndex) occasionIndex = maxIndex;
    if (occasionIndex < 0) occasionIndex = 0;

    const cardWidth = cards[0].offsetWidth + 20; // gap
    occasionsSlider.style.transform = `translateX(-${occasionIndex * cardWidth}px)`;
}

occasionsNext.addEventListener('click', () => {
    const cards = occasionsSlider.querySelectorAll('.occasion-card');
    const cardsPerView = getOccasionCardsPerView();
    const maxIndex = cards.length - cardsPerView;
    if (occasionIndex < maxIndex) {
        occasionIndex++;
        updateOccasionsSlider();
    }
});

occasionsPrev.addEventListener('click', () => {
    if (occasionIndex > 0) {
        occasionIndex--;
        updateOccasionsSlider();
    }
});

// ========== SERVICES SLIDER ==========
const servicesSlider = document.getElementById('services-slider');
const servicesDots = document.querySelectorAll('#services-dots .dot');
let serviceIndex = 0;
let serviceAutoPlay;

function getServiceCardsPerView() {
    return 1;
}

function updateServicesSlider() {
    const cards = servicesSlider.querySelectorAll('.service-card');
    const maxIndex = cards.length - 1;
    if (serviceIndex > maxIndex) serviceIndex = 0;
    if (serviceIndex < 0) serviceIndex = maxIndex;

    const cardWidth = cards[0].offsetWidth + 24;
    servicesSlider.style.transform = `translateX(-${serviceIndex * cardWidth}px)`;

    servicesDots.forEach(d => d.classList.remove('active'));
    if (servicesDots[serviceIndex]) {
        servicesDots[serviceIndex].classList.add('active');
    }
}

servicesDots.forEach(dot => {
    dot.addEventListener('click', () => {
        serviceIndex = parseInt(dot.dataset.index);
        updateServicesSlider();
        resetServiceAutoPlay();
    });
});

function autoPlayServices() {
    serviceAutoPlay = setInterval(() => {
        const cards = servicesSlider.querySelectorAll('.service-card');
        const maxIndex = cards.length - 1;
        serviceIndex = serviceIndex >= maxIndex ? 0 : serviceIndex + 1;
        updateServicesSlider();
    }, 3000);
}

function resetServiceAutoPlay() {
    clearInterval(serviceAutoPlay);
    autoPlayServices();
}

autoPlayServices();

// ========== FAQ ACCORDION ==========
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');

        // Close all
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });

        // Open if wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 10;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Animate sections on scroll
document.querySelectorAll('.occasion-card, .service-card, .gallery-item, .pricing-card, .branch-card, .faq-item, .feature-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========== RESIZE HANDLER ==========
window.addEventListener('resize', () => {
    updateOccasionsSlider();
    updateServicesSlider();
});

// Initial update
window.addEventListener('load', () => {
    updateOccasionsSlider();
    updateServicesSlider();
});

// ========== PRICING TOGGLE ==========
function toggleFeatures(el) {
    const card = el.closest('.pricing-card');
    const extraList = card.querySelector('.pricing-features-extra');
    const icon = el.querySelector('i');

    if (extraList.style.display === 'none') {
        extraList.style.display = 'block';
        el.innerHTML = 'Show less <i class="fas fa-chevron-up"></i>';
    } else {
        extraList.style.display = 'none';
        el.innerHTML = '+9 more included <i class="fas fa-chevron-down"></i>';
    }
}
