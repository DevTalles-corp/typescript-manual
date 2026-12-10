import { print } from '../helpers/print';

// let heroName = 'Batman';
// let isHero = true;
// let powerLevel = 9000;
const heroName = 'Batman';
const isHero = true;
const powerLevel = 9000;
const skills = [
  'artes marciales',
  'investigación',
  'sigilo',
  'dinero',
] as const;

print(heroName);
print(isHero);
print(powerLevel);
print(skills);
