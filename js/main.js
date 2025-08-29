// GSAP and ScrollTrigger Setup
gsap.registerPlugin(ScrollTrigger);

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeScrollTriggers();
    initializeInteractions();
    initializeScrollProgress();
    initializeNavbar();
});

// Initialize GSAP Animations
function initializeAnimations() {
    // Hero section animations
    const heroTl = gsap.timeline();
    
    heroTl.from('.hero-badge', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out'
    })
    .from('.title-line', {
        duration: 1,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out'
    }, '-=0.4')
    .from('.hero-description', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out'
    }, '-=0.6')
    .from('.hero-buttons .btn', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    }, '-=0.4')
    .from('.stat-item', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    }, '-=0.4')
    .from('.main-card', {
        duration: 1,
        x: 100,
        opacity: 0,
        ease: 'power2.out'
    }, '-=0.8');

    // Floating cards animation
    gsap.from('.floating-card', {
        duration: 1.2,
        y: 100,
        opacity: 0,
        stagger: 0.3,
        ease: 'power2.out',
        delay: 1
    });

    // Progress bars animation
    gsap.from('.progress-fill', {
        duration: 1.5,
        width: 0,
        ease: 'power2.out',
        delay: 1.5
    });
}

// Initialize Scroll Triggers
function initializeScrollTriggers() {
    // Section headers animation
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header.children, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            stagger: 0.2,
            ease: 'power2.out'
        });
    });

    // Feature items animation
    gsap.utils.toArray('.feature-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.6,
            x: index % 2 === 0 ? -50 : 50,
            opacity: 0,
            ease: 'power2.out',
            delay: index * 0.1
        });
    });

    // Dashboard mockup animation
    gsap.from('.dashboard-mockup', {
        scrollTrigger: {
            trigger: '.dashboard-mockup',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        x: 100,
        opacity: 0,
        rotationY: 15,
        ease: 'power2.out'
    });

    // Chart bars animation
    gsap.from('.chart-bar', {
        scrollTrigger: {
            trigger: '.chart-container',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        height: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });

    // Reason cards animation
    gsap.utils.toArray('.reason-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 80,
            opacity: 0,
            rotationX: 15,
            ease: 'power2.out',
            delay: index * 0.1
        });
    });

    // Skill cards animation
    gsap.utils.toArray('.skill-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            scale: 0.8,
            opacity: 0,
            rotationY: 15,
            ease: 'back.out(1.7)',
            delay: index * 0.1
        });
    });

    // Trainer cards animation
    gsap.utils.toArray('.trainer-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 60,
            opacity: 0,
            ease: 'power2.out',
            delay: index * 0.15
        });

        // Trainer image animation
        gsap.from(card.querySelector('.trainer-image'), {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.6,
            scale: 0,
            rotation: 180,
            ease: 'back.out(1.7)',
            delay: index * 0.15 + 0.3
        });
    });

    // Testimonial cards animation
    gsap.from('.featured-testimonial', {
        scrollTrigger: {
            trigger: '.featured-testimonial',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 80,
        opacity: 0,
        ease: 'power2.out'
    });

    gsap.utils.toArray('.testimonial-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 60,
            opacity: 0,
            ease: 'power2.out',
            delay: index * 0.2
        });
    });

    // Demo form animation
    gsap.from('.demo-form', {
        scrollTrigger: {
            trigger: '.demo-form',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        x: 100,
        opacity: 0,
        ease: 'power2.out'
    });

    // CTA sections animation
    gsap.utils.toArray('.cta-section, .skills-cta, .trainers-cta, .testimonials-cta').forEach(cta => {
        gsap.from(cta, {
            scrollTrigger: {
                trigger: cta,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            duration: 0.8,
            y: 50,
            opacity: 0,
            ease: 'power2.out'
        });
    });

    // Footer animation
    gsap.from('.footer-section', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out'
    });
}

