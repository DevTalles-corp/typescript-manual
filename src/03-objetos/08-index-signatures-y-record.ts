import { print } from '../helpers/print';

type PowerLevels = {
  [hero: string]: number;
};

const powerLevels: PowerLevels = {
  ironman: 90,
  thor: 100,
  spiderman: 80,
};

powerLevels.ironman = 95;
powerLevels.hulk = 100;
// powerLevels[100] = 1000;

print(powerLevels);

// Record: lo mismo que lo anterior pero más corto

const villains: Record<string, string> = {
  batman: 'Joker',
  superman: 'Lex Luthor',
};

print(villains);

type Team = 'avengers' | 'x-men';
const members: Record<Team, string[]> = {
  avengers: ['Ironman', 'Thor'],
  'x-men': ['Wolverine', 'Cíclope'],
};

print(members);
