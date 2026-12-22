import { print } from '../helpers/print';

// T debe de tener al menos la propiedad name
const greet = <T extends { name: string }>(character: T) => {
  return `Hola, ${character.name}`;
};

// const customObj = {
//   name2: 'Random piece',
//   fit: 35.2,
// };

print(greet({ name: 'Ironman', armor: 'Mark 85' }));
// print(greet(customObj));

// K debe de ser una llave de T
const getProperty = <T, K extends keyof T>(object: T, key: K) => object[key];

const hero = { name: 'Spiderman', age: 18, city: 'New York' };
print(getProperty(hero, 'name'));

// Tipo por defecto
interface Box<T = string> {
  content: T;
}

const textBox: Box = { content: 'Escudo del Capitán' };
const numberBox: Box<number> = { content: 42 };

print(textBox, numberBox);
