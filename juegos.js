/* ================= Juegos educativos de Chemipad ================= */
const COMPAS = {
  vera:  { nombre: 'Vera',  intel: 'Lingüística',        color: '#E4572E', img: 'img/vera.jpg',  super: 'Superpoder: las palabras' },
  numi:  { nombre: 'Numi',  intel: 'Lógico-matemática',   color: '#2E6FDB', img: 'img/numi.jpg',  super: 'Superpoder: los números' },
  cromi: { nombre: 'Cromi', intel: 'Visual-espacial',    color: '#9B5DE5', img: 'img/cromi.jpg', super: 'Superpoder: las imágenes' },
  lira:  { nombre: 'Lira',  intel: 'Musical',            color: '#E8A100', img: 'img/lira.jpg',  super: 'Superpoder: la música' },
  brini: { nombre: 'Brini', intel: 'Corporal',           color: '#7FB800', img: 'img/brini.jpg', super: 'Superpoder: el movimiento' },
  ami:   { nombre: 'Ami',   intel: 'Interpersonal',      color: '#EF7AA0', img: 'img/ami.jpg',   super: 'Superpoder: la amistad' },
  inti:  { nombre: 'Inti',  intel: 'Intrapersonal',      color: '#7B7FD4', img: 'img/inti.jpg',  super: 'Superpoder: conocerte' },
  nati:  { nombre: 'Nati',  intel: 'Naturalista',        color: '#2E9E5B', img: 'img/nati.jpg',  super: 'Superpoder: la naturaleza' },
  coni:  { nombre: 'Coni',  intel: 'Pensamiento en red', color: '#12B5A5', img: 'img/coni.jpg',  super: 'Superpoder: conectar ideas' }
};
const ORDEN_COMPAS = ['vera', 'numi', 'cromi', 'lira', 'brini', 'ami', 'inti', 'nati', 'coni'];

const Juegos = {
  lista: [],
  _timers: [], _activo: null,
  registrar(def){ this.lista.push(def); },
  after(ms, fn){ const id = setTimeout(fn, ms); this._timers.push(id); return id; },
  every(ms, fn){ const id = setInterval(fn, ms); this._timers.push(id); return id; },
  limpiar(){ this._timers.forEach(id => { clearTimeout(id); clearInterval(id); }); this._timers = []; },
  alCerrar(){ this.limpiar(); this._activo = null; },
  nota(freq, dur){
    if(!CP.sonidoOn) return;
    try{
      CP._ac = CP._ac || new (window.AudioContext || window.webkitAudioContext)();
      const ac = CP._ac, t = ac.currentTime;
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'triangle'; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.35));
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + (dur || 0.35) + 0.05);
    }catch(e){}
  },
  abrir(id){
    const def = this.lista.find(j => j.id === id); if(!def) return;
    const c = COMPAS[def.compa];
    this.limpiar(); this._activo = def;
    CP.abrirJuego(def.titulo + ' · con ' + c.nombre, c.img, c.color);
    const cuerpo = CP.$('#juego-cuerpo');
    cuerpo.innerHTML = '';
    def.jugar(cuerpo, def);
    CP.sonido('click');
  },
  otraVez(){ if(this._activo) this.abrir(this._activo.id); },
  /* Pantalla final común */
  fin(cont, estrellas, mensaje){
    CP.sumarEstrellas(estrellas);
    cont.innerHTML = '<div class="mensaje-final"><div class="trofeo">🏆</div>' +
      '<div style="font-size:44px; letter-spacing:6px;">' + '⭐'.repeat(estrellas) + '☆'.repeat(3 - estrellas) + '</div>' +
      '<h3>' + mensaje + '</h3><p>Ganaste ' + estrellas + ' estrella' + (estrellas === 1 ? '' : 's') + ' para tu colección.</p>' +
      '<button class="btn-grande" onclick="Juegos.otraVez()">🔁 Jugar otra vez</button>' +
      '<button class="btn-grande azul" onclick="CP.cerrarJuego()">🏠 Volver a Chemipad</button></div>';
  },
  /* Motor de preguntas y respuestas */
  quiz(cont, rondas, alTerminar){
    let i = 0, aciertos = 0;
    const total = rondas.length;
    const pinta = () => {
      if(i >= total){
        const est = aciertos === total ? 3 : aciertos >= Math.ceil(total * 0.7) ? 2 : 1;
        if(alTerminar) alTerminar(aciertos, total);
        Juegos.fin(cont, est, aciertos === total ? '¡Perfecto, lo lograste todo!' : '¡Muy bien, terminaste!');
        return;
      }
      const r = rondas[i];
      cont.innerHTML =
        '<div class="marcador"><span class="dato">Ronda ' + (i + 1) + ' de ' + total + '</span><span class="dato">⭐ ' + aciertos + '</span></div>' +
        (r.escena ? '<div class="escena">' + r.escena + '</div>' : '') +
        '<p class="enunciado">' + r.enunciado + '</p>' +
        (r.pista ? '<p class="pista">' + r.pista + '</p>' : '') +
        '<div class="opciones' + (r.columnas ? ' cols' : '') + '">' +
        r.opciones.map((o, k) => '<button class="opcion" data-k="' + k + '">' + o.html + '</button>').join('') + '</div>' +
        '<p class="pista" id="quiz-msg"></p>';
      cont.querySelectorAll('.opcion').forEach(b => b.addEventListener('click', () => {
        const o = r.opciones[parseInt(b.dataset.k, 10)];
        if(o.ok){
          b.classList.add('bien'); aciertos++; CP.sonido('bien');
          cont.querySelector('#quiz-msg').textContent = o.msg || '¡Eso es! 🎉';
          cont.querySelectorAll('.opcion').forEach(x => x.disabled = true);
          Juegos.after(950, () => { i++; pinta(); });
        } else {
          b.classList.add('mal'); CP.sonido('mal'); b.disabled = true;
          cont.querySelector('#quiz-msg').textContent = o.msg || 'Casi… inténtalo otra vez 💪';
        }
      }));
    };
    pinta();
  },
  pintarGrupos(){
    const zona = CP.$('#grupos-juegos'); if(!zona) return;
    zona.innerHTML = ORDEN_COMPAS.map(k => {
      const c = COMPAS[k];
      const juegos = this.lista.filter(j => j.compa === k);
      if(!juegos.length) return '';
      return '<section class="grupo" style="--gc:' + c.color + '">' +
        '<div class="cab-g"><img src="' + c.img + '" alt="' + c.nombre + '"><div><b>' + c.nombre + '</b><span>Inteligencia ' + c.intel.toLowerCase() + '</span></div><span class="super">' + c.super + '</span></div>' +
        '<div class="rejilla">' + juegos.map(j =>
          '<button class="tarjeta" style="--sombra:' + c.color + '55" onclick="Juegos.abrir(\'' + j.id + '\')">' +
          '<div class="arte" style="background:' + c.color + '22;">' + (j.img ? '<img src="img/' + j.img + '" alt="">' : j.icono) + '</div>' +
          '<b>' + j.titulo + '</b><span>' + j.desc + '</span></button>').join('') + '</div></section>';
    }).join('');
  }
};

