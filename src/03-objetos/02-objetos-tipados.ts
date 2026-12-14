import { print } from '../helpers/print';

// type HeroType = {
//   name: string;
//   age?: number;
//   powers: string[];
// };
type Status = 'active' | 'inactive';

interface Hero {
  name: string;
  age?: number;
  powers: string[];
}

const flash: Hero = {
  name: 'Barry Allen',
  // age: 24,
  powers: ['Súper Velocidad', 'Viajar en el tiempo'],
};

flash.age = 25;
flash.powers.push('Atravesar paredes');

// flash.age = '27';
// flash.city = 'Central City';

print(flash);
