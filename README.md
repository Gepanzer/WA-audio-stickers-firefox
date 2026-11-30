<p align="center"><img src="extension/icons/icono-128.png" width="96" alt=""></p>

<h1 align="center">Stickers con sonido — Firefox / Floorp</h1>

<p align="center">Convierte un video, una imagen o un GIF en un <b>sticker con sonido</b> y envíalo desde <b>WhatsApp Web</b>.<br>Todo se procesa en tu navegador: nada se sube a otro servidor que no sea WhatsApp.</p>

<p align="center"><a href="https://addons.mozilla.org/en-US/firefox/addon/stickers-con-sonido/"><b>Instalar desde la tienda de Firefox (recomendado)</b></a></p>

<p align="center"><a href="https://github.com/Gepanzer/WA-audio-stickers-firefox/releases/download/v0.8.2/stickers-con-sonido-0.8.2-firefox.xpi">Descargar el .xpi desde GitHub Releases</a></p>

<p align="center"><sub>Fork no oficial de <a href="https://github.com/Shirtep/WA-audio-stickers">Shirtep/WA-audio-stickers</a>. El soporte para Firefox y Floorp fue hecho por <a href="https://github.com/Gepanzer">Gepanzer</a>.</sub></p>

<p align="center"><a href="#instalación"><img src="docs/img/boton-guia.png" width="282" alt="Guía de instalación"></a> <a href="https://ko-fi.com/shirtep"><img src="docs/img/boton-apoyar.png" width="282" alt="Apoyar en Ko-fi"></a></p>

<p align="center"><sub>Gratis y sin fines de lucro. Las donaciones son voluntarias.</sub></p>

> **Aviso:** proyecto personal, **no oficial**, sin relación con WhatsApp ni con Meta. Usa funciones internas de WhatsApp Web que pueden cambiar en cualquier momento, y activa en tu navegador la función de stickers con sonido, que WhatsApp está probando. Úsalo bajo tu propia responsabilidad.

## Compatibilidad

