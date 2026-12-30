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
let cuentaCineId = null;

const contenedor = document.getElementById("pagina-contenedor");
const escenarioFinal = document.getElementById("escenario-final");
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
  rompecabezasListo: false
};

function limpiarTimers() {
  if (timerId) { clearInterval(timerId); timerId = null; }
  if (cuentaCineId) { clearInterval(cuentaCineId); cuentaCineId = null; }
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
    renderCinematica,
    renderEntradaLaberinto,
    renderNivel1Sopa,
    renderNivel2Numeros,
    renderNivel3Llaves,
    renderNivel4Candados,
    renderNivel5Pintura,
    renderDesatando,
    renderEscapando,
    renderFelices,
    renderVideoJuntos,
    renderRompecabezas32
  ];
  vistas[paginaActual]();
}

function crearBloquePierde(_idContenedor, onNo, onSi) {
  limpiarTimers();
  tituloEl.textContent = "¡Perdiste!";
  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div id="pierdePantalla" class="pierde-box" style="margin-top:0">
        <img class="media-pagina" src="${asset("FOTO PIERDE.jpeg")}" alt="FOTO PIERDE" />
        <h3>¿Estás segura que quieres que besen a Antony?</h3>
        <div style="display:flex;gap:12px;justify-content:center;margin-top:12px;flex-wrap:wrap">
          <button id="btnNo" class="btn-accion" type="button">NO (Repetir nivel)</button>
          <button id="btnSi" class="btn-accion" type="button">SI</button>
        </div>
      </div>
    </div>
  `;
  document.getElementById("btnNo").onclick = onNo;
  document.getElementById("btnSi").onclick = () => {
    tituloEl.textContent = "Que tristeza...";
    contenedor.innerHTML = `
      <div class="panel-pagina">
        <div id="finalTriste" class="triste-grid" style="margin-top:0">
          <div>
            <p style="margin-bottom:6px">ANTONY TRISTE</p>
            <img class="media-pagina" src="${asset("ANTONY TRISTE.jpeg")}" alt="ANTONY TRISTE" />
          </div>
          <div>
            <p style="margin-bottom:6px">ALEXA TRISTE</p>
            <img class="media-pagina" src="${asset("ALEXA TRISTE.jpeg")}" alt="ALEXA TRISTE" />
          </div>
        </div>
        <button id="btnRepetirTriste" class="btn-accion" type="button" style="margin-top:14px">Repetir nivel</button>
      </div>
    `;
    document.getElementById("btnRepetirTriste").onclick = onNo;
    if (onSi) onSi();
  };
}

// 1. CINEMÁTICA (5 segundos en llevar dentro.jpeg antes de entrar al laberinto)
function renderCinematica() {
  tituloEl.textContent = "Historia del Secuestro";
  const escenas = [
    { img: "Caminando.jpeg", texto: "Íbamos caminando tranquilos..." },
    { img: "Camioneta.jpeg", texto: "Cuando se acercó una camioneta..." },
    { img: "Secuestrado.jpeg", texto: "Me agarran 2 hombres y me suben..." },
    { img: "Al Rescate.jpeg", texto: "Persigues la camioneta para rescatarme..." },
    { img: "Escondida.jpeg", texto: "Sigues la camioneta y llegas a la casa..." },
    { img: "Celosa.jpeg", texto: "La chica intenta besarme y sales tú celosa..." },
    { img: "llevar dentro.jpeg", texto: "La chica se burla y me mete dentro de la casa... ¡entramos al laberinto!", entrarLaberinto: true }
  ];
  let idx = 0;

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <p id="cineTexto">${escenas[0].texto}</p>
      <p id="cineCuenta" style="margin-top:6px;font-weight:700;color:#ffd454"></p>
      <img id="cineImg" class="media-pagina" src="${asset(escenas[0].img)}" alt="Cinemática" />
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button id="btnEscena" class="btn-accion" type="button">Siguiente foto</button>
      </div>
    </div>
  `;

  const btnEscena = document.getElementById("btnEscena");
  const cuentaEl = document.getElementById("cineCuenta");

  btnEscena.onclick = () => {
    idx++;
    if (idx >= escenas.length) {
      irAPagina(1);
      return;
    }
    const esc = escenas[idx];
    document.getElementById("cineImg").src = asset(esc.img);
    document.getElementById("cineTexto").textContent = esc.texto;
    if (esc.entrarLaberinto) {
      btnEscena.disabled = true;
      let rest = 5;
      cuentaEl.textContent = `Entrando al laberinto en ${rest}s...`;
      cuentaCineId = setInterval(() => {
        rest--;
        if (rest > 0) cuentaEl.textContent = `Entrando al laberinto en ${rest}s...`;
        else { clearInterval(cuentaCineId); cuentaCineId = null; irAPagina(1); }
      }, 1000);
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

// 3. NIVEL 1: SOPA DE LETRAS (TÁCTIL + MOUSE ARRASTRABLE + COLORES)
function renderNivel1Sopa() {
  tituloEl.textContent = "Nivel 1: Sopa de Letras";
  const filas = [
    "CARIÑOPAASFCRI", "AMIVIDAFASRDDRR", "ÑOMNEEZTZERDGF", "TRBDWEEDEIEDCN",
    "VGGSDDSRZTZSZP", "KAURNY ESREFTNI", "NWROPUSZVAXLAC", "AERDYRCXFMADEN",
    "ÑQDFOEUFGOSFHI", "FHOJBDCFHZZHC",  "PAPRENHDAZILEF", "ADMASEATRGHXT",
    "PACDORRARSDYXR", "ISLKJPUSAXFDTG", "ANENAAAACSABEB"
  ].map((r) => r.replace(/\s+/g, "").padEnd(15, "A").slice(0, 15));

  const palabras16 = [
    { label: "CARIÑO",   color: "#ff6b6b" }, { label: "AMOR",     color: "#4ade80" },
    { label: "PAPI",     color: "#38bdf8" }, { label: "PAZ",      color: "#facc15" },
    { label: "NENA",     color: "#f472b6" }, { label: "FELIZ",    color: "#a78bfa" },
    { label: "TE AMO",   color: "#fb923c" }, { label: "CARRO",    color: "#2dd4bf" },
    { label: "ESCUCHAR", color: "#fde047" }, { label: "APRENDER", color: "#60a5fa" },
    { label: "CREER",    color: "#c084fc" }, { label: "CARIÑO 2", color: "#f87171" },
    { label: "PICNIC",   color: "#34d399" }, { label: "BEBE",     color: "#f9a8d4" },
    { label: "BESO",     color: "#fb7185" }, { label: "MI VIDA",  color: "#a3e635" }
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
        <span id="progresoSopa">Encontradas: ${estado.sopaEncontradas.size}/16</span>
      </div>
      <div class="sopa-layout">
        <div class="sopa-grid" id="sopaGrid"></div>
        <div>
          <ul class="lista-palabras" id="listaPalabras"></ul>
          <button id="btnN2" class="btn-accion" type="button" style="margin-top:12px;width:100%" ${estado.sopaEncontradas.size < 16 ? "disabled" : ""}>Siguiente: Números →</button>
        </div>
      </div>
      <div id="pierdeSopa" class="pierde-box" style="display:none"></div>
    </div>
  `;

  const gridEl = document.getElementById("sopaGrid");
  const listaEl = document.getElementById("listaPalabras");
  const timerEl = document.getElementById("timerSopa");

  const pintarLista = () => {
    listaEl.innerHTML = palabras16.map((p) => {
      const k = norm(p.label);
      const done = estado.sopaEncontradas.has(k);
      return `<li class="${done ? "done" : ""}" ${done ? `style="--word-color:${p.color}"` : ""}>${p.label}</li>`;
    }).join("");
    document.getElementById("progresoSopa").textContent = `Encontradas: ${estado.sopaEncontradas.size}/16`;
    document.getElementById("btnN2").disabled = estado.sopaEncontradas.size < 16;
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
    const match = palabras16.find((p) => !estado.sopaEncontradas.has(norm(p.label)) && (norm(p.label) === a || norm(p.label) === b));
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
    if (estado.sopaEncontradas.size >= 16) limpiarTimers();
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
    bloqueado = false;
    renderNivel1Sopa();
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
      if (estado.sopaEncontradas.size >= 16) return limpiarTimers();
      segundos--;
      pintar();
      if (segundos <= 0) {
        limpiarTimers();
        bloqueado = true;
        limpiarSel();
        crearBloquePierde("pierdeSopa", reiniciarSopa);
      }
    }, 1000);
  };

  document.getElementById("btnN2").onclick = () => irAPagina(3);
  pintarLista();
  iniciarTimer();
}

// 4. NIVEL 2: CONECTAR NÚMEROS (2 MIN + FOTO PIERDE)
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
  let actual = estado.puntosConectados, segundos = 120;

  contenedor.innerHTML = `
    <div class="panel-pagina">
      <div class="hud-fila"><span id="timerNum" class="timer-badge">⏱ 02:00</span></div>
      <canvas id="canvasPuntos" width="500" height="440" class="media-pagina" style="background:#fff;cursor:pointer"></canvas>
      <button id="btnN3" class="btn-accion" type="button" ${actual < 28 ? "disabled" : ""}>Siguiente: 5 Llaves →</button>
      <div id="pierdeNum" class="pierde-box" style="display:none"></div>
    </div>
  `;
  const c = document.getElementById("canvasPuntos"), ctx = c.getContext("2d"), timerEl = document.getElementById("timerNum");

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
    const x = ((e.clientX - r.left) / r.width) * c.width, y = ((e.clientY - r.top) / r.height) * c.height;
    if (pts[actual] && Math.hypot(x - pts[actual].x, y - pts[actual].y) <= 22) {
      actual++; estado.puntosConectados = actual; dibujar();
      if (actual >= 28) limpiarTimers();
    }
  };

  const iniciar = () => {
    limpiarTimers();
    segundos = 120;
    timerId = setInterval(() => {
      if (actual >= 28) return limpiarTimers();
      segundos--;
      timerEl.textContent = `⏱ ${String(Math.floor(segundos / 60)).padStart(2, "0")}:${String(segundos % 60).padStart(2, "0")}`;
      timerEl.classList.toggle("urgente", segundos <= 20);
      if (segundos <= 0) {
        limpiarTimers();
        crearBloquePierde("pierdeNum", () => { estado.puntosConectados = 0; renderNivel2Numeros(); });
      }
    }, 1000);
  };

  document.getElementById("btnN3").onclick = () => irAPagina(4);
  dibujar(); iniciar();
}

// 5. NIVEL 3: 5 LLAVES CON LINTERNA (2 MIN + FOTO PIERDE)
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
        });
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
    if (hpA <= 0) { clearInterval(loop); crearBloquePierde("pierdeBatalla", () => irAPagina(5)); }
    else if (hpC <= 0) { clearInterval(loop); irAPagina(7); }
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
