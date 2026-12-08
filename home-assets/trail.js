/* Mouse trail: clover shapes in random teal / turquoise / aqua / lime / navy.
   Include with <script src="home-assets/trail.js" defer></script> */
(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const COLOURS = [
        '#008080', '#00a3a3',             // teal
        '#40e0d0', '#2fd3c0',             // turquoise
        '#00ffff', '#7ffcff',             // aqua
        '#32cd32', '#9cff57',             // lime green
        '#1a2a9c', '#2b3fd1'              // navy (lifted a touch so it shows on the dark background)
    ];

    const SHAPE = 'M165.738 37.9636V95.5636L183.377 67.2738L197.869 27.9144L277.869 0L305.082 19.8193L314.262 69.6465L289.042 133.989L197.869 145.8L284.849 152.134L314.262 172.964L320 200.127L305.082 227.291L277.869 243.818L211.967 233.018L169.836 202.582L180.656 250.364V261H154.262L165.738 243.818L159.18 200.127L134.426 243.818L75.9016 261H32.9508L0 209.945L32.9508 163.964L113.77 130.091H82.459L27.2131 119.455L23.1148 81.4909L27.2131 37.9636L54.4262 11.6182H113.77L165.738 37.9636Z';

    const style = document.createElement('style');
    style.textContent = `
        /* hide the normal mouse pointer everywhere (mouse / trackpad only) */
        @media (pointer: fine) {
            html, html * { cursor: none !important; }
        }
        .trail {
            position: fixed;
            left: 0;
            top: 0;
            pointer-events: none;
            z-index: 50;
            will-change: transform, opacity;
        }
        .trail svg { display: block; width: 100%; height: 100%; }
    `;
    document.head.appendChild(style);

    const rand = (a, b) => a + Math.random() * (b - a);
    const MIN_GAP = 28;   // px the mouse must travel before the next clover
    let lastX = -1e4, lastY = -1e4;

    function spawn(x, y) {
        const size = rand(22, 40);
        const el = document.createElement('div');
        el.className = 'trail';
        el.style.width = size + 'px';
        el.style.height = size * 261 / 320 + 'px';
        el.innerHTML = `<svg viewBox="0 0 320 261" aria-hidden="true"><path d="${SHAPE}" fill="${COLOURS[Math.floor(Math.random() * COLOURS.length)]}"/></svg>`;
        document.body.appendChild(el);

        const rot = rand(-180, 180);
        const spin = rand(-90, 90);
        const dx = rand(-24, 24), dy = rand(10, 40);   // drift and fall a little
        const at = (tx, ty, s, r) =>
            `translate(${tx - size / 2}px, ${ty - size / 2}px) rotate(${r}deg) scale(${s})`;

        el.animate([
            { transform: at(x, y, 0.4, rot), opacity: 1 },
            { transform: at(x, y, 1, rot + spin * 0.2), opacity: 1, offset: 0.15 },
            { transform: at(x + dx, y + dy, 0.2, rot + spin), opacity: 0 }
        ], { duration: rand(900, 1400), easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'forwards' })
            .onfinish = () => el.remove();
    }

    addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < MIN_GAP) return;
        lastX = e.clientX;
        lastY = e.clientY;
        spawn(e.clientX, e.clientY);
    }, { passive: true });
})();
