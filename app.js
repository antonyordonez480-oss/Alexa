// ==========================================
// 1. CORAZÓN ANATÓMICO 3D CON THREE.JS
// ==========================================
const canvas3D = document.getElementById("heart3d");
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.2, 6.2);

const renderer = new THREE.WebGLRenderer({ canvas: canvas3D, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

scene.add(new THREE.AmbientLight(0x4a0812, 1.4));

const mainLight = new THREE.PointLight(0xff2244, 4.5, 25);
mainLight.position.set(2.5, 3, 4);
scene.add(mainLight);

const rimLight = new THREE.PointLight(0xff0033, 5, 20);
rimLight.position.set(-3, 1.5, -3);
scene.add(rimLight);

const bottomLight = new THREE.PointLight(0x990022, 2.5, 18);
bottomLight.position.set(0, -4, 2);
scene.add(bottomLight);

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

const leftVentricle = new THREE.Mesh(new THREE.SphereGeometry(1.15, 48, 48), matOrganico);
leftVentricle.scale.set(0.95, 1.42, 0.88);
leftVentricle.position.set(-0.22, -0.35, 0);
leftVentricle.rotation.z = -0.38;
heartGroup.add(leftVentricle);

const rightVentricle = new THREE.Mesh(new THREE.SphereGeometry(0.92, 48, 48), matOrganico);
rightVentricle.scale.set(0.92, 1.25, 0.82);
rightVentricle.position.set(0.42, -0.18, 0.22);
rightVentricle.rotation.z = -0.25;
heartGroup.add(rightVentricle);

const leftAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.58, 36, 36), matOrganico);
leftAtrium.scale.set(1.05, 0.9, 0.9);
leftAtrium.position.set(-0.55, 0.68, -0.1);
heartGroup.add(leftAtrium);

const rightAtrium = new THREE.Mesh(new THREE.SphereGeometry(0.52, 36, 36), matOrganico);
rightAtrium.scale.set(0.95, 0.95, 0.85);
rightAtrium.position.set(0.68, 0.62, 0.08);
heartGroup.add(rightAtrium);

function crearTubo(puntos, radio, material) {
  const curve = new THREE.CatmullRomCurve3(puntos);
  const geo = new THREE.TubeGeometry(curve, 32, radio, 16, false);
  return new THREE.Mesh(geo, material);
}

heartGroup.add(crearTubo([
  new THREE.Vector3(-0.08, 0.72, 0.05),
  new THREE.Vector3(-0.12, 1.48, 0.02),
  new THREE.Vector3(-0.52, 1.78, -0.1),
  new THREE.Vector3(-0.78, 1.25, -0.32)
], 0.26, matOrganico));

heartGroup.add(crearTubo([new THREE.Vector3(-0.18, 1.56, 0.0), new THREE.Vector3(-0.15, 2.08, -0.02)], 0.09, matOrganico));
heartGroup.add(crearTubo([new THREE.Vector3(-0.38, 1.72, -0.06), new THREE.Vector3(-0.42, 2.15, -0.08)], 0.08, matOrganico));
heartGroup.add(crearTubo([
  new THREE.Vector3(0.68, 0.82, 0.02),
  new THREE.Vector3(0.74, 1.65, -0.05),
  new THREE.Vector3(0.88, 2.08, -0.08)
], 0.2, matOrganico));
heartGroup.add(crearTubo([
  new THREE.Vector3(0.28, 0.65, 0.35),
  new THREE.Vector3(0.05, 1.2, 0.32),
  new THREE.Vector3(-0.98, 1.32, 0.25)
], 0.16, matOrganico));
heartGroup.add(crearTubo([
  new THREE.Vector3(0.12, 0.52, 0.86),
  new THREE.Vector3(-0.08, 0.02, 0.96),
  new THREE.Vector3(-0.22, -0.68, 0.82),
  new THREE.Vector3(-0.35, -1.25, 0.55)
], 0.032, matVena));
heartGroup.add(crearTubo([
  new THREE.Vector3(0.02, 0.15, 0.95),
  new THREE.Vector3(0.45, -0.25, 0.88),
  new THREE.Vector3(0.62, -0.78, 0.68)
], 0.024, matVena));
heartGroup.add(crearTubo([
  new THREE.Vector3(-0.15, 0.28, 0.88),
  new THREE.Vector3(-0.62, -0.1, 0.78),
  new THREE.Vector3(-0.82, -0.58, 0.52)
], 0.022, matVena));

const pCount = 90;
const pPos = new Float32Array(pCount * 3);
for (let i = 0; i < pCount; i++) {
  pPos[i * 3] = (Math.random() - 0.5) * 10;
  pPos[i * 3 + 1] = (Math.random() - 0.5) * 7;
  pPos[i * 3 + 2] = (Math.random() - 0.5) * 5;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xff3358, size: 0.06, transparent: true, opacity: 0.8 }));
scene.add(particles);

let isDragging = false, prevX = 0, targetRotY = 0;
window.addEventListener("pointerdown", (e) => { isDragging = true; prevX = e.clientX; });
window.addEventListener("pointerup", () => { isDragging = false; });
window.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  targetRotY += (e.clientX - prevX) * 0.008;
  prevX = e.clientX;
});

const clock = new THREE.Clock();
(function animar3D() {
  requestAnimationFrame(animar3D);
  const t = clock.getElapsedTime();
  const cycle = t % 1.15;
  let pulse = 1;
  if (cycle < 0.14) pulse = 1 + Math.sin((cycle / 0.14) * Math.PI) * 0.12;
  else if (cycle > 0.24 && cycle < 0.38) pulse = 1 + Math.sin(((cycle - 0.24) / 0.14) * Math.PI) * 0.075;
  heartGroup.scale.set(pulse, pulse, pulse);
  matVena.emissiveIntensity = 1.2 + (pulse - 1) * 14;
  matOrganico.emissiveIntensity = 0.65 + (pulse - 1) * 5;
  if (!isDragging) targetRotY += 0.003;
  heartGroup.rotation.y += (targetRotY - heartGroup.rotation.y) * 0.08;
  heartGroup.position.y = 0.22 + Math.sin(t * 1.4) * 0.08;
  particles.rotation.y = t * 0.03;
  renderer.render(scene, camera);
})();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// 2. CANCIÓN "TE AMO" + CHROMA VIDEO ANIME
// ==========================================
let audioTeAmo = null;
let chromaRafId = null;

function detenerTeAmo() {
  if (audioTeAmo) {
    audioTeAmo.pause();
    audioTeAmo.currentTime = 0;
    audioTeAmo.onended = null;
  }
  if (chromaRafId) {
    cancelAnimationFrame(chromaRafId);
    chromaRafId = null;
  }
}

