
document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const toggleIcon = document.getElementById('toggleIcon');
    const navbar = document.getElementById('navbar');

    // 1. Toggle Mobile Menu
    mobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = mobileMenu.classList.contains('hidden');

        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('flex');
            toggleIcon.textContent = '✕'; // Change burger to X
        } else {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
            toggleIcon.textContent = '☰';
        }
    });

    // 2. Close menu when clicking a link
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
            toggleIcon.textContent = '☰';
        });
    });

    // 3. Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
            mobileMenu.classList.add('hidden');
            toggleIcon.textContent = '☰';
        }
    });

    // 4. Scroll Effect (Darken navbar on scroll)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.replace('bg-zinc-950/20', 'bg-zinc-950/90');
        } else {
            navbar.classList.replace('bg-zinc-950/90', 'bg-zinc-950/20');
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // Close mobile menu if open
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        }
    });
});



