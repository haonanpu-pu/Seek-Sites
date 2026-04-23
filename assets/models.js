/* ==========================================================
   SEEK · 3D model library
   Usage: SEEK3D.init('canvas-id', 'model-name')
   Models: pyrolysis | fertilizer | epc | carbon
   ========================================================== */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';

const MATERIALS = {
  steel: new THREE.MeshStandardMaterial({ color: 0xbfc8c2, metalness: 0.85, roughness: 0.35 }),
  darkSteel: new THREE.MeshStandardMaterial({ color: 0x4a544e, metalness: 0.9, roughness: 0.4 }),
  accent: new THREE.MeshStandardMaterial({ color: 0x9ae66e, metalness: 0.3, roughness: 0.5, emissive: 0x2a4018, emissiveIntensity: 0.3 }),
  hot: new THREE.MeshStandardMaterial({ color: 0xf2a93c, emissive: 0xf2a93c, emissiveIntensity: 0.9, metalness: 0.1, roughness: 0.6 }),
  concrete: new THREE.MeshStandardMaterial({ color: 0x1a211d, metalness: 0.1, roughness: 0.95 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x9ae66e, metalness: 0.2, roughness: 0.1, transparent: true, opacity: 0.3, emissive: 0x9ae66e, emissiveIntensity: 0.2 })
};

// ---------- MODEL: PYROLYSIS SYSTEM ----------
function buildPyrolysis(parent, extras) {
  // ground
  const ground = new THREE.Mesh(new THREE.CircleGeometry(14, 64), MATERIALS.concrete);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.6;
  ground.receiveShadow = true;
  parent.add(ground);

  const grid = new THREE.GridHelper(20, 20, 0x1a3020, 0x111814);
  grid.position.y = -0.59;
  grid.material.transparent = true;
  grid.material.opacity = 0.4;
  parent.add(grid);

  // hopper
  const hopper = new THREE.Group();
  hopper.position.set(-4.2, 0, 0);
  for (let i = 0; i < 4; i++) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 0.1), MATERIALS.darkSteel);
    leg.position.set((i % 2 === 0 ? -0.55 : 0.55), 0, (i < 2 ? -0.55 : 0.55));
    leg.castShadow = true;
    hopper.add(leg);
  }
  const funnel = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.2, 4, 1, true), MATERIALS.steel);
  funnel.position.y = 1.2;
  funnel.rotation.y = Math.PI / 4;
  funnel.castShadow = true;
  hopper.add(funnel);
  const cap = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.04, 8, 24), MATERIALS.accent);
  cap.position.y = 1.78;
  cap.rotation.x = Math.PI / 2;
  hopper.add(cap);
  parent.add(hopper);

  // kiln
  const kilnGroup = new THREE.Group();
  kilnGroup.position.set(-1.5, 0.8, 0);
  const kiln = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 3.6, 32), MATERIALS.steel);
  kiln.rotation.z = Math.PI / 2;
  kiln.castShadow = true;
  kilnGroup.add(kiln);
  extras.kiln = kiln;

  for (let i = -1; i <= 1; i++) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.04, 8, 32), MATERIALS.darkSteel);
    band.rotation.y = Math.PI / 2;
    band.position.x = i * 1.2;
    kilnGroup.add(band);
  }

  const viewport = new THREE.Mesh(new THREE.CircleGeometry(0.18, 24), MATERIALS.hot.clone());
  viewport.rotation.y = Math.PI / 2;
  viewport.position.set(0.701, 0.1, 0);
  kilnGroup.add(viewport);
  extras.viewport = viewport;

  for (let i = 0; i < 2; i++) {
    const cradleX = (i === 0 ? -1.0 : 1.0);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 1.6), MATERIALS.darkSteel);
    base.position.set(cradleX, -0.95, 0);
    base.castShadow = true;
    kilnGroup.add(base);
  }

  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 1.4, 16), MATERIALS.darkSteel);
  chimney.position.set(0.4, 1.2, 0);
  chimney.castShadow = true;
  kilnGroup.add(chimney);
  const chimneyCap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 16), MATERIALS.accent);
  chimneyCap.position.set(0.4, 1.94, 0);
  kilnGroup.add(chimneyCap);
  parent.add(kilnGroup);

  // condenser
  const cond = new THREE.Group();
  cond.position.set(2.2, 0, 1.6);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.4, 24), MATERIALS.steel);
  tank.position.y = 1.2;
  tank.castShadow = true;
  cond.add(tank);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), MATERIALS.steel);
  dome.position.y = 2.4;
  cond.add(dome);
  for (let i = 0; i < 4; i++) {
    const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.03, 24), MATERIALS.darkSteel);
    fin.position.y = 0.6 + i * 0.45;
    cond.add(fin);
  }
  parent.add(cond);

  // output
  const out = new THREE.Group();
  out.position.set(3.2, 0, -1.8);
  const convBase = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.25, 0.8), MATERIALS.darkSteel);
  convBase.position.y = 0.3;
  convBase.rotation.y = -0.35;
  convBase.castShadow = true;
  out.add(convBase);
  const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.35, 0.9, 16), MATERIALS.steel);
  bin.position.set(0.5, 0.7, -0.3);
  bin.castShadow = true;
  out.add(bin);
  const binRim = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 8, 20), MATERIALS.accent);
  binRim.position.set(0.5, 1.16, -0.3);
  binRim.rotation.x = Math.PI / 2;
  out.add(binRim);
  parent.add(out);

  // pipes
  const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.6, 16), MATERIALS.darkSteel);
  p1.rotation.z = Math.PI / 2;
  p1.position.set(-2.85, 0.9, 0);
  parent.add(p1);

  const p2Curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.1, 1.1, 0), new THREE.Vector3(1.2, 1.6, 0.5), new THREE.Vector3(2.2, 1.8, 0.7)
  ]);
  parent.add(new THREE.Mesh(new THREE.TubeGeometry(p2Curve, 24, 0.1, 12, false), MATERIALS.darkSteel));

  // particles
  const particleCount = 40;
  const particleGeom = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const velocities = [];
  const chimneyPos = new THREE.Vector3(-1.5 + 0.4, 0.8 + 1.94, 0);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = chimneyPos.x + (Math.random() - 0.5) * 0.2;
    positions[i * 3 + 1] = chimneyPos.y + Math.random() * 2;
    positions[i * 3 + 2] = chimneyPos.z + (Math.random() - 0.5) * 0.2;
    velocities.push({ vy: 0.008 + Math.random() * 0.012, startY: chimneyPos.y });
  }
  particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(particleGeom, new THREE.PointsMaterial({
    color: 0x9ae66e, size: 0.08, transparent: true, opacity: 0.35, sizeAttenuation: true
  }));
  parent.add(particles);
  extras.particles = { mesh: particles, velocities, chimneyPos };
}