function iniciarVideoAnimeSinVerde(canvasId, videoSrc) {
  const outCanvas = document.getElementById(canvasId);
  if (!outCanvas) return;
  const outCtx = outCanvas.getContext("2d", { willReadFrequently: true });

  const video = document.createElement("video");
  video.src = encodeURI(videoSrc);
  video.loop = true;
  video.muted = true;
  video.playsInline = true;
  video.crossOrigin = "anonymous";

  const workCanvas = document.createElement("canvas");
  const workCtx = workCanvas.getContext("2d", { willReadFrequently: true });

  const procesarFrame = () => {
    if (paginaActual !== 12) return;
    if (video.readyState >= 2 && video.videoWidth > 0) {
      const targetW = 320;
      const targetH = Math.max(1, Math.round((video.videoHeight / video.videoWidth) * targetW));
      if (workCanvas.width !== targetW || workCanvas.height !== targetH) {
        workCanvas.width = targetW;
        workCanvas.height = targetH;
        outCanvas.width = targetW;
        outCanvas.height = targetH;
      }

      workCtx.drawImage(video, 0, 0, targetW, targetH);
      const frame = workCtx.getImageData(0, 0, targetW, targetH);
      const d = frame.data;

      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const maxRB = Math.max(r, b);
        const verdeExceso = g - maxRB;

        if (g > 75 && verdeExceso > 18) {
          if (verdeExceso > 55) {
            d[i + 3] = 0;
          } else {
            const alpha = Math.max(0, Math.min(255, Math.round(((55 - verdeExceso) / 37) * 255)));
            d[i + 3] = alpha;
            d[i + 1] = Math.min(g, maxRB);
          }
        }
      }

      outCtx.putImageData(frame, 0, 0);
    }
    chromaRafId = requestAnimationFrame(procesarFrame);
  };

  video.play().catch(() => {});
  chromaRafId = requestAnimationFrame(procesarFrame);
}

// ==========================================
// 3. ORDEN DE HISTORIA Y PÁGINAS (1 A 13)
// ==========================================
const TOTAL_PAGINAS = 13;
let paginaActual = 0;
let timerId = null;

const contenedor = document.getElementById("pagina-contenedor");
const escenarioFinal = document.getElementById("escenario-final");
const pantallaPierde = document.getElementById("pantalla-pierde");
const pantallaPierdeContenido = document.getElementById("pantalla-pierde-contenido");
const tituloEl = document.getElementById("tituloPrincipal");
const subtituloEl = document.getElementById("subtituloPrincipal");
const btnAnt = document.getElementById("btnAnterior");
const btnSig = document.getElementById("btnSiguiente");
const asset = (name) => encodeURI(name);

const navFlotante = document.querySelector(".nav-flotante");
let badgeVidasGlobal = document.getElementById("vidasGlobales");
if (!badgeVidasGlobal && navFlotante) {
  badgeVidasGlobal = document.createElement("span");
  badgeVidasGlobal.id = "vidasGlobales";
  badgeVidasGlobal.className = "vidas-badge";
  navFlotante.prepend(badgeVidasGlobal);
}

let btnSaltar = document.getElementById("btnSaltarNivel");
if (!btnSaltar && navFlotante) {
  btnSaltar = document.createElement("button");
  btnSaltar.id = "btnSaltarNivel";
  btnSaltar.type = "button";
  btnSaltar.className = "btn-nav";
  btnSaltar.textContent = "⏭ Saltar nivel";
  navFlotante.appendChild(btnSaltar);
}

const LLAVES_FIJAS = [
  { id: 1, x: 14, y: 20 },
  { id: 2, x: 84, y: 18 },
  { id: 3, x: 50, y: 52 },
  { id: 4, x: 18, y: 82 },
  { id: 5, x: 85, y: 78 }
];

const generarRetosCandados = () => Array.from({ length: 4 }, () => {
  const a = 12 + Math.floor(Math.random() * 58);
  const b = 11 + Math.floor(Math.random() * 44);
  return { a, b };
});

const estado = {
  vidasGlobales: 3,
  sopaEncontradas: new Map(),
  celdaColores: new Map(),
  llavesEncontradas: new Set(),
  candadosRetos: generarRetosCandados(),
  candadosAbiertos: [false, false, false, false],
  rompecabezasListo: false
};

function actualizarVidasUI() {
  if (!badgeVidasGlobal) return;
  badgeVidasGlobal.textContent = `❤️ ${Math.max(0, estado.vidasGlobales)}/3`;
}

function perderVidaGlobal() {
  estado.vidasGlobales = Math.max(0, estado.vidasGlobales - 1);
  actualizarVidasUI();
}

function reiniciarAventuraCompleta() {
  estado.vidasGlobales = 3;
  estado.sopaEncontradas.clear();
  estado.celdaColores.clear();
  estado.llavesEncontradas.clear();
  estado.candadosRetos = generarRetosCandados();
  estado.candadosAbiertos = [false, false, false, false];
  estado.rompecabezasListo = false;
  actualizarVidasUI();
  irAPagina(0);
}

function limpiarTimers() {
  if (timerId) { clearInterval(timerId); timerId = null; }
}

function ocultarPantallaPierde() {
  if (pantallaPierde) {
    pantallaPierde.classList.add("oculto");
    pantallaPierdeContenido.innerHTML = "";
  }
}

function irAPagina(idx) {
  limpiarTimers();
  ocultarPantallaPierde();
  detenerTeAmo();
  paginaActual = Math.max(0, Math.min(TOTAL_PAGINAS - 1, idx));
  renderPagina();
}

btnAnt.addEventListener("click", () => irAPagina(paginaActual - 1));
btnSig.addEventListener("click", () => irAPagina(paginaActual + 1));
if (btnSaltar) btnSaltar.addEventListener("click", () => irAPagina(paginaActual + 1));

