# T3 - The World Looks White / The World Looks Red (ChucK)

Álvaro Bustos · Orquesta de Laptops UC 2026

App para tocar en vivo *The World Looks White* y *The World Looks Red* (Heaven Pierce Her, soundtrack de ULTRAKILL)
en la orquesta de laptops. Está en **[`appcompacta/`](appcompacta/)**, aislada (no depende de nada fuera de ella):

```
appcompacta/
  Orquesta TWLR.app    ← Mac: un solo archivo con todo adentro (obra, sonidos y ChucK). Doble clic.
  tocar.bat            ← Windows (con ChucK instalado): abre la obra que está dentro de la .app
  README.md            ← cómo se usa
```

## Abrir en Mac

Doble clic en **`appcompacta/Orquesta TWLR.app`**. No hay que instalar nada, y se puede copiar o mover a cualquier
parte (Aplicaciones, Escritorio, `Obras/`, el Dock).

- La primera vez, si macOS avisa que es de un desarrollador no identificado: clic derecho → *Abrir* → *Abrir*.
- Si pregunta por la red local o conexiones entrantes: *Permitir* (es para tocar en sala).

## Abrir en Windows

Instala ChucK 1.5.5 o más nuevo (<https://chuck.stanford.edu/release/>) y doble clic en `appcompacta/tocar.bat`.

## Tocar en sala (Wi-Fi)

Quien dirige aprieta **Crear sala**; los demás **Unirse a sala**: la app encuentra sola la sala en la red y entra.
Si no la encuentra (algunas redes de universidad no dejan que los computadores se hablen), usen el hotspot de un
celular, o escriban la IP del anfitrión a mano.

Instrucciones completas de uso: [`appcompacta/README.md`](appcompacta/README.md).
Código y desarrollo: <https://github.com/Ikilly0/The-World-Looks-White-The-World-Looks-Red>
