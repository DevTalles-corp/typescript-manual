import { print } from '../helpers/print';

const formatValue = (value: string | number) => {
  // aquí
  // aquí
  // aquí
  // aquí string | number

  if (typeof value === 'string') {
    // aquí string
    return value.toUpperCase();
  }

  // aquí number
  return value.toFixed(2);
};

print(formatValue('batman'));
print(formatValue(3.14159));

// Narrowing por veracidad
const greet = (name?: string) => {
  // aquí name  string | undefined
  if (!name) return `Hola ciudadano desconocido`;

  // aquí siempre es un string
  return `Hola, ${name.toUpperCase()}`;
};

print(greet());
print(greet('Diana'));

// Narrowing por igualdad
const compare = (a: string | number, b: string | boolean) => {
  if (a === b) {
    return `Ambos son string: ${a.toUpperCase()}, ${b.toUpperCase()}`;
  }

  return 'Son diferentes A y B';
};

print(compare('thor', 'thor'));
print(compare(10, true));
print(compare(10, 'thor'));
