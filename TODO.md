# StreamSwap — Pasos Pendientes

## 1. Probar la extensión en local

- [ ] Abre Raycast y ejecuta `Import Extension` (o usa `npm run dev` desde terminal)
- [ ] Copia un link de Spotify/Tidal/YouTube Music al portapapeles
- [ ] Busca el comando correspondiente en Raycast (e.g. "Spotify to Tidal")
- [ ] Verifica que el link convertido se copia y/o abre correctamente
- [ ] Prueba también pasando la URL como argumento del comando

## 2. Diseñar el icono

- [x] Crear un icono de 512x512 píxeles en formato PNG
- [x] Guardarlo en `assets/icon.png` (reemplaza el placeholder actual)
- [x] Fondo con color sólido o gradiente, símbolo claro (flechas de swap + nota musical, por ejemplo)
- [x] Tip: Raycast recomienda íconos simples con buen contraste sobre fondos claros y oscuros

## 3. Registrarte como desarrollador en Raycast

- [x] Crea una cuenta en https://www.raycast.com si no la tienes
- [x] Ve a https://www.raycast.com/account y verifica tu username
- [x] Actualiza el campo `"author"` en `package.json` con tu username exacto de Raycast
  - Actualmente dice `"luishermosillo"` — cámbialo si tu usuario es diferente
- [x] Ejecuta `npm run lint` y verifica que ya no sale el error de autor inválido

## 4. Odesli / song.link — API Key (opcional pero recomendado)

La API de Odesli funciona sin key, pero tiene un rate limit agresivo (~10 requests/minuto).

- [ ] Si quieres mayor cuota, contacta a Odesli para pedir una API key:
  - Email: api@odesli.co
  - O a través de su web: https://odesli.co/
- [ ] Si obtienes una key, puedes añadir una preferencia en `package.json` para que los usuarios la configuren opcionalmente, y pasarla como `?key=` en la query string de `src/utils/odesli.ts`
- [ ] Para uso personal / pocas conversiones al día, probablemente no la necesites

## 5. Preparar para publicación en la Raycast Store

La Store es un repositorio público de GitHub. Publicar una extensión = abrir un Pull Request.

- [ ] Lee la guía oficial: https://developers.raycast.com/basics/publish-an-extension
- [ ] Fork del repositorio oficial: https://github.com/raycast/extensions
- [ ] Copia tu proyecto dentro del fork en `extensions/streamswap/`
- [ ] Asegúrate de que `npm run build` y `npm run lint` pasan sin errores
- [ ] Añade capturas de pantalla (2000x1250 PNG) en la carpeta `metadata/` si quieres (recomendado, no obligatorio)
- [ ] Abre un PR al repo `raycast/extensions` con tu extensión
- [ ] El equipo de Raycast revisará el PR y te dará feedback si hay algo que ajustar

### Checklist de Raycast para la Store

- `package.json` tiene: `name`, `title`, `description`, `author`, `license` ("MIT"), `icon`, `categories`
- Todos los comandos tienen `title` y `description`
- `package-lock.json` está incluido (ya lo tienes)
- El icono es 512x512 PNG (no el placeholder)
- Sin dependencias innecesarias
- Sin `any` en TypeScript
- El README explica qué hace la extensión y cómo usarla

## 6. Subir a GitHub (tu repo personal)

- [ ] Crear repositorio en GitHub (e.g. `streamswap-raycast`)
- [ ] El repo ya está inicializado con git localmente
- [ ] Añade el remote: `git remote add origin git@github.com:TU_USUARIO/streamswap-raycast.git`
- [ ] Push: `git push -u origin main`

## 7. Mejoras futuras (no bloqueantes para publicar)

- [ ] Soporte para Apple Music, Deezer, Amazon Music (la API de Odesli ya los soporta)
- [ ] Comando genérico "Convert Link" que detecte la plataforma origen automáticamente
- [ ] Historial de conversiones recientes
- [ ] Deeplinks para abrir directamente en la app nativa en vez del navegador
