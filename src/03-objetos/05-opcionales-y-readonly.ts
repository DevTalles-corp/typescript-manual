import { print } from '../helpers/print';

type Hero = {
  readonly id: number;
  name: string;
  age?: number;
  readonly powers: readonly string[];
};

const wonderWoman: Hero = {
  id: 1,
  name: 'Diana Prince',
  powers: ['Súper fuerza', 'Lazo de la verdad'],
};

// wonderWoman.id = 2;
// wonderWoman.age = 30;
// wonderWoman.powers.push('Avión invisible');

print(wonderWoman);
print('Edad:', wonderWoman.age ?? 'Desconocida');
