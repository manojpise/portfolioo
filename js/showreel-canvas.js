/**
 * Manoj Pise - Personal Engineering & Code Showreel Canvas
 * High-Performance, Lag-Free 60 FPS Visualizer
 * Renders animated code stream, telemetry waves, and developer branding.
 */

(function () {
  'use strict';

  function setupCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    let animationId;

    // Code snippets representative of Manoj Pise's engineering craft
    const codeLines = [
      { text: '// Manoj Pise — Junior Software Developer (Phoenix Group)', color: '#64748b' },
      { text: '#include <gst/gst.h>', color: '#38bdf8' },
      { text: '#include <QQuickItem>', color: '#38bdf8' },
      { text: 'class GimbalVideoController : public QObject {', color: '#c084fc' },
      { text: '    Q_OBJECT', color: '#facc15' },
      { text: 'public:', color: '#f43f5e' },
      { text: '    void initGstPipeline(const QString &rtspUri);', color: '#34d399' },
      { text: '    void processSharedMemoryFrame(uint8_t *shmPtr);', color: '#34d399' },
      { text: '};', color: '#c084fc' },
      { text: '', color: '' },
      { text: '@app.route("/api/v1/ledger/transact", methods=["POST"])', color: '#fb923c' },
      { text: '@jwt_required(role="systems_admin")', color: '#facc15' },
      { text: 'def process_idempotent_tx():', color: '#60a5fa' },
      { text: '    payload = request.get_json()', color: '#f8fafc' },
      { text: '    lock = redis_client.acquire_lock(payload["tx_id"])', color: '#38bdf8' },
      { text: '    dynamodb.put_item(TableName="ProductionLedger", Item=payload)', color: '#34d399' },
      { text: '    return jsonify(status="ZERO_DEFECT", latency="8.4ms")', color: '#4ade80' },
      { text: '', color: '' },
      { text: '// Published in IJDSAI Vol. 02, Nov 2024 — First Author', color: '#64748b' },
      { text: 'ipfs.dag.put(cid, { consensus: "POW_STORAGE", sha256_verified: true })', color: '#818cf8' },
      { text: '// 200+ LeetCode Solutions & 5-Star HackerRank Python', color: '#a78bfa' },
      { text: 'def optimize_pipeline(stream: FrameQueue) -> None:', color: '#38bdf8' }
    ];

    // Lightweight Particle Constellation (18 nodes for 60fps lock)
    const particles = [];
    const numParticles = 18;

    function initParticles(w, h) {
      particles.length = 0;
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 1.5 + 1
        });
      }
    }

    let logicalW = 1280;
    let logicalH = 720;
    let needsResize = true;

    function updateResolution() {
      const parent = canvas.parentElement;
      const pw = parent ? parent.clientWidth : window.innerWidth;
      // Use window max height for hero card so height changes during scroll DO NOT resize canvas
      const ph = Math.max(500, Math.floor(window.innerHeight * 0.85));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5); // Cap at 1.5 for buttery 60fps

      logicalW = pw;
      logicalH = ph;
      canvas.width = Math.floor(pw * dpr);
      canvas.height = Math.floor(ph * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      initParticles(logicalW, logicalH);
      needsResize = false;
    }

    // Window resize debounced
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        needsResize = true;
      }, 100);
    });

    let time = 0;
    let scrollCodeOffset = 0;

    // Fast scroll detection to prioritize Lenis frame rate
    let isFastScrolling = false;
    let scrollTimeout = null;
    window.addEventListener('scroll', () => {
      isFastScrolling = true;
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isFastScrolling = false;
      }, 120);
    }, { passive: true });

    function render() {
      if (needsResize) {
        updateResolution();
      }

      const w = logicalW;
      const h = logicalH;

      time += 0.02;
      scrollCodeOffset = (scrollCodeOffset + 0.35) % (codeLines.length * 24);

      // 1. Dark Sleek Editorial Background (Cosmos Studio Obsidian)
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#0a0a0c');
      bgGrad.addColorStop(0.5, '#0f1115');
      bgGrad.addColorStop(1, '#08080a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. Animated Code Stream Column (Left Side)
      ctx.save();
      ctx.font = '11px "JetBrains Mono", monospace';
      const startY = 32 - scrollCodeOffset;

      ctx.beginPath();
      ctx.rect(0, 0, Math.min(w * 0.62, 540), h);
      ctx.clip();

      for (let loop = 0; loop < 3; loop++) {
        codeLines.forEach((line, idx) => {
          const y = startY + (loop * codeLines.length + idx) * 24;
          if (y > -20 && y < h + 20) {
            ctx.fillStyle = line.color || '#94a3b8';
            ctx.globalAlpha = 0.45;
            ctx.fillText(line.text, 28, y);
          }
        });
      }
      ctx.restore();
      ctx.globalAlpha = 1.0;

      // 3. Real-Time Sine Stream Waveforms (Right / Center)
      ctx.save();
      ctx.lineWidth = 1.5;

      // Wave 1: Cyan
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.28)';
      ctx.beginPath();
      const step = isFastScrolling ? 12 : 8;
      for (let x = 0; x < w; x += step) {
        const y = h * 0.55 + Math.sin(x * 0.012 + time) * 35 + Math.cos(x * 0.006 + time * 1.5) * 20;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Wave 2: Emerald Green
      ctx.strokeStyle = 'rgba(34, 197, 94, 0.38)';
      ctx.beginPath();
      for (let x = 0; x < w; x += step) {
        const y = h * 0.6 + Math.sin(x * 0.009 - time * 1.2) * 45 + Math.sin(x * 0.018 + time) * 15;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // 4. Particle Constellation Nodes (Optimized $O(N)$ with squared distance)
      if (!isFastScrolling) {
        ctx.save();
        const maxDistSq = 10000; // 100px squared
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;

          ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < maxDistSq) {
              const alpha = 0.12 * (1 - Math.sqrt(distSq) / 100);
              ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
        ctx.restore();
      }

      // 5. Monogram Watermark (Top Right)
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      const headerTag = 'MANOJ PISE // JUNIOR SOFTWARE DEVELOPER // REEL 2026';
      if (w > 620) {
        ctx.fillText(headerTag, w - 380, 32);
        ctx.fillStyle = 'rgba(34, 197, 94, 0.75)';
        ctx.fillText('● ZERO CRITICAL DEFECTS RECORD', w - 240, 52);
      }

      animationId = requestAnimationFrame(render);
    }

    animationId = requestAnimationFrame(render);
  }

  function init() {
    setupCanvas('showreel-canvas');
    setupCanvas('modal-showreel-canvas');
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