/* ================= VERA · Lingüística ================= */
const PALABRAS = [
  { w: 'GATO', e: '🐱' }, { w: 'CASA', e: '🏠' }, { w: 'SOL', e: '☀️' }, { w: 'LUNA', e: '🌙' },
  { w: 'PERRO', e: '🐶' }, { w: 'FLOR', e: '🌸' }, { w: 'LIBRO', e: '📖' }, { w: 'TREN', e: '🚂' },
  { w: 'PELOTA', e: '⚽' }, { w: 'QUESO', e: '🧀' }, { w: 'LEÓN', e: '🦁' }, { w: 'MANZANA', e: '🍎' }
];
Juegos.registrar({ id: 'completa-palabra', compa: 'vera', icono: '🔤', img: 'sprites/vera-02.jpg', titulo: 'Completa la palabra', desc: 'Descubre la letra que falta',
  jugar(cont){
    const letras = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
    const rondas = CP.mezclar(PALABRAS).slice(0, 6).map(p => {
      const pos = Math.floor(Math.random() * p.w.length);
      const falta = p.w[pos];
      const malas = CP.mezclar(letras.split('').filter(l => l !== falta && !p.w.includes(l))).slice(0, 2);
      const mostrada = p.w.split('').map((l, i) => i === pos ? '🟦' : l).join(' ');
      return { escena: p.e, enunciado: mostrada, pista: '¿Qué letra falta para formar la palabra?',
        opciones: CP.mezclar([falta, ...malas].map(l => ({ html: l, ok: l === falta }))) };
    });
    Juegos.quiz(cont, rondas);
  }});
Juegos.registrar({ id: 'ordena-letras', compa: 'vera', icono: '🧩', img: 'sprites/vera-09.jpg', titulo: 'Ordena las letras', desc: 'Toca las letras en orden y forma la palabra',
  jugar(cont){
    const banco = CP.mezclar(PALABRAS.filter(p => p.w.length >= 4 && p.w.length <= 6)).slice(0, 4);
    let idx = 0, aciertos = 0;
    const pinta = () => {
      if(idx >= banco.length){ Juegos.fin(cont, aciertos === banco.length ? 3 : aciertos >= 3 ? 2 : 1, '¡Formaste todas las palabras!'); return; }
      const p = banco[idx];
      const fichas = CP.mezclar(p.w.split('').map((l, i) => ({ l, i })));
      let formada = '';
      cont.innerHTML = '<div class="marcador"><span class="dato">Palabra ' + (idx + 1) + ' de ' + banco.length + '</span><span class="dato">⭐ ' + aciertos + '</span></div>' +
        '<div class="escena">' + p.e + '</div>' +
        '<p class="enunciado" id="ol-formada" style="letter-spacing:8px; min-height:44px;">' + '· '.repeat(p.w.length) + '</p>' +
        '<p class="pista">Toca las letras en el orden correcto</p>' +
        '<div class="opciones cols" id="ol-fichas">' + fichas.map((f, k) => '<button class="opcion" data-k="' + k + '">' + f.l + '</button>').join('') + '</div>' +
        '<button class="btn-grande azul" id="ol-borrar">⌫ Borrar</button>';
      const usadas = new Set();
      const refresca = () => { cont.querySelector('#ol-formada').textContent = (formada.split('').join(' ') + ' ' + '· '.repeat(p.w.length - formada.length)).trim(); };
      cont.querySelectorAll('#ol-fichas .opcion').forEach(b => b.addEventListener('click', () => {
        const f = fichas[parseInt(b.dataset.k, 10)];
        if(usadas.has(f.i)) return;
        if(f.l === p.w[formada.length]){
          usadas.add(f.i); formada += f.l; b.disabled = true; b.classList.add('bien'); CP.sonido('click'); refresca();
          if(formada === p.w){ aciertos++; CP.sonido('bien'); CP.toast('¡' + p.w + '! 🎉'); Juegos.after(1000, () => { idx++; pinta(); }); }
        } else { b.classList.add('mal'); CP.sonido('mal'); setTimeout(() => b.classList.remove('mal'), 300); }
      }));
      cont.querySelector('#ol-borrar').addEventListener('click', () => {
        formada = ''; usadas.clear();
        cont.querySelectorAll('#ol-fichas .opcion').forEach(x => { x.disabled = false; x.classList.remove('bien'); });
        refresca();
      });
      refresca();
    };
    pinta();
  }});
