/* Rellotge de laboratori - vigilancia de la pantalla
   ------------------------------------------------------------------
   Intenta que l'aparell no es posi en repos mentre el rellotge corre.

   Dos camins:
     1. Screen Wake Lock (Chrome, Edge, Firefox i Safari 16.4 o posterior).
     2. Navegadors vells d'iOS, que no tenen Wake Lock: es reprodueix en
        bucle un video negre minuscul (1,6 kB incrustat). Mentre hi ha un
        video reproduint-se, l'iPad o l'iPhone no apaguen la pantalla.
   Si cap dels dos camins funciona, no passa res: el rellotge funciona igual.

   Us:
     Vigilancia.demana();   // en comencar el compte enrere
     Vigilancia.allibera(); // en aturar-lo
   ------------------------------------------------------------------ */

var Vigilancia = (function () {
  'use strict';

  /* Video negre de 16x16 px, 1 segon, en bucle (base64, 1,6 kB) */
  var VIDEO = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAANKbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAA+gAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAnV0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAA+gAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAPoAAAAAAABAAAAAAHtbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAAoAAAAKABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABmG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAVhzdGJsAAAAuHN0c2QAAAAAAAAAAQAAAKhhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFExhdmM2My4xLjEwMiBsaWJ4MjY0AAAAAAAAAAAAAAAAGP//AAAALmF2Y0MBQsAe/+EAFmdCwB7ZHsBEAAADAAQAAAMAUDxYuSABAAVoy4PLIAAAABBwYXNwAAAAAQAAAAEAAAAUYnRydAAAAAAAABaoAAAAAAAAABhzdHRzAAAAAAAAAAEAAAAKAAAEAAAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAAKAAAAAQAAADxzdHN6AAAAAAAAAAAAAAAKAAACgwAAAAkAAAAKAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAABRzdGNvAAAAAAAAAAEAAAN6AAAAYXVkdGEAAABZbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAbWRpcmFwcGwAAAAAAAAAAAAAAAAsaWxzdAAAACSpdG9vAAAAHGRhdGEAAAABAAAAAExhdmY2My4xLjEwMgAAAAhmcmVlAAAC3W1kYXQAAAJxBgX//23cRem95tlIt5Ys2CDZI+7veDI2NCAtIGNvcmUgMTY1IHIzMjIyIGIzNTYwNWEgLSBILjI2NC9NUEVHLTQgQVZDIGNvZGVjIC0gQ29weWxlZnQgMjAwMy0yMDI1IC0gaHR0cDovL3d3dy52aWRlb2xhbi5vcmcveDI2NC5odG1sIC0gb3B0aW9uczogY2FiYWM9MCByZWY9MyBkZWJsb2NrPTE6MDowIGFuYWx5c2U9MHgxOjB4MTExIG1lPWhleCBzdWJtZT03IHBzeT0xIHBzeV9yZD0xLjAwOjAuMDAgbWl4ZWRfcmVmPTEgbWVfcmFuZ2U9MTYgY2hyb21hX21lPTEgdHJlbGxpcz0xIDh4OGRjdD0wIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PS0yIHRocmVhZHM9MSBsb29rYWhlYWRfdGhyZWFkcz0xIHNsaWNlZF90aHJlYWRzPTAgbnI9MCBkZWNpbWF0ZT0xIGludGVybGFjZWQ9MCBibHVyYXlfY29tcGF0PTAgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0wIGtleWludD0yNTAga2V5aW50X21pbj0xMCBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmNfbG9va2FoZWFkPTQwIHJjPWNyZiBtYnRyZWU9MSBjcmY9MjMuMCBxY29tcD0wLjYwIHFwbWluPTAgcXBtYXg9NjkgcXBzdGVwPTQgaXBfcmF0aW89MS40MCBhcT0xOjEuMDAAgAAAAApliIQP8mKAAMPuAAAABUGaOB/qAAAABkGaVAf6gAAAAAVBmmA/1AAAAAVBmoA/1AAAAAVBmqA/1AAAAAVBmsA/1AAAAAVBmuA/1AAAAAVBmwA71AAAAAVBmyA31A==';

  var bloqueig = null;
  var element = null;
  var actiu = false;

  function teWakeLock() {
    return !!(navigator.wakeLock && navigator.wakeLock.request);
  }

  /* ---------- cami 1: Screen Wake Lock ---------- */

  function capturaRebuig(promesa, fet) {
    if (promesa && promesa['then']) {
      promesa['then'](fet, function () { /* res a fer */ });
    }
  }

  function demanaWakeLock() {
    try {
      capturaRebuig(navigator.wakeLock.request('screen'), function (b) {
        bloqueig = b;
      });
    } catch (e) { /* res */ }
  }

  function alliberaWakeLock() {
    try {
      if (bloqueig && bloqueig.release) {
        capturaRebuig(bloqueig.release(), function () {});
      }
    } catch (e) { /* res */ }
    bloqueig = null;
  }

  /* ---------- cami 2: video en bucle ---------- */

  function creaVideo() {
    if (element) { return element; }
    try {
      var v = document.createElement('video');
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.setAttribute('muted', '');
      v.setAttribute('loop', '');
      v.setAttribute('preload', 'auto');
      v.muted = true;
      v.loop = true;
      v.volume = 0;
      v.className = 'video-vigilancia';
      v.setAttribute('aria-hidden', 'true');
      v.src = VIDEO;
      document.body.appendChild(v);
      element = v;
    } catch (e) {
      element = null;
    }
    return element;
  }

  function engegaVideo() {
    var v = creaVideo();
    if (!v) { return false; }
    try {
      var p = v.play();
      if (p && p['catch']) { p['catch'](function () {}); }
      return true;
    } catch (e) {
      return false;
    }
  }

  function aturaVideo() {
    if (!element) { return; }
    try { element.pause(); } catch (e) { /* res */ }
  }

  /* ---------- API publica ---------- */

  function demana() {
    actiu = true;
    if (teWakeLock()) {
      demanaWakeLock();
    } else {
      engegaVideo();
    }
  }

  function allibera() {
    actiu = false;
    alliberaWakeLock();
    aturaVideo();
  }

  /* Si la pestanya torna del segon pla, el Wake Lock s'ha perdut: es demana
     un altre cop. Tambe es torna a engegar el video si li cal. */
  function revisa() {
    if (!actiu) { return; }
    if (teWakeLock()) {
      if (!bloqueig) { demanaWakeLock(); }
    } else if (element && element.paused) {
      engegaVideo();
    }
  }

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) { revisa(); }
  });

  return {
    demana: demana,
    allibera: allibera,
    revisa: revisa,
    teWakeLock: teWakeLock
  };
})();
