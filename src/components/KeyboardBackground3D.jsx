import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const KEY_UNIT = 0.62;
const KEY_GAP = 0.055;
const KEY_HEIGHT = 0.34;
const ROW_COUNT = 5;
const TOTAL_UNITS = 16;

const KEYBOARD_ROWS = [
  [
    { label: 'ESC', u: 1, role: 'accent', code: 'Escape' },
    { label: '1', u: 1, role: 'alpha', code: 'Digit1' },
    { label: '2', u: 1, role: 'alpha', code: 'Digit2' },
    { label: '3', u: 1, role: 'alpha', code: 'Digit3' },
    { label: '4', u: 1, role: 'alpha', code: 'Digit4' },
    { label: '5', u: 1, role: 'alpha', code: 'Digit5' },
    { label: '6', u: 1, role: 'alpha', code: 'Digit6' },
    { label: '7', u: 1, role: 'alpha', code: 'Digit7' },
    { label: '8', u: 1, role: 'alpha', code: 'Digit8' },
    { label: '9', u: 1, role: 'alpha', code: 'Digit9' },
    { label: '0', u: 1, role: 'alpha', code: 'Digit0' },
    { label: '-', u: 1, role: 'alpha', code: 'Minus' },
    { label: '=', u: 1, role: 'alpha', code: 'Equal' },
    { label: 'BKSP', u: 2, role: 'mod', code: 'Backspace' },
    { label: 'DEL', u: 1, role: 'mod', code: 'Delete' },
  ],
  [
    { label: 'TAB', u: 1.5, role: 'mod', code: 'Tab' },
    { label: 'Q', u: 1, role: 'alpha', code: 'KeyQ' },
    { label: 'W', u: 1, role: 'alpha', code: 'KeyW' },
    { label: 'E', u: 1, role: 'alpha', code: 'KeyE' },
    { label: 'R', u: 1, role: 'accent', code: 'KeyR' },
    { label: 'T', u: 1, role: 'alpha', code: 'KeyT' },
    { label: 'Y', u: 1, role: 'alpha', code: 'KeyY' },
    { label: 'U', u: 1, role: 'alpha', code: 'KeyU' },
    { label: 'I', u: 1, role: 'alpha', code: 'KeyI' },
    { label: 'O', u: 1, role: 'alpha', code: 'KeyO' },
    { label: 'P', u: 1, role: 'alpha', code: 'KeyP' },
    { label: '[', u: 1, role: 'alpha', code: 'BracketLeft' },
    { label: ']', u: 1, role: 'alpha', code: 'BracketRight' },
    { label: '\\', u: 1.5, role: 'mod', code: 'Backslash' },
    { label: 'PGUP', u: 1, role: 'mod', code: 'PageUp' },
  ],
  [
    { label: 'CAPS', u: 1.75, role: 'mod', code: 'CapsLock' },
    { label: 'A', u: 1, role: 'alpha', code: 'KeyA' },
    { label: 'S', u: 1, role: 'alpha', code: 'KeyS' },
    { label: 'D', u: 1, role: 'alpha', code: 'KeyD' },
    { label: 'F', u: 1, role: 'alpha', code: 'KeyF' },
    { label: 'G', u: 1, role: 'alpha', code: 'KeyG' },
    { label: 'H', u: 1, role: 'alpha', code: 'KeyH' },
    { label: 'J', u: 1, role: 'alpha', code: 'KeyJ' },
    { label: 'K', u: 1, role: 'accent', code: 'KeyK' },
    { label: 'L', u: 1, role: 'alpha', code: 'KeyL' },
    { label: ';', u: 1, role: 'alpha', code: 'Semicolon' },
    { label: "'", u: 1, role: 'alpha', code: 'Quote' },
    { label: 'ENTER', u: 2.25, role: 'accent', code: 'Enter' },
    { label: 'PGDN', u: 1, role: 'mod', code: 'PageDown' },
  ],
  [
    { label: 'SHIFT', u: 2.25, role: 'mod', code: 'ShiftLeft' },
    { label: 'Z', u: 1, role: 'alpha', code: 'KeyZ' },
    { label: 'X', u: 1, role: 'alpha', code: 'KeyX' },
    { label: 'C', u: 1, role: 'alpha', code: 'KeyC' },
    { label: 'V', u: 1, role: 'alpha', code: 'KeyV' },
    { label: 'B', u: 1, role: 'alpha', code: 'KeyB' },
    { label: 'N', u: 1, role: 'alpha', code: 'KeyN' },
    { label: 'M', u: 1, role: 'alpha', code: 'KeyM' },
    { label: ',', u: 1, role: 'alpha', code: 'Comma' },
    { label: '.', u: 1, role: 'alpha', code: 'Period' },
    { label: '/', u: 1, role: 'alpha', code: 'Slash' },
    { label: 'SHIFT', u: 1.75, role: 'mod', code: 'ShiftRight' },
    { label: '▲', u: 1, role: 'accent', code: 'ArrowUp' },
    { label: 'END', u: 1, role: 'mod', code: 'End' },
  ],
  [
    { label: 'CTRL', u: 1.25, role: 'mod', code: 'ControlLeft' },
    { label: 'SYS', u: 1.25, role: 'mod', code: 'MetaLeft' },
    { label: 'ALT', u: 1.25, role: 'mod', code: 'AltLeft' },
    { label: 'RITIK // DEV', u: 6.25, role: 'space', code: 'Space' },
    { label: 'FN', u: 1, role: 'mod', code: 'Fn' },
    { label: 'ALT', u: 1, role: 'mod', code: 'AltRight' },
    { label: '◄', u: 1, role: 'accent', code: 'ArrowLeft' },
    { label: '▼', u: 1, role: 'accent', code: 'ArrowDown' },
    { label: '►', u: 1, role: 'accent', code: 'ArrowRight' },
  ],
];

