'use strict';
// ================================================================
// games/snake.js – Snake mini-game
// ================================================================

class SnakeGame {
    constructor(canvas, initialSpeed) {
        this.canvas = canvas;
        this.ctx    = canvas.getContext('2d');
        this.W = 800;
        this.H = 556;

        // Grid: 20 columns x 20 rows, centered in canvas
        this.COLS = 20;
        this.ROWS = 20;
        this.CELL = 26; // cell size in pixels
        this.gridW = this.COLS * this.CELL; // 520
        this.gridH = this.ROWS * this.CELL; // 520
        this.offsetX = Math.floor((this.W - this.gridW) / 2); // center horizontally
        this.offsetY = Math.floor((this.H - this.gridH) / 2); // center vertically

        // Snake state
        this.snake = [{ x: 10, y: 10 }];
        this.dir   = { x: 1, y: 0 }; // moving right
        this.nextDir = { x: 1, y: 0 };
        this.food  = this._randomFood();
        this.score = 0;
        this.speed = initialSpeed || 200; // ms per tick (lower = faster)

        this.running = false;
        this._interval = null;
        this._keyHandler = (e) => this._onKey(e);
    }

    start() {
        this.running = true;
        document.addEventListener('keydown', this._keyHandler);
        if (SnakeTouchPad.wanted()) this._pad = new SnakeTouchPad(dir => this._turn(dir));
        if (window.activateTimer) window.activateTimer();
        this._interval = setInterval(() => this._tick(), this.speed);
        this._draw(); // initial render
    }

    stop() {
        this.running = false;
        document.removeEventListener('keydown', this._keyHandler);
        if (this._pad) { this._pad.destroy(); this._pad = null; }
        if (this._interval) { clearInterval(this._interval); this._interval = null; }
    }

    _onKey(e) {
        if (!this.running) return;
        const map = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down',
                      arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right' };
        const dir = map[e.key.toLowerCase()];
        if (!dir) return;
        this._turn(dir);
        e.preventDefault();
    }

