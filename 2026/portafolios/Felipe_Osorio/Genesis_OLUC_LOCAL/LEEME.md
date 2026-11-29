# Genesis OLUC · versión local (app)

La app de escritorio de **Genesis v3** para tocar la obra en red local: una laptop abre la sala (maestro) y las demás se unen por el mismo router; al iniciar, todas parten juntas. No necesita internet.

## Descargar

Desde el release de GitHub (siempre la última versión):

- Mac con chip Apple (M1, M2, M3…): https://github.com/eepyysspp/Cover_Genesis/releases/latest/download/Genesis-mac-arm64.zip
- Mac con procesador Intel: https://github.com/eepyysspp/Cover_Genesis/releases/latest/download/Genesis-mac-x64.zip
- Windows: https://github.com/eepyysspp/Cover_Genesis/releases/latest/download/Genesis-windows-x64.zip

En el computador de Felipe los tres `.zip` también están en esta carpeta, para copiarlos a un pendrive. **No se suben al repositorio** (`.gitignore`): pesan más de 100 MB, el límite de GitHub.

## Instalar

1. Descomprime el `.zip`. En Mac, arrastra Genesis a Aplicaciones.
2. La app no está firmada por Apple: la primera vez, Ajustes del Sistema → Privacidad y seguridad → Abrir igualmente.
3. En Mac con chip Apple, si dice que está dañada, pega una vez en Terminal:
   `xattr -cr /Applications/Genesis.app && codesign --force --deep -s - /Applications/Genesis.app`
4. En Windows, si aparece «Windows protegió su PC»: Más información → Ejecutar de todas formas.
5. **Permite el acceso a la red local** cuando lo pregunte (Windows: redes privadas; Mac: «Red local»). Sin eso la sala no aparece.

## Qué hay acá

- `app/`: el servidor de la app (`main.js`) y su `package.json`, como referencia. El código completo para armarla (`node construir.js`) está en https://github.com/eepyysspp/Cover_Genesis (carpeta `app`).
- La versión online (sin instalar nada) está en `../Genesis_OLUC_ONLINE/`.
