export function initializeRainEffect() {
    const canvas = document.createElement('canvas');
    canvas.className = 'rain-canvas';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let last = performance.now();
    const drops = [];
    const splashes = [];
    const isMobile = window.matchMedia('(pointer: coarse)').matches;
    const dropCount = isMobile ? 180 : 360;

    function colors() {
        const s = getComputedStyle(document.documentElement);
        return [
            s.getPropertyValue('--accent').trim() || '#a855f7',
            s.getPropertyValue('--accent-2').trim() || '#6366f1',
            s.getPropertyValue('--accent-3').trim() || '#22d3ee'
        ];
    }
    const palette = colors();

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

    function spawnDrop() {
        return {
            x: Math.random() * width,
            y: Math.random() * -height,
            len: 10 + Math.random() * 18,
            speed: 900 + Math.random() * 700,
            drift: -40 + Math.random() * 80,
            color: palette[Math.floor(Math.random() * palette.length)],
            width: 1 + Math.random() * 1.2
        };
    }
    for (let i = 0; i < dropCount; i++) drops.push(spawnDrop());

    function addSplash(x, y, color) {
        splashes.push({
            x, y,
            r: 2,
            max: 6 + Math.random() * 6,
            life: 300,
            remain: 300,
            color
        });
    }

    function update(dt) {
        for (let i = 0; i < drops.length; i++) {
            const d = drops[i];
            d.y += d.speed * (dt / 1000);
            d.x += d.drift * (dt / 1000);
            if (d.y - d.len > height) {
                addSplash(d.x, height - 4, d.color);
                drops[i] = spawnDrop();
                drops[i].x = Math.random() * width;
                drops[i].y = -Math.random() * 50;
            }
            if (d.x < -20) d.x = width + 20;
            if (d.x > width + 20) d.x = -20;
        }
        for (let i = splashes.length - 1; i >= 0; i--) {
            const s = splashes[i];
            s.remain -= dt;
            if (s.remain <= 0) {
                splashes.splice(i, 1);
            } else {
                s.r = s.r + (s.max - s.r) * 0.15;
            }
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < drops.length; i++) {
            const d = drops[i];
            ctx.strokeStyle = d.color;
            ctx.lineWidth = d.width;
            ctx.globalAlpha = 0.45;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d.x, d.y + d.len);
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
        for (let i = 0; i < splashes.length; i++) {
            const s = splashes[i];
            const a = Math.max(0, s.remain / s.life);
            ctx.globalAlpha = a * 0.5;
            ctx.strokeStyle = s.color;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
    }

    function loop(now) {
        const dt = now - last;
        last = now;
        update(dt);
        draw();
        requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
}
