import { print } from '../helpers/print';
import { Hero } from './classes/hero';
import { PI, sum } from './utils/math';

const ironman = new Hero('Ironman', 3, 45);

print(ironman);
print(ironman.power?.description);

print('PI + 1 =', sum(PI, 1));
