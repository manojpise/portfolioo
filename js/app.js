(() => {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = id => document.getElementById(id);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const isMobileMQ = matchMedia('(max-width: 820px)');
  const coarsePointer = matchMedia('(pointer: coarse)');

  /* ==================== SAFE DOM HELPERS ==================== */
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === 'className') node.className = v;
      else if (k === 'textContent') node.textContent = v;
      else if (k === 'style' && typeof v === 'string') node.style.cssText = v;
      else if (k === 'dataset' && typeof v === 'object') {
        for (const [dk, dv] of Object.entries(v)) {
          if (dv != null) node.dataset[dk] = String(dv);
        }
      } else if (k.startsWith('on') && typeof v === 'function') {
        node.addEventListener(k.slice(2).toLowerCase(), v);
      } else {
        node.setAttribute(k, v === true ? '' : String(v));
      }
    }
    for (const child of children.flat()) {
      if (child == null || child === false) continue;
      node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  function svgIcon(id, width = 16, height = width, className = '') {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', String(width));
    svg.setAttribute('height', String(height));
    svg.setAttribute('aria-hidden', 'true');
    if (className) svg.setAttribute('class', className);
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', `#i-${id}`);
    svg.append(use);
    return svg;
  }

  /* ==================== TOAST & DISCRETE EXIT HELPERS ==================== */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) return false;
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  async function hideAnimated(node) {
    if (node.hidden) return;
    if (canTransitionDisplay() && !reducedMotion.matches) {
      node.hidden = true;
      return;
    }
    node.setAttribute('data-closing', '');
    const anims = node.getAnimations?.() || [];
    if (anims.length > 0 && !reducedMotion.matches) {
      await Promise.race([
        Promise.allSettled(anims.map(a => a.finished)),
        new Promise(r => setTimeout(r, 450))
      ]);
    }
    if (node.hasAttribute('data-closing')) {
      node.removeAttribute('data-closing');
      node.hidden = true;
    }
  }

  function showAnimated(node) {
    node.removeAttribute('data-closing');
    node.hidden = false;
  }

  let toastTimer;
  function showToast(msg) {
    const t = $('toast');
    t.textContent = msg;
    showAnimated(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { hideAnimated(t); }, 2300);
  }

  /* Lightweight mode: zero pointermove parallax or canvas displacement shaders */

  async function copyEmail() {
    const email = DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      const inp = el('input', { value: email, style: 'position:fixed;opacity:0' });
      document.body.append(inp);
      inp.select();
      document.execCommand?.('copy');
      inp.remove();
      showToast(`Copied ${email}`);
    }
  }

  /* ==================== LIVE CLOCK (Asia/Kolkata) ==================== */
  function updateClock() {
    const now = new Date();
    const tz = DATA.profile.timezone || 'Asia/Kolkata';
    const timeStr = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
    const lockDate = new Intl.DateTimeFormat('en-US', { timeZone: tz, weekday: 'long', month: 'long', day: 'numeric' }).format(now);
    const menuDay = new Intl.DateTimeFormat('en-GB', { timeZone: tz, weekday: 'short', day: 'numeric', month: 'short' }).format(now).replace(',', '');

    $('lock-time').textContent = timeStr;
    $('lock-date').textContent = lockDate;
    $('menu-time').textContent = timeStr;
    $('menu-date').textContent = menuDay;
    const ml = $('menu-bar').querySelector('.menu-left');
    if (ml) ml.dataset.mobileTime = timeStr;
  }
  updateClock();
  setInterval(updateClock, 15000);

  /* ==================== LOCK / UNLOCK (Interactive Notification + Slide to Unlock) ==================== */
  const slideTrack = $('slide-track');
  const slideKnob = $('slide-knob');
  const slideFill = $('slide-fill');
  const slideLabel = $('slide-label');
  const lockHint = $('lock-hint');
  const lockNotifs = $$('.lock-notif');
  let slideMax = 0;
  let slideProg = 0;
  let slideDragging = false;
  let slideStartX = 0;
  let slideMoved = false;
  let slideUnlockTimer = null;
  let pendingNotif = null; // { target: 'proj:ascii-pixel-boomerang', title: 'Ascii Pixel' }

  const DEFAULT_LOCK_HINT = 'Click a notification to preview, or slide right to unlock';

  function nudgeSlider() {
    if (!slideTrack || reducedMotion.matches) return;
    slideTrack.classList.remove('is-nudge');
    void slideTrack.offsetWidth;
    slideTrack.classList.add('is-nudge');
  }

  function setPendingNotif(target, title) {
    if (target && pendingNotif?.target === target) {
      pendingNotif = null;
    } else if (target) {
      pendingNotif = { target, title };
    } else {
      pendingNotif = null;
    }
    lockNotifs.forEach(btn => {
      const active = pendingNotif && btn.dataset.target === pendingNotif.target;
      btn.classList.toggle('is-pending', Boolean(active));
      btn.classList.toggle('is-dimmed', Boolean(pendingNotif && !active));
      btn.setAttribute('aria-pressed', String(Boolean(active)));
    });
    if (slideLabel) {
      slideLabel.textContent = pendingNotif ? `Slide to open ${pendingNotif.title}` : 'Slide to unlock';
    }
    if (slideKnob) {
      slideKnob.setAttribute('aria-label', pendingNotif ? `Slide right to open ${pendingNotif.title}` : 'Slide right to unlock portfolio');
    }
    if (slideTrack) {
      slideTrack.classList.toggle('has-pending', Boolean(pendingNotif));
    }
    if (lockHint) {
      lockHint.textContent = pendingNotif
        ? `Slide right to open ${pendingNotif.title} (click again to clear)`
        : DEFAULT_LOCK_HINT;
    }
    if (pendingNotif) {
      nudgeSlider();
      slideKnob?.focus({ preventScroll: true });
    }
  }

  lockNotifs.forEach(btn => {
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', e => {
      e.stopPropagation();
      setPendingNotif(btn.dataset.target, btn.dataset.title);
    });
  });

  // Clicking empty wallpaper while a notification is picked calms it down or gently reminds to slide
  $('lock-screen-hit')?.addEventListener('click', e => {
    if (e.target.closest('.lock-notif, .slide-track')) return;
    if (pendingNotif) {
      setPendingNotif(null, null);
    } else {
      nudgeSlider();
      if (lockHint) lockHint.textContent = 'Slide the handle right to unlock';
    }
  });

  function measureSlideMax() {
    if (!slideTrack || !slideKnob) return 0;
    const cs = getComputedStyle(slideTrack);
    const padL = parseFloat(cs.paddingLeft) || 4;
    const padR = parseFloat(cs.paddingRight) || 4;
    return Math.max(1, slideTrack.clientWidth - slideKnob.offsetWidth - padL - padR);
  }

  function applySlide(p) {
    slideProg = Math.max(0, Math.min(1, p));
    const x = slideProg * slideMax;
    if (slideKnob) {
      slideKnob.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      slideKnob.setAttribute('aria-valuenow', String(Math.round(slideProg * 100)));
    }
    if (slideFill) {
      const fillFrac = slideTrack && slideTrack.clientWidth
        ? Math.min(1, (x + (slideKnob?.offsetWidth || 38) + 4) / slideTrack.clientWidth)
        : slideProg;
      slideFill.style.transform = `scaleX(${slideProg === 0 ? 0 : fillFrac.toFixed(3)})`;
    }
    if (slideLabel) {
      slideLabel.style.opacity = String(Math.max(0, 1 - slideProg * 2.4));
    }
    if (slideTrack) {
      slideTrack.classList.toggle('is-ready', slideProg >= 0.78);
    }
  }

  function resetSlide(animate = true) {
    clearTimeout(slideUnlockTimer);
    slideUnlockTimer = null;
    slideMax = measureSlideMax();
    if (!animate && slideTrack) slideTrack.classList.add('is-dragging');
    applySlide(0);
    if (!animate && slideTrack) {
      void slideTrack.offsetWidth;
      slideTrack.classList.remove('is-dragging');
    }
    setPendingNotif(null, null);
  }

  function completeSlideUnlock() {
    slideMax = measureSlideMax();
    slideTrack?.classList.remove('is-dragging');
    slideTrack?.classList.add('is-ready');
    applySlide(1);
    const targetToOpen = pendingNotif?.target || null;
    const finish = () => {
      unlockDesktop();
      if (targetToOpen && targetToOpen.startsWith('proj:')) {
        const pid = targetToOpen.slice('proj:'.length);
        const found = DATA.projects.find(p => p.id === pid);
        if (found) {
          navigateTo('work', false);
          openWindow(targetToOpen, found);
        }
      }
      pendingNotif = null;
    };
    if (reducedMotion.matches) {
      finish();
      return;
    }
    clearTimeout(slideUnlockTimer);
    slideUnlockTimer = setTimeout(finish, 140);
  }

  if (slideKnob && slideTrack) {
    slideKnob.addEventListener('pointerdown', e => {
      if (!document.body.classList.contains('is-locked')) return;
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      slideMax = measureSlideMax();
      slideDragging = true;
      slideMoved = false;
      slideStartX = e.clientX - slideProg * slideMax;
      slideTrack.classList.remove('is-nudge');
      slideTrack.classList.add('is-dragging');
      slideKnob.setPointerCapture?.(e.pointerId);
    });

    window.addEventListener('pointermove', e => {
      if (!slideDragging) return;
      const dx = e.clientX - slideStartX;
      if (Math.abs(dx) > 4) slideMoved = true;
      applySlide(dx / slideMax);
    });

    const endDrag = e => {
      if (!slideDragging) return;
      slideDragging = false;
      slideTrack.classList.remove('is-dragging');
      try {
        if (slideKnob.hasPointerCapture?.(e.pointerId)) {
          slideKnob.releasePointerCapture(e.pointerId);
        }
      } catch { }
      if (slideProg >= 0.78) {
        completeSlideUnlock();
      } else {
        applySlide(0);
        if (!slideMoved) {
          nudgeSlider();
          if (lockHint) {
            lockHint.textContent = pendingNotif
              ? `Hold and drag right to open ${pendingNotif.title}`
              : 'Hold and drag the handle right to unlock';
          }
        }
      }
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    // Keyboard & assistive access (ArrowRight / End / Enter / Space)
    slideKnob.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'End' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        completeSlideUnlock();
      } else if (e.key === 'ArrowLeft' || e.key === 'Home') {
        e.preventDefault();
        applySlide(0);
      }
    });

    window.addEventListener('resize', () => {
      if (document.body.classList.contains('is-locked') && !slideDragging) {
        slideMax = measureSlideMax();
        applySlide(slideProg);
      }
    });
  }

  function unlockDesktop() {
    if (!document.body.classList.contains('is-locked')) return;
    document.body.classList.remove('is-locked');
    $('lock-screen').classList.add('is-unlocked');
    $('lock-screen').setAttribute('aria-hidden', 'true');
    restoreFinder();
    requestAnimationFrame(() => {
      updateSidebarPill();
      $('finder-title').focus({ preventScroll: true });
    });
  }

  function lockDesktop() {
    document.body.classList.add('is-locked');
    $('lock-screen').classList.remove('is-unlocked');
    $('lock-screen').removeAttribute('aria-hidden');
    closeMobileSidebar();
    resetSlide(false);
    setTimeout(() => $('slide-knob')?.focus({ preventScroll: true }), 140);
  }

  $('finder-close-btn').addEventListener('click', e => {
    e.stopPropagation();
    lockDesktop();
  });

  /* ==================== DYNAMIC ISLAND ==================== */
  const island = $('dynamic-island');
  const islandToggle = $('island-toggle');
  islandToggle.addEventListener('click', () => {
    const open = island.classList.toggle('is-open');
    islandToggle.setAttribute('aria-expanded', String(open));
  });
  island.addEventListener('mouseenter', () => islandToggle.setAttribute('aria-expanded', 'true'));
  island.addEventListener('mouseleave', () => {
    if (!island.classList.contains('is-open')) islandToggle.setAttribute('aria-expanded', 'false');
  });
  $('island-contact-btn').addEventListener('click', () => {
    island.classList.remove('is-open');
    islandToggle.setAttribute('aria-expanded', 'false');
    openWindow('contact');
  });

  /* ==================== GLOSSY YELLOW MACOS FOLDER ARTWORK ==================== */
  let folderGradSeq = 0;
  function createYellowFolder(peeks = []) {
    const ns = 'http://www.w3.org/2000/svg';
    const uid = `fg${++folderGradSeq}`;

    const backSvg = document.createElementNS(ns, 'svg');
    backSvg.setAttribute('viewBox', '0 0 80 60');
    backSvg.setAttribute('class', 'folder-back');
    backSvg.setAttribute('aria-hidden', 'true');

    const backDefs = document.createElementNS(ns, 'defs');
    const bg = document.createElementNS(ns, 'linearGradient');
    bg.setAttribute('id', `${uid}b`);
    bg.setAttribute('x1', '0'); bg.setAttribute('y1', '0'); bg.setAttribute('x2', '0'); bg.setAttribute('y2', '1');
    bg.innerHTML = `<stop offset="0%" stop-color="#f7d64f"/><stop offset="100%" stop-color="#d89d14"/>`;
    backDefs.append(bg);
    backSvg.append(backDefs);

    const backPath = document.createElementNS(ns, 'path');
    backPath.setAttribute('d', 'M2 12a6 6 0 0 1 6-6h19c3.2 0 4.6 3.5 8 3.5H72a6 6 0 0 1 6 6V52a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6Z');
    backPath.setAttribute('fill', `url(#${uid}b)`);
    backSvg.append(backPath);

    const peekWrap = el('div', { className: 'folder-peek', 'aria-hidden': 'true' });
    peeks.forEach(p => {
      if (p.type === 'img') {
        peekWrap.append(el('span', { className: 'peek-card' }, el('img', { src: p.src, alt: '' })));
      } else if (p.type === 'doc') {
        peekWrap.append(el('span', { className: 'peek-card peek-doc' }));
      } else if (p.type === 'mail') {
        peekWrap.append(el('span', { className: 'peek-card peek-mail' }, svgIcon('mail', 12)));
      } else if (p.type === 'green') {
        peekWrap.append(el('span', { className: 'peek-card peek-green' }, svgIcon('linkedin', 11)));
      } else if (p.type === 'dark') {
        peekWrap.append(el('span', { className: 'peek-card peek-dark' }, svgIcon('github', 12)));
      }
    });

    const frontSvg = document.createElementNS(ns, 'svg');
    frontSvg.setAttribute('viewBox', '0 0 80 44');
    frontSvg.setAttribute('class', 'folder-front');
    frontSvg.setAttribute('aria-hidden', 'true');
    frontSvg.innerHTML = `
      <defs>
        <linearGradient id="${uid}f" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff39b"/>
          <stop offset="38%" stop-color="#fbd94f"/>
          <stop offset="100%" stop-color="#e5aa14"/>
        </linearGradient>
        <linearGradient id="${uid}g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.52"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect x="1" y="2" width="78" height="41" rx="7.5" fill="url(#${uid}f)"/>
      <rect x="1.5" y="2.5" width="77" height="17" rx="7" fill="url(#${uid}g)"/>
      <rect x="1.5" y="2.5" width="77" height="1.5" rx="0.75" fill="#fffbe0" fill-opacity="0.88"/>
      <rect x="1" y="38.5" width="78" height="3" rx="1.5" fill="#9c6600" fill-opacity="0.22"/>`;

    return el('div', { className: 'mac-folder' }, backSvg, peekWrap, frontSvg);
  }

  function createProjectIconTile(project, size = 66) {
    const { bg, fg, glyph } = project.iconStyle;
    const isPhoto = Boolean(project.usePhotoCover && project.image);
    const tile = el('div', {
      className: `app-tile ${isPhoto ? '' : 'is-gloss'}`,
      style: `width:${size}px;height:${size}px;border-radius:${Math.round(size * 0.26)}px;background:${bg};color:${fg}`
    });
    if (isPhoto) {
      tile.append(el('img', { src: project.image, alt: '' }));
    } else {
      tile.append(svgIcon(glyph, Math.round(size * 0.44)));
    }
    return tile;
  }

  /* ==================== FINDER STATE & DATA MODEL ==================== */
  const state = {
    folder: 'home',
    history: ['home'],
    histIdx: 0,
    view: 'grid',
    sort: 'date',
    filter: 'all',
    search: '',
    selectedId: null,
    finderMinimized: false
  };

  function getFolderItems(folderId) {
    if (folderId === 'home') {
      return [
        {
          id: 'folder-work', kind: 'folder', target: 'work',
          name: 'Work', category: 'Folder', date: '2026', dateSort: 20261230,
          renderIcon: () => createYellowFolder([
            { type: 'mail' },
            { type: 'img', src: 'assets/images/forest.webp' },
            { type: 'dark' }
          ]),
          renderMini: () => el('span', { style: 'width:18px;height:14px;border-radius:3px;background:linear-gradient(#ffe566,#e5b122);display:block' })
        },
        {
          id: 'folder-about', kind: 'folder', target: 'about',
          name: 'About me', category: 'Folder', date: '2026', dateSort: 20261228,
          renderIcon: () => createYellowFolder([
            { type: 'img', src: DATA.profile.avatar },
            { type: 'doc' },
            { type: 'doc' }
          ]),
          renderMini: () => el('span', { style: 'width:18px;height:14px;border-radius:3px;background:linear-gradient(#ffe566,#e5b122);display:block' })
        },
        {
          id: 'folder-contact', kind: 'folder', target: 'contact',
          name: 'Contact me', category: 'Folder', date: '2026', dateSort: 20261225,
          renderIcon: () => createYellowFolder([
            { type: 'mail' },
            { type: 'green' },
            { type: 'dark' }
          ]),
          renderMini: () => el('span', { style: 'width:18px;height:14px;border-radius:3px;background:linear-gradient(#ffe566,#e5b122);display:block' })
        }
      ];
    }

    if (folderId === 'work') {
      return DATA.projects.map(p => ({
        id: `proj-${p.id}`,
        kind: 'project',
        project: p,
        name: p.shortTitle,
        fullName: p.title,
        category: p.categoryLabel,
        filterCat: p.category,
        date: String(p.year),
        dateSort: p.dateSort,
        searchText: `${p.title} ${p.shortTitle} ${p.summary} ${p.platform} ${p.tags.join(' ')} ${p.categoryLabel}`.toLowerCase(),
        renderIcon: () => createProjectIconTile(p, 66),
        renderMini: () => createProjectIconTile(p, 18)
      }));
    }

    if (folderId === 'about') {
      return [
        {
          id: 'doc-about', kind: 'window', winId: 'about-doc',
          name: 'About me.docx', category: 'Document', date: '2026', dateSort: 20261231,
          searchText: 'about manoj pise bio summary education services software developer pune',
          renderIcon: () => el('div', { className: 'app-tile-doc', 'aria-hidden': 'true' }, el('span'), el('span'), el('span'), el('span'), el('span')),
          renderMini: () => el('span', { style: 'width:14px;height:17px;border-radius:2px;background:#f2f2f5;display:block;border:1px solid rgba(0,0,0,.15)' })
        },
        {
          id: 'doc-exp', kind: 'window', winId: 'experience-doc',
          name: 'Experience.docx', category: 'Document', date: '2026', dateSort: 20261229,
          searchText: 'experience work bitmapper griffyn robotech edunet timeline career',
          renderIcon: () => el('div', { className: 'app-tile-doc', 'aria-hidden': 'true' }, el('span'), el('span'), el('span'), el('span'), el('span')),
          renderMini: () => el('span', { style: 'width:14px;height:17px;border-radius:2px;background:#f2f2f5;display:block;border:1px solid rgba(0,0,0,.15)' })
        },
        {
          id: 'doc-skills', kind: 'window', winId: 'skills-doc',
          name: 'Skills.json', category: 'Code File', date: '2026', dateSort: 20261227,
          searchText: 'skills python c++ qt qml fastapi django react typescript docker gstreamer webrtc',
          renderIcon: () => el('div', { className: 'app-tile-doc is-code', 'aria-hidden': 'true' }, svgIcon('code', 24)),
          renderMini: () => el('span', { style: 'width:15px;height:17px;border-radius:3px;background:#161d29;color:#7dd3fc;display:grid;place-items:center' }, svgIcon('code', 10))
        },
        {
          id: 'app-github', kind: 'window', winId: 'github-app',
          name: 'GitHub & Paper', category: 'Activity', date: '2026', dateSort: 20261224,
          searchText: 'github contributions heatmap repos ijdsai blockchain ipfs paper research',
          renderIcon: () => el('div', { className: 'app-tile app-tile-github is-gloss', 'aria-hidden': 'true' }, svgIcon('github', 34)),
          renderMini: () => el('span', { style: 'width:18px;height:18px;border-radius:5px;background:#1d1f24;color:#fff;display:grid;place-items:center' }, svgIcon('github', 12))
        }
      ];
    }

    if (folderId === 'contact') {
      return [
        {
          id: 'contact-mail', kind: 'window', winId: 'contact',
          name: 'Email', category: 'App', date: '2026', dateSort: 20261231,
          searchText: 'email contact compose message er.manojpise@gmail.com',
          renderIcon: () => el('div', { className: 'app-tile app-tile-mail is-gloss', 'aria-hidden': 'true' }, svgIcon('mail', 32)),
          renderMini: () => el('span', { style: 'width:18px;height:18px;border-radius:5px;background:#1778f2;color:#fff;display:grid;place-items:center' }, svgIcon('mail', 11))
        },
        {
          id: 'contact-linkedin', kind: 'external', href: DATA.profile.links.linkedin,
          name: 'LinkedIn', category: 'Link', date: '2026', dateSort: 20261229,
          searchText: 'linkedin profile connect message',
          renderIcon: () => el('div', { className: 'app-tile app-tile-video is-gloss', 'aria-hidden': 'true' }, svgIcon('linkedin', 30)),
          renderMini: () => el('span', { style: 'width:18px;height:18px;border-radius:5px;background:#1cb842;color:#fff;display:grid;place-items:center' }, svgIcon('linkedin', 11))
        },
        {
          id: 'contact-github', kind: 'external', href: DATA.profile.links.github,
          name: 'GitHub', category: 'Link', date: '2026', dateSort: 20261227,
          searchText: 'github profile repositories',
          renderIcon: () => el('div', { className: 'app-tile app-tile-github is-gloss', 'aria-hidden': 'true' }, svgIcon('github', 32)),
          renderMini: () => el('span', { style: 'width:18px;height:18px;border-radius:5px;background:#1f2126;color:#fff;display:grid;place-items:center' }, svgIcon('github', 11))
        }
      ];
    }

    return [];
  }

  function getAllSearchableItems() {
    const entries = [
      ...DATA.folders.map(f => ({
        title: f.sidebarLabel, sub: `Open ${f.label} folder`, kind: 'Folder',
        icon: () => el('span', { style: 'width:28px;height:22px;border-radius:5px;background:linear-gradient(#ffe566,#e5b122);display:block;flex:none' }),
        action: () => navigateTo(f.id)
      })),
      ...DATA.projects.map(p => ({
        title: p.title, sub: `${p.platform} · ${p.categoryLabel}`, kind: 'Project',
        icon: () => createProjectIconTile(p, 28),
        action: () => { navigateTo('work'); openWindow(`proj:${p.id}`, p); }
      })),
      {
        title: 'About me.docx', sub: 'Bio, education, services & philosophy', kind: 'Document',
        icon: () => el('span', { style: 'width:24px;height:28px;border-radius:5px;background:#f2f2f5;display:block;flex:none' }),
        action: () => openWindow('about-doc')
      },
      {
        title: 'Experience.docx', sub: 'Bitmapper, Griffyn Robotech & Edunet (2023–2026)', kind: 'Document',
        icon: () => el('span', { style: 'width:24px;height:28px;border-radius:5px;background:#f2f2f5;display:block;flex:none' }),
        action: () => openWindow('experience-doc')
      },
      {
        title: 'Skills.json', sub: 'Python, C++17, Qt/QML, FastAPI, Django, React, Docker', kind: 'Code',
        icon: () => el('span', { style: 'width:26px;height:26px;border-radius:7px;background:#161d29;color:#7dd3fc;display:grid;place-items:center;flex:none' }, svgIcon('code', 14)),
        action: () => openWindow('skills-doc')
      },
      {
        title: 'GitHub & IJDSAI Paper', sub: '224 contributions · 22 repos · IPFS blockchain paper', kind: 'Activity',
        icon: () => el('span', { style: 'width:26px;height:26px;border-radius:7px;background:#1c1e24;color:#fff;display:grid;place-items:center;flex:none' }, svgIcon('github', 15)),
        action: () => openWindow('github-app')
      },
      {
        title: 'Send an email', sub: DATA.profile.email, kind: 'Contact',
        icon: () => el('span', { style: 'width:26px;height:26px;border-radius:7px;background:#1778f2;color:#fff;display:grid;place-items:center;flex:none' }, svgIcon('mail', 14)),
        action: () => openWindow('contact')
      },
      {
        title: 'Copy email address', sub: DATA.profile.email, kind: 'Action',
        icon: () => el('span', { style: 'width:26px;height:26px;border-radius:7px;background:#3a3a40;color:#fff;display:grid;place-items:center;flex:none' }, svgIcon('copy', 13)),
        action: () => copyEmail()
      }
    ];
    return entries;
  }

  function runWithTransition(fn) {
    fn();
    if (!reducedMotion.matches) {
      const box = $('finder-items');
      box.classList.remove('is-switching');
      void box.offsetWidth;
      box.classList.add('is-switching');
    }
  }

  let pillGlideTimer;
  function updateSidebarPill() {
    const pill = $('sidebar-active-pill');
    const active = document.querySelector('.sidebar-link.is-active');
    if (!pill || !active) return;
    const prevY = pill.style.getPropertyValue('--pill-y');
    const nextY = `${active.offsetTop}px`;
    if (prevY && prevY !== nextY && !reducedMotion.matches) {
      pill.classList.add('is-gliding');
      clearTimeout(pillGlideTimer);
      pillGlideTimer = setTimeout(() => pill.classList.remove('is-gliding'), 210);
    }
    pill.style.setProperty('--pill-y', nextY);
    pill.style.height = `${active.offsetHeight}px`;
  }

  let viewGlideTimer;
  function pulseViewThumb() {
    const vp = $('view-pill');
    if (!vp || reducedMotion.matches) return;
    vp.classList.add('is-gliding');
    clearTimeout(viewGlideTimer);
    viewGlideTimer = setTimeout(() => vp.classList.remove('is-gliding'), 190);
  }

  // Ultra-lightweight single-element liquid meniscus ripple on click (compositor-only, zero idle cost)
  if (!reducedMotion.matches) {
    document.addEventListener('pointerdown', e => {
      const host = e.target.closest('.dock-profile, .dock-btn-dark, .dock-btn-light, .btn-pill-light, .btn-pill-dark, .lock-pill, .island-cta');
      if (!host) return;
      const r = host.getBoundingClientRect();
      if (r.width === 0) return;
      const size = Math.max(r.width, r.height) * 0.85;
      const ripple = document.createElement('span');
      ripple.className = 'glass-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - r.left}px`;
      ripple.style.top = `${e.clientY - r.top}px`;
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      if (getComputedStyle(host).overflow === 'visible') host.style.overflow = 'hidden';
      host.append(ripple);
      setTimeout(() => ripple.remove(), 480);
    }, { passive: true });
  }

  function applySiblingIndices(container) {
    if (CSS.supports?.('animation-delay', 'calc(sibling-index() * 0.1s)')) return;
    [...container.children].forEach((node, i) => {
      node.style.setProperty('--sibling-index', String(i + 1));
    });
  }

  function renderFinder() {
    const folderMeta = DATA.folders.find(f => f.id === state.folder) || DATA.folders[0];
    $('finder-title').textContent = folderMeta.label;
    document.title = state.folder === 'home'
      ? `${DATA.profile.name} — ${DATA.profile.role}`
      : `${folderMeta.label} — ${DATA.profile.name}`;

    // Sidebar active highlight + sliding pill
    $$('.sidebar-link').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.folder === state.folder);
      btn.setAttribute('aria-current', btn.dataset.folder === state.folder ? 'page' : 'false');
    });
    requestAnimationFrame(updateSidebarPill);

    // Back / Forward disabled state
    $('nav-back').disabled = state.histIdx <= 0;
    $('nav-forward').disabled = state.histIdx >= state.history.length - 1;

    // View toggle buttons + sliding thumb
    $('view-pill')?.classList.toggle('is-list', state.view === 'list');
    $('btn-view-grid').classList.toggle('is-active', state.view === 'grid');
    $('btn-view-grid').setAttribute('aria-pressed', String(state.view === 'grid'));
    $('btn-view-list').classList.toggle('is-active', state.view === 'list');
    $('btn-view-list').setAttribute('aria-pressed', String(state.view === 'list'));

    // Collect items (if searching from Home, span all projects/files too!)
    let items = getFolderItems(state.folder);
    const q = state.search.trim().toLowerCase();
    if (q) {
      if (state.folder === 'home') {
        items = [
          ...getFolderItems('work'),
          ...getFolderItems('about'),
          ...getFolderItems('contact')
        ];
      }
      items = items.filter(it => (it.searchText || `${it.name} ${it.category}`).toLowerCase().includes(q));
    }

    if (state.folder === 'work' && state.filter !== 'all') {
      items = items.filter(it => it.filterCat === state.filter);
    }

    if (state.sort === 'name') {
      items = [...items].sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.sort === 'date' && state.folder !== 'home') {
      items = [...items].sort((a, b) => b.dateSort - a.dateSort);
    }

    const container = $('finder-items');
    container.className = `finder-items ${state.view === 'list' ? 'list-view' : 'grid-view'}`;
    container.textContent = '';

    if (state.view === 'list' && items.length > 0) {
      const hdr = el('div', { className: 'list-header', role: 'presentation' },
        el('button', { type: 'button', onClick: () => setSort('name') }, `Name${state.sort === 'name' ? ' ↑' : ''}`),
        el('button', { type: 'button', disabled: true, style: 'cursor:default;opacity:.9' }, 'Category'),
        el('button', { type: 'button', onClick: () => setSort('date') }, `Date${state.sort === 'date' ? ' ↓' : ''}`)
      );
      container.append(hdr);
    }

    if (items.length === 0) {
      container.append(el('p', { className: 'finder-empty' }, `No items match "${state.search}".`));
      $('finder-live').textContent = '0 items found';
      return;
    }

    items.forEach((item, idx) => {
      const isSelected = state.selectedId === item.id;
      const activate = () => activateItem(item);

      const node = el('button', {
        type: 'button',
        className: `finder-item ${isSelected ? 'is-selected' : ''}`,
        role: 'option',
        'aria-selected': String(isSelected),
        tabindex: isSelected || (!state.selectedId && idx === 0) ? '0' : '-1',
        dataset: { itemId: item.id },
        onClick: e => {
          e.stopPropagation();
          selectItem(item.id);
          if (isMobileMQ.matches || coarsePointer.matches) {
            activate();
          }
        },
        onDblclick: e => {
          e.stopPropagation();
          activate();
        },
        onKeydown: e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activate();
          }
        }
      });

      if (state.view === 'list') {
        node.append(
          el('span', { className: 'list-name-cell' },
            el('span', { className: 'list-mini-icon', 'aria-hidden': 'true' }, item.renderMini()),
            el('span', { className: 'item-label' }, item.name)
          ),
          el('span', { className: 'list-cat' }, item.category),
          el('span', { className: 'list-date' }, item.date)
        );
      } else {
        node.append(
          el('span', { className: 'item-icon-wrap', 'aria-hidden': 'true' }, item.renderIcon()),
          el('span', { className: 'item-label' }, item.name)
        );
      }
      container.append(node);
    });

    applySiblingIndices(container);
    if (state.folder === 'work') {
      const syncBar = el('div', { className: 'work-sync-bar' },
        el('span', {}, ghSyncStatus),
        el('button', {
          type: 'button',
          className: 'work-sync-btn',
          onClick: e => {
            e.stopPropagation();
            syncGitHubProjects(true);
          }
        }, 'Refresh')
      );
      container.append(syncBar);
    }
    $('finder-live').textContent = `${folderMeta.label}: ${items.length} item${items.length === 1 ? '' : 's'}`;
  }

  /* ==================== LIVE GITHUB AUTO-SYNC (future repos appear automatically) ==================== */
  const GH_USER = DATA.githubProfile.login || 'manojpise';
  const GH_CACHE_KEY = 'mpise_gh_repos_v1';
  const GH_CACHE_TTL_MS = 30 * 60 * 1000;
  const GH_BASELINE_CUTOFF = '2026-12-30';
  const GH_SKIP_EXACT = new Set([
    GH_USER.toLowerCase(),
    'intern', 'box-model', 'clone', 'utility', 'flaskwithtermux',
    'upskill-campus', 'calculator-js', 'weather-forecasting-app'
  ]);
  const GH_COMPANY_TOKENS = ['ssdr', 'check-app', 'checkapp', 'trail-cam', 'trail_cam', 'mrnt', 'srnt', 'menutrace', 'bmp-dns', 'bmp_dns', 'ptz', 'sentinel'];
  const repoFilesCache = new Map();
  let ghSyncStatus = `${DATA.projects.length} public GitHub repos · local snapshot`;

  function safeHttpUrl(url) {
    if (!url || typeof url !== 'string') return '';
    try {
      const u = new URL(url.startsWith('http') ? url : `https://${url}`);
      return (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : '';
    } catch {
      return '';
    }
  }

  function langTheme(lang = '') {
    const l = lang.toLowerCase();
    if (l.includes('python')) return { bg: 'linear-gradient(145deg, #064e3b 0%, #059669 58%, #022c22 100%)', fg: '#d1fae5', glyph: 'code', cat: 'python', catLabel: 'Python & Core' };
    if (l.includes('c++') || l === 'c' || l.includes('rust') || l.includes('go')) return { bg: 'linear-gradient(145deg, #0b1630 0%, #1d4ed8 58%, #070b14 100%)', fg: '#dbeafe', glyph: 'code', cat: 'python', catLabel: 'Python & Core' };
    if (l.includes('java')) return { bg: 'linear-gradient(145deg, #431407 0%, #c2410c 58%, #1c1917 100%)', fg: '#fed7aa', glyph: 'code', cat: 'python', catLabel: 'Python & Core' };
    if (l.includes('typescript') || l.includes('javascript')) return { bg: 'linear-gradient(145deg, #1e1b4b 0%, #4338ca 56%, #090d16 100%)', fg: '#e0e7ff', glyph: 'code', cat: 'web', catLabel: 'Web & Frontend' };
    if (l.includes('html') || l.includes('css')) return { bg: 'linear-gradient(145deg, #3b0764 0%, #7c3aed 58%, #1e1b4b 100%)', fg: '#ede9fe', glyph: 'grid', cat: 'web', catLabel: 'Web & Frontend' };
    return { bg: 'linear-gradient(145deg, #27272a 0%, #52525b 56%, #18181b 100%)', fg: '#f4f4f5', glyph: 'file', cat: 'python', catLabel: 'Python & Core' };
  }

  function formatShortDate(iso) {
    if (!iso) return 'GitHub';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'GitHub';
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(d);
  }

  function humanizeRepoName(name = '') {
    const clean = name.replace(/[-_]+/g, ' ').trim();
    return clean.length > 15 ? `${clean.slice(0, 14).trim()}…` : clean;
  }

  function repoSlugFromProject(p) {
    if (!p?.repoUrl) return '';
    const m = p.repoUrl.match(/github\.com\/[^/]+\/([^/?#]+)/i);
    return m ? m[1] : '';
  }

  function isAllowedGitHubRepo(repo) {
    if (!repo || repo.fork || repo.archived || repo.private) return false;
    const lower = String(repo.name || '').toLowerCase();
    if (!lower || GH_SKIP_EXACT.has(lower)) return false;
    if (GH_COMPANY_TOKENS.some(tok => lower.includes(tok))) return false;
    return true;
  }

  function mergeGitHubRepos(repos, profile) {
    if (profile && typeof profile.public_repos === 'number') {
      DATA.githubProfile.publicRepos = profile.public_repos;
      DATA.githubProfile.followers = profile.followers ?? DATA.githubProfile.followers;
      DATA.githubProfile.following = profile.following ?? DATA.githubProfile.following;
    }

    const byRepoLower = new Map();
    DATA.projects.forEach(p => {
      const slug = repoSlugFromProject(p).toLowerCase();
      if (slug) byRepoLower.set(slug, p);
    });

    let added = 0;
    repos.filter(isAllowedGitHubRepo).forEach(r => {
      const key = r.name.toLowerCase();
      const pushed = r.pushed_at || r.updated_at || '';
      const pushedNum = pushed ? Number(pushed.slice(0, 10).replace(/-/g, '')) : 0;
      const year = pushed ? Number(pushed.slice(0, 4)) : 2026;
      const demo = safeHttpUrl(r.homepage);
      const repoUrl = safeHttpUrl(r.html_url);

      if (byRepoLower.has(key)) {
        const cur = byRepoLower.get(key);
        cur.stars = r.stargazers_count || 0;
        cur.forks = r.forks_count || 0;
        if (demo && !cur.demoUrl) cur.demoUrl = demo;
        if (pushed && pushedNum >= cur.dateSort) {
          cur.dateSort = pushedNum;
          cur.year = year;
          const pretty = formatShortDate(pushed);
          cur.period = `Updated ${pretty}`;
          const pushMetric = (cur.metrics || []).find(m => m.label === 'Last Push');
          if (pushMetric) pushMetric.value = pretty;
        }
        if (r.topics?.length) {
          const seen = new Set(cur.tags.map(t => t.toLowerCase()));
          r.topics.forEach(t => { if (!seen.has(t.toLowerCase())) cur.tags.push(t); });
        }
        cur.liveSynced = true;
        return;
      }

      // Only auto-append repos created/pushed after baseline cutoff (so future repos always appear automatically!)
      if (!pushed || pushed.slice(0, 10) <= GH_BASELINE_CUTOFF) return;
      const theme = langTheme(r.language || '');
      const isWeb = theme.cat === 'web' || Boolean(demo);
      const nextCode = String(DATA.projects.length + 1).padStart(2, '0');
      const topics = Array.isArray(r.topics) ? r.topics : [];
      DATA.projects.push({
        id: `gh-${key.replace(/[^a-z0-9-]/g, '-')}`,
        code: nextCode,
        title: r.name,
        shortTitle: humanizeRepoName(r.name),
        category: isWeb ? 'web' : 'python',
        categoryLabel: isWeb ? 'Web & Frontend' : 'Python & Core',
        status: demo ? 'LIVE · GITHUB' : 'NEW ON GITHUB',
        attribution: `Auto-synced · github.com/${GH_USER}`,
        period: `Updated ${formatShortDate(pushed)}`,
        dateSort: pushedNum,
        year,
        platform: [r.language || 'Code', demo ? 'Live Demo' : 'GitHub'].join(' · '),
        summary: r.description || `Public repository published on github.com/${GH_USER}.`,
        usePhotoCover: false,
        iconStyle: { bg: theme.bg, fg: theme.fg, glyph: theme.glyph },
        tags: [...new Set([r.language, ...topics].filter(Boolean))],
        metrics: [
          { label: 'Language', value: r.language || 'Multi' },
          { label: 'Stars', value: `${r.stargazers_count || 0} star${r.stargazers_count === 1 ? '' : 's'}` },
          { label: 'Last Push', value: formatShortDate(pushed) },
          { label: demo ? 'Live Demo' : 'Forks', value: demo ? new URL(demo).host : String(r.forks_count || 0) }
        ],
        repoUrl,
        demoUrl: demo || undefined,
        stars: r.stargazers_count || 0,
        forks: r.forks_count || 0,
        isNewFromGitHub: true,
        liveSynced: true,
        contributions: [
          r.description || `Automatically fetched from github.com/${GH_USER}/${r.name}.`,
          `Repository uses ${r.language || 'open-source code'} and was last updated on ${formatShortDate(pushed)}.`
        ]
      });
      added++;
    });

    DATA.projects.sort((a, b) => b.dateSort - a.dateSort);
    ghSyncStatus = `Synced live from github.com/${GH_USER} · ${DATA.projects.length} projects${added ? ` (+${added} new)` : ''}`;
    if (state.folder === 'work') renderFinder();
  }

  async function syncGitHubProjects(force = false) {
    if (!force) {
      try {
        const raw = localStorage.getItem(GH_CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw);
          if (cached && Array.isArray(cached.repos) && (Date.now() - cached.ts) < GH_CACHE_TTL_MS) {
            mergeGitHubRepos(cached.repos, cached.profile);
            return;
          }
        }
      } catch { }
    }

    ghSyncStatus = `Syncing from github.com/${GH_USER}…`;
    if (state.folder === 'work') renderFinder();

    try {
      const [reposRes, userRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=pushed`),
        fetch(`https://api.github.com/users/${GH_USER}`)
      ]);
      if (!reposRes.ok) throw new Error(`GitHub ${reposRes.status}`);
      const repos = await reposRes.json();
      const profile = userRes.ok ? await userRes.json() : null;
      if (!Array.isArray(repos)) throw new Error('Invalid response');
      try {
        localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts: Date.now(), repos, profile }));
      } catch { }
      mergeGitHubRepos(repos, profile);
      if (force) showToast('Synced latest projects from GitHub');
    } catch {
      ghSyncStatus = `${DATA.projects.length} public GitHub repos · offline snapshot`;
      if (state.folder === 'work') renderFinder();
    }
  }

  function selectItem(id) {
    state.selectedId = id;
    $$('.finder-item').forEach(btn => {
      const sel = btn.dataset.itemId === id;
      btn.classList.toggle('is-selected', sel);
      btn.setAttribute('aria-selected', String(sel));
      btn.tabIndex = sel ? 0 : -1;
    });
  }

  function activateItem(item) {
    if (item.kind === 'folder') {
      navigateTo(item.target);
    } else if (item.kind === 'project') {
      openWindow(`proj:${item.project.id}`, item.project);
    } else if (item.kind === 'window') {
      openWindow(item.winId);
    } else if (item.kind === 'external') {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    }
  }

  function restoreFinder() {
    state.finderMinimized = false;
    $('finder-window').classList.remove('is-minimized');
    updateDockApps();
  }

  function navigateTo(folderId, push = true) {
    if (!DATA.folders.some(f => f.id === folderId)) return;
    restoreFinder();
    closeMobileSidebar();
    if (push && state.folder !== folderId) {
      state.history = state.history.slice(0, state.histIdx + 1);
      state.history.push(folderId);
      state.histIdx = state.history.length - 1;
    }
    state.folder = folderId;
    state.selectedId = null;
    if (folderId !== 'work') state.filter = 'all';
    updateFilterChecks();
    runWithTransition(() => renderFinder());
    history.replaceState(null, '', folderId === 'home' ? '#' : `#${folderId}`);
  }

  /* ==================== SPATIAL ARROW-KEY NAVIGATION (Modern Web Guidance) ==================== */
  $('finder-items').addEventListener('keydown', e => {
    const dirMap = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };
    const dir = dirMap[e.key];
    if (!dir) return;
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
    const target = e.composedPath()[0];
    if (!target || target.matches?.(':read-write, select, input[type="range"], [role="slider"]')) return;
    const candidates = $$('.finder-item', $('finder-items')).filter(c => (c.checkVisibility ? c.checkVisibility() : c.offsetParent !== null));
    if (!candidates.includes(target)) return;

    const cur = target.getBoundingClientRect();
    const cx = cur.left + cur.width / 2;
    const cy = cur.top + cur.height / 2;
    const tol = 2;

    const matches = [];
    for (const c of candidates) {
      if (c === target) continue;
      const r = c.getBoundingClientRect();
      let valid = false;
      let gap = 0;
      let overlap = false;
      let perpOffset = 0;

      if (dir === 'right' && r.left >= cur.right - tol) {
        valid = true; gap = Math.max(0, r.left - cur.right);
        overlap = Math.min(cur.bottom, r.bottom) > Math.max(cur.top, r.top);
        perpOffset = Math.abs((r.top + r.height / 2) - cy);
      } else if (dir === 'left' && r.right <= cur.left + tol) {
        valid = true; gap = Math.max(0, cur.left - r.right);
        overlap = Math.min(cur.bottom, r.bottom) > Math.max(cur.top, r.top);
        perpOffset = Math.abs((r.top + r.height / 2) - cy);
      } else if (dir === 'down' && r.top >= cur.bottom - tol) {
        valid = true; gap = Math.max(0, r.top - cur.bottom);
        overlap = Math.min(cur.right, r.right) > Math.max(cur.left, r.left);
        perpOffset = Math.abs((r.left + r.width / 2) - cx);
      } else if (dir === 'up' && r.bottom <= cur.top + tol) {
        valid = true; gap = Math.max(0, cur.top - r.bottom);
        overlap = Math.min(cur.right, r.right) > Math.max(cur.left, r.left);
        perpOffset = Math.abs((r.left + r.width / 2) - cx);
      }
      if (valid) matches.push({ c, gap, overlap, perpOffset });
    }

    if (matches.length === 0) return; // preserve native scroll
    const aligned = matches.filter(m => m.overlap);
    const pool = aligned.length > 0 ? aligned : matches;
    pool.sort((a, b) => aligned.length > 0
      ? (a.gap - b.gap) || (a.perpOffset - b.perpOffset)
      : (a.gap + 2.5 * a.perpOffset) - (b.gap + 2.5 * b.perpOffset));

    e.preventDefault();
    const next = pool[0].c;
    selectItem(next.dataset.itemId);
    next.focus();
    next.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });

  // Deselect when clicking blank canvas
  $('finder-content').addEventListener('click', e => {
    if (!e.target.closest('.finder-item')) selectItem(null);
  });

  /* ==================== TOOLBAR CONTROLS ==================== */
  $$('.sidebar-link').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.folder));
  });
  $('menu-brand').addEventListener('click', () => navigateTo('home'));
  $('sidebar-email-btn').addEventListener('click', () => openWindow('contact'));
  $('mobile-email-btn').addEventListener('click', () => openWindow('contact'));
  $('dock-profile-btn').addEventListener('click', () => {
    if (isMobileMQ.matches) navigateTo('about');
    else openWindow('about-doc');
  });
  $('dock-reach-out-btn').addEventListener('click', () => openWindow('contact'));

  $('finder-min-btn').addEventListener('click', e => {
    e.stopPropagation();
    $('finder-window').classList.remove('is-maximized');
    $('finder-max-btn')?.setAttribute('aria-pressed', 'false');
    state.finderMinimized = true;
    $('finder-window').classList.add('is-minimized');
    updateDockApps();
  });

  $('finder-max-btn')?.addEventListener('click', e => {
    e.stopPropagation();
    const isMax = $('finder-window').classList.toggle('is-maximized');
    e.currentTarget.setAttribute('aria-pressed', String(isMax));
    requestAnimationFrame(updateSidebarPill);
  });

  $('nav-back').addEventListener('click', () => {
    if (state.histIdx > 0) {
      state.histIdx--;
      navigateTo(state.history[state.histIdx], false);
    }
  });
  $('nav-forward').addEventListener('click', () => {
    if (state.histIdx < state.history.length - 1) {
      state.histIdx++;
      navigateTo(state.history[state.histIdx], false);
    }
  });

  $('btn-view-grid').addEventListener('click', () => {
    if (state.view === 'grid') return;
    state.view = 'grid';
    pulseViewThumb();
    runWithTransition(renderFinder);
  });
  $('btn-view-list').addEventListener('click', () => {
    if (state.view === 'list') return;
    state.view = 'list';
    pulseViewThumb();
    runWithTransition(renderFinder);
  });

  function setSort(sort) {
    state.sort = sort;
    $$('[data-sort]').forEach(b => {
      const checked = b.dataset.sort === sort;
      b.classList.toggle('is-checked', checked);
      b.setAttribute('aria-checked', String(checked));
    });
    renderFinder();
  }

  function updateFilterChecks() {
    $$('[data-filter]').forEach(b => {
      const checked = b.dataset.filter === state.filter;
      b.classList.toggle('is-checked', checked);
      b.setAttribute('aria-checked', String(checked));
    });
  }

  const sortMenu = $('sort-menu');
  const sortTrigger = $('sort-trigger');
  function closeSortMenu() {
    hideAnimated(sortMenu);
    sortTrigger.setAttribute('aria-expanded', 'false');
  }
  sortTrigger.addEventListener('click', e => {
    e.stopPropagation();
    const open = sortMenu.hidden || sortMenu.hasAttribute('data-closing');
    if (open) showAnimated(sortMenu);
    else hideAnimated(sortMenu);
    sortTrigger.setAttribute('aria-expanded', String(open));
  });
  $$('[data-sort]').forEach(btn => btn.addEventListener('click', () => {
    setSort(btn.dataset.sort);
    closeSortMenu();
  }));
  $$('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
    state.filter = btn.dataset.filter;
    updateFilterChecks();
    if (state.folder !== 'work') navigateTo('work');
    else renderFinder();
    closeSortMenu();
  }));
  document.addEventListener('click', e => {
    if (!e.target.closest('.sort-control')) closeSortMenu();
    if (!e.target.closest('.dynamic-island')) {
      island.classList.remove('is-open');
      islandToggle.setAttribute('aria-expanded', 'false');
    }
  });

  $('finder-search').addEventListener('input', e => {
    state.search = e.target.value;
    renderFinder();
  });

  // Mobile sidebar slide-over
  function closeMobileSidebar() {
    $('finder-window').classList.remove('sidebar-open');
    $('mobile-sidebar-toggle').setAttribute('aria-expanded', 'false');
  }
  $('mobile-sidebar-toggle').addEventListener('click', () => {
    const open = $('finder-window').classList.toggle('sidebar-open');
    $('mobile-sidebar-toggle').setAttribute('aria-expanded', String(open));
    if (open) requestAnimationFrame(updateSidebarPill);
  });
  $('sidebar-scrim').addEventListener('click', closeMobileSidebar);

  /* ==================== MULTI-WINDOW DESKTOP MANAGER ==================== */
  const openWindows = new Map(); // id -> { el, minimized, title, renderDockIcon }
  let zTop = 50;

  function syncWindowFocus() {
    let topRec = null;
    let maxZ = -1;
    for (const rec of openWindows.values()) {
      if (rec.minimized) continue;
      const z = Number(rec.el.style.zIndex || 0);
      if (z > maxZ) { maxZ = z; topRec = rec; }
    }
    for (const rec of openWindows.values()) {
      rec.el.classList.toggle('is-unfocused', rec !== topRec);
    }
  }

  function cancelAnim(rec) {
    if (rec.onAnimEnd) {
      rec.el.removeEventListener('animationend', rec.onAnimEnd);
      rec.onAnimEnd = null;
    }
    clearTimeout(rec.timer);
    rec.timer = null;
  }

  function runWinAnim(rec, expectedName, fallbackMs, done) {
    cancelAnim(rec);
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnim(rec);
      done();
    };
    rec.onAnimEnd = e => {
      if (e.target === rec.el && e.animationName === expectedName) finish();
    };
    rec.el.addEventListener('animationend', rec.onAnimEnd);
    rec.timer = setTimeout(finish, fallbackMs);
  }

  function focusWindow(id) {
    const rec = openWindows.get(id);
    if (!rec) return;
    cancelAnim(rec);
    const wasMin = rec.minimized;
    rec.minimized = false;
    rec.closing = false;
    rec.el.classList.remove('is-minimized', 'is-minimizing', 'is-closing', 'is-opening');
    if (wasMin && !reducedMotion.matches) {
      rec.el.classList.remove('is-restoring');
      void rec.el.offsetWidth;
      rec.el.classList.add('is-restoring');
      runWinAnim(rec, 'winRestoreIn', 380, () => {
        rec.el.classList.remove('is-restoring');
      });
    }
    rec.el.style.zIndex = String(++zTop);
    syncWindowFocus();
    updateDockApps();
  }

  function closeWindow(id) {
    const rec = openWindows.get(id);
    if (!rec || rec.closing) return;
    cancelAnim(rec);
    rec.closing = true;
    if (reducedMotion.matches || rec.minimized) {
      rec.el.remove();
      openWindows.delete(id);
      syncWindowFocus();
      updateDockApps();
      return;
    }
    rec.el.classList.remove('is-minimizing', 'is-restoring', 'is-opening');
    rec.el.classList.add('is-closing');
    runWinAnim(rec, 'winCloseOut', 260, () => {
      rec.el.remove();
      openWindows.delete(id);
      syncWindowFocus();
      updateDockApps();
    });
  }

  function minimizeWindow(id) {
    const rec = openWindows.get(id);
    if (!rec || rec.minimized || rec.closing) return;
    cancelAnim(rec);
    rec.minimized = true;
    syncWindowFocus();
    updateDockApps();
    if (reducedMotion.matches) {
      rec.el.classList.add('is-minimized');
      return;
    }
    rec.el.classList.remove('is-restoring', 'is-closing', 'is-opening');
    rec.el.classList.add('is-minimizing');
    runWinAnim(rec, 'winMinOut', 300, () => {
      if (rec.minimized && !rec.closing) {
        rec.el.classList.remove('is-minimizing');
        rec.el.classList.add('is-minimized');
      }
    });
  }

  function updateDockApps() {
    const dockApps = $('dock-apps');
    dockApps.textContent = '';

    const entries = [];
    if (state.finderMinimized) {
      entries.push({
        id: '__finder__',
        label: 'Restore Finder',
        minimized: true,
        icon: () => el('span', { className: 'dock-app-icon', style: 'background:linear-gradient(#ffe566,#e5b122)' }),
        onClick: restoreFinder
      });
    }
    for (const [id, rec] of openWindows.entries()) {
      entries.push({
        id,
        label: rec.title,
        minimized: rec.minimized,
        icon: rec.renderDockIcon,
        onClick: () => rec.minimized ? focusWindow(id) : minimizeWindow(id)
      });
    }

    if (entries.length === 0) {
      hideAnimated(dockApps);
      return;
    }
    showAnimated(dockApps);
    dockApps.append(el('span', { className: 'glass-rim', 'aria-hidden': 'true' }));
    for (const ent of entries) {
      dockApps.append(
        el('button', {
          type: 'button',
          className: `dock-app-btn ${ent.minimized ? 'is-minimized' : ''}`,
          'aria-label': ent.label,
          title: ent.label,
          onClick: ent.onClick
        }, ent.icon(), el('span', { className: 'dock-app-dot', 'aria-hidden': 'true' }))
      );
    }
  }

  // Smooth macOS dock proximity magnification wave
  const dockAppsEl = $('dock-apps');
  if (!reducedMotion.matches) {
    dockAppsEl.addEventListener('pointermove', e => {
      $$('.dock-app-btn', dockAppsEl).forEach(btn => {
        const r = btn.getBoundingClientRect();
        const dist = Math.abs(e.clientX - (r.left + r.width / 2));
        const influence = Math.max(0, 1 - dist / 90);
        const s = 1 + influence * 0.22;
        const y = -influence * 7;
        btn.style.transform = `translateY(${y.toFixed(1)}px) scale(${s.toFixed(3)})`;
      });
    });
    dockAppsEl.addEventListener('pointerleave', () => {
      $$('.dock-app-btn', dockAppsEl).forEach(btn => { btn.style.transform = ''; });
    });
  }

  function makeDraggable(winEl, barEl) {
    let dragging = false;
    let startX = 0, startY = 0, origLeft = 0, origTop = 0;

    barEl.addEventListener('pointerdown', e => {
      if (e.target.closest('button') || isMobileMQ.matches || winEl.classList.contains('is-maximized')) return;
      dragging = true;
      winEl.classList.add('is-dragging');
      origLeft = parseFloat(winEl.style.left) || winEl.getBoundingClientRect().left;
      origTop = parseFloat(winEl.style.top) || winEl.getBoundingClientRect().top;
      startX = e.clientX;
      startY = e.clientY;
      barEl.setPointerCapture(e.pointerId);
    });

    barEl.addEventListener('pointermove', e => {
      if (!dragging) return;
      const nx = Math.max(8, Math.min(window.innerWidth - 120, origLeft + (e.clientX - startX)));
      const ny = Math.max(46, Math.min(window.innerHeight - 140, origTop + (e.clientY - startY)));
      winEl.style.left = `${Math.round(nx)}px`;
      winEl.style.top = `${Math.round(ny)}px`;
    });

    const stop = () => {
      dragging = false;
      winEl.classList.remove('is-dragging');
    };
    barEl.addEventListener('pointerup', stop);
    barEl.addEventListener('pointercancel', stop);

    barEl.addEventListener('dblclick', e => {
      if (e.target.closest('button') || isMobileMQ.matches) return;
      toggleMaximize(winEl);
    });
  }

  function toggleMaximize(winEl) {
    if (isMobileMQ.matches) return;
    winEl.classList.add('is-maximizing');
    const willMax = !winEl.classList.contains('is-maximized');
    if (willMax) {
      winEl.dataset.prevLeft = winEl.style.left || '';
      winEl.dataset.prevTop = winEl.style.top || '';
      winEl.dataset.prevWidth = winEl.style.width || '';
      winEl.dataset.prevHeight = winEl.style.height || '';
      winEl.classList.add('is-maximized');
    } else {
      winEl.classList.remove('is-maximized');
      if (winEl.dataset.prevLeft) winEl.style.left = winEl.dataset.prevLeft;
      if (winEl.dataset.prevTop) winEl.style.top = winEl.dataset.prevTop;
      winEl.style.width = winEl.dataset.prevWidth || '';
      winEl.style.height = winEl.dataset.prevHeight || '';
    }
    const maxBtn = winEl.querySelector('.win-dot-max');
    if (maxBtn) maxBtn.setAttribute('aria-pressed', String(willMax));
    setTimeout(() => winEl.classList.remove('is-maximizing'), 260);
  }

  function createAppWindow({ id, title, ext = '', className = '', dockIcon, headerIcon, body }) {
    if (openWindows.has(id)) {
      focusWindow(id);
      return openWindows.get(id).el;
    }

    const win = el('section', {
      className: `app-window ${className}`,
      role: 'dialog',
      'aria-label': `${title}${ext}`,
      style: `z-index:${++zTop}`,
      onPointerdown: () => {
        win.style.zIndex = String(++zTop);
        syncWindowFocus();
      }
    });

    const mkDot = (cls, label, glyph, fn) => el('button', {
      type: 'button',
      className: `win-dot ${cls}`,
      'aria-label': label,
      title: label,
      onPointerdown: e => e.stopPropagation(),
      onClick: e => { e.stopPropagation(); fn(); }
    }, el('span', { className: 'dot-glyph', 'aria-hidden': 'true' }, glyph));

    const bar = el('div', { className: 'app-win-bar' },
      el('div', { className: 'app-lights' },
        mkDot('win-dot-close', `Close ${title}`, '×', () => closeWindow(id)),
        mkDot('win-dot-min', `Minimize ${title}`, '−', () => minimizeWindow(id)),
        mkDot('win-dot-max', `Maximize ${title}`, '+', () => toggleMaximize(win))
      ),
      el('div', { className: 'app-win-title' },
        headerIcon || null,
        el('span', {}, title),
        ext ? el('span', { className: 'ext' }, ext) : null
      )
    );

    makeDraggable(win, bar);
    win.append(bar, ...[].concat(body));
    $('windows-layer').append(win);

    // Explicitly center in pixels so dragging, minimizing, maximizing, and closing never jump
    const offset = (openWindows.size % 5) * 18;
    const w = win.offsetWidth;
    const h = win.offsetHeight;
    const left = Math.max(12, Math.min(window.innerWidth - w - 12, Math.round((window.innerWidth - w) / 2 + offset)));
    const top = Math.max(52, Math.min(window.innerHeight - h - 120, Math.round((window.innerHeight - h) / 2 - 14 + offset)));
    win.style.left = `${left}px`;
    win.style.top = `${top}px`;

    const rec = { el: win, minimized: false, closing: false, timer: null, onAnimEnd: null, title: `${title}${ext}`, renderDockIcon: dockIcon };
    openWindows.set(id, rec);
    if (!reducedMotion.matches) {
      win.classList.add('is-opening');
      runWinAnim(rec, 'winPopIn', 360, () => {
        win.classList.remove('is-opening');
      });
    }
    syncWindowFocus();
    updateDockApps();
    const firstFocus = id === 'contact'
      ? win.querySelector('input, textarea')
      : null;
    if (firstFocus && !window.matchMedia('(pointer: coarse)').matches) {
      setTimeout(() => {
        if (document.body.contains(firstFocus)) firstFocus.focus({ preventScroll: true });
      }, 90);
    }
    return win;
  }

  /* ---- Interactive TextEdit Toolbar Builder for .docx windows ---- */
  function createDocToolbar(sheet, defaultAlign = 'center') {
    const toggleCls = (btn, cls) => {
      const next = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(next));
      sheet.classList.toggle(cls, next);
    };

    const fmtGroup = el('div', { className: 'doc-tool-group', role: 'group', 'aria-label': 'Text style' },
      el('button', { type: 'button', className: 'doc-fmt-btn', 'aria-pressed': 'false', 'aria-label': 'Bold', style: 'font-weight:700', onClick: e => toggleCls(e.currentTarget, 'fmt-bold') }, 'B'),
      el('button', { type: 'button', className: 'doc-fmt-btn', 'aria-pressed': 'false', 'aria-label': 'Italic', style: 'font-style:italic', onClick: e => toggleCls(e.currentTarget, 'fmt-italic') }, 'I'),
      el('button', { type: 'button', className: 'doc-fmt-btn', 'aria-pressed': 'false', 'aria-label': 'Underline', style: 'text-decoration:underline', onClick: e => toggleCls(e.currentTarget, 'fmt-underline') }, 'U'),
      el('button', { type: 'button', className: 'doc-fmt-btn', 'aria-pressed': 'false', 'aria-label': 'Strikethrough', style: 'text-decoration:line-through', onClick: e => toggleCls(e.currentTarget, 'fmt-strike') }, 'S')
    );

    const fontSel = el('select', {
      className: 'doc-select', 'aria-label': 'Font family',
      onChange: e => {
        const val = e.target.value;
        sheet.style.fontFamily = val === 'mono' ? 'var(--font-mono)' : val === 'serif' ? 'Georgia, serif' : 'var(--font-sans)';
      }
    }, el('option', { value: 'sans' }, 'Inter'), el('option', { value: 'mono' }, 'Mono'), el('option', { value: 'serif' }, 'Serif'));

    const weightSel = el('select', {
      className: 'doc-select', 'aria-label': 'Font weight',
      onChange: e => { sheet.style.fontWeight = e.target.value; }
    }, el('option', { value: '400' }, 'Regular'), el('option', { value: '500' }, 'Medium'), el('option', { value: '600' }, 'Semibold'));

    const sizeSel = el('select', {
      className: 'doc-select', 'aria-label': 'Font size',
      onChange: e => { sheet.style.fontSize = `${e.target.value}px`; }
    }, el('option', { value: '12.5' }, '12'), el('option', { value: '14' }, '14'), el('option', { value: '16' }, '16'));

    const alignBtns = ['left', 'center', 'right'].map(al =>
      el('button', {
        type: 'button', className: 'doc-fmt-btn',
        'aria-pressed': String(al === defaultAlign),
        'aria-label': `Align ${al}`,
        onClick: e => {
          alignBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
          e.currentTarget.setAttribute('aria-pressed', 'true');
          sheet.style.textAlign = al;
        }
      }, svgIcon(`align-${al}`, 13))
    );

    return el('div', { className: 'doc-toolbar' }, fmtGroup, fontSel, weightSel, sizeSel, el('div', { className: 'doc-tool-group', role: 'group', 'aria-label': 'Alignment' }, alignBtns));
  }

  function docDockIcon() {
    return el('span', {
      className: 'dock-app-icon',
      style: 'background:repeating-linear-gradient(to bottom,#fff 0px,#fff 5px,rgba(0,0,0,.18) 5px,rgba(0,0,0,.18) 6px);border:1px solid rgba(0,0,0,.12)'
    });
  }

  function openWindow(id, payload) {
    if (id === 'about-doc') {
      const sheet = el('div', { className: 'doc-sheet' },
        el('img', { src: DATA.profile.avatar, width: 64, height: 64, alt: DATA.profile.name, className: 'doc-sheet-avatar' }),
        el('h2', {}, `Hi, I’m ${DATA.profile.name}`),
        el('p', { style: 'font-weight:500;color:#fff' }, `${DATA.profile.role} based in ${DATA.profile.location}`),
        ...DATA.profile.bioParagraphs.map(t => el('p', {}, t)),
        el('h3', {}, 'What I build'),
        el('ul', {}, ...DATA.profile.services.map(s => el('li', {}, s))),
        el('h3', {}, 'Education'),
        el('p', {}, `${DATA.profile.education.degree} — ${DATA.profile.education.school} (${DATA.profile.education.period}, ${DATA.profile.education.score})`),
        el('p', { style: 'margin-top:18px;color:#fff' }, 'Say hello — I’d love to hear about your team or project.')
      );
      createAppWindow({
        id, title: 'About me', ext: ' .docx', className: 'win-doc',
        headerIcon: el('span', { style: 'width:12px;height:14px;border-radius:2px;background:#fff;display:inline-block' }),
        dockIcon: docDockIcon,
        body: [createDocToolbar(sheet, 'center'), el('div', { className: 'app-win-body' }, sheet)]
      });
      return;
    }

    if (id === 'experience-doc') {
      const sheet = el('div', { className: 'doc-sheet', style: 'text-align:left' },
        el('h2', { style: 'text-align:center' }, 'Work Experience & Timeline'),
        ...DATA.experience.map(job => el('div', { className: 'doc-list-left' },
          el('span', { className: 'doc-badge' }, job.badge),
          el('div', { style: 'display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:2px' },
            el('strong', { style: 'color:#fff' }, `${job.role} · ${job.company}`),
            el('span', { style: 'font-size:11px;color:rgba(255,255,255,.52)' }, job.period)
          ),
          el('p', { style: 'font-size:11.5px;margin-bottom:6px;color:rgba(255,255,255,.56)' }, `${job.group} · ${job.location}`),
          el('ul', { style: 'list-style:disc;padding-left:16px;margin:0' },
            ...job.points.map(pt => el('li', { style: 'font-size:12px' }, pt))
          )
        )),
        el('h3', { style: 'margin-top:20px' }, 'Growth Timeline'),
        ...DATA.timeline.map(t => el('div', { className: 'doc-list-left' },
          el('strong', { style: 'color:#fff;font-size:12px' }, `${t.period} — ${t.title}`),
          el('p', { style: 'margin:4px 0 0;font-size:11.5px' }, t.items)
        ))
      );
      createAppWindow({
        id, title: 'Experience', ext: ' .docx', className: 'win-doc',
        headerIcon: el('span', { style: 'width:12px;height:14px;border-radius:2px;background:#fff;display:inline-block' }),
        dockIcon: docDockIcon,
        body: [createDocToolbar(sheet, 'left'), el('div', { className: 'app-win-body' }, sheet)]
      });
      return;
    }

    if (id === 'skills-doc') {
      const sheet = el('div', { className: 'doc-sheet', style: 'text-align:left' },
        el('h2', { style: 'text-align:center;margin-bottom:16px' }, 'Technical Toolkit'),
        ...DATA.skills.map(g => el('div', { className: 'skill-group-card' },
          el('strong', {}, g.group),
          el('div', { className: 'chip-wrap' }, ...g.items.map(it => el('span', { className: 'chip' }, it)))
        ))
      );
      createAppWindow({
        id, title: 'Skills', ext: ' .json', className: 'win-doc',
        headerIcon: svgIcon('code', 14),
        dockIcon: () => el('span', { className: 'dock-app-icon', style: 'background:#161d29;color:#7dd3fc' }, svgIcon('code', 20)),
        body: [el('div', { className: 'app-win-body' }, sheet)]
      });
      return;
    }

    if (id === 'github-app') {
      const grid = el('div', { className: 'gh-heatmap-grid', id: 'gh-heatmap-grid' });
      const syncTxt = el('span', {}, 'Loading contribution snapshot…');
      const paper = DATA.profile.publication;
      const body = el('div', { className: 'app-win-body' },
        el('div', { className: 'gh-win-body' },
          el('div', { className: 'gh-header' },
            el('div', { className: 'gh-user' },
              el('img', { src: DATA.profile.avatar, width: 42, height: 42, alt: DATA.profile.name }),
              el('div', {},
                el('strong', {}, `@${DATA.githubProfile.login}`),
                el('span', {}, `${DATA.githubProfile.company} · Since ${DATA.githubProfile.since}`)
              )
            ),
            el('a', { href: DATA.githubProfile.url, target: '_blank', rel: 'noopener noreferrer', className: 'btn-pill-light', style: 'width:auto' }, 'Open GitHub', svgIcon('external', 12))
          ),
          el('div', { className: 'gh-stats-row' },
            el('div', { className: 'gh-stat' }, el('span', {}, 'Contributions'), el('strong', {}, String(DATA.githubProfile.contributionsLastYear))),
            el('div', { className: 'gh-stat' }, el('span', {}, 'Public Repos'), el('strong', {}, String(DATA.githubProfile.publicRepos))),
            el('div', { className: 'gh-stat' }, el('span', {}, 'Followers'), el('strong', {}, String(DATA.githubProfile.followers))),
            el('div', { className: 'gh-stat' }, el('span', {}, 'Following'), el('strong', {}, String(DATA.githubProfile.following)))
          ),
          el('div', { className: 'gh-heatmap-wrap' },
            el('div', { className: 'gh-heatmap-head' }, el('span', {}, 'Sep 2025 – Sep 2026'), syncTxt),
            grid
          ),
          el('div', { className: 'gh-repos-list' },
            ...DATA.githubProfile.minorRepos.map(r => el('a', { href: r.demo || r.url, target: '_blank', rel: 'noopener noreferrer', className: 'gh-repo-card' },
              el('strong', {}, r.name, svgIcon('external', 12)),
              el('p', {}, r.desc),
              el('span', { className: 'gh-repo-lang' }, el('i', { style: `background:${r.color}` }), `${r.lang}${r.stars ? ` · ★ ${r.stars}` : ''}`)
            ))
          ),
          el('div', { className: 'paper-banner' },
            el('img', { src: paper.image, alt: 'Blockchain IPFS decentralized storage schematic' }),
            el('div', {},
              el('span', { className: 'doc-badge' }, `${paper.badge} · ${paper.venue}`),
              el('strong', {}, paper.title),
              el('p', {}, paper.summary)
            )
          )
        )
      );

      createAppWindow({
        id, title: 'GitHub & Paper', className: 'win-github',
        headerIcon: svgIcon('github', 14),
        dockIcon: () => el('span', { className: 'dock-app-icon', style: 'background:#1d1f24;color:#fff' }, svgIcon('github', 20)),
        body
      });

      fetch('assets/data/github-contributions.json')
        .then(r => r.ok ? r.json() : Promise.reject(new Error('unavailable')))
        .then(data => {
          const days = data.contributions || [];
          const defaultTxt = `${data.total?.lastYear ?? 224} contributions`;
          syncTxt.textContent = defaultTxt;
          const frag = document.createDocumentFragment();
          days.forEach(d => {
            const lvl = Math.min(4, Math.max(0, Number(d.level) || 0));
            const label = `${d.date}: ${d.count} contribution${d.count === 1 ? '' : 's'}`;
            const cell = el('span', {
              className: `gh-cell ${lvl ? `l${lvl}` : ''}`,
              title: label,
              onMouseenter: () => { syncTxt.textContent = label; }
            });
            frag.append(cell);
          });
          grid.append(frag);
          grid.addEventListener('mouseleave', () => { syncTxt.textContent = defaultTxt; });
        })
        .catch(() => {
          syncTxt.textContent = 'Snapshot cached locally (serve over HTTP to view heatmap)';
        });
      return;
    }

    if (id === 'contact') {
      const prefill = typeof payload === 'string' ? payload : '';
      const nameIn = el('input', {
        id: 'cf-name', type: 'text', autocomplete: 'name', required: true,
        placeholder: 'Your name', 'data-error': 'cf-name-err'
      });
      const emailIn = el('input', {
        id: 'cf-email', type: 'email', autocomplete: 'email', required: true,
        placeholder: 'you@company.com', 'data-error': 'cf-email-err'
      });
      const subjIn = el('input', {
        id: 'cf-subject', type: 'text',
        placeholder: 'What is this about? (optional)',
        value: prefill ? `Regarding ${prefill}` : ''
      });
      const msgIn = el('textarea', {
        id: 'cf-message', rows: 4, required: true,
        placeholder: 'Hi Manoj, I’d like to talk about…', 'data-error': 'cf-msg-err'
      });
      if (prefill) msgIn.value = `Hi Manoj, I’d like to talk about ${prefill}.`;

      const mkErr = (eid, text) => el('span', { id: eid, className: 'compose-err', role: 'alert' }, text);

      const syncAria = inp => {
        const errId = inp.dataset.error;
        if (!errId) return;
        const invalid = inp.matches(':user-invalid') || inp.classList.contains('is-touched-invalid');
        inp.setAttribute('aria-invalid', invalid ? 'true' : 'false');
        if (invalid) inp.setAttribute('aria-describedby', errId);
        else inp.removeAttribute('aria-describedby');
      };

      [nameIn, emailIn, msgIn].forEach(inp => {
        inp.addEventListener('blur', () => {
          inp.classList.toggle('is-touched-invalid', !inp.checkValidity());
          syncAria(inp);
        });
        inp.addEventListener('input', () => {
          if (inp.classList.contains('is-touched-invalid') || inp.getAttribute('aria-invalid') === 'true') {
            inp.classList.toggle('is-touched-invalid', !inp.checkValidity());
            syncAria(inp);
          }
        });
      });

      const copyBtnLabel = el('span', {}, 'Copy email');
      const copyBtnIcon = svgIcon('copy', 12);
      const checkBtnIcon = svgIcon('check', 12);
      checkBtnIcon.setAttribute('hidden', '');
      let copyResetTimer = null;
      const copyBtn = el('button', {
        type: 'button',
        className: 'compose-copy-pill',
        'aria-label': `Copy ${DATA.profile.email}`,
        onClick: async () => {
          await copyEmail();
          copyBtn.classList.add('is-copied');
          copyBtnIcon.setAttribute('hidden', '');
          checkBtnIcon.removeAttribute('hidden');
          copyBtnLabel.textContent = 'Copied';
          clearTimeout(copyResetTimer);
          copyResetTimer = setTimeout(() => {
            copyBtn.classList.remove('is-copied');
            checkBtnIcon.setAttribute('hidden', '');
            copyBtnIcon.removeAttribute('hidden');
            copyBtnLabel.textContent = 'Copy email';
          }, 1800);
        }
      }, copyBtnIcon, checkBtnIcon, copyBtnLabel);

      const recipient = el('div', { className: 'compose-recipient' },
        el('div', { className: 'compose-recipient-id' },
          el('img', { src: DATA.profile.avatar, width: 40, height: 40, alt: DATA.profile.name, className: 'compose-avatar' }),
          el('div', { className: 'compose-recipient-meta' },
            el('strong', {}, DATA.profile.name),
            el('span', {}, DATA.profile.email, el('span', { className: 'compose-loc' }, ` · ${DATA.profile.location}`))
          )
        ),
        copyBtn
      );

      const form = el('form', {
        className: 'contact-compose',
        noValidate: true,
        onSubmit: e => {
          e.preventDefault();
          let firstBad = null;
          [nameIn, emailIn, msgIn].forEach(inp => {
            const bad = !inp.checkValidity();
            inp.classList.toggle('is-touched-invalid', bad);
            syncAria(inp);
            if (bad && !firstBad) firstBad = inp;
          });
          if (firstBad) {
            firstBad.focus();
            return;
          }
          const subject = subjIn.value.trim() || `Message from ${nameIn.value.trim()}`;
          const subj = encodeURIComponent(subject);
          const bodyTxt = encodeURIComponent(`From: ${nameIn.value.trim()} (${emailIn.value.trim()})\n\n${msgIn.value.trim()}`);
          window.location.href = `mailto:${DATA.profile.email}?subject=${subj}&body=${bodyTxt}`;
          showToast(`Opening email draft to ${DATA.profile.email}`);
        }
      },
        recipient,
        el('div', { className: 'compose-envelope' },
          el('div', { className: 'compose-row-split' },
            el('div', { className: 'compose-cell' },
              el('label', { for: 'cf-name' }, 'Name'),
              nameIn,
              mkErr('cf-name-err', 'Please enter your name.')
            ),
            el('div', { className: 'compose-cell' },
              el('label', { for: 'cf-email' }, 'Email'),
              emailIn,
              mkErr('cf-email-err', 'Enter a valid email address.')
            )
          ),
          el('div', { className: 'compose-cell compose-cell-line' },
            el('label', { for: 'cf-subject' }, 'Subject'),
            subjIn
          ),
          el('div', { className: 'compose-cell compose-cell-msg' },
            el('label', { for: 'cf-message', className: 'visually-hidden' }, 'Message'),
            msgIn,
            mkErr('cf-msg-err', 'Please write a short message.')
          )
        ),
        el('div', { className: 'compose-footer' },
          el('div', { className: 'compose-alt-links' },
            el('a', { href: DATA.profile.links.linkedin, target: '_blank', rel: 'noopener noreferrer', className: 'compose-alt-btn', 'aria-label': 'Message on LinkedIn', title: 'LinkedIn' }, svgIcon('linkedin', 13)),
            el('a', { href: DATA.profile.links.github, target: '_blank', rel: 'noopener noreferrer', className: 'compose-alt-btn', 'aria-label': 'View GitHub profile', title: 'GitHub' }, svgIcon('github', 14)),
            el('span', { className: 'compose-mail-note' }, 'Opens your mail app')
          ),
          el('div', { className: 'compose-actions' },
            el('button', { type: 'button', className: 'btn-pill-dark', onClick: () => closeWindow('contact') }, 'Cancel'),
            el('button', { type: 'submit', className: 'btn-pill-light' }, svgIcon('mail-send', 12), 'Send email')
          )
        )
      );

      createAppWindow({
        id, title: 'New Message', className: 'win-contact',
        headerIcon: el('span', { style: 'width:16px;height:16px;border-radius:4px;background:#1778f2;color:#fff;display:inline-grid;place-items:center' }, svgIcon('mail', 10)),
        dockIcon: () => el('span', { className: 'dock-app-icon', style: 'background:linear-gradient(180deg,#4fa4ff,#1778f2);color:#fff' }, svgIcon('mail', 20)),
        body: el('div', { className: 'app-win-body' }, form)
      });
      return;
    }

    if (id.startsWith('proj:') && payload) {
      const p = payload;
      const slug = repoSlugFromProject(p);
      const safeDemo = safeHttpUrl(p.demoUrl);
      const safeRepo = safeHttpUrl(p.repoUrl);
      const cloneCmd = slug ? `git clone https://github.com/${GH_USER}/${slug}.git` : '';

      const heroIcon = el('div', { className: 'proj-hero-icon', 'aria-hidden': 'true' },
        (p.usePhotoCover && p.image)
          ? el('img', { src: p.image, width: 56, height: 56, alt: '' })
          : createProjectIconTile(p, 56)
      );

      const statusBadge = p.isNewFromGitHub
        ? el('span', { className: 'proj-status-pill is-new' }, 'New')
        : safeDemo
          ? el('span', { className: 'proj-status-pill is-live' }, 'Live')
          : null;

      const metaBits = [];
      if (p.platform) metaBits.push(el('span', {}, p.platform));
      if (typeof p.stars === 'number' && p.stars > 0) metaBits.push(el('span', {}, `★ ${p.stars}`));
      if (p.period) metaBits.push(el('span', {}, p.period));

      const heroActions = el('div', { className: 'proj-hero-actions' });
      if (safeRepo) {
        heroActions.append(el('a', { href: safeRepo, target: '_blank', rel: 'noopener noreferrer', className: 'btn-pill-light' }, 'View on GitHub', svgIcon('external', 12)));
      }
      if (safeDemo) {
        heroActions.append(el('a', { href: safeDemo, target: '_blank', rel: 'noopener noreferrer', className: safeRepo ? 'btn-pill-dark' : 'btn-pill-light' }, 'Live Demo', svgIcon('external', 12)));
      }

      const hero = el('div', {
        className: 'proj-hero',
        style: `background:linear-gradient(125deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 62%, transparent 100%)`
      },
        el('div', { className: 'proj-hero-left' },
          heroIcon,
          el('div', { className: 'proj-hero-info' },
            el('div', { className: 'proj-hero-title-row' },
              el('h2', { className: 'proj-hero-title' }, p.title),
              statusBadge
            ),
            el('p', { className: 'proj-hero-sub' }, p.summary),
            el('div', { className: 'proj-hero-meta' }, metaBits)
          )
        ),
        heroActions
      );

      const panel = el('div', { className: 'proj-tab-panel', role: 'tabpanel' });

      const loadRepoFiles = async targetEl => {
        if (!slug) {
          targetEl.append(el('p', { className: 'proj-files-note' }, 'No GitHub repository linked.'));
          return;
        }
        if (!repoFilesCache.has(slug)) {
          targetEl.append(el('p', { className: 'proj-files-note' }, 'Loading files from GitHub…'));
          try {
            const res = await fetch(`https://api.github.com/repos/${GH_USER}/${encodeURIComponent(slug)}/contents`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            if (!Array.isArray(data)) throw new Error('Invalid list');
            repoFilesCache.set(slug, data.slice(0, 14));
          } catch {
            targetEl.textContent = '';
            targetEl.append(el('p', { className: 'proj-files-note' }, 'Could not load live file list (offline or API rate-limited). View all files directly on GitHub.'));
            return;
          }
        }
        const entries = repoFilesCache.get(slug) || [];
        targetEl.textContent = '';
        if (entries.length === 0) {
          targetEl.append(el('p', { className: 'proj-files-note' }, 'Repository appears empty.'));
          return;
        }
        const sorted = [...entries].sort((a, b) => (a.type === b.type ? a.name.localeCompare(b.name) : a.type === 'dir' ? -1 : 1));
        sorted.forEach(item => {
          const sizeTxt = item.type === 'dir'
            ? 'folder'
            : item.size >= 1024 ? `${(item.size / 1024).toFixed(1)} KB` : `${item.size} B`;
          const href = safeHttpUrl(item.html_url);
          const row = el(href ? 'a' : 'div', {
            className: 'proj-file-row',
            ...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})
          },
            el('span', { className: 'proj-file-name' }, svgIcon(item.type === 'dir' ? 'briefcase' : 'file', 13), el('span', {}, item.name)),
            el('span', { className: 'proj-file-meta' }, sizeTxt)
          );
          targetEl.append(row);
        });
      };

      const tabs = [
        {
          id: 'overview',
          label: 'Overview',
          render: () => el('div', { className: 'proj-overview-grid' },
            el('div', { className: 'proj-block' },
              el('p', { className: 'proj-section-kicker' }, 'Highlights'),
              el('ul', { className: 'proj-contrib-list' }, ...(p.contributions || []).map(c => el('li', {}, c))),
              el('p', { className: 'proj-section-kicker', style: 'margin-top:8px' }, 'Tech & Topics'),
              el('div', { className: 'chip-wrap' }, ...(p.tags || []).map(t => el('span', { className: 'chip' }, t)))
            ),
            el('div', { className: 'proj-block' },
              el('p', { className: 'proj-section-kicker' }, 'Repository Info'),
              el('div', { className: 'proj-metrics-grid' },
                ...(p.metrics || []).map(m => el('div', { className: 'proj-metric-box' }, el('span', {}, m.label), el('strong', {}, m.value)))
              )
            )
          )
        },
        {
          id: 'files',
          label: 'Code & Files',
          render: () => {
            const list = el('div', { className: 'proj-files-list' });
            const wrap = el('div', {},
              cloneCmd
                ? el('div', { className: 'proj-clone-bar' },
                  el('code', {}, cloneCmd),
                  el('button', {
                    type: 'button',
                    className: 'proj-copy-btn',
                    onClick: async () => {
                      try { await navigator.clipboard.writeText(cloneCmd); } catch { }
                      showToast('Copied git clone command');
                    }
                  }, svgIcon('copy', 11), 'Copy')
                )
                : null,
              list
            );
            loadRepoFiles(list);
            return wrap;
          }
        }
      ];

      if (p.usePhotoCover && p.image) {
        tabs.push({
          id: 'preview',
          label: 'Preview',
          render: () => el('img', { src: p.image, alt: p.title, className: 'proj-preview-img' })
        });
      }

      let tabIdx = 0;
      const showTab = idx => {
        tabIdx = (idx + tabs.length) % tabs.length;
        tabBtns.forEach((b, i) => {
          b.classList.toggle('is-active', i === tabIdx);
          b.setAttribute('aria-selected', String(i === tabIdx));
        });
        panel.textContent = '';
        const node = tabs[tabIdx].render();
        if (!reducedMotion.matches) node.classList.add('proj-stage-enter');
        panel.append(node);
      };

      const tabBtns = tabs.map((t, i) => el('button', {
        type: 'button',
        role: 'tab',
        className: `proj-tab-btn ${i === 0 ? 'is-active' : ''}`,
        'aria-selected': String(i === 0),
        onClick: () => showTab(i)
      }, t.label));

      showTab(0);

      const sheet = el('div', { className: 'proj-sheet' },
        hero,
        el('div', { className: 'proj-tabs-bar' },
          el('div', { className: 'proj-tabs', role: 'tablist', 'aria-label': 'Project sections' }, tabBtns),
          el('span', { className: 'proj-cat-label' }, p.categoryLabel || 'GitHub')
        ),
        panel
      );

      const projWin = createAppWindow({
        id, title: p.shortTitle, ext: `  ${p.year}`, className: 'win-project',
        dockIcon: () => el('span', { className: 'dock-app-icon' }, createProjectIconTile(p, 40)),
        body: sheet
      });
      projWin.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') showTab(tabIdx + 1);
        else if (e.key === 'ArrowLeft') showTab(tabIdx - 1);
      });
    }
  }

  /* ==================== SPOTLIGHT ⌘K <dialog> (Modern Web Guidance) ==================== */
  const spotlight = $('spotlight-dialog');
  const spotlightInput = $('spotlight-input');
  const spotlightList = $('spotlight-list');
  let spotItems = [];
  let spotIdx = 0;

  async function closeSpotlight() {
    if (!spotlight.open) return;
    if (!(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay())) {
      spotlight.setAttribute('data-closing', '');
      const anims = spotlight.getAnimations({ subtree: true });
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map(a => a.finished)),
          new Promise(r => setTimeout(r, 400))
        ]);
      }
      if (!spotlight.hasAttribute('data-closing')) return;
      spotlight.removeAttribute('data-closing');
    }
    spotlight.close();
  }

  // Fallback light dismiss where closedby isn't supported (Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (e) => {
      const r = spotlight.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    spotlight.addEventListener('pointerdown', e => { pressedOutside = isOutside(e); });
    spotlight.addEventListener('pointerup', e => { if (pressedOutside && isOutside(e)) closeSpotlight(); });
  }

  spotlight.addEventListener('cancel', e => {
    e.preventDefault();
    closeSpotlight();
  });

  function renderSpotlight() {
    const q = spotlightInput.value.trim().toLowerCase();
    const all = getAllSearchableItems();
    spotItems = q ? all.filter(it => `${it.title} ${it.sub} ${it.kind}`.toLowerCase().includes(q)) : all;
    spotIdx = Math.min(spotIdx, Math.max(0, spotItems.length - 1));
    spotlightList.textContent = '';

    if (spotItems.length === 0) {
      spotlightList.append(el('li', { className: 'finder-empty' }, 'No matching items.'));
      return;
    }

    spotItems.forEach((it, idx) => {
      const li = el('li', { role: 'presentation' },
        el('button', {
          type: 'button',
          className: `spotlight-item ${idx === spotIdx ? 'is-active' : ''}`,
          role: 'option',
          'aria-selected': String(idx === spotIdx),
          onMouseenter: () => {
            spotIdx = idx;
            $$('.spotlight-item', spotlightList).forEach((b, i) => {
              b.classList.toggle('is-active', i === idx);
              b.setAttribute('aria-selected', String(i === idx));
            });
          },
          onClick: () => {
            closeSpotlight();
            unlockDesktop();
            it.action();
          }
        }, it.icon(), el('span', { className: 'spotlight-item-meta' }, el('strong', {}, it.title), el('span', {}, it.sub)), el('span', { className: 'spotlight-kind' }, it.kind))
      );
      spotlightList.append(li);
    });
  }

  function openSpotlight() {
    if (spotlight.open) return;
    spotlightInput.value = '';
    spotIdx = 0;
    renderSpotlight();
    spotlight.showModal();
    requestAnimationFrame(() => spotlightInput.focus());
  }

  $('spotlight-trigger').addEventListener('click', openSpotlight);
  $('mobile-search-btn').addEventListener('click', openSpotlight);
  $('spotlight-close').addEventListener('click', closeSpotlight);
  spotlightInput.addEventListener('input', () => { spotIdx = 0; renderSpotlight(); });
  spotlightInput.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (spotItems.length) { spotIdx = (spotIdx + 1) % spotItems.length; renderSpotlight(); }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (spotItems.length) { spotIdx = (spotIdx - 1 + spotItems.length) % spotItems.length; renderSpotlight(); }
    } else if (e.key === 'Enter' && spotItems[spotIdx]) {
      e.preventDefault();
      const chosen = spotItems[spotIdx];
      closeSpotlight();
      unlockDesktop();
      chosen.action();
    }
  });

  /* ==================== GLOBAL SHORTCUTS ==================== */
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (spotlight.open) closeSpotlight();
      else openSpotlight();
      return;
    }
    if (e.key === 'Escape' && !spotlight.open) {
      if (!sortMenu.hidden) { closeSortMenu(); return; }
      if (openWindows.size > 0) {
        // Close top-most visible window
        const visible = [...openWindows.entries()].filter(([, r]) => !r.minimized);
        if (visible.length > 0) {
          visible.sort((a, b) => Number(b[1].el.style.zIndex || 0) - Number(a[1].el.style.zIndex || 0));
          closeWindow(visible[0][0]);
          return;
        }
      }
      if (state.folder !== 'home' && !document.body.classList.contains('is-locked')) {
        navigateTo('home');
      }
    }
  });

  /* ==================== INITIALIZE & DEEP LINKS ==================== */
  renderFinder();
  function applyHashRoute() {
    const hash = location.hash.replace(/^#/, '');
    if (!hash) return;
    unlockDesktop();
    if (hash.startsWith('project/')) {
      const pid = hash.slice('project/'.length);
      const found = DATA.projects.find(p => p.id === pid);
      navigateTo('work', false);
      if (found) openWindow(`proj:${found.id}`, found);
    } else if (DATA.folders.some(f => f.id === hash)) {
      navigateTo(hash, false);
    }
  }
  applyHashRoute();
  window.addEventListener('hashchange', applyHashRoute);
  // Auto-sync future public GitHub repos in the background (30-min cache + offline fallback)
  syncGitHubProjects(false);
})();
