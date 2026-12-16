# Catálogo de vehículos

Sitio estático (HTML + JS, sin servidor) con el catálogo de vehículos usados de una asesora comercial: cards por vehículo, ficha con galería, visor a pantalla completa con zoom y deslizamiento, filtros por marca y carrocería, y contacto directo por WhatsApp. Se publica con GitHub Pages.

## Archivos

| Archivo | Qué es |
|---|---|
| `datos.js` | **Lo único que se edita a mano**: datos de la asesora y de cada vehículo (precio, año, km…). |
| `fotos.js` | Índice de fotos, generado por el script. No editar. |
| `fotos/<REF>/NN.webp` | Foto grande (1600 px) y `NN-t.webp` miniatura. Sin metadatos (sin GPS). |
| `herramientas/fotos.mjs` | Convierte la carpeta original de fotos (una subcarpeta por placa) en `fotos/`. |
| `og.jpg` | Imagen que muestra WhatsApp al compartir el enlace. |

## Tareas comunes

- **Cambiar precio, km o año**: editar el vehículo en `datos.js` (números sin puntos: `87000000`).
- **Marcar vendido / ocultar**: `vendido: true` o `oculto: true` en el vehículo.
- **Agregar un carro**: crear su carpeta `PLACA/` con fotos dentro de la carpeta original, agregar la línea en `datos.js` y correr:
  ```sh
  npm install          # solo la primera vez
  npm run fotos -- ~/Downloads/carros
  ```
  Ajustes por vehículo (foto de portada, fotos movidas entre carpetas) están en `AJUSTES` dentro de `herramientas/fotos.mjs`.
- **Agregar una opinión de cliente**: solo opiniones reales y con permiso del cliente, en `testimonios` dentro de `datos.js` (la foto de la entrega va en `entregas/`). Mientras esté vacío, la página invita a dejar opiniones por WhatsApp.
- **Ver en local**: `npm run ver` y abrir http://localhost:8765
- **Enlace directo a un carro**: `https://<sitio>/#PLACA` abre su ficha (sirve para mandarlo por WhatsApp).

Publicar = `git commit` + `git push` a `main`; GitHub Pages se actualiza en 1–2 minutos.

Dominio: **https://linamarcelaescobar.online** (Namecheap → Advanced DNS: 4 registros A `@` a 185.199.108–111.153 y CNAME `www` → `evansrmp.github.io.`). El archivo `CNAME` le dice a GitHub Pages qué dominio servir.
