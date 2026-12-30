// ==========================================
// 1. ESCENA 3D — CARNE ROSADA + NEÓN ROJO
// ==========================================
const canvas3D = document.getElementById("heart3d");
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x5c0d1b, 0.032);

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 0.12, 7.6);

const renderer = new THREE.WebGLRenderer({
  canvas: canvas3D,
  alpha: true,
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

function crearTexturaCarne(base, clara, oscura) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);

  // Manchas orgánicas tipo carne húmeda
  for (let i = 0; i < 340; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 14 + Math.random() * 42;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    grad.addColorStop(0, i % 3 === 0 ? clara : oscura);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.18 + Math.random() * 0.2;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vetas y pliegues ondulados
  for (let i = 0; i < 140; i++) {
    const y = (i / 140) * 512;
    ctx.strokeStyle = i % 2 === 0 ? clara : oscura;
    ctx.globalAlpha = 0.16 + Math.random() * 0.18;
    ctx.lineWidth = 1.5 + Math.random() * 5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      const wave =
        Math.sin(x * 0.03 + i * 0.4) * 14 +
        Math.cos(x * 0.07 - i * 0.2) * 5;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

const texCavidadRosa = crearTexturaCarne("#c95365", "#f29aa6", "#661220");
const texMusculoRosa = crearTexturaCarne("#a82438", "#e8687a", "#470712");

// Cavidad interna con carne rosada y brillo neón rojo
const cavidad = new THREE.Mesh(
  new THREE.SphereGeometry(12.5, 40, 40),
  new THREE.MeshStandardMaterial({
    map: texCavidadRosa,
    bumpMap: texCavidadRosa,
    bumpScale: 0.55,
    emissive: 0x991129,
    emissiveMap: texCavidadRosa,
    emissiveIntensity: 0.78,
    roughness: 0.55,
    metalness: 0.05,
    side: THREE.BackSide
  })
);
scene.add(cavidad);

// Luces internas
scene.add(new THREE.AmbientLight(0xd96b7c, 1.5));

const mainLight = new THREE.PointLight(0xff4d6d, 4.4, 26);
mainLight.position.set(2.2, 2.2, 5.2);
scene.add(mainLight);

const neonBackLight = new THREE.PointLight(0xff0033, 8.5, 22);
neonBackLight.position.set(0, 0.2, -3.6);
scene.add(neonBackLight);

const rimLight = new THREE.PointLight(0xff2a55, 3.8, 20);
rimLight.position.set(-3.2, 1.2, 1.5);
scene.add(rimLight);

// Materiales del corazón
const matOrganico = new THREE.MeshStandardMaterial({
  map: texMusculoRosa,
  bumpMap: texMusculoRosa,
  bumpScale: 0.12,
  color: 0xb52439,
  emissive: 0x5c0816,
  emissiveIntensity: 0.65,
  roughness: 0.42,
  metalness: 0.08
});

const matArteria = new THREE.MeshStandardMaterial({
  color: 0xff2442,
  emissive: 0xff0033,
  emissiveIntensity: 1.25,
  roughness: 0.3
});

const matVenaAzul = new THREE.MeshStandardMaterial({
  color: 0x6d358a,
  emissive: 0x42146b,
  emissiveIntensity: 0.75,
  roughness: 0.38
});

const heartGroup = new THREE.Group();
scene.add(heartGroup);

// Halo neón rojo detrás del corazón
const haloSprite = (() => {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 14, 128, 128, 126);
  g.addColorStop(0, "rgba(255, 25, 65, 0.85)");
  g.addColorStop(0.5, "rgba(255, 0, 50, 0.32)");
  g.addColorStop(1, "rgba(255, 0, 30, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(c),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  s.scale.set(7.6, 7.6, 1);
  s.position.set(0, 0.1, -1.6);
  return s;
})();
scene.add(haloSprite);

// Ventrículos y aurículas
const leftVentricle = new THREE.Mesh(new THREE.SphereGeometry(1.12, 48, 48), matOrganico);
leftVentricle.scale.set(0.92, 1.38, 0.85);
leftVentricle.position.set(-0.22, -0.35, 0);
leftVentricle.rotation.z = -0.34;
heartGroup.add(leftVentricle);

const rightVentricle = new THREE.Mesh(new THREE.SphereGeometry(0.9, 48, 48), matOrganico);
rightVentricle.scale.set(0.9, 1.22, 0.82);
rightVentricle.position.set(0.38, -0.2, 0.18);
rightVentricle.rotation.z = -0.22;
heartGroup.add(rightVentricle);

const leftAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.55, 36, 36), matOrganico);
leftAtrium.scale.set(1.0, 0.88, 0.88);
leftAtrium.position.set(-0.52, 0.64, -0.08);
heartGroup.add(leftAtrium);

const rightAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.5, 36, 36), matOrganico);
rightAtrium.scale.set(0.92, 0.92, 0.82);
rightAtrium.position.set(0.62, 0.58, 0.08);
heartGroup.add(rightAtrium);

function crearTubo(puntos, radio, material) {
  const curve = new THREE.CatmullRomCurve3(puntos);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 32, radio, 14, false), material);
}

// Vasos principales
heartGroup.add(crearTubo([
  new THREE.Vector3(-0.08, 0.55, 0.05),
  new THREE.Vector3(-0.1, 1.36, 0.02),
  new THREE.Vector3(-0.48, 1.66, -0.08),
  new THREE.Vector3(-0.74, 1.18, -0.28)
], 0.24, matOrganico));

