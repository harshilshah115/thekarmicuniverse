/* ==========================================
   The Karmic Universe - GSAP Animations
   Advanced Cinematic Animations
   ========================================== */

// Register GSAP plugins
if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// ========== HERO TEXT ANIMATION ==========
function animateHeroText() {
    const heroTitle = document.querySelector('.hero-title.letter-animate');
    
    if (heroTitle && typeof gsap !== 'undefined') {
        const text = heroTitle.textContent;
        heroTitle.innerHTML = text.split('').map(char => 
            `<span style="display: inline-block;">${char === ' ' ? '&nbsp;' : char}</span>`
        ).join('');
        
        const letters = heroTitle.querySelectorAll('span');
        
        gsap.from(letters, {
            duration: 0.8,
            opacity: 0,
            y: 50,
            rotationX: -90,
            stagger: 0.02,
            ease: 'back.out(1.7)',
            scrollTrigger: {
                trigger: heroTitle,
                start: 'top 80%',
            }
        });
    }
}

// ========== PARALLAX SCROLL EFFECTS ==========
function initParallaxEffects() {
    if (typeof gsap === 'undefined') return;
    
    // Parallax backgrounds
    gsap.utils.toArray('.parallax-element').forEach(element => {
        gsap.to(element, {
            y: (i, target) => -ScrollTrigger.maxScroll(window) * target.dataset.speed,
            ease: 'none',
            scrollTrigger: {
                start: 0,
                end: 'max',
                invalidateOnRefresh: true,
                scrub: 0
            }
        });
    });

    // Hero background parallax
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        gsap.to(heroBackground, {
            y: 200,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });
    }
}

// ========== SCROLL REVEAL ANIMATIONS ==========
function initScrollRevealAnimations() {
    if (typeof gsap === 'undefined') return;
    
    // Fade in up
    gsap.utils.toArray('.fade-in-up').forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // Fade in left
    gsap.utils.toArray('.fade-in-left').forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            x: -60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // Fade in right
    gsap.utils.toArray('.fade-in-right').forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            x: 60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });

    // Scale up
    gsap.utils.toArray('.scale-up').forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            scale: 0.8,
            opacity: 0,
            duration: 1,
            ease: 'back.out(1.5)'
        });
    });

    // Rotate in
    gsap.utils.toArray('.rotate-in').forEach(element => {
        gsap.from(element, {
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            rotation: -15,
            scale: 0.9,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        });
    });
}

// ========== SERVICE CARDS ANIMATION ==========
function animateServiceCards() {
    if (typeof gsap === 'undefined') return;
    
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 80,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out'
        });

        // Hover animation enhancement
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -15,
                duration: 0.4,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
    });
}

// ========== PROJECT CARDS ANIMATION ==========
function animateProjectCards() {
    if (typeof gsap === 'undefined') return;
    
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            scale: 0.9,
            opacity: 0,
            duration: 0.8,
            delay: index * 0.15,
            ease: 'power3.out'
        });
    });
}

