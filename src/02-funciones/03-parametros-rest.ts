import { print } from '../helpers/print';

const fullName = (firstName: string, ...restNames: string[]): string => {
  return `${firstName} ${restNames.join(' ')}`;
};

const sum = (...numbers: number[]): number => {
  return numbers.reduce((total, value) => total + value, 0);
};

print(fullName('Clark', 'Joseph', 'Kent'));
print(fullName('Bruce', 'Wayne'));
print('Suma:', sum(1, 2, 3, 4, 5, 6));

const powerLevel: number[] = [90, 85, 70];
print('Power Levels:', sum(...powerLevel));