Juegos.registrar({ id: 'palabra-escondida', compa: 'vera', icono: '🕵️', img: 'sprites/vera-11.jpg', titulo: 'La palabra escondida', desc: 'Lee la pista y adivina la palabra',
  jugar(cont){
    const defs = [
      { d: 'Animal que ladra y es el mejor amigo de las personas', r: 'El perro', x: ['El gato', 'La vaca'], e: '🐶' },
      { d: 'Lo usas para escribir y dibujar en tu cuaderno', r: 'El lápiz', x: ['La regla', 'El borrador'], e: '✏️' },
      { d: 'Brilla en el cielo durante el día y nos calienta', r: 'El Sol', x: ['La Luna', 'La nube'], e: '☀️' },
      { d: 'Cae del cielo cuando llueve y moja todo', r: 'El agua', x: ['La arena', 'El humo'], e: '🌧️' },
      { d: 'Tiene hojas, tronco y da sombra en el parque', r: 'El árbol', x: ['La piedra', 'La banca'], e: '🌳' },
      { d: 'Lo abres para leer cuentos e historias', r: 'El libro', x: ['La mochila', 'La puerta'], e: '📖' },
      { d: 'Vuela, tiene alas y canta en las mañanas', r: 'El pájaro', x: ['El pez', 'La rana'], e: '🐦' },
      { d: 'Vehículo con dos ruedas que pedaleas', r: 'La bicicleta', x: ['El coche', 'El tren'], e: '🚲' }
    ];
    const rondas = CP.mezclar(defs).slice(0, 6).map(x => ({
      escena: x.e, enunciado: '¿Qué es? ' + x.d, opciones: CP.mezclar([{ html: x.r, ok: true }, ...x.x.map(t => ({ html: t, ok: false }))])
    }));
    Juegos.quiz(cont, rondas);
  }});

/* ================= NUMI · Lógico-matemática ================= */
Juegos.registrar({ id: 'sumas-restas', compa: 'numi', icono: '➕', img: 'sprites/numi-11.jpg', titulo: 'Sumas y restas', desc: 'Resuelve la operación correcta',
  jugar(cont){
    const rondas = [];
    for(let i = 0; i < 8; i++){
      const op = nuevaOperacion();
      rondas.push({ enunciado: op.texto, pista: 'Piensa con calma, tú puedes', columnas: true,
        opciones: op.opciones.map(v => ({ html: String(v), ok: v === op.correcta })) });
    }
    Juegos.quiz(cont, rondas);
  }});
Juegos.registrar({ id: 'que-sigue', compa: 'numi', icono: '🔢', img: 'sprites/numi-07.jpg', titulo: '¿Qué número sigue?', desc: 'Descubre el patrón de la serie',
  jugar(cont){
    const gen = () => {
      const tipo = CP.alAzar(['+', '+', '-', '×2', '+10']);
      let ini, paso;
      if(tipo === '+'){ paso = CP.alAzar([2, 3, 4, 5, 6, 7, 8, 9]); ini = Math.floor(Math.random() * 10) + 1; }
      else if(tipo === '-'){ paso = -CP.alAzar([2, 3, 4, 5]); ini = 40 + Math.floor(Math.random() * 40); }
      else if(tipo === '+10'){ paso = 10; ini = Math.floor(Math.random() * 9) + 1; }
      else { paso = 0; ini = CP.alAzar([1, 2, 3]); }
      const serie = []; let v = ini;
      for(let k = 0; k < 4; k++){ serie.push(v); v = tipo === '×2' ? v * 2 : v + paso; }
      const sig = tipo === '×2' ? v : v;
      const ops = new Set([sig]);
      while(ops.size < 3){ const d = sig + CP.alAzar([-paso || -2, -2, -1, 1, 2, paso || 3, 5]); if(d >= 0 && d !== sig) ops.add(d); }
      return { enunciado: serie.join('  ·  ') + '  ·  ¿?', pista: tipo === '×2' ? 'Cada número se multiplica por 2' : 'Fíjate cuánto cambia de uno a otro',
        columnas: true, opciones: CP.mezclar([...ops].map(n => ({ html: String(n), ok: n === sig }))) };
    };
    Juegos.quiz(cont, Array.from({ length: 6 }, gen));
  }});
Juegos.registrar({ id: 'cual-mayor', compa: 'numi', icono: '⚖️', img: 'sprites/numi-10.jpg', titulo: '¿Cuál es mayor?', desc: 'Toca el número más grande',
  jugar(cont){
    const rondas = [];
    for(let i = 0; i < 8; i++){
      let a = Math.floor(Math.random() * 90) + 5, b = Math.floor(Math.random() * 90) + 5;
      if(a === b) b += 7;
      const conOp = i >= 5;
      const ta = conOp ? (Math.floor(a / 2) + ' + ' + Math.ceil(a / 2)) : String(a);
      rondas.push({ enunciado: '¿Cuál vale más?', pista: conOp ? 'Uno es una suma disfrazada…' : 'Compara los dos números', columnas: true,
        opciones: CP.mezclar([{ html: ta, ok: a > b }, { html: String(b), ok: b > a }]) });
    }
    Juegos.quiz(cont, rondas);
  }});

/* ================= CROMI · Visual-espacial ================= */
Juegos.registrar({ id: 'memoria-parejas', compa: 'cromi', icono: '🃏', img: 'sprites/cromi-06.jpg', titulo: 'Memoria de parejas', desc: 'Voltea las cartas y encuentra los pares',
  jugar(cont){
    const frutas = CP.mezclar(['🍓', '🍌', '🍇', '🍊', '🍉', '🍒']).slice(0, 6);
    const cartas = CP.mezclar(frutas.concat(frutas).map((e, i) => ({ e, i })));
    let abierta = null, pares = 0, intentos = 0, bloqueado = false;
    cont.innerHTML = '<div class="marcador"><span class="dato">Pares: <b id="mem-pares">0</b> de 6</span><span class="dato">Intentos: <b id="mem-int">0</b></span></div>' +
      '<p class="pista">Toca dos cartas y busca que sean iguales</p>' +
      '<div id="mem-grid" style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; max-width:520px; margin:0 auto;"></div>';
    const grid = cont.querySelector('#mem-grid');
    cartas.forEach(c => {
      const b = document.createElement('button');
      b.className = 'opcion'; b.style.cssText = 'font-size:40px; padding:16px 0; min-height:84px;';
      b.textContent = '❓'; b.dataset.e = c.e;
      b.addEventListener('click', () => {
        if(bloqueado || b.dataset.vuelta === '1') return;
        b.textContent = c.e; b.dataset.vuelta = '1'; CP.sonido('click');
        if(!abierta){ abierta = b; return; }
        intentos++; cont.querySelector('#mem-int').textContent = intentos;
        if(abierta.dataset.e === c.e){
          pares++; cont.querySelector('#mem-pares').textContent = pares;
          abierta.style.borderColor = '#58CC02'; b.style.borderColor = '#58CC02';
          abierta = null; CP.sonido('bien');
          if(pares === 6) Juegos.after(600, () => Juegos.fin(cont, intentos <= 9 ? 3 : intentos <= 13 ? 2 : 1, '¡Memoria de campeón! Encontraste los 6 pares'));
        } else {
          bloqueado = true; const a = abierta; abierta = null; CP.sonido('mal');
          Juegos.after(800, () => { a.textContent = '❓'; b.textContent = '❓'; a.dataset.vuelta = ''; b.dataset.vuelta = ''; bloqueado = false; });
        }
      });
      grid.appendChild(b);
    });
  }});
