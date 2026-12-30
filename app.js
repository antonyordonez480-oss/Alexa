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
// 2. CHROMA KEY PARA ROBLOX Y FREE FIRE
// ==========================================
function crearParejaChroma(canvasId, imgSrc, offsetMs = 0) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = encodeURI(imgSrc);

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

crearParejaChroma("c-roblox", "roblox.png", 800);
crearParejaChroma("c-freefire", "freefire.png", 1200);

// ==========================================
// 3. MÚSICA
// ==========================================
const audio = document.getElementById("audioVals");
const btnMusica = document.getElementById("btnMusica");
if (audio && btnMusica) {
  btnMusica.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        btnMusica.textContent = "❚❚ Pausar";
      } catch {
        btnMusica.textContent = "Sube vals.mp3";
      }
    } else {
      audio.pause();
      btnMusica.textContent = "▶ Música";
    }
  });
}

// ==========================================
// 4. ORDEN EDITABLE DE IMÁGENES (CINEMÁTICA)
// ==========================================
const ESCENAS_SECUESTRO = [
  { img: "Yo.jpeg", texto: "Estábamos juntos y tranquilos..." },
  { img: "Camioneta.jpeg", texto: "De pronto apareció la camioneta y me secuestraron." },
  { img: "Secuestrado.jpeg", texto: "Me quitaron de tu lado." },
  { img: "Caminando.jpeg", texto: "Corriste detrás siguiendo el rastro hasta la casa." },
  { img: "Escondida.jpeg", texto: "Viste que me llevaron con una chica linda." },
  { img: "Celosa.jpeg", texto: "¡Te pusiste celosa y le reclamaste: '¡Él es mío!'." },
  { img: "Ella.jpeg", texto: "Ella respondió: 'Es mío ahora' y me metió al laberinto." }
];

// ==========================================
// 5. NAVEGACIÓN PÁGINA POR PÁGINA (1 A 10)
// ==========================================
const TOTAL_PAGINAS = 10;
let paginaActual = 0;
let timerSopaId = null;

const contenedor = document.getElementById("pagina-contenedor");
const escenarioFinal = document.getElementById("escenario-final");
const tituloEl = document.getElementById("tituloPrincipal");
const subtituloEl = document.getElementById("subtituloPrincipal");
const btnAnt = document.getElementById("btnAnterior");
const btnSig = document.getElementById("btnSiguiente");
const asset = (name) => encodeURI(name);

const estado = {
  sopaEncontradas: new Map(), // key -> color
  celdaColores: new Map(),    // "r,c" -> color
  puntosConectados: 0,
  llavesEncontradas: new Set(),
  candadosAbiertos: [false, false, false, false],
  rompecabezasListo: false
};

function limpiarTimers() {
  if (timerSopaId) {
    clearInterval(timerSopaId);
    timerSopaId = null;
  }
}

function irAPagina(idx) {
  limpiarTimers();
  paginaActual = Math.max(0, Math.min(TOTAL_PAGINAS - 1, idx));
  renderPagina();
}

btnAnt.addEventListener("click", () => irAPagina(paginaActual - 1));
btnSig.addEventListener("click", () => irAPagina(paginaActual + 1));

function renderPagina() {
  btnAnt.disabled = paginaActual === 0;
  btnSig.disabled = paginaActual === TOTAL_PAGINAS - 1;
  subtituloEl.textContent = `Antony y Alexa · Página ${paginaActual + 1} de ${TOTAL_PAGINAS}`;

  if (paginaActual === 9) {
    document.body.classList.add("modo-final");
    tituloEl.textContent = "Mi corazón así late por ti";
    contenedor.classList.add("oculto");
    escenarioFinal.classList.remove("oculto");
    return;
  }

  document.body.classList.remove("modo-final");
  escenarioFinal.classList.add("oculto");
  contenedor.classList.remove("oculto");
  contenedor.innerHTML = "";

  const vistas = [
    renderCinematica,
    renderEntradaLaberinto,
    renderNivel1Sopa,
    renderNivel2Numeros,
    renderNivel3Llaves,
    renderNivel4Candados,
    renderNivel5Pintura,
    renderVideoJuntos,
    renderRompecabezas32
  ];
  vistas[paginaActual]();
}