    // Shared by keyboard and touch D-pad. Ignores reversing straight into the body.
    _turn(dir) {
        if (!this.running) return;
        const v = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir];
        if (!v) return;
        if (v[0] === -this.dir.x && v[1] === -this.dir.y) return;
        this.nextDir = { x: v[0], y: v[1] };
    }

    _randomFood() {
        let pos;
        do {
            pos = {
                x: Math.floor(Math.random() * this.COLS),
                y: Math.floor(Math.random() * this.ROWS),
            };
        } while (this.snake && this.snake.some(s => s.x === pos.x && s.y === pos.y));
        return pos;
    }

    _tick() {
        if (!this.running) return;

        // Apply direction
        this.dir = { ...this.nextDir };
        const head = this.snake[0];
        const newHead = { x: head.x + this.dir.x, y: head.y + this.dir.y };

        // Wall collision
        if (newHead.x < 0 || newHead.x >= this.COLS || newHead.y < 0 || newHead.y >= this.ROWS) {
            this._gameOver();
            return;
        }

        // Self collision
        if (this.snake.some(s => s.x === newHead.x && s.y === newHead.y)) {
            this._gameOver();
            return;
        }

        this.snake.unshift(newHead);

        // Eat food
        if (newHead.x === this.food.x && newHead.y === this.food.y) {
            this.score += 10;
            this.food = this._randomFood();
            if (window.onSnakeScore) window.onSnakeScore(this.score);
            // Speed up slightly every 50 points
            if (this.score % 50 === 0 && this.speed > 60) {
                this.speed -= 10;
                clearInterval(this._interval);
                this._interval = setInterval(() => this._tick(), this.speed);
            }
        } else {
            this.snake.pop(); // remove tail
        }

        this._draw();
    }

    _gameOver() {
        this.stop();
        // Flash effect: draw one last frame with red head
        this._draw(true);
        setTimeout(() => {
            if (window.onSnakeOver) window.onSnakeOver(this.score);
        }, 300);
    }

    _draw(dead) {
        const ctx = this.ctx;
        const { W, H, CELL, offsetX, offsetY, gridW, gridH, COLS, ROWS } = this;

        // Background
        ctx.fillStyle = '#0a0a1a';
        ctx.fillRect(0, 0, W, H);

        // Grid background
        ctx.fillStyle = '#111122';
        ctx.fillRect(offsetX, offsetY, gridW, gridH);

        // Grid lines (subtle)
        ctx.strokeStyle = 'rgba(255,255,255,0.04)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= COLS; i++) {
            const x = offsetX + i * CELL;
            ctx.beginPath(); ctx.moveTo(x, offsetY); ctx.lineTo(x, offsetY + gridH); ctx.stroke();
        }
        for (let i = 0; i <= ROWS; i++) {
            const y = offsetY + i * CELL;
            ctx.beginPath(); ctx.moveTo(offsetX, y); ctx.lineTo(offsetX + gridW, y); ctx.stroke();
        }

        // Border
        ctx.strokeStyle = '#334';
        ctx.lineWidth = 2;
        ctx.strokeRect(offsetX, offsetY, gridW, gridH);

        // Snake body
        this.snake.forEach((seg, i) => {
            const sx = offsetX + seg.x * CELL;
            const sy = offsetY + seg.y * CELL;
            if (i === 0) {
                // Head
                ctx.fillStyle = dead ? '#e74c3c' : '#27ae60';
                this._roundRect(ctx, sx + 1, sy + 1, CELL - 2, CELL - 2, 5);
                ctx.fill();
                // Eyes
                const eyeSize = 3;
                ctx.fillStyle = 'white';
                if (this.dir.x === 1) { // right
                    ctx.beginPath(); ctx.arc(sx + CELL - 7, sy + 8, eyeSize, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(sx + CELL - 7, sy + CELL - 8, eyeSize, 0, Math.PI * 2); ctx.fill();
                } else if (this.dir.x === -1) { // left
                    ctx.beginPath(); ctx.arc(sx + 7, sy + 8, eyeSize, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(sx + 7, sy + CELL - 8, eyeSize, 0, Math.PI * 2); ctx.fill();
                } else if (this.dir.y === -1) { // up
                    ctx.beginPath(); ctx.arc(sx + 8, sy + 7, eyeSize, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(sx + CELL - 8, sy + 7, eyeSize, 0, Math.PI * 2); ctx.fill();
                } else { // down
                    ctx.beginPath(); ctx.arc(sx + 8, sy + CELL - 7, eyeSize, 0, Math.PI * 2); ctx.fill();
                    ctx.beginPath(); ctx.arc(sx + CELL - 8, sy + CELL - 7, eyeSize, 0, Math.PI * 2); ctx.fill();
                }
            } else {
                // Body segment (gradient from green to darker green)
                const ratio = i / this.snake.length;
                const g = Math.floor(180 - ratio * 60);
                ctx.fillStyle = `rgb(30, ${g}, 50)`;
                this._roundRect(ctx, sx + 1, sy + 1, CELL - 2, CELL - 2, 4);
                ctx.fill();
            }
        });

        // Food
        const fx = offsetX + this.food.x * CELL + CELL / 2;
        const fy = offsetY + this.food.y * CELL + CELL / 2;
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath(); ctx.arc(fx, fy, CELL / 2 - 3, 0, Math.PI * 2); ctx.fill();
        // Shine
        ctx.fillStyle = '#ff8888';
        ctx.beginPath(); ctx.arc(fx - 3, fy - 3, 4, 0, Math.PI * 2); ctx.fill();

        // Score (bottom-left HUD)
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(offsetX, offsetY + gridH + 4, 140, 24);
        ctx.fillStyle = '#aaa';
        ctx.font = '13px monospace';
        ctx.fillText('长度: ' + this.snake.length, offsetX + 8, offsetY + gridH + 20);

        // Controls hint (fades after score > 0)
        if (this.score === 0) {
            ctx.fillStyle = 'rgba(255,255,255,0.35)';
            ctx.font = '13px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(this._pad ? '右下角方向键 / 方向键 控制方向' : '方向键 / WASD 控制方向', W / 2, offsetY - 8);
            ctx.textAlign = 'left';
        }

        // Timer overlay
        if (window.drawTimerOverlay) window.drawTimerOverlay(ctx);
    }

    _roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.arcTo(x + w, y,     x + w, y + r,     r);
        ctx.lineTo(x + w, y + h - r);
        ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
        ctx.lineTo(x + r, y + h);
        ctx.arcTo(x,     y + h, x,     y + h - r, r);
        ctx.lineTo(x,     y + r);
        ctx.arcTo(x,     y,     x + r, y,          r);
        ctx.closePath();
    }
}

// ================================================================
// Touch D-pad (bottom-right). Shown only on touch devices.
// One pad element; direction comes from the finger's angle to the pad
// centre, so sliding between arrows without lifting works.
// Sized with min(vw, vh) + clamp() and re-evaluated on resize /
// orientation / fold changes, so it fits phone, folded cover screen
// and unfolded inner screen alike; offsets respect safe-area insets.
// ================================================================
class SnakeTouchPad {
    static wanted() {
        return (window.matchMedia && matchMedia('(pointer: coarse)').matches)
            || navigator.maxTouchPoints > 0 || 'ontouchstart' in window;
    }