Juegos.registrar({ id: 'completa-patron', compa: 'cromi', icono: '🎨', img: 'sprites/cromi-12.jpg', titulo: 'Completa el patrón', desc: '¿Qué figura sigue en la serie?',
  jugar(cont){
    const series = [
      { s: ['🔴', '🔵', '🔴', '🔵'], r: '🔴', x: ['🔵', '🟢'] },
      { s: ['⭐', '⭐', '🌙', '⭐', '⭐'], r: '🌙', x: ['⭐', '☀️'] },
      { s: ['🍎', '🍐', '🍎', '🍐'], r: '🍎', x: ['🍌', '🍐'] },
      { s: ['🔺', '🔺', '🔻', '🔺', '🔺'], r: '🔻', x: ['🔺', '🔷'] },
      { s: ['🐶', '🐱', '🐶', '🐱'], r: '🐶', x: ['🐱', '🐭'] },
      { s: ['🟢', '🟢', '🟢', '🟡', '🟢', '🟢', '🟢'], r: '🟡', x: ['🟢', '🔴'] },
      { s: ['🌸', '🌼', '🌸', '🌼'], r: '🌸', x: ['🌼', '🌷'] },
      { s: ['⬛', '⬜', '⬛', '⬜'], r: '⬛', x: ['⬜', '🟥'] }
    ];
    const rondas = CP.mezclar(series).slice(0, 6).map(x => ({
      escena: x.s.join(' ') + ' ❓', enunciado: '¿Qué sigue en el patrón?',
      opciones: CP.mezclar([{ html: '<span style="font-size:34px;">' + x.r + '</span>', ok: true }, ...x.x.map(t => ({ html: '<span style="font-size:34px;">' + t + '</span>', ok: false }))])
    }));
    Juegos.quiz(cont, rondas);
  }});
Juegos.registrar({ id: 'encuentra-diferente', compa: 'cromi', icono: '🔍', img: 'sprites/cromi-11.jpg', titulo: 'Encuentra el diferente', desc: 'Uno no es igual a los demás: encuéntralo',
  jugar(cont){
    const sets = [
      { a: '😊', b: '😄' }, { a: '🍎', b: '🍏' }, { a: '⭐', b: '🌟' }, { a: '🌸', b: '🌺' },
      { a: '🐢', b: '🦎' }, { a: '🍪', b: '🍩' }, { a: '☀️', b: '🌞' }, { a: '🎈', b: '🎀' }
    ];
    let idx = 0, aciertos = 0;
    const usar = CP.mezclar(sets).slice(0, 5);
    const pinta = () => {
      if(idx >= usar.length){ Juegos.fin(cont, aciertos === 5 ? 3 : aciertos >= 4 ? 2 : 1, '¡Vista de águila! 🦅'); return; }
      const s = usar[idx], posDif = Math.floor(Math.random() * 20);
      cont.innerHTML = '<div class="marcador"><span class="dato">Ronda ' + (idx + 1) + ' de 5</span><span class="dato">⭐ ' + aciertos + '</span></div>' +
        '<p class="enunciado">Toca el que es diferente</p>' +
        '<div style="display:grid; grid-template-columns:repeat(5,1fr); gap:8px; max-width:520px; margin:0 auto;" id="dif-grid"></div>';
      const g = cont.querySelector('#dif-grid');
      for(let k = 0; k < 20; k++){
        const b = document.createElement('button');
        b.className = 'opcion'; b.style.cssText = 'font-size:32px; padding:10px 0;';
        b.textContent = k === posDif ? s.b : s.a;
        b.addEventListener('click', () => {
          if(k === posDif){ aciertos++; CP.sonido('bien'); b.classList.add('bien'); Juegos.after(700, () => { idx++; pinta(); }); }
          else { b.classList.add('mal'); CP.sonido('mal'); setTimeout(() => b.classList.remove('mal'), 300); }
        });
        g.appendChild(b);
      }
    };
    pinta();
  }});

/* ================= LIRA · Musical ================= */
Juegos.registrar({ id: 'simon-musical', compa: 'lira', icono: '🎹', img: 'sprites/lira-10.jpg', titulo: 'Simón musical', desc: 'Escucha la melodía y repítela',
  jugar(cont){
    const TECLAS = [
      { c: '#FF5964', f: 261.63, n: 'Do' }, { c: '#FFC53D', f: 329.63, n: 'Mi' },
      { c: '#58CC02', f: 392.00, n: 'Sol' }, { c: '#1CB0F6', f: 523.25, n: 'Do′' }
    ];
    let secuencia = [], nivel = 0, entrada = [], turnoNino = false;
    cont.innerHTML = '<div class="marcador"><span class="dato">Nivel: <b id="sm-niv">1</b> de 5</span></div>' +
      '<p class="enunciado" id="sm-msg">Toca «Escuchar» y memoriza la melodía</p>' +
      '<div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:420px; margin:10px auto;" id="sm-grid"></div>' +
      '<button class="btn-grande" id="sm-play">▶️ Escuchar</button>';
    const grid = cont.querySelector('#sm-grid'), msg = cont.querySelector('#sm-msg');
    const pads = TECLAS.map((t, i) => {
      const b = document.createElement('button');
      b.style.cssText = 'height:104px; border-radius:22px; background:' + t.c + '; font-size:30px; box-shadow:0 6px 0 rgba(0,0,0,.2); transition:filter .1s, transform .1s;';
      b.textContent = '🎵';
      b.addEventListener('click', () => {
        if(!turnoNino) return;
        ilumina(i); Juegos.nota(t.f, 0.3);
        entrada.push(i);
        const k = entrada.length - 1;
        if(entrada[k] !== secuencia[k]){
          turnoNino = false; msg.textContent = '¡Casi! Escucha de nuevo con atención 🎧';
          cont.querySelector('#sm-play').style.display = 'block'; entrada = []; CP.sonido('mal'); return;
        }
        if(entrada.length === secuencia.length){
          turnoNino = false; nivel++; CP.sonido('bien');
          if(nivel >= 5){ Juegos.fin(cont, 3, '¡Oído de músico! Completaste los 5 niveles'); return; }
          cont.querySelector('#sm-niv').textContent = nivel + 1;
          msg.textContent = '¡Bravo! Nivel ' + (nivel + 1) + ': la melodía crece';
          cont.querySelector('#sm-play').style.display = 'block';
        }
      });
      grid.appendChild(b); return b;
    });
    function ilumina(i){ pads[i].style.filter = 'brightness(1.7)'; pads[i].style.transform = 'scale(1.06)'; Juegos.after(260, () => { pads[i].style.filter = ''; pads[i].style.transform = ''; }); }
    cont.querySelector('#sm-play').addEventListener('click', function(){
      this.style.display = 'none'; entrada = [];
      if(secuencia.length === nivel) secuencia.push(Math.floor(Math.random() * 4));
      msg.textContent = 'Escucha… 🎧'; turnoNino = false;
      secuencia.forEach((n, k) => Juegos.after(500 + k * 520, () => { ilumina(n); Juegos.nota(TECLAS[n].f, 0.34); }));
      Juegos.after(500 + secuencia.length * 520 + 200, () => { msg.textContent = '¡Tu turno! Repite la melodía'; turnoNino = true; });
    });
  }});
