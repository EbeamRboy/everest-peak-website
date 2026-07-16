document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            // Toggle hamburger icon animation if active
            const paths = mobileMenuBtn.querySelectorAll('path');
            if (mobileMenu.classList.contains('hidden')) {
                // Closed state icon (Menu)
                paths[0].setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
            } else {
                // Open state icon (X)
                paths[0].setAttribute('d', 'M6 18L18 6M6 6l12 12');
            }
        });
    }

    // 2. Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. Counter Animation for Stats
    const statsSection = document.getElementById('stats-section');
    const counters = document.querySelectorAll('.counter-val');

    if (statsSection && counters.length > 0) {
        let animated = false;

        const animateCounters = () => {
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'), 10);
                const suffix = counter.getAttribute('data-suffix') || '';
                const duration = 2000; // Animation duration in ms
                const stepTime = Math.max(Math.floor(duration / target), 15);
                let current = 0;

                const timer = setInterval(() => {
                    current += Math.ceil(target / (duration / stepTime));
                    if (current >= target) {
                        counter.textContent = target + suffix;
                        clearInterval(timer);
                    } else {
                        counter.textContent = current + suffix;
                    }
                }, stepTime);
            });
        };

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateCounters();
                    animated = true;
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        counterObserver.observe(statsSection);
    }

    // 4. Contact Form Submission (Demo Mockup)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            
            // Highlight validation
            if (!name || !email) return;

            // Show a beautiful modern Success Toast
            const toast = document.createElement('div');
            toast.className = 'fixed bottom-5 right-5 bg-emerald-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-3 transform translate-y-10 opacity-0 transition-all duration-500 z-50';
            toast.innerHTML = `
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div>
                    <h4 class="font-bold font-display">Submission Successful!</h4>
                    <p class="text-xs text-emerald-100">Thank you, ${name}. We will get back to you shortly.</p>
                </div>
            `;
            document.body.appendChild(toast);

            // Trigger animation
            setTimeout(() => {
                toast.classList.remove('translate-y-10', 'opacity-0');
            }, 100);

            // Reset Form
            contactForm.reset();

            // Remove Toast after 5 seconds
            setTimeout(() => {
                toast.classList.add('translate-y-10', 'opacity-0');
                setTimeout(() => {
                    toast.remove();
                }, 500);
            }, 5000);
        });
    }

    // 5. Active Link Highlighting based on current pathname
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Simple matching logic for static pages
        if (currentPath.includes(href) && href !== 'index.html' && href !== './') {
            link.classList.add('text-secondary', 'font-semibold');
            link.classList.remove('text-slate-600');
        } else if ((currentPath.endsWith('/') || currentPath.endsWith('index.html')) && (href === 'index.html' || href === './')) {
            link.classList.add('text-secondary', 'font-semibold');
            link.classList.remove('text-slate-600');
        }
    });
});
