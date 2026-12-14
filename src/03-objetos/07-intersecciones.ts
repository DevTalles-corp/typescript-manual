import { print } from '../helpers/print';

type Person = {
  name: string;
  age: number;
};

type SecretIdentity = {
  alias: string;
  powers: string[];
};

type SuperHero = Person & SecretIdentity;

const peterParker: SuperHero = {
  age: 18,
  alias: 'Spiderman',
  name: 'Peter Parker',
  powers: ['Sentido arácnido'],
};

const reveal = (hero: SuperHero) => `${hero.alias} es ${hero.name}`;

print(reveal(peterParker));
print(peterParker);