// ---------- MODEL: FERTILIZER GRANULATOR ----------
function buildFertilizer(parent, extras) {
  const ground = new THREE.Mesh(new THREE.CircleGeometry(14, 64), MATERIALS.concrete);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.6;
  ground.receiveShadow = true;
  parent.add(ground);

  const grid = new THREE.GridHelper(20, 20, 0x1a3020, 0x111814);
  grid.position.y = -0.59;
  grid.material.transparent = true;
  grid.material.opacity = 0.4;
  parent.add(grid);

  // large drum granulator (big slanted cylinder)
  const drumGroup = new THREE.Group();
  drumGroup.position.set(0, 1.2, 0);
  drumGroup.rotation.z = -0.15; // slight tilt
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 5, 32), MATERIALS.steel);
  drum.rotation.z = Math.PI / 2;
  drum.castShadow = true;
  drumGroup.add(drum);
  extras.drum = drum;

  // drum rings
  for (let i = -1.5; i <= 1.5; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.06, 8, 32), MATERIALS.darkSteel);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = i * 1.2;
    drumGroup.add(ring);
  }
  // accent stripe
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(1.33, 0.03, 8, 32), MATERIALS.accent);
  stripe.rotation.y = Math.PI / 2;
  drumGroup.add(stripe);
  parent.add(drumGroup);

  // drum support rollers
  for (let i = 0; i < 2; i++) {
    const x = i === 0 ? -1.8 : 1.8;
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 2.2), MATERIALS.darkSteel);
    base.position.set(x, -0.2, 0);
    base.castShadow = true;
    parent.add(base);
    for (let j = 0; j < 2; j++) {
      const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.35, 16), MATERIALS.accent);
      roller.rotation.x = Math.PI / 2;
      roller.position.set(x, 0.3, j === 0 ? -0.8 : 0.8);
      parent.add(roller);
    }
  }

  // feed hopper (top left)
  const feed = new THREE.Group();
  feed.position.set(-3.5, 0, 0);
  const feedTower = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3, 1.2), MATERIALS.steel);
  feedTower.position.y = 1.5;
  feedTower.castShadow = true;
  feed.add(feedTower);
  const feedTop = new THREE.Mesh(new THREE.ConeGeometry(0.9, 0.8, 4), MATERIALS.accent);
  feedTop.position.y = 3.4;
  feedTop.rotation.y = Math.PI / 4;
  feed.add(feedTop);
  // conveyor to drum
  const feedConv = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.15, 0.5), MATERIALS.darkSteel);
  feedConv.position.set(1.3, 1.4, 0);
  feedConv.rotation.z = -0.25;
  feed.add(feedConv);
  parent.add(feed);

  // output conveyor + bag station (right)
  const output = new THREE.Group();
  output.position.set(3.5, 0, 0);
  const outConv = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.2, 0.6), MATERIALS.darkSteel);
  outConv.position.y = 0.6;
  outConv.castShadow = true;
  output.add(outConv);
  // rollers under conveyor
  for (let i = 0; i < 6; i++) {
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.55, 12), MATERIALS.accent);
    r.rotation.x = Math.PI / 2;
    r.position.set(-1 + i * 0.4, 0.5, 0);
    output.add(r);
  }
  // stacked bags (simple boxes)
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 2; j++) {
      const bag = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.4, 0.35),
        new THREE.MeshStandardMaterial({ color: 0xe8efe9, roughness: 0.8 })
      );
      bag.position.set(1.3, 0.9 + j * 0.42, -0.2 + i * 0.4);
      bag.castShadow = true;
      output.add(bag);
    }
  }
  parent.add(output);

  // overhead pipe
  const pipeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.5, 3.2, 0),
    new THREE.Vector3(-2, 3.8, 0),
    new THREE.Vector3(0, 3.5, 0),
    new THREE.Vector3(2, 3.8, 0),
    new THREE.Vector3(3.5, 3.2, 0)
  ]);
  parent.add(new THREE.Mesh(new THREE.TubeGeometry(pipeCurve, 32, 0.08, 12, false), MATERIALS.accent));
}