function renderCinematica() {
  tituloEl.textContent = "Cinemática del Secuestro";
  let idx = 0;
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p id="cineTexto">${ESCENAS_SECUESTRO[0].texto}</p>
      <img id="cineImg" class="media-pagina" src="${asset(ESCENAS_SECUESTRO[0].img)}" alt="Cinemática" />
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button id="btnEscena" class="btn-accion" type="button">Siguiente escena</button>
        <button id="btnEntrar" class="btn-accion" type="button">Ir al laberinto →</button>
      </div>
    </div>
  `;
  document.getElementById("btnEscena").onclick = () => {
    idx = (idx + 1) % ESCENAS_SECUESTRO.length;
    document.getElementById("cineImg").src = asset(ESCENAS_SECUESTRO[idx].img);
    document.getElementById("cineTexto").textContent = ESCENAS_SECUESTRO[idx].texto;
  };
  document.getElementById("btnEntrar").onclick = () => irAPagina(1);
}

function renderEntradaLaberinto() {
  tituloEl.textContent = "Laberinto de Rescate";
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p>Pasa los 5 desafíos para rescatarme.</p>
      <img class="media-pagina" src="${asset("Laberinto.jpeg")}" alt="Laberinto" />
      <button id="btnN1" class="btn-accion" type="button">Empezar Nivel 1: Sopa de Letras →</button>
    </div>
  `;
  document.getElementById("btnN1").onclick = () => irAPagina(2);
}

