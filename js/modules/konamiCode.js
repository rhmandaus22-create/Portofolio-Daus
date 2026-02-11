export function initializeKonamiCode() {
    let konamiCode = [];
    const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-konamiPattern.length); // Keep only the last 'konamiPattern.length' keys
        
        if (konamiCode.join(',') === konamiPattern.join(',')) {
            document.body.style.filter = 'hue-rotate(180deg) saturate(2)';
            setTimeout(() => {
                document.body.style.filter = '';
                alert('🎉 Cheat code activated! You found the secret!');
            }, 3000);
            konamiCode = []; // Reset konami code after activation
        }
    });
}
