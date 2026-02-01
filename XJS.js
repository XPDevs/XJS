/* XPDevs XJS Universal Framework - v1.3
   System Architect: James Turner
   Philosophy: Minimalist, Universal, High-Performance, All-Encompassing
*/

// --- 1. DATA PERSISTENCE & STATE MANAGEMENT ---
const local = {
    store: (key, value = null) => {
        if (typeof key === 'object') {
            Object.entries(key).forEach(([k, v]) => {
                const val = typeof v === 'object' ? JSON.stringify(v) : v;
                localStorage.setItem(k, val);
            });
        } else {
            const val = typeof value === 'object' ? JSON.stringify(value) : value;
            localStorage.setItem(key, val);
        }
    },
    get: (key) => {
        const item = localStorage.getItem(key);
        try { return JSON.parse(item); } catch (e) { return item; }
    },
    del: (key) => localStorage.removeItem(key),
    clear: () => localStorage.clear(),
    session: (key, val) => sessionStorage.setItem(key, val),
    has: (key) => localStorage.hasOwnProperty(key),
    export: () => btoa(JSON.stringify(localStorage)),
    import: (data) => {
        const obj = JSON.parse(atob(data));
        Object.entries(obj).forEach(([k, v]) => localStorage.setItem(k, v));
    }
};

// --- 2. THE VISUAL & DOM ENGINE ---
const X = {
    find: (s) => document.querySelector(s),
    all: (s) => document.querySelectorAll(s),
    push: (s, content) => {
        document.querySelectorAll(s).forEach(n => {
            if (n.tagName === 'INPUT' || n.tagName === 'TEXTAREA') n.value = content;
            else n.innerHTML = content;
        });
    },
    css: (s, styles) => {
        document.querySelectorAll(s).forEach(n => Object.assign(n.style, styles));
    },
    add: (s, c) => document.querySelectorAll(s).forEach(n => n.classList.add(c)),
    remove: (s, c) => document.querySelectorAll(s).forEach(n => n.classList.remove(c)),
    toggle: (s, c) => document.querySelectorAll(s).forEach(n => n.classList.toggle(c)),
    on: (s, ev, fn) => document.querySelectorAll(s).forEach(n => n.addEventListener(ev, fn)),
    hide: (s) => X.css(s, { display: 'none' }),
    show: (s, type = 'block') => X.css(s, { display: type }),
    build: (parent, tag, id, className) => {
        const el = document.createElement(tag);
        if (id) el.id = id;
        if (className) el.className = className;
        (X.find(parent) || document.body).appendChild(el);
        return el;
    },
    // Advanced: Set multiple attributes at once
    attr: (s, obj) => {
        document.querySelectorAll(s).forEach(n => {
            Object.entries(obj).forEach(([k, v]) => n.setAttribute(k, v));
        });
    },
    // The XPDevs UI Standard
    theme: (s) => {
        X.css(s, {
            borderRadius: '12px',
            padding: '15px',
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(20,20,20,0.9)',
            backdropFilter: 'blur(12px)',
            color: '#eee',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
        });
    }
};

// --- 3. DATA TRANSFER & BINARY PIPELINE ---
const net = {
    fetch: async (url, callback) => {
        const res = await fetch(url);
        const data = await res.json();
        if (callback) callback(data);
        return data;
    },
    loadBin: async (url) => {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Link broken");
        return await res.arrayBuffer(); 
    },
    post: async (url, data) => {
        return await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
    }
};

// --- 4. ENGINEERING, MATH & PHYSICS ---
const math = {
    round: (num, d = 2) => Math.round(num * Math.pow(10, d)) / Math.pow(10, d),
    rng: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
    lerp: (start, end, amt) => (1 - amt) * start + amt * end,
    rad: (deg) => deg * (Math.PI / 180),
    deg: (rad) => rad * (180 / Math.PI),
    percent: (val, total) => (val / total) * 100,
    clamp: (val, min, max) => Math.min(Math.max(val, min), max),
    // Vector 2D Operations
    vec2: {
        dist: (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1),
        angle: (x1, y1, x2, y2) => Math.atan2(y2 - y1, x2 - x1)
    },
    // Physics Constants
    G: 9.80665, // Standard Gravity
    C: 299792458 // Speed of Light
};

// --- 5. COLOR & DESIGN ---
const draw = {
    hexToRgb: (hex) => {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `${r}, ${g}, ${b}`;
    },
    randomColor: () => `#${Math.floor(Math.random()*16777215).toString(16)}`,
    // Apply a gradient theme
    gradient: (s, col1, col2) => {
        X.css(s, { background: `linear-gradient(135deg, ${col1}, ${col2})` });
    }
};

// --- 6. CORE UTILITIES & SYSTEM ---
const sys = {
    wait: (ms, fn) => setTimeout(fn, ms),
    repeat: (ms, fn) => setInterval(fn, ms),
    log: (msg) => console.log(`[XPDevs Log]: ${msg}`),
    now: () => new Date().toLocaleTimeString('en-GB'),
    date: () => new Date().toLocaleDateString('en-GB'),
    id: () => Math.random().toString(36).substr(2, 9).toUpperCase(),
    isMobile: () => /Android|iPhone|iPad/i.test(navigator.userAgent),
    copy: (text) => {
        const el = document.createElement('textarea');
        el.value = text;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        sys.log("Copied");
    },
    // Cryptographic-style simple hash
    hash: (str) => {
        let h = 0;
        for (let i = 0; i < str.length; i++) {
            h = ((h << 5) - h) + str.charCodeAt(i);
            h |= 0;
        }
        return h.toString(16).toUpperCase();
    }
};

// --- 7. INPUT & CONTROL ---
const input = {
    keys: {},
    listen: () => {
        window.onkeydown = (e) => input.keys[e.key.toLowerCase()] = true;
        window.onkeyup = (e) => input.keys[e.key.toLowerCase()] = false;
    },
    isDown: (key) => input.keys[key.toLowerCase()] || false
};

// --- 8. SIMULATION ENGINE ---
const engine = {
    state: {},
    pulse: (fn, fps = 60) => {
        const interval = 1000 / fps;
        let last = Date.now();
        const loop = () => {
            const now = Date.now();
            if (now - last >= interval) {
                fn();
                last = now;
            }
            requestAnimationFrame(loop);
        };
        loop();
    },
    set: (key, val) => { engine.state[key] = val; },
    get: (key) => engine.state[key]
};

// --- STARTUP ---
input.listen();
sys.log("System v1.3 Universal Framework Active. Modules: Storage, Visual, Net, Math, Draw, Sys, Input, Engine.");
