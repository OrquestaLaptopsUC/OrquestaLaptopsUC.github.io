# The World Looks White / The World Looks Red (ChucK)

Álvaro Bustos · Orquesta de Laptops UC 2026 · T3 (`appcompacta`: la app completa, aislada en esta carpeta)

La obra (código, partituras y sonidos) está dentro de `Orquesta TWLR.app/Contents/Resources/obra/`
(en Mac: clic derecho en la app → *Mostrar contenido del paquete*).

App para tocar en vivo *The World Looks White* y *The World Looks Red* (Heaven Pierce Her, soundtrack de ULTRAKILL)
en una orquesta de laptops (ramo Orquesta de Laptops UC).
Cada persona elige un instrumento y lo toca con el teclado del computador, el mouse/trackpad o un teclado MIDI.
Todos en la misma Wi-Fi pueden entrar a una sala y partir juntos.

## Instalar

### Mac

Doble clic en **`Orquesta TWLR.app`**. Es **un solo archivo** con todo adentro (la obra, los sonidos y ChucK):
no hay que instalar nada.

- Se puede copiar o mover a donde quieras: Aplicaciones, Escritorio, una carpeta `Obras/`, el Dock.
- La primera vez, si macOS avisa que es de un desarrollador no identificado: clic derecho en la app → *Abrir* →
  *Abrir* (o *Ajustes del Sistema → Privacidad y seguridad → Abrir igualmente*). Después abre con doble clic.
- Si pregunta si puede buscar dispositivos en la red local o aceptar conexiones: *Permitir* (es para la sala).
- Si dice que "no tiene los privilegios" (la copia perdió el permiso), una vez en Terminal: escribe `chmod +x `,
  arrastra la app a la ventana, agrega `/Contents/MacOS/Orquesta` y Enter.
- Si algo falla, el registro queda en `~/Library/Logs/Orquesta TWLR.log`.

### Windows

1. Instala **ChucK 1.5.5 o más nuevo** (trae ChuGL): <https://chuck.stanford.edu/release/>
2. Doble clic en **`tocar.bat`** (tiene que quedar al lado de `Orquesta TWLR.app`, que en Windows se ve como una
   carpeta: ahí adentro está la obra).

## Usar

1. **Inicio:**
   - *Practicar:* **Tocar solo**, o **Ejemplo de obra** (la obra completa, 9 minutos, tocada sola y perfecta con todos los instrumentos).
   - *Tocar en red* (todos en la misma Wi-Fi): **Crear sala**, si eres quien dirige (tu IP aparece en tu pantalla),
     o **Unirse a sala**: la app encuentra sola la sala en la red y entra (si hay más de una, eliges cuál).
     Si no la encuentra, puedes escribir la IP del anfitrión a mano.