function renderFinalCorazonTeAmo() {
  document.body.classList.add("modo-final");
  tituloEl.textContent = "Mi corazón así late por ti · Tú y yo en todos los universos";
  contenedor.classList.add("oculto");
  escenarioFinal.classList.remove("oculto");
  escenarioFinal.className = "escenario escenario-final-overlay";
  escenarioFinal.innerHTML = `
    <div id="fotoRescateBox" style="display:none;text-align:center">
      <p style="font-weight:800;margin-bottom:6px;text-shadow:0 0 12px #000">¡Juntos de nuevo, mi amor!</p>
      <img class="foto-rescate-final" src="${asset("Felices.jpeg")}" alt="Felices juntos" />
    </div>
    <div class="universos-fila">
      <div class="pareja-card">
        <video src="${asset("VideoReal.mp4")}" autoplay loop muted playsinline></video>
        <span class="etiqueta">Tú y yo en la vida real</span>
      </div>
      <div class="pareja-card">
        <canvas id="canvasAnimeSinVerde" class="chroma-anime"></canvas>
        <span class="etiqueta">Tú y yo en el anime</span>
      </div>
    </div>
    <div class="controles-te-amo">
      <button id="btnPlayTeAmo" class="btn-accion" type="button">❚❚ Pausar TE AMO</button>
      <span id="estadoTeAmo" style="font-size:0.9rem;color:#ffd454">Reproduciendo TE AMO...</span>
    </div>
  `;

  iniciarVideoAnimeSinVerde("canvasAnimeSinVerde", "VideoAnime.mp4");

  audioTeAmo = new Audio(asset("TE AMO.mp3"));
  const estadoEl = document.getElementById("estadoTeAmo");
  const btnPlay = document.getElementById("btnPlayTeAmo");
  const fotoBox = document.getElementById("fotoRescateBox");

  audioTeAmo.onended = () => {
    estadoEl.textContent = "Fin de TE AMO";
    if (fotoBox) fotoBox.style.display = "block";
  };

  btnPlay.onclick = async () => {
    if (audioTeAmo.paused) {
      try { await audioTeAmo.play(); btnPlay.textContent = "❚❚ Pausar TE AMO"; }
      catch { estadoEl.textContent = "Sube TE AMO.mp3"; }
    } else {
      audioTeAmo.pause();
      btnPlay.textContent = "▶ Reproducir TE AMO";
    }
  };

  audioTeAmo.play().catch(() => {
    btnPlay.textContent = "▶ Reproducir TE AMO";
    estadoEl.textContent = "Toca para iniciar TE AMO";
  });
}

function renderPagina() {
  actualizarVidasUI();
  btnAnt.disabled = paginaActual === 0;
  btnSig.disabled = paginaActual === TOTAL_PAGINAS - 1;
  if (btnSaltar) btnSaltar.disabled = paginaActual === TOTAL_PAGINAS - 1;
  subtituloEl.textContent = `Antony y Alexa · Página ${paginaActual + 1} de ${TOTAL_PAGINAS}`;

  if (paginaActual === 12) {
    renderFinalCorazonTeAmo();
    return;
  }

  document.body.classList.remove("modo-final");
  escenarioFinal.classList.add("oculto");
  escenarioFinal.innerHTML = "";
  contenedor.classList.remove("oculto");
  contenedor.innerHTML = "";

  const vistas = [
    renderCinematica,         // 0
    renderEntradaLaberinto,   // 1
    renderNivel1Sopa,         // 2
    renderNivel2Numeros,      // 3
    renderNivel3Llaves,       // 4
    renderNivel4Candados,     // 5
    renderNivel5Pintura,      // 6
    renderDesatando,          // 7
    renderEscapando,          // 8
    renderFelices,            // 9
    renderVideoJuntos,        // 10
    renderRompecabezas18      // 11
  ];
  vistas[paginaActual]();
}

function crearBloquePierde(idContenedor, onNo, onSi) {
  const sinVidas = estado.vidasGlobales <= 0;
  const subAviso = sinVidas
    ? "¡Te quedaste sin vidas! Al volver a jugar empezarás desde el inicio con 3/3 vidas."
    : `¡Uy! Perdiste 1 vida (te quedan ${estado.vidasGlobales}/3).`;

  pantallaPierdeContenido.innerHTML = `
    <p class="pierde-aviso">${subAviso}</p>
    <img class="media-pagina" src="${asset("FOTO PIERDE.jpeg")}" alt="FOTO PIERDE" />
    <h3>${sinVidas ? "¿Quieres volver a jugar desde el principio?" : "¿Estás segura que quieres que besen a Antony?"}</h3>
    <div style="display:flex;gap:12px;justify-content:center;margin-top:12px;flex-wrap:wrap">
      <button id="btnNo" class="btn-accion" type="button">${sinVidas ? "Jugar desde el inicio" : "NO (Repetir nivel)"}</button>
      ${sinVidas ? "" : `<button id="btnSi" class="btn-accion" type="button">SI</button>`}
    </div>
    <div id="finalTriste" class="triste-grid" style="display:none">
      <div>
        <p style="margin-bottom:6px">ANTONY TRISTE</p>
        <img class="media-pagina" src="${asset("ANTONY TRISTE.jpeg")}" alt="ANTONY TRISTE" />
      </div>
      <div>
        <p style="margin-bottom:6px">ALEXA TRISTE</p>
        <img class="media-pagina" src="${asset("ALEXA TRISTE.jpeg")}" alt="ALEXA TRISTE" />
      </div>
    </div>
  `;

  pantallaPierde.classList.remove("oculto");
  pantallaPierdeContenido.querySelector("#btnNo").onclick = () => {
    ocultarPantallaPierde();
    if (sinVidas) {
      reiniciarAventuraCompleta();
      return;
    }
    if (onNo) onNo();
  };

  const btnSi = pantallaPierdeContenido.querySelector("#btnSi");
  if (btnSi) {
    btnSi.onclick = () => {
      pantallaPierdeContenido.querySelector("#finalTriste").style.display = "grid";
      if (onSi) onSi();
    };
  }

  const legacyBox = document.getElementById(idContenedor);
  if (legacyBox) legacyBox.style.display = "none";
}

// 1. CINEMÁTICA
function renderCinematica() {
  tituloEl.textContent = "Historia del Secuestro";
  const escenas = [
    { img: "Caminando.jpeg", texto: "Íbamos caminando tranquilos..." },
    { img: "Camioneta.jpeg", texto: "Cuando se acercó una camioneta..." },
    { img: "Secuestrado.jpeg", texto: "Me agarran 2 hombres y me suben..." },
    { img: "Al Rescate.jpeg", texto: "Persigues la camioneta para rescatarme..." },
    { img: "Escondida.jpeg", texto: "Sigues la camioneta y llegas a la casa..." },
    { img: "Celosa.jpeg", texto: "La chica intenta besarme y sales tú celosa..." },
    { img: "llevar dentro.jpeg", texto: "La chica se burla y me mete dentro de la casa...", entrarLaberinto: true }
  ];
  let idx = 0;

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p id="cineTexto">${escenas[0].texto}</p>
      <img id="cineImg" class="media-pagina" src="${asset(escenas[0].img)}" alt="Cinemática" />
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button id="btnEscena" class="btn-accion" type="button">Siguiente foto</button>
      </div>
    </div>
  `;

  document.getElementById("btnEscena").onclick = () => {
    idx++;
    if (idx >= escenas.length) { irAPagina(1); return; }
    const esc = escenas[idx];
    document.getElementById("cineImg").src = asset(esc.img);
    document.getElementById("cineTexto").textContent = esc.texto;
    if (esc.entrarLaberinto) {
      document.getElementById("btnEscena").disabled = true;
      setTimeout(() => irAPagina(1), 3000);
    }
  };
}

// 2. LABERINTO
function renderEntradaLaberinto() {
  tituloEl.textContent = "Laberinto dentro de casa";
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p>Empieza la aventura para rescatarme.</p>
      <img class="media-pagina" src="${asset("Laberinto.jpeg")}" alt="Laberinto" />
      <button id="btnN1" class="btn-accion" type="button">Empezar Nivel 1: Sopa de Letras →</button>
    </div>
  `;
  document.getElementById("btnN1").onclick = () => irAPagina(2);
}

