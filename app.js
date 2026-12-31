// ==========================================
// 1. ESCENA 3D — CORAZÓN ANATÓMICO FINAL
// ==========================================
const canvas3D = document.getElementById("heart3d");
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x220306, 0.048);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0.12, 7.6);

const renderer = new THREE.WebGLRenderer({ canvas: canvas3D, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

function crearTexturaRoja(base, clara, oscura) {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 220; i++) {
    const x = Math.random() * 512, y = Math.random() * 512, r = 16 + Math.random() * 44;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, i % 3 === 0 ? clara : oscura);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.MirroredRepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

const texMusculo = crearTexturaRoja("#7a0b15", "#b81828", "#2e0307");
scene.add(new THREE.AmbientLight(0x5c1118, 1.35));
const mainLight = new THREE.PointLight(0xfff0ee, 2.6, 28);
mainLight.position.set(2.8, 3.0, 5.8);
scene.add(mainLight);

const matOrganico = new THREE.MeshStandardMaterial({
  map: texMusculo, bumpMap: texMusculo, bumpScale: 0.1,
  color: 0x99121f, emissive: 0x3b0409, emissiveIntensity: 0.45, roughness: 0.46
});
const heartGroup = new THREE.Group();
scene.add(heartGroup);

const leftV = new THREE.Mesh(new THREE.SphereGeometry(1.12, 36, 36), matOrganico);
leftV.scale.set(0.92, 1.38, 0.85); leftV.position.set(-0.22, -0.35, 0); leftV.rotation.z = -0.34;
heartGroup.add(leftV);

const rightV = new THREE.Mesh(new THREE.SphereGeometry(0.9, 36, 36), matOrganico);
rightV.scale.set(0.9, 1.22, 0.82); rightV.position.set(0.38, -0.2, 0.18); rightV.rotation.z = -0.22;
heartGroup.add(rightV);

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
  if (cycle < 0.14) pulse = 1 + Math.sin((cycle / 0.14) * Math.PI) * 0.1;
  else if (cycle > 0.24 && cycle < 0.38) pulse = 1 + Math.sin(((cycle - 0.24) / 0.14) * Math.PI) * 0.06;
  heartGroup.scale.set(pulse, pulse, pulse);
  if (!isDragging) targetRotY += 0.003;
  heartGroup.rotation.y += (targetRotY - heartGroup.rotation.y) * 0.08;
  renderer.render(scene, camera);
})();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// 2. CHROMA KEY ROBLOX / FREE FIRE + MÚSICA
// ==========================================
function crearParejaChroma(canvasId, imgSrc, offsetMs = 0) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = encodeURI(imgSrc);
  img.onload = () => {
    const halfW = Math.floor(img.width / 2), h = img.height;
    canvas.width = halfW; canvas.height = h;
    const off = document.createElement("canvas"); off.width = halfW; off.height = h;
    const octx = off.getContext("2d", { willReadFrequently: true });
    let lado = 0;
    const draw = () => {
      octx.clearRect(0, 0, halfW, h);
      octx.drawImage(img, lado * halfW, 0, halfW, h, 0, 0, halfW, h);
      const data = octx.getImageData(0, 0, halfW, h);
      const d = data.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 1] > 95 && d[i + 1] > d[i] * 1.18 && d[i + 1] > d[i + 2] * 1.18) d[i + 3] = 0;
      }
      ctx.putImageData(data, 0, 0);
    };
    draw();
    setTimeout(() => setInterval(() => { lado = lado === 0 ? 1 : 0; draw(); }, 1600), offsetMs);
  };
}
crearParejaChroma("c-roblox", "roblox.png", 800);
crearParejaChroma("c-freefire", "freefire.png", 1200);

const audio = document.getElementById("audioVals");
const btnMusica = document.getElementById("btnMusica");
if (audio && btnMusica) {
  btnMusica.addEventListener("click", async () => {
    if (audio.paused) {
      try { await audio.play(); btnMusica.textContent = "❚❚ Pausar"; }
      catch { btnMusica.textContent = "Sube vals.mp3"; }
    } else { audio.pause(); btnMusica.textContent = "▶ Música"; }
  });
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

const LLAVES_FIJAS = [
  { id: 1, x: 14, y: 20 },
  { id: 2, x: 84, y: 18 },
  { id: 3, x: 50, y: 52 },
  { id: 4, x: 18, y: 82 },
  { id: 5, x: 85, y: 78 }
];

const estado = {
  sopaEncontradas: new Map(),
  celdaColores: new Map(),
  puntosConectados: 0,
  llavesEncontradas: new Set(),
  candadosAbiertos: [false, false, false, false],
  rompecabezasListo: false,
  fallosPorNivel: {}
};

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
  paginaActual = Math.max(0, Math.min(TOTAL_PAGINAS - 1, idx));
  renderPagina();
}

