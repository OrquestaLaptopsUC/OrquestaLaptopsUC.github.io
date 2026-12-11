/* ============================================================
   EMERGENCIA DE FASE · la voz solista del director
   Orquesta de Laptops UC (OLUC) · IEE2003

   Un sonido propio del director, que sale por SU laptop (la salida de audio
   del computador) y no pasa por el enjambre ni por la red. Lo tocan las mismas
   manos que ya mueven el imán, el caos, κ y el nivel: es un hilo continuo por
   encima de las siete etapas.

   Es un enjambre mínimo: cinco osciladores alrededor de una misma altura.

     MANO IZQUIERDA  a los lados → la altura (110 a 880 Hz; izquierda grave,
                                   como los agentes del mapeo directo). Con la
                                   mano abajo, la altura se queda donde estaba.
                     su altura   → el brillo (abre el filtro)
     MANO DERECHA    su altura   → el volumen de la voz (abajo = silencio)
                     adelante/atrás (κ) → cuánto se juntan los cinco: adelante,
                                   unísono; atrás, se abren en un racimo que bate
                     a los lados → a la derecha (caos) cada uno tiembla por su
                                   cuenta; a la izquierda (orden) se aquietan

   Sin Gametrak (ni "probar con el mouse") no suena.
   ============================================================ */
(function (raiz) {
"use strict";
const N = 5, F_MIN = 110, OCTAVAS = 3, CLAVE = "oluc.enjambresC.solista";
const dbLin = db => Math.pow(10, db / 20);
const acotar = (v, a, b) => Math.max(a, Math.min(b, v));

function Solista() {
  this.ctx = null;
  this.activa = true;              /* el interruptor */
  this.nivelDb = -12;
  try { const g = JSON.parse(localStorage.getItem(CLAVE) || "null"); if (g) { if (typeof g.activa === "boolean") this.activa = g.activa; if (isFinite(g.nivelDb)) this.nivelDb = acotar(+g.nivelDb, -40, 0); } } catch (e) { }
  this.f = 220;                    /* la altura; se queda donde la dejó la mano izquierda */
  this.jit = new Array(N).fill(0); this.tJit = 0;
  this.estado = { f: 220, a: 0, abre: 0, sonando: false };
}
const S = Solista.prototype;
S.guardar = function () { try { localStorage.setItem(CLAVE, JSON.stringify({ activa: this.activa, nivelDb: this.nivelDb })); } catch (e) { } };
S.corriendo = function () { return !!this.ctx && this.ctx.state === "running"; };

/* Arma la cadena y arranca el audio (en un navegador hace falta un clic o una tecla antes). */
S.iniciar = function () {
  if (this.ctx) return this.ctx.state === "running" ? Promise.resolve() : this.ctx.resume();
  const AC = raiz.AudioContext || raiz.webkitAudioContext;
  if (!AC) return Promise.resolve();
  const ctx = this.ctx = new AC({ latencyHint: "interactive" });
  this.salida = ctx.createGain(); this.salida.gain.value = 0;
  this.filtro = ctx.createBiquadFilter(); this.filtro.type = "lowpass"; this.filtro.frequency.value = 400; this.filtro.Q.value = 0.8;
  this.comp = ctx.createDynamicsCompressor();
  this.comp.threshold.value = -12; this.comp.ratio.value = 8; this.comp.knee.value = 10; this.comp.attack.value = 0.005; this.comp.release.value = 0.2;
  this.analizador = ctx.createAnalyser(); this.analizador.fftSize = 1024;
  this.filtro.connect(this.salida); this.salida.connect(this.comp); this.comp.connect(ctx.destination); this.comp.connect(this.analizador);
  this.osc = [];
  for (let i = 0; i < N; i++) {
    const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = this.f;
    const g = ctx.createGain(); g.gain.value = 0.2;
    o.connect(g);
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = (i - (N - 1) / 2) / ((N - 1) / 2) * 0.6; g.connect(p); p.connect(this.filtro); }
    else g.connect(this.filtro);
    o.start();
    this.osc.push(o);
  }
  return ctx.resume();
};

/* Una vez por cuadro de pantalla, después de gt.tick(). */
S.tick = function (gt, tMs) {
  const hay = (!!gt.sim || gt.conectado()) && gt.cfg.activo && !gt.aprendiendo;
  const iz = gt.manos.izq, de = gt.manos.der;
  const alto = m => m.activa ? acotar((m.ext - 0.05) / 0.95, 0, 1) : 0;
  if (hay && iz.activa) this.f = F_MIN * Math.pow(2, OCTAVAS * (acotar(iz.x, -1, 1) + 1) / 2);
  const dx = hay && de.activa ? (Math.abs(de.x) < 0.12 ? 0 : (de.x - Math.sign(de.x) * 0.12) / 0.88) : 0;
  const caos = Math.max(0, dx), orden = Math.max(0, -dx);
  const kappa = hay && de.activa ? acotar((de.y + 1) / 2, 0, 1) : 1;
  /* cuánto se abren los cinco, en cents por paso: κ los junta, el orden los aquieta, el caos los separa */
  const abre = 2 + 30 * (1 - kappa) * (1 - 0.7 * orden) + 25 * caos;
  if (tMs - this.tJit > 110) {                       /* con caos, cada uno tiembla por su cuenta */
    this.tJit = tMs;
    for (let i = 0; i < N; i++) this.jit[i] = this.jit[i] * 0.8 + (Math.random() - 0.5) * 70 * caos;
  }
  const a = this.activa && hay ? Math.pow(alto(de), 1.5) * dbLin(this.nivelDb) : 0;
  this.estado = { f: this.f, a, abre, sonando: a > 0.001 && this.corriendo() };
  if (!this.corriendo()) return;
  const t = this.ctx.currentTime;
  for (let i = 0; i < N; i++) {
    const cents = (i - (N - 1) / 2) * abre + this.jit[i];
    this.osc[i].frequency.setTargetAtTime(this.f * Math.pow(2, cents / 1200), t, 0.06);
  }
  this.filtro.frequency.setTargetAtTime(acotar(this.f * (1.5 + 14 * (hay ? alto(iz) : 0)), 200, 9000), t, 0.08);
  this.salida.gain.setTargetAtTime(a, t, 0.08);
};

/* nivel de salida (pico, 0…1), para comprobar que suena */
S.pico = function () {
  if (!this.corriendo()) return 0;
  const b = this._buf || (this._buf = new Float32Array(this.analizador.fftSize));
  this.analizador.getFloatTimeDomainData(b);
  let m = 0; for (let i = 0; i < b.length; i++) { const v = Math.abs(b[i]); if (v > m) m = v; }
  return m;
};

raiz.Enjambres = Object.assign(raiz.Enjambres || {}, { Solista });
})(typeof self !== "undefined" ? self : globalThis);
