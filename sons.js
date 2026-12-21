/* Rellotge de laboratori - motor de so
   ------------------------------------------------------------------
   Dos camins:
     1. Web Audio (iOS 6 en endavant): oscillador amb envoltant, sense
        fitxers externs.
     2. Si no hi ha Web Audio, es reprodueix un WAV incrustat en base64
        amb un element <audio>.
   Els navegadors mobils nomes deixen sonar l'audio despres d'un toc
   de l'usuari: per aixo es desbloqueja el context al primer toc.
   ------------------------------------------------------------------ */

var So = (function () {
  'use strict';

  var AudioCtx = window.AudioContext || window.webkitAudioContext;
  var ctx = null;
  var volum = 0.6;          /* 0 .. 1 */
  var alarmaActiva = false;
  var temporitzadorAlarma = null;
  var wavBip = null;
  var wavXiulet = null;

  var DADES_BIP = 'data:audio/wav;base64,UklGRk8FAABXQVZFZm10IBAAAAABAAEAESsAABErAAABAAgAZGF0YSsFAACAgIGCgoKAfnt5eXp9goaKi4mFfndycHF3f4iQlJONg3huaGdteIWSmp2YjH1uYl5hbX2PnqWkmYdzYVZWX3GInauvp5V9ZVNMUWJ7lqy3taWMb1VFRFFqiaa7wbeffl5FOkBWd5u5yMezkmxKNTJCYomvytPHqYBXNygvSnOfxdrYwZlqQCYhNFqItdTf0rCDVTEhKERvnsbc28ScbUInITNXhrPT39OzhlczISdCbZzE29zGn29EKCExVYOw0t/UtYlaNCEmQGqZwtvdyKFyRikhMFKArtDf1reLXDYiJT5nl8Da3cqkdUkqIC5QfqzP3te5jl84IyQ8ZZS+2d7LpnhLKyAtTnupzd7YvJFhOiMjOmKRvNjezal6TSwgK0t4p8ze2b6TZDwkIzhgj7rX3s6rfU8uICpJdaTK3drAlmc+JSI3XYy41t/QrYBSLyApR3OiyN3awplpQCUiNVuJttXf0bCCVDEhKEVwn8bc28SbbEImITNYh7PT39OyhVcyISdDbZ3F3NzFnm9EJyEyVoSx0t/UtIhZNCEmQWuaw9vdx6BxRighMFOBr9Hf1beKXDYiJT9ol8Ha3cmjdEgqIC9RfqzP3ta5jV43IiQ9ZpW/2d7LpXdKKyAtTnyqzt7Xu5BhOSMkO2OSvdjezKh5TCwgLEx5p8ze2L2TYzskIzlgj7vX3s6qfE8tICtKdqXK3dm/lWY9JCI3Xo241t7PrX9RLyApSHSiyd3awZhpPyUiNVuKttXf0a+CVDAhKEVxoMfc28Oaa0EmITRZh7TU39KxhFYyISdDbp3F3NzFnW5DJyEyVoWy0t/UtIdYMyEmQWybw9vcx6BwRSghMVSCr9Hf1baKWzUiJT9pmMHa3cmic0cpIC9Rf63Q39a4jF03IiU9Zpa/2d3KpXZKKiAuT32rzt7Xuo9gOSMkO2STvdnezKd5TCwgLE16qM3e2LySYzojIzlhkLvY3s2qe04tICtLd6bL3tm+lGU8JCI4X4651t7PrH5QLiAqSHSjyd3awJdoPiUiNlyLt9Xf0K6BUzAhKUZyocjd28KaakAmITRaiLXU39Kxg1UxIShEb57G3NzEnG1CJyEzV4Wy09/Ts4ZYMyEnQmycxNvcxp9wRCghMVWDsNLf1LWJWjUiJkBqmcLb3cihckcpIC9SgK7Q39a3jF02IiU+Z5bA2t3KpHVJKiAuUH2rz97Xuo5fOCMkPGSUvtney6Z4SysgLU17qc3e2LyRYjojIzpikbzY3s2pek0tICtLeKbL3tm+lGQ8JCM4X466197Pq31QLiAqSXWkyt3awJZnPiUiNl2MuNbf0K6AUi8gKUdzocjd28KZakAmIjVaibXV39Gwg1QxIShFcJ/G3NvEm2xCJiEzWIaz09/TsoVXMiEnQm2cxNzcxp5vRCchMVWEsdLf1LWIWTQhJkBrmsPb3cehckYpITBTga7R39W3i1w2IiU+aJfB2t3Jo3RIKiAuUX6sz97WuY1eOCIkPGWUv9ney6Z3SisgLU57qs7e2LuQYTkjIztjkr3Y3s2oek0sICxMeafM3tm9k2Q7JCM5YI+6197Oq3xPLiAqSnalytzXvZVnQSopPWCLs83Uxqd/WDswOFF2nLrKx7OSbk88Okllh6a8wriggWJMQkdbdpOruLanj3RcTkxWa4Sbq7CpmIJsW1RXZXiMnaalm4t5aV9dZHGBkJqemo+CdGpmaG96ho+UlI+GfXVwb3J5gIaLjIqGgXx5eHl7foGCg4KBgH8=';
  var DADES_XIULET = 'data:audio/wav;base64,UklGRuwNAABXQVZFZm10IBAAAAABAAEAESsAABErAAABAAgAZGF0YcgNAACAgIGAfnx8f4SGg313eH6Hi4Z8c3N9ipCKe29ue4yVjntraXiOmpN8Z2R1j5+XfmRecZCjnYBhWW2QqKKCX1Noj6yohV5OY46vrolcSV6Ms7SOXERYira6klw/Uoe4wJhdO0uDusaeXjZEf7vMpGAzPnq80atjLzd0vNeyZiwwbrvcuWoqKWi4375wLSdjtN7DdTAlXa/ex3szI1iq3MqBNiJTpdvOhjohTp/Z0Yw+IUma19SSQiBFlNXWl0cgQI/S2J1MITyJz9qiUCI4hMzcp1UjNX7I3axbJDF4xd6xYCYuc8HftmUoK22837trKilnuN+/cC0nYrPew3YwJV2u3cd8MyNXqdzLgjciUqTbzoc7IU2f2dGNPyBJmdfUk0MgRJTV1phIIECO0tmeTCE8iM/ao1EiOIPL3KhWIzR9yN2tWyQxd8TesmEmLnLA37dmKCtsvN+7bCsoZ7ffwHEtJmGy3sR3MCRcrt3IfTQjV6jcy4I3IlGj28+IOyFNntnSjj8gSJjX1JNEIEOT1NeZSCA/jdHZnk0hO4jO26RSIjeCy9ypVyM0fMfdrlwlMHfD3rNhJi1xv9+3Zykqa7vfvGwrKGa238ByLiZgst7EeDEkW63dyH00I1ao3MyDOCJRotrPiTwhTJ3Y0o9AIEeY1tWURCBDktTXmkkgPozR2Z9OITqHztukUyI3gcrcqlgjM3vH3a9dJTB2w96zYictcL/fuGgpKmu6371tKyhltt7Bcy4mYLHexXkxJFqs3cl+NSNVp9zMhDghUKLaz4o8IUuc2NKPQSBHl9bVlUUgQpHT15pKIT6M0dmgTiE6hs3bpVMiNoDK3apYIzN7xt6vXiUvdcLetGMnLG++37lpKSpqut+9biwnZLXewXQvJV+w3sV5MiRaq93JfzUiVKbbzYU5IU+h2tCKPSFLnNjTkEEgRpbW1ZZGIEGR09ibSiE9i9DaoU8hOYXN26ZUIjZ/yd2rWSQyesbesF4lL3TC3rVkJyxuvt+5aSopabnfvm8sJ2O03sJ1LyVesN7GejIkWavdyoA2IlSl282GOiFPoNrQiz4hSpvY05FCIEWV1daWRiBBkNPYnEshPYrQ2qFQITmEzNynVSI1f8ndrFokMnnF3rFfJi5zwd61ZSgsbr3fumoqKWi4375wLSdjtN7DdTAlXa/ex3szI1iq3MqBNiJTpdvOhjohTp/Z0Yw+IUma19SSQiBFlNXWl0cgQI/S2J1MITyJz9qiUCI4hMzcp1UjNX7I3axbJDF4xd6xYCYuc8HftmUoK22837trKilnuN+/cC0nYrPew3YwJV2u3cd8MyNXqdzLgjciUqTbzoc7IU2f2dGNPyBJmdfUk0MgRJTV1phIIECO0tmeTCE8iM/ao1EiOIPL3KhWIzR9yN2tWyQxd8TesmEmLnLA37dmKCtsvN+7bCsoZ7ffwHEtJmGy3sR3MCRcrt3IfTQjV6jcy4I3IlGj28+IOyFNntnSjj8gSJjX1JNEIEOT1NeZSCA/jdHZnk0hO4jO26RSIjeCy9ypVyM0fMfdrlwlMHfD3rNhJi1xv9+3Zykqa7vfvGwrKGa238ByLiZgst7EeDEkW63dyH00I1ao3MyDOCJRotrPiTwhTJ3Y0o9AIEeY1tWURCBDktTXmkkgPozR2Z9OITqHztukUyI3gcrcqlgjM3vH3a9dJTB2w96zYictcL/fuGgpKmu6371tKyhltt7Bcy4mYLHexXkxJFqs3cl+NSNVp9zMhDghUKLaz4o8IUuc2NKPQSBHl9bVlUUgQpHT15pKIT6M0dmgTiE6hs3bpVMiNoDK3apYIzN7xt6vXiUvdcLetGMnLG++37lpKSpqut+9biwnZLXewXQvJV+w3sV5MiRaq93JfzUiVKbbzYU5IU+h2tCKPSFLnNjTkEEgRpbW1ZZGIEGR09ibSiE9... (line truncated to 2000 chars)';

  /* ---------- Web Audio ---------- */

  function creaContext() {
    if (ctx || !AudioCtx) { return ctx; }
    try {
      ctx = new AudioCtx();
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  function desbloqueja() {
    var c = creaContext();
    if (!c) { return; }
    try {
      if (c.state === 'suspended' && c.resume) { c.resume(); }
      /* buffer silent: desbloqueja l'audio a iOS */
      var buf = c.createBuffer(1, 1, 22050);
      var src = c.createBufferSource();
      src.buffer = buf;
      src.connect(c.destination);
      if (src.start) { src.start(0); } else if (src.noteOn) { src.noteOn(0); }
    } catch (e) { /* res a fer */ }
  }

  function tocaAmbWebAudio(freq, duradaMs, guany) {
    var c = creaContext();
    if (!c) { return false; }
    try {
      if (c.state === 'suspended' && c.resume) { c.resume(); }
      var ara = c.currentTime;
      var durada = duradaMs / 1000;
      var osc = c.createOscillator();
      var g = c.createGain();
      osc.type = 'sine';
      if (osc.frequency.setValueAtTime) {
        osc.frequency.setValueAtTime(freq, ara);
      } else {
        osc.frequency.value = freq;
      }
      /* envoltant per evitar clics */
      g.gain.setValueAtTime(0.0001, ara);
      g.gain.linearRampToValueAtTime(guany, ara + 0.012);
      g.gain.setValueAtTime(guany, ara + Math.max(0.03, durada - 0.03));
      g.gain.linearRampToValueAtTime(0.0001, ara + durada);
      osc.connect(g);
      g.connect(c.destination);
      osc.start(ara);
      osc.stop(ara + durada + 0.02);
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---------- Camí de reserva: WAV incrustat ---------- */

  function tocaAmbEtiqueta(dades, guany) {
    try {
      if (!wavBip) { wavBip = new Audio(DADES_BIP); wavBip.preload = 'auto'; }
      if (!wavXiulet) { wavXiulet = new Audio(DADES_XIULET); wavXiulet.preload = 'auto'; }
      var el = (dades === 'xiulet') ? wavXiulet : wavBip;
      el.volume = Math.max(0, Math.min(1, guany * 2));
      try { el.currentTime = 0; } catch (e2) { /* ignora */ }
      var p = el.play();
      if (p && p['catch']) { p['catch'](function () {}); }
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---------- API publica ---------- */

  function bip(freq, duradaMs, guany) {
    var g = (typeof guany === 'number' ? guany : 0.5) * volum;
    if (g <= 0) { return; }
    if (!tocaAmbWebAudio(freq, duradaMs, g)) {
      tocaAmbEtiqueta(duradaMs > 200 ? 'xiulet' : 'bip', g);
    }
  }

  function tic() {
    bip(1000, 70, 0.32);
  }

  function senyalCanvi() {
    /* dos bips curts: canvi de bany en una sequencia */
    bip(1320, 90, 0.5);
    setTimeout(function () { bip(1760, 90, 0.5); }, 150);
  }

  function pautaAlarma() {
    bip(1760, 130, 0.62);
    setTimeout(function () { bip(1760, 130, 0.62); }, 190);
    setTimeout(function () { bip(1760, 130, 0.62); }, 380);
    setTimeout(function () { bip(1320, 220, 0.62); }, 570);
  }

  function engegaAlarma() {
    if (alarmaActiva) { return; }
    alarmaActiva = true;
    pautaAlarma();
    temporitzadorAlarma = setInterval(pautaAlarma, 1400);
  }

  function aturaAlarma() {
    alarmaActiva = false;
    if (temporitzadorAlarma) {
      clearInterval(temporitzadorAlarma);
      temporitzadorAlarma = null;
    }
  }

  function posaVolum(v) {
    volum = Math.max(0, Math.min(1, v));
  }

  function esAlarmaActiva() { return alarmaActiva; }

  return {
    desbloqueja: desbloqueja,
    bip: bip,
    tic: tic,
    senyalCanvi: senyalCanvi,
    engegaAlarma: engegaAlarma,
    aturaAlarma: aturaAlarma,
    posaVolum: posaVolum,
    esAlarmaActiva: esAlarmaActiva
  };
})();