| Navegador | Estado |
|---|---|
| Firefox 140+ de escritorio | ✅ |
| Floorp 12.21+ | ✅ probado en 12.21.2 (Firefox 160.0.1) |
| Chrome / Edge / Brave | Usar el [proyecto original](https://github.com/Shirtep/WA-audio-stickers) |
| Firefox para Android | No probado |

## Instalación

Hay dos formas de instalarla:

- **Desde la tienda de Firefox (recomendado):** abrí [la ficha en addons.mozilla.org](https://addons.mozilla.org/en-US/firefox/addon/stickers-con-sonido/) y pulsá **Agregar a Firefox**. Se instala sola y se actualiza automáticamente. También funciona en Floorp.
- **Desde GitHub Releases:** descargá el `.xpi` firmado de la [última versión](https://github.com/Gepanzer/WA-audio-stickers-firefox/releases) e instalalo manualmente como se muestra abajo. Las actualizaciones son manuales.

<!-- El maintainer del fork completará esta sección con la guía paso a paso para Firefox/Floorp y sus capturas. -->

Instalación manual desde el `.xpi`:

1. Descargá el XPI firmado de la [última versión](https://github.com/Gepanzer/WA-audio-stickers-firefox/releases).
2. Abre `about:addons`, pulsa el engranaje y elige **Instalar complemento desde archivo**.
<img src="docs/img/paso1-modo-desarrollador.png">
3. Selecciona el `.xpi`.
<img src="docs/img/paso2-cargar-sin-empaquetar.png">
4.  En el diálogo “Añadir Stickers con sonido”, revisar los permisos y pulsar “Añadir”.
<img src="docs/img/paso3-añadir-extension.png">
5. Abre WhatsApp Web y recarga la pestaña.

El XPI del release está firmado, así que se instala en Firefox normal y en Floorp sin cambiar preferencias. Si usás un XPI sin firmar, solo funciona en Floorp, ESR, Developer Edition y Nightly con `xpinstall.signatures.required=false`, o como complemento temporal en Firefox normal.

Una vez instalada, el XPI original ya no es necesario: Firefox guarda la extensión en el perfil del navegador. Podés borrar o mover el archivo desde el que la instalaste.

**Actualizar:** si la instalaste desde la tienda de Firefox, se actualiza sola. Si la instalaste desde el `.xpi`, descargá el nuevo e instalalo encima. Tus ajustes se conservan.

**Desinstalar:** `about:addons` → **Stickers con sonido** → **Quitar**.

## Uso

1. Abre [web.whatsapp.com](https://web.whatsapp.com) y entra al chat donde quieres enviar el sticker.
2. Pulsa el icono de la extensión. El panel tiene tres pestañas:
   - **Video:** un video con su propio sonido.
   - **Imagen + audio:** una imagen fija con el sonido que elijas (MP3, M4A, OGG, WAV o el sonido de un video). Recortas el audio con asas sobre su forma de onda y el sticker dura lo que dure ese tramo.
   - **Video o GIF + audio:** una animación (un video sin su sonido, o un GIF) con otro audio. Si duran distinto, por defecto cada uno dura lo suyo: al tocar el sticker empiezan juntos y terminan por separado. También puedes repetir la animación o dejar quieto su último cuadro hasta que acabe el audio.

   En la pestaña **Video** hay cuatro pasos:
   1. **Video:** elige un video con sonido.
   2. **Tramo:** arrastra las asas verdes para marcar el inicio y el fin. El video muestra el cuadro exacto, y **−/+** mueven un cuadro.
   3. **Formato:** pulsa **Calcular opciones**. Aparece una tabla de resolución × fps con el peso estimado de cada combinación:
      - verde: cabe;
      - amarillo: cabe bajando la calidad;
      - ✕: no cabe;
      - ★: la recomendada.
   4. **Crear y enviar:** opcionalmente escribe el **paquete** y el **autor** (WhatsApp los muestra bajo el sticker), crea el sticker, revisa la vista previa y envíalo.
3. Desde el celular puedes marcarlo como favorito para volver a usarlo.

### Idioma

El panel y la página de registro se pueden cambiar entre español e inglés con el botón al lado de **☕ Apoyar**:

- En español, el botón dice **🌐 English**.
- En inglés, dice **🌐 Español**.

La preferencia se guarda en el navegador y se mantiene al cerrar y abrir el panel.

## Límites

| | Límite | Motivo |
|---|---|---|
| Peso del sticker | **1 MB** | El servidor de WhatsApp rechaza archivos más grandes (error 413). |
| Peso del audio | 1 MB (≈ 10 min) | Límite de WhatsApp Web para el audio del sticker. |
| Resolución | 64 a 512 px | WhatsApp usa 512 px. Más grande no se ve mejor y pesa más. |
| Fluidez | hasta 30 fps | WhatsApp solo exige que cada cuadro dure al menos 8 ms. |

Cuanto más largo es el tramo, menos resolución o fps caben en 1 MB: la tabla del paso 3 muestra qué cabe antes de crear nada.

Quien recibe el sticker necesita una versión de WhatsApp que ya reproduzca stickers con sonido. Si no la tiene, en lugar del sticker verá el aviso *«Recibiste un mensaje que no es compatible con tu versión de WhatsApp»* y tendrá que actualizar WhatsApp para verlo.

## Privacidad

- La conversión del video ocurre en tu navegador.
- La extensión guarda un **registro de diagnóstico** solo en tu navegador, con los números de teléfono ocultos y sin claves. Puedes verlo, descargarlo o borrarlo desde *Herramientas de prueba* en el panel, o con clic derecho en el icono → *Opciones*.
- La preferencia de idioma se guarda en `storage.local`.
- No hay analíticas, publicidad ni rastreo de terceros.
- No se envían datos al desarrollador. La extensión solo se comunica con `web.whatsapp.com` cuando envías un sticker.

## Requisitos

- **Firefox 140 o superior de escritorio**, o un derivado basado en esa versión como **Floorp 12.21+**.
- Una cuenta de WhatsApp abierta en WhatsApp Web.
- Permiso de acceso a `web.whatsapp.com`.

La extensión es solo para escritorio; no está probada en Firefox para Android. Para Chrome, Edge o Brave, usá el [proyecto original de Shirtep](https://github.com/Shirtep/WA-audio-stickers).

## ¿No te funciona?

1. **El navegador dice que falta el manifiesto (`manifest.json`):** elegiste la carpeta equivocada. Si instalás manualmente, el archivo debe ser el `.xpi`, no una carpeta.
2. **La extensión aparece con error o desapareció:** moviste o borraste el archivo antes de instalarla. Instalala de nuevo desde el `.xpi`.
3. **Pulsas el icono y no pasa nada:** recarga la pestaña de WhatsApp Web (F5). Las pestañas abiertas antes de instalar o actualizar la extensión no tienen los scripts nuevos.
4. **El panel muestra una versión vieja:** quitá todas las copias de **Stickers con sonido** en `about:addons`, instalá la última versión y recargá WhatsApp Web.
5. **No aparece el botón de idioma:** necesitás la versión 0.8.1 o superior y el panel recargado. El botón está al lado de **☕ Apoyar**.
6. **Firefox normal no instala el XPI:** usá la [ficha de la tienda de Firefox](https://addons.mozilla.org/en-US/firefox/addon/stickers-con-sonido/) o el XPI firmado del release. Los XPI sin firmar solo funcionan en Floorp/ESR/Developer Edition/Nightly con `xpinstall.signatures.required=false`, o como complemento temporal.
7. **En Firefox no aparece el panel:** abre `about:addons` → **Stickers con sonido** → **Permisos** y activa el acceso a `web.whatsapp.com`.
8. **Quien lo recibe ve «Recibiste un mensaje que no es compatible con tu versión de WhatsApp»:** el sticker se envió bien, pero su WhatsApp todavía no reproduce stickers con sonido. Tiene que actualizar WhatsApp desde la tienda de su celular.
9. **Tienes una versión antigua:** si la instalaste desde la tienda de Firefox, actualizá desde `about:addons`. Si la instalaste desde el `.xpi`, descargá la [última versión](https://github.com/Gepanzer/WA-audio-stickers-firefox/releases/latest) e instalala encima.

Si nada de esto lo resuelve, puede ser que tu WhatsApp Web sea distinto: WhatsApp no le da a todos la misma versión al mismo tiempo, y la extensión usa partes internas que pueden cambiar. En ese caso, repórtalo con el registro de diagnóstico.

## Reportar un problema o sugerir algo

Los reportes y sugerencias se reciben en [**Issues del fork**](https://github.com/Gepanzer/WA-audio-stickers-firefox/issues). Necesitas una cuenta de GitHub (es gratis).

Para un **problema**, incluye:

- Tu navegador y su versión, y tu sistema (Windows, macOS, Linux).
- La versión de la extensión (aparece arriba del panel).
- Qué hiciste, qué esperabas y qué pasó. Una captura ayuda mucho; tapa los chats y números que aparezcan.
- **El registro de diagnóstico**, si el problema es al usarla:
  1. Abre el panel, despliega **Herramientas de prueba** al final y pulsa **Diagnóstico**.
  2. Repite lo que falló.
  3. Pulsa **Guardar registro…** y adjunta el archivo `.json` al issue (arrástralo al cuadro de texto). Si GitHub no lo acepta, comprímelo en un ZIP.

  El registro oculta los números de teléfono y no incluye mensajes ni claves, pero sí los nombres de los archivos que elegiste y el nombre del chat al que enviaste el sticker. Ábrelo con un editor de texto y borra o cambia lo que no quieras compartir antes de adjuntarlo.

## Para desarrolladores

- [`docs/como-funciona.md`](docs/como-funciona.md): cómo se arma un sticker con sonido (protobuf, formato del audio, límites) y cómo trabaja la extensión.
- [`dev/`](dev/): páginas para probar la conversión sin WhatsApp y el video de calibración de sincronía.
- `extension/`: código de la extensión.
- Firefox: `npx web-ext lint --source-dir extension`, `npx web-ext run --source-dir extension` y `npx web-ext build --source-dir extension --artifacts-dir dist`.
- En Windows también se puede ejecutar `.\build.ps1`.
- Firmar como no listado: `npx web-ext sign --source-dir extension --channel=unlisted --api-key ... --api-secret ...`.
- Este fork añade soporte para Firefox 140+; los cambios principales están en `extension/manifest.json`, `extension/background.js`, `extension/registro.js`, `extension/src/bridge.js`, `extension/src/i18n.js` y `extension/src/convert.js`.

## Créditos

- Autor original: [Shirtep](https://github.com/Shirtep/WA-audio-stickers).
- Soporte para Firefox y Floorp, e interfaz ES/EN: [Gepanzer](https://github.com/Gepanzer).

## Licencia

Se mantiene la licencia original **PolyForm Noncommercial 1.0.0**. Consulta [`LICENSE.md`](LICENSE.md).

Se permite usar, estudiar, modificar y compartir el proyecto sin fines comerciales. No se permite venderlo ni usarlo para lucrar. Se ofrece tal cual, sin garantías.

Este fork mantiene la licencia original y acredita a Shirtep como autor original.
