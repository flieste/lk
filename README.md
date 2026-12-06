# Simulador Privado de Perfil de LinkedIn

Aplicación web privada hecha con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** y **lucide-react** que replica la vista de perfil de LinkedIn para redactar, probar y previsualizar tu perfil profesional antes de publicarlo.

- Sin backend ni base de datos: todos los cambios se guardan automáticamente en `localStorage`.
- Sin analytics ni servicios externos.
- Protegida con **HTTP Basic Auth** mediante `middleware.ts`, `<meta name="robots" content="noindex, nofollow">` y `public/robots.txt`.

---

## Requisitos

- Node.js 18.17 o superior
- npm 9 o superior

---

## Cómo correrlo en local

1. **Instalá las dependencias:**

   ```bash
   npm install
   ```

2. **Configurá tus credenciales privadas:**

   Copiá el archivo `.env.example` a `.env.local` y elegí tu usuario y contraseña:

   ```bash
   cp .env.example .env.local
   ```

   Editá `.env.local`:

   ```env
   SITE_USER=tu-usuario
   SITE_PASSWORD=tu-clave-segura
   ```

   > **Importante:** El middleware bloquea el acceso devolviendo `401` si `SITE_USER` o `SITE_PASSWORD` no están definidos.

3. **Levantá el servidor de desarrollo:**

   ```bash
   npm run dev
   ```

4. Abrí [http://localhost:3000](http://localhost:3000) e ingresá el usuario y la contraseña configurados en `.env.local`.

---

## Cómo reemplazar el logo por el oficial

El logo de la barra superior y el favicon se cargan desde:

```text
public/brand/linkedin-logo.svg
```

El proyecto incluye un SVG propio que reproduce el cuadrado azul `#0A66C2` con bordes redondeados y las letras `"in"` en blanco. Si querés usar el archivo SVG oficial de marca, simplemente reemplazá `public/brand/linkedin-logo.svg` manteniendo el mismo nombre de archivo.

---

## Cómo deployarlo en Vercel

1. Subí el proyecto a un repositorio privado de GitHub (asegurate de que `.env.local` no se suba; ya está incluido en `.gitignore`).
2. En [Vercel](https://vercel.com), hacé clic en **Add New → Project** e importá el repositorio.
3. Antes de presionar **Deploy**, abrí **Environment Variables** y cargá:
   - `SITE_USER` = tu usuario
   - `SITE_PASSWORD` = tu contraseña
4. Hacé clic en **Deploy**. No requiere ninguna configuración adicional (`next.config.mjs` y `src/middleware.ts` funcionan directamente en Vercel).

---

## Respaldo y sincronización entre dispositivos

Como la persistencia vive en `localStorage` del navegador:
- Usá **Exportar JSON** en la barra superior del editor para descargar una copia completa de tu perfil (incluyendo las imágenes comprimidas).
- Usá **Importar JSON** en otro navegador o dispositivo para restaurar tu perfil al instante.
- Usá **Modo vista previa** para ocultar todos los botones de edición y revisar el resultado final tal como se vería en LinkedIn.
