import { print } from '../helpers/print';

type Color = string | [red: number, green: number, blue: number];
type HeroColors = Record<'primary' | 'secondary', Color>;

// Con anotaciones
const ironmanColors: HeroColors = {
  primary: 'red',
  secondary: [255, 215, 0],
};

// ironmanColors.primary.toUpperCase();
print('Con anotación', ironmanColors);

// Con Satisfies
const spidermanColor = {
  primary: 'red',
  secondary: [0, 0, 255],
} satisfies HeroColors;

print(spidermanColor.primary.toUpperCase());
print(spidermanColor.secondary.join(','));

// as const
const teams = ['avengers', 'x-men', 'fantastic-four', 'x-force'] as const;
type Team = (typeof teams)[number];

const myTeam: Team = 'x-force';

print('Equipos', teams, '| mi equipo', myTeam);
