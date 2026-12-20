/*!
 * DebTech Development (Ondernemingsnr. 1044.806.103)
 * Copyright (c) 2026 DebTech Development. Alle rechten voorbehouden.
 * Gebruik uitsluitend conform de bijgeleverde LICENSE.
 */

/**
 * TUV-Framework Main Script
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Automatisch huidig jaartal in footer
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Mobiel menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Sluit menu automatisch na klikken op een link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
});
