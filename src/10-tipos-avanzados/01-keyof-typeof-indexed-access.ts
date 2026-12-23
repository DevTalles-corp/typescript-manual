import { print } from '../helpers/print';

const hero = {
  name: 'Thor',
  power: '95',
  team: 'Avenger',
  origin: 'Asgard',
};

// typeof
type Hero = typeof hero;

// keyof
type HeroKey = keyof Hero;

// Indexed access
type HeroPower = Hero['power'];

// const validKey: HeroKey = 'power'

const getValue = (key: HeroKey) => hero[key];
const boostPower = (power: HeroPower) => power + 5;

print(getValue('name'), getValue('team'), getValue('origin'));

const powers = ['fly', 'strength', 'speed'] as const;
type Power = (typeof powers)[number];

const favoritePower: Power = 'fly';
print('Poder favorito:', favoritePower);
