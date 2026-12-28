'use strict';

const menuButton = document.querySelector('.hamburger');
const menu = document.getElementById('mainNavigation');

function setMenuOpen(open) {
    menu.classList.toggle('active', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Zatvori meni' : 'Otvori meni');
}

menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuButton.focus();
    }
});

window.matchMedia('(min-width: 769px)').addEventListener('change', event => {
    if (event.matches) setMenuOpen(false);
});

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', event => {
    event.preventDefault();
    document.getElementById('formStatus').textContent =
        'Obrazac je uspešno proveren. Ovo je demo, poruka nije poslata.';
});
