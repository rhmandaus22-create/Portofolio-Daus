import { initializeTypingEffect } from './modules/typingEffect.js';
import { initializeCounterAnimation } from './modules/counterAnimation.js';
import { initializeThemeToggle } from './modules/themeToggle.js';
import { initializeProjectFilter } from './modules/projectFilter.js';
import { initializeEffects } from './modules/effects.js';
import { initializeKonamiCode } from './modules/konamiCode.js';
import { initializeAvatarPhoto } from './modules/avatarPhoto.js';
import { initializeParticlesMouse } from './modules/particlesMouse.js';
import { initializeRainEffect } from './modules/rainEffect.js';

document.addEventListener('DOMContentLoaded', () => {
    initializeAvatarPhoto();
    initializeParticlesMouse();
    initializeRainEffect();
    initializeTypingEffect();
    initializeCounterAnimation();
    initializeThemeToggle();
    initializeProjectFilter();
    initializeEffects();
    initializeKonamiCode();

    // No skill bar animation in original HTML, so removed related code.
    // CSS for blink, rippleEffect, fadeIn from original script.js:
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rippleEffect {
            to { transform: scale(4); opacity: 0; }
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);

    const navLinks = document.querySelectorAll('.top-nav .nav-link');
    const sections = [];
    navLinks.forEach(link => {
        const id = link.getAttribute('href');
        const sec = document.querySelector(id);
        if (sec) sections.push({ id, el: sec });
        link.addEventListener('click', () => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    if (sections.length) {
        const setActive = (id) => {
            navLinks.forEach(l => {
                l.classList.toggle('active', l.getAttribute('href') === id);
            });
        };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActive('#' + entry.target.id);
                }
            });
        }, { threshold: 0.6, rootMargin: '0px 0px -20% 0px' });
        sections.forEach(s => observer.observe(s.el));
    }
});
