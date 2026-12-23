import { print } from '../helpers/print';

interface Hero {
  id: number;
  name: string;
  power: number;
  team?: string;
}

// Partial
const updateHero = (hero: Hero, changes: Partial<Hero>): Hero => {
  return { ...hero, ...changes };
};

// required
const fullHero: Required<Hero> = {
  id: 1,
  name: 'Thor',
  power: 95,
  team: 'Avengers',
};

// Pick y Omit
type HeroPreview = Pick<Hero, 'id' | 'name'>;
type NewHero = Omit<Hero, 'id'>;

const preview: HeroPreview = { id: 2, name: 'Thor' };
const newHero: NewHero = { name: 'Hulk', power: 99 };

// Readonly
const frozenHero: Readonly<Hero> = {
  id: 3,
  name: 'Vision',
  power: 85,
};

// frozenHero.power = 100;
print(frozenHero);

// Record
const powerByName: Record<string, number> = { ironman: 90, thor: 95 };

powerByName.wolverine = 50;
print(powerByName);

// ReturnType y parámetros
type UpdateResult = ReturnType<typeof updateHero>; // Hero
type UpdateParams = Parameters<typeof updateHero>; // Hero

const params: UpdateParams = [fullHero, { power: 100 }];
const updated: UpdateResult = updateHero(...params);

print('updated:', updated);
print(preview, newHero);
print(frozenHero, powerByName);
