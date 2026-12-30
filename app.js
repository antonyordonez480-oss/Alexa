// ==========================================
// 1. ESCENA 3D "DENTRO DEL CUERPO"
// ==========================================
const canvas3D = document.getElementById("heart3d");
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x1b0205, 0.085);

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 0.15, 7.6);

const renderer = new THREE.WebGLRenderer({
  canvas: canvas3D,
  alpha: true,
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Textura orgánica procedural para músculo y paredes del cuerpo
function crearTexturaOrganica(colorBase, colorOscuro, contraste = 1) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");

  ctx.fillStyle = colorBase;
  ctx.fillRect(0, 0, 256, 256);

  // Fibras musculares y rugosidad
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 4 + Math.random() * 18;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, colorOscuro);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = (0.08 + Math.random() * 0.16) * contraste;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 0.14;
  ctx.strokeStyle = colorOscuro;
  for (let i = 0; i < 90; i++) {
    ctx.lineWidth = 0.8 + Math.random() * 2.2;
    ctx.beginPath();
    const y = Math.random() * 256;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + (Math.random() - 0.5) * 35, 170, y + (Math.random() - 0.5) * 35, 256, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

const texMusculo = crearTexturaOrganica("#6e0814", "#280105", 1.2);
const texPared = crearTexturaOrganica("#38040a", "#140003", 1.4);

// Cavidad orgánica (fondo literal de estar dentro del cuerpo)
const cavidadGeo = new THREE.SphereGeometry(14, 32, 32);
const cavidadMat = new THREE.MeshStandardMaterial({
  map: texPared,
  bumpMap: texPared,
  bumpScale: 0.35,
  roughness: 0.85,
  metalness: 0.05,
  side: THREE.BackSide,
  color: 0x6b0b18
});
const cavidad = new THREE.Mesh(cavidadGeo, cavidadMat);
scene.add(cavidad);

// Luces internas cálidas y profundas
scene.add(new THREE.AmbientLight(0x4a0710, 1.5));

const mainLight = new THREE.PointLight(0xff334b, 3.2, 24);
mainLight.position.set(2.5, 2.5, 4.8);
scene.add(mainLight);

const backLight = new THREE.PointLight(0xff002b, 3.8, 22);
backLight.position.set(-2.8, 1.5, -3.5);
scene.add(backLight);

const fillLight = new THREE.PointLight(0x991122, 1.8, 18);
fillLight.position.set(0, -3.8, 2.5);
scene.add(fillLight);

// Materiales del corazón (con relieve real, no plástico liso)
const matOrganico = new THREE.MeshStandardMaterial({
  map: texMusculo,
  bumpMap: texMusculo,
  bumpScale: 0.08,
  color: 0x8f0d1f,
  emissive: 0x3b0009,
  emissiveIntensity: 0.55,
  roughness: 0.52,
  metalness: 0.08
});

const matArteria = new THREE.MeshStandardMaterial({
  color: 0xd91432,
  emissive: 0x99001b,
  emissiveIntensity: 0.9,
  roughness: 0.38,
  metalness: 0.1
});

const matVenaAzul = new THREE.MeshStandardMaterial({
  color: 0x3b2a6e,
  emissive: 0x2a115e,
  emissiveIntensity: 0.65,
  roughness: 0.42,
  metalness: 0.1
});

const heartGroup = new THREE.Group();
scene.add(heartGroup);

// Ventrículo izquierdo
const leftVentricle = new THREE.Mesh(
  new THREE.SphereGeometry(1.12, 48, 48),
  matOrganico
);
leftVentricle.scale.set(0.92, 1.38, 0.85);
leftVentricle.position.set(-0.22, -0.35, 0);
leftVentricle.rotation.z = -0.34;
heartGroup.add(leftVentricle);

// Ventrículo derecho
const rightVentricle = new THREE.Mesh(
  new THREE.SphereGeometry(0.9, 48, 48),
  matOrganico
);
rightVentricle.scale.set(0.9, 1.22, 0.82);
rightVentricle.position.set(0.38, -0.2, 0.18);
rightVentricle.rotation.z = -0.22;
heartGroup.add(rightVentricle);

// Aurículas
const leftAtrium = new THREE.Mesh(
  new THREE.SphereGeometry(0.55, 36, 36),
  matOrganico
);
leftAtrium.scale.set(1.0, 0.88, 0.88);
leftAtrium.position.set(-0.52, 0.64, -0.08);
heartGroup.add(leftAtrium);

const rightAtrium = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 36, 36),
  matOrganico
);
rightAtrium.scale.set(0.92, 0.92, 0.82);
rightAtrium.position.set(0.62, 0.58, 0.08);
heartGroup.add(rightAtrium);