    static _injectStyle() {
        if (document.getElementById('sk-dpad-style')) return;
        const st = document.createElement('style');
        st.id = 'sk-dpad-style';
        st.textContent = `
.sk-dpad {
  --sz: clamp(132px, min(36vw, 36vh), 210px);
  position: fixed; z-index: 2147483000;
  right:  calc(env(safe-area-inset-right, 0px)  + max(12px, 2.5vmin));
  bottom: calc(env(safe-area-inset-bottom, 0px) + max(12px, 2.5vmin));
  width: var(--sz); height: var(--sz); border-radius: 50%;
  background: rgba(255,255,255,0.10); border: 2px solid rgba(255,255,255,0.22);
  box-shadow: 0 4px 18px rgba(0,0,0,0.35);
  touch-action: none; user-select: none; -webkit-user-select: none;
  -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent;
  opacity: 0.72; transition: opacity .15s;
}
.sk-dpad.active { opacity: 0.95; }
.sk-dpad b {
  position: absolute; width: 34%; height: 34%; border-radius: 22%;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,0.18); color: #fff;
  pointer-events: none;
  transition: background .08s, transform .08s;
}
/* Arrows drawn with CSS borders: no dependency on fonts having ▲▼◀▶ */
.sk-dpad b::after { content: ''; width: 0; height: 0; border: calc(var(--sz) * 0.065) solid transparent; }
.sk-dpad .u::after { border-bottom-color: #fff; margin-top: calc(var(--sz) * -0.06); }
.sk-dpad .d::after { border-top-color: #fff;    margin-top: calc(var(--sz) *  0.06); }
.sk-dpad .l::after { border-right-color: #fff;  margin-left: calc(var(--sz) * -0.06); }
.sk-dpad .r::after { border-left-color: #fff;   margin-left: calc(var(--sz) *  0.06); }
.sk-dpad b.on { background: rgba(46,204,113,0.85); transform: scale(0.92); }
.sk-dpad .u { left: 33%; top: 3%; }
.sk-dpad .d { left: 33%; bottom: 3%; }
.sk-dpad .l { top: 33%; left: 3%; }
.sk-dpad .r { top: 33%; right: 3%; }
/* Tall narrow screens (folded cover screens, phones in portrait) */
@media (max-aspect-ratio: 9/16) { .sk-dpad { --sz: clamp(132px, 44vw, 200px); } }
`;
        document.head.appendChild(st);
    }

    constructor(onDir) {
        SnakeTouchPad._injectStyle();
        this.onDir = onDir;
        this.cur = null;
        this.pid = null;
        const el = this.el = document.createElement('div');
        el.className = 'sk-dpad';
        el.setAttribute('aria-label', '方向键');
        el.innerHTML = '<b class="u"></b><b class="d"></b><b class="l"></b><b class="r"></b>';
        this.btn = { up: el.querySelector('.u'), down: el.querySelector('.d'),
                     left: el.querySelector('.l'), right: el.querySelector('.r') };

        this._down = e => {
            e.preventDefault();
            this.pid = e.pointerId;
            try { el.setPointerCapture(e.pointerId); } catch (_) {}
            el.classList.add('active');
            this._handle(e, true);
        };
        this._move = e => { if (e.pointerId === this.pid) { e.preventDefault(); this._handle(e, false); } };
        this._up = e => {
            if (e.pointerId !== this.pid) return;
            this.pid = null; this._light(null); el.classList.remove('active');
        };
        this._block = e => e.preventDefault();          // no scroll / zoom / context menu
        this._reparent = () => this._mount();           // follow element-level fullscreen

        el.addEventListener('pointerdown', this._down);
        el.addEventListener('pointermove', this._move);
        el.addEventListener('pointerup', this._up);
        el.addEventListener('pointercancel', this._up);
        el.addEventListener('lostpointercapture', this._up);
        el.addEventListener('touchstart', this._block, { passive: false });
        el.addEventListener('contextmenu', this._block);
        document.addEventListener('fullscreenchange', this._reparent);
        document.addEventListener('webkitfullscreenchange', this._reparent);
        this._mount();
    }

    _mount() {
        const fs = document.fullscreenElement || document.webkitFullscreenElement;
        const host = (fs && fs.tagName !== 'CANVAS') ? fs : document.body;
        if (this.el.parentNode !== host) host.appendChild(this.el);
    }

    _handle(e, first) {
        const r = this.el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        // Small dead zone in the centre while sliding, so a resting thumb doesn't jitter.
        if (!first && Math.hypot(dx, dy) < r.width * 0.12) return;
        const dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
        if (dir === this.cur && !first) return;
        this._light(dir);
        this.onDir(dir);
        if (navigator.vibrate) { try { navigator.vibrate(8); } catch (_) {} }
    }

    _light(dir) {
        if (this.cur && this.btn[this.cur]) this.btn[this.cur].classList.remove('on');
        this.cur = dir;
        if (dir) this.btn[dir].classList.add('on');
    }

    destroy() {
        document.removeEventListener('fullscreenchange', this._reparent);
        document.removeEventListener('webkitfullscreenchange', this._reparent);
        this.el.remove();
    }
}

// ── Entry point called by main.js ──
function startSnake() {
    const canvas = document.getElementById('gameCanvas');
    const speed = window._skSpeed || 200;
    if (window.snakeInstance) window.snakeInstance.stop();
    const game = new SnakeGame(canvas, speed);
    window.snakeInstance = game;
    game.start();
}
