# T3 - The World Looks White / The World Looks Red (ChucK)

Álvaro Bustos · Orquesta de Laptops UC 2026

App para tocar en vivo *The World Looks White* y *The World Looks Red* (Heaven Pierce Her, soundtrack de ULTRAKILL)
en la orquesta de laptops. La app completa está en **[`appcompacta/`](appcompacta/)**: es una carpeta aislada con
todo lo que necesita (no depende de nada fuera de ella).

## Abrir en Mac (lo más fácil)

Doble clic en **`appcompacta/Orquesta TWLR.app`**. No hay que instalar nada: trae ChucK y ChuGL adentro.

- La primera vez, si macOS avisa que es de un desarrollador no identificado: clic derecho → *Abrir* → *Abrir*.
- Si pregunta por la red local o conexiones entrantes: *Permitir* (es para tocar en sala).
- La carpeta `appcompacta` se puede mover o renombrar entera (por ejemplo a `Obras/The World Looks Red/`).
  La `.app` tiene que quedarse dentro de ella. Para abrirla desde otro lugar (Dock, Escritorio): clic derecho →
  *Crear alias* y mueve el alias.
- Si macOS dice que "no tiene los privilegios" (la copia perdió el permiso de ejecución), una vez en Terminal:
  `chmod +x` y arrastra `Orquesta TWLR.app/Contents/MacOS/Orquesta`, Enter.

## Abrir en Windows

Instala ChucK 1.5.5 o más nuevo (<https://chuck.stanford.edu/release/>) y doble clic en `appcompacta/tocar.bat`.

## Tocar en sala (Wi-Fi)

Quien dirige aprieta **Crear sala**; los demás **Unirse a sala**: la app encuentra sola la sala en la red y entra.
Si no la encuentra (algunas redes de universidad no dejan que los computadores se hablen), usen el hotspot de un
celular, o escriban la IP del anfitrión a mano.

Instrucciones completas de uso: [`appcompacta/README.md`](appcompacta/README.md).
Código y desarrollo: <https://github.com/Ikilly0/The-World-Looks-White-The-World-Looks-Red>
