/* Adapted from LivingFurFooter by Systra Tools (@systra-tools, MIT License).
 * Refactored for React 19 / Vite with scoped refs, deferred idle initialization,
 * adaptive density & cadence, cached layout rects, and Warm Blush Editorial palette. */

import { useEffect } from 'react';
import { FUR_PALETTE } from './furPalette.js';
import { createFurAudio } from './furAudio.js';

const W = 1448;
const H = 946;
const clamp = (x, a, b) => Math.max(a, Math.min(x, b));
const mix = (a, b, t) => a + (b - a) * t;

export function useLivingFurEngine(refs) {
  useEffect(() => {
    const footer = refs.footerRef.current;
    const stage = refs.stageRef.current;
    const img = refs.imgRef.current;
    const canvas = refs.furCanvasRef.current;
    const burstCanvas = refs.burstCanvasRef.current;
    const babyCanvas = refs.babyCanvasRef.current;
    const miniControls = refs.miniControlsRef.current;
    const miniClear = refs.miniClearRef.current;
    const eyes = refs.eyesRef.current;
    const petButton = refs.petButtonRef.current;
    const brand = refs.brandRef.current;
    const brandCanvas = refs.brandCanvasRef.current;
    const soundToggle = refs.soundToggleRef.current;
    const soundLabel = refs.soundLabelRef.current;

    if (
      !footer ||
      !stage ||
      !img ||
      !canvas ||
      !burstCanvas ||
      !babyCanvas ||
      !miniControls ||
      !miniClear ||
      !eyes ||
      !petButton ||
      !brand ||
      !brandCanvas ||
      !soundToggle ||
      !soundLabel
    ) {
      return undefined;
    }

    const ctx = canvas.getContext('2d', { alpha: true });
    const bc = burstCanvas.getContext('2d');
    const babyCtx = babyCanvas.getContext('2d');
    const logoCtx = brandCanvas.getContext('2d');
    if (!ctx) return undefined;

    const pupils = [...eyes.querySelectorAll('.living-footer__pupil')];
    const lids = [...eyes.querySelectorAll('.living-footer__lid')];
    if (!pupils.length) return undefined;

    let disposed = false;
    const controller = new AbortController();
    const observers = [];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    function listen(target, event, handler, options = {}) {
      target.addEventListener(event, handler, {
        ...options,
        signal: controller.signal,
      });
    }

    function observeSize(handler, target) {
      const o = new ResizeObserver(handler);
      observers.push(o);
      o.observe(target);
    }

    function observeView(handler, target, options) {
      const o = new IntersectionObserver(handler, options);
      observers.push(o);
      o.observe(target);
    }

    // Adaptive density profile
    const isLowPower =
      window.innerWidth < 1024 ||
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    const maxFurDpr = isLowPower ? 1.0 : 1.25;
    const maxOverlayDpr = isLowPower ? 1.25 : 1.75;
    const cols = isLowPower ? 8 : 10;
    const rows = isLowPower ? 5 : 7;
    const fiberBudget = isLowPower ? 900 : 1800;
    const miniHairBudget = isLowPower ? 1200 : 2200;
    const burstBudget = isLowPower ? 44 : 76;

    const dx = W / cols;
    const dy = H / rows;
    const verts = new Float32Array((cols + 1) * (rows + 1) * 2);

    let initialized = false;
    let initScheduled = false;
    let idleHandle = 0;
    let ready = false;
    let visible = false;
    let nearViewport = false;
    let raf = 0;
    let lastPaint = -1;
    let frames = 0;
    let furIntervalMs = 33;
    let slowFrames = 0;
    let fastFrames = 0;

    let px = W / 2;
    let py = H * 0.4;
    let tx = px;
    let ty = py;
    let active = 0;
    let targetActive = 0;
    let gx = -4;
    let gy = -3;
    let petAt = -1e5;
    let blinkAt = performance.now() + 2400;

    let seed = 8871;
    function rand() {
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      return (seed >>> 0) / 4294967296;
    }

    // Cached layout geometry (updated on resize / scroll / pointerenter, never in rAF)
    let footerRect = footer.getBoundingClientRect();
    let stageRect = stage.getBoundingClientRect();
    let eyesRect = eyes.getBoundingClientRect();
    let pupilRange = (pupils[0].parentElement?.offsetWidth || 40) * 0.21;
    let burstW = footerRect.width;
    let burstH = footerRect.height;
    let burstDpr = Math.min(window.devicePixelRatio || 1, maxOverlayDpr);

    function syncRects() {
      footerRect = footer.getBoundingClientRect();
      stageRect = stage.getBoundingClientRect();
      eyesRect = eyes.getBoundingClientRect();
      pupilRange = (pupils[0].parentElement?.offsetWidth || 40) * 0.21;
    }

    // Procedural opt-in ASMR audio
    const furAudio = createFurAudio({
      listen,
      isDisposed: () => disposed,
      onStateChange: ({ muted, audioState, rustling }) => {
        soundToggle.setAttribute('aria-pressed', String(!muted));
        soundToggle.setAttribute(
          'aria-label',
          muted ? 'Enable sound' : 'Mute sound',
        );
        soundToggle.title = muted
          ? 'Sound off (click to enable)'
          : 'Sound on (click to mute)';
        soundLabel.textContent = muted ? 'Sound off' : 'Sound on';
        soundToggle.dataset.audioState = audioState;
        if (rustling !== undefined) {
          soundToggle.dataset.rustling = String(rustling);
        }
      },
    });
    furAudio.emitState(false);

    listen(soundToggle, 'click', () => {
      furAudio.toggle();
    });
    listen(petButton, 'pointerenter', () => {
      syncRects();
      furAudio.resetMove();
    });
    listen(petButton, 'pointermove', furAudio.rustle, { passive: true });
    listen(petButton, 'pointerleave', () => {
      furAudio.resetMove();
      furAudio.quietRustle();
    });
    listen(petButton, 'pointercancel', furAudio.quietRustle);

    // Burst particles (skip clearRect when already empty)
    let bits = [];
    let burstTime = 0;
    let burstDirty = false;

    function burstResize() {
      syncRects();
      burstDpr = Math.min(window.devicePixelRatio || 1, maxOverlayDpr);
      burstW = footerRect.width;
      burstH = footerRect.height;
      burstCanvas.width = Math.max(1, Math.round(burstW * burstDpr));
      burstCanvas.height = Math.max(1, Math.round(burstH * burstDpr));
    }

    function releaseFur(e) {
      if (!bc || reduce.matches) return;
      syncRects();
      const x =
        e.detail === 0
          ? stageRect.left - footerRect.left + stageRect.width * 0.5
          : e.clientX - footerRect.left;
      const y =
        e.detail === 0
          ? stageRect.top - footerRect.top + stageRect.height * 0.45
          : e.clientY - footerRect.top;

      for (let i = 0; i < burstBudget; i++) {
        const a = -Math.PI / 2 + (rand() - 0.5) * Math.PI * 1.8;
        const v = 65 + rand() * 135;
        bits.push({
          x: x + (rand() - 0.5) * 24,
          y: y + (rand() - 0.5) * 18,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 25,
          angle: rand() * Math.PI * 2,
          spin: (rand() - 0.5) * 2.1,
          len: 10 + rand() * 5,
          life: 1.25 + rand() * 0.35,
          age: 0,
          phase: rand() * 6.28,
          width: 0.42 + rand() * 0.18,
          color:
            FUR_PALETTE.burstParticles[i % FUR_PALETTE.burstParticles.length],
        });
      }
      if (bits.length > 360) bits = bits.slice(-360);
      burstDirty = true;
      burstCanvas.dataset.total = String(
        Number(burstCanvas.dataset.total || 0) + burstBudget,
      );
      start();
    }

    function drawBurst(now) {
      if (!bc) return;
      if (!bits.length && !burstDirty) return;
      const dt = Math.min(0.04, Math.max(0, (now - (burstTime || now)) / 1000));
      burstTime = now;
      bc.setTransform(burstDpr, 0, 0, burstDpr, 0, 0);
      bc.clearRect(0, 0, burstW, burstH);
      if (reduce.matches || !bits.length) {
        bits = [];
        burstDirty = false;
        burstCanvas.dataset.particles = '0';
        return;
      }
      bits = bits.filter((p) => p.age < p.life);
      for (const p of bits) {
        p.age += dt;
        p.vx *= Math.pow(0.53, dt);
        p.vy += 72 * dt;
        p.x += p.vx * dt + Math.sin(p.age * 6 + p.phase) * dt * 13;
        p.y += p.vy * dt;
        p.angle += p.spin * dt;
        const a = p.angle;
        const l = p.len;
        const ex = Math.cos(a) * l;
        const ey = Math.sin(a) * l;
        bc.globalAlpha =
          Math.min(1, p.age * 12) * (1 - Math.pow(p.age / p.life, 2)) * 0.88;
        bc.lineWidth = p.width;
        bc.lineCap = 'round';
        bc.strokeStyle = p.color;
        bc.beginPath();
        bc.moveTo(p.x, p.y);
        bc.quadraticCurveTo(
          p.x + ex * 0.48 - ey * 0.17,
          p.y + ey * 0.48 + ex * 0.17,
          p.x + ex,
          p.y + ey,
        );
        bc.stroke();
      }
      bc.globalAlpha = 1;
      burstDirty = bits.length > 0;
      burstCanvas.dataset.particles = String(bits.length);
    }

    // Shared spring, grooming memory, sleep cycle, directional gusts
    let lastInteraction = performance.now();
    let wakeAt = -1e5;
    let downPoint = null;
    let holdTimer = 0;
    let held = false;
    let suppressClick = false;
    let dragged = false;
    let prevStroke = null;
    let lastGust = -1e5;
    let squash = 0;
    let squashVelocity = 0;
    let sway = 0;
    let swayVelocity = 0;
    let sleep = 0;
    let mood = 'curious';
    let lastMood = '';
    let lastGroomed = '';
    let lastFrame = performance.now();

    const combCols = 28;
    const combRows = 18;
    const combX = new Float32Array(combCols * combRows);
    const combY = new Float32Array(combCols * combRows);
    let combStrength = 0;
    let gusts = [];

    function setGroomedAttr(val) {
      if (lastGroomed !== val) {
        lastGroomed = val;
        stage.dataset.groomed = val;
      }
    }

    function grooming(x, y) {
      const a = clamp((x / W) * (combCols - 1), 0, combCols - 1.001);
      const b = clamp((y / H) * (combRows - 1), 0, combRows - 1.001);
      const i = a | 0;
      const j = b | 0;
      const k = j * combCols + i;
      const u = a - i;
      const v = b - j;
      const sample = (arr) =>
        mix(
          mix(arr[k], arr[k + 1], u),
          mix(arr[k + combCols], arr[k + combCols + 1], u),
          v,
        );
      return [sample(combX), sample(combY)];
    }

    function brush(x, y, vx, vy) {
      const length = Math.hypot(vx, vy);
      if (length < 0.1) return;
      const ux = vx / length;
      const uy = vy / length;
      const r = 115;
      const force = clamp(length * 0.85, 8, 36);
      for (let j = 0; j < combRows; j++) {
        for (let i = 0; i < combCols; i++) {
          const dxBrush = (i / (combCols - 1)) * W - x;
          const dyBrush = (j / (combRows - 1)) * H - y;
          const d2 = dxBrush * dxBrush + dyBrush * dyBrush;
          if (d2 > r * r) continue;
          const k = j * combCols + i;
          const w = Math.exp(-d2 / 4800) * 0.62;
          combX[k] = mix(combX[k], ux * force, w);
          combY[k] = mix(combY[k], uy * force, w);
        }
      }
      combStrength = 1;
      setGroomedAttr('true');
    }

    function stroke(e) {
      if (reduce.matches) return;
      const now = performance.now();
      const x = ((e.clientX - stageRect.left) / stageRect.width) * W;
      const y = ((e.clientY - stageRect.top) / stageRect.height) * H;
      if (
        sleep > 0.2 &&
        prevStroke &&
        Math.hypot(x - prevStroke.x, y - prevStroke.y) > 5
      ) {
        wakeAt = now;
        sleep = 0;
      }
      lastInteraction = now;
      if (prevStroke) {
        const dt = Math.max(8, now - prevStroke.t);
        const vx = x - prevStroke.x;
        const vy = y - prevStroke.y;
        const speed =
          Math.hypot(e.clientX - prevStroke.cx, e.clientY - prevStroke.cy) / dt;
        if (Math.hypot(vx, vy) > 1) {
          const steps = Math.min(6, Math.max(1, Math.ceil(Math.hypot(vx, vy) / 55)));
          for (let i = 1; i <= steps; i++) {
            brush(
              mix(prevStroke.x, x, i / steps),
              mix(prevStroke.y, y, i / steps),
              vx / steps,
              vy / steps,
            );
          }
          swayVelocity += clamp(vx * 0.018, -1.2, 1.2);
          if (speed > 1.05 && now - lastGust > 750) {
            const length = Math.max(1, Math.hypot(vx, vy));
            gusts.push({ x, y, ux: vx / length, uy: vy / length, t: now });
            lastGust = now;
            stage.dataset.gusts = String(Number(stage.dataset.gusts || 0) + 1);
            furAudio.gust(vx < 0 ? -1 : 1);
          }
        }
      }
      prevStroke = { x, y, t: now, cx: e.clientX, cy: e.clientY };
      if (
        downPoint &&
        Math.hypot(e.clientX - downPoint.x, e.clientY - downPoint.y) > 15
      ) {
        dragged = true;
        window.clearTimeout(holdTimer);
      }
    }

    // Mini softies (skip canvas clear/physics when empty)
    let babies = [];
    let babyTexture = null;
    let miniTime = 0;
    let miniSerial = 0;
    const groundY = () => burstH - (burstW < 600 ? 62 : 76);

    function makeBaby() {
      const c = document.createElement('canvas');
      c.width = c.height = 320;
      const b = c.getContext('2d');
      b.save();
      b.beginPath();
      b.arc(160, 160, 146, 0, Math.PI * 2);
      b.clip();
      const base = b.createRadialGradient(112, 90, 10, 160, 160, 150);
      for (const [stop, color] of FUR_PALETTE.miniBaseStops) {
        base.addColorStop(stop, color);
      }
      b.fillStyle = base;
      b.fillRect(0, 0, 320, 320);
      b.drawImage(img, 420, 435, 340, 340, 0, 0, 320, 320);
      const shade = b.createRadialGradient(114, 105, 14, 160, 165, 155);
      for (const [stop, color] of FUR_PALETTE.miniShadeStops) {
        shade.addColorStop(stop, color);
      }
      b.fillStyle = shade;
      b.fillRect(0, 0, 320, 320);
      b.restore();
      b.lineCap = 'round';
      for (let i = 0; i < miniHairBudget; i++) {
        const a = rand() * Math.PI * 2;
        const r = 138 + rand() * 9;
        const x = 160 + Math.cos(a) * r;
        const y = 160 + Math.sin(a) * r;
        const l = 5 + rand() * 9;
        const ex = Math.cos(a) * l;
        const ey = Math.sin(a) * l;
        b.strokeStyle =
          FUR_PALETTE.miniRimHairs[i % FUR_PALETTE.miniRimHairs.length];
        b.globalAlpha = 0.58;
        b.lineWidth = 0.25 + rand() * 0.32;
        b.beginPath();
        b.moveTo(x, y);
        b.quadraticCurveTo(
          x + ex * 0.6 - ey * 0.15,
          y + ey * 0.6 + ex * 0.15,
          x + ex,
          y + ey,
        );
        b.stroke();
      }
      b.globalAlpha = 1;
      return c;
    }

    function clearMinis() {
      for (const m of babies) m.el.remove();
      babies = [];
      miniClear.hidden = true;
      stage.dataset.babyActive = 'false';
      stage.dataset.miniCount = '0';
      if (babyCtx && babyCanvas.width && babyCanvas.height) {
        babyCtx.setTransform(1, 0, 0, 1, 0, 0);
        babyCtx.clearRect(0, 0, babyCanvas.width, babyCanvas.height);
      }
    }

    listen(miniClear, 'click', clearMinis);

    function addMini(m) {
      const el = document.createElement('button');
      el.className = 'living-footer__mini-grab';
      el.type = 'button';
      el.setAttribute(
        'aria-label',
        `Mini Softie ${++miniSerial}: drag or use arrow keys to move, space to bounce`,
      );
      el.style.width = el.style.height = `${m.rad * 2}px`;
      el.style.visibility = 'hidden';
      m.el = el;
      miniControls.append(el);

      function local(e) {
        syncRects();
        return [e.clientX - footerRect.left, e.clientY - footerRect.top];
      }

      listen(el, 'pointerdown', (e) => {
        if (m.grab !== null) return;
        e.preventDefault();
        e.stopPropagation();
        const [x, y] = local(e);
        m.grab = e.pointerId;
        m.offX = m.x - x;
        m.offY = m.y - y;
        m.samples = [{ x: m.x, y: m.y, t: performance.now() }];
        m.vx = m.vy = 0;
        el.setPointerCapture(e.pointerId);
        el.style.cursor = 'grabbing';
        lastInteraction = performance.now();
      });

      listen(el, 'pointermove', (e) => {
        if (m.grab !== e.pointerId) return;
        const [x, y] = local(e);
        m.x = clamp(x + m.offX, m.rad, burstW - m.rad);
        m.y = clamp(y + m.offY, m.rad, groundY() - m.rad);
        const t = performance.now();
        m.samples.push({ x: m.x, y: m.y, t });
        m.samples = m.samples.filter((p) => t - p.t < 140);
        m.vx = m.vy = 0;
      });

      function release(e, cancel = false) {
        if (m.grab !== e.pointerId) return;
        const t = performance.now();
        const p = m.samples[0];
        const q = m.samples.at(-1);
        const d = p && q ? Math.max(0.025, (t - p.t) / 1000) : 1;
        const fresh = q && t - q.t < 100;
        if (!cancel && fresh && p && q) {
          m.vx = clamp((q.x - p.x) / d, -1100, 1100);
          m.vy = clamp((q.y - p.y) / d, -1000, 1000);
        } else {
          m.vx = m.vy = 0;
        }
        m.grab = null;
        el.style.cursor = 'grab';
        if (el.hasPointerCapture(e.pointerId)) {
          el.releasePointerCapture(e.pointerId);
        }
      }

      listen(el, 'pointerup', (e) => release(e));
      listen(el, 'pointercancel', (e) => release(e, true));
      listen(el, 'lostpointercapture', (e) => release(e, true));
      listen(el, 'keydown', (e) => {
        const dir = {
          ArrowLeft: [-230, 0],
          ArrowRight: [230, 0],
          ArrowUp: [0, -430],
          ArrowDown: [0, 180],
          ' ': [0, -460],
          Enter: [0, -460],
        }[e.key];
        if (!dir) return;
        e.preventDefault();
        m.vx += dir[0];
        m.vy += dir[1];
        lastInteraction = performance.now();
      });
    }

    function spawnBaby(e) {
      if (reduce.matches || !ready) return;
      syncRects();
      const now = performance.now();
      const total = footerRect.width < 600 ? 10 : 16;
      const base = clamp(footerRect.width * 0.022, 13, 28);
      const x0 = clamp(
        e.clientX - footerRect.left,
        base + 8,
        footerRect.width - base - 8,
      );
      const y0 = clamp(
        e.clientY - footerRect.top,
        base + 8,
        groundY() - base - 35,
      );
      for (let i = 0; i < total; i++) {
        const r = base * (0.82 + rand() * 0.32);
        const spread = (i / (total - 1) - 0.5) * 2;
        const angle = -Math.PI / 2 + spread * 1.25;
        const speed = 170 + rand() * 270;
        const m = {
          x: clamp(x0 + spread * base * 0.7, r, footerRect.width - r),
          y: y0 + (rand() - 0.5) * 8,
          rad: r,
          vx: Math.cos(angle) * speed + (rand() - 0.5) * 100,
          vy: Math.sin(angle) * speed,
          appear: now + i * 29,
          roll: rand() * 6.28,
          grab: null,
          squish: 0,
          sv: 0,
        };
        addMini(m);
        babies.push(m);
      }
      while (babies.length > 48) {
        const i = babies.findIndex((m) => m.grab === null);
        if (i < 0) break;
        babies[i].el.remove();
        babies.splice(i, 1);
      }
      miniClear.hidden = false;
      stage.dataset.babies = String(Number(stage.dataset.babies || 0) + total);
      stage.dataset.babyActive = 'true';
      squashVelocity -= 0.22;
      furAudio.puff();
    }

    function stepMinis(dt, now) {
      const floor = groundY();
      const w = burstW;
      const gravity = 1080;
      const live = babies.filter((m) => now >= m.appear);
      for (const m of live) {
        if (m.grab !== null) continue;
        const r = m.rad;
        const settled =
          m.y >= floor - r - 0.5 &&
          Math.abs(m.vx) < 2 &&
          Math.abs(m.vy) < 2 &&
          Math.abs(m.squish) < 0.005;
        if (settled) {
          m.vx = 0;
          m.vy = 0;
          m.squish = 0;
          continue;
        }
        m.vy += gravity * dt;
        m.vx *= Math.exp(-0.32 * dt);
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.x < r) {
          m.x = r;
          m.vx = Math.abs(m.vx) * 0.58;
        }
        if (m.x > w - r) {
          m.x = w - r;
          m.vx = -Math.abs(m.vx) * 0.58;
        }
        if (m.y < r) {
          m.y = r;
          m.vy = Math.abs(m.vy) * 0.45;
        }
        if (m.y > floor - r) {
          m.y = floor - r;
          if (m.vy > 55) {
            m.sv += clamp(m.vy / 125, 0, 5);
            m.vy = -m.vy * 0.47;
          } else {
            m.vy = 0;
          }
          m.vx *= Math.exp(-4.3 * dt);
        }
        m.roll += (m.vx / r) * dt * 0.6;
        m.sv += (-m.squish * 95 - m.sv * 15) * dt;
        m.squish = clamp(m.squish + m.sv * dt, -0.14, 0.28);
      }

      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < live.length; i++) {
          for (let j = i + 1; j < live.length; j++) {
            const a = live[i];
            const b = live[j];
            let dxM = b.x - a.x;
            let dyM = b.y - a.y;
            let d = Math.hypot(dxM, dyM);
            const min = (a.rad + b.rad) * 0.87;
            if (d >= min) continue;
            if (d < 0.01) {
              dxM = 1;
              dyM = 0;
              d = 1;
            }
            const nx = dxM / d;
            const ny = dyM / d;
            const ia = a.grab === null ? 1 : 0;
            const ib = b.grab === null ? 1 : 0;
            const sum = ia + ib;
            if (!sum) continue;
            const corr = ((min - d) * 0.75) / sum;
            a.x -= nx * corr * ia;
            a.y -= ny * corr * ia;
            b.x += nx * corr * ib;
            b.y += ny * corr * ib;
            const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rel < 0) {
              const impulse = (-rel * 1.25) / sum;
              a.vx -= impulse * nx * ia;
              a.vy -= impulse * ny * ia;
              b.vx += impulse * nx * ib;
              b.vy += impulse * ny * ib;
            }
          }
        }
      }

      for (const m of live) {
        if (m.grab !== null) continue;
        m.x = clamp(m.x, m.rad, w - m.rad);
        m.y = clamp(m.y, m.rad, floor - m.rad);
        if (m.y >= floor - m.rad && m.vy > 0) m.vy = 0;
      }
    }

    function drawBaby(now) {
      if (!babyCtx || !babies.length) return;
      const w = burstW;
      const h = burstH;
      const d = burstDpr;
      if (
        babyCanvas.width !== Math.round(w * d) ||
        babyCanvas.height !== Math.round(h * d)
      ) {
        babyCanvas.width = Math.round(w * d);
        babyCanvas.height = Math.round(h * d);
      }
      const b = babyCtx;
      b.setTransform(d, 0, 0, d, 0, 0);
      b.clearRect(0, 0, w, h);
      const elapsed = Math.min(0.09, Math.max(0, (now - (miniTime || now)) / 1000));
      miniTime = now;
      if (reduce.matches) {
        clearMinis();
        return;
      }
      if (!babyTexture) babyTexture = makeBaby();
      const n = Math.max(1, Math.ceil(elapsed / 0.016));
      for (let i = 0; i < n; i++) stepMinis(elapsed / n, now);

      let grounded = 0;
      for (const m of babies) {
        if (now < m.appear) continue;
        const r = m.rad;
        const x = m.x;
        const y = m.y;
        const life = clamp((now - m.appear) / 150, 0, 1);
        const q = m.squish;
        const height = Math.max(0, groundY() - y - r);
        if (height < 2) grounded++;

        b.save();
        b.translate(x, y + q * r * 0.55);
        b.scale((1 + q * 0.75) * life, (1 - q) * life);
        b.save();
        b.rotate(m.roll);
        b.drawImage(babyTexture, -r, -r, r * 2, r * 2);
        b.restore();
        for (const k of [-1, 1]) {
          const xx = k * r * 0.245;
          const yy = -r * 0.13;
          const er = r * 0.225;
          const g = b.createRadialGradient(
            xx - er * 0.28,
            yy - er * 0.3,
            0,
            xx,
            yy,
            er,
          );
          for (const [stop, color] of FUR_PALETTE.miniEyeStops) {
            g.addColorStop(stop, color);
          }
          b.fillStyle = g;
          b.beginPath();
          b.arc(xx, yy, er, 0, Math.PI * 2);
          b.fill();
          b.fillStyle = FUR_PALETTE.miniPupil;
          b.beginPath();
          b.arc(
            xx + clamp(m.vx / 1200, -0.17, 0.17) * er,
            yy - er * 0.06,
            er * 0.44,
            0,
            Math.PI * 2,
          );
          b.fill();
          b.fillStyle = FUR_PALETTE.miniCatchlight;
          b.beginPath();
          b.arc(xx - er * 0.14, yy - er * 0.23, er * 0.1, 0, Math.PI * 2);
          b.fill();
        }
        b.restore();
        m.el.style.visibility = 'visible';
        m.el.style.transform = `translate(${x - r}px,${y - r}px)`;
        m.el.style.zIndex = m.grab === null ? String(Math.round(y)) : '9999';
      }
      stage.dataset.miniCount = String(babies.length);
      stage.dataset.grounded = String(grounded);
      stage.dataset.babyActive = 'true';
    }

    // Wordmark fur fibers grown from the rendered Newsreader wordmark
    let logoFibers = [];
    let logoHover = false;
    let logoSize = [0, 0];

    function prepareLogo() {
      if (!logoCtx || !initialized) return;
      const textEl = brand.querySelector('.living-footer__wordmark-text');
      if (!textEl) return;
      const r = textEl.getBoundingClientRect();
      const w = Math.ceil(r.width);
      const h = Math.ceil(r.height);
      if (w < 1 || h < 1) return;

      const cs = getComputedStyle(textEl);
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const b = c.getContext('2d');
      b.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      b.fillStyle = FUR_PALETTE.wordmarkText;
      b.textBaseline = 'middle';
      b.fillText(textEl.textContent || 'Nazwa Az Zahra', 0, h * 0.54);

      const data = b.getImageData(0, 0, w, h).data;
      const at = (x, y) =>
        x >= 0 && y >= 0 && x < w && y < h ? data[(y * w + x) * 4 + 3] : 0;

      logoFibers = [];
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          if (at(x, y) < 130) continue;
          const dxL = at(x - 2, y) - at(x + 2, y);
          const dyL = at(x, y - 2) - at(x, y + 2);
          if (Math.hypot(dxL, dyL) < 75) continue;
          logoFibers.push({
            x: x + 12 + rand() - 0.5,
            y: y + 12 + rand() - 0.5,
            a: Math.atan2(dyL, dxL) + (rand() - 0.5) * 0.8,
            l: 2.5 + rand() * 5.2,
            p: rand() * 6.28,
            c: logoFibers.length % 2,
          });
        }
      }
      logoSize = [w + 24, h + 24];
      const d = Math.min(window.devicePixelRatio || 1, maxOverlayDpr);
      brandCanvas.width = Math.round(logoSize[0] * d);
      brandCanvas.height = Math.round(logoSize[1] * d);
    }

    function drawLogo(t) {
      if (!logoCtx || !logoHover || reduce.matches || !logoFibers.length) return;
      const [w, h] = logoSize;
      const b = logoCtx;
      b.setTransform(brandCanvas.width / w, 0, 0, brandCanvas.height / h, 0, 0);
      b.clearRect(0, 0, w, h);
      b.lineCap = 'round';
      b.lineWidth = 0.42;
      for (let j = 0; j < 2; j++) {
        b.beginPath();
        for (const f of logoFibers) {
          if (f.c !== j) continue;
          const a = f.a + Math.sin(t * 2.7 + f.p) * 0.22;
          const ex = Math.cos(a) * f.l;
          const ey = Math.sin(a) * f.l;
          b.moveTo(f.x, f.y);
          b.quadraticCurveTo(
            f.x + ex * 0.5 - ey * 0.15,
            f.y + ey * 0.5 + ex * 0.15,
            f.x + ex,
            f.y + ey,
          );
        }
        b.strokeStyle = FUR_PALETTE.wordmarkFur[j];
        b.globalAlpha = 0.82;
        b.stroke();
      }
      b.globalAlpha = 1;
    }

    listen(brand, 'pointerenter', () => {
      logoHover = true;
    });
    listen(brand, 'pointerleave', () => {
      logoHover = false;
      if (logoCtx) logoCtx.clearRect(0, 0, brandCanvas.width, brandCanvas.height);
    });
    listen(brand, 'focus', () => {
      logoHover = true;
    });
    listen(brand, 'blur', () => {
      logoHover = false;
      if (logoCtx) logoCtx.clearRect(0, 0, brandCanvas.width, brandCanvas.height);
    });

    // Primary fur fibers sampled from a downsampled 181x118 mask (64x faster)
    let fibers = [];
    const palette = FUR_PALETTE.guardHairs;

    function prepareFibers() {
      const sw = 181;
      const sh = 118;
      const tmp = document.createElement('canvas');
      tmp.width = sw;
      tmp.height = sh;
      const c = tmp.getContext('2d', { willReadFrequently: true });
      c.drawImage(img, 0, 0, sw, sh);
      const d = c.getImageData(0, 0, sw, sh).data;
      let count = 0;
      while (fibers.length < fiberBudget && count++ < fiberBudget * 6) {
        const x = 8 + rand() * (W - 16);
        const y = 8 + rand() * (H - 16);
        const ix = Math.min(sw - 1, ((x / W) * sw) | 0);
        const iy = Math.min(sh - 1, ((y / H) * sh) | 0);
        const i = (iy * sw + ix) * 4;
        if (d[i + 3] < 165) continue;
        const sx = x - 665;
        const sy = y - 235;
        const angle =
          Math.atan2(sy + Math.sin(x * 0.018 + y * 0.012) * 37, sx) +
          (rand() - 0.5) * 0.28;
        const l = 22 + rand() * 12;
        const lum = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
        const color =
          lum > 224 ? 5 : lum > 208 ? 1 : lum > 192 ? 0 : lum > 176 ? 2 : lum > 158 ? 4 : 3;
        fibers.push({
          x,
          y,
          baseEx: Math.cos(angle) * l,
          baseEy: Math.sin(angle) * l,
          color,
          phase: rand() * 6.28,
          curv: (rand() - 0.5) * 0.24,
        });
      }
    }

    function displacement(x, y, t) {
      const edge = Math.min(1, y / 36, (H - y) / 40);
      const fall =
        Math.exp(-((x - px) ** 2 + (y - py) ** 2) / 19000) * active;
      const vx = x - px;
      const vy = y - py;
      const dist = Math.max(50, Math.hypot(vx, vy));
      const pet = clamp(1 - (t * 1000 - petAt) / 1200, 0, 1);
      const windX =
        3.0 * Math.sin(y * 0.013 + x * 0.007 - t * 1.65) +
        1.4 * Math.cos(x * 0.02 - y * 0.009 + t * 2.15);
      const windY = 2.2 * Math.sin(x * 0.011 - y * 0.006 + t * 1.25);
      const [cx, cy] = grooming(x, y);
      let wx = 0;
      let wy = 0;
      for (const g of gusts) {
        const age = t - g.t / 1000;
        const along = (x - g.x) * g.ux + (y - g.y) * g.uy;
        const band = along - age * 900 + 70;
        const amp =
          Math.exp((-band * band) / 24000) *
          Math.sin(band * 0.024) *
          Math.max(0, 1 - age / 1.9) *
          24;
        wx += g.ux * amp;
        wy += g.uy * amp;
      }
      return [
        (windX +
          (vx / dist) * fall * (5 + pet * 3) +
          cx * 0.35 +
          wx * 0.35) *
          edge,
        (windY +
          (vy / dist) * fall * (4 + pet * 2) +
          cy * 0.35 +
          wy * 0.35) *
          edge,
      ];
    }

    function resize() {
      syncRects();
      const dpr = Math.min(window.devicePixelRatio || 1, maxFurDpr);
      const w = Math.max(1, Math.min(1280, Math.round(stageRect.width * dpr)));
      const h = Math.max(1, Math.round((w / W) * H));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        lastPaint = -1;
      }
      if (ready && visible && !reduce.matches) {
        paint(performance.now() / 1000);
      }
    }

    function tri(sx0, sy0, ax, ay, bx, by, cx0, cy0, flip, scaleX, scaleY) {
      const u = flip ? -dx : dx;
      const v = flip ? -dy : dy;
      const a = (bx - ax) / u;
      const b = (by - ay) / u;
      const c = (cx0 - ax) / v;
      const d = (cy0 - ay) / v;
      const e = ax - a * sx0 - c * sy0;
      const f = ay - b * sx0 - d * sy0;
      const mx = (ax + bx + cx0) / 3;
      const my = (ay + by + cy0) / 3;
      const expand = (x, y) => {
        const l = Math.max(1, Math.hypot(x - mx, y - my));
        return [x + ((x - mx) / l) * 0.7, y + ((y - my) / l) * 0.7];
      };
      const p = expand(ax, ay);
      const q = expand(bx, by);
      const r = expand(cx0, cy0);
      ctx.save();
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      ctx.beginPath();
      ctx.moveTo(...p);
      ctx.lineTo(...q);
      ctx.lineTo(...r);
      ctx.closePath();
      ctx.clip();
      ctx.setTransform(
        a * scaleX,
        b * scaleY,
        c * scaleX,
        d * scaleY,
        e * scaleX,
        f * scaleY,
      );
      const x0 = Math.max(0, Math.min(sx0, sx0 + u) - 2);
      const y0 = Math.max(0, Math.min(sy0, sy0 + v) - 2);
      const x1 = Math.min(W, Math.max(sx0, sx0 + u) + 2);
      const y1 = Math.min(H, Math.max(sy0, sy0 + v) + 2);
      ctx.drawImage(img, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
      ctx.restore();
    }

    function paint(t) {
      if (!ready || reduce.matches) return;
      const sx = canvas.width / W;
      const sy = canvas.height / H;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';
      for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= cols; i++) {
          const x = i * dx;
          const y = j * dy;
          const [u, v] = displacement(x, y, t);
          const k = 2 * (j * (cols + 1) + i);
          verts[k] = x + u;
          verts[k + 1] = y + v;
        }
      }
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = 2 * (j * (cols + 1) + i);
          const l = k + 2;
          const m = k + 2 * (cols + 1);
          const n = m + 2;
          tri(
            i * dx,
            j * dy,
            verts[k],
            verts[k + 1],
            verts[l],
            verts[l + 1],
            verts[m],
            verts[m + 1],
            false,
            sx,
            sy,
          );
          tri(
            (i + 1) * dx,
            (j + 1) * dy,
            verts[n],
            verts[n + 1],
            verts[m],
            verts[m + 1],
            verts[l],
            verts[l + 1],
            true,
            sx,
            sy,
          );
        }
      }

      ctx.setTransform(sx, 0, 0, sy, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineWidth = 0.45;
      const paths = palette.map(() => new Path2D());
      for (const h of fibers) {
        const [u, v] = displacement(h.x, h.y, t);
        const x = h.x + u;
        const y = h.y + v;
        const comb = grooming(h.x, h.y);
        const ex = h.baseEx + comb[0] * 0.45;
        const ey = h.baseEy + comb[1] * 0.45;
        const fall =
          Math.exp(-((h.x - px) ** 2 + (h.y - py) ** 2) / 21000) * active;
        const w = Math.sin(t * 2.4 + h.phase) * 2.8 + u * 0.5 + fall * 2.5;
        const wy = Math.cos(t * 2 + h.phase) * 2.1 + v * 0.45;
        const p = paths[h.color];
        p.moveTo(x, y);
        p.bezierCurveTo(
          x + ex * 0.28,
          y + ey * 0.28,
          x + ex * 0.72 - ey * h.curv + w * 0.5,
          y + ey * 0.72 + ex * h.curv + wy * 0.5,
          x + ex + w,
          y + ey + wy,
        );
      }
      ctx.globalAlpha = 0.25;
      for (let i = 0; i < paths.length; i++) {
        ctx.strokeStyle = palette[i];
        ctx.stroke(paths[i]);
      }
      ctx.globalAlpha = 1;
      stage.classList.add('is-ready');
      frames++;
      canvas.dataset.frames = String(frames);
    }

    function start() {
      if (!disposed && !raf && ready && visible && !document.hidden && !reduce.matches) {
        lastFrame = performance.now();
        raf = window.requestAnimationFrame(frame);
      }
    }

    function stop() {
      if (raf) window.cancelAnimationFrame(raf);
      raf = 0;
    }

    function frame(now) {
      raf = 0;
      if (disposed || !visible || document.hidden || reduce.matches) return;

      const t = now / 1000;
      const rawDtMs = now - lastFrame;
      const dt = Math.min(0.05, Math.max(0.001, rawDtMs / 1000));
      lastFrame = now;

      // Hysteresis for adaptive fur cadence
      if (rawDtMs > 24) {
        slowFrames++;
        fastFrames = 0;
        if (slowFrames >= 3) furIntervalMs = 66;
      } else {
        fastFrames++;
        slowFrames = 0;
        if (fastFrames >= 12) {
          furIntervalMs = targetActive || combStrength > 0.1 || gusts.length ? 33 : 50;
        }
      }

      px = mix(px, tx, 0.12);
      py = mix(py, ty, 0.12);
      active = mix(active, targetActive, 0.11);

      const decay = Math.exp(-dt / 3.2);
      for (let i = 0; i < combX.length; i++) {
        combX[i] *= decay;
        combY[i] *= decay;
      }
      combStrength *= decay;
      if (combStrength < 0.08) setGroomedAttr('false');
      gusts = gusts.filter((g) => now - g.t < 1900);

      const idle = now - lastInteraction;
      const sleepTarget = clamp((idle - 8500) / 3500, 0, 1);
      sleep = mix(sleep, sleepTarget, 1 - Math.exp(-dt * 3));
      const surprise = clamp(1 - (now - wakeAt) / 750, 0, 1);
      const pet = clamp(1 - (now - petAt) / 1000, 0, 1);

      squashVelocity += (-squash * 48 - squashVelocity * 12) * dt;
      squash = clamp(squash + squashVelocity * dt, -0.045, 0.055);
      swayVelocity += (-sway * 48 - swayVelocity * 15) * dt;
      sway = clamp(sway + swayVelocity * dt, -3, 3);

      const breathe = Math.sin(t * (sleep > 0.5 ? 1.5 : 2.1)) * 0.003;
      const pulse =
        Math.sin(t * 4.2 + Math.max(0, squash) * 6) *
        Math.min(0.008, Math.abs(squash) * 0.045);
      stage.style.setProperty('--sx', String(1 + squash * 0.65 - breathe + pulse));
      stage.style.setProperty(
        '--sy',
        String(1 - squash * 0.9 + breathe - pulse * 0.82),
      );
      stage.style.setProperty('--sway', `${sway}px`);
      stage.style.setProperty(
        '--tilt',
        `${clamp(sway * 0.04, -0.35, 0.35)}deg`,
      );
      stage.style.setProperty('--lift', `${-surprise * 2}px`);

      const xx =
        stageRect.left +
        (tx / W) * stageRect.width -
        (eyesRect.left + eyesRect.width / 2);
      const yy =
        stageRect.top +
        (ty / H) * stageRect.height -
        (eyesRect.top + eyesRect.height / 2);
      const dist = Math.max(1, Math.hypot(xx, yy));

      gx = mix(
        gx,
        (xx / dist) * Math.min(pupilRange, dist * 0.065) * active * (1 - sleep) -
          3 * (1 - active),
        0.14,
      );
      gy = mix(
        gy,
        (yy / dist) * Math.min(pupilRange, dist * 0.065) * active * (1 - sleep) -
          2 * (1 - active),
        0.14,
      );

      let blink = 0;
      const age = now - blinkAt;
      if (age >= 0 && age < 220) {
        blink = Math.sin((age / 220) * Math.PI);
      } else if (age >= 220) {
        blinkAt = now + 2600 + rand() * 3400;
      }
      blink = surprise > 0.25 ? 0 : Math.max(blink, pet * 0.88, sleep * 0.99);

      mood =
        surprise > 0.25
          ? 'startled'
          : sleep > 0.8
            ? 'sleeping'
            : sleep > 0.2
              ? 'drowsy'
              : pet > 0.25
                ? 'happy'
                : 'curious';
      if (lastMood !== mood) {
        lastMood = mood;
        stage.dataset.mood = mood;
      }
      eyes.style.setProperty('--eye-scale', String(1 + surprise * 0.1));
      pupils.forEach((p) => {
        p.style.setProperty('--gx', `${gx}px`);
        p.style.setProperty('--gy', `${gy}px`);
      });
      lids.forEach((l) => {
        l.style.transform = `translateY(${-(1 - blink) * 105}%)`;
      });

      drawBurst(now);
      drawBaby(now);
      drawLogo(t);
      if (now - lastPaint >= furIntervalMs) {
        lastPaint = now;
        paint(t);
      }
      start();
    }

    function pointer(e) {
      if (!stageRect.width || !stageRect.height) return;
      tx = ((e.clientX - stageRect.left) / stageRect.width) * W;
      ty = ((e.clientY - stageRect.top) / stageRect.height) * H;
      targetActive = 1;
    }

    listen(window, 'scroll', syncRects, { passive: true });
    listen(footer, 'pointerenter', syncRects, { passive: true });
    listen(footer, 'pointermove', pointer, { passive: true });
    listen(footer, 'pointerleave', () => {
      targetActive = 0;
    });
    listen(petButton, 'pointermove', stroke, { passive: true });
    listen(petButton, 'pointerleave', () => {
      prevStroke = null;
    });

    listen(petButton, 'pointerdown', (e) => {
      syncRects();
      pointer(e);
      const now = performance.now();
      if (sleep > 0.2) {
        wakeAt = now;
        sleep = 0;
      }
      lastInteraction = now;
      downPoint = { x: e.clientX, y: e.clientY };
      held = false;
      dragged = false;
      suppressClick = false;
      window.clearTimeout(holdTimer);
      squashVelocity += 0.2;
      swayVelocity += (e.clientX < window.innerWidth * 0.5 ? -1 : 1) * 0.25;
      holdTimer = window.setTimeout(() => {
        if (downPoint && !dragged) {
          held = true;
          suppressClick = true;
          spawnBaby(e);
        }
      }, 620);
    });

    function endHold(e) {
      window.clearTimeout(holdTimer);
      if (held || dragged) suppressClick = true;
      downPoint = null;
      if (e.pointerType !== 'mouse') {
        targetActive = 0;
        prevStroke = null;
      }
    }

    listen(petButton, 'pointerup', endHold);
    listen(petButton, 'pointercancel', endHold);
    listen(petButton, 'pointerleave', (e) => {
      if (downPoint) endHold(e);
    });

    listen(petButton, 'click', (e) => {
      if (suppressClick && e.detail !== 0) {
        suppressClick = false;
        return;
      }
      const now = performance.now();
      if (sleep > 0.2) {
        wakeAt = now;
        sleep = 0;
      }
      lastInteraction = now;
      if (now - wakeAt > 750) petAt = now;
      squashVelocity += 0.35;
      swayVelocity += (e.clientX < window.innerWidth * 0.5 ? -1 : 1) * 0.35;
      releaseFur(e);
      furAudio.puff();
    });

    listen(petButton, 'dblclick', () => {
      combX.fill(0);
      combY.fill(0);
      combStrength = 0;
      setGroomedAttr('false');
      stage.dataset.resets = String(Number(stage.dataset.resets || 0) + 1);
      squashVelocity -= 0.12;
    });

    function initEngine() {
      if (disposed || initialized || reduce.matches) return;
      if (!img.complete || !img.naturalWidth) return;
      initialized = true;
      try {
        prepareFibers();
        ready = true;
        burstResize();
        resize();
        document.fonts.ready.then(() => {
          if (!disposed) prepareLogo();
        });
        observeSize(burstResize, footer);
        observeSize(resize, stage);
        observeSize(prepareLogo, brand);
        if (visible) start();
      } catch (err) {
        console.warn('Softie texture fallback:', err);
        stage.classList.remove('is-ready');
        ready = false;
        stop();
      }
    }

    function scheduleInit() {
      if (disposed || initialized || initScheduled || reduce.matches) return;
      initScheduled = true;
      const run = () => {
        if (disposed) return;
        if (img.complete && img.naturalWidth) initEngine();
        else listen(img, 'load', initEngine, { once: true });
      };
      if ('requestIdleCallback' in window) {
        idleHandle = window.requestIdleCallback(run, { timeout: 250 });
      } else {
        idleHandle = window.setTimeout(run, 0);
      }
    }

    observeView(
      (entries) => {
        nearViewport = entries[0]?.isIntersecting ?? false;
        if (nearViewport) scheduleInit();
      },
      footer,
      { rootMargin: '350px 0px' },
    );

    observeView(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) {
          syncRects();
          if (!initialized && !reduce.matches && img.complete && img.naturalWidth) {
            initEngine();
          }
          start();
        } else {
          stop();
          furAudio.quietRustle();
        }
      },
      footer,
      { threshold: 0 },
    );

    listen(document, 'visibilitychange', () => {
      if (document.hidden) {
        stop();
        furAudio.quietRustle();
      } else {
        start();
      }
    });

    listen(reduce, 'change', () => {
      if (reduce.matches) {
        stop();
        bits = [];
        clearMinis();
        drawBurst(performance.now());
        stage.classList.remove('is-ready');
      } else {
        if (!initialized && nearViewport) scheduleInit();
        resize();
        start();
      }
    });

    return () => {
      disposed = true;
      controller.abort();
      observers.forEach((o) => o.disconnect());
      stop();
      if (idleHandle) {
        if ('cancelIdleCallback' in window) window.cancelIdleCallback(idleHandle);
        else window.clearTimeout(idleHandle);
      }
      window.clearTimeout(holdTimer);
      clearMinis();
      stage.classList.remove('is-ready');
      furAudio.dispose();
    };
  }, [refs]);
}