function crearTubo(puntos, radio, material) {
  const curve = new THREE.CatmullRomCurve3(puntos);
  const geo = new THREE.TubeGeometry(curve, 32, radio, 12, false);
  return new THREE.Mesh(geo, material);
}

// Arco aórtico y arterias superiores
heartGroup.add(crearTubo([
  new THREE.Vector3(-0.08, 0.68, 0.05),
  new THREE.Vector3(-0.1, 1.38, 0.02),
  new THREE.Vector3(-0.48, 1.66, -0.08),
  new THREE.Vector3(-0.74, 1.18, -0.28)
], 0.24, matOrganico));

heartGroup.add(crearTubo([
  new THREE.Vector3(-0.16, 1.48, 0.0),
  new THREE.Vector3(-0.14, 1.98, -0.02)
], 0.085, matOrganico));

heartGroup.add(crearTubo([
  new THREE.Vector3(-0.36, 1.62, -0.05),
  new THREE.Vector3(-0.4, 2.04, -0.07)
], 0.075, matOrganico));

// Vena cava superior (morada/azulada oscura)
heartGroup.add(crearTubo([
  new THREE.Vector3(0.62, 0.78, 0.02),
  new THREE.Vector3(0.68, 1.52, -0.04),
  new THREE.Vector3(0.8, 1.96, -0.06)
], 0.19, matVenaAzul));

// Arteria pulmonar
heartGroup.add(crearTubo([
  new THREE.Vector3(0.24, 0.62, 0.32),
  new THREE.Vector3(0.02, 1.15, 0.28),
  new THREE.Vector3(-0.92, 1.24, 0.22)
], 0.15, matVenaAzul));

// Red de arterias y venas coronarias sobre el frente del corazón
const redVenas = [
  // Arteria coronaria principal frontal
  { pts: [[0.1, 0.5, 0.84], [-0.04, 0.05, 0.96], [-0.16, -0.58, 0.86], [-0.32, -1.18, 0.56]], r: 0.036, mat: matArteria },
  // Ramificación derecha 1
  { pts: [[-0.02, 0.15, 0.95], [0.35, -0.1, 0.92], [0.68, -0.42, 0.72]], r: 0.022, mat: matArteria },
  // Ramificación derecha 2
  { pts: [[0.35, -0.1, 0.92], [0.46, -0.52, 0.8], [0.48, -0.92, 0.58]], r: 0.014, mat: matArteria },
  // Ramificación izquierda 1
  { pts: [[-0.08, 0.28, 0.9], [-0.45, 0.02, 0.84], [-0.76, -0.35, 0.62]], r: 0.02, mat: matArteria },
  // Ramificación izquierda 2
  { pts: [[-0.14, -0.35, 0.91], [-0.52, -0.58, 0.74], [-0.78, -0.82, 0.48]], r: 0.014, mat: matArteria },
  // Vena azul frontal paralela
  { pts: [[0.22, 0.48, 0.82], [0.1, 0.02, 0.95], [0.02, -0.55, 0.86], [-0.12, -1.08, 0.62]], r: 0.026, mat: matVenaAzul },
  { pts: [[0.1, 0.02, 0.95], [0.5, -0.32, 0.84], [0.76, -0.68, 0.58]], r: 0.015, mat: matVenaAzul },
  // Arteria trasera
  { pts: [[-0.12, 0.4, -0.78], [0.15, -0.1, -0.88], [0.35, -0.65, -0.72]], r: 0.026, mat: matArteria },
  { pts: [[0.15, -0.1, -0.88], [-0.32, -0.45, -0.76]], r: 0.016, mat: matVenaAzul }
];

redVenas.forEach((v) => {
  heartGroup.add(crearTubo(
    v.pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    v.r,
    v.mat
  ));
});