// ---------- MODEL: EPC FACILITY (abstract plant layout) ----------
function buildEPC(parent, extras) {
  const ground = new THREE.Mesh(new THREE.CircleGeometry(14, 64), MATERIALS.concrete);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.6;
  ground.receiveShadow = true;
  parent.add(ground);

  const grid = new THREE.GridHelper(20, 20, 0x1a3020, 0x111814);
  grid.position.y = -0.59;
  grid.material.transparent = true;
  grid.material.opacity = 0.4;
  parent.add(grid);

  // central control tower
  const tower = new THREE.Group();
  const towerBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.5, 1.6), MATERIALS.steel);
  towerBase.position.y = 1.75;
  towerBase.castShadow = true;
  tower.add(towerBase);
  // windows (emissive strips)
  for (let i = 0; i < 6; i++) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 1.62), MATERIALS.glass);
    win.position.y = 0.6 + i * 0.55;
    tower.add(win);
  }
  // antenna
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.2, 8), MATERIALS.accent);
  ant.position.y = 4.1;
  tower.add(ant);
  parent.add(tower);
  extras.tower = tower;

  // surrounding tanks (3 cylinders around)
  const tankPositions = [
    [-3, 0, -2], [3, 0, -2], [0, 0, 3.5]
  ];
  tankPositions.forEach((p, i) => {
    const t = new THREE.Group();
    t.position.set(p[0], p[1], p[2]);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 2.5, 24), MATERIALS.steel);
    tank.position.y = 1.25;
    tank.castShadow = true;
    t.add(tank);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), MATERIALS.darkSteel);
    cap.position.y = 2.5;
    t.add(cap);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.04, 8, 24), MATERIALS.accent);
    ring.position.y = 1.6;
    ring.rotation.x = Math.PI / 2;
    t.add(ring);
    parent.add(t);
  });

  // warehouses (low flat boxes)
  const wh1 = new THREE.Mesh(new THREE.BoxGeometry(3, 1.2, 1.8), MATERIALS.darkSteel);
  wh1.position.set(-4, 0, 2);
  wh1.castShadow = true;
  parent.add(wh1);
  const wh2 = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1, 1.5), MATERIALS.darkSteel);
  wh2.position.set(4, 0, 2);
  wh2.castShadow = true;
  parent.add(wh2);

  // connecting roads (thin bright strips)
  const roadPositions = [
    { from: [0, 0, 0], to: [-3, 0, -2] },
    { from: [0, 0, 0], to: [3, 0, -2] },
    { from: [0, 0, 0], to: [0, 0, 3.5] },
    { from: [0, 0, 0], to: [-4, 0, 2] },
    { from: [0, 0, 0], to: [4, 0, 2] }
  ];
  roadPositions.forEach(r => {
    const from = new THREE.Vector3(...r.from);
    const to = new THREE.Vector3(...r.to);
    const dir = to.clone().sub(from);
    const len = dir.length();
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(0.3, len),
      new THREE.MeshBasicMaterial({ color: 0x9ae66e, transparent: true, opacity: 0.3 })
    );
    road.position.copy(from.clone().add(to).multiplyScalar(0.5));
    road.position.y = -0.58;
    road.rotation.x = -Math.PI / 2;
    road.rotation.z = Math.atan2(dir.x, dir.z);
    parent.add(road);
  });

  // flowing light particles on roads
  const flowCount = 30;
  const flowGeom = new THREE.BufferGeometry();
  const flowPos = new Float32Array(flowCount * 3);
  const flowData = [];
  roadPositions.forEach((r, i) => {
    for (let j = 0; j < flowCount / roadPositions.length; j++) {
      const idx = i * (flowCount / roadPositions.length) + j;
      flowData.push({
        from: r.from, to: r.to, t: Math.random(), speed: 0.003 + Math.random() * 0.003
      });
      flowPos[idx * 3] = r.from[0];
      flowPos[idx * 3 + 1] = 0;
      flowPos[idx * 3 + 2] = r.from[2];
    }
  });
  flowGeom.setAttribute('position', new THREE.BufferAttribute(flowPos, 3));
  const flowMesh = new THREE.Points(flowGeom, new THREE.PointsMaterial({
    color: 0x9ae66e, size: 0.12, transparent: true, opacity: 0.9
  }));
  parent.add(flowMesh);
  extras.flow = { mesh: flowMesh, data: flowData };
}

