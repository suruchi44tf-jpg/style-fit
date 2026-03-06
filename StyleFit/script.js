/* ============================================
   STYLEFIT — Interactive Features
   ============================================ */

// ===== Cart State =====
let cartItems = [];
let cartCount = 0;

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initOutfitTabs();
    initCounterAnimation();
    initScrollReveal();
});

// ===== Navigation =====
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const allNavLinks = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active section highlighting
        updateActiveNavLink();
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close mobile menu on link click
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        }
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ===== Scroll Animations =====
function initScrollAnimations() {
    // Subtle parallax on hero shapes
    window.addEventListener('scroll', () => {
        const scroll = window.scrollY;
        const shapes = document.querySelectorAll('.hero-shape');
        shapes.forEach((shape, i) => {
            const speed = 0.1 + (i * 0.05);
            shape.style.transform = `translateY(${scroll * speed}px)`;
        });
    });
}

// ===== Counter Animation =====
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const isLarge = target > 1000;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        if (isLarge) {
            element.textContent = Math.floor(current).toLocaleString();
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ===== Scroll Reveal =====
function initScrollReveal() {
    const elements = document.querySelectorAll(
        '.shape-card, .outfit-card, .product-card, .contact-info-card, .promo-card'
    );

    elements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
}

// ===== Outfit Tabs =====
function initOutfitTabs() {
    const tabs = document.querySelectorAll('.outfit-tab');
    const cards = document.querySelectorAll('.outfit-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            // Filter cards
            cards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-body') === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeUp 0.5s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// ===== Show Outfit Suggestion =====
function showOutfitSuggestion(shape) {
    // Scroll to outfit section
    const outfitSection = document.getElementById('outfit-suggestions');
    outfitSection.scrollIntoView({ behavior: 'smooth' });

    // Activate the tab
    setTimeout(() => {
        const tabs = document.querySelectorAll('.outfit-tab');
        const cards = document.querySelectorAll('.outfit-card');

        tabs.forEach(t => t.classList.remove('active'));
        const targetTab = document.querySelector(`.outfit-tab[data-filter="${shape}"]`);
        if (targetTab) {
            targetTab.classList.add('active');
        }

        // Filter cards
        cards.forEach(card => {
            if (card.getAttribute('data-body') === shape) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeUp 0.5s ease forwards';
            } else {
                card.classList.add('hidden');
            }
        });
    }, 600);
}

// ===== Cart Functionality =====
function addToCart(name, price) {
    cartItems.push({ name, price });
    cartCount++;
    updateCartBadge();
    showToast(`🛒 Added "${name}" to cart!`, 'success');
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    badge.textContent = cartCount;
    if (cartCount > 0) {
        badge.classList.add('show');
        badge.style.animation = 'none';
        badge.offsetHeight; // Trigger reflow
        badge.style.animation = 'pulse 0.3s ease';
    } else {
        badge.classList.remove('show');
    }
}

// ===== Wishlist =====
function addToWishlist(name, price) {
    showToast(`♡ "${name}" added to your wishlist!`, 'success');
}

// ===== Toast Notifications =====
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const icon = type === 'success' ? '✅' : 'ℹ️';
    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Auto remove
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.4s ease forwards';
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// ===== Quiz =====
let quizAnswers = {};
let currentQuizStep = 1;

function openQuiz() {
    const modal = document.getElementById('quizModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    resetQuiz();
}

function closeQuiz() {
    const modal = document.getElementById('quizModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function resetQuiz() {
    quizAnswers = {};
    currentQuizStep = 1;
    const steps = document.querySelectorAll('.quiz-step');
    steps.forEach(step => step.classList.remove('active'));
    document.querySelector('.quiz-step[data-step="1"]').classList.add('active');

    // Reset selected options
    document.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
}

function selectQuizOption(button) {
    // Visual selection
    const siblings = button.parentElement.querySelectorAll('.quiz-option');
    siblings.forEach(s => s.classList.remove('selected'));
    button.classList.add('selected');

    // Store answer
    quizAnswers[`step${currentQuizStep}`] = button.getAttribute('data-value');

    // Move to next step after delay
    setTimeout(() => {
        if (currentQuizStep < 3) {
            currentQuizStep++;
            const steps = document.querySelectorAll('.quiz-step');
            steps.forEach(step => step.classList.remove('active'));
            document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`).classList.add('active');
        } else {
            showQuizResult();
        }
    }, 500);
}

function showQuizResult() {
    const result = calculateBodyShape();
    const steps = document.querySelectorAll('.quiz-step');
    steps.forEach(step => step.classList.remove('active'));
    document.querySelector('.quiz-step[data-step="result"]').classList.add('active');

    document.getElementById('resultShapeName').textContent = result.name;
    document.getElementById('resultShapeDesc').textContent = result.description;
}

function calculateBodyShape() {
    const a1 = quizAnswers.step1;
    const a2 = quizAnswers.step2;
    const a3 = quizAnswers.step3;

    // Simple logic for body shape determination
    if (a1 === 'equal' && a2 === 'very-defined') {
        return {
            name: 'Hourglass',
            description: 'Lucky you! Your balanced proportions and defined waist make you an Hourglass shape. Wrap dresses, fitted blouses, and belted outfits will highlight your gorgeous figure.'
        };
    } else if (a1 === 'wider-hips' || a3 === 'lower') {
        return {
            name: 'Pear',
            description: 'Your beautiful Pear shape means fuller hips and a defined waist. Draw attention upward with statement tops, structured blazers, and A-line skirts that flatter your figure.'
        };
    } else if (a2 === 'wider' || a3 === 'middle') {
        return {
            name: 'Apple',
            description: 'As an Apple shape, you carry weight through your midsection with slim, gorgeous legs. Empire waist dresses, V-necklines, and tunic tops will look stunning on you.'
        };
    } else if (a1 === 'wider-shoulders' || a3 === 'upper') {
        return {
            name: 'Inverted Triangle',
            description: 'Your strong Inverted Triangle frame features broader shoulders. V-neck tops, wide-leg pants, and A-line skirts will beautifully balance your proportions.'
        };
    } else {
        return {
            name: 'Rectangle',
            description: 'Your athletic Rectangle shape has even proportions throughout. Peplum tops, fit-and-flare dresses, and belted outfits will create beautiful curves and definition.'
        };
    }
}

// ===== Contact Form =====
function handleContactSubmit(event) {
    event.preventDefault();
    const form = document.getElementById('contactForm');
    const btn = document.getElementById('contactSubmitBtn');
    const name = document.getElementById('contactName').value;

    // Animate button
    btn.innerHTML = '<span>Sending...</span>';
    btn.disabled = true;

    // Simulate send
    setTimeout(() => {
        btn.innerHTML = `
            <span>Message Sent! ✓</span>
        `;
        btn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)';

        showToast(`Thank you, ${name}! We'll get back to you soon. 💌`, 'success');

        setTimeout(() => {
            form.reset();
            btn.innerHTML = `
                <span>Send Message</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            `;
            btn.style.background = '';
            btn.disabled = false;
        }, 3000);
    }, 1500);
}

// ===== Newsletter =====
function handleNewsletter(event) {
    event.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    showToast(`Welcome to the StyleFit family! 🌟 Check ${email} for confirmation.`, 'success');
    document.getElementById('newsletterForm').reset();
}

// ===== Close modal on Escape =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeQuiz();
    }
});

// Close modal on overlay click
document.getElementById('quizModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        closeQuiz();
    }
});

// ===== Pulse animation =====
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.3); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(pulseStyle);
