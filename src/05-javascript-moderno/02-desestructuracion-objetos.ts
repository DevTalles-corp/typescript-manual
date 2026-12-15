import { print } from '../helpers/print';

interface Avengers {
  nick: string;
  ironman: string;
  vision: string;
  active: boolean;
  power: number;
  base?: string;
}

const avengers: Avengers = {
  nick: 'Samuel L. Jackson',
  ironman: 'Robert Downey Jr',
  vision: 'Paul Bettany',
  active: true,
  power: 15000.1233456,
  base: 'Avengers Tower',
};

// extraer propiedades
// const vision = ''
const { power, vision } = avengers;
print(power.toFixed(2), vision.toUpperCase());

const { nick: actor, base = 'Torre Stark' } = avengers;
print(actor, '|', base);

// En los parámetros, con rest
const printAvenger = ({ ironman, ...rest }: Avengers) => {
  print('Ironman', ironman);
  print('Resto:', rest);
};

printAvenger(avengers);
print(avengers);
