/* ================= Idiomas con Vera · tipo Duolingo ================= */
const IDIOMAS_DATA = {
  en: { nombre: 'Inglés', bandera: '🇬🇧', lang: 'en-US', color: '#1CB0F6', mascota: 'Angly', img: 'img/angly.jpg', lecciones: [
    { titulo: 'Saludos', icono: '👋', palabras: [
      { t: 'Hello', es: 'Hola' }, { t: 'Good morning', es: 'Buenos días' }, { t: 'Goodbye', es: 'Adiós' },
      { t: 'Please', es: 'Por favor' }, { t: 'Thank you', es: 'Gracias' }, { t: 'Friend', es: 'Amigo' },
      { t: 'Yes', es: 'Sí' }, { t: 'No', es: 'No' } ] },
    { titulo: 'Colores', icono: '🎨', palabras: [
      { t: 'Red', es: 'Rojo', e: '🔴' }, { t: 'Blue', es: 'Azul', e: '🔵' }, { t: 'Green', es: 'Verde', e: '🟢' },
      { t: 'Yellow', es: 'Amarillo', e: '🟡' }, { t: 'Orange', es: 'Naranja', e: '🟠' }, { t: 'Purple', es: 'Morado', e: '🟣' },
      { t: 'Pink', es: 'Rosa', e: '🩷' }, { t: 'Black', es: 'Negro', e: '⚫' } ] },
    { titulo: 'Animales', icono: '🐶', palabras: [
      { t: 'Dog', es: 'El perro', e: '🐶' }, { t: 'Cat', es: 'El gato', e: '🐱' }, { t: 'Bird', es: 'El pájaro', e: '🐦' },
      { t: 'Fish', es: 'El pez', e: '🐟' }, { t: 'Horse', es: 'El caballo', e: '🐴' }, { t: 'Lion', es: 'El león', e: '🦁' },
      { t: 'Elephant', es: 'El elefante', e: '🐘' }, { t: 'Butterfly', es: 'La mariposa', e: '🦋' } ] },
    { titulo: 'Números', icono: '🔢', palabras: [
      { t: 'One', es: '1' }, { t: 'Two', es: '2' }, { t: 'Three', es: '3' }, { t: 'Four', es: '4' },
      { t: 'Five', es: '5' }, { t: 'Six', es: '6' }, { t: 'Seven', es: '7' }, { t: 'Eight', es: '8' } ] } ] },
  fr: { nombre: 'Francés', bandera: '🇫🇷', lang: 'fr-FR', color: '#EF7AA0', mascota: 'Frenchi', img: 'img/frenchi.jpg', lecciones: [
    { titulo: 'Saludos', icono: '👋', palabras: [
      { t: 'Bonjour', es: 'Hola' }, { t: 'Bonsoir', es: 'Buenas tardes' }, { t: 'Au revoir', es: 'Adiós' },
      { t: "S'il vous plaît", es: 'Por favor' }, { t: 'Merci', es: 'Gracias' }, { t: 'Ami', es: 'Amigo' },
      { t: 'Oui', es: 'Sí' }, { t: 'Non', es: 'No' } ] },
    { titulo: 'Colores', icono: '🎨', palabras: [
      { t: 'Rouge', es: 'Rojo', e: '🔴' }, { t: 'Bleu', es: 'Azul', e: '🔵' }, { t: 'Vert', es: 'Verde', e: '🟢' },
      { t: 'Jaune', es: 'Amarillo', e: '🟡' }, { t: 'Orange', es: 'Naranja', e: '🟠' }, { t: 'Violet', es: 'Morado', e: '🟣' },
      { t: 'Rose', es: 'Rosa', e: '🩷' }, { t: 'Noir', es: 'Negro', e: '⚫' } ] },
    { titulo: 'Animales', icono: '🐶', palabras: [
      { t: 'Le chien', es: 'El perro', e: '🐶' }, { t: 'Le chat', es: 'El gato', e: '🐱' }, { t: "L'oiseau", es: 'El pájaro', e: '🐦' },
      { t: 'Le poisson', es: 'El pez', e: '🐟' }, { t: 'Le cheval', es: 'El caballo', e: '🐴' }, { t: 'Le lion', es: 'El león', e: '🦁' },
      { t: "L'éléphant", es: 'El elefante', e: '🐘' }, { t: 'Le papillon', es: 'La mariposa', e: '🦋' } ] },
    { titulo: 'Números', icono: '🔢', palabras: [
      { t: 'Un', es: '1' }, { t: 'Deux', es: '2' }, { t: 'Trois', es: '3' }, { t: 'Quatre', es: '4' },
      { t: 'Cinq', es: '5' }, { t: 'Six', es: '6' }, { t: 'Sept', es: '7' }, { t: 'Huit', es: '8' } ] } ] },
  zh: { nombre: 'Chino', bandera: '🇨🇳', lang: 'zh-CN', color: '#FF4B4B', mascota: 'Nihao', img: 'img/nihao.jpg', lecciones: [
    { titulo: 'Saludos', icono: '👋', palabras: [
      { t: '你好', p: 'nǐ hǎo', es: 'Hola' }, { t: '谢谢', p: 'xièxie', es: 'Gracias' }, { t: '再见', p: 'zàijiàn', es: 'Adiós' },
      { t: '朋友', p: 'péngyou', es: 'Amigo' }, { t: '老师', p: 'lǎoshī', es: 'Maestro' }, { t: '我', p: 'wǒ', es: 'Yo' },
      { t: '你', p: 'nǐ', es: 'Tú' }, { t: '好', p: 'hǎo', es: 'Bueno / bien' } ] },
    { titulo: 'Colores', icono: '🎨', palabras: [
      { t: '红色', p: 'hóngsè', es: 'Rojo', e: '🔴' }, { t: '蓝色', p: 'lánsè', es: 'Azul', e: '🔵' }, { t: '绿色', p: 'lǜsè', es: 'Verde', e: '🟢' },
      { t: '黄色', p: 'huángsè', es: 'Amarillo', e: '🟡' }, { t: '橙色', p: 'chéngsè', es: 'Naranja', e: '🟠' }, { t: '紫色', p: 'zǐsè', es: 'Morado', e: '🟣' },
      { t: '粉色', p: 'fěnsè', es: 'Rosa', e: '🩷' }, { t: '黑色', p: 'hēisè', es: 'Negro', e: '⚫' } ] },
    { titulo: 'Animales', icono: '🐶', palabras: [
      { t: '狗', p: 'gǒu', es: 'El perro', e: '🐶' }, { t: '猫', p: 'māo', es: 'El gato', e: '🐱' }, { t: '鸟', p: 'niǎo', es: 'El pájaro', e: '🐦' },
      { t: '鱼', p: 'yú', es: 'El pez', e: '🐟' }, { t: '马', p: 'mǎ', es: 'El caballo', e: '🐴' }, { t: '狮子', p: 'shīzi', es: 'El león', e: '🦁' },
      { t: '大象', p: 'dàxiàng', es: 'El elefante', e: '🐘' }, { t: '蝴蝶', p: 'húdié', es: 'La mariposa', e: '🦋' } ] },
    { titulo: 'Números', icono: '🔢', palabras: [
      { t: '一', p: 'yī', es: '1' }, { t: '二', p: 'èr', es: '2' }, { t: '三', p: 'sān', es: '3' }, { t: '四', p: 'sì', es: '4' },
      { t: '五', p: 'wǔ', es: '5' }, { t: '六', p: 'liù', es: '6' }, { t: '七', p: 'qī', es: '7' }, { t: '八', p: 'bā', es: '8' } ] } ] }
};