function renderNivel1Sopa() {
  tituloEl.textContent = "Nivel 1: Sopa de Letras";
  const filas = [
    "CARIÑOPAASFCRI", "AMIVIDAFASRDDRR", "ÑOMNEEZTZERDGF", "TRBDWEEDEIEDCN",
    "VGGSDDSRZTZSZP", "KAURNY ESREFTNI", "NWROPUSZVAXLAC", "AERDYRCXFMADEN",
    "ÑQDFOEUFGOSFHI", "FHOJBDCFHZZHC",  "PAPRENHDAZILEF", "ADMASEATRGHXT",
    "PACDORRARSDYXR", "ISLKJPUSAXFDTG", "ANENAAAACSABEB"
  ].map((r) => r.replace(/\s+/g, "").padEnd(15, "A").slice(0, 15));

  const palabras16 = [
    { label: "CARIÑO",   color: "#ff6b6b" },
    { label: "AMOR",     color: "#4ade80" },
    { label: "PAPI",     color: "#38bdf8" },
    { label: "PAZ",      color: "#facc15" },
    { label: "NENA",     color: "#f472b6" },
    { label: "FELIZ",    color: "#a78bfa" },
    { label: "TE AMO",   color: "#fb923c" },
    { label: "CARRO",    color: "#2dd4bf" },
    { label: "ESCUCHAR", color: "#fde047" },
    { label: "APRENDER", color: "#60a5fa" },
    { label: "CREER",    color: "#c084fc" },
    { label: "CARIÑO 2", color: "#f87171" },
    { label: "PICNIC",   color: "#34d399" },
    { label: "BEBE",     color: "#f9a8d4" },
    { label: "BESO",     color: "#fb7185" },
    { label: "MI VIDA",  color: "#a3e635" }
  ];

  const normalizar = (s) =>
    s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "").toUpperCase();

  let seleccion = [];
  let arrastrando = false;
  let bloqueadoPorTiempo = false;
  let segundos = 120;

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div class="hud-sopa">
        <span id="timerSopa" class="timer-badge">⏱ 02:00</span>
        <span id="progresoSopa">Encontradas: ${estado.sopaEncontradas.size}/16</span>
      </div>
      <div class="sopa-layout">
        <div class="sopa-grid" id="sopaGrid"></div>
        <div>
          <h3 style="margin-bottom:8px">16 Palabras (auto-detección)</h3>
          <ul class="lista-palabras" id="listaPalabras"></ul>
          <button id="btnLimpiar" class="btn-accion" type="button" style="margin-top:10px;width:100%">Limpiar selección</button>
          <button id="btnN2" class="btn-accion" type="button" style="margin-top:8px;width:100%" ${estado.sopaEncontradas.size < 16 ? "disabled" : ""}>Siguiente: Números →</button>
        </div>
      </div>

      <!-- Castigo en esta misma pantalla al acabar el tiempo -->
      <div id="castigoCelos" class="castigo-inline" style="display:none">
        <h3>¡Se acabó el tiempo! 😈</h3>
        <p style="margin-top:6px">No alcanzaste las 16 palabras... mira lo que está pasando aquí mismo:</p>
        <img class="media-pagina" src="${asset("Ella.jpeg")}" alt="Chica a punto de besarme" />
        <button id="btnReintentarSopa" class="btn-accion" type="button">Reintentar (02:00)</button>
      </div>
    </div>
  `;

  const gridEl = document.getElementById("sopaGrid");
  const listaEl = document.getElementById("listaPalabras");
  const timerEl = document.getElementById("timerSopa");

  const pintarLista = () => {
    listaEl.innerHTML = palabras16
      .map((p) => {
        const key = normalizar(p.label);
        const done = estado.sopaEncontradas.has(key);
        const style = done ? `style="--word-color:${p.color}"` : "";
        return `<li class="${done ? "done" : ""}" ${style}>${p.label}</li>`;
      })
      .join("");
    document.getElementById("progresoSopa").textContent = `Encontradas: ${estado.sopaEncontradas.size}/16`;
    document.getElementById("btnN2").disabled = estado.sopaEncontradas.size < 16;
  };

  const aplicarColoresGuardados = () => {
    estado.celdaColores.forEach((color, key) => {
      const el = gridEl.querySelector(`[data-key="${key}"]`);
      if (el) {
        el.classList.add("found");
        el.style.setProperty("--word-color", color);
      }
    });
  };

  const limpiarSel = () => {
    seleccion = [];
    gridEl.querySelectorAll(".sel").forEach((el) => el.classList.remove("sel"));
  };

  const verificarAutoMatch = () => {
    if (seleccion.length < 3) return;
    const letras = seleccion
      .map((k) => {
        const [r, c] = k.split(",").map(Number);
        return filas[r][c];
      })
      .join("");
    const norm = normalizar(letras);
    const rev = normalizar([...letras].reverse().join(""));

    const match = palabras16.find((p) => {
      const key = normalizar(p.label);
      return !estado.sopaEncontradas.has(key) && (key === norm || key === rev);
    });

    if (match) {
      const key = normalizar(match.label);
      estado.sopaEncontradas.set(key, match.color);
      seleccion.forEach((k) => {
        estado.celdaColores.set(k, match.color);
        const el = gridEl.querySelector(`[data-key="${k}"]`);
        if (el) {
          el.classList.add("found");
          el.style.setProperty("--word-color", match.color);
        }
      });
      limpiarSel();
      pintarLista();
      if (estado.sopaEncontradas.size >= 16) limpiarTimers();
    }
  };

  const toggleCelda = (key, el) => {
    if (bloqueadoPorTiempo || !el) return;
    const idx = seleccion.indexOf(key);
    if (idx === -1) {
      seleccion.push(key);
      el.classList.add("sel");
    }
    verificarAutoMatch();
  };

  for (let r = 0; r < 15; r++) {
    for (let c = 0; c < 15; c++) {
      const cell = document.createElement("div");
      cell.className = "celda";
      cell.dataset.key = `${r},${c}`;
      cell.textContent = filas[r][c];

      cell.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        arrastrando = true;
        const key = cell.dataset.key;
        if (seleccion.includes(key) && !bloqueadoPorTiempo) {
          seleccion = seleccion.filter((k) => k !== key);
          cell.classList.remove("sel");
        } else {
          toggleCelda(key, cell);
        }
      });

      cell.addEventListener("pointerenter", () => {
        if (arrastrando) toggleCelda(cell.dataset.key, cell);
      });

      gridEl.appendChild(cell);
    }
  }

  window.addEventListener("pointerup", () => { arrastrando = false; }, { once: false });

  document.getElementById("btnLimpiar").onclick = limpiarSel;
  document.getElementById("btnN2").onclick = () => irAPagina(3);

  const iniciarTimer = () => {
    limpiarTimers();
    bloqueadoPorTiempo = false;
    segundos = 120;
    document.getElementById("castigoCelos").style.display = "none";

    const pintar = () => {
      const m = String(Math.floor(segundos / 60)).padStart(2, "0");
      const s = String(segundos % 60).padStart(2, "0");
      timerEl.textContent = `⏱ ${m}:${s}`;
      timerEl.classList.toggle("urgente", segundos <= 20);
    };
    pintar();

    timerSopaId = setInterval(() => {
      if (estado.sopaEncontradas.size >= 16) return limpiarTimers();
      segundos--;
      pintar();
      if (segundos <= 0) {
        limpiarTimers();
        bloqueadoPorTiempo = true;
        limpiarSel();
        const castigo = document.getElementById("castigoCelos");
        castigo.style.display = "block";
        castigo.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }, 1000);
  };

  document.getElementById("btnReintentarSopa").onclick = () => {
    estado.sopaEncontradas.clear();
    estado.celdaColores.clear();
    gridEl.querySelectorAll(".found").forEach((el) => {
      el.classList.remove("found");
      el.style.removeProperty("--word-color");
    });
    limpiarSel();
    pintarLista();
    iniciarTimer();
  };

  pintarLista();
  aplicarColoresGuardados();
  iniciarTimer();
}

function renderNivel2Numeros() {
  tituloEl.textContent = "Nivel 2: Conectar Números";
  const pts = Array.from({ length: 28 }, (_, i) => {
    const t = (i / 28) * Math.PI * 2;
    return {
      n: i + 1,
      x: 250 + 16 * Math.pow(Math.sin(t), 3) * 11,
      y: 230 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 11
    };
  });
  let actual = estado.puntosConectados;
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p>Une los puntos 1 → 28 para formar el corazón.</p>
      <canvas id="canvasPuntos" width="500" height="440" class="media-pagina" style="background:#fff;cursor:pointer"></canvas>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button id="btnResetPuntos" class="btn-accion" type="button">Reiniciar</button>
        <button id="btnN3" class="btn-accion" type="button" ${actual < 28 ? "disabled" : ""}>Siguiente: 5 Llaves →</button>
      </div>
    </div>
  `;
  const c = document.getElementById("canvasPuntos");
  const ctx = c.getContext("2d");
  const dibujar = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    if (actual > 1) {
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < actual; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.strokeStyle = "#d91124"; ctx.lineWidth = 4; ctx.stroke();
    }
    pts.forEach((p, i) => {
      ctx.beginPath(); ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
      ctx.fillStyle = i < actual ? "#d91124" : i === actual ? "#ff9f1c" : "#f2849e";
      ctx.fill();
      ctx.fillStyle = "#111"; ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(p.n, p.x, p.y);
    });
    document.getElementById("btnN3").disabled = actual < 28;
  };
  c.onclick = (e) => {
    const r = c.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * c.width;
    const y = ((e.clientY - r.top) / r.height) * c.height;
    if (pts[actual] && Math.hypot(x - pts[actual].x, y - pts[actual].y) <= 22) {
      actual++; estado.puntosConectados = actual; dibujar();
    }
  };
  document.getElementById("btnResetPuntos").onclick = () => { actual = 0; estado.puntosConectados = 0; dibujar(); };
  document.getElementById("btnN3").onclick = () => irAPagina(4);
  dibujar();
}

