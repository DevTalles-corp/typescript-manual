import { print } from '../helpers/print';

const heroes = ['Batman', 'Superman', 'Spiderman', 'Flash'];

// firmas de las funciones
function findHero(index: number): string | undefined;
function findHero(text: string): string[];

function findHero(criteria: number | string): string | string[] | undefined {
  if (typeof criteria === 'number') {
    return heroes[criteria];
  }

  return heroes.filter((hero) => hero.includes(criteria));
}

const byIndex = findHero(0); // string | undefined
const byText = findHero('man'); // string[]

print('Por índice', byIndex);
print('Por texto', byText);
