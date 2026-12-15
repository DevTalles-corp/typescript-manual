import { print } from '../helpers/print';

const avenger: [string, boolean, number] = [
  'Capitán América',
  true,
  150.15,
] as const;

const [captain, isActive, power] = avenger;
print(captain.toUpperCase(), isActive, power.toFixed(1));

// Saltar elementos
const [, , onlyPower] = avenger;
print('Solo el poder', onlyPower);

// Rest
const [leader, ...others] = ['Ironman', 'Thor', 'Hulk', 'Black Widow']; // as string[];
print('Líder:', leader, '| Rest:', others);

let first = 'Batman';
let second = 'Robin';

[first, second] = [second, first];
// let temp = first;
// second = first
// first = temp

print({ first, second });
