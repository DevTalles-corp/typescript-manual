import { print } from '../helpers/print';

interface Hero {
  name: string;
  powers: string[];
  address?: {
    city: string;
  };
}

const spiderman: Hero = {
  name: 'Peter Parker',
  powers: ['Trepar paredes'],
};

// Spread ...
const upgradedSpiderman: Hero = {
  ...spiderman,
  powers: ['Sentido arácnido', ...spiderman.powers],
  address: { city: 'New York' },
};

print(spiderman, upgradedSpiderman);

// Optional Chaining
print('Ciudad', spiderman.address?.city);
print('Ciudad', upgradedSpiderman.address?.city);

// Nullish Coalescing
print('Ciudad', spiderman.address?.city ?? 'Desconocida');

// ?? vs ||: también reemplaza 0, '', y false
const lives = 0;
print('Con ||:', lives || 3, ' ahora con ??', lives ?? 3);
