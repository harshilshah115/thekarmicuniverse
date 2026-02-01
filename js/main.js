/* ==========================================
   The Karmic Universe - Main JavaScript
   Core Functionality & Interactions
   ========================================== */

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    initAOS();
    initSwiper();
    initNavbar();
    initFAQ();
    initScrollProgress();
    initLoadingScreen();
    initMobileMenu();
    initSmoothScroll();
    animateCounters();
    initSkillBars();
    initParticles();
});

// ========== AOS (Animate On Scroll) INITIALIZATION ==========
function initAOS() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic',
        delay: 100
    });
}

// ========== SWIPER INITIALIZATION ==========
function initSwiper() {
    // Projects Swiper
    if (document.querySelector('.projectsSwiper')) {
        const container = document.querySelector('.projectsSwiper');
        const projectSlides = container.querySelectorAll('.swiper-slide').length;

        // determine effective slidesPerView based on breakpoints and current viewport
        function currentSlidesPerView() {
            const w = window.innerWidth;
            if (w >= 1024) return 2;
            if (w >= 768) return 2;
            if (w >= 640) return 1;
            return 1;
        }

        const spv = currentSlidesPerView();
        const projectLoop = projectSlides > spv;

        // scope pagination & navigation to this container to avoid conflicts
        const paginationEl = container.querySelector('.swiper-pagination');
        const nextEl = container.querySelector('.swiper-button-next');
        const prevEl = container.querySelector('.swiper-button-prev');

        // expose instance for later refresh
        window._projectsSwiper = new Swiper(container, {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: projectLoop,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: paginationEl ? { el: paginationEl, clickable: true } : undefined,
            navigation: (nextEl && prevEl) ? { nextEl: nextEl, prevEl: prevEl } : undefined,
            breakpoints: {
                640: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 2 },
            }
        });

        console.log('initSwiper: projects slides=', projectSlides, 'spv=', spv, 'loop=', projectLoop);
        // Add manual fallback handlers so clicks work even if Swiper didn't bind navigation
        try {
            if (nextEl && prevEl && window._projectsSwiper) {
                nextEl.addEventListener('click', (e) => {
                    e.preventDefault();
                    window._projectsSwiper.slideNext();
                });
                prevEl.addEventListener('click', (e) => {
                    e.preventDefault();
                    window._projectsSwiper.slidePrev();
                });
            }
        } catch (e) {
            console.warn('projectsSwiper nav fallback error', e);
        }
    }

    // Clients Swiper
    if (document.querySelector('.clientsSwiper')) {
        const clientSlides = document.querySelectorAll('.clientsSwiper .swiper-slide').length;
        const clientDefaultSlidesPerView = 2;
        const clientLoop = clientSlides > clientDefaultSlidesPerView;

        new Swiper('.clientsSwiper', {
            slidesPerView: 2,
            spaceBetween: 30,
            loop: clientLoop,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3,
                },
                1024: {
                    slidesPerView: 4,
                },
            }
        });

        // Hover effect for client logos
        const clientImgs = document.querySelectorAll('.clientsSwiper .swiper-slide img');
        clientImgs.forEach(img => {
            img.addEventListener('mouseenter', function() {
                this.style.filter = 'grayscale(0%)';
                this.style.opacity = '1';
                this.style.transform = 'scale(1.1)';
            });
            img.addEventListener('mouseleave', function() {
                this.style.filter = 'grayscale(100%)';
                this.style.opacity = '0.6';
                this.style.transform = 'scale(1)';
            });
        });
    }

    // Testimonials Swiper
    if (document.querySelector('.testimonialsSwiper')) {
        const testimonialSlides = document.querySelectorAll('.testimonialsSwiper .swiper-slide').length;
        const testimonialDefaultSlidesPerView = 1;
        const testimonialLoop = testimonialSlides > testimonialDefaultSlidesPerView;

        new Swiper('.testimonialsSwiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: testimonialLoop,
            autoplay: {
                delay: 6000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
        });
    }
}

// ========== NAVBAR SCROLL EFFECT ==========
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ========== FAQ ACCORDION ==========
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// ========== SCROLL PROGRESS BAR ==========
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    
    window.addEventListener('scroll', () => {
        if (!progressBar) return;
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        // Guard against division by zero and clamp value between 0 and 1
        let scrolled = 0;
        if (windowHeight > 0) {
            scrolled = window.scrollY / windowHeight;
        }
        scrolled = Math.max(0, Math.min(1, scrolled));

        progressBar.style.transform = `scaleX(${scrolled})`;
    });
}

// ========== LOADING SCREEN ==========
function initLoadingScreen() {
    const loadingOverlay = document.querySelector('.loading-overlay');
    if (!loadingOverlay) return;

    // Hide overlay on window load, with a safety fallback in case 'load' doesn't fire
    window.addEventListener('load', () => {
        console.log('window load fired - hiding loading overlay');
        setTimeout(() => {
            loadingOverlay.classList.add('hidden');
        }, 1000);
    });

    // Safety timeout: hide overlay after 5s to avoid blocking the page
    setTimeout(() => {
        if (!loadingOverlay.classList.contains('hidden')) {
            console.warn('Hiding loading overlay via fallback timeout');
            loadingOverlay.classList.add('hidden');
        }
    }, 5000);
}

// ========== MOBILE MENU TOGGLE ==========
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ========== COUNTER ANIMATION ==========
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// ========== SKILL BARS ANIMATION ==========
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
                observer.unobserve(bar);
            }
        });
    }, observerOptions);
    
    skillBars.forEach(bar => observer.observe(bar));
}

// ========== PARTICLES ANIMATION (Canvas) ==========
function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Wrap around edges
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = `rgba(255, 90, 31, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Create particles
    const particlesArray = [];
    const numberOfParticles = 80;
    
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particlesArray.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Connect particles
        connectParticles();
        
        requestAnimationFrame(animate);
    }
    
    // Connect nearby particles with lines
    function connectParticles() {
        for (let i = 0; i < particlesArray.length; i++) {
            for (let j = i + 1; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    const opacity = (1 - distance / 150) * 0.3;
                    ctx.strokeStyle = `rgba(255, 90, 31, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    animate();
}

// ========== MAGNETIC CURSOR EFFECT (Optional Enhancement) ==========
function initMagneticButtons() {
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
        });
    });
}

// ========== REVEAL ON SCROLL ==========
function initRevealOnScroll() {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    reveals.forEach(reveal => observer.observe(reveal));
}

// Initialize reveal on scroll
initRevealOnScroll();

// ========== PAGE TRANSITION EFFECT ==========
function initPageTransitions() {
    const links = document.querySelectorAll('a:not([target="_blank"]):not([href^="#"])');
    const transition = document.querySelector('.page-transition');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Skip if it's an external link or anchor
            if (href && !href.startsWith('http') && !href.startsWith('#')) {
                e.preventDefault();
                
                if (transition) {
                    transition.classList.add('active');
                }
                
                setTimeout(() => {
                    window.location.href = href;
                }, 800);
            }
        });
    });
}

// Console message
console.log('%c🚀 The Karmic Universe', 'color: #FF5A1F; font-size: 20px; font-weight: bold;');
console.log('%cWebsite loaded successfully!', 'color: #FF7A3D; font-size: 14px;');