const Idiomas = {
  clave: null, progreso: JSON.parse(localStorage.getItem('cp_idiomas') || '{}'),
  guardar(){ localStorage.setItem('cp_idiomas', JSON.stringify(this.progreso)); },
  datosIdioma(k){ if(!this.progreso[k]) this.progreso[k] = { xp: 0, hechas: {} }; return this.progreso[k]; },
  alCerrar(){ try{ speechSynthesis.cancel(); }catch(e){} },
  hablar(texto){
    try{
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(texto);
      u.lang = IDIOMAS_DATA[this.clave].lang; u.rate = 0.82;
      const voces = speechSynthesis.getVoices();
      const v = voces.find(v => v.lang && v.lang.toLowerCase().startsWith(u.lang.slice(0, 2)));
      if(v) u.voice = v;
      speechSynthesis.speak(u);
    }catch(e){}
  },
  palabraHTML(p, grande){
    return '<div style="text-align:center;">' +
      (p.e ? '<div style="font-size:' + (grande ? 64 : 40) + 'px;">' + p.e + '</div>' : '') +
      '<div style="font-size:' + (grande ? 40 : 26) + 'px; font-weight:700;">' + p.t + '</div>' +
      (p.p ? '<div style="color:var(--suave); font-weight:600;">' + p.p + '</div>' : '') + '</div>';
  },
  abrir(){
    CP.abrirJuego('Idiomas con Vera', 'img/vera.jpg', COMPAS.vera.color);
    const cont = CP.$('#juego-cuerpo');
    cont.innerHTML = '<p class="enunciado">¿Qué idioma quieres aprender hoy? 🌍</p>' +
      '<p class="pista">Avanza lección por lección, como en un juego: escucha, elige y empareja.</p>' +
      '<div class="rejilla">' + Object.keys(IDIOMAS_DATA).map(k => {
        const d = IDIOMAS_DATA[k], pr = this.datosIdioma(k);
        const hechas = Object.keys(pr.hechas).length;
        return '<button class="tarjeta" style="--sombra:' + d.color + '" onclick="Idiomas.ruta(\'' + k + '\')">' +
          '<div class="arte"><img src="' + d.img + '" alt="' + d.mascota + '"></div>' +
          '<b>' + d.nombre + ' con ' + d.mascota + ' ' + d.bandera + '</b><span>' + hechas + ' de ' + d.lecciones.length + ' lecciones · ' + pr.xp + ' XP</span></button>';
      }).join('') + '</div>';
  },
  ruta(k){
    this.clave = k;
    const d = IDIOMAS_DATA[k], pr = this.datosIdioma(k);
    const cont = CP.$('#juego-cuerpo');
    CP.$('#juego-titulo').textContent = d.bandera + ' ' + d.nombre + ' · con ' + d.mascota;
    CP.$('#juego-avatar').src = d.img;
    cont.innerHTML = '<p class="enunciado">Tu camino de ' + d.nombre + '</p>' +
      '<p class="pista">Completa una lección para desbloquear la siguiente. Llevas ' + pr.xp + ' XP.</p>' +
      '<div style="display:flex; flex-direction:column; align-items:center; gap:16px; margin-top:10px;">' +
      d.lecciones.map((l, i) => {
        const hecha = !!pr.hechas[i];
        const abierta = i === 0 || !!pr.hechas[i - 1];
        const desfase = [0, 60, 0, -60][i % 4];
        return '<button ' + (abierta ? 'onclick="Idiomas.leccion(' + i + ')"' : 'disabled') + ' style="transform:translateX(' + desfase + 'px); width:104px; height:104px; border-radius:50%; font-size:42px; ' +
          'background:' + (hecha ? '#FFC53D' : abierta ? d.color : '#CBD8E2') + '; color:#fff; box-shadow:0 7px 0 ' + (hecha ? '#D9A40B' : abierta ? 'rgba(0,0,0,.25)' : '#A9BCC9') + '; ' + (abierta ? '' : 'opacity:.65; cursor:not-allowed;') + '">' +
          (hecha ? '⭐' : abierta ? l.icono : '🔒') + '</button>' +
          '<div style="transform:translateX(' + desfase + 'px); font-weight:700; margin-top:-8px;">' + l.titulo + '</div>';
      }).join('') + '</div>' +
      '<button class="btn-grande azul" onclick="Idiomas.abrir()">← Cambiar de idioma</button>';
  },
  leccion(i){
    const d = IDIOMAS_DATA[this.clave], lec = d.lecciones[i], pr = this.datosIdioma(this.clave);
    const cont = CP.$('#juego-cuerpo');
    const palabras = lec.palabras;
    /* Fase 1: presentación de vocabulario */
    cont.innerHTML = '<p class="enunciado">' + lec.icono + ' Lección: ' + lec.titulo + '</p>' +
      '<p class="pista">Primero escucha cada palabra y repítela en voz alta 🔊</p>' +
      '<div class="rejilla">' + palabras.map((p, k) =>
        '<button class="tarjeta" style="--sombra:' + d.color + '66" onclick="Idiomas.hablar(\'' + p.t.replace(/'/g, "\\'") + '\')">' +
        '<div class="arte" style="background:' + d.color + '18;">' + this.palabraHTML(p, false) + '</div>' +
        '<b>' + p.es + '</b><span>Toca para escuchar 🔊</span></button>').join('') + '</div>' +
      '<button class="btn-grande" id="id-empezar">¡A practicar! →</button>';
    cont.querySelector('#id-empezar').addEventListener('click', () => this.practicar(i));
  },
  practicar(i){
    const d = IDIOMAS_DATA[this.clave], lec = d.lecciones[i], palabras = lec.palabras;
    const cont = CP.$('#juego-cuerpo');
    const ejercicios = [];
    /* 3 de escucha, 3 de traducción, 1 empareja, 1 repaso */
    CP.mezclar(palabras).slice(0, 3).forEach(p => ejercicios.push({ tipo: 'escucha', p }));
    CP.mezclar(palabras).slice(0, 3).forEach(p => ejercicios.push({ tipo: 'traduce', p }));
    ejercicios.push({ tipo: 'empareja' });
    ejercicios.push({ tipo: 'traduce', p: CP.alAzar(palabras) });
    let idx = 0, xp = 0;
    const total = ejercicios.length;
    const barra = () => '<div style="height:16px; background:#E7EEF3; border-radius:99px; overflow:hidden; margin-bottom:14px;"><i style="display:block; height:100%; width:' + (idx / total * 100) + '%; background:' + d.color + '; border-radius:99px; transition:width .4s;"></i></div>' +
      '<div class="marcador"><span class="dato">Ejercicio ' + (idx + 1) + ' de ' + total + '</span><span class="dato">⚡ ' + xp + ' XP</span></div>';
    const opcionesPara = (p, campo) => {
      const otras = CP.mezclar(palabras.filter(x => x !== p)).slice(0, 2);
      return CP.mezclar([p, ...otras]).map(x => ({ html: campo === 'es' ? x.es : (x.t + (x.p ? '<br><small style="color:var(--suave);">' + x.p + '</small>' : '')), ok: x === p, valor: x }));
    };
    const sigue = (gano) => { if(gano) xp += 10; idx++; pinta(); };
    const pinta = () => {
      if(idx >= total){
        const pr = this.datosIdioma(this.clave);
        const primera = !pr.hechas[i];
        pr.hechas[i] = true; pr.xp += xp; this.guardar();
        CP.sumarEstrellas(primera ? 3 : 1);
        cont.innerHTML = '<div class="mensaje-final"><div class="trofeo">' + d.bandera + '</div>' +
          '<h3>¡Lección «' + lec.titulo + '» completada!</h3>' +
          '<p>Ganaste ⚡ ' + xp + ' XP en ' + d.nombre + (primera ? ' y se desbloqueó la siguiente lección.' : '.') + '</p>' +
          '<button class="btn-grande" onclick="Idiomas.ruta(\'' + this.clave + '\')">🗺️ Ver mi camino</button>' +
          '<button class="btn-grande azul" onclick="CP.cerrarJuego()">🏠 Volver a Chemipad</button></div>';
        return;
      }
      const ej = ejercicios[idx];
      if(ej.tipo === 'escucha'){
        const ops = opcionesPara(ej.p, 't');
        cont.innerHTML = barra() + '<p class="enunciado">Escucha y elige la palabra 🔊</p>' +
          '<button class="btn-grande" id="id-oir" style="background:' + d.color + '; box-shadow:0 6px 0 rgba(0,0,0,.2);">🔊 Escuchar</button>' +
          '<div class="opciones">' + ops.map((o, k) => '<button class="opcion" data-k="' + k + '">' + o.html + '</button>').join('') + '</div><p class="pista" id="id-msg"></p>';
        cont.querySelector('#id-oir').addEventListener('click', () => this.hablar(ej.p.t));
        this.hablar(ej.p.t);
        cont.querySelectorAll('.opcion').forEach(b => b.addEventListener('click', () => {
          const o = ops[parseInt(b.dataset.k, 10)];
          if(o.ok){ b.classList.add('bien'); CP.sonido('bien'); cont.querySelectorAll('.opcion').forEach(x => x.disabled = true); Juegos.after(900, () => sigue(true)); }
          else { b.classList.add('mal'); b.disabled = true; CP.sonido('mal'); cont.querySelector('#id-msg').textContent = 'Esa no era… escucha otra vez 🔊'; }
        }));
      } else if(ej.tipo === 'traduce'){
        const ops = opcionesPara(ej.p, 't');
        cont.innerHTML = barra() + '<p class="enunciado">¿Cómo se dice «' + ej.p.es + '» en ' + d.nombre + '?</p>' +
          (ej.p.e ? '<div class="escena">' + ej.p.e + '</div>' : '') +
          '<div class="opciones">' + ops.map((o, k) => '<button class="opcion" data-k="' + k + '">' + o.html + '</button>').join('') + '</div><p class="pista" id="id-msg"></p>';
        cont.querySelectorAll('.opcion').forEach(b => b.addEventListener('click', () => {
          const o = ops[parseInt(b.dataset.k, 10)];
          if(o.ok){ b.classList.add('bien'); CP.sonido('bien'); this.hablar(ej.p.t); cont.querySelectorAll('.opcion').forEach(x => x.disabled = true); Juegos.after(1100, () => sigue(true)); }
          else { b.classList.add('mal'); b.disabled = true; CP.sonido('mal'); cont.querySelector('#id-msg').textContent = 'Casi… fíjate en las tarjetas del principio'; }
        }));
      } else { /* empareja */
        const set = CP.mezclar(palabras).slice(0, 4);
        const izq = set, der = CP.mezclar(set);
        let selI = null, pares = 0;
        cont.innerHTML = barra() + '<p class="enunciado">Empareja cada palabra con su significado 🧩</p>' +
          '<div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:560px; margin:0 auto;">' +
          '<div style="display:grid; gap:10px;">' + izq.map((p, k) => '<button class="opcion em-i" data-k="' + k + '">' + p.t + (p.p ? '<br><small style="color:var(--suave);">' + p.p + '</small>' : '') + '</button>').join('') + '</div>' +
          '<div style="display:grid; gap:10px;">' + der.map((p, k) => '<button class="opcion em-d" data-k="' + k + '">' + p.es + '</button>').join('') + '</div></div>' +
          '<p class="pista" id="id-msg">Toca una palabra y luego su significado</p>';
        const marca = (btn, on) => { btn.style.borderColor = on ? d.color : ''; btn.style.background = on ? d.color + '22' : ''; };
        cont.querySelectorAll('.em-i').forEach(b => b.addEventListener('click', () => {
          if(b.disabled) return;
          cont.querySelectorAll('.em-i').forEach(x => marca(x, false));
          selI = izq[parseInt(b.dataset.k, 10)]; marca(b, true); b.dataset.sel = '1'; CP.sonido('click');
          cont.querySelectorAll('.em-i').forEach(x => { if(x !== b) delete x.dataset.sel; });
        }));
        cont.querySelectorAll('.em-d').forEach(b => b.addEventListener('click', () => {
          if(b.disabled || !selI) return;
          const elegido = der[parseInt(b.dataset.k, 10)];
          if(elegido === selI){
            b.classList.add('bien'); b.disabled = true;
            const bi = [...cont.querySelectorAll('.em-i')].find(x => x.dataset.sel === '1');
            if(bi){ bi.classList.add('bien'); bi.disabled = true; delete bi.dataset.sel; }
            selI = null; pares++; xp += 5; CP.sonido('bien');
            if(pares === 4) Juegos.after(800, () => sigue(false));
          } else { b.classList.add('mal'); CP.sonido('mal'); setTimeout(() => b.classList.remove('mal'), 350); }
        }));
      }
    };
    pinta();
  }
};