// Glóbulos rojos flotando dentro de la cavidad
const globulos = [];
const globGeo = new THREE.TorusGeometry(0.08, 0.045, 8, 16);
const globMat = new THREE.MeshStandardMaterial({
  color: 0xcc0a24,
  emissive: 0x4a0009,
  roughness: 0.4
});

for (let i = 0; i < 42; i++) {
  const g = new THREE.Mesh(globGeo, globMat);
  g.position.set(
    (Math.random() - 0.5) * 11,
    (Math.random() - 0.5) * 7,
    (Math.random() - 0.5) * 6 - 1
  );
  g.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
  const s = 0.5 + Math.random() * 0.9;
  g.scale.set(s, s, s * 0.6);
  scene.add(g);
  globulos.push({ mesh: g, vel: 0.004 + Math.random() * 0.008, rot: 0.01 + Math.random() * 0.02 });
}

// Control de rotación con mouse o dedo
let isDragging = false;
let prevX = 0;
let targetRotY = 0;

window.addEventListener("pointerdown", (e) => {
  isDragging = true;
  prevX = e.clientX;
});
window.addEventListener("pointerup", () => { isDragging = false; });
window.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  targetRotY += (e.clientX - prevX) * 0.008;
  prevX = e.clientX;
});

// Animación de latido ("lub-dub")
const clock = new THREE.Clock();
function animar() {
  requestAnimationFrame(animar);
  const t = clock.getElapsedTime();
  const cycle = t % 1.15;

  let pulse = 1;
  if (cycle < 0.14) {
    pulse = 1 + Math.sin((cycle / 0.14) * Math.PI) * 0.1;
  } else if (cycle > 0.24 && cycle < 0.38) {
    pulse = 1 + Math.sin(((cycle - 0.24) / 0.14) * Math.PI) * 0.06;
  }

  heartGroup.scale.set(pulse, pulse, pulse);
  matArteria.emissiveIntensity = 0.75 + (pulse - 1) * 10;
  matOrganico.emissiveIntensity = 0.45 + (pulse - 1) * 4;

  if (!isDragging) {
    targetRotY += 0.003;
  }
  heartGroup.rotation.y += (targetRotY - heartGroup.rotation.y) * 0.08;
  heartGroup.position.y = 0.05 + Math.sin(t * 1.4) * 0.06;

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

// ==========================================
// 2. QUITAR FONDO VERDE A LAS 4 FOTOS
// ==========================================
function crearParejaChroma(canvasId, imgSrc, offsetMs = 0) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = imgSrc;

  img.onload = () => {
    const halfW = Math.floor(img.width / 2);
    const h = img.height;
    canvas.width = halfW;
    canvas.height = h;

    const off = document.createElement("canvas");
    off.width = halfW;
    off.height = h;
    const offCtx = off.getContext("2d", { willReadFrequently: true });

    function procesarLado(lado) {
      offCtx.clearRect(0, 0, halfW, h);
      offCtx.drawImage(img, lado * halfW, 0, halfW, h, 0, 0, halfW, h);
      const frame = offCtx.getImageData(0, 0, halfW, h);
      const d = frame.data;

      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        if (g > 95 && g > r * 1.18 && g > b * 1.18) {
          d[i + 3] = 0;
        }
      }
      ctx.putImageData(frame, 0, 0);
    }

    let lado = 0;
    procesarLado(lado);
    setTimeout(() => {
      setInterval(() => {
        lado = lado === 0 ? 1 : 0;
        procesarLado(lado);
      }, 1600);
    }, offsetMs);
  };
}

crearParejaChroma("c-real", "real.png", 0);
crearParejaChroma("c-anime", "anime.png", 400);
crearParejaChroma("c-roblox", "roblox.png", 800);
crearParejaChroma("c-freefire", "freefire.png", 1200);

// ==========================================
// 3. MÚSICA
// ==========================================
const audio = document.getElementById("audioVals");
const btn = document.getElementById("btnMusica");
btn.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      btn.textContent = "❚❚ Pausar";
    } catch {
      btn.textContent = "Sube vals.mp3";
    }
  } else {
    audio.pause();
    btn.textContent = "▶ Música";
  }
});
