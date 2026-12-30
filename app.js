// ==========================================
// 1. ESCENA 3D — ROJO SANGRE VIVO (SIN QUEMAR)
// ==========================================
const canvas3D = document.getElementById("heart3d");
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x220306, 0.048);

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

function crearTexturaRoja(base, clara, oscura) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 280; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 16 + Math.random() * 44;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    grad.addColorStop(0, i % 3 === 0 ? clara : oscura);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.14 + Math.random() * 0.16;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 120; i++) {
    const y = (i / 120) * 512;
    ctx.strokeStyle = i % 2 === 0 ? clara : oscura;
    ctx.globalAlpha = 0.12 + Math.random() * 0.14;
    ctx.lineWidth = 1.5 + Math.random() * 4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      const wave =
        Math.sin(x * 0.025 + i * 0.35) * 12 +
        Math.cos(x * 0.06 - i * 0.15) * 4;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.MirroredRepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

const texCavidad = crearTexturaRoja("#3d050a", "#780d17", "#140103");
const texMusculo = crearTexturaRoja("#7a0b15", "#b81828", "#2e0307");

const cavidad = new THREE.Mesh(
  new THREE.SphereGeometry(13.5, 48, 48),
  new THREE.MeshStandardMaterial({
    map: texCavidad,
    bumpMap: texCavidad,
    bumpScale: 0.38,
    emissive: 0x240205,
    emissiveIntensity: 0.35,
    roughness: 0.85,
    metalness: 0.05,
    side: THREE.BackSide
  })
);
scene.add(cavidad);

scene.add(new THREE.AmbientLight(0x5c1118, 1.35));

const mainLight = new THREE.PointLight(0xfff0ee, 2.6, 28);
mainLight.position.set(2.8, 3.0, 5.8);
scene.add(mainLight);

const neonBackLight = new THREE.PointLight(0xd90a1c, 6.0, 24);
neonBackLight.position.set(0, 0.2, -3.5);
scene.add(neonBackLight);

const rimLight = new THREE.PointLight(0xff1e2d, 2.8, 22);
rimLight.position.set(-3.4, 1.2, 2.0);
scene.add(rimLight);

const matOrganico = new THREE.MeshStandardMaterial({
  map: texMusculo,
  bumpMap: texMusculo,
  bumpScale: 0.1,
  color: 0x99121f,
  emissive: 0x3b0409,
  emissiveIntensity: 0.45,
  roughness: 0.46,
  metalness: 0.08
});

const matArteria = new THREE.MeshStandardMaterial({
  color: 0xd91124,
  emissive: 0x99000f,
  emissiveIntensity: 0.85,
  roughness: 0.34
});

const matVenaAzul = new THREE.MeshStandardMaterial({
  color: 0x2c2459,
  emissive: 0x160f38,
  emissiveIntensity: 0.45,
  roughness: 0.42
});

const heartGroup = new THREE.Group();
scene.add(heartGroup);

const haloSprite = (() => {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
  g.addColorStop(0, "rgba(210, 12, 28, 0.62)");
  g.addColorStop(0.5, "rgba(130, 4, 14, 0.22)");
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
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

const globulos = [];
const globGeo = new THREE.TorusGeometry(0.08, 0.045, 8, 16);
const globMat = new THREE.MeshStandardMaterial({ color: 0xb80b1c, emissive: 0x450208, roughness: 0.36 });
for (let i = 0; i < 32; i++) {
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
  matArteria.emissiveIntensity = 0.78 + (pulse - 1) * 9;

  if (!isDragging) targetRotY += 0.003;
  heartGroup.rotation.y += (targetRotY - heartGroup.rotation.y) * 0.08;
  heartGroup.position.y = 0.05 + Math.sin(t * 1.4) * 0.06;
  cavidad.rotation.y = t * 0.02;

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
// 2. VIDEOS: RECORTE REAL EN CANVAS
// ==========================================
function aplicarRespaldoElipse(video, canvas) {
  canvas.style.display = "none";
  if (!video.parentNode && canvas.parentNode) {
    video.style.width = "100%";
    video.style.maxWidth = "220px";
    video.style.borderRadius = "999px";
    video.style.webkitMaskImage = "radial-gradient(circle, #000 55%, transparent 72%)";
    video.style.maskImage = "radial-gradient(circle, #000 55%, transparent 72%)";
    canvas.parentNode.insertBefore(video, canvas);
  }
}

function montarVideoSinFondoCanvas(canvasId, videoSrc) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  const video = document.createElement("video");
  video.src = videoSrc;
  video.loop = true;
  video.muted = true;
  video.playsInline = true;
  video.autoplay = true;
  video.crossOrigin = "anonymous";

  const work = document.createElement("canvas");
  const wctx = work.getContext("2d", { willReadFrequently: true });

  video.addEventListener("loadeddata", () => {
    if (!video.videoWidth || !video.videoHeight) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    work.width = canvas.width;
    work.height = canvas.height;

    canvas.style.width = "100%";
    canvas.style.maxWidth = "220px";
    canvas.style.height = "auto";
    canvas.style.borderRadius = "18px";
    canvas.style.filter = "drop-shadow(0 10px 18px rgba(0, 0, 0, 0.75))";

    function renderFrame() {
      if (!video.paused && !video.ended) {
        try {
          wctx.clearRect(0, 0, work.width, work.height);
          wctx.drawImage(video, 0, 0, work.width, work.height);

          const img = wctx.getImageData(0, 0, work.width, work.height);
          const d = img.data;

          for (let i = 0; i < d.length; i += 4) {
            const r = d[i];
            const g = d[i + 1];
            const b = d[i + 2];
            const brillo = (r + g + b) / 3;

            if (brillo < 42) {
              d[i + 3] = 0;
            } else if (brillo < 75) {
              d[i + 3] = Math.round(((brillo - 42) / 33) * 255);
            }
          }

          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.putImageData(img, 0, 0);
        } catch (e) {
          aplicarRespaldoElipse(video, canvas);
          video.play().catch(() => {});
          return;
        }
      }
      requestAnimationFrame(renderFrame);
    }

    renderFrame();
  });

  video.addEventListener("error", () => {
    console.warn(`No se pudo cargar ${videoSrc}.`);
  });

  video.play().catch(() => {});
}

function montarVideoAnime(canvasId, videoSrc) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  const video = document.createElement("video");
  video.src = videoSrc;
  video.loop = true;
  video.muted = true;
  video.playsInline = true;
  video.autoplay = true;
  video.crossOrigin = "anonymous";

  let falloCanvas = false;

  video.addEventListener("loadeddata", () => {
    if (!video.videoWidth || !video.videoHeight) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    canvas.style.width = "100%";
    canvas.style.maxWidth = "220px";
    canvas.style.height = "auto";

    function dibujarCuadro() {
      if (falloCanvas) return;
      if (!video.paused && !video.ended) {
        try {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const d = frame.data;

          for (let i = 0; i < d.length; i += 4) {
            const r = d[i], g = d[i + 1], b = d[i + 2];
            const esVerde = g > 90 && g > r * 1.15 && g > b * 1.15;
            const esNegro = r < 22 && g < 22 && b < 22;
            if (esVerde || esNegro) {
              d[i + 3] = 0;
            }
          }
          ctx.putImageData(frame, 0, 0);
        } catch (err) {
          falloCanvas = true;
          aplicarRespaldoElipse(video, canvas);
          video.play().catch(() => {});
          return;
        }
      }
      requestAnimationFrame(dibujarCuadro);
    }
    dibujarCuadro();
  });

  video.addEventListener("error", () => {
    console.warn(`No se pudo cargar ${videoSrc}.`);
  });

  video.play().catch(() => {});
}

// Imágenes restantes (Roblox y Free Fire) con chroma key
function crearParejaChroma(canvasId, imgSrc, offsetMs = 0) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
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

// Llamadas a tus archivos subidos
montarVideoSinFondoCanvas("c-real", "VideoReal.mp4");
montarVideoAnime("c-anime", "VideoAnime.mp4");
crearParejaChroma("c-roblox", "roblox.png", 800);
crearParejaChroma("c-freefire", "freefire.png", 1200);

// ==========================================
// 3. MÚSICA
// ==========================================
const audio = document.getElementById("audioVals");
const btn = document.getElementById("btnMusica");
if (audio && btn) {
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
}
