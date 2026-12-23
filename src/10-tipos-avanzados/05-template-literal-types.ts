import { print } from '../helpers/print';

type Team = 'avengers' | 'x-men';
type Role = 'leader' | 'member';

// Combinaciones posibles 'avengers-leader' | avenger-member..
type TeamRole = `${Team}-${Role}`;
const captainRole: TeamRole = 'avengers-leader';

// Utilidades de texto, onClick, onMouseEnter
type HeroEvent = `on${Capitalize<'attack' | 'defend' | 'study'>}`;
const event: HeroEvent = 'onAttack';

// Patrones
type Pixels = `${number}px`;
const width: Pixels = '250px';
// const width2: Pixels = '250PX';

// Generar getter a partid de un tipo
interface Hero {
  name: string;
  power: number;
}

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

const thor: Getters<Hero> = {
  getName: () => 'Thor',
  getPower: () => 95,
};

print(thor, width, event);
print(thor.getName(), thor.getPower());
