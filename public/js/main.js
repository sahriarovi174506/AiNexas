/* main.js */
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Lenis Smooth Scrolling Initialization
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        orientation: 'vertical',
    });
    
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                // Trigger Hero animations after preloader
                initHeroAnimations();
            }, 1000);
        });
    }

    // 3. Header Scroll Glassmorphism
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. GSAP & ScrollTrigger Animations
    gsap.registerPlugin(ScrollTrigger);

    // Advanced Staggered Reveals
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const reveals = section.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
        
        if (reveals.length > 0) {
            gsap.fromTo(reveals, {
                y: 60,
                opacity: 0,
                scale: 0.98,
                filter: "blur(10px)"
            }, {
                y: 0,
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                duration: 1.2,
                stagger: {
                    amount: 0.5,
                    ease: "power2.out"
                },
                ease: "expo.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            });
        }
    });

    // Magnetic Button Effect
    const magneticTargets = document.querySelectorAll('.magnetic-target');
    magneticTargets.forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.4,
                y: y * 0.4,
                duration: 0.4,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.7,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });

    // 5. Parallax Hero Background
    if (document.querySelector('.hero-section')) {
        gsap.to('.hero-section', {
            backgroundPositionY: '40%',
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero-section',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });
    }

    // 6. Go to Top Button
    const goToTopBtn = document.getElementById('goToTopBtn');
    if (goToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                goToTopBtn.classList.add('active');
            } else {
                goToTopBtn.classList.remove('active');
            }
        });
        
        goToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            lenis.scrollTo(0, { duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) });
        });
    }

    // 7. Premium Mobile Menu Logic
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', () => {
            const isShowing = navbarCollapse.classList.contains('show');
            
            if (!isShowing) {
                navbarCollapse.classList.add('show');
                // Stagger animate links
                gsap.fromTo(navLinks, 
                    { y: 30, opacity: 0 }, 
                    { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "power3.out", delay: 0.2 }
                );
                navbarToggler.innerHTML = '<i class="fas fa-times"></i>';
                lenis.stop(); // Prevent scrolling when menu is open
            } else {
                navbarCollapse.classList.remove('show');
                navbarToggler.innerHTML = '<i class="fas fa-bars"></i>';
                lenis.start();
            }
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbarCollapse.classList.remove('show');
                navbarToggler.innerHTML = '<i class="fas fa-bars"></i>';
                lenis.start();
            });
        });
    }

    // Hero Entry Animation Sequence
    function initHeroAnimations() {
        const heroTl = gsap.timeline();
        const heroTitle = document.querySelector('.hero-title');
        
        if (heroTitle) {
            heroTl.fromTo('.hero-badge', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power4.out" })
                  .fromTo('.hero-title', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "expo.out" }, "-=0.7")
                  .fromTo('.hero-desc', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.8")
                  .fromTo('.hero-btns', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.7")
                  .fromTo('.scroll-line', { height: 0 }, { height: 60, duration: 1, ease: "power2.inOut" }, "-=0.5");
        }
    }

    // Footer Year
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
