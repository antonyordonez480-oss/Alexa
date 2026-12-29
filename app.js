// ==========================================
// 1. CORAZÓN ANATÓMICO 3D CON THREE.JS
// ==========================================
const canvas3D = document.getElementById("heart3d");
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(0, 0.2, 6.2);

const renderer = new THREE.WebGLRenderer({
  canvas: canvas3D,
  alpha: true,
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Luces dramáticas rojas / neón
const ambientLight = new THREE.AmbientLight(0x4a0812, 1.4);
scene.add(ambientLight);

const mainLight = new THREE.PointLight(0xff2244, 4.5, 25);
mainLight.position.set(2.5, 3, 4);
scene.add(mainLight);

const rimLight = new THREE.PointLight(0xff0033, 5, 20);
rimLight.position.set(-3, 1.5, -3);
scene.add(rimLight);

const bottomLight = new THREE.PointLight(0x990022, 2.5, 18);
bottomLight.position.set(0, -4, 2);
scene.add(bottomLight);

// Material orgánico brillante estilo 3D
const matOrganico = new THREE.MeshPhysicalMaterial({
  color: 0x7d0618,
  emissive: 0x52000e,
  emissiveIntensity: 0.75,
  roughness: 0.26,
  metalness: 0.12,
  clearcoat: 0.85,
  clearcoatRoughness: 0.18
});

const matVena = new THREE.MeshStandardMaterial({
  color: 0xff1e42,
  emissive: 0xff0033,
  emissiveIntensity: 1.6,
  roughness: 0.3
});

const heartGroup = new THREE.Group();
scene.add(heartGroup);

// Ventrículo izquierdo (cuerpo principal inclinado)
const leftVentricle = new THREE.Mesh(
  new THREE.SphereGeometry(1.15, 48, 48),
  matOrganico
);
leftVentricle.scale.set(0.95, 1.42, 0.88);
leftVentricle.position.set(-0.22, -0.35, 0);
leftVentricle.rotation.z = -0.38;
heartGroup.add(leftVentricle);

// Ventrículo derecho
const rightVentricle = new THREE.Mesh(
  new THREE.SphereGeometry(0.92, 48, 48),
  matOrganico
);
rightVentricle.scale.set(0.92, 1.25, 0.82);
rightVentricle.position.set(0.42, -0.18, 0.22);
rightVentricle.rotation.z = -0.25;
heartGroup.add(rightVentricle);

// Aurícula izquierda
const leftAtrium = new THREE.Mesh(
  new THREE.SphereGeometry(0.58, 36, 36),
  matOrganico
);
leftAtrium.scale.set(1.05, 0.9, 0.9);
leftAtrium.position.set(-0.55, 0.68, -0.1);
heartGroup.add(leftAtrium);

// Aurícula derecha
const rightAtrium = new THREE.Mesh(
  new THREE.SphereGeometry(0.52, 36, 36),
  matOrganico
);
rightAtrium.scale.set(0.95, 0.95, 0.85);
rightAtrium.position.set(0.68, 0.62, 0.08);
heartGroup.add(rightAtrium);

// Función para crear arterias/venas curvas en 3D
function crearTubo(puntos, radio, material) {
  const curve = new THREE.CatmullRomCurve3(puntos);
  const geo = new THREE.TubeGeometry(curve, 32, radio, 16, false);
  return new THREE.Mesh(geo, material);
}

// Arco aórtico (arteria principal superior)
heartGroup.add(
  crearTubo(
    [
      new THREE.Vector3(-0.08, 0.72, 0.05),
      new THREE.Vector3(-0.12, 1.48, 0.02),
      new THREE.Vector3(-0.52, 1.78, -0.1),
      new THREE.Vector3(-0.78, 1.25, -0.32)
    ],
    0.26,
    matOrganico
  )
);

// Ramas superiores de la aorta
heartGroup.add(
  crearTubo(
    [
      new THREE.Vector3(-0.18, 1.56, 0.0),
      new THREE.Vector3(-0.15, 2.08, -0.02)
    ],
    0.09,
    matOrganico
  )
);
heartGroup.add(
  crearTubo(
    [
      new THREE.Vector3(-0.38, 1.72, -0.06),
      new THREE.Vector3(-0.42, 2.15, -0.08)
    ],
    0.08,
    matOrganico
  )
);

// Vena cava superior (derecha)
heartGroup.add(
  crearTubo(
    [
      new THREE.Vector3(0.68, 0.82, 0.02),
      new THREE.Vector3(0.74, 1.65, -0.05),
      new THREE.Vector3(0.88, 2.08, -0.08)
    ],
    0.2,
    matOrganico
  )
);

// Arteria pulmonar
heartGroup.add(
  crearTubo(
    [
      new THREE.Vector3(0.28, 0.65, 0.35),
      new THREE.Vector3(0.05, 1.2, 0.32),
      new THREE.Vector3(-0.98, 1.32, 0.25)
    ],
    0.16,
    matOrganico
  )
);

// Venas neón brillantes en la superficie
heartGroup.add(
  crearTubo(
    [
      new THREE.Vector3(0.12, 0.52, 0.86),
      new THREE.Vector3(-0.08, 0.02, 0.96),
      new THREE.Vector3(-0.22, -0.68, 0.82),
      new THREE.Vector3(-0.35, -1.25, 0.55)
    ],
    0.032,
    matVena
  )
);

heartGroup.add(
  crearTubo(
    [
      new THREE.Vector3(0.02, 0.15, 0.95),
      new THREE.Vector3(0.45, -0.25, 0.88),
      new THREE.Vector3(0.62, -0.78, 0.68)
    ],
    0.024,
    matVena
  )
);

heartGroup.add(
  crearTubo(
    [
      new THREE.Vector3(-0.15, 0.28, 0.88),
      new THREE.Vector3(-0.62, -0.1, 0.78),
      new THREE.Vector3(-0.82, -0.58, 0.52)
    ],
    0.022,
    matVena
  )
);

// Partículas flotantes 3D alrededor
const pCount = 90;
const pPos = new Float32Array(pCount * 3);
for (let i = 0; i < pCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 10;
  pPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 5;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
const pMat = new THREE.PointsMaterial({
  color: 0xff3358,
  size: 0.06,
  transparent: true,
  opacity: 0.8
});
const particles = new THREE.Points(pGeo, pMat);
scene.add(particles);

// Permitir rotar el corazón con mouse o dedo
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

// Animación de latido real ("lub-dub")
const clock = new THREE.Clock();
function animar() {
  requestAnimationFrame(animar);
  const t = clock.getElapsedTime();
  const cycle = t % 1.15;

  let pulse = 1;
  if (cycle < 0.14) {
    pulse = 1 + Math.sin((cycle / 0.14) * Math.PI) * 0.12;
  } else if (cycle > 0.24 && cycle < 0.38) {
    pulse = 1 + Math.sin(((cycle - 0.24) / 0.14) * Math.PI) * 0.075;
  }

  heartGroup.scale.set(pulse, pulse, pulse);
  matVena.emissiveIntensity = 1.2 + (pulse - 1) * 14;
  matOrganico.emissiveIntensity = 0.65 + (pulse - 1) * 5;

  if (!isDragging) {
    targetRotY += 0.003;
  }
  heartGroup.rotation.y += (targetRotY - heartGroup.rotation.y) * 0.08;
  heartGroup.position.y = 0.22 + Math.sin(t * 1.4) * 0.08;

  particles.rotation.y = t * 0.03;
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

  img.onerror = () => {
    console.warn(`No se encontró la imagen: ${imgSrc}. Revisa el nombre y mayúsculas en tu repo.`);
  };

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
