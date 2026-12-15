import { print } from '../helpers/print';

interface Avenger {
  name: string;
  weapon: string;
}

const avengers: Avenger[] = [
  { name: 'Ironman', weapon: 'Armadura' },
  { name: 'Thor', weapon: 'Mjolnir' },
  { name: 'Capitán América', weapon: 'Escudo' },
];

for (const avenger of avengers) {
  print(`${avenger.name} usa ${avenger.weapon}`);
}

for (const [index, avenger] of avengers.entries()) {
  print(`${index + 1}. ${avenger.name}`);
}

// record<string, number>
const powerLevels = new Map<string, number>([
  ['Hulk', 99],
  ['Vision', 85],
]);

/**
 * {
 *   "llave": Avenger
 * }
 */

for (const [hero, level] of powerLevels) {
  print(`${hero} poder: ${level}`);
}

for (const { '0': hero, '1': level } of powerLevels) {
  print(`${hero} poder: ${level}`);
}
