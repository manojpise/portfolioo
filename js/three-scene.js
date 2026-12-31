/**
 * 3D WebGL Scene Engine — Manoj Pise Portfolio
 * Optimized for dark hero background with glowing geometric shapes.
 * Performance: 50fps cap, debounced resize, IntersectionObserver pause.
 */

(function () {
  'use strict';

  const canvas = document.getElementById('webgl-hero-3d');
  if (!canvas || typeof THREE === 'undefined') return;

  const heroSection = document.getElementById('hero') || canvas.parentElement;

  // Scene — alpha:true for transparent canvas over dark gradient bg
  const scene = new THREE.Scene();

  let width = heroSection.clientWidth || window.innerWidth;
  let height = heroSection.clientHeight || window.innerHeight;

  const camera = new THREE.PerspectiveCamera(45, width / height, 1, 2000);
  camera.position.z = 520;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: window.devicePixelRatio < 2,
    powerPreference: 'default'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  // --- 1. Central 3D Geometric Group ---
  const coreGroup = new THREE.Group();
  scene.add(coreGroup);

  // Outer Icosahedron — bright sky blue wireframe on dark bg
  const outerGeom = new THREE.IcosahedronGeometry(130, 2);
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,   // sky-400 — bright on dark
    wireframe: true,
    transparent: true,
    opacity: 0.30
  });
  const outerMesh = new THREE.Mesh(outerGeom, outerMat);
  coreGroup.add(outerMesh);

  // Inner Dodecahedron — emerald green on dark bg
  const innerGeom = new THREE.DodecahedronGeometry(75, 1);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0x4ade80,   // green-400 — bright on dark
    wireframe: true,
    transparent: true,
    opacity: 0.50
  });
  const innerMesh = new THREE.Mesh(innerGeom, innerMat);
  coreGroup.add(innerMesh);

  // Gyro Ring 1 — blue-400
  const ring1Geom = new THREE.TorusGeometry(158, 0.75, 16, 80);
  const ring1Mat = new THREE.MeshBasicMaterial({
    color: 0x60a5fa,   // blue-400
    transparent: true,
    opacity: 0.38,
    blending: THREE.AdditiveBlending
  });
  const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
  ring1.rotation.x = Math.PI / 3;
  coreGroup.add(ring1);

  // Gyro Ring 2 — violet-400
  const ring2Geom = new THREE.TorusGeometry(182, 0.75, 16, 80);
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0xa78bfa,   // violet-400
    transparent: true,
    opacity: 0.25,
    blending: THREE.AdditiveBlending
  });
  const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
  ring2.rotation.y = Math.PI / 4;
  coreGroup.add(ring2);

  // --- 2. Particle Constellation — 320 glowing points ---
  const particleCount = 320;
  const particleGeom = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const r = 230 + Math.random() * 420;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const particleMat = new THREE.PointsMaterial({
    color: 0x93c5fd,   // blue-300 — glowing on dark
    size: 2.2,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const particleSystem = new THREE.Points(particleGeom, particleMat);
  scene.add(particleSystem);

  // --- 3. Mouse Parallax ---
  let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;

  window.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    if (e.clientY < rect.top || e.clientY > rect.bottom) return;
    targetX = ((e.clientX - rect.left - rect.width / 2) / rect.width) * 1.2;
    targetY = ((e.clientY - rect.top - rect.height / 2) / rect.height) * 1.2;
  }, { passive: true });

  // --- 4. Render Loop: 50fps cap + IntersectionObserver pause ---
  let isVisible = true;
  let rafId = null;
  let lastTime = 0;
  const FRAME_MS = 1000 / 50;

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible && !rafId) animate(0);
    }, { threshold: 0.01 }).observe(heroSection);
  }

  const clock = new THREE.Clock();

  function animate(now) {
    if (!isVisible) { rafId = null; return; }
    rafId = requestAnimationFrame(animate);
    if (now - lastTime < FRAME_MS) return;
    lastTime = now;

    const t = clock.getElapsedTime();
    mouseX += (targetX - mouseX) * 0.05;
    mouseY += (targetY - mouseY) * 0.05;

    coreGroup.rotation.y += 0.004 + mouseX * 0.015;
    coreGroup.rotation.x += 0.0025 - mouseY * 0.015;

    innerMesh.rotation.y -= 0.007;
    innerMesh.rotation.z += 0.004;
    ring1.rotation.z += 0.003;
    ring2.rotation.x += 0.003;

    particleSystem.rotation.y = t * 0.016 + mouseX * 0.07;
    particleSystem.rotation.x = t * 0.009 - mouseY * 0.07;

    camera.position.x = mouseX * 45;
    camera.position.y = -mouseY * 30;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate(0);

  // --- 5. Debounced Resize ---
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      width = heroSection.clientWidth || window.innerWidth;
      height = heroSection.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }, 150);
  }, { passive: true });

})();
