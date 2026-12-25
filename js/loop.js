// The looped drone, drawn as lines: the plan of a made-up room (left) and what
// the drone sees (right). Shows the idea only: good views, two of them picked,
// joined into one closed flight. Metres; x right, y down on the plan, z up.
// A click pauses. Reduced motion: one still frame.

const W = 10, D = 6, H = 2.7;                      // the room
const boxes = [                                    // x, y, width, depth, z from, z to
    [2.2, 2.55, 1, 0.9, 0.3, 0.4],                 // coffee table
    [0.1, 1.8, 0.9, 2.4, 0, 0.42], [0.1, 1.8, 0.25, 2.4, 0.42, 0.85],     // sofa
    [1.7, 0.1, 2, 0.4, 0, 0.5], [2, 0.1, 1.4, 0.06, 0.8, 1.6],            // tv
    [6.65, 2.6, 1.3, 0.8, 0.68, 0.75],             // dining table
    [6.75, 2.05, 0.4, 0.4, 0, 0.46], [7.45, 2.05, 0.4, 0.4, 0, 0.46],
    [6.75, 3.55, 0.4, 0.4, 0, 0.46], [7.45, 3.55, 0.4, 0.4, 0, 0.46],     // chairs
    [7.1, 2.8, 0.4, 0.4, 1.9, 2.15],               // lamp
    [9.3, 1, 0.6, 4, 0, 0.92], [9.55, 1, 0.35, 4, 1.55, 2.25],            // kitchen
    [0.2, 5.3, 0.5, 0.5, 0, 1.1], [4.3, 5.55, 1.2, 0.35, 0, 1.9],         // plant stand, shelf
];
const openings = [                                 // wall, from, to, z from, z to
    ['back', 4.6, 8, 0.4, 2.2], ['front', 1.2, 3.6, 0.4, 2.2], ['front', 6.6, 7.5, 0, 2.1], ['left', 2.2, 3.8, 1.3, 2.1],
];

// the flight: two arcs round the tables, joined by lines that cross in the middle
const C = [W / 2, D / 2], d = 2.3, r = 1.5, N = 720;
const path = (() => {
    const a = Math.acos(r / d), pts = [];
    const arc = (cx, from, to) => { for (let i = 0; i <= 60; i++) { const t = from + (to - from) * i / 60; pts.push([cx + r * Math.cos(t), C[1] + r * Math.sin(t)]); } };
    arc(C[0] + d, Math.PI + a, 3 * Math.PI - a);
    arc(C[0] - d, -a, a - 2 * Math.PI);
    pts.push(pts[0]);
    const len = [0];                               // even steps along the line
    for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    let out = [], k = 0;
    for (let i = 0; i < N; i++) {
        const s = len.at(-1) * i / N;
        while (len[k + 1] < s) k++;
        const t = (s - len[k]) / (len[k + 1] - len[k] || 1);
        out.push([pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t]);
    }
    for (let n = 0; n < 60; n++) out = out.map((p, i) => [0, 1].map(j => (out.at(i - 6)[j] + 2 * p[j] + out[(i + 6) % N][j]) / 4));
    const mid = out.reduce((m, p, i) => Math.hypot(p[0] - C[0], p[1] - C[1]) < Math.hypot(out[m][0] - C[0], out[m][1] - C[1]) ? i : m, 0);
    return [...out.slice(mid), ...out.slice(0, mid)];          // the lap starts at the crossing
})();
const at = i => path[((Math.round(i) % N) + N) % N];
// the drone looks across the loop, at a point of the flight further on
const heading = i => { const a = at(i), b = at(i + N * 0.17); return Math.atan2(b[1] - a[1], b[0] - a[0]); };

// other views that the search looks at and drops
const views = [[1.9, 1.7, 1.1, 0.2], [4.6, 1.6, 1.2, 1], [8.2, 1.8, 1.1, 2.4], [2.2, 4.5, 1.1, 4.2], [5, 4.3, 1.2, 4.6], [8, 4.4, 1, 3.6], [5.2, 3, 0.9, 2.8], [4.2, 2.8, 0.9, 5.8]];

const clamp = x => Math.max(0, Math.min(1, x));
const T = { views: 2.2, pick: 3.4, join: 5.6, lap: 14 };   // seconds

