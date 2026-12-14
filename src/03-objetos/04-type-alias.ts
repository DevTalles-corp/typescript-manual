import { print } from '../helpers/print';

// type HeroType = {
//   name: string;
//   age?: number;
//   powers: string[];
// };
type HeroRole = 'hero' | 'villain' | 'anti-hero';

interface Hero {
  name: string;
  age?: number;
  powers: string[];
  role: HeroRole;
}

const flash: Hero = {
  name: 'Barry Allen',
  // age: 24,
  powers: ['Súper Velocidad', 'Viajar en el tiempo'],
  role: 'hero',
};

flash.age = 25;
flash.powers.push('Atravesar paredes');

const introduce = (name: string, role: HeroRole) => {
  return `${name} es ${role}`;
};

// flash.age = '27';
// flash.city = 'Central City';

print(flash);
print(introduce('Clark Kent', 'hero'));
print(introduce('Bruce Wayne', 'anti-hero'));