// 3. NIVEL 1: SOPA DE LETRAS
function renderNivel1Sopa() {
  tituloEl.textContent = "Nivel 1: Sopa de Letras";
  const filasRaw = [
    "CARIÑOPAASFCRI",
    "AMIVIDAFASRDDRR",
    "ÑOMNEEZTZERDGF",
    "TRBDWEEDEIEDCN",
    "VGGSDDSRZTZSZP",
    "KAURNY ESREFTNI",
    "NWROPUSZVAXLAC",
    "AERDYRCXFMADEN",
    "ÑQDFOEUFGOSFHI",
    "FHOJBDCFHZZHC",
    "PAPRENHDAZILEF",
    "ADMASEATRGHXT",
    "PACDORRARSDYXR",
    "ISLKJPUSAXFDTG",
    "ANENAAAACSABEB"
  ].map((r) => r.replace(/\s+/g, "").padEnd(15, "A").slice(0, 15).split(""));

  const setWord = (coords, word) => coords.forEach(([r, c], i) => { filasRaw[r][c] = word[i]; });
  setWord([[13, 1], [13, 2], [13, 3], [13, 4]], "AMOR");
  setWord([[4, 12], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12]], "PICNIC");
  setWord([[10, 7], [11, 7], [12, 7], [13, 7], [14, 7]], "CARRO");
  setWord([[14, 11], [14, 12], [14, 13], [14, 14]], "BEBE");

  const filas = filasRaw.map((arr) => arr.join(""));
  const palabras15 = [
    { label: "CARIÑO",   color: "#ff6b6b" }, { label: "AMOR",     color: "#4ade80" },
    { label: "PAPI",     color: "#38bdf8" }, { label: "PAZ",      color: "#facc15" },
    { label: "NENA",     color: "#f472b6" }, { label: "FELIZ",    color: "#a78bfa" },
    { label: "TE AMO",   color: "#fb923c" }, { label: "CARRO",    color: "#2dd4bf" },
    { label: "ESCUCHAR", color: "#fde047" }, { label: "APRENDER", color: "#60a5fa" },
    { label: "CREER",    color: "#c084fc" }, { label: "PICNIC",   color: "#34d399" },
    { label: "BEBE",     color: "#f9a8d4" }, { label: "BESO",     color: "#fb7185" },
    { label: "MI VIDA",  color: "#a3e635" }
  ];
  const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "").toUpperCase();

  let seleccion = [], arrastrando = false, bloqueado = false, segundos = 120;

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div class="hud-fila">
        <span id="timerSopa" class="timer-badge">⏱ 02:00</span>
        <span class="vidas-badge">❤️ ${estado.vidasGlobales}/3</span>
        <span id="progresoSopa">Encontradas: ${estado.sopaEncontradas.size}/15</span>
      </div>
      <div class="sopa-layout">
        <div class="sopa-grid" id="sopaGrid"></div>
        <div>
          <ul class="lista-palabras" id="listaPalabras"></ul>
          <button id="btnN2" class="btn-accion" type="button" style="margin-top:12px;width:100%" ${estado.sopaEncontradas.size < 15 ? "disabled" : ""}>Siguiente: Números →</button>
        </div>
      </div>
      <div id="pierdeSopa" class="pierde-box" style="display:none"></div>
    </div>
  `;

  const gridEl = document.getElementById("sopaGrid"), listaEl = document.getElementById("listaPalabras"), timerEl = document.getElementById("timerSopa");

  const pintarLista = () => {
    listaEl.innerHTML = palabras15.map((p) => {
      const k = norm(p.label), done = estado.sopaEncontradas.has(k);
      return `<li class="${done ? "done" : ""}" ${done ? `style="--word-color:${p.color}"` : ""}>${p.label}</li>`;
    }).join("");
    document.getElementById("progresoSopa").textContent = `Encontradas: ${estado.sopaEncontradas.size}/15`;
    document.getElementById("btnN2").disabled = estado.sopaEncontradas.size < 15;
  };

  const esLineaRectaContigua = (coords) => {
    if (coords.length < 3) return false;
    const dr = Math.sign(coords[1][0] - coords[0][0]), dc = Math.sign(coords[1][1] - coords[0][1]);
    if (dr === 0 && dc === 0) return false;
    for (let i = 1; i < coords.length; i++) {
      if (coords[i][0] - coords[i - 1][0] !== dr || coords[i][1] - coords[i - 1][1] !== dc) return false;
    }
    return true;
  };

  const limpiarSel = () => { seleccion = []; gridEl.querySelectorAll(".sel").forEach((el) => el.classList.remove("sel")); };

  const checkMatch = () => {
    const coords = seleccion.map((k) => k.split(",").map(Number));
    if (!esLineaRectaContigua(coords)) return;
    const letras = coords.map(([r, c]) => filas[r][c]).join("");
    const a = norm(letras), b = norm([...letras].reverse().join(""));
    const match = palabras15.find((p) => !estado.sopaEncontradas.has(norm(p.label)) && (norm(p.label) === a || norm(p.label) === b));
    if (!match) return;
    const k = norm(match.label);
    estado.sopaEncontradas.set(k, match.color);
    seleccion.forEach((key) => {
      estado.celdaColores.set(key, match.color);
      const el = gridEl.querySelector(`[data-key="${key}"]`);
      if (el) { el.classList.add("found"); el.style.setProperty("--word-color", match.color); }
    });
    limpiarSel(); pintarLista();
    if (estado.sopaEncontradas.size >= 15) limpiarTimers();
  };

  const agregarCelda = (cell) => {
    if (!cell || !cell.classList.contains("celda") || bloqueado) return;
    const key = cell.dataset.key;
    if (!seleccion.includes(key)) { seleccion.push(key); cell.classList.add("sel"); checkMatch(); }
  };

  for (let r = 0; r < 15; r++) {
    for (let c = 0; c < 15; c++) {
      const cell = document.createElement("div");
      cell.className = "celda"; cell.dataset.key = `${r},${c}`; cell.textContent = filas[r][c];
      gridEl.appendChild(cell);
    }
  }

  gridEl.addEventListener("touchstart", (e) => {
    if (bloqueado) return; e.preventDefault(); arrastrando = true; limpiarSel();
    const t = e.touches[0]; agregarCelda(document.elementFromPoint(t.clientX, t.clientY));
  }, { passive: false });
  gridEl.addEventListener("touchmove", (e) => {
    if (!arrastrando || bloqueado) return; e.preventDefault();
    const t = e.touches[0]; agregarCelda(document.elementFromPoint(t.clientX, t.clientY));
  }, { passive: false });
  gridEl.addEventListener("touchend", () => { arrastrando = false; limpiarSel(); });
  gridEl.addEventListener("mousedown", (e) => { if (bloqueado) return; arrastrando = true; limpiarSel(); agregarCelda(e.target.closest(".celda")); });
  gridEl.addEventListener("mouseover", (e) => { if (!arrastrando || bloqueado) return; agregarCelda(e.target.closest(".celda")); });
  window.addEventListener("mouseup", () => { if (arrastrando) { arrastrando = false; limpiarSel(); } });

  estado.celdaColores.forEach((color, key) => {
    const el = gridEl.querySelector(`[data-key="${key}"]`);
    if (el) { el.classList.add("found"); el.style.setProperty("--word-color", color); }
  });

  const reiniciarSopa = () => {
    estado.sopaEncontradas.clear(); estado.celdaColores.clear();
    gridEl.querySelectorAll(".found").forEach((el) => { el.classList.remove("found"); el.style.removeProperty("--word-color"); });
    bloqueado = false; segundos = 120; pintarLista(); iniciarTimer();
  };

  const iniciarTimer = () => {
    limpiarTimers();
    const pintar = () => {
      const m = String(Math.floor(segundos / 60)).padStart(2, "0"), s = String(segundos % 60).padStart(2, "0");
      timerEl.textContent = `⏱ ${m}:${s}`; timerEl.classList.toggle("urgente", segundos <= 20);
    };
    pintar();
    timerId = setInterval(() => {
      if (estado.sopaEncontradas.size >= 15) return limpiarTimers();
      segundos--; pintar();
      if (segundos <= 0) {
        limpiarTimers(); bloqueado = true; limpiarSel();
        perderVidaGlobal();
        crearBloquePierde("pierdeSopa", reiniciarSopa);
      }
    }, 1000);
  };

  document.getElementById("btnN2").onclick = () => irAPagina(3);
  pintarLista(); iniciarTimer();
}

// 4. NIVEL 2: CONECTAR NÚMEROS POR PARES (1-36)
function renderNivel2Numeros() {
  tituloEl.textContent = "Nivel 2: Arrastra y Une Pares (1–36)";
  const TOTAL_PUNTOS = 36, TOTAL_PARES = 18, W = 820, H = 580;
  const puntoCorazon = (t) => ({
    x: W / 2 + 16 * Math.pow(Math.sin(t), 3) * 21.5,
    y: H / 2 + 14 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 15.8
  });

  const posiciones = [];
  const curva = Array.from({ length: 360 }, (_, i) => puntoCorazon((i / 360) * Math.PI * 2));
  for (let i = 0; i < curva.length && posiciones.length < TOTAL_PUNTOS; i++) {
    if (posiciones.every((prev) => Math.hypot(curva[i].x - prev.x, curva[i].y - prev.y) >= 48)) posiciones.push(curva[i]);
  }
  while (posiciones.length < TOTAL_PUNTOS) posiciones.push(puntoCorazon((posiciones.length / TOTAL_PUNTOS) * Math.PI * 2));

  const nums = Array.from({ length: TOTAL_PUNTOS }, (_, idx) => idx + 1);
  for (let k = nums.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [nums[k], nums[j]] = [nums[j], nums[k]]; }
  const pts = nums.map((n, idx) => ({ n, x: posiciones[idx].x, y: posiciones[idx].y }));

  const paresCompletos = new Set();
  let parActivo = 1, arrastrandoPar = false, inicioArrastre = null, punteroActual = null, segundos = 120;

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div class="hud-fila">
        <span id="timerNum" class="timer-badge">⏱ 02:00</span>
        <span class="vidas-badge">❤️ ${estado.vidasGlobales}/3</span>
        <strong id="estadoPar">Arrastra del ${parActivo} al ${parActivo + 1} · Pares: 0/${TOTAL_PARES}</strong>
      </div>
      <canvas id="canvasPuntos" width="${W}" height="${H}" class="media-pagina media-corazon" style="background:#fff;cursor:grab;touch-action:none"></canvas>
      <button id="btnN3" class="btn-accion" type="button" disabled>Siguiente: 5 Llaves →</button>
      <div id="pierdeNum" class="pierde-box" style="display:none"></div>
    </div>
  `;

  const c = document.getElementById("canvasPuntos"), ctx = c.getContext("2d");
  const timerEl = document.getElementById("timerNum"), estadoEl = document.getElementById("estadoPar");
  const getPos = (e) => { const r = c.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height }; };
  const buscarPunto = (x, y, radio = 28) => pts.find((p) => Math.hypot(x - p.x, y - p.y) <= radio) || null;

  const dibujarCorazonFondo = () => {
    ctx.save(); ctx.beginPath();
    for (let s = 0; s <= 240; s++) {
      const p = puntoCorazon((s / 240) * Math.PI * 2);
      if (s === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.closePath(); ctx.fillStyle = "rgba(242, 132, 158, 0.14)"; ctx.fill();
    ctx.strokeStyle = "rgba(217, 17, 36, 0.35)"; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
  };

  const dibujar = () => {
    ctx.clearRect(0, 0, c.width, c.height); dibujarCorazonFondo();
    paresCompletos.forEach((base) => {
      const p1 = pts.find((p) => p.n === base), p2 = pts.find((p) => p.n === base + 1);
      if (!p1 || !p2) return;
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.strokeStyle = "#d91124"; ctx.lineWidth = 4; ctx.stroke();
    });
    if (arrastrandoPar && inicioArrastre && punteroActual) {
      const pIni = pts.find((p) => p.n === inicioArrastre);
      if (pIni) { ctx.beginPath(); ctx.moveTo(pIni.x, pIni.y); ctx.lineTo(punteroActual.x, punteroActual.y); ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 4; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]); }
    }
    pts.forEach((p) => {
      const basePar = p.n % 2 === 1 ? p.n : p.n - 1, hecho = paresCompletos.has(basePar), esInicio = inicioArrastre === p.n;
      ctx.beginPath(); ctx.arc(p.x, p.y, 16, 0, Math.PI * 2);
      ctx.fillStyle = esInicio ? "#22c55e" : hecho ? "#d91124" : "#f2849e";
      ctx.fill(); ctx.lineWidth = esInicio ? 3 : 1.5; ctx.strokeStyle = "#111"; ctx.stroke();
      ctx.fillStyle = "#111"; ctx.font = "bold 11.5px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(p.n, p.x, p.y);
    });
    if (paresCompletos.size >= TOTAL_PARES) {
      estadoEl.textContent = `¡Completado! Pares: ${TOTAL_PARES}/${TOTAL_PARES}`;
      document.getElementById("btnN3").disabled = false; limpiarTimers();
    } else {
      estadoEl.textContent = `Arrastra del ${parActivo} al ${parActivo + 1} · Pares: ${paresCompletos.size}/${TOTAL_PARES}`;
    }
  };

  c.addEventListener("pointerdown", (e) => {
    if (parActivo > TOTAL_PUNTOS - 1) return; e.preventDefault(); c.setPointerCapture(e.pointerId);
    const pos = getPos(e), tocado = buscarPunto(pos.x, pos.y, 30);
    if (tocado && (tocado.n === parActivo || tocado.n === parActivo + 1)) { arrastrandoPar = true; inicioArrastre = tocado.n; punteroActual = pos; dibujar(); }
  });
  c.addEventListener("pointermove", (e) => { if (!arrastrandoPar) return; e.preventDefault(); punteroActual = getPos(e); dibujar(); });
  c.addEventListener("pointerup", (e) => {
    if (!arrastrandoPar) return; e.preventDefault();
    const pos = getPos(e), pFin = buscarPunto(pos.x, pos.y, 30);
    const objetivo = inicioArrastre === parActivo ? parActivo + 1 : parActivo;
    if (pFin && pFin.n === objetivo) { paresCompletos.add(parActivo); parActivo += 2; }
    arrastrandoPar = false; inicioArrastre = null; punteroActual = null; dibujar();
  });
  c.addEventListener("pointercancel", () => { arrastrandoPar = false; inicioArrastre = null; punteroActual = null; dibujar(); });

  const iniciar = () => {
    limpiarTimers(); segundos = 120;
    timerId = setInterval(() => {
      if (paresCompletos.size >= TOTAL_PARES) return limpiarTimers();
      segundos--;
      timerEl.textContent = `⏱ ${String(Math.floor(segundos / 60)).padStart(2, "0")}:${String(segundos % 60).padStart(2, "0")}`;
      timerEl.classList.toggle("urgente", segundos <= 20);
      if (segundos <= 0) {
        limpiarTimers(); perderVidaGlobal();
        crearBloquePierde("pierdeNum", () => { paresCompletos.clear(); parActivo = 1; arrastrandoPar = false; inicioArrastre = null; punteroActual = null; dibujar(); iniciar(); });
      }
    }, 1000);
  };

  document.getElementById("btnN3").onclick = () => irAPagina(4);
  dibujar(); iniciar();
}