function renderNivel3Llaves() {
  tituloEl.textContent = "Nivel 3: Buscar 5 Llaves";
  const llaves = [
    { id: 1, x: 14, y: 20 }, { id: 2, x: 82, y: 18 }, { id: 3, x: 50, y: 52 },
    { id: 4, x: 18, y: 82 }, { id: 5, x: 84, y: 78 }
  ];
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p>Alumbra con tu lámpara: <strong id="llavesCount">${estado.llavesEncontradas.size}/5</strong></p>
      <div id="zonaLampara" style="position:relative;height:360px;border-radius:16px;overflow:hidden;background:url('${asset("Laberinto.jpeg")}') center/cover;cursor:none;margin:12px 0">
        <div id="oscuridad" style="position:absolute;inset:0;background:radial-gradient(circle 78px at 50% 50%, transparent 0%, rgba(0,0,0,0.96) 100%)"></div>
      </div>
      <button id="btnN4" class="btn-accion" type="button" ${estado.llavesEncontradas.size < 5 ? "disabled" : ""}>Siguiente: 4 Candados →</button>
    </div>
  `;
  const zona = document.getElementById("zonaLampara");
  const osc = document.getElementById("oscuridad");
  llaves.forEach((l) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn-accion";
    b.textContent = estado.llavesEncontradas.has(l.id) ? "✅" : "🗝️";
    b.style.cssText = `position:absolute;left:${l.x}%;top:${l.y}%;transform:translate(-50%,-50%);z-index:2`;
    b.onclick = () => {
      estado.llavesEncontradas.add(l.id); b.textContent = "✅";
      document.getElementById("llavesCount").textContent = `${estado.llavesEncontradas.size}/5`;
      if (estado.llavesEncontradas.size >= 5) document.getElementById("btnN4").disabled = false;
    };
    zona.appendChild(b);
  });
  const luz = (cx, cy) => {
    const r = zona.getBoundingClientRect();
    osc.style.background = `radial-gradient(circle 78px at ${cx - r.left}px ${cy - r.top}px, transparent 0%, rgba(0,0,0,0.96) 100%)`;
  };
  zona.onmousemove = (e) => luz(e.clientX, e.clientY);
  zona.ontouchmove = (e) => { if (e.touches[0]) luz(e.touches[0].clientX, e.touches[0].clientY); };
  document.getElementById("btnN4").onclick = () => irAPagina(5);
}

function renderNivel4Candados() {
  tituloEl.textContent = "Nivel 4: Los 4 Candados";
  const retos = [{ a: 14, b: 19 }, { a: 27, b: 35 }, { a: 48, b: 26 }, { a: 63, b: 37 }];
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p>Resuelve cada suma para abrir los 4 candados.</p>
      <div class="candados-grid" id="candadosGrid"></div>
      <button id="btnN5" class="btn-accion" type="button" style="margin-top:14px" ${estado.candadosAbiertos.every(Boolean) ? "" : "disabled"}>Siguiente: Batalla de Pintura →</button>
    </div>
  `;
  const grid = document.getElementById("candadosGrid");
  retos.forEach((r, i) => {
    const abierta = estado.candadosAbiertos[i];
    const box = document.createElement("div");
    box.className = `candado-box ${abierta ? "abierto" : ""}`;
    box.innerHTML = `
      <strong>${abierta ? "🔓" : "🔒"} Candado ${i + 1}</strong>
      <span>¿Cuánto es ${r.a} + ${r.b}?</span>
      <input type="number" id="sum-${i}" value="${abierta ? r.a + r.b : ""}" ${abierta ? "disabled" : ""} />
      <button type="button" class="btn-accion" id="btnSum-${i}" ${abierta ? "disabled" : ""}>Abrir</button>
    `;
    grid.appendChild(box);
    box.querySelector(`#btnSum-${i}`).onclick = () => {
      if (Number(box.querySelector(`#sum-${i}`).value) === r.a + r.b) {
        estado.candadosAbiertos[i] = true; renderNivel4Candados();
      } else alert("Suma incorrecta.");
    };
  });
  document.getElementById("btnN5").onclick = () => irAPagina(6);
}