export function mountLoop(plan, view) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let fg, bg, on = false, paused = false, t = still ? T.join + 3.1 : 0, last = 0;
    const colours = () => { const s = getComputedStyle(document.documentElement); fg = s.getPropertyValue('--fg').trim(); bg = s.getPropertyValue('--bg').trim(); };
    const ctx = c => {
        const k = Math.min(devicePixelRatio, 3), w = c.clientWidth, h = c.clientHeight;
        if (c.width !== Math.round(w * k) || c.height !== Math.round(h * k)) { c.width = Math.round(w * k); c.height = Math.round(h * k); }
        const g = c.getContext('2d');
        g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);
        g.strokeStyle = g.fillStyle = fg; g.lineJoin = g.lineCap = 'round';
        return [g, w, h];
    };

    function drawPlan() {
        const [g, w, h] = ctx(plan), s = Math.min((w - 6) / W, (h - 6) / D), ox = (w - W * s) / 2, oy = (h - D * s) / 2;
        const X = x => ox + x * s, Y = y => oy + y * s;
        const line = (pts, width, alpha = 1) => { g.globalAlpha = alpha; g.lineWidth = width; g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); g.stroke(); g.globalAlpha = 1; };
        g.lineWidth = 3; g.strokeRect(X(0), Y(0), W * s, D * s);
        for (const [wall, a, b] of openings) {     // windows and the door: a gap with a thin line
            const p = wall === 'back' ? [[a, 0], [b, 0]] : wall === 'front' ? [[a, D], [b, D]] : [[0, a], [0, b]];
            g.strokeStyle = bg; line(p, 4.5); g.strokeStyle = fg; line(p, 1);
        }
        g.lineWidth = 1;
        for (const [x, y, bw, bd] of boxes) g.strokeRect(X(x), Y(y), bw * s, bd * s);

        const fade = 1 - clamp((t - T.views) / 0.8);
        views.forEach(([x, y, R, a], i) => {
            const q = clamp(t * 1.6 - i * 0.3), p = [];
            for (let j = 0; j <= 20 * q; j++) p.push([x + R * Math.cos(a + j * 0.07), y + R * Math.sin(a + j * 0.07)]);
            if (p.length > 1) line(p, 1.5, 0.7 * fade);
        });
        const arcs = clamp((t - T.views + 0.6) / 1.2), join = clamp((t - T.pick) / (T.join - T.pick));
        const seg = (from, to) => { const p = []; for (let i = from; i <= to; i += 4) p.push(at(i)); return p; };
        const q = N / 4, half = 100;               // the two picked arcs are centred on a quarter and three quarters of the lap
        if (arcs) for (const c of [q, 3 * q]) line(seg(c - half * arcs, c + half * arcs), 3);
        if (join) for (const c of [q, 3 * q]) line(seg(c + half, c + half + (N / 2 - 2 * half) * join), 3);

        const i = lapIndex(), [x, y] = at(i), a = heading(i);
        if (t > T.join) {
            g.beginPath(); g.moveTo(X(x), Y(y));
            for (const e of [-0.62, 0.62]) g.lineTo(X(x + 1.5 * Math.cos(a + e)), Y(y + 1.5 * Math.sin(a + e)));
            g.closePath(); g.globalAlpha = 0.18; g.fill(); g.globalAlpha = 1;
            g.lineWidth = 1; g.stroke();
            g.beginPath(); g.arc(X(x), Y(y), 6, 0, 7); g.fill();
        }
    }
    const lapIndex = () => Math.max(0, t - T.join) / T.lap * N;

    function drawView() {
        const [g, w, h] = ctx(view), i = lapIndex(), [cx, cy] = at(i), a = heading(i), cz = 1.45;
        const f = w * 0.62, ca = Math.cos(a), sa = Math.sin(a), near = 0.08;
        const cam = ([x, y, z]) => [-(x - cx) * sa + (y - cy) * ca, (x - cx) * ca + (y - cy) * sa, z - cz];   // right, forward, up
        const poly = (pts, fill, width = 1) => {   // clip at the near plane, project, draw
            const c = pts.map(cam), out = [];
            c.forEach((p, k) => {
                const n = c[(k + 1) % c.length];
                if (p[1] > near) out.push(p);
                if ((p[1] > near) !== (n[1] > near)) { const u = (near - p[1]) / (n[1] - p[1]); out.push(p.map((v, j) => v + (n[j] - v) * u)); }
            });
            if (out.length < 3) return;
            g.beginPath();
            out.forEach((p, k) => g[k ? 'lineTo' : 'moveTo'](w / 2 + p[0] / p[1] * f, h * 0.46 - p[2] / p[1] * f));
            g.closePath();
            if (fill) { g.fillStyle = bg; g.fill(); }
            g.lineWidth = width; g.stroke();
        };
        const wall = (n, p, q, z0, z1) => n === 'back' ? [[p, 0, z0], [q, 0, z0], [q, 0, z1], [p, 0, z1]] : n === 'front' ? [[p, D, z0], [q, D, z0], [q, D, z1], [p, D, z1]]
            : n === 'left' ? [[0, p, z0], [0, q, z0], [0, q, z1], [0, p, z1]] : [[W, p, z0], [W, q, z0], [W, q, z1], [W, p, z1]];
        for (const [n, L] of [['back', W], ['front', W], ['left', D], ['right', D]]) poly(wall(n, 0, L, 0, H), false, 1.5);
        for (const [n, p, q, z0, z1] of openings) { poly(wall(n, p, q, z0, z1)); if (z0) poly(wall(n, p, (p + q) / 2, z0, z1)); }
        const far = b => Math.hypot(b[0] + b[2] / 2 - cx, b[1] + b[3] / 2 - cy);
        for (const [x, y, bw, bd, z0, z1] of [...boxes].sort((p, q) => far(q) - far(p) || p[4] - q[4])) {
            const X = x + bw, Y = y + bd;          // only the faces that look at the drone
            if (cy < y) poly([[x, y, z0], [X, y, z0], [X, y, z1], [x, y, z1]], true);
            if (cy > Y) poly([[x, Y, z0], [X, Y, z0], [X, Y, z1], [x, Y, z1]], true);
            if (cx < x) poly([[x, y, z0], [x, Y, z0], [x, Y, z1], [x, y, z1]], true);
            if (cx > X) poly([[X, y, z0], [X, Y, z0], [X, Y, z1], [X, y, z1]], true);
            if (cz > z1) poly([[x, y, z1], [X, y, z1], [X, Y, z1], [x, Y, z1]], true);
        }
        g.lineWidth = 1; g.strokeRect(0.5, 0.5, w - 1, h - 1);
    }

    const draw = () => { colours(); drawPlan(); drawView(); };
    const tick = now => {
        if (!on || paused) return;
        t += Math.min((now - last) / 1000, 0.1); last = now;
        draw(); requestAnimationFrame(tick);
    };
    const start = () => { last = performance.now(); requestAnimationFrame(tick); };
    draw();
    new ResizeObserver(draw).observe(plan);
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
    if (still) return;
    for (const c of [plan, view]) c.addEventListener('click', () => { paused = !paused; if (!paused && on) start(); });
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was && !paused) start(); }, { threshold: 0.6 }).observe(plan);
}
