import { print } from '../helpers/print';

const heroes = ['Ironman', 'Thor', 'Hulk'];

const transformHeroes = (
  list: string[],
  transform: (hero: string) => string
): string[] => {
  return list.map(transform);
};

print(transformHeroes(heroes, (hero) => hero.toUpperCase()));
print(transformHeroes(heroes, (hero) => `* ${hero}`));

// Callback
const notify = (callback: (message: string) => void): void => {
  callback(`Batiseñal encendida`);
};

notify((message) => print('Notificación', message));

// función que retorna otra función

const createGreeter = (greeting: string) => {
  return (name: string) => `${greeting}, ${name}`;
};

const greetInSpanish = createGreeter('Hola');
const greetInEnglish = createGreeter('Hello');

print(greetInSpanish('Peter Parker'));
print(greetInEnglish('Tony Stark'));
