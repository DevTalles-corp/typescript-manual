import { print } from '../helpers/print';

const flash = {
  name: 'Barry Allen',
  age: 24,
  powers: ['Súper Velocidad', 'Viajar en el tiempo'],
};

flash.age = 25;
flash.powers.push('Atravesar paredes');

// flash.age = '27';
// flash.city = 'Central City';

print(flash);
