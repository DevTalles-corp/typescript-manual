import './style.css';
import { lessons, sections } from './app/lessons';
import { renderApp, showError } from './app/render';

const app = document.querySelector<HTMLDivElement>('#app')!;
const lessonId = new URLSearchParams(location.search).get('leccion');
const currentLesson = lessons.find((lesson) => lesson.id === lessonId);

app.innerHTML = renderApp(sections, lessons, currentLesson);

// Los errores que lance una lección también se muestran en la página
window.addEventListener('error', (event) => showError(event.error));
window.addEventListener('unhandledrejection', (event) => showError(event.reason));

currentLesson?.load().catch(showError);
