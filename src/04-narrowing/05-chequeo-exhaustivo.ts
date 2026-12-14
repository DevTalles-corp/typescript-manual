import { print } from '../helpers/print';

type Power = 'fly' | 'strength' | 'speed';

const assetNever = (value: never): never => {
  throw new Error(`Caso no manejado ${value}`);
};

const describePower = (power: Power): string => {
  switch (power) {
    case 'fly':
      return 'Puede volar';

    case 'strength':
      return 'Tiene súper fuerza';

    case 'speed':
      return 'TIene súper velocidad';

    default:
      return assetNever(power);
  }
};

const powers: Power[] = ['fly', 'strength', 'speed', 'speed', 'fly'];

powers.forEach((power) => print(describePower(power)));
