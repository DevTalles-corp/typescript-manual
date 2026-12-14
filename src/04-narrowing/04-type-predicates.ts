import { print } from '../helpers/print';

interface Hero {
  name: string;
  powers: string[];
}

// Type predicate: si devuelve true, si el value es Hero
const isHero = (value: unknown): value is Hero => {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string' &&
    'powers' in value &&
    Array.isArray(value.powers)
  );
};

const data: unknown = JSON.parse(
  '{ "name": "Thor", "powers": ["Rayos", "Valor"]}'
);

if (isHero(data)) {
  print(`${data.name} tiene ${data.powers.length} poderes`);
}

// Assertion functions: si no lanza error, value es string
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== 'string') {
    throw new Error(`Se esperaba un string y llegó ${typeof value}`);
  }
}

const heroName: unknown = 'Black Widow';
assertIsString(heroName);
print(heroName.toUpperCase());

try {
  const anotherValue: unknown = 100;
  assertIsString(anotherValue);
  anotherValue.toUpperCase();
} catch (error) {
  print(error);
}

// Predicado inferido TS 5.5>
const names = ['Hulk', null, undefined, 'Vision', true].filter(
  (name) => typeof name === 'string'
);

print(names.map((name) => name.toUpperCase()));