// 5. NIVEL 3: 5 LLAVES VISIBLES SOLO DENTRO DE LA LINTERNA
function renderNivel3Llaves() {
  tituloEl.textContent = "Nivel 3: Buscar 5 Llaves";
  let segundos = 120, luzX = 240, luzY = 190;
  const RADIO_LUZ = 95;

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div class="hud-fila">
        <span id="timerLlaves" class="timer-badge">⏱ 02:00</span>
        <span class="vidas-badge">❤️ ${estado.vidasGlobales}/3</span>
        <strong id="llavesCount">Llaves: ${estado.llavesEncontradas.size}/5</strong>
        <span id="avisoLlave" style="color:#ffd454;font-weight:700"></span>
      </div>
      <div id="zonaLampara" style="position:relative;height:380px;border-radius:16px;overflow:hidden;background:url('${asset("Laberinto.jpeg")}') center/cover;cursor:none;touch-action:none">
        <div id="capaLlaves" style="position:absolute;inset:0;z-index:2;pointer-events:none"></div>
        <div id="oscuridad" style="position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(circle ${RADIO_LUZ}px at 240px 190px, transparent 0%, rgba(0,0,0,0.96) 100%)"></div>
      </div>
      <button id="btnN4" class="btn-accion" type="button" style="margin-top:12px" ${estado.llavesEncontradas.size < 5 ? "disabled" : ""}>Siguiente: 4 Candados →</button>
      <div id="pierdeLlaves" class="pierde-box" style="display:none"></div>
    </div>
  `;

  const zona = document.getElementById("zonaLampara"), capaLlaves = document.getElementById("capaLlaves"), osc = document.getElementById("oscuridad");
  const timerEl = document.getElementById("timerLlaves"), avisoEl = document.getElementById("avisoLlave");

  const spots = LLAVES_FIJAS.map((l) => {
    const el = document.createElement("div");
    el.textContent = "🗝️";
    el.style.cssText = `position:absolute;left:${l.x}%;top:${l.y}%;width:46px;height:46px;transform:translate(-50%,-50%);display:grid;place-items:center;font-size:28px;border-radius:50%;pointer-events:auto;cursor:pointer;opacity:0;transition:opacity 0.12s ease, transform 0.2s ease;text-shadow:0 0 12px rgba(255,212,84,0.95);`;
    el.onclick = (e) => {
      e.stopPropagation();
      if (estado.llavesEncontradas.has(l.id)) return;
      estado.llavesEncontradas.add(l.id);
      document.getElementById("llavesCount").textContent = `Llaves: ${estado.llavesEncontradas.size}/5`;
      avisoEl.textContent = `¡Llave ${estado.llavesEncontradas.size}/5 recogida!`;
      setTimeout(() => { if (avisoEl) avisoEl.textContent = ""; }, 1600);
      el.textContent = "✨"; el.style.opacity = "1"; el.style.transform = "translate(-50%,-50%) scale(1.35)";
      setTimeout(() => { el.style.opacity = "0"; el.style.pointerEvents = "none"; }, 420);
      if (estado.llavesEncontradas.size >= 5) { document.getElementById("btnN4").disabled = false; limpiarTimers(); }
    };
    capaLlaves.appendChild(el);
    return { data: l, el };
  });

  const actualizarIluminacion = () => {
    const r = zona.getBoundingClientRect();
    osc.style.background = `radial-gradient(circle ${RADIO_LUZ}px at ${luzX}px ${luzY}px, transparent 0%, rgba(0,0,0,0.96) 100%)`;
    spots.forEach(({ data, el }) => {
      if (estado.llavesEncontradas.has(data.id)) return;
      const dist = Math.hypot(luzX - (data.x / 100) * r.width, luzY - (data.y / 100) * r.height);
      el.style.opacity = dist <= RADIO_LUZ + 12 ? String(Math.max(0.25, 1 - dist / (RADIO_LUZ + 20))) : "0";
    });
  };

  const moverLuz = (cx, cy) => {
    const r = zona.getBoundingClientRect();
    luzX = Math.max(0, Math.min(r.width, cx - r.left));
    luzY = Math.max(0, Math.min(r.height, cy - r.top));
    actualizarIluminacion();
  };
  zona.onmousemove = (e) => moverLuz(e.clientX, e.clientY);
  zona.ontouchmove = (e) => { if (e.touches[0]) moverLuz(e.touches[0].clientX, e.touches[0].clientY); };
  requestAnimationFrame(actualizarIluminacion);

  const iniciar = () => {
    limpiarTimers(); segundos = 120;
    timerId = setInterval(() => {
      if (estado.llavesEncontradas.size >= 5) return limpiarTimers();
      segundos--;
      timerEl.textContent = `⏱ ${String(Math.floor(segundos / 60)).padStart(2, "0")}:${String(segundos % 60).padStart(2, "0")}`;
      timerEl.classList.toggle("urgente", segundos <= 20);
      if (segundos <= 0) {
        limpiarTimers(); perderVidaGlobal();
        crearBloquePierde("pierdeLlaves", () => { estado.llavesEncontradas.clear(); renderNivel3Llaves(); });
      }
    }, 1000);
  };

  document.getElementById("btnN4").onclick = () => irAPagina(5);
  iniciar();
}

// 6. NIVEL 4: 4 CANDADOS
function renderNivel4Candados() {
  tituloEl.textContent = "Nivel 4: Los 4 Candados";
  let segundos = 60, bloqueado = false;

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div class="hud-fila">
        <span id="timerCandados" class="timer-badge">⏱ 01:00</span>
        <span id="vidasCandados" class="vidas-badge">❤️ ${estado.vidasGlobales}/3</span>
        <span id="avisoCandado" style="color:#ffd454;font-weight:700">Cada error resta 10s y 1 vida</span>
      </div>
      <div class="candados-grid" id="candadosGrid"></div>
      <button id="btnN5" class="btn-accion" type="button" style="margin-top:14px" ${estado.candadosAbiertos.every(Boolean) ? "" : "disabled"}>Siguiente: Batalla de Pintura →</button>
      <div id="pierdeCandado" class="pierde-box" style="display:none"></div>
    </div>
  `;

  const grid = document.getElementById("candadosGrid"), timerEl = document.getElementById("timerCandados"), vidasEl = document.getElementById("vidasCandados"), avisoEl = document.getElementById("avisoCandado");

  const reiniciarCandadosRandom = () => {
    estado.candadosRetos = generarRetosCandados();
    estado.candadosAbiertos = [false, false, false, false];
    renderNivel4Candados();
  };

  const activarDerrota = () => {
    limpiarTimers(); bloqueado = true;
    perderVidaGlobal();
    vidasEl.textContent = `❤️ ${estado.vidasGlobales}/3`;
    crearBloquePierde("pierdeCandado", reiniciarCandadosRandom);
  };

  estado.candadosRetos.forEach((r, i) => {
    const abierta = estado.candadosAbiertos[i];
    const box = document.createElement("div");
    box.className = `candado-box ${abierta ? "abierto" : ""}`;
    box.innerHTML = `
      <strong>${abierta ? "🔓" : "🔒"} Candado ${i + 1}</strong>
      <span>${r.a} + ${r.b} = ?</span>
      <input type="number" id="sum-${i}" value="${abierta ? r.a + r.b : ""}" ${abierta ? "disabled" : ""} />
      <button type="button" class="btn-accion" id="btnSum-${i}" ${abierta ? "disabled" : ""}>Abrir</button>
    `;
    grid.appendChild(box);
    box.querySelector(`#btnSum-${i}`).onclick = () => {
      if (bloqueado) return;
      if (Number(box.querySelector(`#sum-${i}`).value) === r.a + r.b) {
        estado.candadosAbiertos[i] = true;
        if (estado.candadosAbiertos.every(Boolean)) limpiarTimers();
        renderNivel4Candados();
      } else {
        segundos = Math.max(0, segundos - 10);
        perderVidaGlobal();
        vidasEl.textContent = `❤️ ${estado.vidasGlobales}/3`;
        avisoEl.textContent = "¡Error! -10s y -1 vida";
        timerEl.textContent = `⏱ 00:${String(segundos).padStart(2, "0")}`;
        timerEl.classList.toggle("urgente", segundos <= 20);
        if (segundos <= 0 || estado.vidasGlobales <= 0) {
          limpiarTimers(); bloqueado = true;
          crearBloquePierde("pierdeCandado", reiniciarCandadosRandom);
        }
      }
    };
  });

  limpiarTimers();
  const pintarTimer = () => {
    timerEl.textContent = `⏱ 00:${String(Math.max(0, segundos)).padStart(2, "0")}`;
    timerEl.classList.toggle("urgente", segundos <= 20);
  };
  pintarTimer();
  timerId = setInterval(() => {
    if (estado.candadosAbiertos.every(Boolean) || bloqueado) return limpiarTimers();
    segundos--; pintarTimer();
    if (segundos <= 0) activarDerrota();
  }, 1000);

  document.getElementById("btnN5").onclick = () => irAPagina(6);
}

