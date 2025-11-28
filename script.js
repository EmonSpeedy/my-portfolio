document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('bg-bg/95', 'backdrop-blur-xl', 'border-white/10', 'py-4', 'shadow-lg');
                navbar.classList.remove('py-6');
            } else {
                navbar.classList.remove('bg-bg/95', 'backdrop-blur-xl', 'border-white/10', 'py-4', 'shadow-lg');
                navbar.classList.add('py-6');
            }
        });
    }

    const menuButton = document.getElementById('menuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');

    if (menuButton && mobileMenu && menuIcon) {
        menuButton.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('flex'); 

            if (isHidden) {
                menuIcon.setAttribute('data-lucide', 'x'); 
            } else {
                menuIcon.setAttribute('data-lucide', 'menu'); 
            }
            
            lucide.createIcons();
        });

        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex');
                
                menuIcon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }
    
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    if (contactForm && successMessage) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitButton = contactForm.querySelector('button[type="submit"]');

            submitButton.innerHTML = '<i data-lucide="loader-circle" class="w-4 h-4 animate-spin"></i> Sending...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                submitButton.innerHTML = '<span>Send Message</span> <i data-lucide="send" class="w-4 h-4"></i>';
                submitButton.disabled = false;
                
                successMessage.classList.remove('hidden');
                contactForm.reset();
                lucide.createIcons();
            }, 1500); 
        });
    }

    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }
});
