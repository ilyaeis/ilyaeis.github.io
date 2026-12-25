// Lazy load: the head viewer (head.js), when its box is in the viewport.

// The head: after load, when idle (or 1.5 s at most) and in view; the poster
// until then. The caption hint says what state the head is in.
// The switch (splat or mesh) shows once the head starts to load. A press
// before the viewer is up is kept and applied when it is. ?head=mesh starts
// with the mesh (for screenshots).
const me = document.getElementById('me-stage');
const hint = t => { const h = document.querySelector('.me-hint'); if (h) h.textContent = t; };
const LABEL = { splat: "Ilja's head as a 3D Gaussian splat. Drag to turn it.", mesh: "Ilja's head as a 3D mesh. Drag to turn it." };
if (me && window.WebGLRenderingContext) {
    const sw = document.querySelector('.me-switch');
    const buttons = sw ? [...sw.querySelectorAll('button[data-mode]')] : [];
    let viewer = null, want = new URLSearchParams(location.search).get('head') === 'mesh' ? 'mesh' : 'splat';
    let live = false;
    const show = () => {
        for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.mode === want));
        me.setAttribute('aria-label', LABEL[want]);
        if (!viewer) return;
        const mode = want, busy = mode === 'mesh' && buttons.find(b => b.dataset.mode === mode);
        if (busy) busy.setAttribute('aria-busy', 'true');
        if (live && mode === 'mesh') hint(' Loading…');
        viewer.setMode(mode)
            .then(() => { if (live && want === mode) hint(' Drag to turn.'); })
            .catch(err => {
                console.error('head: mesh failed', err);
                if (want === mode) { want = 'splat'; show(); }
            })
            .finally(() => { if (busy) busy.removeAttribute('aria-busy'); });
    };
    for (const b of buttons) b.addEventListener('click', () => { if (want !== b.dataset.mode) { want = b.dataset.mode; show(); } });

    const io = new IntersectionObserver(entries => {
        if (!entries.some(e => e.isIntersecting)) return;
        io.disconnect();
        hint(' Loading 3D…');
        if (sw) sw.hidden = false;
        show();
        import('./head.js?v=6').then(m => m.mountHead(me, { onLive: () => { live = true; hint(' Drag to turn.'); } }))
            .then(v => { viewer = v; if (want !== 'splat') show(); })
            .catch(err => { hint(''); if (sw) sw.hidden = true; console.error('head: load failed', err); });
    });
    const watch = () => io.observe(me);
    const go = () => window.requestIdleCallback ? requestIdleCallback(watch, { timeout: 1500 }) : setTimeout(watch, 100);
    if (document.readyState === 'complete') go();
    else addEventListener('load', go, { once: true });
}