function renderNivel5Pintura() {
  tituloEl.textContent = "Nivel 5: Batalla de Pintura";
  let hpJ = 3, hpE = 3, jx = 80, jy = 180, ex = 460, ey = 180, dirE = 1, tiro = 0;
  const balas = [];
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p id="hudBatalla">Tus vidas: ❤️❤️❤️ | Chica: 💜💜💜</p>
      <canvas id="arenaPintura" width="600" height="360" class="media-pagina" style="cursor:crosshair"></canvas>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button class="btn-accion" type="button" data-m="up">↑</button>
        <button class="btn-accion" type="button" data-m="down">↓</button>
        <button class="btn-accion" type="button" data-m="left">←</button>
        <button class="btn-accion" type="button" data-m="right">→</button>
        <button class="btn-accion" type="button" id="btnDisparo">🎨 Disparar</button>
      </div>
      <div id="rescateBox" style="display:none;margin-top:14px">
        <img class="media-pagina" src="${asset("Al Rescate.jpeg")}" alt="Rescate" />
        <button id="btnPostRescate" class="btn-accion" type="button">Ver Video Juntos →</button>
      </div>
    </div>
  `;
  const c = document.getElementById("arenaPintura");
  const ctx = c.getContext("2d");
  const mover = (m) => {
    if (m === "up") jy = Math.max(25, jy - 18);
    if (m === "down") jy = Math.min(335, jy + 18);
    if (m === "left") jx = Math.max(25, jx - 18);
    if (m === "right") jx = Math.min(520, jx + 18);
  };
  document.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => mover(b.dataset.m)));
  const disparar = () => {
    const cols = ["#ff3b6b", "#ffd454", "#38e8ff", "#a78bfa"];
    balas.push({ x: jx + 22, y: jy, vx: 7, color: cols[balas.length % cols.length], deJugador: true });
  };
  document.getElementById("btnDisparo").onclick = disparar;
  c.onclick = disparar;
  const loop = setInterval(() => {
    if (paginaActual !== 6 || hpJ <= 0 || hpE <= 0) return clearInterval(loop);
    ey += dirE * 3.2;
    if (ey < 35 || ey > 325) dirE *= -1;
    if (++tiro % 65 === 0) balas.push({ x: ex - 22, y: ey, vx: -5.2, color: "#ff5c8a", deJugador: false });
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#ff4d6d"; ctx.beginPath(); ctx.arc(jx, jy, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#9b5de5"; ctx.beginPath(); ctx.arc(ex, ey, 20, 0, Math.PI * 2); ctx.fill();
    for (let i = balas.length - 1; i >= 0; i--) {
      const b = balas[i]; b.x += b.vx;
      ctx.fillStyle = b.color; ctx.beginPath(); ctx.arc(b.x, b.y, 7, 0, Math.PI * 2); ctx.fill();
      if (b.deJugador && Math.hypot(b.x - ex, b.y - ey) < 26) { hpE--; balas.splice(i, 1); }
      else if (!b.deJugador && Math.hypot(b.x - jx, b.y - jy) < 24) { hpJ--; balas.splice(i, 1); }
      else if (b.x < -20 || b.x > c.width + 20) balas.splice(i, 1);
    }
    document.getElementById("hudBatalla").textContent = `Tus vidas: ${"❤️".repeat(Math.max(0, hpJ))} | Chica: ${"💜".repeat(Math.max(0, hpE))}`;
    if (hpJ <= 0) { clearInterval(loop); alert("Te dieron 3 veces. Regresas a los candados."); irAPagina(5); }
    else if (hpE <= 0) { clearInterval(loop); document.getElementById("rescateBox").style.display = "block"; document.getElementById("btnPostRescate").onclick = () => irAPagina(7); }
  }, 30);
}

function renderVideoJuntos() {
  tituloEl.textContent = "¡Rescatados! — Video Juntos";
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <video class="media-pagina" src="${asset("VideoJuntos.mp4")}" controls autoplay loop playsinline></video>
      <button id="btnPuzzle" class="btn-accion" type="button">Ir al Rompecabezas (32 partes) →</button>
    </div>
  `;
  document.getElementById("btnPuzzle").onclick = () => irAPagina(8);
}

