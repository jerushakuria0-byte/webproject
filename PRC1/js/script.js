// Futuristic Digital Hub Interactivity

document.addEventListener('DOMContentLoaded', function() {
    // Neon effect on navigation
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('mouseover', () => {
            link.style.boxShadow = '0 0 20px #00fff7, 0 0 40px #0ff';
        });
        link.addEventListener('mouseout', () => {
            link.style.boxShadow = '0 0 8px #00fff7';
        });
    });

    // Scroll to section smoothly
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
