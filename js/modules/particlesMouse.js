export function initializeParticlesMouse() {
    const canvas = document.createElement('canvas');
    canvas.className = 'particles-canvas';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let lastTime = performance.now();
    let lastPointer = null;
    const particles = [];
    const maxParticles = 400;

    function getColors() {
        const styles = getComputedStyle(document.documentElement);
        const c1 = styles.getPropertyValue('--accent').trim();
        const c2 = styles.getPropertyValue('--accent-2').trim();
        const c3 = styles.getPropertyValue('--accent-3').trim();
        return [c1, c2, c3].filter(Boolean);
    }
    const colors = getColors();

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    function spawn(x, y, dx, dy) {
        const speed = Math.sqrt(dx * dx + dy * dy);
        const count = Math.max(2, Math.min(18, Math.floor(speed * 0.15)));
        for (let i = 0; i < count; i++) {
            const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.8;
            const v = 60 + Math.random() * 140;
            const size = 2 + Math.random() * 3;
            const life = 700 + Math.random() * 600;
            const colorIndex = Math.floor(Math.random() * colors.length);
            const p = {
                x,
                y,
                vx: Math.cos(angle) * v,
                vy: Math.sin(angle) * v,
                size,
                life,
                remaining: life,
                colorIndex
            };
            particles.push(p);
            if (particles.length > maxParticles) particles.shift();
        }
    }

    function update(dt) {
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.remaining -= dt;
            if (p.remaining <= 0) {
                particles.splice(i, 1);
                continue;
            }
            const drag = 0.92;
            p.vx *= drag;
            p.vy *= drag;
            p.x += p.vx * (dt / 1000);
            p.y += p.vy * (dt / 1000);
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const alpha = Math.max(0, p.remaining / p.life);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = colors[p.colorIndex] || '#a855f7';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function loop(now) {
        const dt = now - lastTime;
        lastTime = now;
        update(dt);
        draw();
        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    function onMove(e) {
        const x = e.clientX;
        const y = e.clientY;
        if (lastPointer) {
            const dx = x - lastPointer.x;
            const dy = y - lastPointer.y;
            spawn(x, y, dx, dy);
        }
        lastPointer = { x, y };
    }

    function onLeave() {
        lastPointer = null;
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('touchmove', (e) => {
        const t = e.touches[0];
        if (!t) return;
        onMove({ clientX: t.clientX, clientY: t.clientY });
    }, { passive: true });
    window.addEventListener('touchend', onLeave, { passive: true });
}

