import { print } from '../helpers/print';

interface Person {
  name: string;
  age: number;
}

interface Hero extends Person {
  powers: string[];
}

interface Leader {
  team: string;
}

// Extender de varias interfaces
interface Captain extends Hero, Leader {}

// Declaration Merging: Hero ahora también tiene alias
interface Hero {
  alias: string;
}

const peterParker: Hero = {
  powers: ['Sentido arácnido'],
  alias: 'Spiderman',
  name: 'Peter Parker',
  age: 18,
};

const steveRogers: Captain = {
  powers: ['Súper soldado'],
  alias: 'Capitán América',
  name: 'Steve Rogers',
  age: 105,
  team: 'Avengers',
};

print(peterParker);
print(steveRogers);
