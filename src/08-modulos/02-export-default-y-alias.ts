import { print } from '../helpers/print';
import { Hero as Avenger } from './classes/hero';
import powers from './data/powers';
import * as math from './utils/math';

print(powers);

class Hero {}
const IRONMAN = 'IRONMAN';

const hulk = new Avenger('Hulk', 2, 50);

print(hulk);

print('Funciones del módulo math:', Object.keys(math));
print('3 x 4 =', math.multiply(3, 4));
print('3 + 4 =', math.sum(3, 4));
