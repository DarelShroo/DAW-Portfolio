# DAW-Portfolio

Ciclo de Desarrollo de Aplicaciones Web (DAW, 2024-2025): apuntes, ejercicios, cursos y proyectos.

Cada carpeta es un **subproyecto independiente**: conserva sus propias dependencias, configuración, recursos e instrucciones de ejecución. No hay un build común; entra en la carpeta del subproyecto y sigue su README.

## Contenido

### Coursework

| Proyecto | Tecnologías | Commits | Periodo | Repositorio original |
|---|---|---:|---|---|
| [clase-daw](Coursework/clase-daw/) | HTML, CSS, JavaScript, PHP, Python, Docker | 38 | 2025-09 → 2025-11 | `clase-daw` |
| [DEAW](Coursework/DEAW/) | Repositorio de equipo (Despliegue de Aplicaciones Web) | 3 | 2025-10 → 2025-10 | `DEAW` |

### Courses

| Proyecto | Tecnologías | Commits | Periodo | Repositorio original |
|---|---|---:|---|---|
| [Curso de Vue (Fernando Herrera)](Courses/VueCourse-FernandoHerrera/) | Vue 3, TypeScript, Vite | 11 | 2024-12 → 2025-01 | `VueCourse-FernandoHerrera` |

### Projects

| Proyecto | Tecnologías | Commits | Periodo | Repositorio original |
|---|---|---:|---|---|
| [clean-architecture-nestjs](Projects/clean-architecture-nestjs/) | NestJS 10, TypeScript, TypeORM, PostgreSQL, Docker, Jest | 24 | 2025-10 → 2025-10 | `clean-architecture-nestjs` |

## Historial

Este repositorio se creó reuniendo repositorios independientes **sin perder su historial**: cada proyecto se movió a su carpeta con `git filter-repo --to-subdirectory-filter` y se integró con un *merge* (`--allow-unrelated-histories`). Se conservan todos los commits, autores, fechas y mensajes originales.

Para ver la historia de un proyecto concreto:

```bash
git log -- <carpeta-del-proyecto>/
```

Las ramas secundarias de los repositorios originales se conservan como ramas `archive/<repositorio>/<rama>`:

- `archive/DEAW/v0.2`
- `archive/clase-daw/extraccion_datos`
- `archive/clase-daw/practica_01_css`

Solo se eliminaron del historial artefactos regenerables (carpetas de compilación, cachés, dependencias descargables) y, en su caso, secretos. El detalle está en el informe de la reorganización.