heartGroup.add(crearTubo([
  new THREE.Vector3(-0.16, 1.45, 0.0),
  new THREE.Vector3(-0.14, 1.98, -0.02)
], 0.085, matOrganico));

heartGroup.add(crearTubo([
  new THREE.Vector3(-0.36, 1.6, -0.05),
  new THREE.Vector3(-0.4, 2.04, -0.07)
], 0.075, matOrganico));

heartGroup.add(crearTubo([
  new THREE.Vector3(0.62, 0.58, 0.02),
  new THREE.Vector3(0.68, 1.5, -0.04),
  new THREE.Vector3(0.8, 1.96, -0.06)
], 0.19, matVenaAzul));

heartGroup.add(crearTubo([
  new THREE.Vector3(0.24, 0.52, 0.32),
  new THREE.Vector3(0.02, 1.14, 0.28),
  new THREE.Vector3(-0.92, 1.24, 0.22)
], 0.15, matVenaAzul));

// Red coronaria
const redVenas = [
  { pts: [[0.1, 0.5, 0.84], [-0.04, 0.05, 0.96], [-0.16, -0.58, 0.86], [-0.32, -1.18, 0.56]], r: 0.036, mat: matArteria },
  { pts: [[-0.02, 0.15, 0.95], [0.35, -0.1, 0.92], [0.68, -0.42, 0.72]], r: 0.022, mat: matArteria },
  { pts: [[0.35, -0.1, 0.92], [0.46, -0.52, 0.8], [0.48, -0.92, 0.58]], r: 0.014, mat: matArteria },
  { pts: [[-0.08, 0.28, 0.9], [-0.45, 0.02, 0.84], [-0.76, -0.35, 0.62]], r: 0.02, mat: matArteria },
  { pts: [[-0.14, -0.35, 0.91], [-0.52, -0.58, 0.74], [-0.78, -0.82, 0.48]], r: 0.014, mat: matArteria },
  { pts: [[0.22, 0.48, 0.82], [0.1, 0.02, 0.95], [0.02, -0.55, 0.86], [-0.12, -1.08, 0.62]], r: 0.026, mat: matVenaAzul },
  { pts: [[0.1, 0.02, 0.95], [0.5, -0.32, 0.84], [0.76, -0.68, 0.58]], r: 0.015, mat: matVenaAzul },
  { pts: [[-0.12, 0.4, -0.78], [0.15, -0.1, -0.88], [0.35, -0.65, -0.72]], r: 0.026, mat: matArteria },
  { pts: [[0.15, -0.1, -0.88], [-0.32, -0.45, -0.76]], r: 0.016, mat: matVenaAzul }
];
redVenas.forEach((v) => {
  heartGroup.add(crearTubo(v.pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), v.r, v.mat));
});

// Glóbulos rojos flotando
const globulos = [];
const globGeo = new THREE.TorusGeometry(0.08, 0.045, 8, 16);
const globMat = new THREE.MeshStandardMaterial({ color: 0xff2b47, emissive: 0x80091c, roughness: 0.32 });
for (let i = 0; i < 36; i++) {
  const g = new THREE.Mesh(globGeo, globMat);
  g.position.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6.5, (Math.random() - 0.5) * 5 - 1);
  g.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
  const s = 0.5 + Math.random() * 0.85;
  g.scale.set(s, s, s * 0.6);
  scene.add(g);
  globulos.push({ mesh: g, vel: 0.004 + Math.random() * 0.008, rot: 0.01 + Math.random() * 0.02 });
}

let isDragging = false;
let prevX = 0;
let targetRotY = 0;
window.addEventListener("pointerdown", (e) => { isDragging = true; prevX = e.clientX; });
window.addEventListener("pointerup", () => { isDragging = false; });
window.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  targetRotY += (e.clientX - prevX) * 0.008;
  prevX = e.clientX;
});

const clock = new THREE.Clock();
function animar() {
  requestAnimationFrame(animar);
  const t = clock.getElapsedTime();
  const cycle = t % 1.15;

  let pulse = 1;
  if (cycle < 0.14) pulse = 1 + Math.sin((cycle / 0.14) * Math.PI) * 0.1;
  else if (cycle > 0.24 && cycle < 0.38) pulse = 1 + Math.sin(((cycle - 0.24) / 0.14) * Math.PI) * 0.06;

  heartGroup.scale.set(pulse, pulse, pulse);
  haloSprite.scale.set(7.6 * pulse, 7.6 * pulse, 1);
  matArteria.emissiveIntensity = 1.05 + (pulse - 1) * 12;

  if (!isDragging) targetRotY += 0.003;
  heartGroup.rotation.y += (targetRotY - heartGroup.rotation.y) * 0.08;
  heartGroup.position.y = 0.05 + Math.sin(t * 1.4) * 0.06;
  cavidad.rotation.y = t * 0.025;

  globulos.forEach((g) => {
    g.mesh.position.y += g.vel;
    g.mesh.rotation.x += g.rot;
    g.mesh.rotation.y += g.rot * 0.7;
    if (g.mesh.position.y > 4.2) g.mesh.position.y = -4.2;
  });

  renderer.render(scene, camera);
}
animar();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