Juegos.registrar({ id: 'eco-ritmo', compa: 'lira', icono: '🥁', img: 'sprites/lira-09.jpg', titulo: 'Eco del ritmo', desc: 'Lira toca un ritmo: repítelo en el tambor',
  jugar(cont){
    const PATRONES = [
      { nombre: 'El paseo', golpes: [0, 1, 2, 3] },
      { nombre: 'El caballo', golpes: [0, 0.5, 1, 2, 3] },
      { nombre: 'El tren', golpes: [0, 1, 1.5, 2, 3] },
      { nombre: 'La lluvia', golpes: [0, 0.5, 1, 1.5, 2, 3] }
    ];
    const BPM = 460; /* ms por tiempo */
    let idx = 0, escuchando = false, toques = [], intentos = 0;
    const usar = CP.mezclar(PATRONES).slice(0, 3);
    cont.innerHTML = '<div class="marcador"><span class="dato">Ritmo <b id="er-i">1</b> de 3</span></div>' +
      '<p class="enunciado" id="er-msg">Primero escucha el ritmo de Lira</p>' +
      '<div class="escena" id="er-tambor" style="cursor:pointer;">🥁</div>' +
      '<p class="pista" id="er-pista"></p>' +
      '<button class="btn-grande" id="er-play">▶️ Escuchar ritmo</button>';
    const tambor = cont.querySelector('#er-tambor'), msg = cont.querySelector('#er-msg'), pista = cont.querySelector('#er-pista');
    function golpeTambor(grande){
      tambor.style.transform = 'scale(1.18)'; Juegos.nota(150, 0.12);
      Juegos.after(120, () => tambor.style.transform = '');
    }
    cont.querySelector('#er-play').addEventListener('click', function(){
      if(escuchando) return; escuchando = true; this.style.display = 'none'; toques = []; intentos = 0;
      const p = usar[idx]; msg.textContent = 'Escucha «' + p.nombre + '»… 👂';
      p.golpes.forEach(g => Juegos.after(400 + g * BPM, golpeTambor));
      Juegos.after(400 + 3.6 * BPM, () => { msg.textContent = '¡Tu turno! Toca el tambor con el mismo ritmo'; pista.textContent = 'Son ' + p.golpes.length + ' golpes'; escuchando = false; toques = []; });
    });
    tambor.addEventListener('click', () => {
      if(escuchando || cont.querySelector('#er-play').style.display !== 'none') return;
      golpeTambor(); toques.push(performance.now());
      const p = usar[idx];
      if(toques.length === p.golpes.length){
        const ini = toques[0];
        const rel = toques.map(t => (t - ini) / BPM);
        let bien = true;
        for(let k = 0; k < rel.length; k++){ if(Math.abs(rel[k] - p.golpes[k]) > 0.55){ bien = false; break; } }
        if(bien){
          CP.sonido('bien'); idx++;
          if(idx >= usar.length){ Juegos.fin(cont, 3, '¡Ritmo perfecto! Lira está orgullosa 🥁'); return; }
          cont.querySelector('#er-i').textContent = idx + 1;
          msg.textContent = '¡Eso fue ritmo! Vamos con el siguiente'; pista.textContent = '';
          cont.querySelector('#er-play').style.display = 'block'; toques = [];
        } else {
          intentos++; CP.sonido('mal'); toques = [];
          msg.textContent = intentos >= 2 ? 'Casi… escucha otra vez y siente el pulso' : 'Mmm, ese ritmo fue distinto. Tócalo de nuevo o escucha otra vez';
          cont.querySelector('#er-play').style.display = 'block';
        }
      }
    });
  }});

