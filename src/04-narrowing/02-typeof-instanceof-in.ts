import { print } from '../helpers/print';

// typeof
const describe = (value: string | number | boolean): string => {
  if (typeof value === 'string') return `Texto de ${value.length} letras`;
  if (typeof value === 'number') return `Número ${value.toFixed(1)}`;

  return `Booleano: ${value ? 'si' : 'no'}`;
};

print(describe('Gotham'), '|', describe(42), '|', describe(true));

// instanceOf
const formatDate = (date: Date | string) => {
  if (date instanceof Date) {
    return date.toLocaleDateString('es');
  }
  return date;
};

print(formatDate(new Date()), formatDate('sin fecha'));

// in
type Hero = { name: string; fly: () => string };
type Villain = { name: string; scheme: () => string };

const act = (character: Hero | Villain) => {
  if ('fly' in character) {
    return character.fly();
  }

  return character.scheme();
};

const superman: Hero = { name: 'Superman', fly: () => 'Superman vuela' };
const lex: Villain = { name: 'Lex Luthor', scheme: () => 'Lex trama su plan' };

print(act(superman));
print(act(lex));
