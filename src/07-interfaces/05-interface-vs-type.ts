import { print } from '../helpers/print';

interface HeroInterface {
  name: string;
  power: number;
}

type HeroType = {
  name: string;
  power: number;
};
interface FlyingHeroInterface extends HeroInterface {
  canFly: true;
}

type FlyingHeroType = HeroType & { canFly: true };

// Solo para tipos (types), uniones, tuplas, primitivos
type HeroId = string | number;
type Coordinates = [lat: number, lng: number];
type Status = 'active' | 'retired';

const superman: FlyingHeroInterface = {
  canFly: true,
  name: 'Superman',
  power: 100,
};

// Recomendado, usar una interfaz para este objeto
const falcon: FlyingHeroType = { name: 'Falcon', power: 60, canFly: true };

const heroId: HeroId = 'DC-001';
const headquarters: Coordinates = [40.7, -74.002];
const status: Status = 'active';

print(superman, falcon);
print({
  heroId,
  headquarters,
  status,
});