/* ================= BRINI · Corporal ================= */
Juegos.registrar({ id: 'atrapa-estrellas', compa: 'brini', icono: '⭐', img: 'sprites/brini-07.jpg', titulo: 'Atrapa estrellas', desc: 'Toca las estrellas antes de que se vayan: ¡muévete rápido!',
  jugar(cont){
    let puntos = 0, restan = 30, vivo = true;
    cont.innerHTML = '<div class="marcador"><span class="dato">⏱️ <b id="ae-t">30</b> s</span><span class="dato">⭐ <b id="ae-p">0</b></span></div>' +
      '<p class="pista">Las doradas valen 2. ¡A moverse!</p>' +
      '<div id="ae-zona" style="position:relative; height:380px; background:linear-gradient(180deg,#1E2A78,#3B4BC0); border-radius:24px; overflow:hidden;"></div>';
    const zona = cont.querySelector('#ae-zona');
    const spawn = () => {
      if(!vivo) return;
      const e = document.createElement('button');
      const dorada = Math.random() < 0.22;
      e.textContent = dorada ? '🌟' : '⭐';
      e.style.cssText = 'position:absolute; font-size:' + (dorada ? 54 : 44) + 'px; background:none; left:' + (4 + Math.random() * 84) + '%; top:' + (4 + Math.random() * 82) + '%; transition:transform .15s;';
      e.addEventListener('click', () => { puntos += dorada ? 2 : 1; cont.querySelector('#ae-p').textContent = puntos; CP.sonido('click'); e.remove(); });
      zona.appendChild(e);
      Juegos.after(950, () => e.remove());
      Juegos.after(420 + Math.random() * 320, spawn);
    };
    spawn();
    const reloj = Juegos.every(1000, () => {
      restan--; const t = cont.querySelector('#ae-t'); if(t) t.textContent = Math.max(restan, 0);
      if(restan <= 0){ vivo = false; clearInterval(reloj); Juegos.fin(cont, puntos >= 22 ? 3 : puntos >= 14 ? 2 : 1, '¡Atrapaste ' + puntos + ' estrellas en 30 segundos!'); }
    });
  }});
Juegos.registrar({ id: 'copia-movimiento', compa: 'brini', icono: '🤸', img: 'sprites/brini-02.jpg', titulo: 'Copia el movimiento', desc: 'Haz el movimiento de verdad y luego tócalo en orden',
  jugar(cont){
    const MOVS = [
      { e: '🙌', n: 'Manos arriba' }, { e: '👏', n: 'Aplaude' }, { e: '🦘', n: 'Salta' },
      { e: '🙆', n: 'Estírate' }, { e: '💃', n: 'Baila' }, { e: '🧎', n: 'Arrodíllate' }
    ];
    let ronda = 0, secuencia = [], entrada = [], viendo = true;
    cont.innerHTML = '<div class="marcador"><span class="dato">Ronda <b id="cm-r">1</b> de 4</span></div>' +
      '<p class="enunciado" id="cm-msg">Mira la secuencia de Brini…</p>' +
      '<div class="escena" id="cm-escena" style="min-height:120px;"></div>' +
      '<div class="opciones cols" id="cm-grid" style="max-width:460px;"></div>';
    const escena = cont.querySelector('#cm-escena'), msg = cont.querySelector('#cm-msg'), grid = cont.querySelector('#cm-grid');
    MOVS.forEach((m, i) => {
      const b = document.createElement('button');
      b.className = 'opcion'; b.innerHTML = '<span style="font-size:32px;">' + m.e + '</span><br><small>' + m.n + '</small>';
      b.addEventListener('click', () => {
        if(viendo) return;
        CP.sonido('click'); entrada.push(i);
        escena.textContent = entrada.map(k => MOVS[k].e).join(' ');
        const k = entrada.length - 1;
        if(entrada[k] !== secuencia[k]){ CP.sonido('mal'); msg.textContent = 'Ese no seguía… mira la secuencia otra vez'; verSecuencia(); return; }
        if(entrada.length === secuencia.length){
          CP.sonido('bien'); ronda++;
          if(ronda >= 4){ Juegos.fin(cont, 3, '¡Tu cuerpo aprende rapidísimo!'); return; }
          cont.querySelector('#cm-r').textContent = ronda + 1;
          nuevaRonda();
        }
      });
      grid.appendChild(b);
    });
    function verSecuencia(){
      viendo = true; entrada = []; let k = 0;
      msg.textContent = 'Mira la secuencia de Brini…';
      const paso = () => {
        if(k >= secuencia.length){ escena.textContent = '❓'; msg.textContent = '¡Ahora tú! Hazlos y tócalos en orden'; viendo = false; return; }
        escena.textContent = MOVS[secuencia[k]].e; k++;
        Juegos.after(620, () => { escena.textContent = '·'; Juegos.after(200, paso); });
      };
      Juegos.after(400, paso);
    }
    function nuevaRonda(){
      const n = 3 + ronda;
      secuencia = Array.from({ length: n }, () => Math.floor(Math.random() * MOVS.length));
      verSecuencia();
    }
    nuevaRonda();
  }});

/* ================= AMI · Interpersonal ================= */
Juegos.registrar({ id: 'como-se-siente', compa: 'ami', icono: '💗', img: 'sprites/ami-02.jpg', titulo: '¿Cómo se siente?', desc: 'Mira la carita y adivina la emoción',
  jugar(cont){
    const emos = [
      { e: '😊', n: 'Feliz', s: 'Le regalaron justo lo que quería' },
      { e: '😢', n: 'Triste', s: 'Se le rompió su juguete favorito' },
      { e: '😠', n: 'Enojado', s: 'Alguien le quitó su turno sin pedir permiso' },
      { e: '😨', n: 'Con miedo', s: 'Escuchó un trueno muy fuerte de noche' },
      { e: '😲', n: 'Sorprendido', s: 'Su familia le preparó una fiesta secreta' },
      { e: '🥱', n: 'Cansado', s: 'Jugó todo el día y ya es hora de dormir' },
      { e: '🤩', n: 'Emocionado', s: 'Mañana va de excursión con su clase' },
      { e: '😋', n: 'Con hambre', s: 'Huele la comida rica que preparó su abuela' }
    ];
    const nombres = emos.map(x => x.n);
    const rondas = CP.mezclar(emos).slice(0, 6).map(x => ({
      escena: x.e, enunciado: '¿Cómo se siente?', pista: 'Pista: ' + x.s,
      opciones: CP.mezclar([{ html: x.n, ok: true }, ...CP.mezclar(nombres.filter(n => n !== x.n)).slice(0, 2).map(n => ({ html: n, ok: false }))])
    }));
    Juegos.quiz(cont, rondas);
  }});
