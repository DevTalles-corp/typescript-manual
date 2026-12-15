import { print } from '../helpers/print';
import { sleep } from '../helpers/sleep';

interface Hero {
  id: number;
  name: string;
}

const heroes: Hero[] = [
  { id: 1, name: 'Ironman' },
  { id: 2, name: 'Spiderman' },
  { id: 3, name: 'Hulk' },
];

const getHeroById = async (id: number) => {
  await sleep(1500);

  const hero = heroes.find((hero) => hero.id === id);
  if (!hero) throw new Error(`No existe un héroe con id ${id}`);

  return hero;
};

try {
  print('Buscando héroe...');
  const ironman = await getHeroById(10);
  print('Encontrado', ironman);
} catch (error) {
  print(error);
}

// Varias promesas en paralelo
const team = await Promise.all([getHeroById(2), getHeroById(3)]);
print('Equipo:', team);