// ---------- MODEL: CARBON TRADING (abstract data visualization) ----------
function buildCarbon(parent, extras) {
  const ground = new THREE.Mesh(new THREE.CircleGeometry(14, 64), MATERIALS.concrete);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.6;
  ground.receiveShadow = true;
  parent.add(ground);

  const grid = new THREE.GridHelper(20, 20, 0x1a3020, 0x111814);
  grid.position.y = -0.59;
  grid.material.transparent = true;
  grid.material.opacity = 0.4;
  parent.add(grid);

  // central Earth-like sphere (hollow wireframe + solid core)
  const globeGroup = new THREE.Group();
  globeGroup.position.y = 1.8;

  const globeCore = new THREE.Mesh(
    new THREE.SphereGeometry(1.2, 32, 32),
    new THREE.MeshStandardMaterial({
      color: 0x1a3020, metalness: 0.3, roughness: 0.4,
      emissive: 0x2a4018, emissiveIntensity: 0.3
    })
  );
  globeGroup.add(globeCore);

  const globeWire = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0x9ae66e, wireframe: true, transparent: true, opacity: 0.4 })
  );
  globeGroup.add(globeWire);
  extras.globe = globeGroup;
  parent.add(globeGroup);

  // orbiting rings
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.2 + i * 0.3, 0.015, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0x9ae66e, transparent: true, opacity: 0.35 })
    );
    ring.position.y = 1.8;
    ring.rotation.x = Math.PI / 2 + (i * 0.3);
    ring.rotation.z = i * 0.4;
    parent.add(ring);
    if (i === 0) extras.ring1 = ring;
    if (i === 1) extras.ring2 = ring;
  }

  // data bars (carbon credits visualization) around the globe
  const barCount = 12;
  for (let i = 0; i < barCount; i++) {
    const angle = (i / barCount) * Math.PI * 2;
    const h = 0.4 + Math.random() * 2.2;
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, h, 0.15),
      i % 3 === 0 ? MATERIALS.accent : MATERIALS.steel
    );
    bar.position.set(
      Math.cos(angle) * 4.5,
      h / 2 - 0.5,
      Math.sin(angle) * 4.5
    );
    bar.castShadow = true;
    parent.add(bar);
  }

  // floating nodes with connecting lines
  const nodePositions = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const r = 3;
    const y = 1.8 + (Math.random() - 0.5) * 2;
    const pos = new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r);
    nodePositions.push(pos);
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 12, 8),
      MATERIALS.accent
    );
    node.position.copy(pos);
    parent.add(node);
  }

  // lines from globe center to nodes
  const lineGeom = new THREE.BufferGeometry();
  const linePoints = [];
  nodePositions.forEach(p => {
    linePoints.push(new THREE.Vector3(0, 1.8, 0));
    linePoints.push(p);
  });
  lineGeom.setFromPoints(linePoints);
  const lines = new THREE.LineSegments(
    lineGeom,
    new THREE.LineBasicMaterial({ color: 0x9ae66e, transparent: true, opacity: 0.25 })
  );
  parent.add(lines);
}

