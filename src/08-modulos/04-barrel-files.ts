import { print } from '../helpers/print';
// import type { Hero } from './interfaces/hero';
// import type { Villain } from './interfaces/villain';
import type { Villain, Hero } from './interfaces';

const deadpool: Villain = {
  name: 'Deadpool',
  dangerLevel: 130,
};

const wolverine: Hero = {
  name: 'Wolverine',
  realName: 'Logan',
};

print(deadpool);
print(wolverine);
