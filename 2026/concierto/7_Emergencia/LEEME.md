# Emergencia de fase · versión de concierto

Esta carpeta se basta sola: no depende de ningún otro archivo del repositorio.

## Para tocar

- **Director** (laptop del director, 192.168.0.100): abrir `apps/Emergencia Director.app`.
  Levanta el servidor, abre la maestra y lee el Gametrak. ⌘P abre la proyección.
- **Cada laptop**: abrir `apps/Emergencia.app`. Se conecta sola al director.

## Qué hay aquí

| | |
|---|---|
| `apps/` | las dos apps, su código (`fuente/`) y `construir.command` para recompilarlas |
| `servidor/servidor-enjambres` | el servidor que lanza Emergencia Director (páginas y central de red) |
| `obras/enjambres/` | dos archivos mínimos que el servidor necesita para reconocer esta carpeta. **No borrar** |
| `maestra.html`, `index.html`, `proyeccion.html`, `*.js`, `estilo.css` | la obra: maestra, página de las laptops, proyección y sus módulos |
| `solista.js` | la voz solista del director: suena en su laptop, con las manos en el Gametrak |
| `partitura.js` | la partitura (etapas y mensajes) y la disposición de las laptops en el arco. La escribe «guardar» en la maestra |
| `partitura.html` | la partitura para imprimir |
| `README.md` | cómo funciona todo en detalle |

Estos son los archivos que se usan en el concierto. La copia que queda en
`2026/obras/enjambres-concierto/` es solo un respaldo: cambiar algo allá no cambia nada aquí.

Las laptops de la orquesta solo necesitan `apps/Emergencia.app`; todo lo demás lo reciben por la red desde la laptop del director.
