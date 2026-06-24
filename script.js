/* ============================================================
   Hanae El Aroussi — Portfolio
   Scripts : Navigation, animations, formulaire, scroll
   ============================================================ */

(function () {
    'use strict';

    /* ---------- Header scroll effect ---------- */
    const header = document.getElementById('header');
    const scrollTopBtn = document.getElementById('scroll-top');

    function handleScroll() {
        const scrollY = window.scrollY;

        if (scrollY >= 80) {
            header.classList.add('scroll-header');
        } else {
            header.classList.remove('scroll-header');
        }

        if (scrollY >= 400) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }

        activateNavLink();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });

    /* ---------- Mobile menu ---------- */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');

    function closeMenu() {
        navMenu.classList.remove('show');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show');
            navToggle.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('show') ? 'hidden' : '';
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('show')
            && !navMenu.contains(e.target)
            && !navToggle.contains(e.target)) {
            closeMenu();
        }
    });

    /* ---------- Active nav link on scroll ---------- */
    const sections = document.querySelectorAll('section[id]');

    function activateNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href*="${sectionId}"]`);

            if (!link) return;

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active-link'));
                link.classList.add('active-link');
            }
        });
    }

    /* ---------- Reveal on scroll ---------- */
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('active'));
    }

    /* ---------- Skill progress bars animation ---------- */
    const skillSection = document.querySelector('.skills');
    const skillBars = document.querySelectorAll('.skill-progress');
    let skillsAnimated = false;

    if (skillSection && skillBars.length) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !skillsAnimated) {
                    skillsAnimated = true;
                    skillBars.forEach(bar => {
                        const progress = bar.getAttribute('data-progress');
                        setTimeout(() => {
                            bar.style.width = progress + '%';
                        }, 100);
                    });
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.25 });

        skillsObserver.observe(skillSection);
    }

    /* ---------- Typed text effect ---------- */
    const typedEl = document.getElementById('typed');
    if (typedEl) {
        const phrases = [
            'Développeuse Full Stack',
            'Java & Spring Boot',
            'JavaScript & Web moderne',
            'UI/UX soignée'
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 80;

        function typeLoop() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 40;
            } else {
                typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 80;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typingSpeed = 1800;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingSpeed = 400;
            }

            setTimeout(typeLoop, typingSpeed);
        }

        typeLoop();
    }

    /* ---------- Contact form ---------- */
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');

    function showError(fieldId, message) {
        const errorEl = document.getElementById('error-' + fieldId);
        if (errorEl) errorEl.textContent = message;
    }

    function clearErrors() {
        document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            clearErrors();
            formSuccess.classList.remove('show');

            const name = contactForm.name.value.trim();
            const email = contactForm.email.value.trim();
            const subject = contactForm.subject.value.trim();
            const message = contactForm.message.value.trim();

            let isValid = true;

            if (name.length < 2) {
                showError('name', 'Veuillez entrer votre nom (min. 2 caractères).');
                isValid = false;
            }

            if (!isValidEmail(email)) {
                showError('email', 'Veuillez entrer un email valide.');
                isValid = false;
            }

            if (subject.length < 3) {
                showError('subject', 'Veuillez préciser le sujet (min. 3 caractères).');
                isValid = false;
            }

            if (message.length < 10) {
                showError('message', 'Votre message doit contenir au moins 10 caractères.');
                isValid = false;
            }

            if (isValid) {
                formSuccess.classList.add('show');
                contactForm.reset();
                setTimeout(() => formSuccess.classList.remove('show'), 6000);
            }
        });
    }

    /* ---------- Current year ---------- */
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Initial call ---------- */
    handleScroll();

})();
