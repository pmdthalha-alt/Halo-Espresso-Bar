/**
 * Halo Espresso Bar - Main JavaScript
 * Handles all interactive functionality
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initMenuNavigation();
    initFAQ();
    initContactForm();
    initNavbarScroll();
});

/**
 * Navigation - Active Link Management
 */
function initNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (!navToggle || !navMenu) return;
    
    navToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Toggle aria-expanded for accessibility
        const isExpanded = navMenu.classList.contains('active');
        navToggle.setAttribute('aria-expanded', isExpanded);
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Close menu when clicking a link
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

/**
 * Smooth Scrolling for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll Animations - Intersection Observer
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements with scroll-animate class
    document.querySelectorAll('.scroll-animate').forEach(el => {
        observer.observe(el);
    });
    
    // DO NOT automatically add scroll-animate to all sections - causes content to disappear
    // document.querySelectorAll('.section').forEach(section => {
    //     if (!section.classList.contains('scroll-animate')) {
    //         section.classList.add('scroll-animate');
    //     }
    // });
}

/**
 * Menu Page Navigation
 */
function initMenuNavigation() {
    const menuButtons = document.querySelectorAll('.menu-category-btn');
    const menuCategories = document.querySelectorAll('.menu-category');
    
    if (menuButtons.length === 0) return;
    
    // Update active button on scroll
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -50% 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                menuButtons.forEach(btn => {
                    const href = btn.getAttribute('href');
                    if (href === `#${id}`) {
                        btn.classList.add('active');
                    } else {
                        btn.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    menuCategories.forEach(category => {
        observer.observe(category);
    });
    
    // Smooth scroll to category on button click
    menuButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const target = document.querySelector(href);
            
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const menuNavHeight = document.querySelector('.menu-nav').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - menuNavHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * FAQ Accordion
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (faqItems.length === 0) return;
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/**
 * Contact Form Handling
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (!form || !formSuccess) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        // Basic validation
        if (!validateForm(data)) {
            return;
        }
        
        // Simulate form submission (in a real app, you'd send this to a server)
        submitForm(data)
            .then(response => {
                // Show success message
                form.style.display = 'none';
                formSuccess.classList.add('show');
                
                // Reset form
                form.reset();
                
                // Optional: Hide success message after a delay and show form again
                setTimeout(() => {
                    formSuccess.classList.remove('show');
                    form.style.display = 'flex';
                }, 5000);
            })
            .catch(error => {
                console.error('Form submission error:', error);
                alert('There was an error submitting your message. Please try again.');
            });
    });
}

/**
 * Form Validation
 */
function validateForm(data) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!data.name || data.name.trim().length < 2) {
        alert('Please enter a valid name.');
        return false;
    }
    
    if (!data.email || !emailRegex.test(data.email)) {
        alert('Please enter a valid email address.');
        return false;
    }
    
    if (!data.subject) {
        alert('Please select a subject.');
        return false;
    }
    
    if (!data.message || data.message.trim().length < 10) {
        alert('Please enter a message (at least 10 characters).');
        return false;
    }
    
    return true;
}

/**
 * Simulate Form Submission
 * Replace with actual API call in production
 */
function submitForm(data) {
    return new Promise((resolve, reject) => {
        // Simulate network delay
        setTimeout(() => {
            console.log('Form submitted:', data);
            
            // Simulate success (90% of the time)
            if (Math.random() > 0.1) {
                resolve({ success: true, message: 'Message sent successfully' });
            } else {
                reject(new Error('Network error'));
            }
        }, 1000);
    });
}

/**
 * Navbar Scroll Effect
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class based on scroll position
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

/**
 * Utility Functions
 */

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for performance optimization
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Lazy Loading for Images
 * Modern browsers support native lazy loading, but this provides a fallback
 */
function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading is supported
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for older browsers
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

/**
 * Preloader (Optional - uncomment if needed)
 */
// function initPreloader() {
//     const preloader = document.getElementById('preloader');
//     if (preloader) {
//         window.addEventListener('load', () => {
//             preloader.style.opacity = '0';
//             setTimeout(() => {
//                 preloader.style.display = 'none';
//             }, 500);
//         });
//     }
// }

/**
 * Testimonials Auto-Slide (Optional Enhancement)
 */
function initTestimonialsSlider() {
    const slider = document.querySelector('.testimonials-slider');
    if (!slider) return;
    
    const cards = slider.querySelectorAll('.testimonial-card');
    if (cards.length <= 1) return;
    
    let currentIndex = 0;
    const totalCards = cards.length;
    
    // Auto-advance every 5 seconds
    setInterval(() => {
        currentIndex = (currentIndex + 1) % totalCards;
        updateSliderPosition();
    }, 5000);
    
    function updateSliderPosition() {
        const cardWidth = cards[0].offsetWidth + 32; // card width + gap
        slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
}

/**
 * Initialize all on page load
 */
window.addEventListener('load', function() {
    // Additional initialization that requires all resources to be loaded
    initLazyLoading();
    // initPreloader();
    // initTestimonialsSlider();
});

/**
 * Handle window resize
 */
window.addEventListener('resize', debounce(function() {
    // Close mobile menu on resize to desktop
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (window.innerWidth > 768) {
        if (navToggle && navMenu) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
}, 250));

/**
 * Console greeting for developers
 */
console.log('%c☕ Welcome to Halo Espresso Bar!', 'font-size: 24px; font-weight: bold; color: #8B6914;');
console.log('%cCrafted with love and caffeine.', 'font-size: 14px; color: #4A3728;');