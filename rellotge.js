/* Rellotge de laboratori - logica principal
   ------------------------------------------------------------------
   JavaScript ES5: compatible amb Safari 9 (iOS 9) i anteriors.
   Sense moduls, sense classList.toggle(dues args), sense padStart.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  /* ---------------------------------------------------------------
     Dades
     --------------------------------------------------------------- */

  var PRESETS = [
    { id: 'revelat-rc',    nom: 'Revelat RC',    segons: 60,   nota: '1 min \u00b7 20 \u00b0C' },
    { id: 'revelat-fibra', nom: 'Revelat fibra', segons: 180,  nota: '3 min \u00b7 20 \u00b0C' },
    { id: 'atur',          nom: 'Bany d\u2019atur', segons: 30, nota: '30 s \u00b7 acid acetic' },
    { id: 'fixat',         nom: 'Fixat',         segons: 300,  nota: '5 min' },
    { id: 'rentat-rc',     nom: 'Rentat RC',     segons: 300,  nota: '5 min · aigua corrent' },
    { id: 'rentat-fibra',  nom: 'Rentat fibra',  segons: 1800, nota: '30 min · aigua corrent' }
  ];

  var CICLES = [
    { id: 'cicle-rc', nom: 'Cicle paper RC', nota: 'Revelat · Atur · Fixat · Rentat',
      passos: ['revelat-rc', 'atur', 'fixat', 'rentat-rc'] },
    { id: 'cicle-fibra', nom: 'Cicle paper fibra', nota: 'Revelat · Atur · Fixat · Rentat',
      passos: ['revelat-fibra', 'atur', 'fixat', 'rentat-fibra'] }
  ];

  /* Bans que esgota la quimica. Els valors per defecte son els que
     recomana el fabricant per a 1 litre de dissolucio de treball i
     copies de 20x25 cm (8x10 in), sense reposar:
       - ILFORD MULTIGRADE developer 1+9: 100 copies
       - ILFORD ILFOSTOP 1+19: 60 copies de paper RC (30 de fibra)
       - ILFORD RAPID FIXER 1+4: 40 copies
     Es poden canviar des del panell d'ajustos i es desen a l'aparell. */
  var QUIMICA = [
    { id: 'revelador', nom: 'Revelador', usos: 100,
      nota: 'MULTIGRADE 1+9' },
    { id: 'atur', nom: 'Atur', usos: 60,
      nota: 'ILFOSTOP 1+19' },
    { id: 'fixador', nom: 'Fixador', usos: 40,
      nota: 'RAPID FIXER 1+4' }
  ];

  var CLAU_EMAGATZEM = 'rellotge-laboratori-ajustos';
  var CLAU_CONTROL = 'rellotge-laboratori-control';
  var MAX_REGISTRE = 200;

  /* ---------------------------------------------------------------
     Estat
     --------------------------------------------------------------- */

  var estat = {
    durada: 60,
    restant: 60,
    fiA: 0,
    actiu: false,
    alarma: false,
    preset: 'revelat-rc',
    cicle: null,
    pas: 0,
    etiqueta: 'Revelat RC',
    darrerEnter: -1
  };

  var ajustos = { llum: 65, volum: 60, tic: 'finals', avis: 'sempre' };
  var avisVist = false;
  var aMida = { minuts: 1, segons: 0 };
  var control = { registre: [], quimica: {} };

  var bucleId = null;

  /* ---------------------------------------------------------------
     Referències al DOM
     --------------------------------------------------------------- */

  var el = {
    cos: document.body,
    aplicacio: document.getElementById('aplicacio'),
    etiquetaBany: document.getElementById('etiqueta-bany'),
    pantalla: document.getElementById('pantalla-temps'),
    barra: document.getElementById('barra-progres'),
    farciment: document.getElementById('barra-progres-farciment'),
    botoInici: document.getElementById('boto-inici'),
    botoReinicia: document.getElementById('boto-reinicia'),
    missatge: document.getElementById('missatge-estat'),
    graellaPresets: document.getElementById('graella-presets'),
    graellaCicles: document.getElementById('graella-cicles'),
    passosCicle: document.getElementById('passos-cicle'),
    valorMinuts: document.getElementById('valor-minuts'),
    valorSegons: document.getElementById('valor-segons'),
    vel: document.getElementById('vel'),
    panell: document.getElementById('panell-ajustos'),
    fonsPanell: document.getElementById('fons-panell'),
    botoAjustos: document.getElementById('boto-ajustos'),
    lliscadorLlum: document.getElementById('lliscador-llum'),
    lliscadorVolum: document.getElementById('lliscador-volum'),
    valorLlum: document.getElementById('valor-llum'),
    valorVolum: document.getElementById('valor-volum'),
    botoProvaSo: document.getElementById('boto-prova-so'),
    botoTanca: document.getElementById('boto-tanca-ajustos'),
    graellaQuimica: document.getElementById('graella-quimica'),
    botoDesplegaRegistre: document.getElementById('boto-desplega-registre'),
    blocRegistre: document.getElementById('bloc-registre'),
    resumRegistre: document.getElementById('resum-registre'),
    llistaRegistre: document.getElementById('llista-registre'),
    botoExportaRegistre: document.getElementById('boto-exporta-registre'),
    botoBuidaRegistre: document.getElementById('boto-buida-registre'),
    ajustosQuimica: document.getElementById('ajustos-quimica'),
    botoRestauraQuimica: document.getElementById('boto-restaura-quimica'),
    fonsAvis: document.getElementById('fons-avis'),
    avis: document.getElementById('avis-avio'),
    botoAvisEngega: document.getElementById('boto-avis-engega'),
    botoAvisMai: document.getElementById('boto-avis-mai'),
    blocDonacions: document.getElementById('bloc-donacions'),
    blocPatrocinador: document.getElementById('bloc-patrocinador'),
    peuPatrocinador: document.getElementById('peu-patrocinador')
  };

  /* ---------------------------------------------------------------
     Utilitats
     --------------------------------------------------------------- */

  function dosDigits(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function formataTemps(segons) {
    if (segons < 0) { segons = 0; }
    var total = Math.ceil(segons);
    var m = Math.floor(total / 60);
    var s = total % 60;
    return dosDigits(m) + ':' + dosDigits(s);
  }

  function cercaPreset(id) {
    for (var i = 0; i < PRESETS.length; i++) {
      if (PRESETS[i].id === id) { return PRESETS[i]; }
    }
    return null;
  }

  function cercaCicle(id) {
    for (var i = 0; i < CICLES.length; i++) {
      if (CICLES[i].id === id) { return CICLES[i]; }
    }
    return null;
  }

  function cercaQuimica(id) {
    for (var i = 0; i < QUIMICA.length; i++) {
      if (QUIMICA[i].id === id) { return QUIMICA[i]; }
    }
    return null;
  }

  function quimicaDelPreset(id) {
    if (id === 'revelat-rc' || id === 'revelat-fibra') { return 'revelador'; }
    if (id === 'atur') { return 'atur'; }
    if (id === 'fixat') { return 'fixador'; }
    return null;
  }

  function formataData(t) {
    var d = new Date(t);
    return dosDigits(d.getDate()) + '/' + dosDigits(d.getMonth() + 1) +
      ' ' + dosDigits(d.getHours()) + ':' + dosDigits(d.getMinutes());
  }

  function afegeixClasse(node, classe) {
    if (!node) { return; }
    if ((' ' + node.className + ' ').indexOf(' ' + classe + ' ') === -1) {
      node.className = node.className ? node.className + ' ' + classe : classe;
    }
  }

  function treuClasse(node, classe) {
    if (!node) { return; }
    node.className = (' ' + node.className + ' ').replace(' ' + classe + ' ', ' ').replace(/^\s+|\s+$/g, '');
  }

  function teClasse(node, classe) {
    if (!node) { return false; }
    return (' ' + node.className + ' ').indexOf(' ' + classe + ' ') !== -1;
  }

  /* ---------------------------------------------------------------
     Emmagatzematge dels ajustos
     --------------------------------------------------------------- */

  function desaAjustos() {
    try {
      window.localStorage.setItem(CLAU_EMAGATZEM, JSON.stringify(ajustos));
    } catch (e) { /* mode privat o sense espai */ }
  }

  function carregaAjustos() {
    var cru = null;
    try { cru = window.localStorage.getItem(CLAU_EMAGATZEM); } catch (e) { cru = null; }
    if (!cru) { return; }
    try {
      var d = JSON.parse(cru);
      if (d) {
        if (typeof d.llum === 'number') { ajustos.llum = Math.max(15, Math.min(100, d.llum)); }
        if (typeof d.volum === 'number') { ajustos.volum = Math.max(0, Math.min(100, d.volum)); }
        if (d.tic === 'sempre' || d.tic === 'finals' || d.tic === 'mai') { ajustos.tic = d.tic; }
        if (d.avis === 'sempre' || d.avis === 'mai') { ajustos.avis = d.avis; }
      }
    } catch (e) { /* dades espatllades: s'ignoren */ }
  }

  function aplicaAjustos() {
    /* La vela negra simula el regulador de llum de la llum de seguretat */
    el.vel.style.opacity = String(((100 - ajustos.llum) / 100).toFixed(2));
    So.posaVolum(ajustos.volum / 100);

    el.lliscadorLlum.value = String(ajustos.llum);
    el.valorLlum.textContent = ajustos.llum + ' %';
    el.lliscadorVolum.value = String(ajustos.volum);
    el.valorVolum.textContent = ajustos.volum + ' %';

    var opcions = el.panell.querySelectorAll('.boto-opcio');
    for (var i = 0; i < opcions.length; i++) {
      var val = opcions[i].getAttribute('data-tic');
      if (val === null) { val = opcions[i].getAttribute('data-avis'); }
      var actiu = (val === ajustos.tic) || (val === ajustos.avis);
      if (actiu) { afegeixClasse(opcions[i], 'boto-opcio-actiu'); }
      else { treuClasse(opcions[i], 'boto-opcio-actiu'); }
    }
  }

  /* ---------------------------------------------------------------
     Avis de mode avio: una aplicacio web no pot silenciar els avisos
     ni les trucades del telefon, per aixo abans d'engegar el compte
     enrere es recorda de posar el dispositiu en mode avio.
     --------------------------------------------------------------- */

  function obreAvis() {
    if (!el.avis) { return; }
    treuClasse(el.avis, 'amagat');
    if (el.fonsAvis) { treuClasse(el.fonsAvis, 'amagat'); }
  }

  function tancaAvis() {
    if (!el.avis) { return; }
    afegeixClasse(el.avis, 'amagat');
    if (el.fonsAvis) { afegeixClasse(el.fonsAvis, 'amagat'); }
  }

  /* ---------------------------------------------------------------
     Control horari: registre d'us i consum de quimica
     --------------------------------------------------------------- */

  function controlBuit() {
    var q = {};
    var ara = new Date().getTime();
    for (var i = 0; i < QUIMICA.length; i++) {
      q[QUIMICA[i].id] = { usos: 0, segons: 0, des: ara, limit: QUIMICA[i].usos };
    }
    return { registre: [], quimica: q };
  }

  function desaControl() {
    try {
      window.localStorage.setItem(CLAU_CONTROL, JSON.stringify(control));
    } catch (e) { /* sense espai o mode privat */ }
  }

  function carregaControl() {
    control = controlBuit();
    var cru = null;
    try { cru = window.localStorage.getItem(CLAU_CONTROL); } catch (e) { cru = null; }
    if (!cru) { return; }
    try {
      var d = JSON.parse(cru);
      if (!d) { return; }
      if (d.quimica) {
        for (var k in d.quimica) {
          if (d.quimica.hasOwnProperty(k) && control.quimica[k]) {
            control.quimica[k].usos = d.quimica[k].usos || 0;
            control.quimica[k].segons = d.quimica[k].segons || 0;
            control.quimica[k].des = d.quimica[k].des || control.quimica[k].des;
            var limit = parseInt(d.quimica[k].limit, 10);
            control.quimica[k].limit = (limit > 0) ? limit : control.quimica[k].limit;
          }
        }
      }
      if (d.registre && d.registre.length) { control.registre = d.registre; }
    } catch (e) {
      control = controlBuit();
    }
  }

  function limitQuimica(dades) {
    var limit = parseInt(dades.limit, 10);
    return (limit > 0) ? limit : 1;
  }

  function estatQuimica(dades) {
    var minuts = dades.segons / 60;
    var proporcio = dades.usos / limitQuimica(dades);
    var text = 'Nova';
    if (proporcio >= 1) { text = 'Esgotada \u00b7 cal renovar'; }
    else if (proporcio >= 0.8) { text = 'Gairebe esgotada'; }
    else if (proporcio >= 0.5) { text = 'A mig us'; }
    return { proporcio: proporcio, text: text, minuts: minuts };
  }

  function pintaQuimica() {
    var graella = el.graellaQuimica;
    if (!graella) { return; }
    graella.innerHTML = '';
    var ara = new Date().getTime();
    for (var i = 0; i < QUIMICA.length; i++) {
      var q = QUIMICA[i];
      var dades = control.quimica[q.id] || { usos: 0, segons: 0, des: ara, limit: q.usos };
      var e = estatQuimica(dades);
      var percentatge = Math.min(100, Math.round(e.proporcio * 100));
      var dies = Math.floor((ara - dades.des) / 86400000);
      var txtDies = dies <= 0 ? 'preparat avui'
        : ('preparat fa ' + dies + (dies === 1 ? ' dia' : ' dies'));

      var targeta = document.createElement('div');
      targeta.className = 'quimica' + (e.proporcio >= 1 ? ' quimica-esgotada' : '');
      targeta.setAttribute('data-quimica', q.id);
      targeta.innerHTML =
        '<span class="quimica-nom">' + q.nom + '</span>' +
        '<span class="quimica-usos">' + dades.usos + ' / ' + limitQuimica(dades) + ' copies</span>' +
        '<div class="mini-barra"><span style="width:' + percentatge + '%"></span></div>' +
        '<span class="quimica-meta">' + q.nota + ' \u00b7 ' + Math.round(e.minuts) + ' min \u00b7 ' + txtDies + '</span>' +
        '<span class="quimica-estat">' + e.text + '</span>' +
        '<button type="button" class="boto boto-renova" data-renova="' + q.id + '">Renova</button>';
      graella.appendChild(targeta);
    }
    var botons = graella.querySelectorAll('.boto-renova');
    for (var j = 0; j < botons.length; j++) {
      (function (boto) {
        boto.onclick = function () { renovaQuimica(boto.getAttribute('data-renova')); };
      })(botons[j]);
    }
  }

  function renovaQuimica(id) {
    var q = cercaQuimica(id);
    if (!q || !control.quimica[id]) { return; }
    var limitActual = limitQuimica(control.quimica[id]);
    control.quimica[id] = { usos: 0, segons: 0, des: new Date().getTime(), limit: limitActual };
    control.registre.unshift({
      t: new Date().getTime(),
      nom: 'Renovacio de ' + q.nom.toLowerCase(),
      segons: 0,
      quimica: null
    });
    if (control.registre.length > MAX_REGISTRE) { control.registre.length = MAX_REGISTRE; }
    desaControl();
    pintaQuimica();
    pintaRegistre();
  }

  function registraUs(nom, segons, quimicaId) {
    control.registre.unshift({
      t: new Date().getTime(),
      nom: nom,
      segons: segons,
      quimica: quimicaId || null
    });
    if (control.registre.length > MAX_REGISTRE) { control.registre.length = MAX_REGISTRE; }
    if (quimicaId && control.quimica[quimicaId]) {
      control.quimica[quimicaId].usos = control.quimica[quimicaId].usos + 1;
      control.quimica[quimicaId].segons = control.quimica[quimicaId].segons + segons;
    }
    desaControl();
    pintaQuimica();
    pintaRegistre();
  }

  function registraBany(idBany, nom, segons) {
    var quimicaId = idBany ? quimicaDelPreset(idBany) : null;
    registraUs(nom, segons, quimicaId);
  }

  function pintaRegistre() {
    if (!el.llistaRegistre) { return; }
    el.llistaRegistre.innerHTML = '';

    var avui = new Date();
    var iniciAvui = new Date(avui.getFullYear(), avui.getMonth(), avui.getDate()).getTime();
    var banysAvui = 0;
    var segonsAvui = 0;
    var segonsTotal = 0;

    for (var i = 0; i < control.registre.length; i++) {
      var r = control.registre[i];
      segonsTotal += r.segons;
      if (r.t >= iniciAvui) {
        banysAvui = banysAvui + 1;
        segonsAvui = segonsAvui + r.segons;
      }
      if (i < 40) {
        var li = document.createElement('li');
        li.innerHTML =
          '<span class="registre-hora">' + formataData(r.t) + '</span> \u00b7 ' +
          '<span class="registre-nom">' + r.nom + '</span> ' +
          '<span class="registre-temps">' + formataTemps(r.segons) + '</span>';
        el.llistaRegistre.appendChild(li);
      }
    }

    var trossos = [];
    if (control.registre.length === 0) {
      el.resumRegistre.textContent = 'Encara no hi ha cap bany registrat.';
      return;
    }
    trossos.push('Avui: ' + banysAvui + (banysAvui === 1 ? ' bany' : ' banys') +
      ' (' + formataTemps(segonsAvui) + ')');
    trossos.push('Total: ' + control.registre.length +
      (control.registre.length === 1 ? ' entrada' : ' entrades') +
      ' (' + formataTemps(segonsTotal) + ')');
    el.resumRegistre.textContent = trossos.join(' \u00b7 ');
  }

  function exportaCsv() {
    var linies = ['data;bany;durada;quimica'];
    for (var i = 0; i < control.registre.length; i++) {
      var r = control.registre[i];
      linies.push(formataData(r.t) + ';' + r.nom + ';' + r.segons + ';' + (r.quimica || ''));
    }
    var csv = linies.join('\n');
    try {
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      var url = (window.URL || window.webkitURL).createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.setAttribute('download', 'registre-rellotge-laboratori.csv');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        try { (window.URL || window.webkitURL).revokeObjectURL(url); } catch (e) { /* res */ }
      }, 4000);
    } catch (e) {
      window.open('data:text/csv;charset=utf-8,' + encodeURIComponent(csv), '_blank');
    }
  }

  function pintaAjustosQuimica() {
    if (!el.ajustosQuimica) { return; }
    el.ajustosQuimica.innerHTML = '';
    for (var i = 0; i < QUIMICA.length; i++) {
      var q = QUIMICA[i];
      var dades = control.quimica[q.id];
      var limit = dades ? limitQuimica(dades) : q.usos;

      var fila = document.createElement('label');
      fila.className = 'fila-ajust';
      fila.setAttribute('for', 'limit-' + q.id);
      fila.innerHTML =
        '<span class="fila-nom">' + q.nom + '</span>' +
        '<span class="fila-nota">' + q.nota + '</span>' +
        '<input type="number" class="camp-numero" id="limit-' + q.id + '" ' +
        'inputmode="numeric" min="1" max="999" step="1" value="' + limit + '" ' +
        'aria-label="Usos per litre abans de renovar el ' + q.nom.toLowerCase() + '">';
      el.ajustosQuimica.appendChild(fila);
    }
    var camps = el.ajustosQuimica.querySelectorAll('.camp-numero');
    for (var j = 0; j < camps.length; j++) {
      (function (camp) {
        var id = camp.getAttribute('id').replace('limit-', '');
        camp.onchange = function () {
          posaLimitQuimica(id, camp.value);
        };
      })(camps[j]);
    }
  }

  function posaLimitQuimica(id, valor) {
    if (!control.quimica[id]) { return; }
    var limit = parseInt(valor, 10);
    if (isNaN(limit) || limit < 1) { limit = 1; }
    if (limit > 999) { limit = 999; }
    control.quimica[id].limit = limit;
    desaControl();
    pintaQuimica();
    pintaAjustosQuimica();
  }

  function restauraLimitsQuimica() {
    for (var i = 0; i < QUIMICA.length; i++) {
      var q = QUIMICA[i];
      if (control.quimica[q.id]) { control.quimica[q.id].limit = q.usos; }
    }
    desaControl();
    pintaQuimica();
    pintaAjustosQuimica();
  }

  function pintaDonacions() {
    if (!el.blocDonacions) { return; }
    el.blocDonacions.innerHTML = '';
    if (typeof DONACIONS === 'undefined' || !DONACIONS) { return; }

    var text = document.createElement('p');
    text.className = 'nota nota-curta';
    text.textContent = DONACIONS.text || '';
    el.blocDonacions.appendChild(text);

    var actius = 0;
    var metode = DONACIONS.metode || [];
    for (var i = 0; i < metode.length; i++) {
      var m = metode[i];
      if (!m) { continue; }
      if (m.url) {
        actius = actius + 1;
        var a = document.createElement('a');
        a.className = 'boto boto-ample boto-donacio';
        a.href = m.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = m.nom + (m.nota ? ' \u00b7 ' + m.nota : '');
        el.blocDonacions.appendChild(a);
      } else if (m.dada) {
        actius = actius + 1;
        var capsa = document.createElement('p');
        capsa.className = 'dada-donacio';
        var nom = document.createElement('span');
        nom.className = 'dada-nom';
        nom.textContent = m.nom;
        var dada = document.createElement('strong');
        dada.className = 'dada-numero';
        dada.textContent = m.dada;
        capsa.appendChild(nom);
        capsa.appendChild(dada);
        if (m.nota) {
          var nota = document.createElement('span');
          nota.className = 'dada-nota';
          nota.textContent = m.nota;
          capsa.appendChild(nota);
        }
        el.blocDonacions.appendChild(capsa);
      }
    }

    if (actius === 0) {
      var poc = document.createElement('p');
      poc.className = 'nota nota-curta';
      poc.textContent = 'Encara no hi ha cap via de donacio activa.';
      el.blocDonacions.appendChild(poc);
    }
  }

  /* Patrocinador principal (nivell Gold): si PATROCINADOR.nom es buit,
     no surt res ni al peu ni al panell d'ajustos. Els enllacos son
     normals: no es demana res a la xarxa fins que algu els toca. */
  function enllacPatrocinador(classe, nom, nota, url) {
    var a = document.createElement('a');
    a.className = classe;
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    var fort = document.createElement('strong');
    fort.textContent = nom;
    a.appendChild(fort);
    if (nota) {
      var petit = document.createElement('span');
      petit.textContent = nota;
      a.appendChild(petit);
    }
    return a;
  }

  function pintaPatrocinador() {
    if (typeof PATROCINADOR === 'undefined' || !PATROCINADOR) { return; }
    if (!PATROCINADOR.nom) { return; }

    var p = PATROCINADOR;
    var nom = String(p.nom);
    var url = p.url ? String(p.url) : '';

    /* peu de l'aplicacio: una linia discreta, en vermell */
    if (el.peuPatrocinador) {
      el.peuPatrocinador.innerHTML = '';
      el.peuPatrocinador.appendChild(document.createTextNode('Amb el suport de '));
      if (url) {
        var a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = nom;
        el.peuPatrocinador.appendChild(a);
      } else {
        el.peuPatrocinador.appendChild(document.createTextNode(nom));
      }
      treuClasse(el.peuPatrocinador, 'amagat');
    }

    /* panell d'ajustos */
    if (!el.blocPatrocinador) { return; }
    el.blocPatrocinador.innerHTML = '';

    var titol = document.createElement('p');
    titol.className = 'ajust-nom ajust-titol';
    titol.textContent = 'Amb el suport de';
    el.blocPatrocinador.appendChild(titol);

    var capcalera = document.createElement('p');
    capcalera.className = 'patrocinador-nom';
    capcalera.textContent = nom;
    el.blocPatrocinador.appendChild(capcalera);

    if (p.text) {
      var text = document.createElement('p');
      text.className = 'patrocinador-text';
      text.textContent = String(p.text);
      el.blocPatrocinador.appendChild(text);
    }

    if (url) {
      el.blocPatrocinador.appendChild(
        enllacPatrocinador('boto boto-patrocinador', nom, 'Visita la seva web', url));
    }

    var productes = p.productes || [];
    for (var i = 0; i < productes.length; i++) {
      var prod = productes[i];
      if (!prod || !prod.nom) { continue; }
      if (prod.url) {
        el.blocPatrocinador.appendChild(
          enllacPatrocinador('boto boto-patrocinador', String(prod.nom),
            prod.nota ? String(prod.nota) : '', String(prod.url)));
      } else {
        var senseEnllac = document.createElement('p');
        senseEnllac.className = 'patrocinador-text';
        senseEnllac.textContent = String(prod.nom) + (prod.nota ? ' \u00b7 ' + String(prod.nota) : '');
        el.blocPatrocinador.appendChild(senseEnllac);
      }
    }
  }

  /* ---------------------------------------------------------------
     Pintar la interficie
     --------------------------------------------------------------- */

  function pintaPantalla() {
    var text = formataTemps(estat.restant);
    if (el.pantalla.textContent !== text) { el.pantalla.textContent = text; }

    var percentatge = 0;
    if (estat.durada > 0) {
      percentatge = 100 * (1 - estat.restant / estat.durada);
      if (percentatge < 0) { percentatge = 0; }
      if (percentatge > 100) { percentatge = 100; }
    }
    el.farciment.style.width = percentatge.toFixed(1) + '%';
    el.barra.setAttribute('aria-valuenow', String(Math.round(percentatge)));

    /* etiqueta del bany */
    if (estat.cicle) {
      el.etiquetaBany.textContent = estat.etiqueta + ' \u00b7 ' + (estat.pas + 1) + '/' + estat.cicle.passos.length;
    } else {
      el.etiquetaBany.textContent = estat.etiqueta;
    }

    /* boto principal */
    var textBoto = 'Inici';
    if (estat.alarma) { textBoto = 'Atura l\u2019alarma'; }
    else if (estat.actiu) { textBoto = 'Atura'; }
    if (el.botoInici.textContent !== textBoto) { el.botoInici.textContent = textBoto; }

    if (estat.alarma) {
      afegeixClasse(el.botoInici, 'boto-alarma');
      treuClasse(el.botoInici, 'boto-actiu');
    } else if (estat.actiu) {
      afegeixClasse(el.botoInici, 'boto-actiu');
      treuClasse(el.botoInici, 'boto-alarma');
    } else {
      treuClasse(el.botoInici, 'boto-actiu');
      treuClasse(el.botoInici, 'boto-alarma');
    }

    /* classes d'estat al cos de la pagina */
    if (estat.alarma) { afegeixClasse(el.cos, 'acabat'); } else { treuClasse(el.cos, 'acabat'); }
    if (estat.actiu) { treuClasse(el.cos, 'cos-parat'); } else { afegeixClasse(el.cos, 'cos-parat'); }

    /* missatge d'estat */
    var missatge = 'A punt';
    if (estat.alarma) { missatge = 'Temps acabat'; }
    else if (estat.actiu) { missatge = 'En marxa'; }
    else if (estat.restant < estat.durada && estat.restant > 0) { missatge = 'En pausa'; }
    if (el.missatge.textContent !== missatge) { el.missatge.textContent = missatge; }

    pintaActius();
  }

  function pintaActius() {
    var fitxes = el.graellaPresets.querySelectorAll('.fitxa');
    for (var i = 0; i < fitxes.length; i++) {
      if (fitxes[i].getAttribute('data-preset') === estat.preset && !estat.cicle) {
        afegeixClasse(fitxes[i], 'fitxa-activa');
      } else {
        treuClasse(fitxes[i], 'fitxa-activa');
      }
    }
    var cicles = el.graellaCicles.querySelectorAll('.fitxa');
    for (var j = 0; j < cicles.length; j++) {
      if (estat.cicle && cicles[j].getAttribute('data-cicle') === estat.cicle.id) {
        afegeixClasse(cicles[j], 'fitxa-activa');
      } else {
        treuClasse(cicles[j], 'fitxa-activa');
      }
    }
    pintaPassos();
  }

  function pintaPassos() {
    var contenidor = el.passosCicle;
    contenidor.innerHTML = '';
    if (!estat.cicle) { return; }
    for (var i = 0; i < estat.cicle.passos.length; i++) {
      var p = cercaPreset(estat.cicle.passos[i]);
      var xip = document.createElement('span');
      xip.className = 'pas';
      if (i < estat.pas) { xip.className = 'pas pas-fet'; }
      if (i === estat.pas) { xip.className = 'pas pas-actiu'; }
      xip.textContent = (p ? p.nom : '') + ' ' + formataTemps(p ? p.segons : 0);
      contenidor.appendChild(xip);
    }
  }

  function pintaReguladors() {
    el.valorMinuts.textContent = dosDigits(aMida.minuts);
    el.valorSegons.textContent = dosDigits(aMida.segons);
  }

  function bloquejaReguladors(bloquejat) {
    var ids = ['menys-minuts', 'mes-minuts', 'menys-segons', 'mes-segons', 'menys-segon', 'mes-segon'];
    for (var i = 0; i < ids.length; i++) {
      var b = document.getElementById(ids[i]);
      if (b) { b.disabled = !!bloquejat; }
    }
  }

  /* ---------------------------------------------------------------
     Construccio de les graelles
     --------------------------------------------------------------- */

  function creaFitxa(nom, temps, nota, ample) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = ample ? 'fitxa fitxa-ample' : 'fitxa';

    var s1 = document.createElement('span');
    s1.className = 'fitxa-nom';
    s1.textContent = nom;

    var s2 = document.createElement('span');
    s2.className = 'fitxa-temps';
    s2.textContent = temps;

    var s3 = document.createElement('span');
    s3.className = 'fitxa-nota';
    s3.textContent = nota;

    b.appendChild(s1);
    b.appendChild(s2);
    b.appendChild(s3);
    return b;
  }

  function pintaGraellaPresets() {
    el.graellaPresets.innerHTML = '';
    for (var i = 0; i < PRESETS.length; i++) {
      (function (p) {
        var b = creaFitxa(p.nom, formataTemps(p.segons), p.nota, false);
        b.setAttribute('data-preset', p.id);
        b.setAttribute('aria-label', p.nom + ', ' + formataTemps(p.segons));
        b.onclick = function () { seleccionaPreset(p.id); };
        el.graellaPresets.appendChild(b);
      })(PRESETS[i]);
    }
  }

  function pintaGraellaCicles() {
    el.graellaCicles.innerHTML = '';
    for (var i = 0; i < CICLES.length; i++) {
      (function (c) {
        var total = 0;
        for (var k = 0; k < c.passos.length; k++) {
          var p = cercaPreset(c.passos[k]);
          total += p ? p.segons : 0;
        }
        var b = creaFitxa(c.nom, formataTemps(total) + ' en total', c.nota, true);
        b.setAttribute('data-cicle', c.id);
        b.setAttribute('aria-label', c.nom + ', ' + formataTemps(total) + ' en total');
        b.onclick = function () { seleccionaCicle(c.id); };
        el.graellaCicles.appendChild(b);
      })(CICLES[i]);
    }
  }

  /* ---------------------------------------------------------------
     Seleccio de temps
     --------------------------------------------------------------- */

  function paraRellotge() {
    if (bucleId) { clearInterval(bucleId); bucleId = null; }
    estat.actiu = false;
    alliberaVigilancia();
  }

  function aturaTot() {
    paraRellotge();
    estat.alarma = false;
    So.aturaAlarma();
  }

  function seleccionaPreset(id) {
    var p = cercaPreset(id);
    if (!p) { return; }
    aturaTot();
    estat.cicle = null;
    estat.preset = id;
    estat.pas = 0;
    estat.durada = p.segons;
    estat.restant = p.segons;
    estat.etiqueta = p.nom;
    estat.darrerEnter = -1;
    bloquejaReguladors(false);
    pintaPantalla();
  }

  function seleccionaCicle(id) {
    var c = cercaCicle(id);
    if (!c) { return; }
    aturaTot();
    estat.cicle = c;
    estat.preset = null;
    estat.pas = 0;
    carregaPas(0);
    bloquejaReguladors(false);
    pintaPantalla();
  }

  function carregaPas(index) {
    var p = cercaPreset(estat.cicle.passos[index]);
    estat.pas = index;
    estat.durada = p ? p.segons : 0;
    estat.restant = estat.durada;
    estat.etiqueta = p ? p.nom : '';
    estat.darrerEnter = -1;
  }

  function aplicaTempsAMida() {
    aturaTot();
    estat.cicle = null;
    estat.preset = null;
    estat.pas = 0;
    estat.durada = aMida.minuts * 60 + aMida.segons;
    estat.restant = estat.durada;
    estat.etiqueta = 'Temps a mida';
    estat.darrerEnter = -1;
    pintaReguladors();
    pintaPantalla();
  }

  /* ---------------------------------------------------------------
     El rellotge
     --------------------------------------------------------------- */

  /* La vigilancia de la pantalla viu a vigilancia.js: fa servir el Screen
     Wake Lock quan hi es i, si no (iOS vell), un video en bucle. */
  function demanaVigilancia() {
    try { Vigilancia.demana(); } catch (e) { /* res */ }
  }

  function alliberaVigilancia() {
    try { Vigilancia.allibera(); } catch (e) { /* res */ }
  }

  function potserTic(enter) {
    if (ajustos.tic === 'mai') { return; }
    if (ajustos.tic === 'finals' && enter > 15) { return; }
    if (enter <= 5 && enter > 0) {
      So.bip(1320, 90, 0.5);
    } else if (enter <= 10 && enter > 5) {
      So.tic();
    } else if (enter > 10) {
      So.tic();
    }
  }

  function bucle() {
    if (!estat.actiu) { return; }
    var ara = new Date().getTime();
    var restant = (estat.fiA - ara) / 1000;
    if (restant < 0) { restant = 0; }
    estat.restant = restant;

    var enter = Math.ceil(restant);
    if (enter !== estat.darrerEnter) {
      estat.darrerEnter = enter;
      if (enter > 0) { potserTic(enter); }
    }

    pintaPantalla();

    if (restant <= 0) { acaba(); }
  }

  function acaba() {
    var nomBany = estat.etiqueta;
    var segonsBany = estat.durada;
    var idBany = null;
    if (estat.cicle) { idBany = estat.cicle.passos[estat.pas]; }
    else if (estat.preset) { idBany = estat.preset; }

    /* Hi ha un pas mes dins del cicle? */
    if (estat.cicle && estat.pas < estat.cicle.passos.length - 1) {
      registraBany(idBany, nomBany, segonsBany);
      So.senyalCanvi();
      carregaPas(estat.pas + 1);
      estat.fiA = new Date().getTime() + estat.durada * 1000;
      pintaPantalla();
      return;
    }
    registraBany(idBany, nomBany, segonsBany);
    paraRellotge();
    estat.restant = 0;
    estat.alarma = true;
    So.engegaAlarma();
    pintaPantalla();
  }

  function inicia(saltAvis) {
    if (estat.alarma) { aturaAlarma(); return; }
    if (estat.actiu) { atura(); return; }
    if (estat.restant <= 0.05) { estat.restant = estat.durada; }
    if (estat.durada <= 0) { return; }
    if (saltAvis !== true && ajustos.avis === 'sempre' && !avisVist) {
      obreAvis();
      return;
    }
    avisVist = true;
    tancaAvis();
    So.desbloqueja();
    estat.actiu = true;
    estat.darrerEnter = Math.ceil(estat.restant);
    estat.fiA = new Date().getTime() + estat.restant * 1000;
    demanaVigilancia();
    if (bucleId) { clearInterval(bucleId); }
    bucleId = setInterval(bucle, 60);
    bloquejaReguladors(true);
    pintaPantalla();
  }

  function atura() {
    if (!estat.actiu) { return; }
    var ara = new Date().getTime();
    estat.restant = (estat.fiA - ara) / 1000;
    if (estat.restant < 0) { estat.restant = 0; }
    paraRellotge();
    pintaPantalla();
  }

  function reinicia() {
    aturaTot();
    if (estat.cicle) {
      carregaPas(0);
      bloquejaReguladors(false);
    } else if (estat.preset) {
      var p = cercaPreset(estat.preset);
      estat.durada = p ? p.segons : estat.durada;
      estat.restant = estat.durada;
      estat.darrerEnter = -1;
      bloquejaReguladors(false);
    } else {
      estat.durada = aMida.minuts * 60 + aMida.segons;
      estat.restant = estat.durada;
      estat.darrerEnter = -1;
      bloquejaReguladors(false);
    }
    pintaPantalla();
  }

  function aturaAlarma() {
    So.aturaAlarma();
    estat.alarma = false;
    if (estat.cicle) { carregaPas(0); }
    else { estat.restant = estat.durada; estat.darrerEnter = -1; }
    pintaPantalla();
  }

  /* ---------------------------------------------------------------
     Ajustos: panell
     --------------------------------------------------------------- */

  function obreAjustos() {
    treuClasse(el.panell, 'amagat');
    treuClasse(el.fonsPanell, 'amagat');
    el.botoTanca.focus();
  }

  function tancaAjustos() {
    afegeixClasse(el.panell, 'amagat');
    afegeixClasse(el.fonsPanell, 'amagat');
    el.botoAjustos.focus();
  }

  function panellObert() {
    return !teClasse(el.panell, 'amagat');
  }

  /* ---------------------------------------------------------------
     Esdeveniments
     --------------------------------------------------------------- */

  function connecta() {
    el.botoInici.onclick = inicia;
    el.botoReinicia.onclick = reinicia;

    el.botoAjustos.onclick = function () {
      if (panellObert()) { tancaAjustos(); } else { obreAjustos(); }
    };
    el.botoTanca.onclick = tancaAjustos;
    el.fonsPanell.onclick = tancaAjustos;

    el.lliscadorLlum.oninput = el.lliscadorLlum.onchange = function () {
      ajustos.llum = parseInt(el.lliscadorLlum.value, 10) || 65;
      aplicaAjustos();
      desaAjustos();
    };
    el.lliscadorVolum.oninput = el.lliscadorVolum.onchange = function () {
      ajustos.volum = parseInt(el.lliscadorVolum.value, 10);
      if (isNaN(ajustos.volum)) { ajustos.volum = 60; }
      aplicaAjustos();
      desaAjustos();
    };

    var opcions = el.panell.querySelectorAll('.boto-opcio');
    for (var i = 0; i < opcions.length; i++) {
      (function (boto) {
        boto.onclick = function () {
          ajustos.tic = boto.getAttribute('data-tic');
          aplicaAjustos();
          desaAjustos();
        };
      })(opcions[i]);
    }

    if (el.botoAvisEngega) {
      el.botoAvisEngega.onclick = function () {
        tancaAvis();
        inicia(true);
      };
    }
    if (el.botoAvisMai) {
      el.botoAvisMai.onclick = function () {
        ajustos.avis = 'mai';
        desaAjustos();
        aplicaAjustos();
        tancaAvis();
        inicia(true);
      };
    }
    var botonsAvis = el.panell.querySelectorAll('[data-avis]');
    for (var a = 0; a < botonsAvis.length; a++) {
      (function (boto) {
        boto.onclick = function () {
          ajustos.avis = boto.getAttribute('data-avis');
          aplicaAjustos();
          desaAjustos();
        };
      })(botonsAvis[a]);
    }

    el.botoRestauraQuimica.onclick = restauraLimitsQuimica;

    el.botoDesplegaRegistre.onclick = function () {
      if (teClasse(el.blocRegistre, 'amagat')) {
        treuClasse(el.blocRegistre, 'amagat');
        el.botoDesplegaRegistre.setAttribute('aria-expanded', 'true');
        el.botoDesplegaRegistre.textContent = 'Amaga el registre d\u2019us';
      } else {
        afegeixClasse(el.blocRegistre, 'amagat');
        el.botoDesplegaRegistre.setAttribute('aria-expanded', 'false');
        el.botoDesplegaRegistre.textContent = 'Mostra el registre d\u2019us';
      }
    };
    el.botoBuidaRegistre.onclick = function () {
      if (!window.confirm('Vols buidar el registre d\u2019us? Els comptadors de quimica no es toquen.')) { return; }
      control.registre = [];
      desaControl();
      pintaRegistre();
    };
    el.botoExportaRegistre.onclick = exportaCsv;

    el.botoProvaSo.onclick = function () {
      So.desbloqueja();
      So.bip(1760, 130, 0.62);
      setTimeout(function () { So.bip(1320, 200, 0.62); }, 220);
    };

    /* reguladors de minuts i segons */
    document.getElementById('menys-minuts').onclick = function () {
      if (estat.actiu) { return; }
      aMida.minuts = Math.max(0, aMida.minuts - 1);
      aplicaTempsAMida();
    };
    document.getElementById('mes-minuts').onclick = function () {
      if (estat.actiu) { return; }
      var total = aMida.minuts * 60 + aMida.segons + 60;
      if (total > 99 * 60 + 59) { return; }
      aMida.minuts = aMida.minuts + 1;
      aplicaTempsAMida();
    };
    document.getElementById('menys-segons').onclick = function () {
      if (estat.actiu) { return; }
      var total = aMida.minuts * 60 + aMida.segons - 5;
      if (total < 0) { return; }
      aMida.minuts = Math.floor(total / 60);
      aMida.segons = total % 60;
      aplicaTempsAMida();
    };
    document.getElementById('mes-segons').onclick = function () {
      if (estat.actiu) { return; }
      var total = aMida.minuts * 60 + aMida.segons + 5;
      if (total > 99 * 60 + 59) { return; }
      aMida.minuts = Math.floor(total / 60);
      aMida.segons = total % 60;
      aplicaTempsAMida();
    };
    document.getElementById('menys-segon').onclick = function () {
      if (estat.actiu) { return; }
      var total = aMida.minuts * 60 + aMida.segons - 1;
      if (total < 0) { return; }
      aMida.minuts = Math.floor(total / 60);
      aMida.segons = total % 60;
      aplicaTempsAMida();
    };
    document.getElementById('mes-segon').onclick = function () {
      if (estat.actiu) { return; }
      var total = aMida.minuts * 60 + aMida.segons + 1;
      if (total > 99 * 60 + 59) { return; }
      aMida.minuts = Math.floor(total / 60);
      aMida.segons = total % 60;
      aplicaTempsAMida();
    };

    /* desbloqueig de l'audio al primer toc */
    var desbloquejat = false;
    function primerToc() {
      if (desbloquejat) { return; }
      desbloquejat = true;
      So.desbloqueja();
      document.removeEventListener('touchstart', primerToc, true);
      document.removeEventListener('click', primerToc, true);
    }
    document.addEventListener('touchstart', primerToc, true);
    document.addEventListener('click', primerToc, true);

    /* teclat */
    document.addEventListener('keydown', function (e) {
      var codi = e.keyCode || e.which;
      if (codi === 27) { if (panellObert()) { tancaAjustos(); } return; }
      var desti = e.target || {};
      var etiqueta = (desti.tagName || '').toUpperCase();
      if (etiqueta === 'INPUT') { return; }
      if (codi === 32) { e.preventDefault(); inicia(); return; }
      if (codi === 82 || codi === 114) { e.preventDefault(); reinicia(); return; }
      if (codi === 65 || codi === 97) { e.preventDefault(); if (panellObert()) { tancaAjustos(); } else { obreAjustos(); } return; }
    });

    /* tornada de segon pla: el rellotge es recalcula a partir de l'hora */
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && estat.actiu) { bucle(); }
    });
  }

  /* ---------------------------------------------------------------
     Engegada
     --------------------------------------------------------------- */

  function registraServiceWorker() {
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.register &&
          window.location.protocol.indexOf('http') === 0) {
        var p = navigator.serviceWorker.register('sw.js');
        if (p && p['catch']) { p['catch'](function () {}); }
      }
    } catch (e) { /* navegadors vells: la pagina funciona igualment */ }
  }

  /* Dreceres de la icona (manifest): index.html#revelat-rc, #atur, #cicle-rc */
  function llegeixDrecera() {
    var hash = (window.location.hash || '').replace(/^#/, '');
    if (!hash) { return false; }
    if (cercaPreset(hash)) { seleccionaPreset(hash); return true; }
    if (cercaCicle(hash)) { seleccionaCicle(hash); return true; }
    return false;
  }

  function init() {
    carregaAjustos();
    carregaControl();
    pintaGraellaPresets();
    pintaGraellaCicles();
    pintaQuimica();
    pintaRegistre();
    pintaAjustosQuimica();
    pintaDonacions();
    pintaPatrocinador();
    pintaReguladors();
    connecta();
    aplicaAjustos();
    if (!llegeixDrecera()) { seleccionaPreset('revelat-rc'); }
    registraServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
