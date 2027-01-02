---
title: "Rellotge de laboratori"
seo_title: "Rellotge de laboratorio: temporizador de cuarto oscuro con luz roja | LinuxBCN"
slug: "rellotge-laboratori"
weight: 4
year: 2026
date: 2026-12-22
client: "proyecto propio"
sector: "fotografía"
description: "Temporizador de cuarto oscuro con luz roja para revelar papel fotográfico. Funciona sin internet y en cualquier dispositivo con navegador web. Software libre."
lastmod: "2026-12-22"
draft: true
serveis: ["aplicacio-web", "cas-propi"]
etiquetes: ["WebApp", "ProgramariLliure"]
web: "https://112books.github.io/rellotge-laboratori/"
image: "01-rellotge-laboratori-tableta.png"
---

## Un temporizador que no vela el papel

En el cuarto oscuro, la pantalla del móvil es un problema: la luz blanca vela el papel. El Rellotge de laboratori usa **solo negro y rojo**, como la luz de seguridad, y permite bajar la luminosidad hasta el 15 % para que casi no se note.

Las cifras son grandes (hasta 200 px), los botones también —para acertarlos con las manos húmedas— y todo se puede hacer con una mano y sin mirar casi.

{{< gallery "01-rellotge-laboratori.png" "05-en-marxa.png" >}}

---

## Tiempos de revelado, ciclos y alarma

Sale con los tiempos típicos a 20 °C ya puestos: **revelado de papel RC (1 min)**, **revelado de fibra (3 min)**, **baño de paro (30 s)**, **fijado (5 min)**, **lavado RC (5 min)** y **lavado de fibra (30 min)**. Los tiempos se pueden cambiar en un segundo con los reguladores de minutos y segundos.

Con un toque también se puede lanzar un **ciclo completo** —revelado, paro, fijado y lavado— y el temporizador encadena los baños solo, con una señal sonora en cada cambio, sin tocar nada con las manos dentro de la cubeta.

Cuando se acaba el tiempo, la **alarma** suena hasta que la paras. Durante la cuenta atrás hay un **tic moderado cada segundo** (se puede elegir: siempre, los últimos 15 segundos o nunca).

---

## Control horario y consumo de química

Cada baño terminado queda apuntado en un **registro** con la fecha y la duración, que se puede exportar en CSV. Y lo más útil: el temporizador lleva la **cuenta de las copias** que han pasado por cada baño y avisa cuando la disolución de trabajo está agotada.

Los límites de partida son los que recomienda el fabricante para 1 litro y copias de 20×25 cm (ILFORD MULTIGRADE 1+9, 100 copias; ILFOSTOP 1+19, 60 copias de papel RC; RAPID FIXER 1+4, 40 copias), y se pueden adaptar a tu química y a tu manera de trabajar.

{{< gallery "02-control-horari.png" "04-ajustos-quimica.png" >}}

---

## Ninguna notificación velará tu papel

Hay un riesgo que no es el temporizador: una ventana de WhatsApp o una llamada que entra enciende la pantalla y vela la copia. Ninguna aplicación web puede silenciar las notificaciones del teléfono, por eso el temporizador, antes de lanzar una cuenta atrás, te recuerda que pongas el dispositivo en **modo avión** o en **No molestar**. El recordatorio sale una vez por sesión y se puede desactivar desde el panel de ajustes.

---

## Funciona sin internet (y en dispositivos antiguos)

Una vez cargado, el temporizador funciona **sin ninguna conexión**: se puede instalar en la pantalla de inicio como una aplicación y no hace ni una sola petición a internet. Sin cuenta de usuario, sin servidor, sin datos que salgan del dispositivo: los ajustes y el registro se quedan en el navegador.

Se puede usar en **cualquier dispositivo con navegador web**: móvil, tableta u ordenador, sea Android, iPhone o iPad, Windows, macOS o Linux. No es ninguna aplicación de una sola plataforma ni hay que instalarla de ninguna tienda.