const FLOATING_KEYS = [
  { label: '/>', role: 'accent', pos: [-5.6, 2.3, -1.6], rot: [0.4, 0.5, -0.2], speed: 0.9 },
  { label: 'SSH', role: 'mod', pos: [5.5, 2.0, -2.0], rot: [-0.3, -0.6, 0.25], speed: 1.1 },
  { label: 'GIT', role: 'alpha', pos: [-5.1, -2.2, -0.8], rot: [0.5, -0.4, 0.3], speed: 0.75 },
  { label: 'AWS', role: 'accent', pos: [5.2, -1.9, -1.2], rot: [-0.4, 0.45, -0.3], speed: 1.0 },
];

function createLegendTexture(label, role) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const isLong = label.length > 2;
  const fontSize = isLong ? 34 : 52;
  ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (role === 'accent') {
    ctx.fillStyle = '#0A0C10';
  } else if (role === 'space') {
    ctx.fillStyle = 'rgba(56, 189, 248, 0.78)';
  } else if (role === 'mod') {
    ctx.fillStyle = 'rgba(156, 163, 175, 0.85)';
  } else {
    ctx.fillStyle = 'rgba(243, 244, 246, 0.88)';
  }

  ctx.fillText(label, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

export default function KeyboardBackground3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0c10, 0.048);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 1.8, 8.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 1.8);
    keyLight.position.set(4.5, 7.5, 6);
    scene.add(keyLight);

    const cyanRimLight = new THREE.PointLight(0x38bdf8, 18, 22, 1.6);
    cyanRimLight.position.set(-4.2, 2.2, 3.8);
    scene.add(cyanRimLight);

    const indigoFillLight = new THREE.PointLight(0x6366f1, 10, 20, 1.7);
    indigoFillLight.position.set(4.8, -1.5, 3.2);
    scene.add(indigoFillLight);

    // Keyboard Root Group
    const keyboardGroup = new THREE.Group();
    scene.add(keyboardGroup);

    const deckWidth = TOTAL_UNITS * KEY_UNIT;
    const deckDepth = ROW_COUNT * KEY_UNIT;
    const caseWidth = deckWidth + 0.56;
    const caseDepth = deckDepth + 0.56;

    const disposables = [];
    const track = (item) => {
      disposables.push(item);
      return item;
    };

    // CNC Aluminum Chassis
    const chassisGeo = track(new RoundedBoxGeometry(caseWidth, 0.56, caseDepth, 4, 0.14));
    const chassisMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x10141d,
        metalness: 0.78,
        roughness: 0.3,
      })
    );
    const chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
    chassisMesh.position.y = -0.24;
    keyboardGroup.add(chassisMesh);

    // Recessed Switch Plate + Cyan PCB Underglow Strip
    const plateGeo = track(new THREE.BoxGeometry(deckWidth + 0.14, 0.04, deckDepth + 0.14));
    const plateMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x07090d,
        metalness: 0.5,
        roughness: 0.6,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.16,
      })
    );
    const plateMesh = new THREE.Mesh(plateGeo, plateMat);
    plateMesh.position.y = 0.045;
    keyboardGroup.add(plateMesh);

    // Accent metallic rear strip on top bezel
    const bezelStripGeo = track(new RoundedBoxGeometry(2.6, 0.06, 0.1, 2, 0.02));
    const bezelStripMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.75,
        metalness: 0.3,
        roughness: 0.2,
      })
    );
    const bezelStrip = new THREE.Mesh(bezelStripGeo, bezelStripMat);
    bezelStrip.position.set(0, 0.055, -caseDepth / 2 + 0.14);
    keyboardGroup.add(bezelStrip);

    // Shared Materials & Geometries for Keycaps
    const baseMaterials = {
      alpha: track(
        new THREE.MeshStandardMaterial({ color: 0x1a202c, metalness: 0.25, roughness: 0.52 })
      ),
      mod: track(
        new THREE.MeshStandardMaterial({ color: 0x12161f, metalness: 0.35, roughness: 0.48 })
      ),
      accent: track(
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.35,
          metalness: 0.2,
          roughness: 0.35,
        })
      ),
      space: track(
        new THREE.MeshStandardMaterial({ color: 0x151b26, metalness: 0.35, roughness: 0.45 })
      ),
    };

    const geometryCache = new Map();
    const getKeyGeo = (u) => {
      if (!geometryCache.has(u)) {
        const w = u * KEY_UNIT - KEY_GAP;
        const d = KEY_UNIT - KEY_GAP;
        geometryCache.set(u, track(new RoundedBoxGeometry(w, KEY_HEIGHT, d, 3, 0.06)));
      }
      return geometryCache.get(u);
    };

    const decalGeoCache = new Map();
    const getDecalGeo = (u) => {
      if (!decalGeoCache.has(u)) {
        const w = (u * KEY_UNIT - KEY_GAP) * 0.78;
        const d = (KEY_UNIT - KEY_GAP) * 0.44;
        decalGeoCache.set(u, track(new THREE.PlaneGeometry(w, d)));
      }
      return decalGeoCache.get(u);
    };

    const legendMatCache = new Map();
    const getLegendMat = (label, role) => {
      const cacheKey = `${role}:${label}`;
      if (!legendMatCache.has(cacheKey)) {
        const tex = track(createLegendTexture(label, role));
        legendMatCache.set(
          cacheKey,
          track(
            new THREE.MeshBasicMaterial({
              map: tex,
              transparent: true,
              depthWrite: false,
            })
          )
        );
      }
      return legendMatCache.get(cacheKey);
    };

    const keysList = [];
    const keysByCode = new Map();

    KEYBOARD_ROWS.forEach((row, rowIdx) => {
      let cursorU = 0;
      const zPos = (rowIdx - (ROW_COUNT - 1) / 2) * KEY_UNIT;

      row.forEach((keyDef, colIdx) => {
        const xPos = (cursorU + keyDef.u / 2 - TOTAL_UNITS / 2) * KEY_UNIT;
        cursorU += keyDef.u;

        const keyGroup = new THREE.Group();
        const baseY = 0.22;
        keyGroup.position.set(xPos, baseY, zPos);

        // Clone material only for accent/interactive flash capability or keep shared + underglow dot
        const bodyMesh = new THREE.Mesh(getKeyGeo(keyDef.u), baseMaterials[keyDef.role]);
        keyGroup.add(bodyMesh);

        const decalMesh = new THREE.Mesh(
          getDecalGeo(keyDef.u),
          getLegendMat(keyDef.label, keyDef.role)
        );
        decalMesh.rotation.x = -Math.PI / 2;
        decalMesh.position.y = KEY_HEIGHT / 2 + 0.004;
        keyGroup.add(decalMesh);

        keyboardGroup.add(keyGroup);

        const keyEntry = {
          group: keyGroup,
          baseY,
          x: xPos,
          z: zPos,
          press: 0,
          phase: rowIdx * 0.65 + colIdx * 0.35,
        };
        keysList.push(keyEntry);
        if (keyDef.code) {
          keysByCode.set(keyDef.code, keyEntry);
        }
      });
    });

    // Floating Detached Keycaps in Periphery
    const floatingEntries = FLOATING_KEYS.map((fk, idx) => {
      const group = new THREE.Group();
      const body = new THREE.Mesh(getKeyGeo(1.15), baseMaterials[fk.role]);
      const decal = new THREE.Mesh(getDecalGeo(1.15), getLegendMat(fk.label, fk.role));
      decal.rotation.x = -Math.PI / 2;
      decal.position.y = KEY_HEIGHT / 2 + 0.004;
      group.add(body, decal);
      group.position.set(...fk.pos);
      group.rotation.set(...fk.rot);
      scene.add(group);
      return {
        group,
        basePos: [...fk.pos],
        baseRot: [...fk.rot],
        speed: fk.speed,
        offset: idx * 1.4,
      };
    });

    // Subtle Star/Dust Particles in Depth
    const particleCount = 120;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 18;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const particleGeo = track(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = track(
      new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: 0.035,
        transparent: true,
        opacity: 0.45,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Input & Scroll State
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const handlePointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleKeyDown = (e) => {
      const target = keysByCode.get(e.code);
      if (target) {
        target.press = 1;
      }
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const currentY = window.scrollY;
      const targetProgress = THREE.MathUtils.clamp(currentY / maxScroll, 0, 1);
      scrollProgress = THREE.MathUtils.lerp(scrollProgress, targetProgress, 0.08);

      const deltaY = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      scrollVelocity = THREE.MathUtils.lerp(
        scrollVelocity,
        Math.min(deltaY * 0.015, 1),
        0.12
      );

      pointer.x = THREE.MathUtils.lerp(pointer.x, pointer.targetX, 0.05);
      pointer.y = THREE.MathUtils.lerp(pointer.y, pointer.targetY, 0.05);

      // Scroll-Driven Camera & Keyboard Choreography
      const motionScale = prefersReducedMotion ? 0 : 1;
      const targetCamX = Math.sin(scrollProgress * Math.PI * 1.4) * 1.3 + pointer.x * 0.35;
      const targetCamY = 1.65 - scrollProgress * 0.75 - pointer.y * 0.25;
      const targetCamZ = 8.4 - Math.sin(scrollProgress * Math.PI) * 1.35;

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.06);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.06);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.06);
      camera.lookAt(0, -0.15, 0);

      keyboardGroup.rotation.x =
        0.58 + scrollProgress * 0.38 + pointer.y * 0.08 * motionScale;
      keyboardGroup.rotation.y =
        -0.22 + scrollProgress * 0.55 + pointer.x * 0.14 * motionScale;
      keyboardGroup.rotation.z = -0.06 + Math.sin(scrollProgress * Math.PI) * 0.08;
      keyboardGroup.position.y = -0.55 + Math.sin(elapsed * 0.7) * 0.08 * motionScale;

      // Keycap ambient wave + scroll ripple + physical keypress decay
      for (let i = 0; i < keysList.length; i += 1) {
        const k = keysList[i];
        k.press = THREE.MathUtils.lerp(k.press, 0, 0.14);
        const wave =
          motionScale *
          (Math.sin(elapsed * 1.6 + k.phase) * 0.014 +
            Math.sin(elapsed * 5 + k.x * 1.3) * 0.045 * scrollVelocity);
        k.group.position.y = k.baseY + wave - k.press * 0.11;
      }

      // Floating peripheral keycaps
      if (!prefersReducedMotion) {
        for (let i = 0; i < floatingEntries.length; i += 1) {
          const f = floatingEntries[i];
          f.group.position.y =
            f.basePos[1] + Math.sin(elapsed * f.speed + f.offset) * 0.24;
          f.group.rotation.x =
            f.baseRot[0] + Math.sin(elapsed * 0.5 + f.offset) * 0.18;
          f.group.rotation.y = f.baseRot[1] + elapsed * 0.18 * f.speed;
        }
        particles.rotation.y = elapsed * 0.02;
      }

      // Subtle breathing on cyan PCB glow
      plateMat.emissiveIntensity = 0.16 + Math.sin(elapsed * 1.4) * 0.05 + scrollVelocity * 0.25;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => {
        if (typeof d.dispose === 'function') d.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