// Initialize Interactive Elements
function initializeInteractions() {
    // Mobile menu functionality
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                gsap.to(window, {
                    duration: 1,
                    scrollTo: offsetTop,
                    ease: 'power2.inOut'
                });
            }
        });
    });

    // Button hover animations
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1.05,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1,
                ease: 'power2.out'
            });
        });
    });

    // Card hover animations
    const cards = document.querySelectorAll('.reason-card, .skill-card, .trainer-card, .testimonial-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                y: -10,
                rotationY: 5,
                rotationX: 5,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                y: 0,
                rotationY: 0,
                rotationX: 0,
                ease: 'power2.out'
            });
        });
    });

    // Floating cards continuous animation
    gsap.to('.floating-card.card-1', {
        duration: 4,
        y: -20,
        rotation: 5,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
    });

    gsap.to('.floating-card.card-2', {
        duration: 5,
        y: -15,
        rotation: -3,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
        delay: 1
    });

    gsap.to('.floating-card.card-3', {
        duration: 6,
        y: -25,
        rotation: 4,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
        delay: 2
    });

    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Animate form submission
            gsap.to(this, {
                duration: 0.3,
                scale: 0.95,
                ease: 'power2.out',
                onComplete: function() {
                    gsap.to(contactForm, {
                        duration: 0.3,
                        scale: 1,
                        ease: 'power2.out'
                    });
                    
                    // Show success message (replace with actual form handling)
                    alert('Thank you for your interest! We will contact you soon for your free demo class.');
                }
            });
        });
    }

    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        ScrollTrigger.create({
            trigger: stat,
            start: 'top 80%',
            onEnter: function() {
                const target = stat.textContent;
                const isPercentage = target.includes('%');
                const isPlus = target.includes('+');
                const numValue = parseInt(target.replace(/[^\d]/g, ''));
                
                gsap.from({ value: 0 }, {
                    duration: 2,
                    value: numValue,
                    ease: 'power2.out',
                    onUpdate: function() {
                        const current = Math.floor(this.targets()[0].value);
                        if (isPercentage) {
                            stat.textContent = current + '%';
                        } else if (isPlus) {
                            stat.textContent = current + '+';
                        } else {
                            stat.textContent = current;
                        }
                    }
                });
            }
        });
    });
}

// Initialize Scroll Progress Indicator
function initializeScrollProgress() {
    // Create scroll progress element
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    // Update progress on scroll
    ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: function(self) {
            const progress = self.progress * 100;
            gsap.to(progressBar, {
                duration: 0.1,
                width: progress + '%',
                ease: 'none'
            });
        }
    });
}

// Initialize Navbar Behavior
function initializeNavbar() {
    const navbar = document.querySelector('.navbar');
    
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {
            className: 'scrolled',
            targets: navbar
        }
    });

    // Add scrolled class styles
    const style = document.createElement('style');
    style.textContent = `
        .navbar.scrolled {
            background: rgba(10, 10, 10, 0.98);
            backdrop-filter: blur(20px);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
    `;
    document.head.appendChild(style);
}

// Parallax effect for hero background
ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true,
    onUpdate: function(self) {
        const progress = self.progress;
        gsap.to('.hero-bg', {
            duration: 0.1,
            y: progress * 100,
            ease: 'none'
        });
    }
});

// 3D tilt effect for cards
function initializeTiltEffect() {
    const cards = document.querySelectorAll('.reason-card, .skill-card, .trainer-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / centerY * -10;
            const rotateY = (x - centerX) / centerX * 10;
            
            gsap.to(this, {
                duration: 0.3,
                rotationX: rotateX,
                rotationY: rotateY,
                transformPerspective: 1000,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.5,
                rotationX: 0,
                rotationY: 0,
                ease: 'power2.out'
            });
        });
    });
}

// Initialize tilt effect
initializeTiltEffect();

// Magnetic effect for buttons
function initializeMagneticEffect() {
    const buttons = document.querySelectorAll('.btn-primary');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(this, {
                duration: 0.3,
                x: x * 0.3,
                y: y * 0.3,
                ease: 'power2.out'
            });
        });
        
        btn.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.5,
                x: 0,
                y: 0,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });
}

// Initialize magnetic effect
initializeMagneticEffect();

// Refresh ScrollTrigger on window resize
window.addEventListener('resize', function() {
    ScrollTrigger.refresh();
});

// Initialize Lucide icons
lucide.createIcons();