// ========== STAGGER ANIMATIONS ==========
function initStaggerAnimations() {
    if (typeof gsap === 'undefined') return;
    
    // Stagger items
    gsap.utils.toArray('.stagger-container').forEach(container => {
        const items = container.querySelectorAll('.stagger-item');
        
        gsap.from(items, {
            scrollTrigger: {
                trigger: container,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 40,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out'
        });
    });
}

// ========== BUTTON HOVER ANIMATIONS ==========
function enhanceButtonAnimations() {
    const buttons = document.querySelectorAll('.btn-primary');
    
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', (e) => {
            if (typeof gsap !== 'undefined') {
                gsap.to(btn, {
                    scale: 1.05,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });

        btn.addEventListener('mouseleave', (e) => {
            if (typeof gsap !== 'undefined') {
                gsap.to(btn, {
                    scale: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
    });
}

// ========== SECTION TITLE ANIMATIONS ==========
function animateSectionTitles() {
    if (typeof gsap === 'undefined') return;
    
    const sectionTitles = document.querySelectorAll('.section-title');
    
    sectionTitles.forEach(title => {
        const subtitle = title.querySelector('.subtitle');
        const heading = title.querySelector('h2');
        const paragraph = title.querySelector('p');
        
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: title,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
        
        if (subtitle) {
            tl.from(subtitle, {
                y: 30,
                opacity: 0,
                duration: 0.6,
                ease: 'power3.out'
            });
        }
        
        if (heading) {
            tl.from(heading, {
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            }, '-=0.4');
        }
        
        if (paragraph) {
            tl.from(paragraph, {
                y: 30,
                opacity: 0,
                duration: 0.6,
                ease: 'power3.out'
            }, '-=0.4');
        }
    });
}

// ========== IMAGE REVEAL ANIMATION ==========
function initImageReveal() {
    if (typeof gsap === 'undefined') return;
    
    const images = document.querySelectorAll('.zoom-image');
    
    images.forEach(img => {
        gsap.from(img, {
            scrollTrigger: {
                trigger: img,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            scale: 1.2,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        });
    });
}

// ========== CTA BANNER ANIMATION ==========
function animateCTABanner() {
    if (typeof gsap === 'undefined') return;
    
    const ctaBanner = document.querySelector('.cta-banner');
    
    if (ctaBanner) {
        const heading = ctaBanner.querySelector('h2');
        const paragraph = ctaBanner.querySelector('p');
        const button = ctaBanner.querySelector('.btn');
        
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ctaBanner,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
        
        if (heading) {
            tl.from(heading, {
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            });
        }
        
        if (paragraph) {
            tl.from(paragraph, {
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            }, '-=0.5');
        }
        
        if (button) {
            tl.from(button, {
                scale: 0.8,
                opacity: 0,
                duration: 0.6,
                ease: 'back.out(1.5)'
            }, '-=0.4');
        }
    }
}

// ========== FOOTER ANIMATION ==========
function animateFooter() {
    if (typeof gsap === 'undefined') return;
    
    const footer = document.querySelector('.footer');
    
    if (footer) {
        const sections = footer.querySelectorAll('.footer-section');
        
        gsap.from(sections, {
            scrollTrigger: {
                trigger: footer,
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        });
    }
}

// ========== TYPING EFFECT ==========
function initTypingEffect() {
    const typingElements = document.querySelectorAll('.typing-text');
    
    typingElements.forEach(element => {
        // skip the rotating-words element (handled separately)
        if (element.id === 'rotating-words') return;
        const text = element.textContent;
        element.textContent = '';
        element.style.display = 'inline-block';
        
        let index = 0;
        const speed = 100;
        
        function type() {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, speed);
            }
        }
        
        // Start typing when element is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    type();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(element);
    });
}

// ========== ROTATING TYPED WORDS (Tech | <words>) ==========
function initRotatingWords() {
    const el = document.getElementById('rotating-words');
    if (!el) return;

    console.log('initRotatingWords: element found, initializing rotation');
    
    const words = ["Innovative", "Creative", "Impactful"];
    let current = 0;
    let isDeleting = false;
    let charIndex = 0;

    // Slower speeds for a gentler typing effect
    const typeSpeed = 160;
    const deleteSpeed = 100;
    const pauseAfter = 2000; // pause after full word (ms)

    function tick() {
        const full = words[current];

        if (!isDeleting) {
            charIndex++;
            el.textContent = full.substring(0, charIndex);

            if (charIndex === full.length) {
                isDeleting = true;
                setTimeout(tick, pauseAfter);
                return;
            }
            setTimeout(tick, typeSpeed);
        } else {
            charIndex--;
            el.textContent = full.substring(0, charIndex);

            if (charIndex === 0) {
                isDeleting = false;
                current = (current + 1) % words.length;
                setTimeout(tick, 200);
                return;
            }
            setTimeout(tick, deleteSpeed);
        }
    }

    // Start typing immediately (no IntersectionObserver)
    // Call tick() to begin the loop
    tick();
}

// ========== INITIALIZE ALL ANIMATIONS ==========
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for other scripts to load
    setTimeout(() => {
        animateHeroText();
        initParallaxEffects();
        initScrollRevealAnimations();
        animateServiceCards();
        animateProjectCards();
        initStaggerAnimations();
        enhanceButtonAnimations();
        animateSectionTitles();
        initImageReveal();
        animateCTABanner();
        animateFooter();
        initTypingEffect();
        initRotatingWords();
            // Fix any leftover inline styles added by AOS that keep elements hidden
            fixAOSInlineStyles();
    }, 100);
});

    // Remove AOS inline styles and data attributes that may leave elements hidden
    function fixAOSInlineStyles() {
        try {
            const selectors = [
                '.projectsSwiper .swiper-slide',
                '.projectsSwiper .project-card',
                '.projects-grid .project-card',
                '.projects-grid',
                '.services-grid .service-card',
                '.cta-banner'
            ];

            selectors.forEach(sel => {
                document.querySelectorAll(sel).forEach(el => {
                    // remove AOS data attribute so it won't re-hide
                    if (el.hasAttribute('data-aos')) el.removeAttribute('data-aos');
                    if (el.hasAttribute('data-aos-delay')) el.removeAttribute('data-aos-delay');
                    // clear inline styles AOS may have set - remove the inline 'style' entirely
                    if (el.hasAttribute('style')) el.removeAttribute('style');
                    // also enforce visible state
                    el.style.opacity = '1';
                    el.style.transform = 'none';
                    el.style.visibility = 'visible';
                    el.style.transition = 'none';
                });
            });

            // Also ensure swiper wrappers are visible
            document.querySelectorAll('.projectsSwiper, .projectsSwiper .swiper-wrapper').forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
                el.style.visibility = 'visible';
            });

            console.log('fixAOSInlineStyles: cleared inline styles for projects/services/cta');
        } catch (e) {
            console.warn('fixAOSInlineStyles error', e);
        }

        // If the projects swiper exists, refresh it after we've cleaned up AOS inline styles
        try {
            if (window._projectsSwiper && typeof window._projectsSwiper.update === 'function') {
                // small timeout to allow layout reflow
                setTimeout(() => {
                    window._projectsSwiper.update();
                    console.log('fixAOSInlineStyles: refreshed projects swiper');
                }, 80);
            }
        } catch (e) {
            console.warn('Error refreshing projects swiper', e);
        }
    }

// ========== REFRESH SCROLLTRIGGER ON RESIZE ==========
window.addEventListener('resize', () => {
    if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
    }
});

console.log('%c✨ GSAP Animations Loaded', 'color: #FF5A1F; font-size: 14px; font-weight: bold;');
