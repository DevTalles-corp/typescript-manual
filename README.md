# Bases de TypeScript

Código de las clases del curso **TypeScript: Tu completa guía y manual de mano** (TypeScript 7 + Vite).

Cada lección es un archivo `.ts` y su resultado se ve en el navegador.

## Cómo usarlo

```bash
npm install
npm run dev          # abre el proyecto en el navegador
npm run check:watch  # en otra terminal: revisa los tipos al guardar
```

Vite **no revisa tipos**, solo los borra. Por eso `check:watch` debe correr en otra terminal.

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run check` | Revisa los tipos una vez (`tsc --noEmit`) |
| `npm run check:watch` | Revisa los tipos al guardar |
| `npm run build` | Revisa los tipos y genera `dist/` |

## Estructura

```
src/
├── 01-tipos/
├── 02-funciones/
├── 03-objetos/
├── 04-narrowing/
├── 05-javascript-moderno/
├── 06-clases/
├── 07-interfaces/
├── 08-modulos/          # subcarpetas = archivos de apoyo, no lecciones
├── 09-genericos/
├── 10-tipos-avanzados/
├── 11-decoradores/
├── helpers/print.ts     # print(): como console.log, pero también pinta en la página
└── app/                 # menú, página y lesson-info.ts (títulos y descripciones)
```

- Cada archivo dentro de una carpeta numerada aparece solo en el menú.
- Los archivos empiezan **vacíos**: el código se escribe durante la clase.
- El título y la descripción de cada clase están en `src/app/lesson-info.ts`.
- Si un archivo tiene un comentario `/** ... */` como encabezado, ese texto tiene prioridad.
- Si una clase no está en `lesson-info.ts`, el título se toma del nombre del archivo (`03-any-vs-unknown.ts` → "Any vs unknown").
- La URL de cada lección es `?leccion=01-tipos/02-primitivos`.

## Crear una lección

```ts
/**
 * Título de la lección
 *
 * Una o dos frases con lo que se explica.
 *
 * - Punto 1
 * - Punto 2
 */
import { print } from '../helpers/print';

print('Hola Mundo');
```


## Configuración

- **`erasableSyntaxOnly: false`**: el template de Vite lo trae en `true`, pero el curso enseña enums, namespaces y parameter properties.
- **Decoradores estándar**: Vite 8 (Oxc) todavía no los transforma. `vite.config.ts` usa `@rolldown/plugin-babel` + `@babel/plugin-proposal-decorators` (versión `2023-11`), como indica la [guía de migración de Vite](https://vite.dev/guide/migration#javascript-transforms-by-oxc).
- **Zod** ya está instalado para la clase `09-genericos/06-validar-con-zod.ts`.
