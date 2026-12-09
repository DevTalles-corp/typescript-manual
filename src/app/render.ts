import type { Lesson, Section } from './lessons';

const typescriptLogo = `
  <svg class="brand-logo" viewBox="0 0 16 16" aria-hidden="true">
    <rect x="1" y="1" width="14" height="14" fill="#fff" />
    <path fill="currentColor" fill-rule="evenodd" d="M14 0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm-1.139 7.488q-.585 0-1.006.244a1.67 1.67 0 0 0-.634.674a2.1 2.1 0 0 0-.225.996q0 .753.293 1.182q.303.42.967.732l.469.215q.438.186.625.43q.185.244.185.635q0 .478-.166.703q-.156.224-.527.224q-.361.001-.547-.244q-.186-.243-.205-.752h-1.162q.02.996.498 1.524q.479.527 1.386.527q.909 0 1.417-.518q.507-.517.507-1.484q0-.81-.332-1.289t-1.045-.79l-.449-.196q-.39-.166-.556-.381q-.166-.214-.166-.576q0-.4.165-.596q.177-.195.508-.195q.361 0 .508.234q.156.234.176.703h1.123q-.03-.976-.498-1.484q-.47-.518-1.309-.518M7 7.596v1.113h1.3V14.5h1.221V8.709h1.289V7.596z" />
  </svg>
`;

const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

// Soporta `código` y enlaces dentro del encabezado de cada lección
const inline = (text: string) =>
  escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noreferrer">$1</a>');

const descriptionToHtml = (lines: string[]): string => {
  const html: string[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    html.push(`<p>${inline(paragraph.join(' '))}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (list.length === 0) return;
    html.push(`<ul>${list.map((item) => `<li>${inline(item)}</li>`).join('')}</ul>`);
    list = [];
  };

  for (const line of lines) {
    if (line.trim() === '') {
      flushParagraph();
      flushList();
    } else if (line.startsWith('- ')) {
      flushParagraph();
      list.push(line.slice(2));
    } else if (list.length > 0 && line.startsWith('  ')) {
      list[list.length - 1] += ` ${line.trim()}`;
    } else {
      flushList();
      paragraph.push(line.trim());
    }
  }

  flushParagraph();
  flushList();
  return html.join('');
};

const lessonLink = (lesson: Lesson, label = lesson.title) =>
  `<a href="?leccion=${lesson.id}">${escapeHtml(label)}</a>`;

const renderSidebar = (sections: Section[], current?: Lesson) => `
  <aside class="sidebar">
    <a class="brand" href="/">${typescriptLogo} TypeScript <small>bases</small></a>
    <nav>
      ${sections
        .map(
          (section) => `
        <details ${section.id === (current?.sectionId ?? sections[0]?.id) ? 'open' : ''}>
          <summary><span class="number">${section.number}</span> ${escapeHtml(section.title)}</summary>
          <ul>
            ${section.lessons
              .map(
                (lesson) => `
              <li class="${lesson.id === current?.id ? 'active' : ''}">
                ${lessonLink(lesson)}
              </li>`,
              )
              .join('')}
          </ul>
        </details>`,
        )
        .join('')}
    </nav>
  </aside>
`;

const renderWelcome = (sections: Section[]) => `
  <header class="lesson-header">
    <span class="eyebrow">Curso de TypeScript</span>
    <h1>Bases de TypeScript</h1>
    <p>Selecciona una lección del menú. Cada lección es un archivo dentro de <code>src/</code>
      y su resultado aparece en esta página y en la consola del navegador.</p>
    <ul>
      <li>Usa <code>print()</code> en lugar de <code>console.log()</code> para ver los valores aquí.</li>
      <li>Vite no revisa tipos: deja corriendo <code>npm run check:watch</code> en otra terminal.</li>
    </ul>
  </header>
  <section class="overview">
    ${sections
      .map(
        (section) => `
      <article>
        <span class="number">${section.number}</span>
        <h2>${escapeHtml(section.title)}</h2>
        <p>${section.lessons.length} lecciones</p>
        ${section.lessons[0] ? lessonLink(section.lessons[0], 'Empezar →') : ''}
      </article>`,
      )
      .join('')}
  </section>
`;

const renderLesson = (lesson: Lesson, sections: Section[], lessons: Lesson[]) => {
  const index = lessons.indexOf(lesson);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];
  const section = sections.find(({ id }) => id === lesson.sectionId);

  return `
    <header class="lesson-header">
      <span class="eyebrow">${section?.number} · ${escapeHtml(section?.title ?? '')}</span>
      <h1>${escapeHtml(lesson.title)}</h1>
      ${descriptionToHtml(lesson.description)}
      <p class="file"><code>src/${lesson.id}.ts</code></p>
    </header>
    <section class="output-panel">
      <h2>Resultado</h2>
      <div id="output" class="output"></div>
    </section>
    <nav class="pager">
      ${previous ? lessonLink(previous, `← ${previous.title}`) : '<span></span>'}
      ${next ? lessonLink(next, `${next.title} →`) : '<span></span>'}
    </nav>
  `;
};

export const renderApp = (sections: Section[], lessons: Lesson[], current?: Lesson) => `
  ${renderSidebar(sections, current)}
  <main class="content">
    ${current ? renderLesson(current, sections, lessons) : renderWelcome(sections)}
  </main>
`;

export const showError = (error: unknown) => {
  const output = document.querySelector('#output');
  if (!output) return;

  const line = document.createElement('pre');
  line.className = 'output-line error';
  line.textContent = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  output.append(line);
};