Juegos.registrar({ id: 'buen-amigo', compa: 'ami', icono: '🤝', img: 'sprites/ami-05.jpg', titulo: 'Buen amigo', desc: 'Elige lo que haría un buen amigo',
  jugar(cont){
    const sits = [
      { s: 'Un compañero nuevo no conoce a nadie en el recreo. ¿Qué haces?', r: 'Lo invito a jugar con nosotros', x: ['Me río porque está solo', 'Lo ignoro y sigo jugando'] },
      { s: 'Tu amiga se cayó y se raspó la rodilla. ¿Qué haces?', r: 'La ayudo a levantarse y aviso a la maestra', x: ['Sigo corriendo, no es mi problema', 'Le digo que no exagere'] },
      { s: 'Un compañero trajo un juguete increíble. ¿Qué haces?', r: 'Le pido permiso para verlo de cerca', x: ['Se lo quito para jugar yo', 'Le digo que es feo por envidia'] },
      { s: 'Alguien no entiende la tarea y tú sí. ¿Qué haces?', r: 'Le explico con paciencia', x: ['Le digo que es muy lento', 'Le hago la tarea para que copie'] },
      { s: 'Rompiste sin querer el lápiz de tu amigo. ¿Qué haces?', r: 'Le pido perdón y le doy uno mío', x: ['Lo escondo y no digo nada', 'Le echo la culpa a otro'] },
      { s: 'Dos amigos se están peleando. ¿Qué haces?', r: 'Les propongo hablar con calma o aviso a un adulto', x: ['Me pongo del lado del más fuerte', 'Grabo la pelea'] },
      { s: 'Tu equipo perdió el partido. ¿Qué haces?', r: 'Felicito al otro equipo y animo al mío', x: ['Lloro y culpo a mis compañeros', 'Digo que el árbitro es injusto y pateo el balón'] },
      { s: 'Un compañero dice algo bonito de tu dibujo. ¿Qué haces?', r: 'Le doy las gracias con una sonrisa', x: ['Le digo que el suyo es horrible', 'No le hago caso'] }
    ];
    const rondas = CP.mezclar(sits).slice(0, 6).map(x => ({
      enunciado: x.s, opciones: CP.mezclar([{ html: x.r, ok: true, msg: '¡Eso hace un buen amigo! 💗' }, ...x.x.map(t => ({ html: t, ok: false, msg: 'Eso podría hacer sentir mal a alguien…' }))])
    }));
    Juegos.quiz(cont, rondas);
  }});

/* ================= INTI · Intrapersonal ================= */
Juegos.registrar({ id: 'respira-inti', compa: 'inti', icono: '🌬️', img: 'sprites/inti-10.jpg', titulo: 'Respira con Inti', desc: 'Calma tu mente siguiendo la respiración',
  jugar(cont){
    cont.innerHTML = '<p class="enunciado">Respira conmigo, como las olas del mar 🌊</p>' +
      '<p class="pista" id="ri-fase">Prepárate… siéntate cómodo</p>' +
      '<div id="ri-circulo" style="width:130px; height:130px; margin:26px auto; border-radius:50%; background:radial-gradient(circle at 35% 35%, #B9BDF0, #7B7FD4); transition:transform 3.6s ease-in-out; box-shadow:0 10px 30px rgba(123,127,212,.45);"></div>' +
      '<div class="marcador"><span class="dato">Respiración <b id="ri-n">0</b> de 4</span></div>';
    const cir = cont.querySelector('#ri-circulo'), fase = cont.querySelector('#ri-fase'), num = cont.querySelector('#ri-n');
    let ciclo = 0;
    const respira = () => {
      if(ciclo >= 4){
        fase.textContent = 'Lo hiciste muy bien 🌙';
        cont.innerHTML += '<p class="enunciado" style="margin-top:14px;">¿Cómo te sientes ahora?</p>' +
          '<div class="opciones cols">' + ['😌 Tranquilo', '😊 Contento', '😐 Igual', '😴 Con sueño'].map(t =>
            '<button class="opcion ri-fin">' + t + '</button>').join('') + '</div>';
        cont.querySelectorAll('.ri-fin').forEach(b => b.addEventListener('click', () => Juegos.fin(cont, 3, 'Conocerte y calmarte es tu superpoder, como el de Inti')));
        return;
      }
      ciclo++; num.textContent = ciclo;
      fase.textContent = 'Inhala… el círculo crece 🌬️';
      cir.style.transform = 'scale(1.55)';
      Juegos.after(3800, () => {
        fase.textContent = 'Exhala… suelta el aire despacio 🍃';
        cir.style.transform = 'scale(1)';
        Juegos.after(3800, respira);
      });
    };
    Juegos.after(1200, respira);
  }});
Juegos.registrar({ id: 'semaforo-emociones', compa: 'inti', icono: '🚦', img: 'sprites/inti-03.jpg', titulo: 'El semáforo de mis emociones', desc: 'Reconoce lo que sientes y elige qué hacer',
  jugar(cont){
    const casos = [
      { s: 'Perdiste tu lápiz favorito en la escuela.', siento: 'Tristeza', otras: ['Alegría', 'Orgullo'], hacer: 'Respiro y le digo a mi maestra lo que pasó', mal: ['Me enojo con todos', 'Escondo los lápices de otros'] },
      { s: 'Mañana presentas tu proyecto frente a toda la clase.', siento: 'Nervios', otras: ['Aburrimiento', 'Enojo'], hacer: 'Practico en voz alta y respiro profundo', mal: ['No duermo nada preocupándome', 'Falto a la escuela'] },
      { s: 'Tu mejor amigo jugará hoy con otros niños.', siento: 'Celos', otras: ['Calma total', 'Hambre'], hacer: 'Le digo cómo me siento y busco otros amigos', mal: ['Le dejo de hablar para siempre', 'Le escondo su mochila'] },
      { s: 'Sacaste la mejor nota en el examen difícil.', siento: 'Orgullo', otras: ['Miedo', 'Tristeza'], hacer: 'Celebro y ayudo a quien le costó trabajo', mal: ['Me burlo de los que sacaron menos', 'Ya no estudio nunca más'] }
    ];
    const rondas = [];
    CP.mezclar(casos).slice(0, 3).forEach(x => {
      rondas.push({ enunciado: x.s, pista: 'Primero: ¿qué sientes?',
        opciones: CP.mezclar([{ html: x.siento, ok: true, msg: 'Reconocerlo es el primer paso 🌙' }, ...x.otras.map(t => ({ html: t, ok: false }))]) });
      rondas.push({ enunciado: 'Y ahora, ¿qué puedes hacer para sentirte mejor?', pista: 'Piensa en lo que te ayuda de verdad',
        opciones: CP.mezclar([{ html: x.hacer, ok: true }, ...x.mal.map(t => ({ html: t, ok: false, msg: 'Eso podría empeorar las cosas…' }))]) });
    });
    Juegos.quiz(cont, rondas);
  }});

