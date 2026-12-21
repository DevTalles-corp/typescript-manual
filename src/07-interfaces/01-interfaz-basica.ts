import { print } from '../helpers/print';

interface Hero {
  name: string;
  age: number | null; //undefined;
  powers: string[];
}

const flash: Hero = {
  name: 'Barry Allen',
  age: 24,
  powers: ['Súper velocidad'],
};

const superman: Hero = {
  name: 'Clark Kent',
  age: null,
  powers: ['Volar', 'Súper fuerza'],
};

print(flash);
print(superman.age);
