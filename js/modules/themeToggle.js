export function initializeThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    if (!themeBtn || !body) return; // Exit if elements not found

    // Check saved preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !systemDark)) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else {
        body.classList.add('dark-theme'); // Ensure dark theme is default if no preference or system dark
    }
    
    themeBtn.addEventListener('click', () => {
        // Efek ripple
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: 100px;
            height: 100px;
            background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            transform: scale(0);
            animation: rippleEffect 0.6s ease-out;
            top: 50%;
            left: 50%;
            margin-top: -50px;
            margin-left: -50px;
        `;
        themeBtn.style.position = 'relative';
        themeBtn.style.overflow = 'hidden';
        themeBtn.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
        
        // Toggle theme dengan transisi
        body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
        
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        }
        
        // Update icon dengan animasi rotate
        const icons = themeBtn.querySelectorAll('i');
        icons.forEach(icon => {
            icon.style.transition = 'transform 0.5s ease, opacity 0.3s';
            icon.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                icon.style.transform = 'rotate(0)';
            }, 500);
        });
    });
}