btnAnt.addEventListener("click", () => irAPagina(paginaActual - 1));
btnSig.addEventListener("click", () => irAPagina(paginaActual + 1));

function renderPagina() {
  btnAnt.disabled = paginaActual === 0;
  btnSig.disabled = paginaActual === TOTAL_PAGINAS - 1;
  subtituloEl.textContent = `Antony y Alexa · Página ${paginaActual + 1} de ${TOTAL_PAGINAS}`;

  if (paginaActual === 12) {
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
    renderRompecabezas32      // 11
  ];
  vistas[paginaActual]();
}

// Pantalla dedicada de derrota con fallo escalonado (1er fallo -> FOTO PIERDE.jpeg, 2do+ -> FOTO PIERDE2.jpeg)
function crearBloquePierde(idContenedor, onNo, onSi, nivelKey = `p-${paginaActual}`) {
  estado.fallosPorNivel[nivelKey] = (estado.fallosPorNivel[nivelKey] || 0) + 1;
  const falloNum = estado.fallosPorNivel[nivelKey];
  const imgPierde = falloNum >= 2 ? "FOTO PIERDE2.jpeg" : "FOTO PIERDE.jpeg";
  const subAviso = falloNum >= 2
    ? "¡Segunda vez! Ya subió la presión..."
    : "Primer fallo... todavía tienes revancha.";

  pantallaPierdeContenido.innerHTML = `
    <p class="pierde-aviso">${subAviso}</p>
    <img class="media-pagina" src="${asset(imgPierde)}" alt="${imgPierde}" />
    <h3>¿Estás segura que quieres que besen a Antony?</h3>
    <div style="display:flex;gap:12px;justify-content:center;margin-top:12px;flex-wrap:wrap">
      <button id="btnNo" class="btn-accion" type="button">NO (Repetir nivel)</button>
      <button id="btnSi" class="btn-accion" type="button">SI</button>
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
    if (onNo) onNo();
  };
  pantallaPierdeContenido.querySelector("#btnSi").onclick = () => {
    pantallaPierdeContenido.querySelector("#finalTriste").style.display = "grid";
    if (onSi) onSi();
  };

  const legacyBox = document.getElementById(idContenedor);
  if (legacyBox) legacyBox.style.display = "none";
}

// 1. CINEMÁTICA (al llegar a llevar dentro.jpeg espera 3 segundos y pasa a Laberinto)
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
    if (idx >= escenas.length) {
      irAPagina(1);
      return;
    }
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

// 3. NIVEL 1: SOPA DE LETRAS (SIN TOCAR)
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

  const setWord = (coords, word) => {
    coords.forEach(([r, c], i) => { filasRaw[r][c] = word[i]; });
  };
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

  let seleccion = [];
  let arrastrando = false;
  let bloqueado = false;
  let segundos = 120;

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div class="hud-fila">
        <span id="timerSopa" class="timer-badge">⏱ 02:00</span>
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

  const gridEl = document.getElementById("sopaGrid");
  const listaEl = document.getElementById("listaPalabras");
  const timerEl = document.getElementById("timerSopa");

  const pintarLista = () => {
    listaEl.innerHTML = palabras15.map((p) => {
      const k = norm(p.label);
      const done = estado.sopaEncontradas.has(k);
      return `<li class="${done ? "done" : ""}" ${done ? `style="--word-color:${p.color}"` : ""}>${p.label}</li>`;
    }).join("");
    document.getElementById("progresoSopa").textContent = `Encontradas: ${estado.sopaEncontradas.size}/15`;
    document.getElementById("btnN2").disabled = estado.sopaEncontradas.size < 15;
  };

  const esLineaRectaContigua = (coords) => {
    if (coords.length < 3) return false;
    const dr = Math.sign(coords[1][0] - coords[0][0]);
    const dc = Math.sign(coords[1][1] - coords[0][1]);
    if (dr === 0 && dc === 0) return false;
    for (let i = 1; i < coords.length; i++) {
      if (coords[i][0] - coords[i - 1][0] !== dr || coords[i][1] - coords[i - 1][1] !== dc) return false;
    }
    return true;
  };

  const limpiarSel = () => {
    seleccion = [];
    gridEl.querySelectorAll(".sel").forEach((el) => el.classList.remove("sel"));
  };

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
    limpiarSel();
    pintarLista();
    if (estado.sopaEncontradas.size >= 15) limpiarTimers();
  };

  const agregarCelda = (cell) => {
    if (!cell || !cell.classList.contains("celda") || bloqueado) return;
    const key = cell.dataset.key;
    if (!seleccion.includes(key)) {
      seleccion.push(key);
      cell.classList.add("sel");
      checkMatch();
    }
  };

  for (let r = 0; r < 15; r++) {
    for (let c = 0; c < 15; c++) {
      const cell = document.createElement("div");
      cell.className = "celda";
      cell.dataset.key = `${r},${c}`;
      cell.textContent = filas[r][c];
      gridEl.appendChild(cell);
    }
  }

  gridEl.addEventListener("touchstart", (e) => {
    if (bloqueado) return;
    e.preventDefault();
    arrastrando = true;
    limpiarSel();
    const t = e.touches[0];
    agregarCelda(document.elementFromPoint(t.clientX, t.clientY));
  }, { passive: false });

  gridEl.addEventListener("touchmove", (e) => {
    if (!arrastrando || bloqueado) return;
    e.preventDefault();
    const t = e.touches[0];
    agregarCelda(document.elementFromPoint(t.clientX, t.clientY));
  }, { passive: false });

  gridEl.addEventListener("touchend", () => { arrastrando = false; limpiarSel(); });

  gridEl.addEventListener("mousedown", (e) => {
    if (bloqueado) return;
    arrastrando = true;
    limpiarSel();
    agregarCelda(e.target.closest(".celda"));
  });

  gridEl.addEventListener("mouseover", (e) => {
    if (!arrastrando || bloqueado) return;
    agregarCelda(e.target.closest(".celda"));
  });

  window.addEventListener("mouseup", () => {
    if (arrastrando) { arrastrando = false; limpiarSel(); }
  });

  estado.celdaColores.forEach((color, key) => {
    const el = gridEl.querySelector(`[data-key="${key}"]`);
    if (el) { el.classList.add("found"); el.style.setProperty("--word-color", color); }
  });

  const reiniciarSopa = () => {
    estado.sopaEncontradas.clear();
    estado.celdaColores.clear();
    gridEl.querySelectorAll(".found").forEach((el) => { el.classList.remove("found"); el.style.removeProperty("--word-color"); });
    bloqueado = false;
    segundos = 120;
    pintarLista();
    iniciarTimer();
  };

  const iniciarTimer = () => {
    limpiarTimers();
    const pintar = () => {
      const m = String(Math.floor(segundos / 60)).padStart(2, "0");
      const s = String(segundos % 60).padStart(2, "0");
      timerEl.textContent = `⏱ ${m}:${s}`;
      timerEl.classList.toggle("urgente", segundos <= 20);
    };
    pintar();
    timerId = setInterval(() => {
      if (estado.sopaEncontradas.size >= 15) return limpiarTimers();
      segundos--;
      pintar();
      if (segundos <= 0) {
        limpiarTimers();
        bloqueado = true;
        limpiarSel();
        crearBloquePierde("pierdeSopa", reiniciarSopa, null, "sopa");
      }
    }, 1000);
  };

  document.getElementById("btnN2").onclick = () => irAPagina(3);
  pintarLista();
  iniciarTimer();
}

// 4. NIVEL 2: CONECTAR NÚMEROS POR PARES (1-30, CORAZÓN GRANDE, DESORDENADOS Y SIN ENCIMARSE)
function renderNivel2Numeros() {
  tituloEl.textContent = "Nivel 2: Arrastra y Une Pares (1–30)";
  const TOTAL_PUNTOS = 30;
  const TOTAL_PARES = TOTAL_PUNTOS / 2;
  const W = 680;
  const H = 500;

  // Barajado real (Fisher-Yates) de los números 1..30
  const numsDesordenados = Array.from({ length: TOTAL_PUNTOS }, (_, i) => i + 1);
  for (let i = numsDesordenados.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [numsDesordenados[i], numsDesordenados[j]] = [numsDesordenados[j], numsDesordenados[i]];
  }

  // Generar 30 posiciones separadas (sin encimarse) dentro de todo el canvas grande
  const posiciones = [];
  const margen = 42;
  const distMin = 66;
  let intentos = 0;

  while (posiciones.length < TOTAL_PUNTOS && intentos < 8000) {
    intentos++;
    const x = margen + Math.random() * (W - margen * 2);
    const y = margen + Math.random() * (H - margen * 2);
    const choca = posiciones.some((p) => Math.hypot(x - p.x, y - p.y) < distMin);
    if (!choca) posiciones.push({ x, y });
  }

  // Respaldo en cuadrícula dispersa por si acaso algún navegador tarda
  if (posiciones.length < TOTAL_PUNTOS) {
    posiciones.length = 0;
    const cols = 6, rows = 5;
    const stepX = (W - margen * 2) / (cols - 1);
    const stepY = (H - margen * 2) / (rows - 1);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        posiciones.push({
          x: margen + c * stepX + (Math.random() * 14 - 7),
          y: margen + r * stepY + (Math.random() * 14 - 7)
        });
      }
    }
  }

  const pts = numsDesordenados.map((n, idx) => ({
    n,
    x: posiciones[idx].x,
    y: posiciones[idx].y
  }));

  const paresCompletos = new Set(); // guarda 1, 3, 5, ..., 29
  let parActivo = 1; // empieza en par 1-2
  let arrastrandoPar = false;
  let inicioArrastre = null;
  let punteroActual = null;
  let segundos = 120;

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div class="hud-fila">
        <span id="timerNum" class="timer-badge">⏱ 02:00</span>
        <strong id="estadoPar">Arrastra del ${parActivo} al ${parActivo + 1} · Pares: 0/${TOTAL_PARES}</strong>
      </div>
      <canvas id="canvasPuntos" width="${W}" height="${H}" class="media-pagina" style="background:#fff;cursor:grab;touch-action:none;max-width:680px;max-height:500px"></canvas>
      <button id="btnN3" class="btn-accion" type="button" disabled>Siguiente: 5 Llaves →</button>
      <div id="pierdeNum" class="pierde-box" style="display:none"></div>
    </div>
  `;

  const c = document.getElementById("canvasPuntos");
  const ctx = c.getContext("2d");
  const timerEl = document.getElementById("timerNum");
  const estadoEl = document.getElementById("estadoPar");

  const getPos = (e) => {
    const r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * c.width,
      y: ((e.clientY - r.top) / r.height) * c.height
    };
  };

  const buscarPunto = (x, y, radio = 26) => pts.find((p) => Math.hypot(x - p.x, y - p.y) <= radio) || null;

  const dibujarCorazonFondo = () => {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const t = (i / 140) * Math.PI * 2;
      const x = W / 2 + 16 * Math.pow(Math.sin(t), 3) * 18.5;
      const y = H / 2 + 18 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 13.8;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = "rgba(242, 132, 158, 0.14)";
    ctx.fill();
    ctx.strokeStyle = "rgba(217, 17, 36, 0.25)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  };

  const dibujar = () => {
    ctx.clearRect(0, 0, c.width, c.height);

    // Corazón grande decorativo de fondo
    dibujarCorazonFondo();

    // Pares ya unidos
    paresCompletos.forEach((base) => {
      const p1 = pts.find((p) => p.n === base);
      const p2 = pts.find((p) => p.n === base + 1);
      if (!p1 || !p2) return;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = "#d91124";
      ctx.lineWidth = 4;
      ctx.stroke();
    });

    // Línea temporal mientras se arrastra
    if (arrastrandoPar && inicioArrastre && punteroActual) {
      const pIni = pts.find((p) => p.n === inicioArrastre);
      if (pIni) {
        ctx.beginPath();
        ctx.moveTo(pIni.x, pIni.y);
        ctx.lineTo(punteroActual.x, punteroActual.y);
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 3.5;
        ctx.setLineDash([6, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // Círculos de números
    pts.forEach((p) => {
      const basePar = p.n % 2 === 1 ? p.n : p.n - 1;
      const hecho = paresCompletos.has(basePar);
      const activo = parActivo <= TOTAL_PUNTOS - 1 && (p.n === parActivo || p.n === parActivo + 1);
      const esInicio = inicioArrastre === p.n;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 17, 0, Math.PI * 2);
      ctx.fillStyle = esInicio ? "#22c55e" : hecho ? "#d91124" : activo ? "#ff9f1c" : "#f2849e";
      ctx.fill();
      ctx.lineWidth = esInicio || activo ? 3 : 1.5;
      ctx.strokeStyle = "#111";
      ctx.stroke();

      ctx.fillStyle = "#111";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.n, p.x, p.y);
    });

    const totalHechos = paresCompletos.size;
    if (totalHechos >= TOTAL_PARES) {
      estadoEl.textContent = `¡Completado! Pares: ${TOTAL_PARES}/${TOTAL_PARES}`;
      document.getElementById("btnN3").disabled = false;
      limpiarTimers();
    } else {
      estadoEl.textContent = `Arrastra del ${parActivo} al ${parActivo + 1} · Pares: ${totalHechos}/${TOTAL_PARES}`;
    }
  };

  const completarSiCoincide = (x, y) => {
    if (!arrastrandoPar || inicioArrastre === null) return;
    const pFin = buscarPunto(x, y, 28);
    const objetivo = inicioArrastre === parActivo ? parActivo + 1 : parActivo;
    if (pFin && pFin.n === objetivo) {
      paresCompletos.add(parActivo);
      parActivo += 2;
    }
    arrastrandoPar = false;
    inicioArrastre = null;
    punteroActual = null;
    dibujar();
  };

  c.addEventListener("pointerdown", (e) => {
    if (parActivo > TOTAL_PUNTOS - 1) return;
    e.preventDefault();
    c.setPointerCapture(e.pointerId);
    const pos = getPos(e);
    const tocado = buscarPunto(pos.x, pos.y, 28);
    if (tocado && (tocado.n === parActivo || tocado.n === parActivo + 1)) {
      arrastrandoPar = true;
      inicioArrastre = tocado.n;
      punteroActual = pos;
      dibujar();
    }
  });

  c.addEventListener("pointermove", (e) => {
    if (!arrastrandoPar) return;
    e.preventDefault();
    punteroActual = getPos(e);
    dibujar();
  });

  const terminarArrastre = (e) => {
    if (!arrastrandoPar) return;
    e.preventDefault();
    const pos = getPos(e);
    completarSiCoincide(pos.x, pos.y);
  };

  c.addEventListener("pointerup", terminarArrastre);
  c.addEventListener("pointercancel", () => {
    arrastrandoPar = false;
    inicioArrastre = null;
    punteroActual = null;
    dibujar();
  });

  const iniciar = () => {
    limpiarTimers();
    segundos = 120;
    timerId = setInterval(() => {
      if (paresCompletos.size >= TOTAL_PARES) return limpiarTimers();
      segundos--;
      timerEl.textContent = `⏱ ${String(Math.floor(segundos / 60)).padStart(2, "0")}:${String(segundos % 60).padStart(2, "0")}`;
      timerEl.classList.toggle("urgente", segundos <= 20);
      if (segundos <= 0) {
        limpiarTimers();
        crearBloquePierde("pierdeNum", () => {
          paresCompletos.clear();
          parActivo = 1;
          arrastrandoPar = false;
          inicioArrastre = null;
          punteroActual = null;
          dibujar();
          iniciar();
        }, null, "numeros");
      }
    }, 1000);
  };

  document.getElementById("btnN3").onclick = () => irAPagina(4);
  dibujar();
  iniciar();
}

// 5. NIVEL 3: 5 LLAVES CON LINTERNA (2 MIN + PANTALLA PIERDE)
function renderNivel3Llaves() {
  tituloEl.textContent = "Nivel 3: Buscar 5 Llaves";
  let segundos = 120;
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div class="hud-fila">
        <span id="timerLlaves" class="timer-badge">⏱ 02:00</span>
        <strong id="llavesCount">Llaves: ${estado.llavesEncontradas.size}/5</strong>
      </div>
      <div id="zonaLampara" style="position:relative;height:360px;border-radius:16px;overflow:hidden;background:url('${asset("Laberinto.jpeg")}') center/cover;cursor:none">
        <div id="oscuridad" style="position:absolute;inset:0;background:radial-gradient(circle 78px at 50% 50%, transparent 0%, rgba(0,0,0,0.96) 100%)"></div>
      </div>
      <button id="btnN4" class="btn-accion" type="button" style="margin-top:12px" ${estado.llavesEncontradas.size < 5 ? "disabled" : ""}>Siguiente: 4 Candados →</button>
      <div id="pierdeLlaves" class="pierde-box" style="display:none"></div>
    </div>
  `;
  const zona = document.getElementById("zonaLampara"), osc = document.getElementById("oscuridad"), timerEl = document.getElementById("timerLlaves");

  LLAVES_FIJAS.forEach((l) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn-accion";
    b.textContent = estado.llavesEncontradas.has(l.id) ? "✅" : "🗝️";
    b.style.cssText = `position:absolute;left:${l.x}%;top:${l.y}%;transform:translate(-50%,-50%);z-index:2`;
    b.onclick = () => {
      estado.llavesEncontradas.add(l.id); b.textContent = "✅";
      document.getElementById("llavesCount").textContent = `Llaves: ${estado.llavesEncontradas.size}/5`;
      if (estado.llavesEncontradas.size >= 5) { document.getElementById("btnN4").disabled = false; limpiarTimers(); }
    };
    zona.appendChild(b);
  });

  const luz = (cx, cy) => {
    const r = zona.getBoundingClientRect();
    osc.style.background = `radial-gradient(circle 78px at ${cx - r.left}px ${cy - r.top}px, transparent 0%, rgba(0,0,0,0.96) 100%)`;
  };
  zona.onmousemove = (e) => luz(e.clientX, e.clientY);
  zona.ontouchmove = (e) => { if (e.touches[0]) luz(e.touches[0].clientX, e.touches[0].clientY); };

  const iniciar = () => {
    limpiarTimers();
    segundos = 120;
    timerId = setInterval(() => {
      if (estado.llavesEncontradas.size >= 5) return limpiarTimers();
      segundos--;
      timerEl.textContent = `⏱ ${String(Math.floor(segundos / 60)).padStart(2, "0")}:${String(segundos % 60).padStart(2, "0")}`;
      timerEl.classList.toggle("urgente", segundos <= 20);
      if (segundos <= 0) {
        limpiarTimers();
        crearBloquePierde("pierdeLlaves", () => { estado.llavesEncontradas.clear(); renderNivel3Llaves(); }, null, "llaves");
      }
    }, 1000);
  };

  document.getElementById("btnN4").onclick = () => irAPagina(5);
  iniciar();
}

// 6. NIVEL 4: 4 CANDADOS
function renderNivel4Candados() {
  tituloEl.textContent = "Nivel 4: Los 4 Candados";
  const retos = [{ a: 14, b: 19 }, { a: 27, b: 35 }, { a: 48, b: 26 }, { a: 63, b: 37 }];
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p>Si fallas una suma, pierdes automáticamente.</p>
      <div class="candados-grid" id="candadosGrid"></div>
      <button id="btnN5" class="btn-accion" type="button" style="margin-top:14px" ${estado.candadosAbiertos.every(Boolean) ? "" : "disabled"}>Siguiente: Batalla de Pintura →</button>
      <div id="pierdeCandado" class="pierde-box" style="display:none"></div>
    </div>
  `;
  const grid = document.getElementById("candadosGrid");
  retos.forEach((r, i) => {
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
      if (Number(box.querySelector(`#sum-${i}`).value) === r.a + r.b) {
        estado.candadosAbiertos[i] = true; renderNivel4Candados();
      } else {
        crearBloquePierde("pierdeCandado", () => {
          estado.candadosAbiertos = [false, false, false, false];
          renderNivel4Candados();
        }, null, "candados");
      }
    };
  });
  document.getElementById("btnN5").onclick = () => irAPagina(6);
}

// 7. NIVEL 5: BATALLA DE PINTURA
function renderNivel5Pintura() {
  tituloEl.textContent = "Nivel 5: Batalla de Pintura";
  let hpA = 3, hpC = 3, ax = 300, ay = 310, cx = 300, cy = 50, dirC = 1, tiro = 0;
  const balas = [];
  const imgAlexa = new Image(); imgAlexa.src = asset("Alexa Disparo.jpeg");
  const imgChica = new Image(); imgChica.src = asset("Chica Disparo.jpeg");

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p id="hudBatalla">Alexa: ❤️❤️❤️ | Chica: 💜💜💜</p>
      <canvas id="arenaPintura" width="600" height="360" class="media-pagina" style="cursor:crosshair"></canvas>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button class="btn-accion" type="button" data-m="left">←</button>
        <button class="btn-accion" type="button" data-m="right">→</button>
        <button class="btn-accion" type="button" id="btnDisparo">🎨 Disparar</button>
      </div>
      <div id="pierdeBatalla" class="pierde-box" style="display:none"></div>
    </div>
  `;
  const c = document.getElementById("arenaPintura"), ctx = c.getContext("2d");
  const mover = (m) => {
    if (m === "left") ax = Math.max(40, ax - 24);
    if (m === "right") ax = Math.min(560, ax + 24);
  };
  document.querySelectorAll("[data-m]").forEach((b) => (b.onclick = () => mover(b.dataset.m)));
  const disparar = () => {
    const cols = ["#ff3b6b", "#ffd454", "#38e8ff", "#a78bfa"];
    balas.push({ x: ax, y: ay - 28, vy: -7, color: cols[balas.length % cols.length], deAlexa: true });
  };
  document.getElementById("btnDisparo").onclick = disparar;
  c.onclick = disparar;

  const loop = setInterval(() => {
    if (paginaActual !== 6 || hpA <= 0 || hpC <= 0) return clearInterval(loop);
    cx += dirC * 3.8;
    if (cx < 60 || cx > 540) dirC *= -1;
    if (++tiro % 55 === 0) balas.push({ x: cx, y: cy + 28, vy: 5.4, color: "#ff5c8a", deAlexa: false });

    ctx.clearRect(0, 0, c.width, c.height);
    if (imgChica.complete && imgChica.naturalWidth) ctx.drawImage(imgChica, cx - 28, cy - 28, 56, 56);
    else { ctx.fillStyle = "#9b5de5"; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill(); }

    if (imgAlexa.complete && imgAlexa.naturalWidth) ctx.drawImage(imgAlexa, ax - 28, ay - 28, 56, 56);
    else { ctx.fillStyle = "#ff4d6d"; ctx.beginPath(); ctx.arc(ax, ay, 22, 0, Math.PI * 2); ctx.fill(); }

    for (let i = balas.length - 1; i >= 0; i--) {
      const b = balas[i]; b.y += b.vy;
      ctx.fillStyle = b.color; ctx.beginPath(); ctx.arc(b.x, b.y, 7, 0, Math.PI * 2); ctx.fill();
      if (b.deAlexa && Math.hypot(b.x - cx, b.y - cy) < 30) { hpC--; balas.splice(i, 1); }
      else if (!b.deAlexa && Math.hypot(b.x - ax, b.y - ay) < 30) { hpA--; balas.splice(i, 1); }
      else if (b.y < -20 || b.y > c.height + 20) balas.splice(i, 1);
    }

    document.getElementById("hudBatalla").textContent = `Alexa: ${"❤️".repeat(Math.max(0, hpA))} | Chica: ${"💜".repeat(Math.max(0, hpC))}`;
    if (hpA <= 0) {
      clearInterval(loop);
      crearBloquePierde("pierdeBatalla", () => irAPagina(5), null, "batalla");
    } else if (hpC <= 0) {
      clearInterval(loop);
      irAPagina(7);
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
  contenedor.innerHTML = `<div class="panel-pagina"><video class="media-pagina" src="${asset("VideoJuntos.mp4")}" controls autoplay loop playsinline></video><button class="btn-accion" onclick="irAPagina(11)">Resolver Rompecabezas (32 partes) →</button></div>`;
}

// 12. ROMPECABEZAS DE 32 PARTES
function renderRompecabezas32() {
  tituloEl.textContent = "Rompecabezas de 32 Partes";
  const cols = 8, rows = 4, total = cols * rows;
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