También está hecho para **dispositivos antiguos**: funciona con iOS 9, con pantallas de 320 px y con cualquier navegador reciente, porque no usa ninguna librería externa. Mientras el reloj corre, la aplicación intenta que la pantalla no se apague (con Screen Wake Lock o, en iOS antiguo, con un vídeo en bucle).

---

## Cómo instalarlo

1. Abre **[112books.github.io/rellotge-laboratori](https://112books.github.io/rellotge-laboratori/)** en el navegador que uses (Safari, Chrome, Firefox, Edge…). Va igual en un móvil, una tableta o un ordenador.
2. Toca **Compartir → Añadir a pantalla de inicio**. A partir de ahí se abre a pantalla completa y ya funciona sin internet.
3. Si lo quieres del todo independiente de la red: descarga el [ZIP del proyecto](https://github.com/112books/rellotge-laboratori/archive/refs/heads/main.zip) o el [archivo único HTML](https://github.com/112books/rellotge-laboratori/raw/main/dist/rellotge-laboratori.html), que lleva todo el código dentro y se abre con dos toques.
4. Para probarlo en local: `python3 eines/servidor-local.py` y abrir `http://localhost:8080`.

---

## Software libre y sin datos

Licencia **MIT**: se puede usar, copiar, modificar y redistribuir libremente, también comercialmente. El código está en [GitHub](https://github.com/112books/rellotge-laboratori), con la documentación en catalán e inglés.

Cero Google Analytics, cero scripts de terceros, cero peticiones externas. Se puede auditar entero en cinco minutos: son cuatro archivos de texto.

---

## Se puede patrocinar

Esta herramienta la usan fotógrafos de cuarto oscuro, escuelas y talleres. La proponemos entre dos: **LinuxBCN.com**, que la desarrolla y la mantiene, y **[Llumàtics](https://linuxbcn.com/ca/projectes/llumatics/)**, la escuela de fotografía química de Barcelona, que la usa en sus clases y talleres. Si tienes un negocio relacionado con la fotografía analógica —**fabricante o distribuidor de química de laboratorio, de papel fotográfico, de película, de cubetas o de material de cuarto oscuro**— puedes colaborar de tres maneras:

- **Gold · patrocinador principal (500 €/año o 50 €/mes)** — vuestro nombre o logotipo **dentro de la aplicación** (al pie y en los créditos del panel de ajustes), con un enlace específico y una **recomendación de vuestros productos** en la propia aplicación.
- **Silver · patrocinador (150 €/año o 15 €/mes)** — logotipo y enlace en esta página y en la página de Llumàtics, en los tres idiomas (catalán, castellano e inglés).
- **Suport · material para las clases** — película de cualquier formato, papel, utensilios de laboratorio y similares, que se entrega a Llumàtics para sus talleres. Vuestro nombre aparece en la lista de empresas que apoyan el proyecto.

Todo es siempre material de fotografía analógica y todo es siempre **en rojo sobre negro**: nada de ventanas, nada de rastreo, y la aplicación sigue funcionando sin internet. El mismo esquema se puede extender al **[Positivador](https://positivador.linuxbcn.com/)**, la otra aplicación del proyecto. Si os interesa, escribidnos desde la [página de contacto](/contacte/).

---

## Invítame a un chupito de Rodinal

El temporizador es gratuito y se mantiene con tiempo voluntario. Si te ha ahorrado una copia o un rato en el cuarto oscuro y quieres contribuir a pagar las horas de pruebas, escríbenos desde la [página de contacto](/contacte/) y te explicamos cómo hacerlo (Bizum o transferencia): los datos no se publican aquí.

→ [112books.github.io/rellotge-laboratori](https://112books.github.io/rellotge-laboratori/)
→ [Código fuente en GitHub](https://github.com/112books/rellotge-laboratori)
→ [Llumàtics](/projectes/llumatics/)
