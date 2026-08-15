document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.setAttribute('aria-expanded', 'false');

        // Open and close the menu
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            const isMenuOpen = navLinks.classList.contains('active');

            hamburger.setAttribute('aria-expanded', isMenuOpen);
            hamburger.innerHTML = isMenuOpen ? '&times;' : '&#9776;';
        });

        // Close the menu after clicking a link
        const mobileNavItems = navLinks.querySelectorAll('a');

        mobileNavItems.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                hamburger.innerHTML = '&#9776;';
            });
        });
    }

    // Set active link in nav
    const currentPage = window.location.pathname.split("/").pop();
    const navItems = document.querySelectorAll('.nav-links a');

    navItems.forEach(link => {
        if (
            link.getAttribute('href') === currentPage ||
            (currentPage === '' && link.getAttribute('href') === 'index.html')
        ) {
            link.style.color = 'var(--bliss-pink)';
        }
    });
});