// 7. NIVEL 5: BATALLA DE PINTURA
function renderNivel5Pintura() {
  tituloEl.textContent = "Nivel 5: Batalla de Pintura";
  const W = 880, H = 520;
  let hpA = 5, hpC = 5, ax = W / 2, ay = H - 66, cx = W / 2, cy = 74, dirC = 1, tiro = 0, segundos = 120;
  let ultimoDisparoMs = 0, explotando = false, giroChica = 0, escalaChica = 1, alphaChica = 1;
  const COOLDOWN_MS = 2000;
  const balas = [], particulas = [], manchas = [];

  const imgAlexa = new Image(); imgAlexa.src = asset("Alexa Disparo.jpeg");
  const imgChica = new Image(); imgChica.src = asset("Chica Disparo.jpeg");

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div class="hud-fila">
        <span id="timerBatalla" class="timer-badge">⏱ 02:00</span>
        <span class="vidas-badge">❤️ ${estado.vidasGlobales}/3</span>
        <strong id="hudBatalla">Alexa: ❤️❤️❤️❤️❤️ | Chica: 💜💜💜💜💜</strong>
        <span id="cdBatalla" style="color:#ffd454;font-weight:700">Listo para disparar</span>
      </div>
      <canvas id="arenaPintura" width="${W}" height="${H}" class="media-pagina arena-guerra" style="cursor:crosshair"></canvas>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button class="btn-accion" type="button" data-m="left">←</button>
        <button class="btn-accion" type="button" data-m="right">→</button>
        <button class="btn-accion" type="button" id="btnDisparo">🎨 Disparar (2s)</button>
      </div>
      <div id="pierdeBatalla" class="pierde-box" style="display:none"></div>
    </div>
  `;

  const c = document.getElementById("arenaPintura"), ctx = c.getContext("2d");
  const timerEl = document.getElementById("timerBatalla"), cdEl = document.getElementById("cdBatalla");

  const mover = (m) => {
    if (m === "left") ax = Math.max(56, ax - 32);
    if (m === "right") ax = Math.min(W - 56, ax + 32);
  };
  document.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => mover(b.dataset.m)));

  const disparar = () => {
    if (explotando) return;
    const ahora = Date.now();
    if (ahora - ultimoDisparoMs < COOLDOWN_MS) return;
    ultimoDisparoMs = ahora;
    const cols = ["#ff3b6b", "#ffd454", "#38e8ff", "#a78bfa"];
    balas.push({ x: ax, y: ay - 46, vy: -9.5, color: cols[balas.length % cols.length], deAlexa: true });
  };
  document.getElementById("btnDisparo").onclick = disparar;
  c.onclick = disparar;

  const crearExplosion = (x, y) => {
    for (let i = 0; i < 48; i++) {
      const ang = (Math.PI * 2 * i) / 48 + Math.random() * 0.2, spd = 2.5 + Math.random() * 7.5;
      particulas.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 4 + Math.random() * 8, color: ["#ff3b6b", "#ffd454", "#ff7b00", "#a78bfa", "#fff"][i % 5], vida: 1 });
    }
  };

  limpiarTimers();
  timerId = setInterval(() => {
    if (paginaActual !== 6 || explotando) return;
    segundos--;
    timerEl.textContent = `⏱ ${String(Math.floor(segundos / 60)).padStart(2, "0")}:${String(segundos % 60).padStart(2, "0")}`;
    timerEl.classList.toggle("urgente", segundos <= 25);
    if (segundos <= 0) {
      limpiarTimers(); perderVidaGlobal();
      crearBloquePierde("pierdeBatalla", () => renderNivel5Pintura());
    }
  }, 1000);

  const loop = setInterval(() => {
    if (paginaActual !== 6) return clearInterval(loop);
    const restMs = Math.max(0, COOLDOWN_MS - (Date.now() - ultimoDisparoMs));
    cdEl.textContent = restMs > 0 ? `Recargando: ${(restMs / 1000).toFixed(1)}s` : "Listo para disparar";

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#1c0b0e"); grad.addColorStop(0.5, "#311216"); grad.addColorStop(1, "#16080a");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(255, 130, 70, 0.2)"; ctx.lineWidth = 2; ctx.setLineDash([14, 12]);
    ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke(); ctx.setLineDash([]);

    manchas.forEach((m) => { ctx.globalAlpha = 0.24; ctx.fillStyle = m.color; ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill(); });
    ctx.globalAlpha = 1;

    if (!explotando) {
      cx += dirC * 8.6;
      if (cx < 72 || cx > W - 72) dirC *= -1;
      if (++tiro % 34 === 0) balas.push({ x: cx, y: cy + 44, vy: 7.4, color: "#ff4d6d", deAlexa: false });
      ctx.save(); ctx.translate(cx, cy);
      if (imgChica.complete && imgChica.naturalWidth) ctx.drawImage(imgChica, -42, -42, 84, 84);
      else { ctx.fillStyle = "#9b5de5"; ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    } else {
      giroChica += 0.48; escalaChica = Math.max(0.05, escalaChica - 0.035); alphaChica = Math.max(0, alphaChica - 0.04);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(giroChica); ctx.scale(escalaChica, escalaChica); ctx.globalAlpha = alphaChica;
      if (imgChica.complete && imgChica.naturalWidth) ctx.drawImage(imgChica, -48, -48, 96, 96);
      ctx.restore();
    }

    ctx.save(); ctx.translate(ax, ay);
    if (imgAlexa.complete && imgAlexa.naturalWidth) ctx.drawImage(imgAlexa, -42, -42, 84, 84);
    else { ctx.fillStyle = "#ff4d6d"; ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();

    for (let i = balas.length - 1; i >= 0; i--) {
      const b = balas[i]; b.y += b.vy;
      ctx.fillStyle = b.color; ctx.beginPath(); ctx.arc(b.x, b.y, 9, 0, Math.PI * 2); ctx.fill();
      if (!explotando && b.deAlexa && Math.hypot(b.x - cx, b.y - cy) < 48) { hpC--; manchas.push({ x: cx, y: cy, r: 24, color: b.color }); balas.splice(i, 1); }
      else if (!b.deAlexa && Math.hypot(b.x - ax, b.y - ay) < 46) { hpA--; manchas.push({ x: ax, y: ay, r: 24, color: b.color }); balas.splice(i, 1); }
      else if (b.y < -25 || b.y > H + 25) balas.splice(i, 1);
    }

    for (let i = particulas.length - 1; i >= 0; i--) {
      const p = particulas[i]; p.x += p.vx; p.y += p.vy; p.vida -= 0.025;
      ctx.globalAlpha = Math.max(0, p.vida); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      if (p.vida <= 0) particulas.splice(i, 1);
    }
    ctx.globalAlpha = 1;

    document.getElementById("hudBatalla").textContent = `Alexa: ${"❤️".repeat(Math.max(0, hpA))} | Chica: ${"💜".repeat(Math.max(0, hpC))}`;

    if (hpA <= 0) {
      clearInterval(loop); limpiarTimers(); perderVidaGlobal();
      crearBloquePierde("pierdeBatalla", () => renderNivel5Pintura());
    } else if (hpC <= 0 && !explotando) {
      explotando = true; limpiarTimers(); crearExplosion(cx, cy);
      setTimeout(() => { clearInterval(loop); irAPagina(7); }, 1450);
    }
  }, 30);
}

// 8–10. SECUENCIA FINAL DEL RESCATE
function renderDesatando() {
  tituloEl.textContent = "¡La derrotaste!";
  contenedor.innerHTML = `<div class="panel-pagina"><p>Desatando...</p><img class="media-pagina" src="${asset("Desatando.jpeg")}" alt="Desatando" /><button class="btn-accion" onclick="irAPagina(8)">Siguiente →</button></div>`;
}
function renderEscapando() {
  tituloEl.textContent = "¡A correr!";
  contenedor.innerHTML = `<div class="panel-pagina"><p>Escapando...</p><img class="media-pagina" src="${asset("Escapando.jpeg")}" alt="Escapando" /><button class="btn-accion" onclick="irAPagina(9)">Siguiente →</button></div>`;
}
function renderFelices() {
  tituloEl.textContent = "¡Juntos de nuevo!";
  contenedor.innerHTML = `<div class="panel-pagina"><p>Felices para siempre.</p><img class="media-pagina" src="${asset("Felices.jpeg")}" alt="Felices" /><button class="btn-accion" onclick="irAPagina(10)">Ver Video Juntos →</button></div>`;
}

// 11. VIDEO JUNTOS
function renderVideoJuntos() {
  tituloEl.textContent = "Video Juntos";
  contenedor.innerHTML = `<div class="panel-pagina"><video class="media-pagina" src="${asset("VideoJuntos.mp4")}" controls autoplay loop playsinline></video><button class="btn-accion" onclick="irAPagina(11)">Resolver Rompecabezas (18 partes) →</button></div>`;
}

// 12. ROMPECABEZAS DE 18 PARTES (6x3)
function renderRompecabezas18() {
  tituloEl.textContent = "Rompecabezas de 18 Partes";
  const cols = 6, rows = 3, total = cols * rows;
  const piezas = Array.from({ length: total }, (_, i) => i);
  if (!estado.rompecabezasListo) piezas.sort(() => Math.random() - 0.5);
  let sel = null;
  contenedor.innerHTML = `
    <div class="panel-pagina">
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
  document.getElementById("btnFinal").onclick = () => irAPagina(12);
  pintar();
}

renderPagina();
