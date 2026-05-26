window.onscroll = function() {
    const navbar = document.getElementById('navbar');
    
    // Change style after 50px of scrolling
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
};

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-links li a');
const toggle = document.getElementById('nav-toggle');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        toggle.checked = false;
    });
});