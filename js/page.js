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

// Windows: before and after take turns until the visitor picks one.
const ab = document.getElementById('ab');
if (ab) {
    const buttons = [...document.querySelectorAll('#ab-switch button')];
    const set = mode => {
        ab.classList.toggle('after', mode === 'after');
        for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
    };
    const timer = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0
        : setInterval(() => set(ab.classList.contains('after') ? 'before' : 'after'), 2000);
    for (const b of buttons) b.addEventListener('click', () => { clearInterval(timer); set(b.dataset.mode); });
}

// The research tree: point at a branch, or pick it, and the line below says what
// that research was about. A second tap on it, or a tap beside the tree, clears it.
const tree = document.getElementById('tree');
if (tree) {
    const img = tree.querySelector('img'), buttons = [...tree.querySelectorAll('[data-pick]')];
    fetch(img.getAttribute('src')).then(r => r.ok ? r.text() : Promise.reject(r.status)).then(text => {
        const svg = document.importNode(new DOMParser().parseFromString(text, 'image/svg+xml').documentElement, true);
        const branches = [...svg.querySelectorAll('[data-branch]')];
        let picked = '';
        const show = key => {
            svg.classList.toggle('picked', !!key);
            for (const g of branches) g.classList.toggle('on', g.dataset.branch === key);
            for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.pick === key));
            for (const p of tree.querySelectorAll('[data-about]')) p.classList.toggle('on', p.dataset.about === key);
        };
        const pick = key => { picked = picked === key ? '' : key; show(picked); };
        const wire = (el, key) => {
            el.addEventListener('click', e => { e.stopPropagation(); pick(key); });
            el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(key); });
            el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(picked); });
        };
        for (const g of branches) wire(g, g.dataset.branch);
        for (const b of buttons) wire(b, b.dataset.pick);
        svg.addEventListener('click', () => { picked = ''; show(''); });
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', img.alt);
        img.replaceWith(svg);
        tree.classList.add('live');
        show('');
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        svg.classList.add('wait');              // it grows once, when it comes into view
        const io = new IntersectionObserver(entries => {
            if (!entries.some(e => e.isIntersecting)) return;
            io.disconnect();
            svg.classList.replace('wait', 'grow');
            svg.addEventListener('transitionend', e => { if (e.target === svg) svg.classList.remove('grow'); });
        }, { threshold: 0.3 });
        io.observe(svg.parentNode);         // not the svg: the clip hides it from the observer
    }).catch(err => console.error('tree: load failed', err));
}

// The looped drone drawing.
const plan = document.getElementById('loop-plan');
if (plan) import('./loop.js?v=1').then(m => m.mountLoop(plan, document.getElementById('loop-view')));

// Copies a request that the visitor can paste into any AI chat.
const ask = document.getElementById('ask');
if (ask) ask.addEventListener('click', () => navigator.clipboard.writeText(ask.dataset.copy)
    .then(() => { ask.textContent = 'Copied, paste it into a chat'; })
    .catch(() => { prompt('Copy this:', ask.dataset.copy); }));
