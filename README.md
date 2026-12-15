# dnxploit.github.io

Portfolio personal de Daniel Pérez, construido con [Astro](https://astro.build) + Tailwind CSS y publicado en GitHub Pages.

## Secciones

| Ruta | Contenido |
|---|---|
| `/` | Inicio: nombre, logo/foto y frase de marca |
| `/sobre-mi/` | Historia personal, DAFO y hoja de ruta |
| `/cv/` | CV en PDF (descarga) y CV visual (infografía) |
| `/proyectos/` | Proyectos y experiencias (personales, académicas, profesionales) |
| `/proyectos/<caso>/` | Casos de estudio en Markdown (`src/content/casos/`) |
| `/contacto/` | Email, LinkedIn, GitHub y formulario opcional (Formspree) |

## Editar contenido

Casi todo sale de **`src/data/profile.ts`**: datos personales, bio, DAFO, competencias, formación, idiomas y proyectos. Las líneas con `TODO` son las que faltan por completar.

- **CV en PDF:** ver la sección "CV en PDF" más abajo.
- **Foto:** copia la imagen a `public/img/` y pon su ruta en `profile.photo`.
- **Formulario:** crea un formulario gratis en formspree.io y pega su ID en `profile.formspreeId`.
- **Nuevo caso de estudio:** añade un `.md` en `src/content/casos/` (mismo frontmatter que el existente).

## Comandos

```bash
npm install
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera dist/
```

## Despliegue

Cada push a `main` publica la web con GitHub Actions (`.github/workflows/deploy.yml`).
En **Settings → Pages**, la fuente debe ser **GitHub Actions**.

## CV en PDF

La fuente es `cv/cv.html` (no se publica en la web). Tras editarla, regenera el PDF:

```bash
google-chrome --headless=new --no-pdf-header-footer --print-to-pdf=public/cv/CV-Daniel-Perez.pdf "file://$PWD/cv/cv.html"
```
