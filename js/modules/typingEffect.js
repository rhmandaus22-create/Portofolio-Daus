import { randomDelay } from './utility.js';

export function initializeTypingEffect() {
    const text = "Designator Graphicus et Fabricator Telae Tirunculus cum Fundamentis Validis in Officina Microsoft.";
    const target = document.getElementById('typing-text');
    
    if (!target) return; // Exit if element not found

    // Clear existing content and add cursor
    target.innerHTML = '';
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    cursor.innerHTML = '|';
    target.appendChild(cursor);
    
    let i = 0;
    let typeSpeed = 35;
    
    const glitchChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';
    
    function typeWriter() {
        const currentText = text.substring(0, i);
        
        // Efek glitch saat mengetik
        if (Math.random() > 0.95 && i < text.length) {
            const glitch = glitchChars[Math.floor(Math.random() * glitchChars.length)];
            target.innerHTML = currentText + glitch + '<span class="cursor">|</span>';
            setTimeout(() => {
                target.innerHTML = currentText + '<span class="cursor">|</span>';
            }, 50);
        } else {
            target.innerHTML = currentText + '<span class="cursor">|</span>';
        }
        
        // Variasi kecepatan mengetik (realistis)
        if (text.charAt(i) === ' ' || text.charAt(i) === '.') {
            typeSpeed = randomDelay(80, 150); // Jeda lebih lama di spasi/titik
        } else {
            typeSpeed = randomDelay(25, 60); // Kecepatan normal
        }
        
        if (i < text.length) {
            i++;
            setTimeout(typeWriter, typeSpeed);
        } else {
            // Pause di akhir, lalu mulai efek "caret" berkedip
            setTimeout(() => {
                const finalCursor = target.querySelector('.cursor');
                if (finalCursor) finalCursor.style.animation = 'blink 1s infinite';
            }, 1000);
        }
    }
    
    // Mulai dengan delay
    setTimeout(typeWriter, 800);
}