// ---------- SCENE FACTORY ----------
function setupScene(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) { console.warn('Canvas not found:', canvasId); return null; }
  const wrap = canvas.parentElement;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0a0f0d, 18, 42);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(8, 5.5, 10);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  function resize() {
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  // lights
  scene.add(new THREE.AmbientLight(0x8a9990, 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(6, 9, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -10;
  key.shadow.camera.right = 10;
  key.shadow.camera.top = 10;
  key.shadow.camera.bottom = -10;
  key.shadow.bias = -0.0005;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x9ae66e, 0.45);
  fill.position.set(-6, 3, -4);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xf2a93c, 0.55);
  rim.position.set(-3, 2, 6);
  scene.add(rim);

  // controls
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 6;
  controls.maxDistance = 20;
  controls.maxPolarAngle = Math.PI / 2 - 0.05;
  controls.target.set(0, 0.8, 0);
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.6;

  return { scene, camera, renderer, controls, canvas };
}

// ---------- PUBLIC API ----------
const SEEK3D = {
  init(canvasId, modelName) {
    const setup = setupScene(canvasId);
    if (!setup) return;
    const { scene, camera, renderer, controls, canvas } = setup;

    const system = new THREE.Group();
    scene.add(system);
    const extras = {};

    const builders = {
      pyrolysis: buildPyrolysis,
      fertilizer: buildFertilizer,
      epc: buildEPC,
      carbon: buildCarbon
    };
    const builder = builders[modelName] || builders.pyrolysis;
    builder(system, extras);

    // button controls
    const btnRotate = document.querySelector(`[data-ctrl="rotate"][data-target="${canvasId}"]`);
    const btnReset = document.querySelector(`[data-ctrl="reset"][data-target="${canvasId}"]`);
    if (btnRotate) {
      btnRotate.addEventListener('click', () => {
        controls.autoRotate = !controls.autoRotate;
        btnRotate.classList.toggle('on', controls.autoRotate);
      });
    }
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        camera.position.set(8, 5.5, 10);
        controls.target.set(0, 0.8, 0);
        controls.update();
      });
    }

    // animation
    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (extras.kiln) extras.kiln.rotation.x = t * 0.4;
      if (extras.viewport) extras.viewport.material.emissiveIntensity = 0.7 + Math.sin(t * 2) * 0.3;
      if (extras.drum) extras.drum.rotation.x = t * 0.3;
      if (extras.globe) extras.globe.rotation.y = t * 0.15;
      if (extras.ring1) extras.ring1.rotation.z = t * 0.2;
      if (extras.ring2) extras.ring2.rotation.y = t * 0.3;
      if (extras.tower) {
        // animate window glow
        extras.tower.children.forEach((c, i) => {
          if (c.material && c.material.emissive && c.material.transparent) {
            c.material.emissiveIntensity = 0.2 + Math.sin(t * 1.5 + i * 0.3) * 0.15;
          }
        });
      }

      if (extras.particles) {
        const pos = extras.particles.mesh.geometry.attributes.position.array;
        const { velocities, chimneyPos } = extras.particles;
        for (let i = 0; i < velocities.length; i++) {
          pos[i * 3 + 1] += velocities[i].vy;
          if (pos[i * 3 + 1] > velocities[i].startY + 2.5) {
            pos[i * 3 + 1] = velocities[i].startY;
            pos[i * 3] = chimneyPos.x + (Math.random() - 0.5) * 0.2;
            pos[i * 3 + 2] = chimneyPos.z + (Math.random() - 0.5) * 0.2;
          }
        }
        extras.particles.mesh.geometry.attributes.position.needsUpdate = true;
      }

      if (extras.flow) {
        const pos = extras.flow.mesh.geometry.attributes.position.array;
        const data = extras.flow.data;
        for (let i = 0; i < data.length; i++) {
          data[i].t += data[i].speed;
          if (data[i].t > 1) data[i].t = 0;
          pos[i * 3] = data[i].from[0] + (data[i].to[0] - data[i].from[0]) * data[i].t;
          pos[i * 3 + 1] = -0.5;
          pos[i * 3 + 2] = data[i].from[2] + (data[i].to[2] - data[i].from[2]) * data[i].t;
        }
        extras.flow.mesh.geometry.attributes.position.needsUpdate = true;
      }

      controls.update();
      renderer.render(scene, camera);
    }
    animate();
  }
};

window.SEEK3D = SEEK3D;
export default SEEK3D;
