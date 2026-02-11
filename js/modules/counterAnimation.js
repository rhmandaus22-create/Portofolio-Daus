import { easeOutExpo } from './utility.js';

export function initializeCounterAnimation() {
    const counters = document.querySelectorAll('.counter');
    
    const animateCounter = (element, target, duration = 2000) => {
        const startTime = performance.now();
        const startValue = 0;
        
        const scrambleDuration = 800;
        const scrambleStart = performance.now();
        
        function scramble() {
            const elapsed = performance.now() - scrambleStart;
            if (elapsed < scrambleDuration) {
                const randomNum = Math.floor(Math.random() * target * 1.5);
                element.innerText = randomNum.toLocaleString() + "+";
                requestAnimationFrame(scramble);
            } else {
                requestAnimationFrame(updateCounter);
            }
        }
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime - scrambleDuration;
            if (elapsed < 0) {
                requestAnimationFrame(updateCounter);
                return;
            }
            
            const progress = Math.min(elapsed / (duration - scrambleDuration), 1);
            const easedProgress = easeOutExpo(progress);
            const current = Math.floor(startValue + (target - startValue) * easedProgress);
            
            element.innerText = current.toLocaleString() + "+";
            
            if (progress > 0.8) {
                element.style.transform = `scale(${1 + (1 - progress) * 0.2})`;
                element.style.color = 'var(--accent)';
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.innerText = target.toLocaleString() + "+";
                element.style.transform = 'scale(1)';
                
                element.style.textShadow = '0 0 30px var(--accent)';
                setTimeout(() => {
                    element.style.textShadow = 'none';
                    element.style.color = '';
                }, 1000);
            }
        }
        
        // Only run scramble if target is a valid number
        if (!isNaN(target)) {
            scramble();
        } else {
            element.innerText = target.toLocaleString() + "+"; // Fallback if data-target is invalid
        }
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const targetNum = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, targetNum);
            }
        });
    }, { threshold: 0.5, rootMargin: '0px 0px -50px 0px' });
    
    counters.forEach(c => counterObserver.observe(c));
}