function renderRompecabezas32() {
  tituloEl.textContent = "Rompecabezas de 32 Partes";
  const cols = 8, rows = 4, total = cols * rows;
  const piezas = Array.from({ length: total }, (_, i) => i);
  if (!estado.rompecabezasListo) piezas.sort(() => Math.random() - 0.5);
  let sel = null;
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p style="margin-bottom:12px">Toca dos piezas para intercambiarlas.</p>
      <div class="puzzle-grid" id="puzzleGrid"></div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">
        <button id="btnResolverDemo" class="btn-accion" type="button">Completar rápido</button>
        <button id="btnFinal" class="btn-accion" type="button">Ir al Corazón Final →</button>
      </div>
    </div>
  `;
  const grid = document.getElementById("puzzleGrid");
  const pintar = () => {
    grid.innerHTML = "";
    piezas.forEach((orig, pos) => {
      const div = document.createElement("div");
      div.className = `pieza ${sel === pos ? "sel" : ""}`;
      div.style.backgroundImage = `url('${asset("Foto Rompecabezas.jpeg")}')`;
      div.style.backgroundPosition = `${((orig % cols) / (cols - 1)) * 100}% ${(Math.floor(orig / cols) / (rows - 1)) * 100}%`;
      div.onclick = () => {
        if (sel === null) { sel = pos; pintar(); }
        else { [piezas[sel], piezas[pos]] = [piezas[pos], piezas[sel]]; sel = null; pintar(); }
      };
      grid.appendChild(div);
    });
  };
  document.getElementById("btnResolverDemo").onclick = () => { for (let i = 0; i < total; i++) piezas[i] = i; estado.rompecabezasListo = true; pintar(); };
  document.getElementById("btnFinal").onclick = () => irAPagina(9);
  pintar();
}

renderPagina();