/* ================= NATI · Naturalista ================= */
Juegos.registrar({ id: 'quien-soy-animal', compa: 'nati', icono: '🦉', img: 'sprites/nati-01.jpg', titulo: '¿Quién soy?', desc: 'Lee las pistas y adivina el animal',
  jugar(cont){
    const animales = [
      { p: 'Tengo una trompa larga, orejas enormes y soy el animal terrestre más grande.', r: 'El elefante', e: '🐘', x: ['La jirafa', 'El hipopótamo'] },
      { p: 'Tengo el cuello muy largo y manchas en todo el cuerpo.', r: 'La jirafa', e: '🦒', x: ['El caballo', 'La cebra'] },
      { p: 'Vivo en el hielo, no puedo volar y nado muy bien.', r: 'El pingüino', e: '🐧', x: ['El oso polar', 'La foca'] },
      { p: 'Duermo de día, veo en la oscuridad y digo «búho»… bueno, casi.', r: 'El búho', e: '🦉', x: ['El murciélago', 'El gato'] },
      { p: 'Antes fui oruga y ahora vuelo con alas de colores.', r: 'La mariposa', e: '🦋', x: ['La abeja', 'La libélula'] },
      { p: 'Salto muy alto, vivo cerca del agua y digo «croac».', r: 'La rana', e: '🐸', x: ['El grillo', 'El conejo'] },
      { p: 'Tengo melena, rujo fuerte y me dicen el rey de la sabana.', r: 'El león', e: '🦁', x: ['El tigre', 'El jaguar'] },
      { p: 'Soy un pez gigante con dientes filosos y un olfato increíble.', r: 'El tiburón', e: '🦈', x: ['La ballena', 'El delfín'] }
    ];
    const rondas = CP.mezclar(animales).slice(0, 6).map(x => ({
      enunciado: '¿Quién soy? ' + x.p, pista: 'Toca el animal correcto',
      opciones: CP.mezclar([{ html: x.e + ' ' + x.r, ok: true }, ...x.x.map(t => ({ html: t, ok: false }))])
    }));
    Juegos.quiz(cont, rondas);
  }});
Juegos.registrar({ id: 'cuida-planeta', compa: 'nati', icono: '♻️', img: 'sprites/nati-06.jpg', titulo: 'Cuida el planeta', desc: 'Cada cosa en su bote: recicla, orgánico o basura',
  jugar(cont){
    const items = [
      { e: '🍶', n: 'Botella de plástico vacía', b: 0 }, { e: '🍌', n: 'Cáscara de plátano', b: 1 },
      { e: '📰', n: 'Periódico viejo', b: 0 }, { e: '🥫', n: 'Lata de atún vacía', b: 0 },
      { e: '🍗', n: 'Huesos de pollo', b: 1 }, { e: '🧷', n: 'Pañal usado', b: 2 },
      { e: '🍾', n: 'Botella de vidrio', b: 0 }, { e: '🍂', n: 'Hojas secas del jardín', b: 1 },
      { e: '🔋', n: 'Pila gastada', b: 2, nota: 'Las pilas van a un contenedor especial: nunca a la calle' },
      { e: '🥚', n: 'Cascarones de huevo', b: 1 }
    ];
    const botes = ['♻️ Se recicla', '🌱 Es orgánico', '🗑️ Es basura'];
    const rondas = CP.mezclar(items).slice(0, 8).map(x => ({
      escena: x.e, enunciado: x.n + ': ¿a qué bote va?', pista: x.nota || 'Piensa de qué está hecho',
      opciones: botes.map((t, k) => ({ html: t, ok: k === x.b }))
    }));
    Juegos.quiz(cont, rondas);
  }});

/* ================= CONI · Pensamiento en red ================= */
Juegos.registrar({ id: 'conecta-ideas', compa: 'coni', icono: '🕸️', img: 'sprites/coni-09.jpg', titulo: 'Conecta las ideas', desc: '¿Qué cosa va con esta? Une las parejas',
  jugar(cont){
    const pares = [
      { e: '🔑', n: 'La llave', r: '🔒 El candado', x: ['🍌 El plátano', '⚽ El balón'] },
      { e: '🖌️', n: 'El pincel', r: '🎨 La pintura', x: ['🔨 El martillo', '📏 La regla'] },
      { e: '⚽', n: 'El balón', r: '🥅 La portería', x: ['🏀 La canasta', '🎾 La raqueta'] },
      { e: '🌧️', n: 'La lluvia', r: '☂️ El paraguas', x: ['🕶️ Las gafas de sol', '🧣 La bufanda'] },
      { e: '🦷', n: 'El diente', r: '🪥 El cepillo', x: ['🧼 El jabón de manos', '✂️ Las tijeras'] },
      { e: '🐝', n: 'La abeja', r: '🍯 La miel', x: ['🥛 La leche', '🧀 El queso'] },
      { e: '🧦', n: 'El calcetín', r: '👟 El zapato', x: ['🧢 La gorra', '🧤 El guante'] },
      { e: '🌻', n: 'El girasol', r: '☀️ El Sol', x: ['🌙 La Luna', '⭐ La estrella'] },
      { e: '🚗', n: 'El coche', r: '🛣️ La carretera', x: ['🌊 El mar', '✈️ El cielo'] },
      { e: '📖', n: 'El libro', r: '📚 La biblioteca', x: ['🍳 La cocina', '🛏️ La cama'] }
    ];
    const rondas = CP.mezclar(pares).slice(0, 7).map(x => ({
      escena: x.e, enunciado: x.n + ' va con…', pista: 'Coni conecta las ideas como hilos de una red ✨',
      opciones: CP.mezclar([{ html: x.r, ok: true }, ...x.x.map(t => ({ html: t, ok: false }))])
    }));
    Juegos.quiz(cont, rondas);
  }});

Juegos.pintarGrupos();