2. **Elige tu instrumento** para cada sección y aprieta **Tocar**. La obra se toca de corrido: al terminar White
   la app pasa sola a Red (en una sala, todos en el mismo segundo). Junto a cada instrumento, un ícono dice cómo se toca:
   **teclado** (bloques que caen) o **plano** (mouse/trackpad).
   - **Cuándo entra Red:** White se corta de golpe en **2:34**, hay **1 segundo de silencio** (nadie suena) y
     **Red entra en 2:35**. Los últimos 15 s de White la app muestra arriba *PREPÁRATE · Red entra en N s* con tus
     primeras teclas de Red, y al entrar, *¡RED!*.
   - **Sección 1 (White):**
     - **Caja musical** (teclado): las notas caen y cada una dice qué tecla apretar.
     - **Violín (trémolo)** y **Synth 1** (plano): tecla `1` / `2` para la nota; con el mouse o trackpad en la zona
       izquierda (sin hacer clic), de izquierda a derecha sube la intensidad y de arriba hacia abajo baja el pitch.
     - **Zumbido** (plano): arrastra el mouse o el trackpad hacia arriba para que crezca y hacia abajo para apagarlo.
   - **Ninguno** (en White o en Red): esa sección no la tocas; ves el reloj y la app te pasa sola a la otra.
   - **Sección 2 (Red):** Órgano, Violín, Piano, Cello, Guitarra, Batería, Synth (vibrato) y Bajo, en modo juego:
     suena la parte completa, pero tú tocas una versión simplificada (un acorde o una frase es una sola tecla; los
     pasajes largos, dos teclas juntas). La **batería** es la original de la canción, de a 2 compases por bloque
     (puedes elegir batería + platillos, solo batería o solo platillos).
     Teclas: la fila de números (`` ` `` `1` … `=`); con *2 filas* se suma `Q` … `]`.
     *Guía* hace que la app toque por ti, para practicar. *Velocidad* baja el tempo (solo tocando solo).
   - **No hace falta ser exacto:** cada bloque suena en su segundo justo de la canción aunque lo aprietes un poco
     antes o después. Si lo aprietas tarde, lo que todavía debía sonar entra a tiempo.
3. **Empezar:** en una sala, solo el anfitrión da *Empezar* y todos parten a la vez, con cuenta regresiva.
   El anfitrión tiene además un **volumen para cada laptop** (en el panel de la sala): le llega a cada una al tiro.
   Si alguien sale de la sala (*Volver al inicio*) o se le cierra la app, aprieta *Unirse a sala* y vuelve solo,
   aunque la canción ya vaya andando: entra donde va el anfitrión.
   Tocando solo puedes usar *Empezar directo en Red* o *Saltar a Red*.

Para cerrar la app: botón **Salir**, arriba a la derecha.

## Tocar en sala (Wi-Fi)

Todos tocan contra el **reloj del anfitrión**: cada laptop le pregunta la hora 4 veces por segundo, mide cuánto se
demora la Wi-Fi y corrige su reloj de a poco. Así las notas de todos caen juntas (en pruebas, a ±5 ms). Si a alguien
no le llega el *Empezar* (o entra tarde a la pantalla de tocar), se une solo donde va la obra; si no le llega el
*Detener*, se detiene solo. Los invitados ven en su pantalla "Reloj sincronizado con el anfitrión".

Si no se encuentran en la red: la primera vez Windows pregunta por el Firewall, acepta *Permitir acceso*
(redes privadas); en Mac, si pregunta si `chuck` puede aceptar conexiones entrantes, acepta *Permitir*. Algunas redes de universidad no dejan que los computadores se hablen: usen el hotspot
de un celular. Puertos: UDP 47900 (anfitrión) y 47901 (invitados).

## Archivos

| Archivo | Qué es |
| --- | --- |
| `app.ck` | La app: pantallas, notas que caen, salas |
| `lib/*.ck` | Instrumentos (órgano, piano, violín, guitarra, batería, zumbido, sampler), modo juego y red (OSC) |
| `partituras/*.txt` | Notas de cada instrumento |
| `muestras/` | Muestras de instrumentos con licencia CC0 (ver abajo) |
| `herramientas/*.py` | Scripts para armar partituras y muestras (no hacen falta para tocar) |
| `pruebas/*.ck` | Pruebas que graban un WAV de cada instrumento (`chuck --silent pruebas/...`) |

## Muestras

- Piano: Steinway B de [VCSL](https://github.com/sgossner/VCSL) (CC0).
- Cello, violín de Red (solista + spiccato), violines y violas en trémolo: [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) (CC0).
- Caja musical y bajo (Finger Bass): DSoundFont V4 (dominio público).
- Guitarra: guitarra eléctrica limpia de FreePats (CC0) pasada por la captura de un amplificador Peavey 5150 (Neural Amp Modeler).
- Batería: la batería de la grabación original, separada (un trozo de la canción, solo para la presentación del ramo).

Los demás sonidos (órgano, Synth 1, synth con vibrato, zumbido de respaldo) son síntesis propia en ChucK.
