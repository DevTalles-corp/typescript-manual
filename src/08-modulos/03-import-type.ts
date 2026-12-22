import { print } from '../helpers/print';
// import type { Power } from './data/powers';
import powers, { type Power } from './data/powers';

const newPower: Power = {
  id: 4,
  description: 'Invisibilidad',
};

const allPower: Power[] = [...powers, newPower];

print(allPower);
