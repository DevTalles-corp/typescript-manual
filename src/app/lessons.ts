import { lessonInfo } from './lesson-info';

// Cada archivo .ts dentro de una carpeta numerada (01-tipos, 02-funciones...) es una lección.
// Puede estar vacío: el título y la descripción salen de lesson-info.ts.
// Si el archivo tiene un encabezado /** */, ese encabezado tiene prioridad.
// Las subcarpetas (por ejemplo 08-modulos/data) son código de apoyo y no aparecen en el menú.

export interface Lesson {
  id: string;
  sectionId: string;
  title: string;
  description: string[];
  load: () => Promise<unknown>;
}

export interface Section {
  id: string;
  number: string;
  title: string;
  lessons: Lesson[];
}

const sectionTitles: Record<string, string> = {
  '01-tipos': 'Tipos básicos',
  '02-funciones': 'Funciones',
  '03-objetos': 'Objetos y tipos personalizados',
  '04-narrowing': 'Narrowing y type guards',
  '05-javascript-moderno': 'JavaScript moderno',
  '06-clases': 'Clases',
  '07-interfaces': 'Interfaces',
  '08-modulos': 'Módulos',
  '09-genericos': 'Genéricos',
  '10-tipos-avanzados': 'Tipos avanzados',
  '11-decoradores': 'Decoradores',
};

const modules = import.meta.glob('../[0-9][0-9]-*/*.ts');

const sources = import.meta.glob<string>('../[0-9][0-9]-*/*.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
});

// Lee el comentario /** ... */ del encabezado: la primera línea es el título
const parseHeader = (source: string) => {
  const comment = source.match(/^\/\*\*([\s\S]*?)\*\//)?.[1] ?? '';
  const lines = comment
    .split('\n')
    .map((line) => line.replace(/^\s*\* ?/, '').trimEnd());

  while (lines[0] === '') lines.shift();
  while (lines.at(-1) === '') lines.pop();

  const [title = '', ...description] = lines;
  while (description[0] === '') description.shift();

  return { title, description };
};

// '03-any-vs-unknown' → 'Any vs unknown'
const humanize = (name: string) => {
  const text = name.replace(/^\d+-/, '').replaceAll('-', ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const toSectionTitle = (sectionId: string) => sectionTitles[sectionId] ?? humanize(sectionId);

export const lessons: Lesson[] = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, load]) => {
    const id = path.replace('../', '').replace('.ts', '');
    const [sectionId = '', fileName = id] = id.split('/');
    const header = parseHeader(sources[path] ?? '');
    const info = lessonInfo[id];

    const title = header.title || info?.title || humanize(fileName);
    const description =
      header.description.length > 0 || !info
        ? header.description
        : [info.summary, '', ...info.points.map((point) => `- ${point}`)];

    return { id, sectionId, title, description, load };
  });

export const sections: Section[] = [
  ...new Set(lessons.map((lesson) => lesson.sectionId)),
].map((sectionId) => ({
  id: sectionId,
  number: sectionId.slice(0, 2),
  title: toSectionTitle(sectionId),
  lessons: lessons.filter((lesson) => lesson.sectionId === sectionId),
}));
